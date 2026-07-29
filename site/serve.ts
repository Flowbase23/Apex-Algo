// Production server for the built site. The TanStack Start build emits a portable
// fetch handler (dist/server/server.js) plus static client assets (dist/client);
// this wraps them in a Bun server on port 3000 — static files first, SSR for the
// rest. Run `bun run build` before starting. Restart it with `bun run publish`.
//
// Starting a new instance supersedes the old one: it frees the port no matter
// which user owns the current server (provisioning starts it as `engine`; a team
// member's `bun run publish` runs as their own user), so publish never collides
// with an already-running server. Every sandbox user has passwordless sudo, so
// the takeover works across user boundaries.
import handler from "./dist/server/server.js";
import { neon } from "@neondatabase/serverless";

// Bun auto-loads .env but setsid/nohup in publish.sh can strip the environment.
// Load .env explicitly so DATABASE_URL is always available at runtime.
try {
  const envPath = `${import.meta.dir}/.env`;
  const envFile = Bun.file(envPath);
  if (await envFile.exists()) {
    const text = await envFile.text();
    for (const line of text.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq);
      let value = trimmed.slice(eq + 1);
      // Strip surrounding quotes (single or double)
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      if (key && !process.env[key]) {
        process.env[key] = value;
      }
    }
  }
} catch {
  // Non-fatal: the server still starts; DB queries will return a 503.
}

// Pinned, NOT read from the environment. The published preview URL
// (<label>.<PUBLIC_SITE_DOMAIN>) is reverse-proxied to 0.0.0.0:3000 inside the
// sandbox, so the default site MUST bind there. Bun auto-loads .env files, so
// honouring process.env.PORT/HOST would let a stray env var or a .env in the site
// dir silently move the site off :3000 (or onto loopback) and break the public URL.
const PORT = 3000;
const HOST = "0.0.0.0";
const CLIENT_DIR = `${import.meta.dir}/dist/client`;

// Free PORT regardless of which user owns the current listener. lsof runs under
// sudo so it can see (and the kill can signal) a process owned by another user;
// the loop waits for the socket to actually release before we bind.
const freePort =
  `for _ in $(seq 1 25); do ` +
  `pids=$(lsof -t -iTCP:${String(PORT)} -sTCP:LISTEN 2>/dev/null || true); ` +
  `if [ -z "$pids" ]; then exit 0; fi; ` +
  `kill $pids 2>/dev/null || true; sleep 0.2; ` +
  `done`;

// Take over the port, re-freeing and retrying if another publish grabbed it in the
// gap between freeing and binding (last publish wins). Bun.serve throws EADDRINUSE
// synchronously, so without this a raced publish would die while the shell already
// reported success.
for (let attempt = 1; ; attempt++) {
  await Bun.$`sudo sh -c ${freePort}`.quiet().nothrow();
  try {
    Bun.serve({
      port: PORT,
      hostname: HOST,
      async fetch(req) {
            const { pathname } = new URL(req.url);

            // Handle POST /api/waitlist — bypasses the TanStack route tree which
            // doesn't register API routes from createServerFn files that lack a Route
            // export.  Validates the email, inserts into Neon, and returns JSON.
            if (req.method === "POST" && pathname === "/api/waitlist") {
              try {
                const body = (await req.json()) as { email?: unknown };
                const { email } = body;
                if (typeof email !== "string" || !email.trim()) {
                  return Response.json(
                    { success: false, error: "Email is required" },
                    { status: 400 },
                  );
                }
                const trimmed = email.trim().toLowerCase();
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
                  return Response.json(
                    { success: false, error: "Please enter a valid email address" },
                    { status: 400 },
                  );
                }
                const url = process.env.DATABASE_URL;
                if (!url) {
                  return Response.json(
                    { success: false, error: "Service unavailable — try again later" },
                    { status: 503 },
                  );
                }
                const result = await neon(url)`
                  INSERT INTO waitlist (email, created_at) VALUES (${trimmed}, NOW()) RETURNING id
                `;
                return Response.json({
                  success: true,
                  id: result[0]?.id,
                  message: "Thanks! You're on the list.",
                });
              } catch {
                return Response.json(
                  { success: false, error: "Service unavailable — try again later" },
                  { status: 503 },
                );
              }
            }

            if (pathname !== "/") {
              const file = Bun.file(CLIENT_DIR + pathname);
              if (await file.exists()) return new Response(file);
            }
            return (
              handler as { fetch: (r: Request) => Response | Promise<Response> }
            ).fetch(req);
          },
    });
    break;
  } catch (err) {
    if (attempt >= 10) throw err;
    await Bun.sleep(200);
  }
}

console.log(`team-site serving on http://${HOST}:${String(PORT)}`);

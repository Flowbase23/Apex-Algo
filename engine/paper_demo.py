"""Quick paper trading demo — test the strategy with simulated money."""
from paper_trading.simulator import PaperSimulator

sim = PaperSimulator(initial_capital=100_000)
snap = sim.start()
print(f"Account ready: ${snap['equity']:,.2f}")

order = sim.place_order("ES", "buy", quantity=1, price=7466.0)
print(f"Order status: {order.status}")

snap = sim.snapshot()
print(f"Equity: ${snap['equity']:,.2f}")
print(f"Total P&L: ${snap['total_pnl']:,.2f}")

sim.stop()
print(sim.summary())

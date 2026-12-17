# Notes

Forward window, so edge cases first: drawdown, thin flow,
rugs, fee rises, regime change.

- Selective entry: real reserve triples in 150 slots, at
  least eight trades, majority buy flow.
- Stake compounds with equity, capped 90bps of real reserve
  under the 100bps harness cap.
- Layered exits: take-profit 1.7, stop 0.4, trailing 30
  percent, time 900 slots, velocity decay.
- Drawdown brake 28 percent flattens and stands down, far
  under the 50 percent guardrail.
- Calibration +2.112 SOL, double fees +1.125 SOL, drawdown
  14.0 percent. Folds mixed, so survival over dev score.
- Temporary rank may drop. Robustness is the objective.

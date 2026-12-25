---
title: "Setup and hold time, explained simply"
topic: "Digital logic"
summary: "Why a flip-flop needs its input to stay still just before and just after the clock edge, and what breaks if it does not."
date: 2026-12-18
draft: false
order: 11
---

**Read first:** [latches and flip-flops](/notes/latches-flip-flops-registers-and-counters/).

A flip-flop only looks at its input `D` at the moment the clock rises. But in real hardware that moment takes a little time. The input has to **stay the same for a short time around the clock edge**, or the flip-flop cannot tell what it saw.

## The two rules

| Rule | What it means |
| --- | --- |
| **Setup time** (t<sub>su</sub>) | `D` must stop changing at least t<sub>su</sub> *before* the clock edge. |
| **Hold time** (t<sub>h</sub>) | `D` must stay put for at least t<sub>h</sub> *after* the clock edge. |

## Why it matters: the timing check

Between two flip-flops there's some logic. Data leaves the first flip-flop, goes through the logic, and has to arrive at the second one in time.

**Setup check** (is the path too slow?):

```
t_clk-to-q + t_logic(max) + t_su  ≤  T_clock
```

If this fails, you can slow the clock down. That is why every design has a highest clock speed (**maximum frequency**).

**Hold check** (is the path too fast?):

```
t_clk-to-q + t_logic(min)  ≥  t_h
```

If this fails, slowing the clock **does not help**, because the clock period is not in the formula. You have to add delay to the short path instead.

## What breaks if you violate them

The flip-flop can go **metastable**: its output hangs between 0 and 1 for an unknown time before it settles. The parts after it may read it as either value. The bug only shows up sometimes, which is the worst kind.

## The one-line version

Setup problems mean the path is **too slow** for the clock. Hold problems mean the path is **too fast**, and no change to the clock will save you.

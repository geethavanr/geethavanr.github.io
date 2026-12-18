---
title: "Setup and hold time, explained simply"
topic: "Digital logic"
summary: "Why a flip-flop needs its input to sit still for a moment before and after the clock edge, and what breaks if it doesn't."
date: 2026-12-18
draft: false
---

> **Sample note.** This one is here to show how notes look. Replace it with your own, or keep it if you like it.

A flip-flop only looks at its input `D` at the instant the clock rises. But "an instant" isn't quite true in real hardware. The input has to be **stable for a short window around the clock edge**, or the flip-flop can't decide what it saw.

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

If this fails, you can slow the clock down. That's why a design has a maximum frequency.

**Hold check** (is the path too fast?):

```
t_clk-to-q + t_logic(min)  ≥  t_h
```

If this fails, slowing the clock **does not help**, because the clock period isn't in the equation. You have to add delay to the short path instead.

## What breaks if you violate them

The flip-flop can go **metastable**: its output hovers between 0 and 1 for an unpredictable time before settling. Downstream logic may read it as either value, and the bug only shows up sometimes, which is the worst kind.

## The one-line version

Setup is about the path being **too slow** for the clock. Hold is about the path being **too fast**, and no clock change will save you.

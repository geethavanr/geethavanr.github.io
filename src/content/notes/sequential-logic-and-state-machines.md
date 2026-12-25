---
title: "State machines: a worked example"
topic: "Digital logic"
summary: "What a finite state machine is, shown with an example that spots the pattern 101."
date: 2026-12-25
draft: false
order: 13
---

**Read first:** [latches and flip-flops](/notes/latches-flip-flops-registers-and-counters/) and [counters](/notes/counters/).

**Combinational** outputs depend only on the inputs right now. **Sequential** circuits also remember the past, using [flip-flops](/notes/latches-flip-flops-registers-and-counters/).

## Finite state machines

A **state machine** has three parts: flip-flops that hold the current state, logic that picks the next state, and logic that makes the output. In a **Moore** machine the output depends only on the state. In a **Mealy** machine it also depends on the inputs.

## Worked example: detect 101

The output y becomes 1 after the input x has been 1, 0, 1. The patterns can overlap.

<figure class="diagram"><svg viewBox="0 0 640 225" role="img" aria-label="State diagram of a 101 sequence detector"><circle cx="80" cy="120" r="32" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="80" y="118" text-anchor="middle" style="fill:var(--text);font-size:14px">S0</text><text x="80" y="137" text-anchor="middle" style="fill:var(--muted);font-size:12px">y=0</text><circle cx="240" cy="120" r="32" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="240" y="118" text-anchor="middle" style="fill:var(--text);font-size:14px">S1</text><text x="240" y="137" text-anchor="middle" style="fill:var(--muted);font-size:12px">y=0</text><circle cx="400" cy="120" r="32" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="400" y="118" text-anchor="middle" style="fill:var(--text);font-size:14px">S2</text><text x="400" y="137" text-anchor="middle" style="fill:var(--muted);font-size:12px">y=0</text><circle cx="560" cy="120" r="32" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="560" y="118" text-anchor="middle" style="fill:var(--text);font-size:14px">S3</text><text x="560" y="137" text-anchor="middle" style="fill:var(--muted);font-size:12px">y=1</text><path d="M112 120H208" style="stroke:var(--muted);stroke-width:2;fill:none"/><path d="M0 0L-11 -5L-11 5Z" transform="translate(208 120) rotate(0)" style="fill:var(--muted)"/><text x="160" y="112" text-anchor="middle" style="fill:var(--text);font-size:13px">1</text><path d="M272 120H368" style="stroke:var(--muted);stroke-width:2;fill:none"/><path d="M0 0L-11 -5L-11 5Z" transform="translate(368 120) rotate(0)" style="fill:var(--muted)"/><text x="320" y="112" text-anchor="middle" style="fill:var(--text);font-size:13px">0</text><path d="M432 120H528" style="stroke:var(--muted);stroke-width:2;fill:none"/><path d="M0 0L-11 -5L-11 5Z" transform="translate(528 120) rotate(0)" style="fill:var(--muted)"/><text x="480" y="112" text-anchor="middle" style="fill:var(--text);font-size:13px">1</text><path d="M62 93C40 40 120 40 98 93" style="stroke:var(--muted);stroke-width:2;fill:none"/><path d="M0 0L-11 -5L-11 5Z" transform="translate(98 93) rotate(112)" style="fill:var(--muted)"/><text x="80" y="45" text-anchor="middle" style="fill:var(--text);font-size:13px">0</text><path d="M222 93C200 40 280 40 258 93" style="stroke:var(--muted);stroke-width:2;fill:none"/><path d="M0 0L-11 -5L-11 5Z" transform="translate(258 93) rotate(112)" style="fill:var(--muted)"/><text x="240" y="45" text-anchor="middle" style="fill:var(--text);font-size:13px">1</text><path d="M388 150C340 215 140 215 92 150" style="stroke:var(--muted);stroke-width:2;fill:none"/><path d="M0 0L-11 -5L-11 5Z" transform="translate(92 150) rotate(-128)" style="fill:var(--muted)"/><text x="240" y="213" text-anchor="middle" style="fill:var(--text);font-size:13px">0 (S2 to S0)</text><path d="M548 90C500 5 290 5 248 89" style="stroke:var(--muted);stroke-width:2;fill:none"/><path d="M0 0L-11 -5L-11 5Z" transform="translate(248 89) rotate(116)" style="fill:var(--muted)"/><text x="400" y="20" text-anchor="middle" style="fill:var(--text);font-size:13px">1 (S3 to S1)</text><path d="M545 148C520 190 440 190 415 148" style="stroke:var(--muted);stroke-width:2;fill:none"/><path d="M0 0L-11 -5L-11 5Z" transform="translate(415 148) rotate(-122)" style="fill:var(--muted)"/><text x="480" y="195" text-anchor="middle" style="fill:var(--text);font-size:13px">0</text></svg></figure>

| State | q1 q0 | Next if x = 0 | Next if x = 1 | y |
| --- | --- | --- | --- | --- |
| S0: nothing yet | 00 | 00 | 01 | 0 |
| S1: seen 1 | 01 | 10 | 01 | 0 |
| S2: seen 10 | 10 | 00 | 11 | 0 |
| S3: seen 101 | 11 | 10 | 01 | 1 |

Putting the next-state bits on K-maps (Karnaugh map) gives:

$$
n_1 = q_0\overline{x} + q_1\overline{q_0}x \qquad n_0 = x \qquad y = q_1q_0
$$

Build those with gates, feed n1 and n0 into two D flip-flops, and the machine is done.

The general method is on the [designing finite state machines](/notes/designing-finite-state-machines/) page.

Next: [VHDL and Verilog](/notes/vhdl-and-verilog/).

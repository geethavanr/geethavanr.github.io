---
title: "Flip-flops, registers and state machines"
topic: "Digital logic"
order: 11
summary: "Circuits with memory: flip-flops, registers, counters and finite state machines."
date: 2026-12-25
draft: false
---

**Read first:** [adders and building blocks](/notes/adders-and-building-blocks/). For how a latch holds a value, see [digital logic from the transistor up](/notes/digital-logic-from-transistors/).

**Combinational** outputs depend only on the current inputs. **Sequential** circuits also remember.

## D flip-flop

On each rising clock edge, Q takes the value of D. Between edges, Q holds.

<figure class="diagram"><svg viewBox="0 0 640 130" role="img" aria-label="D flip-flop timing: Q copies D at each rising clock edge"><path d="M80 28H114V10H148V28H182V10H216V28H250V10H284V28H318V10H352V28H386V10H420V28H454V10H488V28H522V10H556V28H590V10H624" style="stroke:var(--text);stroke-width:2.5;fill:none"/><text x="70" y="24" text-anchor="end" style="fill:var(--text);font-size:14px">CLK</text><text x="97" y="41" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="131" y="41" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="165" y="41" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="199" y="41" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="233" y="41" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="267" y="41" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="301" y="41" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="335" y="41" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="369" y="41" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="403" y="41" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="437" y="41" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="471" y="41" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="505" y="41" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="539" y="41" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="573" y="41" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="607" y="41" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><path d="M80 62H114V44H148V44H182V44H216V44H250V62H284V62H318V62H352V62H386V44H420V44H454V44H488V44H522V62H556V62H590V62H624" style="stroke:var(--text);stroke-width:2.5;fill:none"/><text x="70" y="58" text-anchor="end" style="fill:var(--text);font-size:14px">D</text><text x="97" y="75" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="131" y="75" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="165" y="75" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="199" y="75" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="233" y="75" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="267" y="75" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="301" y="75" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="335" y="75" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="369" y="75" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="403" y="75" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="437" y="75" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="471" y="75" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="505" y="75" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="539" y="75" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="573" y="75" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="607" y="75" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><path d="M80 96H114V96H148V96H182V78H216V78H250V78H284V78H318V96H352V96H386V96H420V96H454V78H488V78H522V78H556V78H590V96H624" style="stroke:var(--accent-2);stroke-width:2.5;fill:none"/><text x="70" y="92" text-anchor="end" style="fill:var(--text);font-size:14px">Q</text><text x="97" y="109" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="131" y="109" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="165" y="109" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="199" y="109" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="233" y="109" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="267" y="109" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="301" y="109" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="335" y="109" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="369" y="109" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="403" y="109" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="437" y="109" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="471" y="109" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="505" y="109" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="539" y="109" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="573" y="109" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="607" y="109" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text></svg></figure>

D must be stable for the **setup time** before the edge and the **hold time** after it.

## Registers and counters

A **register** is a row of flip-flops sharing one clock. A **shift register** passes each bit to the next on every edge. A **counter** is a register whose next value is its current value plus 1.

## Finite state machines

A state machine has a state register, next-state logic and output logic. In a **Moore** machine the output depends only on the state. In a **Mealy** machine it also depends on the inputs.

## Worked example: detect 101

The output y goes to 1 after the input x has been 1, 0, 1. Overlaps count.

<figure class="diagram"><svg viewBox="0 0 640 225" role="img" aria-label="State diagram of a 101 sequence detector"><circle cx="80" cy="120" r="32" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="80" y="118" text-anchor="middle" style="fill:var(--text);font-size:14px">S0</text><text x="80" y="137" text-anchor="middle" style="fill:var(--muted);font-size:12px">y=0</text><circle cx="240" cy="120" r="32" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="240" y="118" text-anchor="middle" style="fill:var(--text);font-size:14px">S1</text><text x="240" y="137" text-anchor="middle" style="fill:var(--muted);font-size:12px">y=0</text><circle cx="400" cy="120" r="32" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="400" y="118" text-anchor="middle" style="fill:var(--text);font-size:14px">S2</text><text x="400" y="137" text-anchor="middle" style="fill:var(--muted);font-size:12px">y=0</text><circle cx="560" cy="120" r="32" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="560" y="118" text-anchor="middle" style="fill:var(--text);font-size:14px">S3</text><text x="560" y="137" text-anchor="middle" style="fill:var(--muted);font-size:12px">y=1</text><path d="M112 120H208" style="stroke:var(--muted);stroke-width:2;fill:none"/><path d="M0 0L-11 -5L-11 5Z" transform="translate(208 120) rotate(0)" style="fill:var(--muted)"/><text x="160" y="112" text-anchor="middle" style="fill:var(--text);font-size:13px">1</text><path d="M272 120H368" style="stroke:var(--muted);stroke-width:2;fill:none"/><path d="M0 0L-11 -5L-11 5Z" transform="translate(368 120) rotate(0)" style="fill:var(--muted)"/><text x="320" y="112" text-anchor="middle" style="fill:var(--text);font-size:13px">0</text><path d="M432 120H528" style="stroke:var(--muted);stroke-width:2;fill:none"/><path d="M0 0L-11 -5L-11 5Z" transform="translate(528 120) rotate(0)" style="fill:var(--muted)"/><text x="480" y="112" text-anchor="middle" style="fill:var(--text);font-size:13px">1</text><path d="M62 93C40 40 120 40 98 93" style="stroke:var(--muted);stroke-width:2;fill:none"/><path d="M0 0L-11 -5L-11 5Z" transform="translate(98 93) rotate(112)" style="fill:var(--muted)"/><text x="80" y="45" text-anchor="middle" style="fill:var(--text);font-size:13px">0</text><path d="M222 93C200 40 280 40 258 93" style="stroke:var(--muted);stroke-width:2;fill:none"/><path d="M0 0L-11 -5L-11 5Z" transform="translate(258 93) rotate(112)" style="fill:var(--muted)"/><text x="240" y="45" text-anchor="middle" style="fill:var(--text);font-size:13px">1</text><path d="M388 150C340 215 140 215 92 150" style="stroke:var(--muted);stroke-width:2;fill:none"/><path d="M0 0L-11 -5L-11 5Z" transform="translate(92 150) rotate(-128)" style="fill:var(--muted)"/><text x="240" y="213" text-anchor="middle" style="fill:var(--text);font-size:13px">0 (S2 to S0)</text><path d="M548 90C500 5 290 5 248 89" style="stroke:var(--muted);stroke-width:2;fill:none"/><path d="M0 0L-11 -5L-11 5Z" transform="translate(248 89) rotate(116)" style="fill:var(--muted)"/><text x="400" y="20" text-anchor="middle" style="fill:var(--text);font-size:13px">1 (S3 to S1)</text><path d="M545 148C520 190 440 190 415 148" style="stroke:var(--muted);stroke-width:2;fill:none"/><path d="M0 0L-11 -5L-11 5Z" transform="translate(415 148) rotate(-122)" style="fill:var(--muted)"/><text x="480" y="195" text-anchor="middle" style="fill:var(--text);font-size:13px">0</text></svg></figure>

| State | q1 q0 | Next if x = 0 | Next if x = 1 | y |
| --- | --- | --- | --- | --- |
| S0: nothing yet | 00 | 00 | 01 | 0 |
| S1: seen 1 | 01 | 10 | 01 | 0 |
| S2: seen 10 | 10 | 00 | 11 | 0 |
| S3: seen 101 | 11 | 10 | 01 | 1 |

Putting the next-state bits on K-maps gives:

$$
n_1 = q_0\overline{x} + q_1\overline{q_0}x \qquad n_0 = x \qquad y = q_1q_0
$$

Build those with gates, feed n1 and n0 into two D flip-flops, and the machine is done.

## Design steps

1. Name the states.
2. Draw the state diagram.
3. Make the state table and pick a binary code for each state.
4. Find next-state and output logic with K-maps.
5. Add the flip-flops and a reset.

Next: [VHDL and Verilog](/notes/vhdl-and-verilog/).

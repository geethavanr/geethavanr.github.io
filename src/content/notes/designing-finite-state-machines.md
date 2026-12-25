---
title: "Designing finite state machines"
topic: "Digital logic"
summary: "Design steps, Moore and Mealy, a counter from 0 to 7 with D, T and JK flip-flops, reading a circuit backwards, and timing."
date: 2026-12-25
draft: false
order: 14
---

**Read first:** [counters](/notes/counters/) and [state machines](/notes/sequential-logic-and-state-machines/).

A **finite state machine (FSM)** is a circuit with a fixed number of states (situations it can be in). Flip-flops remember the current state, and plain logic (**combinational** logic) chooses the next state and the output.

## Design steps

1. Understand what it should do, and pick a starting state.
2. Draw the **state diagram**.
3. Write the **state table**.
4. Merge states that act the same (same outputs and same next states).
5. Give each state its own binary number (**state assignment**).
6. Choose the flip-flop type.
7. Work out the formulas for the next state and the output with K-maps (Karnaugh map).
8. Draw the circuit, then simulate it.

## How many flip-flops

n flip-flops can name up to $2^n$ states, so for S states you need

$$
n = \lceil \log_2 S \rceil
$$

2 states need 1 flip-flop, 4 need 2, and 5 to 8 need 3. **One-hot** assignment uses one flip-flop for each state instead. It uses more flip-flops but simpler logic, and is common on FPGAs (field programmable gate array).

## Moore and Mealy

| | Moore | Mealy |
| --- | --- | --- |
| Output depends on | state only | state and input |
| Reacts | at the next clock edge | as soon as the input changes |
| States | often more | often fewer |

## Mealy example: two 1s in a row

<figure class="diagram"><svg viewBox="0 0 640 160" role="img" aria-label="Mealy state diagram that outputs 1 when two 1s arrive in a row"><circle cx="220" cy="90" r="30" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="220" y="95" text-anchor="middle" style="fill:var(--text);font-size:13px">A</text><circle cx="420" cy="90" r="30" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="420" y="95" text-anchor="middle" style="fill:var(--text);font-size:13px">B</text><path d="M248 76L392 76M383 72L392 76L383 80" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M392 104L248 104M257 108L248 104L257 100" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="320" y="66" text-anchor="middle" style="fill:var(--text);font-size:13px">1 / 0</text><text x="320" y="126" text-anchor="middle" style="fill:var(--text);font-size:13px">0 / 0</text><path d="M196 72C130 30 130 150 196 108" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M188 115L196 108M186 111L196 108L192 117" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="128" y="95" text-anchor="end" style="fill:13;font-size:14px">0 / 0</text><path d="M444 72C510 30 510 150 444 108" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M452 115L444 108M448 117L444 108L454 111" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="512" y="95" text-anchor="start" style="fill:13;font-size:14px">1 / 1</text></svg></figure>

The arrows are labelled input / output. State A means the last bit was 0, and B means it was 1. With A = 0 and B = 1, one flip-flop is enough:

$$
D = x \qquad z = xQ
$$

## State minimization

Two states are **equivalent** (they can be merged) if they give the same output and, for every input, go to equivalent states. Group the states by output, then split any group whose members act differently.

| State | Next (x = 0) | Next (x = 1) | z |
| --- | --- | --- | --- |
| A | B | C | 0 |
| B | D | C | 0 |
| C | B | C | 0 |
| D | A | C | 1 |

Grouping by output gives {A, B, C} and {D}. B goes to D on a 0 but A and C do not, so B gets its own group. A and C now match in every way, so C is replaced by A. Four states become three.

## One-hot encoding

Give each of the three states its own flip-flop. Read each formula straight off the arrows that go into that state:

$$
Q_A^+ = x + Q_D \qquad Q_B^+ = x'Q_A \qquad Q_D^+ = x'Q_B \qquad z = Q_D
$$

Reset must set $Q_A = 1$ and clear the other two.

## Full example: modulo 8 counter

**State diagram**

<figure class="diagram"><svg viewBox="0 0 640 320" role="img" aria-label="State diagram of a modulo 8 counter: eight states in a ring"><path d="M344 50L381 65M374 58L381 65L371 66" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M415 99L430 136M431 126L430 136L423 129" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M430 184L415 221M422 214L415 221L414 211" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M381 255L344 270M354 271L344 270L351 263" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M296 270L259 255M266 262L259 255L269 254" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M225 221L210 184M209 194L210 184L217 191" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M210 136L225 99M218 106L225 99L226 109" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M259 65L296 50M286 49L296 50L289 57" style="stroke:var(--text);stroke-width:2;fill:none"/><circle cx="320.0" cy="40.0" r="26" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="320" y="45" text-anchor="middle" style="fill:var(--text);font-size:13px">000</text><circle cx="404.8528137423857" cy="75.1471862576143" r="26" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="405" y="80" text-anchor="middle" style="fill:var(--text);font-size:13px">001</text><circle cx="440.0" cy="160.0" r="26" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="440" y="165" text-anchor="middle" style="fill:var(--text);font-size:13px">010</text><circle cx="404.8528137423857" cy="244.8528137423857" r="26" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="405" y="250" text-anchor="middle" style="fill:var(--text);font-size:13px">011</text><circle cx="320.0" cy="280.0" r="26" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="320" y="285" text-anchor="middle" style="fill:var(--text);font-size:13px">100</text><circle cx="235.1471862576143" cy="244.8528137423857" r="26" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="235" y="250" text-anchor="middle" style="fill:var(--text);font-size:13px">101</text><circle cx="200.0" cy="160.00000000000003" r="26" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="200" y="165" text-anchor="middle" style="fill:var(--text);font-size:13px">110</text><circle cx="235.1471862576143" cy="75.14718625761432" r="26" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="235" y="80" text-anchor="middle" style="fill:var(--text);font-size:13px">111</text></svg></figure>

**State table and assignment.** Each state is stored as its own count, Q2 Q1 Q0.

| Present | Next |
| --- | --- |
| 000 | 001 |
| 001 | 010 |
| 010 | 011 |
| 011 | 100 |
| 100 | 101 |
| 101 | 110 |
| 110 | 111 |
| 111 | 000 |

**Excitation tables** say what inputs cause each change (X means either one works):

| Q to Q next | D | T | J | K |
| --- | --- | --- | --- | --- |
| 0 to 0 | 0 | 0 | 0 | X |
| 0 to 1 | 1 | 1 | 1 | X |
| 1 to 0 | 0 | 1 | X | 1 |
| 1 to 1 | 1 | 0 | X | 0 |

**Implementation**

| Flip-flop | Bit 0 | Bit 1 | Bit 2 |
| --- | --- | --- | --- |
| D | Q0' | Q1 XOR (exclusive OR) Q0 | Q2 XOR Q1Q0 |
| T | 1 | Q0 | Q0Q1 |
| J = K | 1 | Q0 | Q0Q1 |

D is the easiest to work out. T and JK need less logic for counters. The don't cares in the JK table make its K-maps easy.

## Analysing a given circuit

To analyze a circuit, work backwards: read the formulas for the flip-flop inputs, then fill in the current state, next state and output.

Say $D_1 = xQ_0$, $D_0 = xQ_1'$ and $z = Q_1$.

| Present Q1Q0 | Next (x = 0) | Next (x = 1) | z |
| --- | --- | --- | --- |
| 00 | 00 | 01 | 0 |
| 01 | 00 | 11 | 0 |
| 10 | 00 | 00 | 1 |
| 11 | 00 | 10 | 1 |

If x stays at 1, it goes 00, 01, 11, 10 and back to the start. For T or JK flip-flops, find the inputs first, then use $Q^+ = T \oplus Q$ or $Q^+ = JQ' + K'Q$.

## Timing: how fast can it run

$$
T_{min} = t_{cq} + t_{logic} + t_{setup} \qquad f_{max} = \frac{1}{T_{min}}
$$

With $t_{cq}$ = 1 ns, logic = 3 ns and setup = 1 ns, $T_{min}$ = 5 ns, so $f_{max}$ = 200 MHz.

Hold time needs the **shortest** path to be slow enough: $t_{cq} + t_{logic,min} \ge t_{hold}$. Slowing the clock does not fix a hold violation.

## Habits worth keeping

- Always provide a reset.
- Decide where unused states should go, so the machine can recover.
- Pass outside inputs, which do not follow your clock, through two flip-flops in a row (**synchronizing**). This makes getting stuck between 0 and 1 much less likely.

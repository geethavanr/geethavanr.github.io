---
title: "Multiplexers, decoders and thermometer code"
topic: "Digital logic"
order: 9
summary: "Multiplexers and Shannon's theorem, demultiplexers, decoders, encoders and thermometer code."
date: 2026-12-25
draft: false
---

**Read first:** [logic gates and K-maps](/notes/logic-gates-and-kmaps/). The [multiplexer](/notes/logic-gates-and-kmaps/) circuit and CMOS (complementary metal oxide semiconductor) version are there.

## Multiplexers

A 2ⁿ-to-1 multiplexer has n select lines and passes one of its 2ⁿ inputs to the output.

$$
Y = \overline{S_1}\,\overline{S_0}D_0 + \overline{S_1}S_0D_1 + S_1\overline{S_0}D_2 + S_1S_0D_3
$$

## Shannon's expansion theorem

Any function can be split in two around one variable (**Shannon's theorem**):

$$
F = \overline{x}\,F(x{=}0) + x\,F(x{=}1)
$$

That is exactly a multiplexer with x as the select. Do it again on each side, and any function becomes a tree of multiplexers. This is why lookup tables work.

**Example:** F = AB + B'C. Setting B = 0 gives C, and setting B = 1 gives A:

<figure class="diagram"><svg viewBox="0 0 640 190" role="img" aria-label="F built with one multiplexer selected by B"><path d="M280 30L350 60V130L280 160Z" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M220 65H280M220 125H280M315 145V175M350 95H410" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="212" y="70" text-anchor="end" style="fill:var(--text);font-size:14px">C</text><text x="212" y="130" text-anchor="end" style="fill:var(--text);font-size:14px">A</text><text x="325" y="180" text-anchor="start" style="fill:var(--text);font-size:14px">B</text><text x="418" y="100" text-anchor="start" style="fill:var(--text);font-size:14px">F</text><text x="315" y="100" text-anchor="middle" style="fill:var(--text);font-size:14px">MUX</text></svg></figure>

## Synthesis using multiplexers

1. Choose variables for the select lines.
2. For each mix of select values, look at the truth table and see what is left: 0, 1, the other variable or its opposite.
3. Wire that to the matching data input.

**Majority function** F = AB + AC + BC with a 4-to-1 multiplexer, using A and B as selects:

| A B | F | Data input |
| --- | --- | --- |
| 00 | 0 | D0 = 0 |
| 01 | C | D1 = C |
| 10 | C | D2 = C |
| 11 | 1 | D3 = 1 |

**XOR (exclusive OR)** with a 2-to-1 multiplexer: select with A, then D0 = B and D1 = B'.

## Demultiplexer

A **demultiplexer** is the reverse of a multiplexer: one data input goes to whichever output the select picks.

$$
Y_0 = \overline{S}D \qquad Y_1 = SD
$$

## Decoder

A **decoder** takes n inputs and drives 2ⁿ outputs, with exactly one switched on. Each output is one minterm of the inputs.

| A1 A0 | Y3 Y2 Y1 Y0 |
| --- | --- |
| 00 | 0001 |
| 01 | 0010 |
| 10 | 0100 |
| 11 | 1000 |

They are used to select memory rows. A decoder with an enable input is also a demultiplexer.

## BCD decoders

BCD (binary coded decimal) stores one decimal digit, 0 to 9, in four bits. A **BCD-to-decimal decoder** has 4 inputs and 10 outputs, one for each digit. A **BCD-to-seven-segment decoder** lights up the bars that draw the digit. The codes 1010 to 1111 never appear in correct BCD, so they can be don't cares.

## Encoder

An **encoder** is the reverse of a decoder: 2ⁿ input lines become an n-bit number. For 4 inputs with exactly one switched on:

$$
A_1 = D_2 + D_3 \qquad A_0 = D_1 + D_3
$$

A **priority encoder** allows more than one input to be on and reports the highest one. It adds a "valid" output so you can tell "no input" apart from "input 0".

## Thermometer code

A **thermometer decoder** turns an n-bit binary number into 2ⁿ − 1 lines, and turns on as many lines as the value.

| Binary B1 B0 | T2 T1 T0 |
| --- | --- |
| 00 | 000 |
| 01 | 001 |
| 10 | 011 |
| 11 | 111 |

$$
T_0 = B_1 + B_0 \qquad T_1 = B_1 \qquad T_2 = B_1B_0
$$

<figure class="diagram"><svg viewBox="0 0 640 200" role="img" aria-label="Thermometer code filling up one segment per count"><rect x="120" y="110" width="50" height="32" style="fill:none;stroke:var(--muted);stroke-width:2"/><rect x="120" y="74" width="50" height="32" style="fill:none;stroke:var(--muted);stroke-width:2"/><rect x="120" y="38" width="50" height="32" style="fill:none;stroke:var(--muted);stroke-width:2"/><text x="145" y="170" text-anchor="middle" style="fill:var(--text);font-size:14px">0 = 00</text><text x="145" y="190" text-anchor="middle" style="fill:var(--muted);font-size:14px">000</text><rect x="240" y="110" width="50" height="32" style="fill:var(--accent-2);stroke:var(--muted);stroke-width:2"/><rect x="240" y="74" width="50" height="32" style="fill:none;stroke:var(--muted);stroke-width:2"/><rect x="240" y="38" width="50" height="32" style="fill:none;stroke:var(--muted);stroke-width:2"/><text x="265" y="170" text-anchor="middle" style="fill:var(--text);font-size:14px">1 = 01</text><text x="265" y="190" text-anchor="middle" style="fill:var(--muted);font-size:14px">001</text><rect x="360" y="110" width="50" height="32" style="fill:var(--accent-2);stroke:var(--muted);stroke-width:2"/><rect x="360" y="74" width="50" height="32" style="fill:var(--accent-2);stroke:var(--muted);stroke-width:2"/><rect x="360" y="38" width="50" height="32" style="fill:none;stroke:var(--muted);stroke-width:2"/><text x="385" y="170" text-anchor="middle" style="fill:var(--text);font-size:14px">2 = 10</text><text x="385" y="190" text-anchor="middle" style="fill:var(--muted);font-size:14px">011</text><rect x="480" y="110" width="50" height="32" style="fill:var(--accent-2);stroke:var(--muted);stroke-width:2"/><rect x="480" y="74" width="50" height="32" style="fill:var(--accent-2);stroke:var(--muted);stroke-width:2"/><rect x="480" y="38" width="50" height="32" style="fill:var(--accent-2);stroke:var(--muted);stroke-width:2"/><text x="505" y="170" text-anchor="middle" style="fill:var(--text);font-size:14px">3 = 11</text><text x="505" y="190" text-anchor="middle" style="fill:var(--muted);font-size:14px">111</text></svg></figure>

**Why it is used so often:** counting up by one turns on exactly one more line. In binary, going from 011 to 100 flips three bits at once. If they do not switch at exactly the same time, the output can briefly jump to a wrong value. Using thermometer code to control equal-sized units avoids that, and the output always moves the right way. It suits digital-to-analog converters, adjustable driver strength and banks of switched capacitors.

The cost is wiring, which doubles with every extra bit. So designs often use thermometer code for the higher bits and binary for the lower ones.

VHDL (VHSIC Hardware Description Language, where VHSIC means very high speed integrated circuit) for these is on the [VHDL building blocks](/notes/vhdl-building-blocks/) page.

## Fun fact

The name comes from a thermometer: the filled column rises one mark at a time, with no gaps.

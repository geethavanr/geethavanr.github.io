---
title: "Synthesis with AND, OR, NAND and NOR"
topic: "Digital logic"
order: 4
summary: "Building circuits from sum of products and product of sums, then changing them to use only NAND or only NOR gates."
date: 2026-12-25
draft: false
---

**Read first:** [number systems and Boolean algebra](/notes/number-systems-and-boolean-algebra/) and [logic gates](/notes/logic-gates-and-kmaps/).

**Synthesis** means turning a description of what you want into a circuit: truth table, then formula, then simplify, then gates.

The running example has three variables:

$$
F = \sum m(1,5,6,7) = AB+\overline{B}C \qquad F = \prod M(0,2,3,4) = (A+\overline{B})(B+C)
$$

## Sum of products: AND then OR

<figure class="diagram"><svg viewBox="0 0 640 175" role="img" aria-label="AND gates feeding an OR gate"><path d="M200 26H222A24 24 0 0 1 222 74H200Z" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M170 38H200M170 62H200" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M246 50H271" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M200 106H222A24 24 0 0 1 222 154H200Z" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M170 118H200M170 142H200" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M246 130H271" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M400 66Q434 66 450 90Q434 114 400 114Q414 90 400 66Z" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M370 78H406M370 102H406" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M450 90H475" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M271 50H320V78H376M271 130H320V102H376" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="164" y="42" text-anchor="end" style="fill:var(--text);font-size:14px">A</text><text x="164" y="66" text-anchor="end" style="fill:var(--text);font-size:14px">B</text><text x="164" y="122" text-anchor="end" style="fill:var(--text);font-size:14px">B′</text><text x="164" y="146" text-anchor="end" style="fill:var(--text);font-size:14px">C</text><text x="490" y="95" text-anchor="start" style="fill:var(--text);font-size:14px">F</text></svg></figure>

## SOP to only NAND gates

Invert twice, which changes nothing, then use De Morgan once:

$$
F = \overline{\overline{AB+\overline{B}C}} = \overline{\overline{AB}\cdot\overline{\overline{B}C}}
$$

So every AND and the OR become NAND (NOT AND) gates, with the same wiring:

<figure class="diagram"><svg viewBox="0 0 640 175" role="img" aria-label="The same function using only NAND gates"><path d="M200 26H222A24 24 0 0 1 222 74H200Z" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M170 38H200M170 62H200" style="stroke:var(--text);stroke-width:2;fill:none"/><circle cx="251" cy="50" r="5" style="fill:none;stroke:var(--text);stroke-width:2"/><path d="M256 50H281" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M200 106H222A24 24 0 0 1 222 154H200Z" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M170 118H200M170 142H200" style="stroke:var(--text);stroke-width:2;fill:none"/><circle cx="251" cy="130" r="5" style="fill:none;stroke:var(--text);stroke-width:2"/><path d="M256 130H281" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M400 66H422A24 24 0 0 1 422 114H400Z" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M370 78H400M370 102H400" style="stroke:var(--text);stroke-width:2;fill:none"/><circle cx="451" cy="90" r="5" style="fill:none;stroke:var(--text);stroke-width:2"/><path d="M456 90H481" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M281 50H320V78H370M281 130H320V102H370" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="164" y="42" text-anchor="end" style="fill:var(--text);font-size:14px">A</text><text x="164" y="66" text-anchor="end" style="fill:var(--text);font-size:14px">B</text><text x="164" y="122" text-anchor="end" style="fill:var(--text);font-size:14px">B′</text><text x="164" y="146" text-anchor="end" style="fill:var(--text);font-size:14px">C</text><text x="496" y="95" text-anchor="start" style="fill:var(--text);font-size:14px">F</text></svg></figure>

## POS to only NOR gates

$$
F = \overline{\overline{(A+\overline{B})(B+C)}} = \overline{\overline{A+\overline{B}}+\overline{B+C}}
$$

<figure class="diagram"><svg viewBox="0 0 640 175" role="img" aria-label="The product of sums using only NOR gates"><path d="M200 26Q234 26 250 50Q234 74 200 74Q214 50 200 26Z" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M170 38H206M170 62H206" style="stroke:var(--text);stroke-width:2;fill:none"/><circle cx="255" cy="50" r="5" style="fill:none;stroke:var(--text);stroke-width:2"/><path d="M260 50H285" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M200 106Q234 106 250 130Q234 154 200 154Q214 130 200 106Z" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M170 118H206M170 142H206" style="stroke:var(--text);stroke-width:2;fill:none"/><circle cx="255" cy="130" r="5" style="fill:none;stroke:var(--text);stroke-width:2"/><path d="M260 130H285" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M400 66Q434 66 450 90Q434 114 400 114Q414 90 400 66Z" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M370 78H406M370 102H406" style="stroke:var(--text);stroke-width:2;fill:none"/><circle cx="455" cy="90" r="5" style="fill:none;stroke:var(--text);stroke-width:2"/><path d="M460 90H485" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M285 50H320V78H376M285 130H320V102H376" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="164" y="42" text-anchor="end" style="fill:var(--text);font-size:14px">A</text><text x="164" y="66" text-anchor="end" style="fill:var(--text);font-size:14px">B′</text><text x="164" y="122" text-anchor="end" style="fill:var(--text);font-size:14px">B</text><text x="164" y="146" text-anchor="end" style="fill:var(--text);font-size:14px">C</text><text x="500" y="95" text-anchor="start" style="fill:var(--text);font-size:14px">F</text></svg></figure>

## Going back to AND and OR

A NAND is the same as an OR with inverted inputs, and a NOR (NOT OR) is the same as an AND with inverted inputs. Draw bubbles that way, and two bubbles on one wire cancel.

| Need | From NAND only | From NOR only |
| --- | --- | --- |
| NOT A | NAND(A, A) | NOR(A, A) |
| AND | NAND, then NOT | NOT both inputs, then NOR |
| OR | NOT both inputs, then NAND | NOR, then NOT |

These shortcuts work for circuits with two layers of gates. A signal that goes straight into the last gate must be inverted first.

In CMOS (complementary metal oxide semiconductor) this is worth doing: a NAND or NOR needs fewer transistors than an AND or OR.

## A multiplexer from AND, OR and NOT

$$
Y = \overline{S}D_0 + SD_1
$$

<figure class="diagram"><svg viewBox="0 0 640 180" role="img" aria-label="A two to one multiplexer built from a NOT gate, two AND gates and an OR gate"><path d="M110 18L150 40L110 62Z" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M80 40H110" style="stroke:var(--text);stroke-width:2;fill:none"/><circle cx="155" cy="40" r="5" style="fill:none;stroke:var(--text);stroke-width:2"/><path d="M160 40H185" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M300 26H322A24 24 0 0 1 322 74H300Z" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M270 38H300M270 62H300" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M346 50H371" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M300 116H322A24 24 0 0 1 322 164H300Z" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M270 128H300M270 152H300" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M346 140H371" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M470 71Q504 71 520 95Q504 119 470 119Q484 95 470 71Z" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M440 83H476M440 107H476" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M520 95H545" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M60 40H80M165 40H270V38M270 38H270M60 40V152H270M371 50H410V83H446M371 140H410V107H446M180 62H270" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="52" y="45" text-anchor="end" style="fill:var(--text);font-size:14px">S</text><text x="172" y="67" text-anchor="end" style="fill:var(--text);font-size:14px">D0</text><text x="172" y="133" text-anchor="end" style="fill:var(--text);font-size:14px">D1</text><path d="M180 128H270" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="562" y="100" text-anchor="start" style="fill:var(--text);font-size:14px">Y</text></svg></figure>

The NOT gate makes sure exactly one AND gate is switched on. The OR gate passes its result through.

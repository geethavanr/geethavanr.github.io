---
title: "Timing diagrams, K-maps and circuits: practice"
topic: "Digital logic"
order: 6
summary: "How to go from a timing diagram to a circuit and back, with a full worked K-map and CMOS question."
date: 2026-12-25
draft: false
---

**Read first:** [logic gates and K-maps](/notes/logic-gates-and-kmaps/) and [CMOS circuits from K-maps](/notes/cmos-circuits-from-kmaps/).

## Timing diagram to circuit

1. Cut the diagram wherever any input changes.
2. In each slice, read the inputs and the output. That is one truth table row.
3. Put the rows into a K-map. A combination that never appears is unknown, so treat it as a don't care only if the question allows it.
4. Circle the groups and write the sum of products.
5. Draw the gates.

If the same inputs give two different outputs, it is not simple combinational logic: look for memory, a clock or delay.

## Circuit to timing diagram

Go slice by slice, put the input values into the circuit's expression and draw the output. To pick the matching circuit from a list, find one slice where two choices disagree and check it against the graph.

## Example 1

<figure class="diagram"><svg viewBox="0 0 640 150" role="img" aria-label="Timing diagram with inputs A, B, C and output F"><path d="M80 28H145V28H210V28H275V28H340V10H405V10H470V10H535V10H600" style="stroke:var(--text);stroke-width:2.5;fill:none"/><text x="70" y="24" text-anchor="end" style="fill:var(--text);font-size:14px">A</text><text x="112" y="41" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="178" y="41" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="242" y="41" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="308" y="41" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="372" y="41" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="438" y="41" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="502" y="41" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="568" y="41" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><path d="M80 62H145V62H210V44H275V44H340V44H405V44H470V62H535V62H600" style="stroke:var(--text);stroke-width:2.5;fill:none"/><text x="70" y="58" text-anchor="end" style="fill:var(--text);font-size:14px">B</text><text x="112" y="75" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="178" y="75" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="242" y="75" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="308" y="75" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="372" y="75" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="438" y="75" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="502" y="75" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="568" y="75" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><path d="M80 96H145V78H210V78H275V96H340V96H405V78H470V78H535V96H600" style="stroke:var(--text);stroke-width:2.5;fill:none"/><text x="70" y="92" text-anchor="end" style="fill:var(--text);font-size:14px">C</text><text x="112" y="109" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="178" y="109" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="242" y="109" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="308" y="109" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="372" y="109" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="438" y="109" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="502" y="109" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="568" y="109" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><path d="M80 130H145V112H210V130H275V130H340V112H405V112H470V112H535V130H600" style="stroke:var(--accent-2);stroke-width:2.5;fill:none"/><text x="70" y="126" text-anchor="end" style="fill:var(--text);font-size:14px">F</text><text x="112" y="143" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="178" y="143" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="242" y="143" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="308" y="143" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text><text x="372" y="143" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="438" y="143" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="502" y="143" text-anchor="middle" style="fill:var(--muted);font-size:11px">1</text><text x="568" y="143" text-anchor="middle" style="fill:var(--muted);font-size:11px">0</text></svg></figure>

Reading left to right, the rows with F = 1 are ABC = 001, 110, 111 and 101.

<figure class="diagram"><svg viewBox="0 0 640 160" role="img" aria-label="K-map with groups AB and B prime C circled"><text x="338" y="29" text-anchor="middle" style="fill:var(--text);font-size:14px">F</text><text x="244" y="49" text-anchor="end" style="fill:var(--muted);font-size:12px">A\BC</text><text x="272" y="49" text-anchor="middle" style="fill:var(--muted);font-size:12px">00</text><text x="316" y="49" text-anchor="middle" style="fill:var(--muted);font-size:12px">01</text><text x="360" y="49" text-anchor="middle" style="fill:var(--muted);font-size:12px">11</text><text x="404" y="49" text-anchor="middle" style="fill:var(--muted);font-size:12px">10</text><text x="240" y="82" text-anchor="end" style="fill:var(--muted);font-size:12px">0</text><rect x="250" y="55" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="272" y="82" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="294" y="55" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="316" y="82" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><rect x="338" y="55" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="360" y="82" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="382" y="55" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="404" y="82" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><text x="240" y="126" text-anchor="end" style="fill:var(--muted);font-size:12px">1</text><rect x="250" y="99" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="272" y="126" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="294" y="99" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="316" y="126" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><rect x="338" y="99" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="360" y="126" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><rect x="382" y="99" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="404" y="126" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><rect x="342" y="103" width="80" height="36" rx="12" style="fill:none;stroke:var(--accent-2);stroke-width:3"/><rect x="301" y="62" width="30" height="74" rx="12" style="fill:none;stroke:var(--text);stroke-width:3"/><text x="450" y="85" text-anchor="start" style="fill:var(--accent-2);font-size:14px">orange: AB</text><text x="450" y="110" text-anchor="start" style="fill:var(--text);font-size:14px">dark: B′C</text></svg></figure>

$$
F = AB + \overline{B}C
$$

<figure class="diagram"><svg viewBox="0 0 640 170" role="img" aria-label="Two AND gates feeding an OR gate: F = AB + B prime C"><path d="M200 26H222A24 24 0 0 1 222 74H200Z" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M170 38H200M170 62H200" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M246 50H271" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M200 106H222A24 24 0 0 1 222 154H200Z" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M170 118H200M170 142H200" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M246 130H271" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M400 66Q434 66 450 90Q434 114 400 114Q414 90 400 66Z" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M370 78H406M370 102H406" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M450 90H475" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M271 50H320V78H370M271 130H320V102H370" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="164" y="42" text-anchor="end" style="fill:var(--text);font-size:14px">A</text><text x="164" y="66" text-anchor="end" style="fill:var(--text);font-size:14px">B</text><text x="164" y="122" text-anchor="end" style="fill:var(--text);font-size:14px">B′</text><text x="164" y="146" text-anchor="end" style="fill:var(--text);font-size:14px">C</text><text x="490" y="95" text-anchor="start" style="fill:var(--text);font-size:14px">F</text></svg></figure>

## Example 2: from minterms to CMOS

$$
F(x_1,x_2,x_3,x_4)=\sum m(0,1,2,4,6,8,10,12,14)
$$

### a) Truth table

| m | x1 x2 x3 x4 | F |
| --- | --- | --- |
| 0 | 0000 | 1 |
| 1 | 0001 | 1 |
| 2 | 0010 | 1 |
| 3 | 0011 | 0 |
| 4 | 0100 | 1 |
| 5 | 0101 | 0 |
| 6 | 0110 | 1 |
| 7 | 0111 | 0 |
| 8 | 1000 | 1 |
| 9 | 1001 | 0 |
| 10 | 1010 | 1 |
| 11 | 1011 | 0 |
| 12 | 1100 | 1 |
| 13 | 1101 | 0 |
| 14 | 1110 | 1 |
| 15 | 1111 | 0 |

### b) Simplest sum of products

<figure class="diagram"><svg viewBox="0 0 640 250" role="img" aria-label="K-map for the sum of minterms with its two groups circled"><text x="288" y="29" text-anchor="middle" style="fill:var(--text);font-size:14px">columns: x3x4, rows: x1x2</text><text x="194" y="49" text-anchor="end" style="fill:var(--muted);font-size:12px">x1x2 \ x3x4</text><text x="222" y="49" text-anchor="middle" style="fill:var(--muted);font-size:12px">00</text><text x="266" y="49" text-anchor="middle" style="fill:var(--muted);font-size:12px">01</text><text x="310" y="49" text-anchor="middle" style="fill:var(--muted);font-size:12px">11</text><text x="354" y="49" text-anchor="middle" style="fill:var(--muted);font-size:12px">10</text><text x="190" y="82" text-anchor="end" style="fill:var(--muted);font-size:12px">00</text><rect x="200" y="55" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="222" y="82" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><rect x="244" y="55" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="266" y="82" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><rect x="288" y="55" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="310" y="82" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="332" y="55" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="354" y="82" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><text x="190" y="126" text-anchor="end" style="fill:var(--muted);font-size:12px">01</text><rect x="200" y="99" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="222" y="126" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><rect x="244" y="99" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="266" y="126" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="288" y="99" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="310" y="126" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="332" y="99" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="354" y="126" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><text x="190" y="170" text-anchor="end" style="fill:var(--muted);font-size:12px">11</text><rect x="200" y="143" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="222" y="170" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><rect x="244" y="143" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="266" y="170" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="288" y="143" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="310" y="170" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="332" y="143" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="354" y="170" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><text x="190" y="214" text-anchor="end" style="fill:var(--muted);font-size:12px">10</text><rect x="200" y="187" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="222" y="214" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><rect x="244" y="187" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="266" y="214" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="288" y="187" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="310" y="214" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="332" y="187" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="354" y="214" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><rect x="204" y="59" width="36" height="168" rx="12" style="fill:none;stroke:var(--accent-2);stroke-width:3"/><rect x="336" y="59" width="36" height="168" rx="12" style="fill:none;stroke:var(--accent-2);stroke-width:3"/><rect x="208" y="63" width="72" height="28" rx="12" style="fill:none;stroke:var(--text);stroke-width:3"/><text x="410" y="115" text-anchor="start" style="fill:var(--accent-2);font-size:14px">orange: 8 cells = x4′</text><text x="410" y="145" text-anchor="start" style="fill:var(--muted);font-size:14px">(wraps around the edges)</text><text x="410" y="180" text-anchor="start" style="fill:var(--text);font-size:14px">dark: 2 cells = x1′x2′x3′</text></svg></figure>

Every even minterm is 1, which gives x4′. The extra minterm 1 pairs with minterm 0.

$$
F = \overline{x_4} + \overline{x_1}\,\overline{x_2}\,\overline{x_3}
$$

### c) Transistors using NOT, AND and OR gates

| Gate | How many | Transistors |
| --- | --- | --- |
| NOT, for each complemented input | 4 | 8 |
| 3-input AND (NAND plus inverter) | 1 | 8 |
| 2-input OR (NOR plus inverter) | 1 | 6 |
| Total | | 22 |

### d) One CMOS circuit directly

Invert F and use De Morgan to get the pull-down condition:

$$
\overline{F} = x_4\,(x_1+x_2+x_3)
$$

So the NMOS network is x4 in series with a parallel group of x1, x2 and x3. The PMOS network is the dual.

<figure class="diagram"><svg viewBox="0 0 640 404" role="img" aria-label="Eight transistor CMOS circuit for F"><text x="320" y="18" text-anchor="middle" style="fill:var(--text);font-size:14px">VDD</text><path d="M290.0 24H350.0M320.0 24V34" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M270.0 34V116.0H258.0V144.0H270.0V226" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M251.0 116.0V144.0" style="stroke:var(--text);stroke-width:3;fill:none"/><circle cx="246.0" cy="130.0" r="4.5" style="fill:none;stroke:var(--text);stroke-width:2"/><path d="M241.0 130.0H232.0" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="228" y="135" text-anchor="end" style="fill:var(--text);font-size:14px">x4</text><path d="M370.0 34V52.0H358.0V80.0H370.0V98.0" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M351.0 52.0V80.0" style="stroke:var(--text);stroke-width:3;fill:none"/><circle cx="346.0" cy="66.0" r="4.5" style="fill:none;stroke:var(--text);stroke-width:2"/><path d="M341.0 66.0H332.0" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="328" y="71" text-anchor="end" style="fill:var(--text);font-size:14px">x1</text><path d="M370.0 98.0V116.0H358.0V144.0H370.0V162.0" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M351.0 116.0V144.0" style="stroke:var(--text);stroke-width:3;fill:none"/><circle cx="346.0" cy="130.0" r="4.5" style="fill:none;stroke:var(--text);stroke-width:2"/><path d="M341.0 130.0H332.0" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="328" y="135" text-anchor="end" style="fill:var(--text);font-size:14px">x2</text><path d="M370.0 162.0V180.0H358.0V208.0H370.0V226.0" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M351.0 180.0V208.0" style="stroke:var(--text);stroke-width:3;fill:none"/><circle cx="346.0" cy="194.0" r="4.5" style="fill:none;stroke:var(--text);stroke-width:2"/><path d="M341.0 194.0H332.0" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="328" y="199" text-anchor="end" style="fill:var(--text);font-size:14px">x3</text><path d="M270.0 34H370.0M270.0 226H370.0" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M320.0 226V242M320.0 234H450.0" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="458" y="239" text-anchor="start" style="fill:var(--text);font-size:14px">Y</text><circle cx="320.0" cy="234" r="4" style="fill:var(--accent-2)"/><path d="M320.0 242V260.0H308.0V288.0H320.0V306.0" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M301.0 260.0V288.0" style="stroke:var(--text);stroke-width:3;fill:none"/><path d="M301.0 274.0H282.0" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="278" y="279" text-anchor="end" style="fill:var(--text);font-size:14px">x4</text><path d="M220.0 306.0V324.0H208.0V352.0H220.0V370.0" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M201.0 324.0V352.0" style="stroke:var(--text);stroke-width:3;fill:none"/><path d="M201.0 338.0H182.0" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="178" y="343" text-anchor="end" style="fill:var(--text);font-size:14px">x1</text><path d="M320.0 306.0V324.0H308.0V352.0H320.0V370.0" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M301.0 324.0V352.0" style="stroke:var(--text);stroke-width:3;fill:none"/><path d="M301.0 338.0H282.0" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="278" y="343" text-anchor="end" style="fill:var(--text);font-size:14px">x2</text><path d="M420.0 306.0V324.0H408.0V352.0H420.0V370.0" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M401.0 324.0V352.0" style="stroke:var(--text);stroke-width:3;fill:none"/><path d="M401.0 338.0H382.0" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="378" y="343" text-anchor="end" style="fill:var(--text);font-size:14px">x3</text><path d="M220.0 306.0H420.0M220.0 370.0H420.0" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M320.0 370V380M302.0 380H338.0M308.0 387H332.0M314.0 394H326.0" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="16" y="130" text-anchor="start" style="fill:var(--muted);font-size:14px">pull-up (PMOS)</text><text x="16" y="306" text-anchor="start" style="fill:var(--muted);font-size:14px">pull-down (NMOS)</text></svg></figure>

Only 8 transistors and no inverters.

---
title: "Number systems and Boolean algebra"
topic: "Digital logic"
order: 2
summary: "Binary and hex, the rules of Boolean algebra, De Morgan and how to simplify with K-maps."
date: 2026-12-25
draft: false
---

**Read first:** [digital logic from the transistor up](/notes/digital-logic-from-transistors/).

## Number systems

| Decimal | Binary | Hex |
| --- | --- | --- |
| 5 | 0101 | 5 |
| 10 | 1010 | A |
| 15 | 1111 | F |

Each binary place is a power of 2, so 1011 = 8 + 2 + 1 = 11. One hex digit is exactly four bits.

## Unsigned integers and conversion

An **unsigned** number has no plus or minus sign. With n bits it goes from 0 to 2ⁿ − 1, so 8 bits give 0 to 255.

**Binary to decimal:** add the place values of the 1s. 11001 = 16 + 8 + 1 = 25.

**Decimal to binary:** keep dividing by 2 and read the remainders from bottom to top. For 25:

| Divide | Quotient | Remainder |
| --- | --- | --- |
| 25 ÷ 2 | 12 | 1 (lowest bit) |
| 12 ÷ 2 | 6 | 0 |
| 6 ÷ 2 | 3 | 0 |
| 3 ÷ 2 | 1 | 1 |
| 1 ÷ 2 | 0 | 1 (highest bit) |

So 25 = 11001. For **hex**, group the bits in fours from the right: 0001 1001 = 19 in hex. For **octal**, group in threes: 011 001 = 31 in octal.

## Signed numbers

**Two's complement** stores negative numbers: invert every bit and add 1. In 4 bits, 3 = 0011 and −3 = 1101. The range is −8 to 7.

## Variables and functions

A logic variable is 0 or 1, like a switch that is off or on. A logic function gives one output for each mix of inputs.

| Operation | Written | Switch picture | 1 when |
| --- | --- | --- | --- |
| AND | A · B | two switches in series | both are 1 |
| OR | A + B | two switches in parallel | either is 1 |
| NOT | A' | a normally closed switch | A is 0 |

With n variables, a truth table has 2ⁿ rows.

## Analysing a logic network

1. Name every wire between gates.
2. Write each one in terms of the inputs, working from left to right.
3. Write the output expression.
4. Check it with a truth table or timing graph.

For an AND gate (A, B) feeding an OR gate with C: the middle wire is P = AB, so Y = P + C = AB + C.

## Boolean algebra

Here AB means A AND B, A + B means A OR B, and A' means NOT A.

| Rule | AND form | OR form |
| --- | --- | --- |
| Identity | A · 1 = A | A + 0 = A |
| Null | A · 0 = 0 | A + 1 = 1 |
| Complement | A · A' = 0 | A + A' = 1 |
| Idempotent | A · A = A | A + A = A |
| Distributive | A(B + C) = AB + AC | A + BC = (A + B)(A + C) |
| Absorption | A(A + B) = A | A + AB = A |

## De Morgan's theorem

$$
\overline{A\cdot B} = \overline{A}+\overline{B} \qquad \overline{A+B} = \overline{A}\cdot\overline{B}
$$

In words: break the bar and swap AND with OR. It works for any number of terms, and lets you push every bar down onto single variables.

**Example:**

$$
\overline{AB + \overline{C}D} = \overline{AB}\cdot\overline{\overline{C}D} = (\overline{A}+\overline{B})(C+\overline{D})
$$

## Proving two expressions are equal

**Perfect induction:** show that both truth tables match on every row.

**Algebra:** start from one side, usually the more complicated one, and apply rules until it turns into the other: LHS (left-hand side) = RHS (right-hand side).

**Example 1:** prove (A + C)(A' + C') = AC' + A'C.

$$
\begin{aligned}
\text{LHS} &= (A+C)(\overline{A}+\overline{C}) \\
&= A\overline{A} + A\overline{C} + C\overline{A} + C\overline{C} && \text{distributive} \\
&= A\overline{C} + \overline{A}C && \text{complement} \\
&= \text{RHS}
\end{aligned}
$$

**Example 2 (consensus):** prove AB + A'C + BC = AB + A'C.

$$
\begin{aligned}
\text{LHS} &= AB + \overline{A}C + BC(A+\overline{A}) \\
&= AB + ABC + \overline{A}C + \overline{A}BC \\
&= AB(1+C) + \overline{A}C(1+B) \\
&= AB + \overline{A}C = \text{RHS}
\end{aligned}
$$

## Karnaugh maps

A **K-map** (Karnaugh map) is a truth table drawn as a grid, where boxes next to each other differ in only one variable. That is why the labels go 00, 01, 11, 10.

1. Put a 1 in each box where the function is 1.
2. Circle groups of 1, 2, 4 or 8 boxes, as big as you can. Groups can wrap around the edges.
3. For each group, keep only the variables that stay the same.
4. OR the groups together. A **don't care** (an input mix whose output does not matter) may be used if it helps.

<figure class="diagram"><svg viewBox="0 0 640 240" role="img" aria-label="Four variable K-map with the four corners grouped"><text x="200" y="34" text-anchor="middle" style="fill:var(--text);font-size:14px">F = Σm(0, 2, 8, 10) = B′D′</text><text x="114" y="54" text-anchor="end" style="fill:var(--muted);font-size:12px">AB\CD</text><text x="140" y="54" text-anchor="middle" style="fill:var(--muted);font-size:12px">00</text><text x="180" y="54" text-anchor="middle" style="fill:var(--muted);font-size:12px">01</text><text x="220" y="54" text-anchor="middle" style="fill:var(--muted);font-size:12px">11</text><text x="260" y="54" text-anchor="middle" style="fill:var(--muted);font-size:12px">10</text><text x="110" y="85" text-anchor="end" style="fill:var(--muted);font-size:12px">00</text><rect x="120" y="60" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><rect x="124" y="64" width="32" height="32" rx="8" style="fill:none;stroke:var(--accent-2);stroke-width:2"/><text x="140" y="85" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><rect x="160" y="60" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="180" y="85" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="200" y="60" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="220" y="85" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="240" y="60" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><rect x="244" y="64" width="32" height="32" rx="8" style="fill:none;stroke:var(--accent-2);stroke-width:2"/><text x="260" y="85" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><text x="110" y="125" text-anchor="end" style="fill:var(--muted);font-size:12px">01</text><rect x="120" y="100" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="140" y="125" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="160" y="100" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="180" y="125" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="200" y="100" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="220" y="125" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="240" y="100" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="260" y="125" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><text x="110" y="165" text-anchor="end" style="fill:var(--muted);font-size:12px">11</text><rect x="120" y="140" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="140" y="165" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="160" y="140" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="180" y="165" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="200" y="140" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="220" y="165" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="240" y="140" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="260" y="165" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><text x="110" y="205" text-anchor="end" style="fill:var(--muted);font-size:12px">10</text><rect x="120" y="180" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><rect x="124" y="184" width="32" height="32" rx="8" style="fill:none;stroke:var(--accent-2);stroke-width:2"/><text x="140" y="205" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><rect x="160" y="180" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="180" y="205" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="200" y="180" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="220" y="205" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="240" y="180" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><rect x="244" y="184" width="32" height="32" rx="8" style="fill:none;stroke:var(--accent-2);stroke-width:2"/><text x="260" y="205" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><text x="470" y="120" text-anchor="middle" style="fill:var(--text);font-size:14px">the four corners</text><text x="470" y="142" text-anchor="middle" style="fill:var(--text);font-size:14px">are neighbours</text></svg></figure>

Each time a group doubles in size, one variable drops out.

## Minterms and maxterms

| | Minterm m | Maxterm M |
| --- | --- | --- |
| What it is | AND of every variable | OR of every variable |
| Is | 1 for exactly one row | 0 for exactly one row |
| Complement a variable when its bit is | 0 | 1 |
| Row 5 (A B C = 101) | A B' C | A' + B + C' |

A function is the OR of its **minterms** (the rows that give 1), called **sum of products**. It is also the AND of its **maxterms** (the rows that give 0), called **product of sums**. Row numbers that are not in one list are in the other, and M = m'.

$$
F = \sum m(1,5,6,7) = \prod M(0,2,3,4)
$$

On a K-map, circle the 1s for a sum of products. Circle the 0s for a product of sums: each group becomes an OR term, with the variables flipped.

<figure class="diagram"><svg viewBox="0 0 640 160" role="img" aria-label="K-map with the zeros marked"><text x="310" y="29" text-anchor="middle" style="fill:var(--text);font-size:14px">circle the 0s for maxterms</text><text x="224" y="49" text-anchor="end" style="fill:var(--muted);font-size:12px">A\BC</text><text x="250" y="49" text-anchor="middle" style="fill:var(--muted);font-size:12px">00</text><text x="290" y="49" text-anchor="middle" style="fill:var(--muted);font-size:12px">01</text><text x="330" y="49" text-anchor="middle" style="fill:var(--muted);font-size:12px">11</text><text x="370" y="49" text-anchor="middle" style="fill:var(--muted);font-size:12px">10</text><text x="220" y="80" text-anchor="end" style="fill:var(--muted);font-size:12px">0</text><rect x="230" y="55" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><rect x="234" y="59" width="32" height="32" rx="8" style="fill:none;stroke:var(--accent-2);stroke-width:2"/><text x="250" y="80" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="270" y="55" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="290" y="80" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><rect x="310" y="55" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><rect x="314" y="59" width="32" height="32" rx="8" style="fill:none;stroke:var(--accent-2);stroke-width:2"/><text x="330" y="80" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="350" y="55" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><rect x="354" y="59" width="32" height="32" rx="8" style="fill:none;stroke:var(--accent-2);stroke-width:2"/><text x="370" y="80" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><text x="220" y="120" text-anchor="end" style="fill:var(--muted);font-size:12px">1</text><rect x="230" y="95" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><rect x="234" y="99" width="32" height="32" rx="8" style="fill:none;stroke:var(--accent-2);stroke-width:2"/><text x="250" y="120" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="270" y="95" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="290" y="120" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><rect x="310" y="95" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="330" y="120" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><rect x="350" y="95" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="370" y="120" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text></svg></figure>

The groups of 0s are A = 0, B = 1 and B = 0, C = 0, so:

$$
F = (A+\overline{B})(B+C) = AB + \overline{B}C
$$


## Three-variable example

<figure class="diagram"><svg viewBox="0 0 640 170" role="img" aria-label="Three variable K-map with a wrapping group"><text x="308" y="29" text-anchor="middle" style="fill:var(--text);font-size:14px">F = Σm(0, 2, 4, 5, 6)</text><text x="214" y="49" text-anchor="end" style="fill:var(--muted);font-size:12px">A\BC</text><text x="242" y="49" text-anchor="middle" style="fill:var(--muted);font-size:12px">00</text><text x="286" y="49" text-anchor="middle" style="fill:var(--muted);font-size:12px">01</text><text x="330" y="49" text-anchor="middle" style="fill:var(--muted);font-size:12px">11</text><text x="374" y="49" text-anchor="middle" style="fill:var(--muted);font-size:12px">10</text><text x="210" y="82" text-anchor="end" style="fill:var(--muted);font-size:12px">0</text><rect x="220" y="55" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="242" y="82" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><rect x="264" y="55" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="286" y="82" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="308" y="55" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="330" y="82" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="352" y="55" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="374" y="82" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><text x="210" y="126" text-anchor="end" style="fill:var(--muted);font-size:12px">1</text><rect x="220" y="99" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="242" y="126" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><rect x="264" y="99" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="286" y="126" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><rect x="308" y="99" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="330" y="126" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="352" y="99" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="374" y="126" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><rect x="224" y="59" width="36" height="80" rx="12" style="fill:none;stroke:var(--accent-2);stroke-width:3"/><rect x="356" y="59" width="36" height="80" rx="12" style="fill:none;stroke:var(--accent-2);stroke-width:3"/><rect x="228" y="107" width="72" height="28" rx="12" style="fill:none;stroke:var(--text);stroke-width:3"/><text x="420" y="85" text-anchor="start" style="fill:var(--accent-2);font-size:14px">orange: C′ (wraps)</text><text x="420" y="115" text-anchor="start" style="fill:var(--text);font-size:14px">dark: AB′</text></svg></figure>

$$
F = \overline{C} + A\overline{B}
$$

## Four-variable example with don't cares

F = Σm(1, 3, 7, 11, 15), and inputs 0, 2 and 5 never matter. Count an X as a 1 only when it makes a group bigger.

<figure class="diagram"><svg viewBox="0 0 640 250" role="img" aria-label="Four variable K-map using a don't care"><text x="308" y="29" text-anchor="middle" style="fill:var(--text);font-size:14px">with don’t cares (X)</text><text x="214" y="49" text-anchor="end" style="fill:var(--muted);font-size:12px">AB\CD</text><text x="242" y="49" text-anchor="middle" style="fill:var(--muted);font-size:12px">00</text><text x="286" y="49" text-anchor="middle" style="fill:var(--muted);font-size:12px">01</text><text x="330" y="49" text-anchor="middle" style="fill:var(--muted);font-size:12px">11</text><text x="374" y="49" text-anchor="middle" style="fill:var(--muted);font-size:12px">10</text><text x="210" y="82" text-anchor="end" style="fill:var(--muted);font-size:12px">00</text><rect x="220" y="55" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="242" y="82" text-anchor="middle" style="fill:var(--text);font-size:14px">X</text><rect x="264" y="55" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="286" y="82" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><rect x="308" y="55" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="330" y="82" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><rect x="352" y="55" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="374" y="82" text-anchor="middle" style="fill:var(--text);font-size:14px">X</text><text x="210" y="126" text-anchor="end" style="fill:var(--muted);font-size:12px">01</text><rect x="220" y="99" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="242" y="126" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="264" y="99" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="286" y="126" text-anchor="middle" style="fill:var(--text);font-size:14px">X</text><rect x="308" y="99" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="330" y="126" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><rect x="352" y="99" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="374" y="126" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><text x="210" y="170" text-anchor="end" style="fill:var(--muted);font-size:12px">11</text><rect x="220" y="143" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="242" y="170" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="264" y="143" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="286" y="170" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="308" y="143" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="330" y="170" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><rect x="352" y="143" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="374" y="170" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><text x="210" y="214" text-anchor="end" style="fill:var(--muted);font-size:12px">10</text><rect x="220" y="187" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="242" y="214" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="264" y="187" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="286" y="214" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="308" y="187" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="330" y="214" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><rect x="352" y="187" width="44" height="44" style="fill:var(--surface);stroke:var(--muted)"/><text x="374" y="214" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="312" y="59" width="36" height="168" rx="12" style="fill:none;stroke:var(--accent-2);stroke-width:3"/><rect x="272" y="63" width="72" height="72" rx="12" style="fill:none;stroke:var(--text);stroke-width:3"/><text x="420" y="85" text-anchor="start" style="fill:var(--accent-2);font-size:14px">orange: CD</text><text x="420" y="115" text-anchor="start" style="fill:var(--text);font-size:14px">dark: A′D</text></svg></figure>

$$
F = CD + \overline{A}D
$$

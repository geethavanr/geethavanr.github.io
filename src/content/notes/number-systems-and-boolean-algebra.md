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

**Two's complement** stores negative numbers: invert every bit and add 1. In 4 bits, 3 = 0011 and −3 = 1101. The range is −8 to 7.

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

## Karnaugh maps

A K-map is a truth table arranged so that neighbouring cells differ in only one variable. That is why the labels go 00, 01, 11, 10.

1. Put a 1 in each cell where the function is 1.
2. Circle groups of 1, 2, 4 or 8 cells, as large as possible. Edges wrap around.
3. In each group, keep only the variables that do not change.
4. OR the groups together. Don't-care cells may be used if they help.

<figure class="diagram"><svg viewBox="0 0 640 240" role="img" aria-label="Four variable K-map with the four corners grouped"><text x="200" y="34" text-anchor="middle" style="fill:var(--text);font-size:14px">F = Σm(0, 2, 8, 10) = B′D′</text><text x="114" y="54" text-anchor="end" style="fill:var(--muted);font-size:12px">AB\CD</text><text x="140" y="54" text-anchor="middle" style="fill:var(--muted);font-size:12px">00</text><text x="180" y="54" text-anchor="middle" style="fill:var(--muted);font-size:12px">01</text><text x="220" y="54" text-anchor="middle" style="fill:var(--muted);font-size:12px">11</text><text x="260" y="54" text-anchor="middle" style="fill:var(--muted);font-size:12px">10</text><text x="110" y="85" text-anchor="end" style="fill:var(--muted);font-size:12px">00</text><rect x="120" y="60" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><rect x="124" y="64" width="32" height="32" rx="8" style="fill:none;stroke:var(--accent-2);stroke-width:2"/><text x="140" y="85" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><rect x="160" y="60" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="180" y="85" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="200" y="60" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="220" y="85" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="240" y="60" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><rect x="244" y="64" width="32" height="32" rx="8" style="fill:none;stroke:var(--accent-2);stroke-width:2"/><text x="260" y="85" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><text x="110" y="125" text-anchor="end" style="fill:var(--muted);font-size:12px">01</text><rect x="120" y="100" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="140" y="125" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="160" y="100" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="180" y="125" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="200" y="100" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="220" y="125" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="240" y="100" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="260" y="125" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><text x="110" y="165" text-anchor="end" style="fill:var(--muted);font-size:12px">11</text><rect x="120" y="140" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="140" y="165" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="160" y="140" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="180" y="165" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="200" y="140" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="220" y="165" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="240" y="140" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="260" y="165" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><text x="110" y="205" text-anchor="end" style="fill:var(--muted);font-size:12px">10</text><rect x="120" y="180" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><rect x="124" y="184" width="32" height="32" rx="8" style="fill:none;stroke:var(--accent-2);stroke-width:2"/><text x="140" y="205" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><rect x="160" y="180" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="180" y="205" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="200" y="180" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="220" y="205" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="240" y="180" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><rect x="244" y="184" width="32" height="32" rx="8" style="fill:none;stroke:var(--accent-2);stroke-width:2"/><text x="260" y="205" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><text x="470" y="120" text-anchor="middle" style="fill:var(--text);font-size:14px">the four corners</text><text x="470" y="142" text-anchor="middle" style="fill:var(--text);font-size:14px">are neighbours</text></svg></figure>

Each time a group doubles, one variable drops out.

## Minterms and maxterms

| | Minterm m | Maxterm M |
| --- | --- | --- |
| What it is | AND of every variable | OR of every variable |
| Is | 1 for exactly one row | 0 for exactly one row |
| Complement a variable when its bit is | 0 | 1 |
| Row 5 (A B C = 101) | A B' C | A' + B + C' |

A function is the OR of its minterms (**sum of products**) or the AND of its maxterms (**product of sums**). The row numbers not in one list make up the other, and M = m'.

$$
F = \sum m(1,5,6,7) = \prod M(0,2,3,4)
$$

On a K-map, circle the 1s for a sum of products. Circle the 0s for a product of sums: each group becomes an OR term, with the variables flipped.

<figure class="diagram"><svg viewBox="0 0 640 160" role="img" aria-label="K-map with the zeros marked"><text x="310" y="29" text-anchor="middle" style="fill:var(--text);font-size:14px">circle the 0s for maxterms</text><text x="224" y="49" text-anchor="end" style="fill:var(--muted);font-size:12px">A\BC</text><text x="250" y="49" text-anchor="middle" style="fill:var(--muted);font-size:12px">00</text><text x="290" y="49" text-anchor="middle" style="fill:var(--muted);font-size:12px">01</text><text x="330" y="49" text-anchor="middle" style="fill:var(--muted);font-size:12px">11</text><text x="370" y="49" text-anchor="middle" style="fill:var(--muted);font-size:12px">10</text><text x="220" y="80" text-anchor="end" style="fill:var(--muted);font-size:12px">0</text><rect x="230" y="55" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><rect x="234" y="59" width="32" height="32" rx="8" style="fill:none;stroke:var(--accent-2);stroke-width:2"/><text x="250" y="80" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="270" y="55" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="290" y="80" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><rect x="310" y="55" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><rect x="314" y="59" width="32" height="32" rx="8" style="fill:none;stroke:var(--accent-2);stroke-width:2"/><text x="330" y="80" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="350" y="55" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><rect x="354" y="59" width="32" height="32" rx="8" style="fill:none;stroke:var(--accent-2);stroke-width:2"/><text x="370" y="80" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><text x="220" y="120" text-anchor="end" style="fill:var(--muted);font-size:12px">1</text><rect x="230" y="95" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><rect x="234" y="99" width="32" height="32" rx="8" style="fill:none;stroke:var(--accent-2);stroke-width:2"/><text x="250" y="120" text-anchor="middle" style="fill:var(--text);font-size:14px">0</text><rect x="270" y="95" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="290" y="120" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><rect x="310" y="95" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="330" y="120" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><rect x="350" y="95" width="40" height="40" style="fill:var(--surface);stroke:var(--muted)"/><text x="370" y="120" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text></svg></figure>

The groups of 0s are A = 0, B = 1 and B = 0, C = 0, so:

$$
F = (A+\overline{B})(B+C) = AB + \overline{B}C
$$


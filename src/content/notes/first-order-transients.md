---
title: "Transient analysis: RC and RL circuits"
topic: "Circuits"
course: "ELE202"
order: 9
summary: "What happens just after a switch moves, in a circuit with one capacitor or one inductor."
date: 2026-12-25
draft: false
---

**Read first:** [capacitors and inductors](/notes/capacitors-inductors-transformers/) and [differential equations](/notes/differential-equations/).

A **transient** is what happens while a circuit moves from one steady state to the next.

## One formula

With one capacitor or inductor and DC sources, after the switch moves:

$$
x(t) = x(\infty) + \big[x(0^+) - x(\infty)\big]e^{-t/\tau}
$$

| Circuit | x | Time constant τ | Cannot jump |
| --- | --- | --- | --- |
| RC | capacitor voltage | R C | capacitor voltage |
| RL | inductor current | L / R | inductor current |

R is the Thévenin resistance that the capacitor or inductor sees.

<figure class="diagram"><svg viewBox="0 0 640 190" role="img" aria-label="Exponential rise and decay, reaching 63 percent and 37 percent after one time constant"><path d="M50 25V160H290" style="stroke:var(--muted);stroke-width:2;fill:none"/><polyline points="50,160 54,150 58,142 62,133 65,126 69,119 73,113 77,107 81,102 84,97 88,92 92,88 96,84 100,81 104,77 108,74 111,72 115,69 119,67 123,65 127,63 130,61 134,59 138,58 142,56 146,55 150,54 154,53 157,52 161,51 165,50 169,49 173,48 176,48 180,47 184,46 188,46 192,45 196,45 200,45 203,44 207,44 211,44 215,43 219,43 222,43 226,43 230,42 234,42 238,42 242,42 246,42 249,42 253,41 257,41 261,41 265,41 268,41 272,41 276,41 280,41" style="fill:none;stroke:var(--accent-2);stroke-width:2.5"/><text x="170" y="18" text-anchor="middle" style="fill:var(--text);font-size:13px">charging (rising)</text><text x="170" y="182" text-anchor="middle" style="fill:var(--text);font-size:12px">time, 0 to 5τ</text><path d="M96 160V84" style="stroke:var(--muted);stroke-width:2;fill:none"/><text x="102" y="150" text-anchor="start" style="fill:12;font-size:14px">63% at τ</text><path d="M360 25V160H600" style="stroke:var(--muted);stroke-width:2;fill:none"/><polyline points="360,40 364,50 368,58 372,67 375,74 379,81 383,87 387,93 391,98 394,103 398,108 402,112 406,116 410,119 414,123 418,126 421,128 425,131 429,133 433,135 437,137 440,139 444,141 448,142 452,144 456,145 460,146 464,147 467,148 471,149 475,150 479,151 483,152 486,152 490,153 494,154 498,154 502,155 506,155 510,155 513,156 517,156 521,156 525,157 529,157 532,157 536,157 540,158 544,158 548,158 552,158 556,158 559,158 563,159 567,159 571,159 575,159 578,159 582,159 586,159 590,159" style="fill:none;stroke:var(--accent-2);stroke-width:2.5"/><text x="480" y="18" text-anchor="middle" style="fill:var(--text);font-size:13px">discharging (decaying)</text><text x="480" y="182" text-anchor="middle" style="fill:var(--text);font-size:12px">time, 0 to 5τ</text><path d="M406 160V116" style="stroke:var(--muted);stroke-width:2;fill:none"/><text x="412" y="100" text-anchor="start" style="fill:12;font-size:14px">37% at τ</text></svg></figure>

After about 5τ the change is over.

## Method

1. Just before the switch moves, find the capacitor voltage (treat it as a break) or the inductor current (treat it as a wire).
2. That value stays the same just after.
3. Find the final value the same way.
4. Find R and τ.
5. Put them in the formula.

## RC example

10 V charges an empty 100 μF capacitor through 1 kΩ. τ = 0.1 s.

$$
v(t) = 10\left(1 - e^{-10t}\right) \qquad i(t) = 10\,e^{-10t}\text{ mA}
$$

At t = τ the voltage is 6.32 V.

## RL example

12 V is switched onto 6 Ω in series with 3 H. τ = 0.5 s.

$$
i(t) = 2\left(1 - e^{-2t}\right)\text{ A} \qquad v_L(t) = 12\,e^{-2t}\text{ V}
$$

## With a Thévenin step

12 V with 6 Ω on top and 3 Ω to ground feeds a 0.5 F capacitor. V\_th = 4 V and R\_th = 2 Ω, so τ = 1 s and v(t) = 4(1 − e^(−t)).

Two energy storing parts give a [second-order circuit](/notes/second-order-circuits/).

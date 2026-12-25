---
title: "Circuit elements and polarity"
topic: "Circuits"
course: "ELE202"
order: 3
summary: "Sources and components, plus and minus terminals, positive and negative voltage, and who supplies power."
date: 2026-12-25
draft: false
---

**Read first:** [charge, current and voltage](/notes/charge-current-and-voltage/).

## Elements

| Element | Kind | What it does |
| --- | --- | --- |
| Voltage source | active | holds a set voltage, whatever the current |
| Current source | active | drives a set current, whatever the voltage |
| Resistor | passive | turns energy into heat: v = iR |
| Capacitor | passive | stores energy in an electric field: i = C dv/dt |
| Inductor | passive | stores energy in a magnetic field: v = L di/dt |

A **DC** (direct current) source is steady. An **AC** (alternating current) source varies as a sine wave. R, L and C are the same parts in both; what changes is how you analyze them.

## Plus and minus terminals

Voltage is measured from one point to another:

$$
v_{ab} = V_a - V_b
$$

With Va = 3 V and Vb = 8 V, vab = −5 V, and vba = +5 V. A negative answer is not an error: the real + end is the other one.

## Passive sign convention

<figure class="diagram"><svg viewBox="0 0 640 125" role="img" aria-label="Passive sign convention: the current arrow enters the terminal marked plus"><path d="M180 70H280M360 70H460" style="stroke:var(--text);stroke-width:2;fill:none"/><rect x="280" y="50" width="80" height="40" style="fill:var(--surface);stroke:var(--text);stroke-width:2"/><text x="320" y="75" text-anchor="middle" style="fill:var(--text);font-size:13px">element</text><text x="265" y="52" text-anchor="end" style="fill:18;font-size:14px">+</text><text x="375" y="52" text-anchor="start" style="fill:18;font-size:14px">−</text><text x="320" y="30" text-anchor="middle" style="fill:var(--text);font-size:14px">v</text><path d="M190 90H250M242 84L250 90L242 96" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><text x="215" y="112" text-anchor="middle" style="fill:var(--text);font-size:13px">i into the + terminal</text></svg></figure>

Draw the current arrow **into** the + terminal. Then p = vi is the power **absorbed**, and Ohm's law is v = +iR. If the arrow leaves the + terminal, write v = −iR and p = −vi.

| p | Meaning |
| --- | --- |
| positive | the element absorbs power |
| negative | the element supplies power |

All the powers in a circuit add to zero.

## Practice problems

**1. An element has 5 V across it and 2 A entering the + terminal. What is its power?**

p = 10 W, absorbed.

**2. A 9 V battery pushes 0.5 A out of its + terminal. What is its power?**

The current entering + is −0.5 A, so p = −4.5 W: it supplies 4.5 W.

Next: [Ohm's and Kirchhoff's laws](/notes/intro-circuits/).

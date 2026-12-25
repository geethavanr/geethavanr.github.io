---
title: "Circuit elements and polarity"
topic: "Circuits"
course: "ELE202"
order: 3
summary: "Sources and parts, plus and minus ends, positive and negative voltage, and who gives power."
date: 2026-12-25
draft: false
---

**Read first:** [charge, current and voltage](/notes/charge-current-and-voltage/).

## Elements

| Element | Kind | What it does |
| --- | --- | --- |
| Voltage source | active (gives energy) | holds a set voltage, whatever the current |
| Current source | active (gives energy) | pushes a set current, whatever the voltage |
| Resistor | passive (does not make energy) | turns energy into heat: v = iR |
| Capacitor | passive | stores energy in an electric field: i = C dv/dt |
| Inductor | passive | stores energy in a magnetic field: v = L di/dt |

A **DC** (direct current) source stays the same. An **AC** (alternating current) source goes up and down like a sine wave. Resistors, inductors (L) and capacitors (C) are the same parts in both. Only the way you solve the circuit changes.

## Plus and minus terminals

Voltage is measured from one point to another:

$$
v_{ab} = V_a - V_b
$$

With Va = 3 V and Vb = 8 V, vab = −5 V, and vba = +5 V. A negative answer is not a mistake. It just means the real + end is the other one.

## Passive sign convention

<figure class="diagram"><svg viewBox="0 0 640 125" role="img" aria-label="Passive sign convention: the current arrow enters the terminal marked plus"><path d="M180 70H280M360 70H460" style="stroke:var(--text);stroke-width:2;fill:none"/><rect x="280" y="50" width="80" height="40" style="fill:var(--surface);stroke:var(--text);stroke-width:2"/><text x="320" y="75" text-anchor="middle" style="fill:var(--text);font-size:13px">element</text><text x="265" y="52" text-anchor="end" style="fill:18;font-size:14px">+</text><text x="375" y="52" text-anchor="start" style="fill:18;font-size:14px">−</text><text x="320" y="30" text-anchor="middle" style="fill:var(--text);font-size:14px">v</text><path d="M190 90H250M242 84L250 90L242 96" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><text x="215" y="112" text-anchor="middle" style="fill:var(--text);font-size:13px">i into the + terminal</text></svg></figure>

Draw the current arrow going **into** the + end. Then p = vi is the power **used** by the part, and Ohm's law is v = +iR. If the arrow comes out of the + end, write v = −iR and p = −vi.

| p | Meaning |
| --- | --- |
| positive | the element absorbs power |
| negative | the element supplies power |

If you add up the power of every part in a circuit, you get zero.

## Practice problems

**1. An element has 5 V across it and 2 A entering the + terminal. What is its power?**

p = 10 W, absorbed.

**2. A 9 V battery pushes 0.5 A out of its + terminal. What is its power?**

The current going into + is −0.5 A, so p = −4.5 W. A negative number means it gives 4.5 W.

Next: [Ohm's and Kirchhoff's laws](/notes/intro-circuits/).

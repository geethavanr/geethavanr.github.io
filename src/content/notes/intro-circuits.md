---
title: "Intro circuits: Ohm’s and Kirchhoff’s laws"
topic: "Circuits"
summary: "Three rules solve most beginner resistor circuits: Ohm’s law, the current law and the voltage law."
date: 2026-12-25
draft: false
order: 4
---

**Read first:** [charge, current and voltage](/notes/charge-current-and-voltage/).

Three rules solve most beginner resistor circuits: Ohm’s law, the current law and the voltage law.

## The quantities

| Quantity | Meaning | Unit |
| --- | --- | --- |
| Voltage V | Energy per unit charge between two points | volt |
| Current I | Rate of charge flow | ampere |
| Resistance R | Opposition to current | ohm |

## The three laws

$$
V = IR
$$

- **Current law (KCL, Kirchhoff’s current law):** the current going into a junction (node) equals the current coming out, because charge does not pile up there.
- **Voltage law (KVL, Kirchhoff’s voltage law):** go around any closed loop and add the voltage rises and drops. The total is zero, as long as no changing magnetic field passes through the loop.

## Series and parallel

In **series** (one after another) the current is the same. KVL gives V = IR₁ + IR₂, so R = R₁ + R₂. In **parallel** (side by side) the voltage is the same. KCL gives:

$$
\frac{1}{R} = \frac{1}{R_1} + \frac{1}{R_2}
$$

An unloaded voltage divider gives:

$$
V_{out} = V_{in}\,\frac{R_2}{R_1+R_2}
$$

## Worked example

A 12 V source connects to 2 Ω, followed by 6 Ω and 3 Ω side by side.

<figure class="diagram"><svg viewBox="0 0 760 340" role="img" aria-label="3 A splits into 1 A and 2 A" font-size="13"><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">3 A splits into 1 A and 2 A</text><path d="M200 90H600V290H200ZM440 90V290" stroke-width="2" fill="none" style="stroke:var(--muted)"></path><g stroke-width="1.5" style="fill:var(--surface);stroke:var(--text)"><circle cx="200" cy="190" r="26"></circle><rect x="270" y="76" width="80" height="28"></rect><rect x="426" y="150" width="28" height="80"></rect><rect x="586" y="150" width="28" height="80"></rect></g><circle cx="440" cy="90" r="4" style="fill:var(--text)"></circle><text x="162" y="194" text-anchor="end" style="fill:var(--text)">12 V</text><text x="200" y="184" text-anchor="middle" style="fill:var(--text)">+</text><text x="200" y="204" text-anchor="middle" style="fill:var(--text)">−</text><text x="310" y="66" text-anchor="middle" style="fill:var(--text)">2 Ω</text><text x="390" y="80" text-anchor="middle" style="fill:var(--text)">3 A</text><text x="466" y="194" style="fill:var(--text)">6 Ω, 1 A</text><text x="626" y="194" style="fill:var(--text)">3 Ω, 2 A</text></svg></figure>

1. The parallel pair is 2 Ω, so the total is 4 Ω.
2. The source current is 12 / 4 = 3 A.
3. The first resistor uses up 6 V, leaving 6 V across the pair.
4. The branch currents are 1 A and 2 A.

Check: 3 = 1 + 2 (KCL) and 12 = 6 + 6 (KVL).

## Power and what comes next

Power is P = VI, or I²R in a resistor. Next come capacitors, i = C dv/dt, and inductors, v = L di/dt, which lead into differential equations.

## Fun fact

Kirchhoff came up with his circuit laws in 1845, while he was still a student.

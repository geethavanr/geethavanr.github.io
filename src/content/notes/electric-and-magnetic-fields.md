---
title: "Electric and magnetic fields"
topic: "Circuits"
summary: "Capacitors store energy in an electric field and inductors store it in a magnetic field, so we learn about fields first."
date: 2026-12-25
draft: false
order: 7
---

**Read first:** [multivariable calculus](/notes/multivariable-calculus/), [the three theorems](/notes/green-stokes-divergence/).

Capacitors store energy in an electric field and inductors store it in a magnetic field, so we learn about fields first.

<figure class="diagram"><svg viewBox="0 0 760 320" role="img" aria-label="Electric field between plates, magnetic field around a wire" font-size="13"><defs><marker id="f-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--accent-2)"></path></marker></defs><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">Electric field between plates, magnetic field around a wire</text><g stroke-width="5" style="stroke:var(--text)"><path d="M90 90H310M90 240H310"></path></g><g stroke-width="2" style="stroke:var(--accent-2)"><path d="M120 96V232M160 96V232M200 96V232M240 96V232M280 96V232" marker-end="url(#f-a)"></path></g><g fill="none" stroke-width="2" style="stroke:var(--accent-2)"><circle cx="540" cy="165" r="40"></circle><circle cx="540" cy="165" r="75"></circle><path d="M580 165A40 40 0 0 0 540 125" marker-end="url(#f-a)"></path><path d="M615 165A75 75 0 0 0 540 90" marker-end="url(#f-a)"></path></g><circle cx="540" cy="165" r="12" fill="none" stroke-width="2" style="stroke:var(--text)"></circle><circle cx="540" cy="165" r="3" style="fill:var(--text)"></circle><text x="324" y="95" style="fill:var(--text)">+Q</text><text x="324" y="245" style="fill:var(--text)">-Q</text><text x="200" y="280" text-anchor="middle" style="fill:var(--text)">E points from + to -</text><text x="540" y="280" text-anchor="middle" style="fill:var(--text)">current out of the page, B circles it</text></svg></figure>

## Electric field

Charges push or pull each other. The **electric field** E is the force on each unit of positive charge.

$$
\mathbf{F} = q\mathbf{E} \qquad E_{\text{point}} = \frac{Q}{4\pi\varepsilon r^2}
$$

It points away from positive charge and toward negative charge. **Voltage** is the work needed to move each unit of charge between two points:

$$
V_b - V_a = -\int_a^b \mathbf{E}\cdot d\mathbf{l}
$$

**Gauss’s law:** the total electric field passing out of a closed surface equals the charge inside divided by ε (a number that depends on the material). The divergence theorem turns this into ∇·E = ρ/ε, when the material is the same everywhere.

## Magnetic field

Moving charges, like a current, make a **magnetic field** B. Around a long straight wire it forms circles. Point your right thumb along the current, and your fingers curl the way B goes.

$$
B = \frac{\mu_0 I}{2\pi r}
$$

Winding the wire into a coil adds the fields together. Inside a long coil (a solenoid) with n turns per metre, B = μnI.

## Changing fields: Faraday’s law

**Magnetic flux** Φ is how much B passes through a loop. When the flux changes, it creates a voltage:

$$
\mathcal{E} = -N\frac{d\Phi}{dt}
$$

The minus sign is **Lenz’s law**: the new voltage pushes against the change that caused it.

## Fun fact

Michael Faraday discovered electromagnetic induction in 1831.

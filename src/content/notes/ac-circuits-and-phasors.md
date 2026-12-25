---
title: "Electronic circuits: AC and phasors"
topic: "Circuits"
order: 11
summary: "A phasor swaps a sine wave for one complex number, so AC circuits can be solved with algebra."
date: 2026-12-25
draft: false
---

**Read first:** [complex numbers](/notes/complex-numbers/), [capacitors and inductors](/notes/capacitors-inductors-transformers/).

A phasor swaps a sine wave for one complex number, so AC (alternating current) circuits can be solved with algebra.

## From sine wave to phasor

$$
v(t) = V_m\cos(\omega t + \varphi) \;\leftrightarrow\; \mathbf{V} = V_m\angle\varphi
$$

This works for linear circuits that have settled down (**steady state**), with one frequency. Taking a derivative in time becomes multiplying by jω.

## Impedance

| Part | Impedance | Phase |
| --- | --- | --- |
| Resistor | R | Voltage and current in phase |
| Inductor | jωL | Voltage leads current by 90° |
| Capacitor | 1/(jωC) | Current leads voltage by 90° |

Ohm’s law, KCL (Kirchhoff’s current law) and KVL (Kirchhoff’s voltage law) all still work with phasors.

## Worked example: series RC

Take 10∠0° V, R = 1 kΩ, C = 1 μF and ω = 1000 rad/s.

1. Z = 1000 - j1000 = 1414∠-45° Ω.
2. I = V/Z = 7.07∠45° mA.
3. The resistor has 7.07∠45° V and the capacitor 7.07∠-45° V.

The two add like arrows to give 10∠0°, even though their lengths add to 14.14.

<figure class="diagram"><svg viewBox="0 0 760 370" role="img" aria-label="Resistor and capacitor phasors add to the source" font-size="13"><defs><marker id="ph-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--accent-2)"></path></marker><marker id="ph-i" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--text)"></path></marker></defs><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">Resistor and capacitor phasors add to the source</text><path d="M240 200H560M280 340V60" fill="none" style="stroke:var(--muted)"></path><path d="M400 100L500 200M400 300L500 200" stroke-dasharray="4 4" fill="none" style="stroke:var(--muted)"></path><g transform="translate(20 0)"></g><path d="M300 200H500" stroke-width="2.5" marker-end="url(#ph-i)" style="stroke:var(--text)"></path><path d="M300 200L400 100M300 200L400 300" stroke-width="2.5" marker-end="url(#ph-a)" style="stroke:var(--accent-2)"></path><text x="512" y="190" font-weight="600" style="fill:var(--text)">source 10 V at 0°</text><text x="410" y="92" style="fill:var(--text)">resistor 7.07 V at 45°</text><text x="410" y="318" style="fill:var(--text)">capacitor 7.07 V at -45°</text></svg></figure>

## Every DC method works on phasors

Turn each part into an impedance. Then use the same tools as before: series and parallel, dividers, node and mesh analysis, superposition, source transformation and Thévenin or Norton. The only difference is that the numbers are complex.

| Part | To the phasor domain |
| --- | --- |
| Capacitor C | $Z_C = \dfrac{1}{j\omega C} = -\dfrac{j}{\omega C}$ |
| Inductor L | $Z_L = j\omega L$ |

**Example:** 10∠0° V drives 3 Ω in series with an inductor where ωL = 4 Ω. I = 10/(3 + j4) = 2∠−53.1° A, so the current is behind the voltage (it **lags**).

If sources have **different frequencies**, solve each one on its own and add the answers as functions of time, not as phasors.

## Complex conjugate and magnitude

The **conjugate** of z = a + jb is z* = a − jb: same length, opposite angle. Multiplying them gives the length squared:

$$
zz^* = a^2+b^2 = |z|^2
$$

## Complex power

With **peak** phasors, divide by 2. With **rms** phasors, do not divide:

$$
S = \tfrac12\mathbf{V}\mathbf{I}^* = \mathbf{V}_{rms}\mathbf{I}_{rms}^* = P + jQ
$$

Using the conjugate makes the angle of S equal θ_v − θ_i, which is the angle of the load.

| Part | Meaning | Unit |
| --- | --- | --- |
| P, the real part | Average power actually used | W |
| Q, the imaginary part | Power that goes back and forth into L and C | var |
| the size of S | Apparent power | VA |

Inductive loads have Q > 0 and capacitive loads Q < 0. Also S = |I_rms|²Z.

**Example (the series RC (resistor and capacitor) above):** peak V = 10∠0° V and I = 7.07∠45° mA, so S = ½(10)(7.07∠−45°) mVA = 25 mW − j25 mvar.

## Filters, resonance and power

- An RC low-pass, measured across C, has its cutoff at ω = 1/RC.
- An ideal LC (inductor and capacitor) circuit resonates at ω₀ = 1/√(LC).
- Average power is V\_rms I\_rms cos θ, and cos θ is the power factor.

## Fun fact

Charles Steinmetz made phasor methods popular in AC engineering in the 1890s.

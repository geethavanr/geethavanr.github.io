---
title: "Operational amplifiers"
topic: "Circuits"
order: 13
summary: "How op-amps work, the ways they are used, and how to solve op-amp circuits."
date: 2026-12-25
draft: false
---

An op-amp (operational amplifier) makes the difference between its two inputs much bigger:

$$
V_{out} = A\,(V_+ - V_-)
$$

A is huge, often 100,000 or more. The output cannot go past the **supply rails**, which are the voltages that power the op-amp.

**Read first:** [Intro circuits: Ohm’s and Kirchhoff’s laws](/notes/intro-circuits/), [Electronic circuits: DC](/notes/dc-circuits/).

## The ideal op-amp

- Infinite gain.
- No current flows into either input.
- Zero output resistance.

## Modes of operation

| Mode | Feedback | What happens |
| --- | --- | --- |
| Open loop (comparator) | None | Output slams to one rail, depending on which input is higher |
| Linear amplifier | Negative (output to the − input) | The op-amp holds the two inputs at nearly the same voltage |
| Schmitt trigger | Positive (output to the + input) | Output sits at a rail, with two different switching thresholds |
| Saturation | Any | The answer would exceed a rail, so the output clips there |

## The two golden rules

With **negative feedback** and the output **not saturated**:

1. The voltage between the inputs is zero: V+ = V−.
2. No current flows into the inputs.

## Virtual ground

If the + input is connected to ground, rule 1 puts the − input at 0 V too. It is not really wired to ground, so we call it a **virtual ground**.

## How to solve a problem

1. Check for negative feedback. If there is none, the golden rules do not apply.
2. Find V+.
3. Set V− equal to V+.
4. Write KCL (Kirchhoff’s current law) at the − input (no current goes into the op-amp).
5. Solve for Vout, then check it is within the rails.

## Worked example: inverting amplifier

<figure class="diagram"><svg viewBox="0 0 640 260" role="img" aria-label="Inverting op-amp with input resistor and feedback resistor"><path d="M70 120H130M200 120H340M270 120V45H320M390 45H500V140M450 140H560M340 160H300V205M285 205H315M291 213H309M297 221H303" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M340 90V190L450 140Z" style="stroke:var(--text);stroke-width:2;fill:none"/><rect x="130" y="110" width="70" height="20" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><rect x="320" y="35" width="70" height="20" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><circle cx="270" cy="120" r="4" style="fill:var(--accent-2)"/><circle cx="500" cy="140" r="4" style="fill:var(--text)"/><text x="65" y="125" text-anchor="end" style="fill:var(--text);font-size:15px">Vin</text><text x="566" y="145" text-anchor="start" style="fill:var(--text);font-size:15px">Vout</text><text x="165" y="100" text-anchor="middle" style="fill:var(--text);font-size:15px">Rin</text><text x="355" y="25" text-anchor="middle" style="fill:var(--text);font-size:15px">Rf</text><text x="355" y="125" text-anchor="middle" style="fill:var(--text);font-size:15px">−</text><text x="355" y="165" text-anchor="middle" style="fill:var(--text);font-size:15px">+</text><text x="262" y="145" text-anchor="end" style="fill:var(--text);font-size:15px">virtual ground (0 V)</text></svg></figure>

The − input is at 0 V, so the current through Rin must all continue through Rf:

$$
\frac{V_{in}-0}{R_{in}} = \frac{0-V_{out}}{R_f} \;\Rightarrow\; V_{out} = -\frac{R_f}{R_{in}}V_{in}
$$

With Rin = 1 kΩ, Rf = 10 kΩ and Vin = 0.5 V, the output is −5 V. With ±12 V supplies that is fine. With Vin = 2 V the formula gives −20 V, so the output gets cut off (**clips**) near −12 V.

## Summing amplifier

The − input is a virtual ground, so each input pushes its own current without affecting the others. All the currents flow through Rf:

$$
\frac{V_1}{R_1}+\frac{V_2}{R_2} = -\frac{V_{out}}{R_f} \;\Rightarrow\; V_{out} = -R_f\left(\frac{V_1}{R_1}+\frac{V_2}{R_2}\right)
$$

With equal resistors the output is −(V1 + V2).

## Difference amplifier

V1 goes through R1 to the − input, with Rf as feedback. V2 goes through R1 to the + input, with Rf from there to ground. The divider gives

$$
V_+ = V_2\,\frac{R_f}{R_1+R_f}
$$

Set V− equal to V+ and write KCL at the − input:

$$
\frac{V_1-V_-}{R_1} = \frac{V_- - V_{out}}{R_f} \;\Rightarrow\; V_{out} = \frac{R_f}{R_1}(V_2-V_1)
$$

This only works if the two resistor ratios match. Here the − input sits at V+, so it is not a virtual ground.

## Common circuits

| Circuit | Output |
| --- | --- |
| Inverting | −(Rf/Rin) Vin |
| Non-inverting | (1 + Rf/Rg) Vin |
| Buffer (voltage follower) | Vin |
| Summing (inverting) | −Rf (V1/R1 + V2/R2) |
| Difference, matched resistor ratios | (Rf/Rin)(V2 − V1) |
| Integrator | −(1/RC) ∫ Vin dt |
| Differentiator | −RC dVin/dt |

## Real op-amps

Real op-amps have limits. Gain drops as frequency goes up (**gain-bandwidth product**). The output can only change so fast (**slew rate**). There is also a small unwanted voltage at the input (**offset voltage**).

## Fun fact

They are called operational because early ones did math operations, such as adding and integrating, inside analog computers.

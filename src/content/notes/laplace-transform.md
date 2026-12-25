---
title: "Laplace transform"
topic: "Signals"
order: 2
summary: "The Laplace transform turns differential equations into algebra."
date: 2026-12-25
draft: false
---

The Laplace transform turns differential equations into algebra.

$$
F(s) = \int_0^{\infty} f(t)e^{-st}\,dt
$$

It only exists for values of s where the integral gives a finite answer (**converges**).

**Read first:** [derivatives](/notes/derivatives/), [integrals](/notes/integrals/), [complex numbers](/notes/complex-numbers/), [differential equations](/notes/differential-equations/) and [capacitors and inductors](/notes/capacitors-inductors-transformers/).

## Time domain and s-domain

<figure class="diagram"><svg viewBox="0 0 640 210" role="img" aria-label="Solve by going from the time domain to the s-domain, doing algebra, and coming back"><rect x="20" y="20" width="220" height="56" rx="6" style="fill:var(--surface);stroke:var(--accent-2)"/><text x="130" y="44" text-anchor="middle" style="fill:var(--text);font-size:14px">time domain</text><text x="130" y="63" text-anchor="middle" style="fill:var(--text);font-size:14px">differential equation</text><rect x="400" y="20" width="220" height="56" rx="6" style="fill:var(--surface);stroke:var(--accent-2)"/><text x="510" y="44" text-anchor="middle" style="fill:var(--text);font-size:14px">s-domain</text><text x="510" y="63" text-anchor="middle" style="fill:var(--text);font-size:14px">algebra</text><rect x="400" y="130" width="220" height="56" rx="6" style="fill:var(--surface);stroke:var(--accent-2)"/><text x="510" y="154" text-anchor="middle" style="fill:var(--text);font-size:14px">s-domain</text><text x="510" y="173" text-anchor="middle" style="fill:var(--text);font-size:14px">solve for Y(s)</text><rect x="20" y="130" width="220" height="56" rx="6" style="fill:var(--surface);stroke:var(--accent-2)"/><text x="130" y="154" text-anchor="middle" style="fill:var(--text);font-size:14px">time domain</text><text x="130" y="173" text-anchor="middle" style="fill:var(--text);font-size:14px">answer y(t)</text><path d="M240 48H390" style="stroke:var(--muted);stroke-width:2;fill:none"/><path d="M400 48l-12 -6v12Z" style="fill:var(--muted)"/><path d="M510 76V120" style="stroke:var(--muted);stroke-width:2;fill:none"/><path d="M510 130l-6 -12h12Z" style="fill:var(--muted)"/><path d="M400 158H250" style="stroke:var(--muted);stroke-width:2;fill:none"/><path d="M240 158l12 -6v12Z" style="fill:var(--muted)"/><text x="320" y="38" text-anchor="middle" style="fill:var(--muted);font-size:13px">Laplace transform</text><text x="520" y="108" style="fill:var(--muted);font-size:13px">algebra</text><text x="320" y="178" text-anchor="middle" style="fill:var(--muted);font-size:13px">inverse transform</text></svg></figure>

| | Time domain | s-domain (Laplace) |
| --- | --- | --- |
| Variable | t, in seconds | s = σ + jω, a complex frequency |
| Derivative | d/dt | multiply by s, subtract the initial value |
| Integral from 0 | ∫ | divide by s |
| Circuit equations | differential | algebraic |
| Good for seeing | what happens at each moment | stability, resonance, frequency response |

## The transform is linear

$$
\mathcal{L}\{a\,f(t) + b\,g(t)\} = a\,F(s) + b\,G(s)
$$

This is because the integral is **linear**: you can take it one term at a time and pull numbers out front. So you can transform an equation piece by piece, and split an answer into simple pieces to turn back. It does **not** mean the transform of a product is the product of the transforms.

## Derivatives become multiplication

$$
f'(t) \;\to\; sF(s) - f(0)
$$

If everything starts at zero, taking a derivative just becomes multiplying by s. That is the main reason it helps: v = L di/dt becomes V = sLI, which looks like Ohm's law.

## Common pairs

| f(t), t ≥ 0 | F(s) |
| --- | --- |
| 1 | 1/s |
| t | 1/s² |
| e^(at) | 1/(s - a) |
| sin ωt | ω/(s² + ω²) |
| cos ωt | s/(s² + ω²) |

## Deriving the derivative rule

Use integration by parts, and assume f(t)e^(-st) goes to 0 as time goes on forever:

$$
\mathcal{L}\{f'\} = \int_0^\infty f'(t)e^{-st}\,dt = \Big[f(t)e^{-st}\Big]_0^\infty + s\int_0^\infty f(t)e^{-st}\,dt = sF(s) - f(0)
$$

## Example: the capacitor again

Transform RC (resistor and capacitor) v’ + v = V with v(0) = 0:

$$
V_c(s) = \frac{V}{s(1+sRC)} = V\left(\frac{1}{s} - \frac{1}{s + 1/RC}\right)
$$

Inverting each term gives V(1 - e^(-t/RC)).

## Why it is useful for circuits

DC (direct current) analysis has nothing changing over time. Circuits that change over time need differential equations, and each extra separate capacitor or inductor raises the order. Laplace handles a linear circuit with fixed part values at **any order**, and includes the starting values automatically. It does not solve every differential equation: nonlinear ones, or ones whose coefficients change with time, usually need other methods.

For the nth derivative:

$$
\mathcal{L}\{f^{(n)}\} = s^nF(s) - s^{n-1}f(0) - s^{n-2}f'(0) - \cdots - f^{(n-1)}(0)
$$

## Circuits in the s-domain

Transforming i = C dv/dt and v = L di/dt gives circuit models:

| Part | Impedance | Initial condition, as a series voltage source |
| --- | --- | --- |
| R | R | none |
| L | sL | L i(0), aiding the current |
| C | 1/(sC) | v(0)/s, keeping the capacitor's polarity |

Then use the DC tools: KVL (Kirchhoff’s voltage law), KCL (Kirchhoff’s current law), dividers, node analysis.

## Steps

1. Find the capacitor voltages and inductor currents at the start.
2. Redraw the circuit in the s-domain.
3. Solve for the unknown with algebra.
4. Split it into **partial fractions** (a sum of simpler fractions).
5. Invert each term using the table.

## Worked example: series RLC

R = 5 Ω, L = 1 H, C = 0.25 F, 10 V switched on, nothing stored. Divide the voltage across the capacitor:

$$
V_c(s) = \frac{10}{s}\cdot\frac{4/s}{5+s+4/s} = \frac{40}{s(s+1)(s+4)}
$$

$$
V_c(s) = \frac{10}{s} - \frac{40/3}{s+1} + \frac{10/3}{s+4}
$$

$$
v(t) = 10 - \tfrac{40}{3}e^{-t} + \tfrac{10}{3}e^{-4t}
$$

## Transfer functions

If everything starts at zero, the **transfer function** is output divided by input:

$$
H(s) = \frac{Y(s)}{X(s)}
$$

The output for any input is then Y(s) = H(s)X(s).

| Circuit | H(s) |
| --- | --- |
| RC low-pass | 1/(1 + sRC) |
| RC high-pass | sRC/(1 + sRC) |
| Series RLC (resistor, inductor and capacitor), output across C | 1/(s²LC + sRC + 1) |
| Inverting integrator | −1/(sRC) |

Put s = jω to get the **frequency response** used in [Bode plots](/notes/frequency-domain-and-bode-plots/). This works for stable circuits.

## More examples

**A differential equation.** y'' + 3y' + 2y = 0 with y(0) = 1 and y'(0) = 0:

$$
(s^2Y - s) + 3(sY - 1) + 2Y = 0 \;\Rightarrow\; Y = \frac{s+3}{(s+1)(s+2)} = \frac{2}{s+1} - \frac{1}{s+2}
$$

$$
y(t) = 2e^{-t} - e^{-2t}
$$

**Complex poles.** Complete the square:

$$
\frac{10}{s^2+2s+5} = 5\cdot\frac{2}{(s+1)^2+2^2} \;\to\; 5e^{-t}\sin 2t
$$

**Step response from a transfer function.** For the RC low-pass with a 1 V step, X = 1/s:

$$
Y = \frac{1}{s(1+sRC)} \;\to\; y(t) = 1 - e^{-t/RC}
$$

## Poles and stability

Poles are the values that make the bottom of a transfer function zero. Take a **causal** system (one that does not respond before its input arrives) whose transfer function is a fraction of polynomials. It is stable when every pole is in the left half of the s-plane.

<figure class="diagram"><svg viewBox="0 0 760 340" role="img" aria-label="Poles on the left are stable" font-size="13"><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">Poles in the left half of the s-plane are stable</text><rect x="160" y="60" width="220" height="250" fill-opacity="0.12" style="fill:var(--accent-2)"></rect><path d="M160 185H600M380 310V60" fill="none" style="stroke:var(--muted)"></path><path d="M264 119l12 12M276 119l-12 12M264 239l12 12M276 239l-12 12" stroke-width="2.5" fill="none" style="stroke:var(--text)"></path><text x="270" y="86" text-anchor="middle" font-weight="600" style="fill:var(--text)">stable: decays</text><text x="490" y="86" text-anchor="middle" font-weight="600" style="fill:var(--text)">unstable: grows</text><text x="610" y="189" style="fill:var(--text)">σ</text><text x="390" y="66" style="fill:var(--text)">jω</text><text x="284" y="144" style="fill:var(--text)">pole</text></svg></figure>

## Fun fact

Laplace served briefly as Napoleon’s interior minister.

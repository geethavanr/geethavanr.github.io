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

It is defined for the values of s where the integral converges.

## Common pairs

| f(t), t ≥ 0 | F(s) |
| --- | --- |
| 1 | 1/s |
| t | 1/s² |
| e^(at) | 1/(s - a) |
| sin ωt | ω/(s² + ω²) |
| cos ωt | s/(s² + ω²) |

## Deriving the derivative rule

Integrate by parts, assuming f(t)e^(-st) goes to 0 at infinity:

$$
\mathcal{L}\{f'\} = sF(s) - f(0)
$$

## Example: the capacitor again

Transform RC v’ + v = V with v(0) = 0:

$$
V_c(s) = \frac{V}{s(1+sRC)} = V\left(\frac{1}{s} - \frac{1}{s + 1/RC}\right)
$$

Inverting each term gives V(1 - e^(-t/RC)).

## Poles and stability

Poles are where a transfer function’s denominator is zero. A causal system with a rational transfer function is stable when every pole is in the left half-plane.

<figure class="diagram"><svg viewBox="0 0 760 340" role="img" aria-label="Poles on the left are stable" font-size="13"><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">Poles in the left half of the s-plane are stable</text><rect x="160" y="60" width="220" height="250" fill-opacity="0.12" style="fill:var(--accent-2)"></rect><path d="M160 185H600M380 310V60" fill="none" style="stroke:var(--muted)"></path><path d="M264 119l12 12M276 119l-12 12M264 239l12 12M276 239l-12 12" stroke-width="2.5" fill="none" style="stroke:var(--text)"></path><text x="270" y="86" text-anchor="middle" font-weight="600" style="fill:var(--text)">stable: decays</text><text x="490" y="86" text-anchor="middle" font-weight="600" style="fill:var(--text)">unstable: grows</text><text x="610" y="189" style="fill:var(--text)">σ</text><text x="390" y="66" style="fill:var(--text)">jω</text><text x="284" y="144" style="fill:var(--text)">pole</text></svg></figure>

## Fun fact

Laplace served briefly as Napoleon’s interior minister.

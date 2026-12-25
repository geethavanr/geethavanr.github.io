---
title: "Complex numbers"
topic: "Introductory calculus"
summary: "A complex number a + jb is a point on a flat plane, where j² = -1. Engineers use j because i already means current."
date: 2026-12-25
draft: false
order: 7
---

**Read first:** [trig identities](/notes/trig-identities/), [series](/notes/sequences-and-series/).

A complex number a + jb is a point on a flat plane, where j² = -1. Engineers use j because i already means current.

## Two forms

$$
z = a + jb = r e^{j\theta}, \quad r = \sqrt{a^2+b^2}
$$

θ is the angle measured from the right-hand axis, so check which quarter of the plane you are in. To add, use the a + jb form. To multiply, use the angle form: multiply the lengths and add the angles.

<figure class="diagram"><svg viewBox="0 0 760 360" role="img" aria-label="A complex number is a point with a length and an angle" font-size="13"><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">A complex number is a point with a length and an angle</text><path d="M230 200H530M380 345V50" fill="none" style="stroke:var(--muted)"></path><circle cx="380" cy="200" r="130" fill="none" style="stroke:var(--muted)"></circle><path d="M380 200L463.6 100.4" stroke-width="2.5" style="stroke:var(--accent-2)"></path><path d="M463.6 100.4V200" stroke-dasharray="4 4" style="stroke:var(--muted)"></path><circle cx="463.6" cy="100.4" r="4" style="fill:var(--text)"></circle><text x="474" y="94" font-weight="600" style="fill:var(--text)">z = a + jb</text><text x="414" y="142" text-anchor="end" style="fill:var(--text)">r</text><text x="404" y="192" style="fill:var(--text)">θ</text><text x="540" y="204" style="fill:var(--text)">real</text><text x="390" y="58" style="fill:var(--text)">imaginary</text></svg></figure>

## Deriving Euler’s formula

Put jθ into the series for eˣ. Group the terms with j and the terms without. One group is the series for cosine and the other is sine:

$$
e^{j\theta} = \cos\theta + j\sin\theta
$$

It also gives the angle sum identities: expand e^(j(A+B)) = e^(jA) e^(jB) and match parts.

## Example

(1 + j)² = 2j. In polar form, √2 at 45° squared is 2 at 90°.

## Where it shows up

AC (alternating current) circuits use impedance: R for a resistor, jωL for an inductor and 1/(jωC) for a capacitor.

## Fun fact

Descartes made the word “imaginary” popular in 1637. He did not mean it as praise.

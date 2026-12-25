---
title: "Sequences and series"
topic: "Introductory calculus"
order: 6
summary: "A sequence is a list of numbers in order. A series is what you get when you add them up."
date: 2026-12-25
draft: false
---

**Read first:** [limits](/notes/limits-and-continuity/), [derivatives](/notes/derivatives/).

A sequence is a list of numbers in order. A series is what you get when you add them up.

## Arithmetic and geometric

| Type | Term n | Sum of n terms |
| --- | --- | --- |
| Arithmetic | a + (n-1)d | n/2 · (first + last) |
| Geometric, r ≠ 1 | a rⁿ⁻¹ | a(1 - rⁿ)/(1 - r) |

**Why the geometric sum formula works:** call the sum S, multiply it by r, and subtract. Almost every term cancels:

$$
S - rS = a - ar^n \;\Rightarrow\; S = \frac{a(1-r^n)}{1-r}
$$

If r is between -1 and 1, rⁿ shrinks to 0, so S = a/(1 - r). For example, 1 + 1/2 + 1/4 + ... = 2.

<figure class="diagram"><svg viewBox="0 0 760 320" role="img" aria-label="Halving pieces fill an area of 2" font-size="13"><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">Halving pieces fill an area of exactly 2</text><g fill-opacity="0.18" stroke-width="1.5" style="fill:var(--accent-2);stroke:var(--accent-2)"><rect x="140" y="56" width="240" height="220"></rect><rect x="380" y="56" width="120" height="220"></rect><rect x="500" y="56" width="60" height="220"></rect><rect x="560" y="56" width="30" height="220"></rect><rect x="590" y="56" width="15" height="220"></rect><rect x="605" y="56" width="15" height="220"></rect></g><text x="260" y="170" text-anchor="middle" font-weight="600" style="fill:var(--text)">1</text><text x="440" y="170" text-anchor="middle" style="fill:var(--text)">1/2</text><text x="530" y="170" text-anchor="middle" style="fill:var(--text)">1/4</text><text x="575" y="170" text-anchor="middle" style="fill:var(--text)">1/8</text><text x="380" y="300" text-anchor="middle" style="fill:var(--text)">total width 2</text></svg></figure>

The terms getting smaller is not enough: 1 + 1/2 + 1/3 + ... still grows without end.

## Adding fractions to infinity

An infinite geometric series with first term a and ratio r adds up to a finite number only when |r| < 1:

$$
a + ar + ar^2 + \cdots = \frac{a}{1-r}
$$

For powers of one half, check where the sum starts:

$$
\sum_{n=1}^{\infty}\frac{1}{2^n} = \frac{1/2}{1-1/2} = 1 \qquad \sum_{n=0}^{\infty}\frac{1}{2^n} = \frac{1}{1-1/2} = 2
$$

<figure class="diagram"><svg viewBox="0 0 640 100" role="img" aria-label="Halves filling a bar of length 1"><rect x="20" y="20" width="600" height="50" style="fill:none;stroke:var(--muted)"/><rect x="20" y="20" width="300" height="50" style="fill:var(--surface);stroke:var(--accent-2)"/><text x="170.0" y="50" text-anchor="middle" style="fill:var(--text);font-size:14px">1/2</text><rect x="320" y="20" width="150" height="50" style="fill:var(--surface);stroke:var(--accent-2)"/><text x="395.0" y="50" text-anchor="middle" style="fill:var(--text);font-size:14px">1/4</text><rect x="470" y="20" width="75" height="50" style="fill:var(--surface);stroke:var(--accent-2)"/><text x="507.5" y="50" text-anchor="middle" style="fill:var(--text);font-size:14px">1/8</text><rect x="545" y="20" width="37.5" height="50" style="fill:var(--surface);stroke:var(--accent-2)"/><text x="563.75" y="50" text-anchor="middle" style="fill:var(--text);font-size:14px">1/16</text><rect x="582.5" y="20" width="18.75" height="50" style="fill:var(--surface);stroke:var(--accent-2)"/><text x="320" y="92" text-anchor="middle" style="fill:var(--muted);font-size:14px">each piece fills half of what is left, so the total approaches 1</text></svg></figure>

## Building a Taylor series

A Taylor series writes a function as a very long polynomial. We choose each number in it so the derivatives at 0 match:

$$
f(x) = \sum_{n=0}^{\infty}\frac{f^{(n)}(0)}{n!}x^n
$$

$$
e^x = 1 + x + \frac{x^2}{2!} + \cdots \qquad \sin x = x - \frac{x^3}{3!} + \cdots \qquad \cos x = 1 - \frac{x^2}{2!} + \cdots
$$

This only works where the sum really does get close to f. For these three it works for every x.

## Fun fact

The story goes that young Gauss added 1 to 100 in seconds. He paired the ends: 50 pairs of 101 is 5050.

---
title: "Sequences and series"
topic: "Introductory calculus"
order: 6
summary: "A sequence is an ordered list of numbers, and a series is what you get when you add them."
date: 2026-12-25
draft: false
---

A sequence is an ordered list of numbers, and a series is what you get when you add them.

## Arithmetic and geometric

| Type | Term n | Sum of n terms |
| --- | --- | --- |
| Arithmetic | a + (n-1)d | n/2 · (first + last) |
| Geometric, r ≠ 1 | a rⁿ⁻¹ | a(1 - rⁿ)/(1 - r) |

**Deriving the geometric sum:** write S, multiply it by r, and subtract. Almost everything cancels:

$$
S - rS = a - ar^n \;\Rightarrow\; S = \frac{a(1-r^n)}{1-r}
$$

If the size of r is below 1, rⁿ goes to 0 and S = a/(1 - r). So 1 + 1/2 + 1/4 + ... = 2.

<figure class="diagram"><svg viewBox="0 0 760 320" role="img" aria-label="Halving pieces fill an area of 2" font-size="13"><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">Halving pieces fill an area of exactly 2</text><g fill-opacity="0.18" stroke-width="1.5" style="fill:var(--accent-2);stroke:var(--accent-2)"><rect x="140" y="56" width="240" height="220"></rect><rect x="380" y="56" width="120" height="220"></rect><rect x="500" y="56" width="60" height="220"></rect><rect x="560" y="56" width="30" height="220"></rect><rect x="590" y="56" width="15" height="220"></rect><rect x="605" y="56" width="15" height="220"></rect></g><text x="260" y="170" text-anchor="middle" font-weight="600" style="fill:var(--text)">1</text><text x="440" y="170" text-anchor="middle" style="fill:var(--text)">1/2</text><text x="530" y="170" text-anchor="middle" style="fill:var(--text)">1/4</text><text x="575" y="170" text-anchor="middle" style="fill:var(--text)">1/8</text><text x="380" y="300" text-anchor="middle" style="fill:var(--text)">total width 2</text></svg></figure>

Terms going to 0 is not enough: 1 + 1/2 + 1/3 + ... still diverges.

## Building a Taylor series

Match every derivative of f at 0, one coefficient at a time:

$$
f(x) = \sum_{n=0}^{\infty}\frac{f^{(n)}(0)}{n!}x^n
$$

$$
e^x = 1 + x + \frac{x^2}{2!} + \cdots \qquad \sin x = x - \frac{x^3}{3!} + \cdots \qquad \cos x = 1 - \frac{x^2}{2!} + \cdots
$$

The formula holds only where the series converges back to f. It does for these three, for all x.

## Fun fact

The story goes that young Gauss added 1 to 100 in moments by pairing the ends: 50 pairs of 101 is 5050.

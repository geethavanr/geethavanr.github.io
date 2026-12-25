---
title: "Limits and continuity"
topic: "Introductory calculus"
order: 3
summary: "A limit is the value a function approaches, even if it never takes that value there."
date: 2026-12-25
draft: false
---

**Read first:** [functions](/notes/functions-refresher/), [trig identities](/notes/trig-identities/).

A limit is the value a function approaches, even if it never takes that value there.

## Removing a hole

$$
\lim_{x\to1}\frac{x^2-1}{x-1} = \lim_{x\to1}(x+1) = 2
$$

At x = 1 the original is 0/0, but everywhere nearby it equals x + 1.

<figure class="diagram"><svg viewBox="0 0 760 340" role="img" aria-label="The function has a hole, but the limit is still 2" font-size="13"><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">The function has a hole, but the limit is still 2</text><path d="M200 280H560M300 310V50" fill="none" style="stroke:var(--muted)"></path><path d="M220 280L375.8 163.2M384.2 156.8L540 40" stroke-width="2.5" fill="none" style="stroke:var(--accent-2)"></path><circle cx="380" cy="160" r="6" fill="none" stroke-width="2" style="stroke:var(--accent-2)"></circle><path d="M380 280V167M300 160H373" stroke-dasharray="4 4" fill="none" style="stroke:var(--muted)"></path><text x="380" y="298" text-anchor="middle" style="fill:var(--text)">x = 1</text><text x="290" y="164" text-anchor="end" style="fill:var(--text)">y = 2</text><text x="394" y="172" style="fill:var(--text)">hole</text></svg></figure>

## 0/0 is an indeterminate form

Getting 0/0 does not mean the limit is 0, 1 or undefined. It means substitution has not told you the answer yet, so you need another method.

## L’Hôpital’s rule

For 0/0 (or ∞/∞), differentiate the top and the bottom separately, then take the limit again:

$$
\lim_{x\to a}\frac{f(x)}{g(x)} = \lim_{x\to a}\frac{f'(x)}{g'(x)}
$$

f and g must be differentiable near a, with g'(x) not zero there, and the new limit must exist or be ±∞. If you still get 0/0, you can apply it again. This is not the quotient rule.

$$
\lim_{x\to1}\frac{x^2-1}{x-1} = \lim_{x\to1}\frac{2x}{1} = 2
$$

## Continuity

f is continuous at a if f(a) exists, the limit exists, and the two are equal. A two-sided limit exists only when the left and right limits agree.

## Derivation: sin x over x

Comparing areas on the unit circle shows that, for small nonzero x in radians:

$$
\cos x < \frac{\sin x}{x} < 1
$$

Both ends approach 1, so the middle is squeezed to 1. This is the step behind the derivative of sine.

## Methods to try, in order

1. Substitute directly.
2. If you get 0/0, factor or rationalize.
3. For x to infinity in a rational function, divide by the highest power in the denominator.
4. L’Hôpital’s rule, only for 0/0 or ∞/∞ forms.

## Fun fact

Newton and Leibniz built calculus in the 1600s. The rigorous idea of a limit came from Cauchy and Weierstrass in the 1800s.

---
title: "Limits and continuity"
topic: "Introductory calculus"
order: 3
summary: "A limit is the value a function gets close to, even if it never equals it there."
date: 2026-12-25
draft: false
---

**Read first:** [functions](/notes/functions-refresher/), [trig identities](/notes/trig-identities/).

A limit is the value a function gets close to, even if it never equals it there.

## Removing a hole

$$
\lim_{x\to1}\frac{x^2-1}{x-1} = \lim_{x\to1}(x+1) = 2
$$

At x = 1 the original is 0/0, but everywhere nearby it equals x + 1.

<figure class="diagram"><svg viewBox="0 0 760 340" role="img" aria-label="The function has a hole, but the limit is still 2" font-size="13"><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">The function has a hole, but the limit is still 2</text><path d="M200 280H560M300 310V50" fill="none" style="stroke:var(--muted)"></path><path d="M220 280L375.8 163.2M384.2 156.8L540 40" stroke-width="2.5" fill="none" style="stroke:var(--accent-2)"></path><circle cx="380" cy="160" r="6" fill="none" stroke-width="2" style="stroke:var(--accent-2)"></circle><path d="M380 280V167M300 160H373" stroke-dasharray="4 4" fill="none" style="stroke:var(--muted)"></path><text x="380" y="298" text-anchor="middle" style="fill:var(--text)">x = 1</text><text x="290" y="164" text-anchor="end" style="fill:var(--text)">y = 2</text><text x="394" y="172" style="fill:var(--text)">hole</text></svg></figure>

## 0/0 is an indeterminate form

Getting 0/0 does not mean the answer is 0, 1 or undefined. It means plugging in the number did not work, so you need another method. This is called an **indeterminate form**.

## L’Hôpital’s rule

If you get 0/0 (or ∞/∞), take the derivative of the top and of the bottom on their own, then try the limit again:

$$
\lim_{x\to a}\frac{f(x)}{g(x)} = \lim_{x\to a}\frac{f'(x)}{g'(x)}
$$

This works when both have derivatives near a, the bottom derivative is not zero there, and the new limit has an answer (or goes to infinity). If you still get 0/0, do it again. Note that this is not the quotient rule.

$$
\lim_{x\to1}\frac{x^2-1}{x-1} = \lim_{x\to1}\frac{2x}{1} = 2
$$

## Continuity

A function is **continuous** at a point if you can draw through it without lifting your pen. That means f(a) exists, the limit exists, and they are equal. The limit only exists if coming from the left and from the right gives the same value.

## Derivation: sin x over x

Picture a slice of a circle with radius 1. Comparing the areas shows that, for a small angle x in radians (not zero):

$$
\cos x < \frac{\sin x}{x} < 1
$$

Both sides get close to 1, so the middle is squeezed to 1. We use this to find the derivative of sine.

## Methods to try, in order

1. Substitute directly.
2. If you get 0/0, factor or rationalize.
3. If x goes to infinity and you have a fraction of polynomials, divide top and bottom by the highest power on the bottom.
4. L’Hôpital’s rule, only for 0/0 or ∞/∞ forms.

## Fun fact

Newton and Leibniz invented calculus in the 1600s. Cauchy and Weierstrass gave limits an exact definition in the 1800s.

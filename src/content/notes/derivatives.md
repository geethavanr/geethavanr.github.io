---
title: "Derivatives: where the rules come from"
topic: "Introductory calculus"
order: 4
summary: "A derivative tells you how fast something is changing at one exact point. It is the slope of the graph there."
date: 2026-12-25
draft: false
---

**Read first:** [limits](/notes/limits-and-continuity/), [trig identities](/notes/trig-identities/).

A derivative tells you how fast something is changing at one exact point. It is the slope of the graph there.

## What a derivative is

In plain words: take the function a tiny step ahead, subtract its value now, and divide by the size of the step. The derivative is the number this gets close to as the step shrinks to almost nothing.

The slope of a straight line is rise over run. A curve is steeper in some places than others. So we start with a line through two close points on it, at x and x + h. This is called a **secant line**.

<figure class="diagram"><svg viewBox="0 0 760 360" role="img" aria-label="The secant approaches the tangent as h shrinks" font-size="13"><text x="24" y="24" font-size="15" font-weight="600" style="fill:var(--text)">The secant approaches the tangent as h shrinks</text><g stroke-width="1.25" style="stroke:var(--muted)"><line x1="80" y1="320" x2="660" y2="320"></line><line x1="80" y1="320" x2="80" y2="40"></line></g><g><polyline points="80,320 89,319.925 98,319.7 107,319.325 116,318.8 125,318.125 134,317.3 143,316.325 152,315.2 161,313.925 170,312.5 179,310.925 188,309.2 197,307.325 206,305.3 215,303.125 224,300.8 233,298.325 242,295.7 251,292.925 260,290 269,286.925 278,283.7 287,280.325 296,276.8 305,273.125 314,269.3 323,265.325 332,261.2 341,256.925 350,252.5 359,247.925 368,243.2 377,238.325 386,233.3 395,228.125 404,222.8 413,217.325 422,211.7 431,205.925 440,200 448.99999999999994,193.925 458,187.7 467,181.32500000000002 476.00000000000006,174.79999999999998 485,168.125 493.99999999999994,161.3 503,154.325 512,147.20000000000002 521,139.92499999999995 530,132.5 539,124.92500000000001 548,117.19999999999999 557,109.32499999999999 566,101.29999999999998 575,93.125 584,84.80000000000004 593,76.32499999999999 602,67.69999999999999 611,58.924999999999955 620,50" fill="none" stroke-width="2" style="stroke:var(--text)"></polyline></g><g><line x1="208.57142857142858" y1="320" x2="620" y2="80" stroke-width="1.5" style="stroke:var(--muted)"></line></g><g><line x1="170" y1="320" x2="620" y2="170" stroke-width="2" style="stroke:var(--accent-2)"></line></g><g stroke-dasharray="4 4" style="stroke:var(--muted)"><line x1="260" y1="290" x2="530" y2="290"></line><line x1="530" y1="290" x2="530" y2="132.5"></line></g><g style="fill:var(--text)"><circle cx="260" cy="290" r="4"></circle><circle cx="530" cy="132.5" r="4"></circle></g><text x="395" y="308" text-anchor="middle" style="fill:var(--muted)">h</text><text x="250" y="282" text-anchor="end" style="fill:var(--text)">point at x</text><text x="520" y="126.5" text-anchor="end" style="fill:var(--text)">point at x + h</text><text x="630" y="84" style="fill:var(--muted)">secant</text><text x="630" y="174" font-weight="600" style="fill:var(--text)">tangent</text><text x="610" y="54" text-anchor="end" style="fill:var(--text)">y = f(x)</text></svg></figure>

$$
\text{secant slope} = \frac{f(x+h) - f(x)}{h}
$$

As h shrinks toward 0, the second point slides toward the first. The line turns into the **tangent line**, which just touches the curve. Its slope is the derivative:

$$
f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}
$$

We cannot just put in h = 0, because that gives 0/0. We simplify first, then take the limit.

Sometimes there is no derivative. |x| has a sharp corner at 0: the slope is -1 on the left and +1 on the right, so there is no single answer.

## Deriving from the limit definition

### x², then the power rule

$$
\frac{(x+h)^2 - x^2}{h} = \frac{2xh + h^2}{h} = 2x + h \;\to\; 2x
$$

For a whole number n, multiply out (x + h)ⁿ. You get xⁿ, then n xⁿ⁻¹h, then terms with h² or higher. Subtract xⁿ, divide by h and let h go to 0. Only one term is left:

$$
\frac{d}{dx}x^n = n x^{n-1}
$$

The rule also works for other powers n, as long as both sides make sense. Showing that takes a different proof.

### sin x

This uses the [angle sum identity](/notes/trig-identities/) for sine:

$$
\frac{\sin(x+h) - \sin x}{h} = \sin x \cdot \frac{\cos h - 1}{h} + \cos x \cdot \frac{\sin h}{h}
$$

As h goes to 0, the first fraction goes to 0 and the second goes to 1, so the derivative is cos x. This only works if x is in radians.

## Combining functions

**Sum and constant multiple.** You can differentiate each term on its own, and numbers in front stay in front:

$$
(af + bg)' = af' + bg'
$$

**Product rule.**

$$
(fg)' = f'g + fg'
$$

To derive it, add and subtract f(x+h)g(x) in the numerator:

$$
\frac{f(x+h)g(x+h) - f(x)g(x)}{h} = f(x+h)\,\frac{g(x+h)-g(x)}{h} + g(x)\,\frac{f(x+h)-f(x)}{h}
$$

**Chain rule.** When one function is inside another, take the derivative of the outside, then multiply by the derivative of the inside.

$$
\frac{d}{dx}f(g(x)) = f'(g(x))\,g'(x)
$$

**Quotient rule.**

$$
\left(\frac{f}{g}\right)' = \frac{f'g - fg'}{g^2}
$$

If you forget it, write f/g as f · g⁻¹ and use the product and chain rules.

## Memorize these

| Function | Derivative |
| --- | --- |
| constant c | 0 |
| xⁿ | n xⁿ⁻¹ |
| eˣ | eˣ |
| aˣ (a > 0) | aˣ ln a |
| ln x (x > 0) | 1/x |
| sin x | cos x |
| cos x | -sin x |
| tan x | sec² x |

**Derive the rest.** tan x is sin x / cos x, so the quotient rule gives:

$$
\frac{\cos x\cos x - \sin x(-\sin x)}{\cos^2 x} = \frac{1}{\cos^2 x} = \sec^2 x
$$

The same approach works for cot, sec and csc.

## Using derivatives (grade 12 refresher)

- **Increasing or decreasing:** the sign of f’.
- **Concavity:** the sign of f’’.
- **Finding the biggest or smallest value:** write it using one variable, find where f’ = 0 or does not exist, and also check the two ends.
- **Related rates:** when two changing things are linked, take the derivative of the linking equation with respect to time, then put in your numbers.

Example: a rectangle with perimeter 20 has area x(10 - x). The derivative 10 - 2x is zero at x = 5, so the square gives the largest area, 25.

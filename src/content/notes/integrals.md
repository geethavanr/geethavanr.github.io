---
title: "Integrals: area and reverse derivatives"
topic: "Introductory calculus"
order: 5
summary: "An integral gives the area under a graph. Often you find it by doing a derivative backwards."
date: 2026-12-25
draft: false
---

**Read first:** [derivatives](/notes/derivatives/).

An integral gives the area under a graph. Often you find it by doing a derivative backwards.

<figure class="diagram"><svg viewBox="0 0 760 370" role="img" aria-label="Thin rectangles add up to the area under the curve" font-size="13"><text x="24" y="24" font-size="15" font-weight="600" style="fill:var(--text)">Thin rectangles add up to the area under the curve</text><g fill-opacity="0.18" stroke-width="1.25" style="fill:var(--accent-2);stroke:var(--accent-2)"><rect x="80" y="318.125" width="90" height="1.875"></rect><rect x="170" y="303.125" width="90" height="16.875"></rect><rect x="260" y="273.125" width="90" height="46.875"></rect><rect x="350" y="228.125" width="90" height="91.875"></rect><rect x="440" y="168.125" width="90" height="151.875"></rect><rect x="530" y="93.125" width="90" height="226.875"></rect></g><g stroke-width="1.25" style="stroke:var(--muted)"><line x1="80" y1="320" x2="660" y2="320"></line><line x1="80" y1="320" x2="80" y2="40"></line></g><g><polyline points="80,320 89,319.925 98,319.7 107,319.325 116,318.8 125,318.125 134,317.3 143,316.325 152,315.2 161,313.925 170,312.5 179,310.925 188,309.2 197,307.325 206,305.3 215,303.125 224,300.8 233,298.325 242,295.7 251,292.925 260,290 269,286.925 278,283.7 287,280.325 296,276.8 305,273.125 314,269.3 323,265.325 332,261.2 341,256.925 350,252.5 359,247.925 368,243.2 377,238.325 386,233.3 395,228.125 404,222.8 413,217.325 422,211.7 431,205.925 440,200 448.99999999999994,193.925 458,187.7 467,181.32500000000002 476.00000000000006,174.79999999999998 485,168.125 493.99999999999994,161.3 503,154.325 512,147.20000000000002 521,139.92499999999995 530,132.5 539,124.92500000000001 548,117.19999999999999 557,109.32499999999999 566,101.29999999999998 575,93.125 584,84.80000000000004 593,76.32499999999999 602,67.69999999999999 611,58.924999999999955 620,50" fill="none" stroke-width="2" style="stroke:var(--text)"></polyline></g><text x="610" y="54" text-anchor="end" font-weight="600" style="fill:var(--text)">y = x²</text><text x="80" y="340" text-anchor="middle" style="fill:var(--muted)">0</text><text x="620" y="340" text-anchor="middle" style="fill:var(--muted)">3</text><text x="125" y="340" text-anchor="middle" style="fill:var(--muted)">Δx</text><text x="100" y="100" style="fill:var(--text)">6 rectangles give 8.94</text><text x="100" y="120" style="fill:var(--muted)">the exact area is 9</text></svg></figure>

## The integral as area

Cut the area under the curve into thin rectangles of width Δx and add up their areas. The thinner the rectangles, the closer you get to the true area:

$$
\int_a^b f(x)\,dx = \lim_{n\to\infty} \sum_{i=1}^{n} f(x_i)\,\Delta x, \qquad \Delta x = \frac{b-a}{n}
$$

Area below the x-axis counts as **negative**.

## Reverse the derivative

To integrate f, ask: **what function has f as its derivative?** The derivative of x² is 2x, so:

$$
\int 2x\,dx = x^2 + C
$$

**Why the + C:** x², x² + 5 and x² - 3 all have the derivative 2x. With no limits on the integral, we cannot know which one it was, so we always write + C.

| Integral | Result |
| --- | --- |
| ∫ xⁿ dx, n ≠ -1 | xⁿ⁺¹ / (n+1) + C |
| ∫ 1/x dx | ln of the absolute value of x, + C |
| ∫ eˣ dx | eˣ + C |
| ∫ cos x dx | sin x + C |
| ∫ sin x dx | -cos x + C |
| ∫ sec² x dx | tan x + C |

Check any answer by differentiating it. You should get the original function back.

## Bounded integrals: top minus bottom

If F’ = f and f is continuous from a to b, the fundamental theorem of calculus says:

$$
\int_a^b f(x)\,dx = F(x)\Big|_a^b = F(b) - F(a)
$$

Plug in the top bound, then subtract the value at the bottom bound. No + C is needed, because it cancels.

### Example

$$
\int_1^3 2x\,dx = x^2\Big|_1^3 = 3^2 - 1^2 = 8
$$

Geometry agrees: the region is a trapezoid with width 2 and heights 2 and 6, so its area is 8.

### Watch for breaks

This shortcut fails if f shoots off to infinity somewhere between the two limits. For 1/x² from -1 to 1, plugging in gives -2. That is impossible, because the graph is always above zero. The real area is infinite, and we say the integral **diverges**.

---
title: "Multivariable calculus: partials, gradients and integrals"
topic: "Advanced calculus"
order: 2
summary: "With more inputs, you differentiate one variable at a time and integrate one variable at a time."
date: 2026-12-25
draft: false
---

**Read first:** [3D graphs](/notes/3d-functions-and-graphs/), [derivatives](/notes/derivatives/), [integrals](/notes/integrals/).

With more inputs, you differentiate one variable at a time and integrate one variable at a time.

## Partial derivatives

A partial derivative asks how f changes when one input moves and the others stay fixed. Treat every other variable as a constant and use the usual derivative rules.

For f(x, y) = x²y + 3y:

$$
\frac{\partial f}{\partial x} = 2xy \qquad \frac{\partial f}{\partial y} = x^2 + 3
$$

The limit definition is the same as before, with only one input nudged:

$$
\frac{\partial f}{\partial x} = \lim_{h \to 0} \frac{f(x+h, y) - f(x, y)}{h}
$$

On the 3D surface, ∂f/∂x is the slope you feel walking in the x direction.

## The gradient

The gradient collects all the partial derivatives into one vector:

$$
\nabla f = \left( \frac{\partial f}{\partial x},\; \frac{\partial f}{\partial y},\; \frac{\partial f}{\partial z} \right)
$$

It lives in the input space and tells you which way to move to increase f fastest.

<figure class="diagram"><svg viewBox="0 0 760 410" role="img" aria-label="Gradients point uphill, at right angles to level curves" font-size="13"><defs><marker id="grad-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--accent-2)"></path></marker></defs><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">Gradients point uphill, at right angles to level curves</text><g fill="none" stroke-width="1.5" style="stroke:var(--muted)"><circle cx="380" cy="220" r="50"></circle><circle cx="380" cy="220" r="100"></circle><circle cx="380" cy="220" r="150"></circle></g><g stroke-width="2.5" style="stroke:var(--accent-2)"><path d="M405 263.3L420 289.3" marker-end="url(#grad-arrow)"></path><path d="M466.6 170L518.6 140" marker-end="url(#grad-arrow)"></path><path d="M230 220L140 220" marker-end="url(#grad-arrow)"></path></g><g style="fill:var(--text)"><circle cx="405" cy="263.3" r="3.5"></circle><circle cx="466.6" cy="170" r="3.5"></circle><circle cx="230" cy="220" r="3.5"></circle><circle cx="380" cy="220" r="3.5"></circle></g><text x="380" y="210" text-anchor="middle" style="fill:var(--muted)">minimum</text><text x="380" y="166" text-anchor="middle" style="fill:var(--muted)">f = 1</text><text x="380" y="116" text-anchor="middle" style="fill:var(--muted)">f = 4</text><text x="380" y="66" text-anchor="middle" style="fill:var(--muted)">f = 9</text><text x="570" y="330" font-weight="600" style="fill:var(--text)">f = x² + y²</text><text x="570" y="350" style="fill:var(--muted)">longer arrow = steeper</text></svg></figure>

- **Direction:** steepest increase. The opposite direction is steepest decrease.
- **Length:** how steep that increase is.
- **Angle to level curves:** perpendicular to them (to level surfaces with three inputs).
- **Zero gradient:** a critical point, which may be a maximum, minimum or saddle.

### Why it is the steepest direction

The rate of change along a unit vector u is the directional derivative:

$$
D_{\mathbf{u}} f = \nabla f \cdot \mathbf{u} = |\nabla f| \cos\theta
$$

This is largest when θ = 0, so when u points along the gradient. This holds where f is differentiable.

For f = x²y + 3y at (1, 2), the gradient is (4, 4). Along u = (0.6, 0.8) the rate is 5.6, while along the gradient it is about 5.66.

### Worked example: rate, tangent plane and minimum

Take f = x² + 3xy at (2, 1). The partials are 2x + 3y = 7 and 3x = 6, so the gradient is (7, 6).

Toward the direction (3, 4), first make it a unit vector, (0.6, 0.8). The rate is 7(0.6) + 6(0.8) = 9.

The tangent plane at that point, using f(2, 1) = 10, is:

$$
z = 10 + 7(x-2) + 6(y-1)
$$

To find a minimum of g = x² + y² - 2x - 4y, set the gradient (2x - 2, 2y - 4) to zero. That gives (1, 2), where g = -5. Completing the square confirms it is the minimum.

## Double and triple integrals

A double integral adds up f over a region of the floor. It gives the signed volume under the surface. Work from the inside out, holding the other variable constant.

$$
\int_0^1 \int_0^2 (x+y)\,dy\,dx = \int_0^1 (2x+2)\,dx = 3
$$

On a rectangle with a continuous f, you can swap the order. If the region is not a rectangle, the inner bounds can depend on the outer variable:

$$
\int_0^1 \int_0^x 2y\,dy\,dx = \int_0^1 x^2\,dx = \frac{1}{3}
$$

The outer bounds are always constants.

**Triple integrals** add a third layer and sum over a solid. Integrating 1 gives its volume, and integrating a density gives its mass.

$$
\int_0^1 \int_0^2 \int_0^3 1 \,dz\,dy\,dx = 6
$$

**Polar coordinates** help with circles. The area element is dA = r dr dθ, and the extra r is easy to forget.

### Worked example: volume under a dome

<figure class="diagram"><svg viewBox="0 0 760 340" role="img" aria-label="The dome integral is the volume between the surface and the disk" font-size="13"><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">The dome integral is the volume between the surface and the disk</text><g><path d="M230 270Q380 -130 530 270A150 35 0 0 1 230 270Z" fill-opacity="0.18" stroke-width="2" style="fill:var(--accent-2);stroke:var(--accent-2)"></path><path d="M230 270A150 35 0 0 1 530 270" fill="none" stroke-dasharray="5 4" style="stroke:var(--muted)"></path></g><g><line x1="380" y1="270" x2="380" y2="70" stroke-dasharray="4 4" style="stroke:var(--muted)"></line><line x1="380" y1="270" x2="530" y2="270" style="stroke:var(--muted)"></line></g><text x="392" y="64" style="fill:var(--text)">height 4</text><text x="455" y="264" text-anchor="middle" style="fill:var(--text)">radius 2</text><text x="560" y="150" font-weight="600" style="fill:var(--text)">z = 4 - r²</text><text x="560" y="170" style="fill:var(--muted)">volume = 8π</text></svg></figure>

Find the volume under z = 4 - x² - y² and above the xy-plane. The region is a disk of radius 2, so use polar coordinates:

$$
\int_0^{2\pi}\int_0^2 (4-r^2)\,r\,dr\,d\theta = \int_0^{2\pi} 4\,d\theta = 8\pi
$$

### Worked example: swapping the order

The integral of e^(y²) has no antiderivative made of ordinary functions, so an inner integral in y gets stuck. The region is 0 ≤ x ≤ y ≤ 1, so swap:

<figure class="diagram"><svg viewBox="0 0 760 370" role="img" aria-label="Same triangle, two ways to slice it" font-size="13"><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">Same triangle, two ways to slice it</text><g><path d="M260 320V80H500Z" fill-opacity="0.12" stroke-width="1.5" style="fill:var(--accent-2);stroke:var(--accent-2)"></path></g><g style="stroke:var(--muted)"><line x1="260" y1="320" x2="540" y2="320"></line><line x1="260" y1="320" x2="260" y2="55"></line></g><line x1="344" y1="236" x2="344" y2="80" stroke-width="2.5" stroke-dasharray="6 4" style="stroke:var(--text)"></line><line x1="260" y1="164" x2="416" y2="164" stroke-width="4" style="stroke:var(--accent-2)"></line><text x="540" y="340" style="fill:var(--muted)">x</text><text x="246" y="62" style="fill:var(--muted)">y</text><text x="460" y="160" style="fill:var(--text)">y = x</text><text x="356" y="68" text-anchor="middle" style="fill:var(--text)">dy first (stuck)</text><text x="246" y="168" text-anchor="end" style="fill:var(--text)">dx first (works)</text></svg></figure>

$$
\int_0^1\int_x^1 e^{y^2}\,dy\,dx = \int_0^1\int_0^y e^{y^2}\,dx\,dy = \int_0^1 y e^{y^2}\,dy = \frac{e-1}{2}
$$

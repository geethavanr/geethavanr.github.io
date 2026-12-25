---
title: "Multivariable calculus: partials, gradients and integrals"
topic: "Advanced calculus"
order: 2
summary: "With more than one input, you take derivatives and integrals one variable at a time."
date: 2026-12-25
draft: false
---

**Read first:** [3D graphs](/notes/3d-functions-and-graphs/), [derivatives](/notes/derivatives/), [integrals](/notes/integrals/).

With more than one input, you take derivatives and integrals one variable at a time.

## Partial derivatives

A **partial derivative** asks how f changes when one input moves and the others stay still. Treat every other letter as a plain number, then use the normal derivative rules.

For f(x, y) = x²y + 3y:

$$
\frac{\partial f}{\partial x} = 2xy \qquad \frac{\partial f}{\partial y} = x^2 + 3
$$

It is defined like a normal derivative, but only one input takes a tiny step:

$$
\frac{\partial f}{\partial x} = \lim_{h \to 0} \frac{f(x+h, y) - f(x, y)}{h}
$$

On the 3D surface, ∂f/∂x is the slope you feel walking in the x direction.

## The gradient

The **gradient** puts all the partial derivatives into one vector (a list):

$$
\nabla f = \left( \frac{\partial f}{\partial x},\; \frac{\partial f}{\partial y},\; \frac{\partial f}{\partial z} \right)
$$

It is an arrow on the input plane. It points the way you should move to make f go up fastest.

<figure class="diagram"><svg viewBox="0 0 760 410" role="img" aria-label="Gradients point uphill, at right angles to level curves" font-size="13"><defs><marker id="grad-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--accent-2)"></path></marker></defs><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">Gradients point uphill, at right angles to level curves</text><g fill="none" stroke-width="1.5" style="stroke:var(--muted)"><circle cx="380" cy="220" r="50"></circle><circle cx="380" cy="220" r="100"></circle><circle cx="380" cy="220" r="150"></circle></g><g stroke-width="2.5" style="stroke:var(--accent-2)"><path d="M405 263.3L420 289.3" marker-end="url(#grad-arrow)"></path><path d="M466.6 170L518.6 140" marker-end="url(#grad-arrow)"></path><path d="M230 220L140 220" marker-end="url(#grad-arrow)"></path></g><g style="fill:var(--text)"><circle cx="405" cy="263.3" r="3.5"></circle><circle cx="466.6" cy="170" r="3.5"></circle><circle cx="230" cy="220" r="3.5"></circle><circle cx="380" cy="220" r="3.5"></circle></g><text x="380" y="210" text-anchor="middle" style="fill:var(--muted)">minimum</text><text x="380" y="166" text-anchor="middle" style="fill:var(--muted)">f = 1</text><text x="380" y="116" text-anchor="middle" style="fill:var(--muted)">f = 4</text><text x="380" y="66" text-anchor="middle" style="fill:var(--muted)">f = 9</text><text x="570" y="330" font-weight="600" style="fill:var(--text)">f = x² + y²</text><text x="570" y="350" style="fill:var(--muted)">longer arrow = steeper</text></svg></figure>

- **Direction:** the steepest way up. The opposite direction is the steepest way down.
- **Length:** how steep that increase is.
- **Level curves** (lines where f stays the same): the gradient is at right angles to them. With three inputs, it is at right angles to the level surfaces.
- **Zero gradient:** a flat spot, called a critical point. It may be a high point, a low point, or a saddle (up one way, down another).

### Why it is the steepest direction

The **directional derivative** is how fast f changes as you move in the direction of u, an arrow of length 1:

$$
D_{\mathbf{u}} f = \nabla f \cdot \mathbf{u} = |\nabla f| \cos\theta
$$

This is biggest when θ = 0, which means u points the same way as the gradient. This works where f is smooth enough to be differentiable.

For f = x²y + 3y at (1, 2), the gradient is (4, 4). Going along u = (0.6, 0.8), f changes at a rate of 5.6. Going along the gradient, the rate is about 5.66.

### Worked example: rate, tangent plane and minimum

Take f = x² + 3xy at (2, 1). The partials are 2x + 3y = 7 and 3x = 6, so the gradient is (7, 6).

To go toward (3, 4), first shrink it to length 1, which gives (0.6, 0.8). The rate is 7(0.6) + 6(0.8) = 9.

The **tangent plane** is the flat sheet that just touches the surface there. Using f(2, 1) = 10:

$$
z = 10 + 7(x-2) + 6(y-1)
$$

To find the lowest point of g = x² + y² - 2x - 4y, set the gradient (2x - 2, 2y - 4) to zero. That gives (1, 2), where g = -5. Rewriting g as squares (completing the square) shows this really is the lowest point.

## Double and triple integrals

A **double integral** adds up f over an area of the floor. It gives the volume under the surface, where parts below the floor count as negative. Do the inside integral first, treating the other letter as a number.

$$
\int_0^1 \int_0^2 (x+y)\,dy\,dx = \int_0^1 (2x+2)\,dx = 3
$$

If the area is a rectangle and f has no jumps, you can swap the order. If it is not a rectangle, the inside limits can depend on the outside variable:

$$
\int_0^1 \int_0^x 2y\,dy\,dx = \int_0^1 x^2\,dx = \frac{1}{3}
$$

The outer bounds are always constants.

**Triple integrals** add a third step and add things up over a solid object. Integrating 1 gives its volume. Integrating its density gives its mass.

$$
\int_0^1 \int_0^2 \int_0^3 1 \,dz\,dy\,dx = 6
$$

**Polar coordinates** (distance r and angle θ) help with circles. A tiny piece of area is dA = r dr dθ. The extra r is easy to forget.

### Worked example: volume under a dome

<figure class="diagram"><svg viewBox="0 0 760 340" role="img" aria-label="The dome integral is the volume between the surface and the disk" font-size="13"><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">The dome integral is the volume between the surface and the disk</text><g><path d="M230 270Q380 -130 530 270A150 35 0 0 1 230 270Z" fill-opacity="0.18" stroke-width="2" style="fill:var(--accent-2);stroke:var(--accent-2)"></path><path d="M230 270A150 35 0 0 1 530 270" fill="none" stroke-dasharray="5 4" style="stroke:var(--muted)"></path></g><g><line x1="380" y1="270" x2="380" y2="70" stroke-dasharray="4 4" style="stroke:var(--muted)"></line><line x1="380" y1="270" x2="530" y2="270" style="stroke:var(--muted)"></line></g><text x="392" y="64" style="fill:var(--text)">height 4</text><text x="455" y="264" text-anchor="middle" style="fill:var(--text)">radius 2</text><text x="560" y="150" font-weight="600" style="fill:var(--text)">z = 4 - r²</text><text x="560" y="170" style="fill:var(--muted)">volume = 8π</text></svg></figure>

Find the volume under z = 4 - x² - y² and above the floor (the xy-plane). The base is a filled circle of radius 2, so use polar coordinates:

$$
\int_0^{2\pi}\int_0^2 (4-r^2)\,r\,dr\,d\theta = \int_0^{2\pi} 4\,d\theta = 8\pi
$$

### Worked example: swapping the order

We cannot write an antiderivative of e^(y²) using normal functions, so doing y first gets stuck. The area is 0 ≤ x ≤ y ≤ 1, so swap the order:

<figure class="diagram"><svg viewBox="0 0 760 370" role="img" aria-label="Same triangle, two ways to slice it" font-size="13"><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">Same triangle, two ways to slice it</text><g><path d="M260 320V80H500Z" fill-opacity="0.12" stroke-width="1.5" style="fill:var(--accent-2);stroke:var(--accent-2)"></path></g><g style="stroke:var(--muted)"><line x1="260" y1="320" x2="540" y2="320"></line><line x1="260" y1="320" x2="260" y2="55"></line></g><line x1="344" y1="236" x2="344" y2="80" stroke-width="2.5" stroke-dasharray="6 4" style="stroke:var(--text)"></line><line x1="260" y1="164" x2="416" y2="164" stroke-width="4" style="stroke:var(--accent-2)"></line><text x="540" y="340" style="fill:var(--muted)">x</text><text x="246" y="62" style="fill:var(--muted)">y</text><text x="460" y="160" style="fill:var(--text)">y = x</text><text x="356" y="68" text-anchor="middle" style="fill:var(--text)">dy first (stuck)</text><text x="246" y="168" text-anchor="end" style="fill:var(--text)">dx first (works)</text></svg></figure>

$$
\int_0^1\int_x^1 e^{y^2}\,dy\,dx = \int_0^1\int_0^y e^{y^2}\,dx\,dy = \int_0^1 y e^{y^2}\,dy = \frac{e-1}{2}
$$

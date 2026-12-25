---
title: "Green’s, Stokes’ and divergence theorems"
topic: "Advanced calculus"
order: 3
summary: "All three theorems say a similar thing: add up a kind of derivative over the inside, and you get the same as adding up the field around the edge."
date: 2026-12-25
draft: false
---

**Read first:** [multivariable calculus](/notes/multivariable-calculus/).

All three theorems say a similar thing: add up a kind of derivative over the inside, and you get the same as adding up the field around the edge.

## The building blocks

A **vector field** F = (P, Q, R) puts an arrow at every point, like wind on a weather map. A small letter underneath means a partial derivative, so Pₓ is ∂P/∂x. The two symbols below are the divergence (∇·) and the curl (∇×).

$$
\nabla\cdot\mathbf{F} = P_x + Q_y + R_z
$$

$$
\nabla\times\mathbf{F} = (R_y - Q_z,\; P_z - R_x,\; Q_x - P_y)
$$

| Idea | Meaning |
| --- | --- |
| Divergence | How much flows out of a point (a source or a drain) |
| Curl | Local rotation of the field |
| Line integral ∮ F · dr | Circulation: how much F pushes you along a path |
| Flux ∬ F · n dS | How much F passes through a surface |

## Green’s theorem

Take a flat area D whose edge C is one loop that does not cross itself. Go around it counterclockwise:

$$
\oint_C P\,dx + Q\,dy = \iint_D (Q_x - P_y)\,dA
$$

P and Q must have smooth (continuous) partial derivatives on D and its edge.

### Example: F = (-y, x) around the unit circle

<figure class="diagram"><svg viewBox="0 0 760 340" role="img" aria-label="Green: spin inside adds up to flow around the edge" font-size="13"><defs><marker id="g-acc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--accent-2)"></path></marker><marker id="g-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--text)"></path></marker></defs><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">Green: spin inside adds up to flow around the edge</text><g><circle cx="380" cy="180" r="120" fill-opacity="0.12" style="fill:var(--accent-2)"></circle><path d="M355 135A20 20 0 1 0 335 155" fill="none" stroke-width="1.25" marker-end="url(#g-ink)" style="stroke:var(--text)"></path><path d="M445 135A20 20 0 1 0 425 155" fill="none" stroke-width="1.25" marker-end="url(#g-ink)" style="stroke:var(--text)"></path><path d="M355 225A20 20 0 1 0 335 245" fill="none" stroke-width="1.25" marker-end="url(#g-ink)" style="stroke:var(--text)"></path><path d="M445 225A20 20 0 1 0 425 245" fill="none" stroke-width="1.25" marker-end="url(#g-ink)" style="stroke:var(--text)"></path></g><g fill="none" stroke-width="2.5" style="stroke:var(--accent-2)"><path d="M500 180A120 120 0 0 0 380 60" marker-end="url(#g-acc)"></path><path d="M380 60A120 120 0 0 0 260 180" marker-end="url(#g-acc)"></path><path d="M260 180A120 120 0 0 0 380 300" marker-end="url(#g-acc)"></path><path d="M380 300A120 120 0 0 0 500 180" marker-end="url(#g-acc)"></path></g><text x="520" y="110" font-weight="600" style="fill:var(--text)">Edge C</text><text x="520" y="128" style="fill:var(--muted)">line integral of F</text><text x="120" y="180" font-weight="600" style="fill:var(--text)">Region D</text><text x="120" y="198" style="fill:var(--muted)">add up the curl</text><text x="380" y="328" text-anchor="middle" style="fill:var(--muted)">neighbouring spins cancel inside, so only the edge is left</text></svg></figure>

**Area side:** Qₓ - Pᵧ = 1 - (-1) = 2, and the circle's area is π, so the answer is 2π.

**Edge side:** let x = cos t and y = sin t:

$$
\oint_C -y\,dx + x\,dy = \int_0^{2\pi} (\sin^2 t + \cos^2 t)\,dt = 2\pi
$$

## Stokes’ theorem

Stokes’ theorem is Green’s theorem on a curved surface S with the edge C:

$$
\oint_C \mathbf{F}\cdot d\mathbf{r} = \iint_S (\nabla\times\mathbf{F})\cdot\mathbf{n}\,dS
$$

To get the direction right, use your right hand. Point your thumb along n (the arrow sticking out of the surface). Your fingers curl the way you go around C.

### Example: F = (-y, x, 0) on the top half of the unit sphere

<figure class="diagram"><svg viewBox="0 0 760 340" role="img" aria-label="Stokes: curl through a surface equals flow around its rim" font-size="13"><defs><marker id="s-acc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--accent-2)"></path></marker><marker id="s-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--text)"></path></marker></defs><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">Stokes: curl through a surface equals flow around its rim</text><g><path d="M270 260A110 150 0 0 1 490 260A110 32 0 0 1 270 260Z" fill-opacity="0.12" stroke-width="1.25" style="fill:var(--accent-2);stroke:var(--text)"></path></g><g stroke-width="1.5" style="stroke:var(--text)"><path d="M380 110V62" marker-end="url(#s-ink)"></path><path d="M302 154L266 127" marker-end="url(#s-ink)"></path><path d="M458 154L494 127" marker-end="url(#s-ink)"></path></g><g fill="none" stroke-width="2.5" style="stroke:var(--accent-2)"><path d="M270 260A110 32 0 0 0 490 260" marker-end="url(#s-acc)"></path><path d="M490 260A110 32 0 0 0 270 260" stroke-dasharray="6 4" marker-end="url(#s-acc)"></path></g><text x="392" y="70" style="fill:var(--text)">normal n</text><text x="530" y="170" font-weight="600" style="fill:var(--text)">Surface S</text><text x="530" y="188" style="fill:var(--muted)">flux of the curl</text><text x="530" y="268" font-weight="600" style="fill:var(--text)">Rim C</text><text x="530" y="286" style="fill:var(--muted)">line integral of F</text><text x="380" y="326" text-anchor="middle" style="fill:var(--muted)">right-hand rule: thumb along n, fingers along C</text></svg></figure>

The edge is a circle of radius 1, and ∇ × F = (0, 0, 2). Point n outward and up:

$$
\iint_S 2 n_z\,dS = 2 \times (\text{area of the shadow on the } xy\text{-plane}) = 2\pi
$$

This matches the line integral from the Green’s example. Any smooth surface with the same edge and direction gives the same answer, so pick the easiest one, such as the flat circle.

## Divergence theorem

Take a solid V with a closed outer surface S and an arrow n pointing out of it:

$$
\iint_S \mathbf{F}\cdot\mathbf{n}\,dS = \iiint_V \nabla\cdot\mathbf{F}\,dV
$$

Everything that flows out through the surface equals everything made by the sources inside. F must have smooth partial derivatives everywhere inside V.

### Example: F = (x, y, z) on a sphere of radius 2

<figure class="diagram"><svg viewBox="0 0 760 370" role="img" aria-label="Divergence: sources inside equal the flow out of the surface" font-size="13"><defs><marker id="d-acc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--accent-2)"></path></marker></defs><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">Divergence: sources inside equal the flow out of the surface</text><g><circle cx="380" cy="200" r="100" fill-opacity="0.12" stroke-width="1.25" style="fill:var(--accent-2);stroke:var(--text)"></circle><ellipse cx="380" cy="200" rx="100" ry="28" fill="none" stroke-dasharray="5 4" style="stroke:var(--text)"></ellipse></g><g stroke-width="2.5" style="stroke:var(--accent-2)"><line x1="480" y1="200" x2="530" y2="200" marker-end="url(#d-acc)"></line><line x1="450.71067811865476" y1="270.71067811865476" x2="486.06601717798213" y2="306.06601717798213" marker-end="url(#d-acc)"></line><line x1="380" y1="300" x2="380" y2="350" marker-end="url(#d-acc)"></line><line x1="309.28932188134524" y1="270.71067811865476" x2="273.93398282201787" y2="306.06601717798213" marker-end="url(#d-acc)"></line><line x1="280" y1="200" x2="230" y2="200.00000000000003" marker-end="url(#d-acc)"></line><line x1="309.28932188134524" y1="129.28932188134524" x2="273.93398282201787" y2="93.93398282201788" marker-end="url(#d-acc)"></line><line x1="380" y1="100" x2="380" y2="50" marker-end="url(#d-acc)"></line><line x1="450.71067811865476" y1="129.28932188134524" x2="486.0660171779821" y2="93.93398282201785" marker-end="url(#d-acc)"></line></g><g style="fill:var(--text)"><circle cx="345" cy="170" r="4"></circle><circle cx="410" cy="165" r="4"></circle><circle cx="360" cy="240" r="4"></circle><circle cx="420" cy="230" r="4"></circle><circle cx="380" cy="200" r="4"></circle></g><text x="110" y="190" font-weight="600" style="fill:var(--text)">Volume V</text><text x="110" y="208" style="fill:var(--muted)">add up the sources</text><text x="560" y="190" font-weight="600" style="fill:var(--text)">Surface S</text><text x="560" y="208" style="fill:var(--muted)">add up the flow out</text></svg></figure>

**Inside (volume) side:** the divergence is 3 and the volume is 32π/3, so the answer is 32π.

**Outside (surface) side:** F points straight out with F · n = 2, and the area is 16π, which gives 32π.

## Which one to use

| You have | Use | It becomes |
| --- | --- | --- |
| Closed curve in the plane | Green | Double integral |
| Closed curve in 3D | Stokes | Surface integral of the curl |
| Closed surface | Divergence | Triple integral of the divergence |

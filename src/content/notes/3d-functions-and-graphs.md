---
title: "3D functions and graphs"
topic: "Advanced calculus"
order: 1
summary: "A function of two inputs, z = f(x, y), draws a surface: each point on the floor gets a height."
date: 2026-12-25
draft: false
---

**Read first:** [functions](/notes/functions-refresher/).

A function of two inputs, z = f(x, y), draws a surface: each point on the floor gets a height.

## Axes, points and surfaces

3D space adds a z-axis, at right angles to both x and y. A point is (x, y, z). Usually x and y make the floor and z is the height.

| Equation | Shape |
| --- | --- |
| z = 0 | The flat xy-plane |
| z = x + y | A tilted plane |
| z = x² + y² | A bowl (paraboloid) |
| z = x² - y² | A saddle |
| x² + y² + z² = 9 | A sphere of radius 3 |

The sphere cannot be written as one function z = f(x, y), because most points inside the circle have two heights: one on top and one below. We call it an **implicit surface**: every point that makes the equation true.

To picture a surface, cut it into slices. Keeping z fixed gives **level curves**, like the lines on a hiking map. For the bowl, each slice above zero is a circle.

## Example: x + y + z = 0

This is a flat sheet (a plane) through the point (0, 0, 0). If you solve for z, you get this function:

$$
z = -x - y
$$

<figure class="diagram"><svg viewBox="0 0 760 440" role="img" aria-label="x + y + z = 0 is a tilted plane through the origin" font-size="13"><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">x + y + z = 0 is a tilted plane through the origin</text><g><path d="M380 60L484 240L380 420L276 240Z" fill-opacity="0.18" stroke-width="1.5" style="fill:var(--accent-2);stroke:var(--accent-2)"></path></g><g stroke-width="1.5" style="stroke:var(--muted)"><path d="M380 240L520 321M380 240L240 321M380 240V80"></path></g><g style="fill:var(--text)"><circle cx="380" cy="240" r="4"></circle><circle cx="484" cy="240" r="4"></circle><circle cx="276" cy="240" r="4"></circle></g><text x="530" y="334" style="fill:var(--text)">x</text><text x="226" y="334" style="fill:var(--text)">y</text><text x="380" y="52" text-anchor="middle" style="fill:var(--text)">z</text><text x="496" y="244" style="fill:var(--text)">(1, -1, 0)</text><text x="264" y="244" text-anchor="end" style="fill:var(--text)">(-1, 1, 0)</text></svg></figure>

It goes through (1, -1, 0), (1, 0, -1) and (0, 1, -1). The **normal vector** is the arrow pointing straight out of the sheet. Here it is (1, 1, 1).

f(x, y, z) = x + y + z has three inputs and one output, so drawing all of it would need four dimensions. Setting f = 0 gives a surface that we can draw.

## Try it yourself

Type an equation into one of these free official tools. Then drag to turn the graph, and zoom in or out.

- [Desmos 3D Calculator](https://www.desmos.com/3d): no account needed unless you want to save. See the [Desmos 3D user guide](https://help.desmos.com/hc/en-us/articles/25042283517069-Desmos-3D-User-Guide).
- [GeoGebra 3D Calculator](https://www.geogebra.org/3d): runs in the browser, with Android and iOS apps. See the [GeoGebra 3D help page](https://help.geogebra.org/hc/en-us/articles/8493632359069).

Start with `x + y + z = 0`, then try `z = x^2 + y^2`, `z = x^2 - y^2` and `x^2 + y^2 + z^2 = 9`.

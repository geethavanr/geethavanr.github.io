---
title: "Linear and angular momentum"
topic: "Physics: mechanics"
course: "PCS 211"
order: 7
summary: "Impulse, collisions, angular momentum and why a spinning skater speeds up."
date: 2026-12-25
draft: false
---

**Read first:** [work and energy](/notes/work-and-energy/).

## Linear momentum and impulse

$$
\mathbf{p} = m\mathbf{v} \qquad \sum\mathbf{F} = \frac{d\mathbf{p}}{dt}
$$

Integrating over time, **impulse** equals the change in momentum:

$$
\mathbf{J} = \int\mathbf{F}\,dt = \Delta\mathbf{p}
$$

A longer stopping time means a smaller force, which is what an airbag does.

## Collisions

If nothing outside pushes on the system, the total momentum stays the same.

<figure class="diagram"><svg viewBox="0 0 640 100" role="img" aria-label="A 2 kilogram cart hits a 1 kilogram cart and they stick together"><text x="150" y="20" text-anchor="middle" style="fill:var(--text);font-size:14px">before</text><rect x="80" y="40" width="70" height="44" style="fill:var(--surface);stroke:var(--text);stroke-width:2"/><text x="115" y="67" text-anchor="middle" style="fill:var(--text);font-size:14px">2 kg</text><path d="M155 62L225 62M216 58L225 62L216 66" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><text x="190" y="52" text-anchor="middle" style="fill:var(--text);font-size:13px">6 m/s</text><rect x="240" y="40" width="50" height="44" style="fill:var(--surface);stroke:var(--text);stroke-width:2"/><text x="265" y="67" text-anchor="middle" style="fill:var(--text);font-size:14px">1 kg</text><text x="470" y="20" text-anchor="middle" style="fill:var(--text);font-size:14px">after (stuck)</text><rect x="400" y="40" width="120" height="44" style="fill:var(--surface);stroke:var(--text);stroke-width:2"/><text x="460" y="67" text-anchor="middle" style="fill:var(--text);font-size:14px">3 kg</text><path d="M525 62L590 62M581 58L590 62L581 66" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><text x="558" y="52" text-anchor="middle" style="fill:var(--text);font-size:13px">4 m/s</text></svg></figure>

| Type | Momentum | Kinetic energy | Result here |
| --- | --- | --- | --- |
| Perfectly inelastic (stick) | kept | some lost: 36 J to 24 J | both 4 m/s |
| Elastic (bounce) | kept | kept | 2 m/s and 8 m/s |

## Angular momentum

$$
\mathbf{L} = \mathbf{r}\times m\mathbf{v} \qquad \sum\mathbf{M} = \frac{d\mathbf{L}}{dt}
$$

For an object spinning about a fixed axis it is balanced around, L = Iω. Here I is the **moment of inertia** (how hard it is to spin up or slow down) and ω is how fast it spins. If no outside turning force acts, L stays the same.

A skater with I = 4 kg·m² at 2 rad/s pulls in to 1.6 kg·m² and spins at 4 × 2 / 1.6 = 5 rad/s.

## Practice problems

Try each before reading the solution.

**1. A 0.15 kg ball arrives at 40 m/s and leaves the other way at 30 m/s after 0.01 s of contact. Find the average force.**

Δp = 0.15 × (30 + 40) = 10.5 kg·m/s, so F = 10.5/0.01 = 1050 N.

**2. A 60 kg skater at rest throws a 5 kg bag at 6 m/s. How fast does the skater move back?**

Total momentum stays zero: 60v = 5 × 6, so v = 0.5 m/s.

Next: [rotation](/notes/rotational-motion/).

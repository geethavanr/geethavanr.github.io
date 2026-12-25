---
title: "Rotational motion"
topic: "Physics: mechanics"
course: "PCS 211"
order: 8
summary: "Angles, moment of inertia, torque and rolling, each matched with its straight-line version."
date: 2026-12-25
draft: false
---

**Read first:** [momentum](/notes/momentum/) and [kinematics](/notes/kinematics/).

## Angles instead of distances

| Straight line | Rotation |
| --- | --- |
| position x (m) | angle θ (radians) |
| velocity v | angular velocity ω (rad/s) |
| acceleration a | angular acceleration α (rad/s²) |
| mass m | moment of inertia I (kg·m²) |
| F = ma | torque M (or τ) = Iα |
| ½mv² | ½Iω² |

A point at radius r has v = rω and tangential acceleration rα.

<figure class="diagram"><svg viewBox="0 0 640 210" role="img" aria-label="A spinning disk: a point on the rim moves at r times omega"><circle cx="320" cy="110" r="80" style="fill:var(--surface);stroke:var(--text);stroke-width:2"/><circle cx="320" cy="110" r="4" style="fill:var(--text)"/><path d="M320 110L390 70" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="352" y="82" text-anchor="middle" style="fill:var(--text);font-size:14px">r</text><path d="M390 70L360 30M362 39L360 30L368 34" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><text x="372" y="26" text-anchor="start" style="fill:var(--text);font-size:14px">v = rω</text><path d="M260 110A60 60 0 0 0 320 170" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><text x="292" y="150" text-anchor="middle" style="fill:var(--text);font-size:14px">ω</text></svg></figure>

With constant α: ω = ω₀ + αt and θ = ω₀t + ½αt².

## Moment of inertia

I = ∫r² dm measures how hard it is to change the spin. Mass that is far from the axis counts for more.

| Body of mass m | I about its centre |
| --- | --- |
| Thin hoop, radius r | mr² |
| Solid disk, radius r | ½mr² |
| Thin rod, length L | mL²/12 |
| Solid sphere, radius r | (2/5)mr² |

## Example

A 2 kg disk of radius 0.3 m has I = 0.09 kg·m². A moment of 0.45 N·m gives α = 5 rad/s². From rest, after 4 s it spins at 20 rad/s with 18 J of kinetic energy.

## Rolling

A disk rolling without slipping has v = rω, and it has both kinds of energy of motion: moving and spinning. Rolling down a height h:

$$
mgh = \tfrac12mv^2 + \tfrac12\left(\tfrac12mr^2\right)\frac{v^2}{r^2} = \tfrac34mv^2 \;\Rightarrow\; v = \sqrt{\tfrac43gh}
$$

From 1 m that is 3.62 m/s, slower than sliding without friction, because some energy goes into spin.

## Practice problems

**1. A wheel starts from rest with α = 3 rad/s². Find ω and the angle after 5 s.**

ω = 15 rad/s and θ = ½(3)(25) = 37.5 rad.

Next: [electric and magnetic forces](/notes/electric-and-magnetic-forces/).

---
title: "Work, energy and power"
topic: "Physics: mechanics"
course: "PCS 211"
order: 6
summary: "Work done by forces, energy of motion and stored energy, conservation and power."
date: 2026-12-25
draft: false
---

**Read first:** [Newton’s laws and friction](/notes/newtons-laws-and-friction/), [integrals](/notes/integrals/).

## Work

$$
W = \int\mathbf{F}\cdot d\mathbf{r} \qquad W = Fd\cos\theta \text{ for a constant force}
$$

The unit is the joule, 1 J = 1 N·m. A force at right angles to the motion does no work.

## Work and kinetic energy

Start from F = ma along the path and use a = v dv/dx:

$$
W_{net} = \int mv\,dv = \tfrac12 mv_2^2 - \tfrac12 mv_1^2
$$

So the net work equals the change in **kinetic energy**, ½mv².

## Potential energy

Some forces, such as gravity and springs, give back the work you do against them. They are called **conservative** forces.

| Store | Energy |
| --- | --- |
| Height h near the ground | mgh |
| Spring stretched or squeezed by x | ½kx² |

## Conservation

If only conservative forces do work, the energy of motion plus the stored energy stays the same. With friction, the missing energy turns into heat.

<figure class="diagram"><svg viewBox="0 0 640 200" role="img" aria-label="A ball sliding from rest down a 5 metre frictionless ramp reaches 9.90 metres per second"><path d="M80 40C180 40 220 180 340 180H560" style="stroke:var(--text);stroke-width:2;fill:none"/><circle cx="96" cy="34" r="10" style="fill:var(--accent-2)"/><path d="M60 40V180" style="stroke:var(--muted);stroke-width:2;fill:none"/><text x="50" y="115" text-anchor="end" style="fill:var(--text);font-size:14px">5 m</text><path d="M430 166L520 166M511 162L520 166L511 170" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><text x="475" y="152" text-anchor="middle" style="fill:var(--text);font-size:14px">9.90 m/s</text><text x="96" y="16" text-anchor="middle" style="fill:var(--text);font-size:12px">at rest</text></svg></figure>

$$
mgh = \tfrac12 mv^2 \;\Rightarrow\; v = \sqrt{2gh} = 9.90\text{ m/s}
$$

A 0.5 kg block leaving a 200 N/m spring squeezed 0.1 m moves at x√(k/m) = 2 m/s.

## Energy with friction

$$
KE_1 + PE_1 + W_{other} = KE_2 + PE_2
$$

Friction does negative work, −μk N d. A box sliding at 6 m/s on a flat floor with μk = 0.3 stops when ½mv² = μk mgd, so d = 6.12 m.

## Power

Power is work per second, P = dW/dt = F · v, in watts.

## Practice problems

Try each before reading the solution.

**1. A 40 N force at 60° to the floor drags a box 10 m. How much work does it do?**

40 × 10 × cos 60° = 200 J.

**2. A 1000 kg car at 20 m/s brakes with a steady 5000 N. How far does it travel?**

Kinetic energy is 200 000 J, so d = 200 000/5000 = 40 m.

Next: [momentum](/notes/momentum/).

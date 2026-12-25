---
title: "Charge, current and voltage"
topic: "Circuits"
course: "ELE202"
order: 2
summary: "A flashlight circuit, direct and alternating current, how charge and current are linked, and what voltage means."
date: 2026-12-25
draft: false
---

**Read first:** [atoms and materials](/notes/atoms-and-materials/) and [integrals](/notes/integrals/).

## The simplest circuit

A battery, a switch and a lamp. Closing the switch makes a full loop.

<figure class="diagram"><svg viewBox="0 0 640 230" role="img" aria-label="A flashlight circuit with battery, switch and lamp, with electrons animated around the loop"><path d="M120 50H250M300 50H520V190H120M120 190V135M120 105V50" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M100 105H140M108 135H132" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="92" y="112" text-anchor="end" style="fill:18;font-size:14px">+</text><text x="92" y="142" text-anchor="end" style="fill:18;font-size:14px">−</text><text x="70" y="126" text-anchor="end" style="fill:13;font-size:14px">battery</text><path d="M250 50H300" style="stroke:var(--text);stroke-width:2;fill:none"/><circle cx="250" cy="50" r="4" style="fill:var(--text)"/><circle cx="300" cy="50" r="4" style="fill:var(--text)"/><text x="275" y="30" text-anchor="middle" style="fill:var(--text);font-size:13px">switch (closed)</text><circle cx="520" cy="120" r="24" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2.5"/><path d="M503 103L537 137M537 103L503 137" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><text x="556" y="125" text-anchor="start" style="fill:13;font-size:14px">lamp</text><circle r="5" style="fill:var(--accent-2)"><animateMotion dur="8s" begin="-0.0s" repeatCount="indefinite" path="M120 190H520V50H120"/></circle><circle r="5" style="fill:var(--accent-2)"><animateMotion dur="8s" begin="-0.8s" repeatCount="indefinite" path="M120 190H520V50H120"/></circle><circle r="5" style="fill:var(--accent-2)"><animateMotion dur="8s" begin="-1.6s" repeatCount="indefinite" path="M120 190H520V50H120"/></circle><circle r="5" style="fill:var(--accent-2)"><animateMotion dur="8s" begin="-2.4s" repeatCount="indefinite" path="M120 190H520V50H120"/></circle><circle r="5" style="fill:var(--accent-2)"><animateMotion dur="8s" begin="-3.2s" repeatCount="indefinite" path="M120 190H520V50H120"/></circle><circle r="5" style="fill:var(--accent-2)"><animateMotion dur="8s" begin="-4.0s" repeatCount="indefinite" path="M120 190H520V50H120"/></circle><circle r="5" style="fill:var(--accent-2)"><animateMotion dur="8s" begin="-4.8s" repeatCount="indefinite" path="M120 190H520V50H120"/></circle><circle r="5" style="fill:var(--accent-2)"><animateMotion dur="8s" begin="-5.6s" repeatCount="indefinite" path="M120 190H520V50H120"/></circle><circle r="5" style="fill:var(--accent-2)"><animateMotion dur="8s" begin="-6.4s" repeatCount="indefinite" path="M120 190H520V50H120"/></circle><circle r="5" style="fill:var(--accent-2)"><animateMotion dur="8s" begin="-7.2s" repeatCount="indefinite" path="M120 190H520V50H120"/></circle><text x="320" y="220" text-anchor="middle" style="fill:var(--text);font-size:13px">moving dots: electrons, from − round to +</text><text x="390" y="40" text-anchor="middle" style="fill:var(--text);font-size:13px">conventional current →</text></svg></figure>

The battery gives energy and the lamp, called the **load**, uses it. Good wires have very little resistance, so very little energy is lost in them. The electrons are not used up: as many come back as leave.

**Direction:** **conventional current** is drawn from + to − outside the battery, the way positive charge would move. That is **opposite to the way electrons flow**. People chose this direction before electrons were discovered. Protons do not move: they stay locked in their atoms. The dots above are not to scale. Real electrons drift very slowly, though the lamp lights almost at once.

Build one yourself in the free [PhET Circuit Construction Kit](https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc) from the University of Colorado.

## Current

**Current** is how fast charge passes a point. It is measured in amperes (A). 1 A is 1 C per second.

$$
i = \frac{dq}{dt}
$$

Current has a size and a direction. You draw an arrow as your guess. If the answer is negative, the current just flows the other way.

| Type | Behaviour |
| --- | --- |
| DC (direct current) | one direction, steady |
| AC (alternating current) | reverses; usually a sine wave |

## Finding charge from current

Integrate. The charge now is all the charge that has ever arrived:

$$
q(t) = \int_{-\infty}^{t} i\,d\tau = \int_{-\infty}^{0} i\,d\tau + \int_{0}^{t} i\,d\tau = q(0) + \int_0^t i\,d\tau
$$

So you only need the charge at the start and the current since then. With q(0) = 2 C and i = 4t amperes, q(3) = 2 + 2(3²) = 20 C.

## Voltage

**Voltage** (also called electric potential difference) is the energy needed to move each unit of charge from one point to another. It comes from pulling positive and negative charge apart.

$$
v = \frac{dw}{dq}
$$

The unit is the volt (V): 1 V means 1 joule for each coulomb. A 9 V battery gives 27 J to 3 C.

Voltage is always **between two points**. It has a size and a **polarity**: which end is marked + and which −. If your answer is negative, the ends are really the other way around.

## Power

Multiply the two:

$$
p = \frac{dw}{dt} = \frac{dw}{dq}\cdot\frac{dq}{dt} = vi
$$

A lamp with 3 V across it and 0.2 A through it uses 0.6 W.

## Energy

Energy is power added up over time:

$$
w = \int_{t_1}^{t_2} p\,dt = \int_{t_1}^{t_2} vi\,dt
$$

The lamp above, at 0.6 W for 60 s, uses 36 J. Power bills use kilowatt hours: 1 kWh = 3.6 million joules.

## Practice problems

**1. 2 A flows for 3 s. How much charge passes?**

q = 2 × 3 = 6 C.

**2. q = 5t² millicoulombs. Find the current at t = 2 s.**

i = 10t mA, so 20 mA.

**3. Moving 2 C takes 12 J. What is the voltage?**

v = 12/2 = 6 V.

**4. p = 4t watts. How much energy is used from 0 to 3 s?**

w = ∫4t dt = 2t², so 18 J.

Next: [Ohm's and Kirchhoff's laws](/notes/intro-circuits/).

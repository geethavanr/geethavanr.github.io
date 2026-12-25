---
title: "Kinematics: describing motion"
topic: "Physics: mechanics"
course: "PCS 211"
order: 4
summary: "Position, velocity and acceleration on straight lines and curves, thrown objects and circular motion."
date: 2026-12-25
draft: false
---

**Read first:** [derivatives](/notes/derivatives/), [integrals](/notes/integrals/).

**Kinematics** describes how things move, without asking why.

## Speed, velocity and acceleration

| Quantity | Meaning | Type |
| --- | --- | --- |
| Speed | how fast distance is covered | scalar (size only) |
| Velocity | how fast position changes: speed with a direction | vector |
| Acceleration | rate of change of velocity | vector |

On a straight line, if velocity and acceleration point the **same way**, the object speeds up. If they point **opposite ways**, it slows down.

A **force** is what changes velocity. [Newton's laws](/notes/newtons-laws-and-friction/) say how much.

## The chain

$$
v = \frac{dx}{dt} \qquad a = \frac{dv}{dt}
$$

Take the derivative to go from position to velocity to acceleration. Integrate to go back. If x = t³ − 6t², then v = 3t² − 12t and a = 6t − 12.

## Constant acceleration, derived

Integrate a once, then again, starting from x = 0 with speed u:

$$
v = u + at \qquad x = ut + \tfrac12 at^2
$$

Remove t between them to get v² = u² + 2ax. These three only work when a is constant.

## Projectiles

If we ignore air, sideways and up-down motion do not affect each other. Sideways the speed stays the same. Downward there is an acceleration of g = 9.81 m/s².

<figure class="diagram"><svg viewBox="0 0 640 225" role="img" aria-label="Path of a projectile launched at 20 metres per second and 30 degrees"><path d="M60 190H580" style="stroke:var(--muted);stroke-width:2;fill:none"/><polyline points="80,190 91,177 103,165 114,153 126,142 137,132 149,122 160,113 172,105 183,98 195,91 206,84 218,79 229,74 241,69 252,66 264,63 275,60 287,59 298,58 310,57 321,58 332,59 344,60 355,63 367,66 378,69 390,74 401,79 413,84 424,91 436,98 447,105 459,113 470,122 482,132 493,142 505,153 516,165 528,177 539,190" style="fill:none;stroke:var(--accent-2);stroke-width:2.5"/><path d="M80 190L150 150M140 151L150 150L144 158" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="110" y="148" text-anchor="middle" style="fill:var(--text);font-size:13px">20 m/s</text><text x="120" y="184" text-anchor="middle" style="fill:var(--text);font-size:12px">30°</text><text x="310" y="40" text-anchor="middle" style="fill:var(--text);font-size:14px">top: 5.1 m</text><text x="310" y="212" text-anchor="middle" style="fill:var(--text);font-size:14px">range: 35.3 m</text></svg></figure>

Launched at 20 m/s and 30°: the upward speed is 10 m/s, so the flight lasts 2(10)/9.81 = 2.04 s. It reaches 10²/(2 × 9.81) = 5.10 m and travels 17.32 × 2.04 = 35.3 m.

Gravity pulls only downward, so it changes only the y component, by 9.81 m/s every second. Nothing pushes sideways, so the x component stays the same.

<figure class="diagram"><svg viewBox="0 0 640 260" role="img" aria-label="Projectile velocity split into a constant horizontal part and a changing vertical part"><polyline points="60,190 72,176 84,163 96,151 108,140 120,129 132,119 144,109 156,100 168,92 180,85 192,78 204,72 216,67 228,63 240,59 252,56 264,53 276,51 288,50 300,50 312,50 324,51 336,53 348,56 360,59 372,63 384,67 396,72 408,78 420,85 432,92 444,100 456,109 468,119 480,129 492,140 504,151 516,163 528,176 540,190" style="fill:none;stroke:var(--muted);stroke-width:2.5"/><path d="M60 190L115 190M108 187L115 190L108 193" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M60 190L60 130M57 137L60 130L63 137" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><circle cx="60" cy="190" r="5" style="fill:var(--accent-2)"/><path d="M180 85L235 85M228 82L235 85L228 88" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M180 85L180 55M177 62L180 55L183 62" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><circle cx="180" cy="85" r="5" style="fill:var(--accent-2)"/><path d="M300 50L355 50M348 47L355 50L348 53" style="stroke:var(--text);stroke-width:2;fill:none"/><circle cx="300" cy="50" r="5" style="fill:var(--accent-2)"/><path d="M420 85L475 85M468 82L475 85L468 88" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M420 85L420 115M423 108L420 115L417 108" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><circle cx="420" cy="85" r="5" style="fill:var(--accent-2)"/><path d="M540 190L595 190M588 187L595 190L588 193" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M540 190L540 250M543 243L540 250L537 243" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><circle cx="540" cy="190" r="5" style="fill:var(--accent-2)"/><text x="320" y="35" text-anchor="middle" style="fill:var(--text);font-size:13px">at the top, vertical velocity is zero</text><text x="320" y="250" text-anchor="middle" style="fill:var(--text);font-size:13px">black: horizontal (constant)   orange: vertical (changing)</text></svg></figure>

## Practice problems

Take g = 9.81 m/s² and ignore air. Try each one before reading the solution.

**1. A car goes from rest to 27 m/s in 9 s at constant acceleration. Find a and the distance.**

a = 27/9 = 3 m/s². Distance = ½(3)(9²) = 121.5 m.

**2. A ball is thrown straight up at 14.7 m/s. How high and for how long?**

At the top v = 0, so t = 14.7/9.81 = 1.50 s and h = 14.7²/(2 × 9.81) = 11.0 m. It is back at the start after 3.00 s.

<figure class="diagram"><svg viewBox="0 0 640 205" role="img" aria-label="Height against time is a parabola and vertical velocity against time is a falling straight line"><path d="M60 20V170H290" style="stroke:var(--muted);stroke-width:2;fill:none"/><polyline points="60,170 66,157 72,145 77,133 83,122 89,112 94,103 100,94 106,85 112,78 118,71 123,65 129,59 135,54 140,50 146,46 152,43 158,41 164,39 169,38 175,38 181,38 186,39 192,41 198,43 204,46 210,50 215,54 221,59 227,65 232,71 238,78 244,85 250,94 256,103 261,112 267,122 273,133 278,145 284,157 290,170" style="fill:none;stroke:var(--accent-2);stroke-width:2.5"/><text x="175" y="194" text-anchor="middle" style="fill:var(--text);font-size:12px">time (0 to 3 s)</text><text x="175" y="20" text-anchor="middle" style="fill:var(--text);font-size:13px">height: peak 11.0 m</text><path d="M360 20V170M360 95H590" style="stroke:var(--muted);stroke-width:2;fill:none"/><polyline points="360,35 590,155" style="fill:none;stroke:var(--accent-2);stroke-width:2.5"/><text x="475" y="194" text-anchor="middle" style="fill:var(--text);font-size:12px">time (0 to 3 s)</text><text x="495" y="30" text-anchor="middle" style="fill:var(--text);font-size:13px">vertical velocity</text><text x="352" y="39" text-anchor="end" style="fill:11;font-size:14px">+14.7</text><text x="352" y="159" text-anchor="end" style="fill:11;font-size:14px">−14.7</text><text x="475" y="86" text-anchor="middle" style="fill:var(--text);font-size:11px">0 at 1.5 s</text></svg></figure>

**3. A ball rolls off a 20 m ledge at 15 m/s. Where and how fast does it land?**

Fall: 20 = ½(9.81)t², so t = 2.02 s. Across: 15 × 2.02 = 30.3 m. Downward speed: 9.81 × 2.02 = 19.8 m/s, so the speed is √(15² + 19.8²) = 24.8 m/s.

**4. A ball is kicked with velocity 15 m/s across and 20 m/s up. Find the flight time, range and height.**

Time = 2(20)/9.81 = 4.08 s. Range = 15 × 4.08 = 61.2 m. Height = 20²/(2 × 9.81) = 20.4 m.

**How to solve any of these:** split into x and y, list what you know for each, and use time to link them.

## Curved paths

Split acceleration along and across the path:

$$
a_t = \frac{dv}{dt} \qquad a_n = \frac{v^2}{\rho}
$$

a_t changes the speed. a_n changes the direction and points toward the centre of the curve. ρ is how tight the curve is (its **radius of curvature**), which is just r for a circle. So a car going at a steady speed around a bend is still accelerating.

Next: [Newton's laws and friction](/notes/newtons-laws-and-friction/).

---
title: "Differential equations"
topic: "Advanced calculus"
order: 4
summary: "A differential equation links a function to its own derivatives. Solving it means finding the function."
date: 2026-12-25
draft: false
---

**Read first:** [derivatives](/notes/derivatives/), [integrals](/notes/integrals/).

A differential equation links a function to its own derivatives. Solving it means finding the function.

## Separable: growth and decay

For dy/dt = ky, move everything with y to one side, then integrate:

$$
\int \frac{dy}{y} = \int k\,dt \;\Rightarrow\; y = Ce^{kt}
$$

## First-order linear

For y’ + p(t)y = q(t), multiply both sides by e^(∫p dt), called the **integrating factor**. The left side turns into a single derivative that you can integrate.

## Example: charging a capacitor

Suppose a voltage V is suddenly switched on through a resistor into an empty capacitor. Then:

$$
RC\,\frac{dv}{dt} + v = V, \quad v(0)=0 \;\Rightarrow\; v(t) = V\left(1 - e^{-t/RC}\right)
$$

<figure class="diagram"><svg viewBox="0 0 760 330" role="img" aria-label="A capacitor reaches 63 percent after one time constant" font-size="13"><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">A capacitor reaches 63% after one time constant</text><path d="M120 280H640M120 280V60" fill="none" style="stroke:var(--muted)"></path><path d="M120 80H620M220 280V153.6H120" stroke-dasharray="4 4" fill="none" style="stroke:var(--muted)"></path><polyline points="120,280 125,270.2458849001428 130,260.9674836071919 135,252.14159528501156 140,243.74615061559638 145,235.76015661428096 150,228.16364413634358 155,220.93761794374268 160,214.06400920712787 165,207.52563032435464 170,201.3061319425267 175,195.38996207609733 180,189.7623272188053 185,184.40915535220321 190,179.3170607582819 195,174.47331054820293 200,169.8657928234443 205,165.48298638974535 210,161.31393194811983 215,157.34820469090025 220,153.57588823428847 225,149.98754982223105 230,146.5742167396159 235,143.32735387581064 240,140.23884238244042 245,137.30095937203802 250,134.5063586068025 255,131.84805212917828 260,129.3193927883213 265,126.91405761875953 270,124.62603202968594 275,122.44959476534862 280,120.37930359893107 285,118.40998172415081 290,116.53670481054695 295,114.75478869008901 300,113.05977764431731 305,111.44743326272553 310,109.91372384452703 315,108.45481431730272 320,107.06705664732254 325,105.74698071756086 330,104.49128565059638 335,103.2968315546994 340,102.16063167246679 345,101.07984491237286 350,100.05176874456077 355,99.07383244310992 360,98.1435906578825 365,97.25871729987409 370,96.41699972477977 375,95.61633320023063 380,94.85471564286678 385,94.13024261208591 390,93.44110254794995 395,92.78557224134153 400,92.1620125250436 405,91.5688641749677 410,91.00464401128144 415,90.46794118968648 420,89.9574136735728 425,89.47178487822819 430,89.00984047871157 435,88.57042537340803 440,88.15244079567324 445,87.7548415663444 450,87.37663348024799 455,87.016870820169 460,86.6746539920652 465,86.3491272756136 470,86.0394766844637 475,85.7449279308479 480,85.4647444894585 485,85.19822575575105 490,84.94470529406789 495,84.70354917120181 500,84.47415437123314 505,84.25594728767544 510,84.04838228916086 515,83.85094035507737 520,83.66312777774684 525,83.4844749278987 530,83.31453508035224 535,83.15288329697091 540,82.99911536409553 545,82.85284678179985 550,82.71371180244017 555,82.58136251609596 560,82.45546798061369 565,82.33571339407911 570,82.22179930764844 575,82.11344087677051 580,82.01036714892672 585,81.91232038610869 590,81.81905542033917 595,81.73033904062413 600,81.64594940980402 605,81.56567550984516 610,81.48931661418487 615,81.41668178581043 620,81.34758939981708" fill="none" stroke-width="2.5" style="stroke:var(--accent-2)"></polyline><circle cx="220" cy="153.6" r="4" style="fill:var(--text)"></circle><text x="110" y="84" text-anchor="end" style="fill:var(--text)">V</text><text x="110" y="158" text-anchor="end" style="fill:var(--text)">0.63 V</text><text x="220" y="300" text-anchor="middle" style="fill:var(--text)">t = RC</text><text x="620" y="300" text-anchor="middle" style="fill:var(--text)">5 RC</text></svg></figure>

## Second order, constant coefficients

For ay’’ + by’ + cy = 0, try y = e^(rt). That leaves ar² + br + c = 0.

| Roots | Behaviour |
| --- | --- |
| Two real | C₁e^(r₁t) + C₂e^(r₂t) |
| Repeated | (C₁ + C₂t)e^(rt) |
| α ± jβ | e^(αt)(C₁ cos βt + C₂ sin βt) |

## Fun fact

A weight on a spring that slowly stops bouncing follows the same kind of equation as a circuit with a resistor, inductor and capacitor in a row (a series RLC circuit).

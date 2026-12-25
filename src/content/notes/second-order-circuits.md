---
title: "Second-order circuits and transients"
topic: "Circuits"
order: 12
summary: "How RLC circuits behave after a switch: starting and ending values, the differential equation and the three kinds of response."
date: 2026-12-25
draft: false
---

A second-order circuit has two separate parts that store energy, such as an inductor and a capacitor. It is described by a second-order differential equation (one with a second derivative).

**Read first:** [Capacitors, inductors and transformers](/notes/capacitors-inductors-transformers/), [Differential equations](/notes/differential-equations/).

## What the inductor and capacitor do

| Part | Law | Resists a sudden change in | At the switching instant | Long after (DC, direct current) |
| --- | --- | --- | --- | --- |
| Capacitor | i = C dv/dt | voltage | holds its voltage (a short if uncharged) | open circuit |
| Inductor | v = L di/dt | current | holds its current (an open if it had none) | short circuit |

The capacitor stores energy in an electric field, ½Cv², and the inductor in a magnetic field, ½Li². With both, energy can move back and forth between them, which is why the circuit can **ring** (swing up and down). The resistor uses the energy up as heat.

## Initial and final conditions

- A capacitor's voltage cannot jump: $v_C(0^+) = v_C(0^-)$.
- An inductor's current cannot jump: $i_L(0^+) = i_L(0^-)$.
- In DC steady state (just before the switch, and long after), a capacitor is an open circuit and an inductor is a short.
- For the derivatives at $0^+$, use $\dfrac{dv_C}{dt} = \dfrac{i_C}{C}$ and $\dfrac{di_L}{dt} = \dfrac{v_L}{L}$.

## The differential equation

For a series RLC (resistor, inductor and capacitor) circuit switched onto a source $V_s$, KVL (Kirchhoff’s voltage law) with $i = C\,dv/dt$ (v is the capacitor voltage) gives:

$$
\frac{d^2v}{dt^2} + \frac{R}{L}\frac{dv}{dt} + \frac{1}{LC}v = \frac{V_s}{LC}
$$

Compare it with the standard form to get two numbers:

$$
\alpha = \frac{R}{2L} \qquad \omega_0 = \frac{1}{\sqrt{LC}}
$$

For a parallel RLC circuit, $\alpha = \dfrac{1}{2RC}$ instead.

## Three kinds of response

Solve $s^2 + 2\alpha s + \omega_0^2 = 0$. The answer is the final value plus one of these three:

| Case | Condition | Natural response |
| --- | --- | --- |
| Overdamped | α > ω₀ | A e^(s₁t) + B e^(s₂t) |
| Critically damped | α = ω₀ | (A + Bt) e^(−αt) |
| Underdamped | α < ω₀ | e^(−αt) (A cos ω_d t + B sin ω_d t) |

Here $\omega_d = \sqrt{\omega_0^2-\alpha^2}$.

<figure class="diagram"><svg viewBox="0 0 640 260" role="img" aria-label="Underdamped, critically damped and overdamped step responses"><path d="M60 20V230H600" style="stroke:var(--muted);fill:none"/><path d="M60 100H600" style="stroke:var(--muted);stroke-dasharray:4 4;fill:none"/><path d="M60.0 230.0 L64.5 229.4 L69.0 227.5 L73.5 224.5 L78.0 220.4 L82.5 215.3 L87.0 209.4 L91.5 202.7 L96.0 195.3 L100.5 187.3 L105.0 178.9 L109.5 170.1 L114.0 161.1 L118.5 151.9 L123.0 142.7 L127.5 133.5 L132.0 124.4 L136.5 115.5 L141.0 106.9 L145.5 98.6 L150.0 90.8 L154.5 83.5 L159.0 76.6 L163.5 70.3 L168.0 64.7 L172.5 59.6 L177.0 55.2 L181.5 51.4 L186.0 48.3 L190.5 45.8 L195.0 44.0 L199.5 42.9 L204.0 42.3 L208.5 42.3 L213.0 42.9 L217.5 44.0 L222.0 45.6 L226.5 47.7 L231.0 50.2 L235.5 53.0 L240.0 56.2 L244.5 59.6 L249.0 63.2 L253.5 67.1 L258.0 71.0 L262.5 75.1 L267.0 79.2 L271.5 83.3 L276.0 87.4 L280.5 91.4 L285.0 95.2 L289.5 99.0 L294.0 102.6 L298.5 105.9 L303.0 109.1 L307.5 112.0 L312.0 114.6 L316.5 117.0 L321.0 119.1 L325.5 120.9 L330.0 122.4 L334.5 123.6 L339.0 124.5 L343.5 125.2 L348.0 125.6 L352.5 125.7 L357.0 125.5 L361.5 125.1 L366.0 124.5 L370.5 123.7 L375.0 122.7 L379.5 121.5 L384.0 120.1 L388.5 118.7 L393.0 117.1 L397.5 115.4 L402.0 113.7 L406.5 111.9 L411.0 110.1 L415.5 108.2 L420.0 106.4 L424.5 104.6 L429.0 102.9 L433.5 101.2 L438.0 99.6 L442.5 98.0 L447.0 96.6 L451.5 95.2 L456.0 94.0 L460.5 92.9 L465.0 91.9 L469.5 91.1 L474.0 90.3 L478.5 89.7 L483.0 89.3 L487.5 88.9 L492.0 88.7 L496.5 88.6 L501.0 88.6 L505.5 88.7 L510.0 89.0 L514.5 89.3 L519.0 89.7 L523.5 90.2 L528.0 90.8 L532.5 91.4 L537.0 92.1 L541.5 92.8 L546.0 93.6 L550.5 94.4 L555.0 95.2 L559.5 96.0 L564.0 96.8 L568.5 97.6 L573.0 98.4 L577.5 99.1 L582.0 99.9 L586.5 100.6 L591.0 101.2 L595.5 101.9 L600.0 102.4" style="stroke:var(--accent-2);stroke-width:2.5;fill:none"/><path d="M60.0 230.0 L64.5 229.4 L69.0 227.7 L73.5 225.2 L78.0 222.0 L82.5 218.3 L87.0 214.2 L91.5 209.7 L96.0 205.1 L100.5 200.4 L105.0 195.6 L109.5 190.9 L114.0 186.1 L118.5 181.5 L123.0 176.9 L127.5 172.5 L132.0 168.2 L136.5 164.1 L141.0 160.2 L145.5 156.4 L150.0 152.8 L154.5 149.3 L159.0 146.1 L163.5 143.0 L168.0 140.1 L172.5 137.3 L177.0 134.8 L181.5 132.3 L186.0 130.0 L190.5 127.9 L195.0 125.9 L199.5 124.0 L204.0 122.3 L208.5 120.6 L213.0 119.1 L217.5 117.7 L222.0 116.3 L226.5 115.1 L231.0 114.0 L235.5 112.9 L240.0 111.9 L244.5 111.0 L249.0 110.1 L253.5 109.3 L258.0 108.6 L262.5 107.9 L267.0 107.3 L271.5 106.7 L276.0 106.2 L280.5 105.7 L285.0 105.3 L289.5 104.8 L294.0 104.4 L298.5 104.1 L303.0 103.8 L307.5 103.5 L312.0 103.2 L316.5 102.9 L321.0 102.7 L325.5 102.5 L330.0 102.3 L334.5 102.1 L339.0 101.9 L343.5 101.7 L348.0 101.6 L352.5 101.5 L357.0 101.3 L361.5 101.2 L366.0 101.1 L370.5 101.0 L375.0 100.9 L379.5 100.9 L384.0 100.8 L388.5 100.7 L393.0 100.7 L397.5 100.6 L402.0 100.6 L406.5 100.5 L411.0 100.5 L415.5 100.4 L420.0 100.4 L424.5 100.4 L429.0 100.3 L433.5 100.3 L438.0 100.3 L442.5 100.3 L447.0 100.2 L451.5 100.2 L456.0 100.2 L460.5 100.2 L465.0 100.2 L469.5 100.1 L474.0 100.1 L478.5 100.1 L483.0 100.1 L487.5 100.1 L492.0 100.1 L496.5 100.1 L501.0 100.1 L505.5 100.1 L510.0 100.1 L514.5 100.1 L519.0 100.1 L523.5 100.0 L528.0 100.0 L532.5 100.0 L537.0 100.0 L541.5 100.0 L546.0 100.0 L550.5 100.0 L555.0 100.0 L559.5 100.0 L564.0 100.0 L568.5 100.0 L573.0 100.0 L577.5 100.0 L582.0 100.0 L586.5 100.0 L591.0 100.0 L595.5 100.0 L600.0 100.0" style="stroke:var(--text);stroke-width:2.5;fill:none"/><path d="M60.0 230.0 L64.5 229.4 L69.0 228.1 L73.5 226.3 L78.0 224.2 L82.5 221.9 L87.0 219.6 L91.5 217.2 L96.0 214.9 L100.5 212.6 L105.0 210.3 L109.5 208.0 L114.0 205.8 L118.5 203.6 L123.0 201.5 L127.5 199.4 L132.0 197.3 L136.5 195.3 L141.0 193.4 L145.5 191.4 L150.0 189.5 L154.5 187.7 L159.0 185.9 L163.5 184.1 L168.0 182.4 L172.5 180.7 L177.0 179.0 L181.5 177.4 L186.0 175.8 L190.5 174.2 L195.0 172.7 L199.5 171.2 L204.0 169.7 L208.5 168.3 L213.0 166.8 L217.5 165.5 L222.0 164.1 L226.5 162.8 L231.0 161.5 L235.5 160.2 L240.0 159.0 L244.5 157.8 L249.0 156.6 L253.5 155.4 L258.0 154.3 L262.5 153.1 L267.0 152.0 L271.5 151.0 L276.0 149.9 L280.5 148.9 L285.0 147.9 L289.5 146.9 L294.0 145.9 L298.5 145.0 L303.0 144.0 L307.5 143.1 L312.0 142.2 L316.5 141.4 L321.0 140.5 L325.5 139.7 L330.0 138.9 L334.5 138.1 L339.0 137.3 L343.5 136.5 L348.0 135.7 L352.5 135.0 L357.0 134.3 L361.5 133.6 L366.0 132.9 L370.5 132.2 L375.0 131.5 L379.5 130.9 L384.0 130.2 L388.5 129.6 L393.0 129.0 L397.5 128.4 L402.0 127.8 L406.5 127.2 L411.0 126.7 L415.5 126.1 L420.0 125.6 L424.5 125.1 L429.0 124.5 L433.5 124.0 L438.0 123.5 L442.5 123.1 L447.0 122.6 L451.5 122.1 L456.0 121.7 L460.5 121.2 L465.0 120.8 L469.5 120.3 L474.0 119.9 L478.5 119.5 L483.0 119.1 L487.5 118.7 L492.0 118.3 L496.5 117.9 L501.0 117.6 L505.5 117.2 L510.0 116.9 L514.5 116.5 L519.0 116.2 L523.5 115.8 L528.0 115.5 L532.5 115.2 L537.0 114.9 L541.5 114.6 L546.0 114.3 L550.5 114.0 L555.0 113.7 L559.5 113.4 L564.0 113.1 L568.5 112.9 L573.0 112.6 L577.5 112.3 L582.0 112.1 L586.5 111.8 L591.0 111.6 L595.5 111.3 L600.0 111.1" style="stroke:var(--muted);stroke-width:2.5;fill:none"/><text x="52" y="105" text-anchor="end" style="fill:var(--text);font-size:14px">10 V</text><text x="600" y="250" text-anchor="end" style="fill:var(--text);font-size:14px">time</text><text x="215" y="30" style="fill:var(--text);font-size:14px">underdamped (overshoots)</text><text x="200" y="135" style="fill:var(--text);font-size:14px">critically damped</text><text x="330" y="190" style="fill:var(--text);font-size:14px">overdamped</text></svg></figure>

## Steps

1. Find the capacitor voltage and inductor current just before the switch moves.
2. Find your variable and its first derivative just after ($0^+$).
3. Find the final value.
4. Write the differential equation and get α and ω₀.
5. Pick which of the three cases it is, then use step 2 to find A and B.

## Worked example

Series circuit with R = 5 Ω, L = 1 H, C = 0.25 F, switched onto 10 V with nothing stored beforehand.

So v(0) = 0, v′(0) = 0 and the final value is 10 V. α = 2.5 and ω₀ = 2, so it is overdamped, with roots −1 and −4:

$$
v(t) = 10 + Ae^{-t} + Be^{-4t}
$$

From v(0) = 0: A + B = −10. From v′(0) = 0: −A − 4B = 0. So:

$$
v(t) = 10 - \tfrac{40}{3}e^{-t} + \tfrac{10}{3}e^{-4t}
$$

## Source-free parallel RLC

With no source, the circuit runs on energy that is already stored. All three parts share the voltage v, so KCL (Kirchhoff’s current law) gives:

$$
\frac{v}{R} + i_L + C\frac{dv}{dt} = 0 \;\Rightarrow\; \frac{d^2v}{dt^2} + \frac{1}{RC}\frac{dv}{dt} + \frac{1}{LC}v = 0
$$

So α = 1/(2RC), ω₀ = 1/√(LC), and the final value is 0. If it starts with voltage V₀ and inductor current I₀ (flowing the same way as the resistor current):

$$
v(0) = V_0 \qquad v'(0) = -\frac{V_0 + RI_0}{RC}
$$

**Example:** R = 2 Ω, L = 1 H, C = 0.25 F, V₀ = 10 V, I₀ = 0. α = 1 and ω₀ = 2, so it is underdamped with ω_d = √3, and v′(0) = −20:

$$
v(t) = e^{-t}\left(10\cos\sqrt{3}\,t - \frac{10}{\sqrt{3}}\sin\sqrt{3}\,t\right)
$$

## Gain

**Gain** is output divided by input. For sine waves it depends on the frequency. It has a size and a shift in timing (**phase shift**). In decibels:

$$
\text{gain (dB)} = 20\log_{10}\left|\frac{V_{out}}{V_{in}}\right|
$$

To find it, swap each part for its impedance (R, jωL, 1/(jωC)) and use the voltage divider or KCL. For a series RLC with the output across the capacitor:

$$
H(j\omega) = \frac{V_{out}}{V_{in}} = \frac{1}{1-\omega^2LC + j\omega RC}
$$

- At low frequency the gain is about 1.
- At ω = ω₀ the size is Q = (1/R)√(L/C), so a small R gives a sharp peak.
- At high frequency the gain drops by 40 dB (decibels) each time the frequency goes up 10 times. This is a second-order low-pass filter.

## Fun fact

A car's suspension follows the same equation: the mass acts like the inductor, the spring like the capacitor and the shock absorber like the resistor.

---
title: "Three-phase circuits"
topic: "Circuits"
order: 16
summary: "Three equal sine wave sources spaced 120° apart, the Y and Δ connections, and how to solve balanced systems."
date: 2026-12-25
draft: false
---

**Read first:** [RMS values](/notes/rms-values/) and [AC circuits and phasors](/notes/ac-circuits-and-phasors/).

A three-phase system uses three sine wave voltages with the same size and frequency, each shifted by 120°. The power grid uses it because the power flows evenly, and it needs less wire than three separate circuits carrying the same power.

<figure class="diagram"><svg viewBox="0 0 640 240" role="img" aria-label="Three sine waves 120 degrees apart in abc order"><path d="M40 20V200M40 110H610" style="stroke:var(--muted);fill:none"/><path d="M40.0 40.0 L46.3 40.4 L52.6 41.5 L58.9 43.4 L65.2 46.1 L71.5 49.4 L77.8 53.4 L84.1 58.0 L90.4 63.2 L96.7 68.9 L103.0 75.0 L109.3 81.5 L115.6 88.4 L121.9 95.4 L128.2 102.7 L134.5 110.0 L140.8 117.3 L147.1 124.6 L153.4 131.6 L159.7 138.5 L166.0 145.0 L172.3 151.1 L178.6 156.8 L184.9 162.0 L191.2 166.6 L197.5 170.6 L203.8 173.9 L210.1 176.6 L216.4 178.5 L222.7 179.6 L229.0 180.0 L235.3 179.6 L241.6 178.5 L247.9 176.6 L254.2 173.9 L260.5 170.6 L266.8 166.6 L273.1 162.0 L279.4 156.8 L285.7 151.1 L292.0 145.0 L298.3 138.5 L304.6 131.6 L310.9 124.6 L317.2 117.3 L323.5 110.0 L329.8 102.7 L336.1 95.4 L342.4 88.4 L348.7 81.5 L355.0 75.0 L361.3 68.9 L367.6 63.2 L373.9 58.0 L380.2 53.4 L386.5 49.4 L392.8 46.1 L399.1 43.4 L405.4 41.5 L411.7 40.4 L418.0 40.0 L424.3 40.4 L430.6 41.5 L436.9 43.4 L443.2 46.1 L449.5 49.4 L455.8 53.4 L462.1 58.0 L468.4 63.2 L474.7 68.9 L481.0 75.0 L487.3 81.5 L493.6 88.4 L499.9 95.4 L506.2 102.7 L512.5 110.0 L518.8 117.3 L525.1 124.6 L531.4 131.6 L537.7 138.5 L544.0 145.0 L550.3 151.1 L556.6 156.8 L562.9 162.0 L569.2 166.6 L575.5 170.6 L581.8 173.9 L588.1 176.6 L594.4 178.5 L600.7 179.6 L607.0 180.0" style="stroke:var(--accent-2);stroke-width:2.5;fill:none"/><text x="48" y="30" text-anchor="middle" style="fill:var(--accent-2);font-size:16px">a</text><path d="M40.0 145.0 L46.3 138.5 L52.6 131.6 L58.9 124.6 L65.2 117.3 L71.5 110.0 L77.8 102.7 L84.1 95.4 L90.4 88.4 L96.7 81.5 L103.0 75.0 L109.3 68.9 L115.6 63.2 L121.9 58.0 L128.2 53.4 L134.5 49.4 L140.8 46.1 L147.1 43.4 L153.4 41.5 L159.7 40.4 L166.0 40.0 L172.3 40.4 L178.6 41.5 L184.9 43.4 L191.2 46.1 L197.5 49.4 L203.8 53.4 L210.1 58.0 L216.4 63.2 L222.7 68.9 L229.0 75.0 L235.3 81.5 L241.6 88.4 L247.9 95.4 L254.2 102.7 L260.5 110.0 L266.8 117.3 L273.1 124.6 L279.4 131.6 L285.7 138.5 L292.0 145.0 L298.3 151.1 L304.6 156.8 L310.9 162.0 L317.2 166.6 L323.5 170.6 L329.8 173.9 L336.1 176.6 L342.4 178.5 L348.7 179.6 L355.0 180.0 L361.3 179.6 L367.6 178.5 L373.9 176.6 L380.2 173.9 L386.5 170.6 L392.8 166.6 L399.1 162.0 L405.4 156.8 L411.7 151.1 L418.0 145.0 L424.3 138.5 L430.6 131.6 L436.9 124.6 L443.2 117.3 L449.5 110.0 L455.8 102.7 L462.1 95.4 L468.4 88.4 L474.7 81.5 L481.0 75.0 L487.3 68.9 L493.6 63.2 L499.9 58.0 L506.2 53.4 L512.5 49.4 L518.8 46.1 L525.1 43.4 L531.4 41.5 L537.7 40.4 L544.0 40.0 L550.3 40.4 L556.6 41.5 L562.9 43.4 L569.2 46.1 L575.5 49.4 L581.8 53.4 L588.1 58.0 L594.4 63.2 L600.7 68.9 L607.0 75.0" style="stroke:var(--text);stroke-width:2.5;fill:none"/><text x="166" y="30" text-anchor="middle" style="fill:var(--text);font-size:16px">b</text><path d="M40.0 145.0 L46.3 151.1 L52.6 156.8 L58.9 162.0 L65.2 166.6 L71.5 170.6 L77.8 173.9 L84.1 176.6 L90.4 178.5 L96.7 179.6 L103.0 180.0 L109.3 179.6 L115.6 178.5 L121.9 176.6 L128.2 173.9 L134.5 170.6 L140.8 166.6 L147.1 162.0 L153.4 156.8 L159.7 151.1 L166.0 145.0 L172.3 138.5 L178.6 131.6 L184.9 124.6 L191.2 117.3 L197.5 110.0 L203.8 102.7 L210.1 95.4 L216.4 88.4 L222.7 81.5 L229.0 75.0 L235.3 68.9 L241.6 63.2 L247.9 58.0 L254.2 53.4 L260.5 49.4 L266.8 46.1 L273.1 43.4 L279.4 41.5 L285.7 40.4 L292.0 40.0 L298.3 40.4 L304.6 41.5 L310.9 43.4 L317.2 46.1 L323.5 49.4 L329.8 53.4 L336.1 58.0 L342.4 63.2 L348.7 68.9 L355.0 75.0 L361.3 81.5 L367.6 88.4 L373.9 95.4 L380.2 102.7 L386.5 110.0 L392.8 117.3 L399.1 124.6 L405.4 131.6 L411.7 138.5 L418.0 145.0 L424.3 151.1 L430.6 156.8 L436.9 162.0 L443.2 166.6 L449.5 170.6 L455.8 173.9 L462.1 176.6 L468.4 178.5 L474.7 179.6 L481.0 180.0 L487.3 179.6 L493.6 178.5 L499.9 176.6 L506.2 173.9 L512.5 170.6 L518.8 166.6 L525.1 162.0 L531.4 156.8 L537.7 151.1 L544.0 145.0 L550.3 138.5 L556.6 131.6 L562.9 124.6 L569.2 117.3 L575.5 110.0 L581.8 102.7 L588.1 95.4 L594.4 88.4 L600.7 81.5 L607.0 75.0" style="stroke:var(--muted);stroke-width:2.5;fill:none"/><text x="292" y="30" text-anchor="middle" style="fill:var(--muted);font-size:16px">c</text><text x="325" y="228" text-anchor="middle" style="fill:var(--text);font-size:14px">positive (abc) sequence: peaks come a, then b, then c, 120° apart</text></svg></figure>

**Balanced** means the sources are the same size and 120° apart, and all three loads have the same impedance. Then the three voltages add to zero, and so do the three currents.

## Phase sequence

The **sequence** is the order in which the three waves reach their peak.

| Sequence | Order | V_an | V_bn | V_cn |
| --- | --- | --- | --- | --- |
| Positive (abc) | a, b, c, a, b, c | V_p ∠0° | V_p ∠−120° | V_p ∠+120° |
| Negative (acb) | a, c, b, a, c, b | V_p ∠0° | V_p ∠+120° | V_p ∠−120° |

<figure class="diagram"><svg viewBox="0 0 640 235" role="img" aria-label="Phasor diagrams for positive and negative sequence"><path d="M170 105L250.0 105.0" style="stroke:var(--accent-2);stroke-width:3;fill:none"/><circle cx="250.0" cy="105.0" r="5" style="fill:var(--accent-2)"/><text x="284" y="110" text-anchor="middle" style="fill:var(--text);font-size:14px">Va 0°</text><path d="M170 105L130.0 174.3" style="stroke:var(--text);stroke-width:3;fill:none"/><circle cx="130.0" cy="174.3" r="5" style="fill:var(--text)"/><text x="120.0" y="196.6" text-anchor="middle" style="fill:var(--text);font-size:14px">Vb -120°</text><path d="M170 105L130.0 35.7" style="stroke:var(--muted);stroke-width:3;fill:none"/><circle cx="130.0" cy="35.7" r="5" style="fill:var(--muted)"/><text x="120.0" y="23.4" text-anchor="middle" style="fill:var(--text);font-size:14px">Vc 120°</text><text x="170" y="220" text-anchor="middle" style="fill:var(--text);font-size:14px">positive: a, b, c</text><path d="M470 105L550.0 105.0" style="stroke:var(--accent-2);stroke-width:3;fill:none"/><circle cx="550.0" cy="105.0" r="5" style="fill:var(--accent-2)"/><text x="584" y="110" text-anchor="middle" style="fill:var(--text);font-size:14px">Va 0°</text><path d="M470 105L430.0 35.7" style="stroke:var(--text);stroke-width:3;fill:none"/><circle cx="430.0" cy="35.7" r="5" style="fill:var(--text)"/><text x="420.0" y="23.4" text-anchor="middle" style="fill:var(--text);font-size:14px">Vb 120°</text><path d="M470 105L430.0 174.3" style="stroke:var(--muted);stroke-width:3;fill:none"/><circle cx="430.0" cy="174.3" r="5" style="fill:var(--muted)"/><text x="420.0" y="196.6" text-anchor="middle" style="fill:var(--text);font-size:14px">Vc -120°</text><text x="470" y="220" text-anchor="middle" style="fill:var(--text);font-size:14px">negative: a, c, b</text></svg></figure>

Swapping any two of the three wires reverses the order, which makes a three-phase motor spin the other way.

## Y and Δ

<figure class="diagram"><svg viewBox="0 0 640 220" role="img" aria-label="Wye and delta connections"><path d="M170 110L170.0 30.0" style="stroke:var(--text);stroke-width:2.5;fill:none"/><text x="170.0" y="20.0" text-anchor="middle" style="fill:var(--text);font-size:14px">a</text><text x="470.0" y="19.0" text-anchor="middle" style="fill:var(--text);font-size:14px">a</text><path d="M170 110L239.3 150.0" style="stroke:var(--text);stroke-width:2.5;fill:none"/><text x="252.3" y="162.5" text-anchor="middle" style="fill:var(--text);font-size:14px">b</text><text x="566.1" y="185.5" text-anchor="middle" style="fill:var(--text);font-size:14px">b</text><path d="M170 110L100.7 150.0" style="stroke:var(--text);stroke-width:2.5;fill:none"/><text x="87.7" y="162.5" text-anchor="middle" style="fill:var(--text);font-size:14px">c</text><text x="373.9" y="185.5" text-anchor="middle" style="fill:var(--text);font-size:14px">c</text><circle cx="170" cy="110" r="5" style="fill:var(--accent-2)"/><path d="M470.0 30.0 L552.3 172.5 L387.7 172.5Z" style="stroke:var(--text);stroke-width:2.5;fill:none"/><text x="182" y="108" style="fill:var(--text);font-size:14px">n</text><text x="170" y="212" text-anchor="middle" style="fill:var(--text);font-size:14px">Y (wye): shared neutral</text><text x="470" y="212" text-anchor="middle" style="fill:var(--text);font-size:14px">Δ (delta): a closed loop</text></svg></figure>

- **Phase** voltage or current: measured on one of the three sources or loads.
- **Line** voltage: between two lines. **Line** current: in one line.

| Connection | Voltage | Current |
| --- | --- | --- |
| Y | V_line = √3 V_phase, leading by 30° | I_line = I_phase |
| Δ | V_line = V_phase | I_line = √3 I_phase, lagging by 30° |

The angles are for positive sequence. They flip sign for negative sequence.

**Where √3 comes from:**

$$
V_{ab} = V_{an}-V_{bn} = V_p\angle0^\circ - V_p\angle{-120^\circ} = \sqrt{3}\,V_p\angle30^\circ
$$

## The main trick: solve one phase

1. Convert a Δ load to Y: $Z_Y = Z_\Delta/3$.
2. Convert a Δ source to Y: $V_{an} = \dfrac{V_{ab}}{\sqrt3}\angle{-30^\circ}$ (positive sequence).
3. Solve phase a alone, with its neutral.
4. Phases b and c are the same answer shifted by ∓120°.
5. Convert back to the Δ quantities asked for.

## The four balanced connections

In all the examples Z = 8 + j6 Ω = 10∠36.87° Ω per load phase, voltages and currents are rms, and line impedance is ignored.

### Y-Y

Source V_an = 120∠0° V. Each load sees its own phase voltage:

$$
I_{a} = \frac{V_{an}}{Z_Y} = 12\angle{-36.87^\circ}\text{ A}
$$

The neutral carries no current when balanced. Total power is 3456 W.

### Y-Δ

The same source, but each load is across a line voltage of 207.8∠30° V:

$$
I_{AB} = \frac{V_{ab}}{Z_\Delta} = 20.8\angle{-6.87^\circ}\text{ A} \qquad I_a = \sqrt3\, I_{AB}\angle{-30^\circ} = 36\angle{-36.87^\circ}\text{ A}
$$

Total power is 10 368 W, three times the Y load with the same impedances.

### Δ-Δ

Source V_ab = 208∠0° V, so each load phase gets that directly:

$$
I_{AB} = 20.8\angle{-36.87^\circ}\text{ A} \qquad I_a = 36\angle{-66.87^\circ}\text{ A}
$$

### Δ-Y

Source V_ab = 208∠0° V. Its Y equivalent is V_an = 120∠−30° V:

$$
I_a = \frac{120\angle{-30^\circ}}{10\angle36.87^\circ} = 12\angle{-66.87^\circ}\text{ A}
$$

## Power in a balanced system

Each phase has p(t) = v(t)i(t), which goes up and down at twice the grid frequency. With rms values V_p and I_p:

$$
p_a = V_pI_p\left[\cos\theta + \cos(2\omega t - \theta)\right]
$$

For phases b and c the second term is shifted by −240° and +240°. So the three changing terms are 120° apart and cancel. What is left stays constant:

$$
p_a+p_b+p_c = 3V_pI_p\cos\theta
$$

Since either V_L = √3 V_p (Y) or I_L = √3 I_p (Δ), both connections give the same line formula:

| Quantity | Formula | Unit |
| --- | --- | --- |
| Real power P | √3 V_L I_L cos θ | W |
| Reactive power Q | √3 V_L I_L sin θ | var |
| Apparent power | √3 V_L I_L | VA |
| Complex power S | P + jQ = 3 V_p I_p* | VA |

**Example (the Y-Y load above):** V_L = 207.8 V, I_L = 12 A, θ = 36.87°, so P = 3456 W, Q = 2592 var and apparent power 4320 VA. Power factor is cos θ = 0.8 lagging.

## Fun fact

In North America, when a building has both 208 V and 120 V, they often come from one Y system: 120 × √3 ≈ 208.

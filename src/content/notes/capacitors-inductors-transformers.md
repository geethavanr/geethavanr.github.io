---
title: "Capacitors, inductors and transformers"
topic: "Circuits"
order: 3
summary: "A capacitor resists sudden changes in voltage, and an inductor resists sudden changes in current."
date: 2026-12-25
draft: false
---

A capacitor resists sudden changes in voltage, and an inductor resists sudden changes in current.

## Capacitor

Two plates separated by an insulator hold opposite charges, with an electric field between them. For parallel plates, ignoring fringing:

$$
E = \frac{Q}{\varepsilon A}, \quad V = Ed \;\Rightarrow\; C = \frac{Q}{V} = \frac{\varepsilon A}{d}
$$

$$
i = C\frac{dv}{dt} \qquad W = \tfrac{1}{2}CV^2
$$

## The two laws that make circuits differential

$$
i_C = C\frac{dv_C}{dt} \qquad v_L = L\frac{di_L}{dt}
$$

The current through a capacitor depends on how fast its voltage changes. The voltage across an inductor depends on how fast its current changes. Integrating turns them around:

$$
v_C(t) = v_C(0) + \frac{1}{C}\int_0^t i\,d\tau \qquad i_L(t) = i_L(0) + \frac{1}{L}\int_0^t v\,d\tau
$$

## Deriving a differential equation

1. Pick the unknown: usually a capacitor voltage or an inductor current.
2. Write KVL around a loop or KCL at a node.
3. Replace each capacitor current and inductor voltage with the laws above.
4. Get everything in terms of the one unknown.

**RC charging, using KVL.** The source equals the resistor drop plus the capacitor voltage, and i = C dv/dt:

$$
V_s = iR + v \;\Rightarrow\; RC\frac{dv}{dt} + v = V_s \;\Rightarrow\; v = V_s + (v(0)-V_s)e^{-t/RC}
$$

**RL, using KVL:**

$$
V_s = iR + L\frac{di}{dt} \;\Rightarrow\; i = \frac{V_s}{R} + \left(i(0)-\frac{V_s}{R}\right)e^{-tR/L}
$$

**Parallel RLC with a current source, using KCL.** The unknown is the inductor current i, and v = L di/dt is shared by all three parts:

$$
I_s = \frac{v}{R} + i + C\frac{dv}{dt} \;\Rightarrow\; LC\frac{d^2i}{dt^2} + \frac{L}{R}\frac{di}{dt} + i = I_s
$$

## Using a capacitor to steady a voltage

Placed across a supply, it gives up charge when the voltage dips and takes it back when it recovers. It slows changes but cannot hold the voltage forever.

Example: a 100 μF capacitor alone supplying 100 mA for 1 ms drops by IΔt/C = 1 V.

## Inductor

Current through a coil creates a magnetic field. Changing the current changes the flux, which induces an opposing voltage.

$$
L = \frac{N\Phi}{I} \qquad v = L\frac{di}{dt} \qquad W = \tfrac{1}{2}LI^2
$$

For a long solenoid, L = μN²A/ℓ.

## Using an inductor to steady a current

Placed in series with a load, it smooths current ripple. With 5 V across 10 mH for 1 ms, the current changes by only 0.5 A.

⚠️ Interrupting an inductor’s current suddenly makes a large voltage spike. A flyback diode gives the current a safe path in DC circuits.

## Mutual inductance

A changing current in one coil induces a voltage in a nearby coil. M measures how strongly: it is the flux linked in coil 2 per amp in coil 1.

$$
M = \frac{N_2\Phi_{21}}{i_1} = \frac{N_1\Phi_{12}}{i_2}
$$

Each coil then has its own voltage plus the one induced by the other:

$$
v_1 = L_1\frac{di_1}{dt} \pm M\frac{di_2}{dt} \qquad v_2 = L_2\frac{di_2}{dt} \pm M\frac{di_1}{dt}
$$

**Dot convention** (with both currents as the passive sign): if both currents enter, or both leave, the dotted ends, use +. Otherwise use −.

## Coupling coefficient

$$
k = \frac{M}{\sqrt{L_1L_2}} \qquad 0 \le k \le 1
$$

√(L₁L₂) is the geometric mean of the two inductances, and it is the largest M possible.

**Where it comes from:** only a fraction k₁ of coil 1's flux reaches coil 2, and a fraction k₂ goes the other way. So M = k₁N₂Φ₁/i₁ and also M = k₂N₁Φ₂/i₂, where Φ₁ and Φ₂ are each coil's own flux. Multiply the two, and use L₁ = N₁Φ₁/i₁ and L₂ = N₂Φ₂/i₂:

$$
M^2 = k_1k_2L_1L_2 \;\Rightarrow\; M = k\sqrt{L_1L_2}, \quad k = \sqrt{k_1k_2}
$$

- k = 0: no coupling.
- Small k: loosely coupled, such as some wireless chargers.
- k near 1: tightly coupled, such as an iron-core transformer.

**Example:** L₁ = 4 mH, L₂ = 9 mH, M = 3 mH gives k = 3/6 = 0.5. In series the total is L₁ + L₂ ± 2M: 19 mH aiding, 7 mH opposing.

The energy stored is ½L₁i₁² + ½L₂i₂² ± Mi₁i₂. In phasor form, d/dt becomes jω, so V₁ = jωL₁I₁ ± jωMI₂.

## Two inductors: the transformer

Two coils share a changing flux, usually through an iron or ferrite core. For an ideal transformer:

<figure class="diagram"><svg viewBox="0 0 760 330" role="img" aria-label="A shared core links two coils" font-size="13"><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">A shared core links two coils</text><path d="M250 60H510V280H250ZM300 100V240H460V100Z" fill-rule="evenodd" fill-opacity="0.12" stroke-width="1.5" style="fill:var(--accent-2);stroke:var(--text)"></path><g stroke-width="3" style="stroke:var(--text)"><line x1="240" y1="110" x2="310" y2="116"></line><line x1="240" y1="123" x2="310" y2="129"></line><line x1="240" y1="136" x2="310" y2="142"></line><line x1="240" y1="149" x2="310" y2="155"></line><line x1="240" y1="162" x2="310" y2="168"></line><line x1="240" y1="175" x2="310" y2="181"></line><line x1="240" y1="188" x2="310" y2="194"></line><line x1="240" y1="201" x2="310" y2="207"></line><line x1="240" y1="214" x2="310" y2="220"></line><line x1="240" y1="227" x2="310" y2="233"></line><line x1="450" y1="145" x2="520" y2="151"></line><line x1="450" y1="167" x2="520" y2="173"></line><line x1="450" y1="189" x2="520" y2="195"></line></g><text x="222" y="166" text-anchor="end" font-weight="600" style="fill:var(--text)">Primary</text><text x="222" y="186" text-anchor="end" style="fill:var(--text)">more turns, 120 V</text><text x="540" y="166" font-weight="600" style="fill:var(--text)">Secondary</text><text x="540" y="186" style="fill:var(--text)">fewer turns, 12 V</text><text x="380" y="310" text-anchor="middle" style="fill:var(--text)">changing flux travels around the core</text></svg></figure>

$$
\frac{V_s}{V_p} = \frac{N_s}{N_p} \qquad \frac{I_s}{I_p} = \frac{N_p}{N_s}
$$

With a 10:1 turns ratio, 120 V becomes 12 V. Power is not created: stepping voltage down steps the available current up.

A transformer needs changing current, so steady DC does not pass through it.

## One inductor can also change voltage

Switching DC converters do it with a single inductor. Ideally, with duty cycle D and continuous inductor current, a buck gives D·V\_in and a boost gives V\_in/(1 - D).

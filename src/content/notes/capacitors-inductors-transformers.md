---
title: "Capacitors, inductors and transformers"
topic: "Circuits"
summary: "A capacitor resists sudden changes in voltage, and an inductor resists sudden changes in current."
date: 2026-12-25
draft: false
order: 4
---

**Read first:** [electric and magnetic fields](/notes/electric-and-magnetic-fields/), [differential equations](/notes/differential-equations/).

A capacitor resists sudden changes in voltage, and an inductor resists sudden changes in current.

## Capacitor

Two plates separated by an insulator hold opposite charges, with an electric field between them. For parallel plates, ignoring fringing:

$$
E = \frac{Q}{\varepsilon A}, \quad V = Ed \;\Rightarrow\; C = \frac{Q}{V} = \frac{\varepsilon A}{d}
$$

$$
i = C\frac{dv}{dt} \qquad W = \tfrac{1}{2}CV^2
$$

## Inductor

Current through a coil creates a magnetic field. Changing the current changes the flux, which induces an opposing voltage.

$$
L = \frac{N\Phi}{I} \qquad v = L\frac{di}{dt} \qquad W = \tfrac{1}{2}LI^2
$$

For a long solenoid, L = μN²A/ℓ.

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
2. Write KVL (Kirchhoff’s voltage law) around a loop or KCL (Kirchhoff’s current law) at a node.
3. Replace each capacitor current and inductor voltage with the laws above.
4. Get everything in terms of the one unknown.

**RC (resistor and capacitor) charging, using KVL.** The source equals the resistor drop plus the capacitor voltage, and i = C dv/dt:

$$
V_s = iR + v \;\Rightarrow\; RC\frac{dv}{dt} + v = V_s \;\Rightarrow\; v = V_s + (v(0)-V_s)e^{-t/RC}
$$

**RL (resistor and inductor), using KVL:**

$$
V_s = iR + L\frac{di}{dt} \;\Rightarrow\; i = \frac{V_s}{R} + \left(i(0)-\frac{V_s}{R}\right)e^{-tR/L}
$$

**Parallel RLC (resistor, inductor and capacitor) with a current source, using KCL.** The unknown is the inductor current i, and v = L di/dt is shared by all three parts:

$$
I_s = \frac{v}{R} + i + C\frac{dv}{dt} \;\Rightarrow\; LC\frac{d^2i}{dt^2} + \frac{L}{R}\frac{di}{dt} + i = I_s
$$

## Using a capacitor to steady a voltage

Placed across a supply, it gives up charge when the voltage dips and takes it back when it recovers. It slows changes but cannot hold the voltage forever.

Example: a 100 μF capacitor alone supplying 100 mA for 1 ms drops by IΔt/C = 1 V.

## Using an inductor to steady a current

Placed in series with a load, it smooths current ripple. With 5 V across 10 mH for 1 ms, the current changes by only 0.5 A.

⚠️ Interrupting an inductor’s current suddenly makes a large voltage spike. A flyback diode gives the current a safe path in DC (direct current) circuits.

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

The energy stored is ½L₁i₁² + ½L₂i₂² ± Mi₁i₂. In [phasor](/notes/ac-circuits-and-phasors/) form, d/dt becomes jω, so V₁ = jωL₁I₁ ± jωMI₂.

## Polarity of the induced voltage

Lenz’s law: the induced voltage opposes the change in flux that causes it. Its sign depends on which way each coil is wound, and the dots record that without drawing the windings.

**Dot rule:** a current **entering** the dotted end of one coil, and increasing, makes the dotted end of the other coil **positive**. A current entering the undotted end makes the other coil's undotted end positive.

<figure class="diagram"><svg viewBox="0 0 640 210" role="img" aria-label="Two coupled coils with dots at the top and both currents entering the dotted ends"><path d="M110 60H260M110 156H260M380 60H530M380 156H530" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M260 60 a12 12 0 0 1 0 24 a12 12 0 0 1 0 24 a12 12 0 0 1 0 24 a12 12 0 0 1 0 24" style="stroke:var(--text);stroke-width:2.5;fill:none"/><path d="M380 60 a12 12 0 0 0 0 24 a12 12 0 0 0 0 24 a12 12 0 0 0 0 24 a12 12 0 0 0 0 24" style="stroke:var(--text);stroke-width:2.5;fill:none"/><circle cx="244" cy="74" r="5" style="fill:var(--accent-2)"/><circle cx="396" cy="74" r="5" style="fill:var(--accent-2)"/><path d="M180 60l-12 -6v12ZM460 60l12 -6v12Z" style="fill:var(--accent-2)"/><text x="175" y="42" text-anchor="middle" style="fill:var(--text);font-size:14px">i₁</text><text x="465" y="42" text-anchor="middle" style="fill:var(--text);font-size:14px">i₂</text><text x="225" y="115" text-anchor="end" style="fill:var(--text);font-size:14px">L₁</text><text x="415" y="115" style="fill:var(--text);font-size:14px">L₂</text><text x="320" y="115" text-anchor="middle" style="fill:var(--text);font-size:14px">M</text><text x="320" y="190" text-anchor="middle" style="fill:var(--text);font-size:14px">both currents enter the dotted ends, so M adds</text></svg></figure>

## Power and energy in an inductor

$$
p(t) = v(t)\,i(t) = L\frac{di}{dt}\,i(t)
$$

Integrate the power, starting from zero current:

$$
E(t) = \int_0^t L\,i\frac{di}{d\tau}\,d\tau = L\int_0^{i(t)} i'\,di' = \tfrac{1}{2}L\,i(t)^2
$$

## Deriving the energy in coupled coils

Take both currents entering the dots, and raise them one at a time.

**Step 1.** Keep i₂ = 0 and raise i₁ from 0 to I₁. Only L₁ stores energy: ½L₁I₁².

**Step 2.** Hold i₁ = I₁ and raise i₂ from 0 to I₂. Coil 2 takes ½L₂I₂². The changing i₂ also induces M di₂/dt in coil 1, so the source holding I₁ must supply extra energy:

$$
\int M\frac{di_2}{dt}\,I_1\,dt = MI_1\int_0^{I_2} di_2 = MI_1I_2
$$

**Total**, at any instant:

$$
E(t) = \tfrac{1}{2}L_1i_1(t)^2 + \tfrac{1}{2}L_2i_2(t)^2 + M\,i_1(t)\,i_2(t)
$$

If one current enters a dot and the other leaves, the last term is −M i₁i₂. Raising the currents in the other order gives the same energy, which shows M is the same in both directions. Energy can never be negative here, which forces M ≤ √(L₁L₂).

## Linear transformer

This part and the ideal transformer use phasors and impedance, so read [AC and phasors](/notes/ac-circuits-and-phasors/) first and come back.

Two coupled coils on a core that does not saturate. With a source on coil 1 and a load Z_L on coil 2, the input impedance is:

$$
Z_{in} = R_1 + j\omega L_1 + \frac{\omega^2M^2}{R_2 + j\omega L_2 + Z_L}
$$

The last term is the load reflected back to the source side, and it does not depend on the dot positions. If the coils share a common bottom terminal with dots at the top, they can be replaced by a T of three inductors: L₁ − M, L₂ − M, and M down the middle.

## Two inductors: the transformer

Two coils share a changing flux, usually through an iron or ferrite core. For an ideal transformer:

<figure class="diagram"><svg viewBox="0 0 760 330" role="img" aria-label="A shared core links two coils" font-size="13"><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">A shared core links two coils</text><path d="M250 60H510V280H250ZM300 100V240H460V100Z" fill-rule="evenodd" fill-opacity="0.12" stroke-width="1.5" style="fill:var(--accent-2);stroke:var(--text)"></path><g stroke-width="3" style="stroke:var(--text)"><line x1="240" y1="110" x2="310" y2="116"></line><line x1="240" y1="123" x2="310" y2="129"></line><line x1="240" y1="136" x2="310" y2="142"></line><line x1="240" y1="149" x2="310" y2="155"></line><line x1="240" y1="162" x2="310" y2="168"></line><line x1="240" y1="175" x2="310" y2="181"></line><line x1="240" y1="188" x2="310" y2="194"></line><line x1="240" y1="201" x2="310" y2="207"></line><line x1="240" y1="214" x2="310" y2="220"></line><line x1="240" y1="227" x2="310" y2="233"></line><line x1="450" y1="145" x2="520" y2="151"></line><line x1="450" y1="167" x2="520" y2="173"></line><line x1="450" y1="189" x2="520" y2="195"></line></g><text x="222" y="166" text-anchor="end" font-weight="600" style="fill:var(--text)">Primary</text><text x="222" y="186" text-anchor="end" style="fill:var(--text)">more turns, 120 V</text><text x="540" y="166" font-weight="600" style="fill:var(--text)">Secondary</text><text x="540" y="186" style="fill:var(--text)">fewer turns, 12 V</text><text x="380" y="310" text-anchor="middle" style="fill:var(--text)">changing flux travels around the core</text></svg></figure>

$$
\frac{V_s}{V_p} = \frac{N_s}{N_p} \qquad \frac{I_s}{I_p} = \frac{N_p}{N_s}
$$

With a 10:1 turns ratio, 120 V becomes 12 V. Power is not created: stepping voltage down steps the available current up.

A transformer needs changing current, so steady DC does not pass through it.

## The ideal transformer in detail

An ideal transformer has k = 1, no losses, and infinite self-inductances with a fixed ratio L₂/L₁ = n², where n = N₂/N₁. With dots at the top, i₁ entering its dot and i₂ leaving its dot:

$$
\frac{V_2}{V_1} = n \qquad \frac{I_2}{I_1} = \frac{1}{n}
$$

Flipping one dot or one reference direction adds a minus sign. Attaching impedances does not change these ratios. It only sets how much current flows.

**Reflected impedance.** A load Z_L on the secondary looks like this from the primary:

$$
Z_{in} = \frac{V_1}{I_1} = \frac{V_2/n}{nI_2} = \frac{Z_L}{n^2}
$$

**It follows from the coupled coils:** with M² = L₁L₂,

$$
Z_{in} = j\omega L_1 + \frac{\omega^2L_1L_2}{j\omega L_2+Z_L} = \frac{j\omega L_1Z_L}{j\omega L_2+Z_L} \;\to\; \frac{L_1}{L_2}Z_L = \frac{Z_L}{n^2}
$$

**Solving a circuit:** move the secondary load to the primary as Z_L/n², solve, then scale back.

**Example:** n = 1/10, V₁ = 120 V, Z_L = 8 Ω. Then V₂ = 12 V, I₂ = 1.5 A, I₁ = 0.15 A and Z_in = 800 Ω. Both sides carry 18 W.

## One inductor can also change voltage

Switching DC converters do it with a single inductor. Ideally, with duty cycle D and continuous inductor current, a buck gives D·V\_in and a boost gives V\_in/(1 - D).

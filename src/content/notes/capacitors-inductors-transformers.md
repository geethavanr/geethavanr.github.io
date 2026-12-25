---
title: "Capacitors, inductors and transformers"
topic: "Circuits"
summary: "A capacitor fights sudden changes in voltage. An inductor fights sudden changes in current."
date: 2026-12-25
draft: false
order: 8
---

**Read first:** [electric and magnetic fields](/notes/electric-and-magnetic-fields/), [differential equations](/notes/differential-equations/).

A capacitor fights sudden changes in voltage. An inductor fights sudden changes in current.

## Capacitor

Two metal plates with an insulator between them hold opposite charges. There is an electric field between the plates. For flat plates, ignoring the slight bulge of the field at the edges:

$$
E = \frac{Q}{\varepsilon A}, \quad V = Ed \;\Rightarrow\; C = \frac{Q}{V} = \frac{\varepsilon A}{d}
$$

$$
i = C\frac{dv}{dt} \qquad W = \tfrac{1}{2}CV^2
$$

## Inductor

Current in a coil makes a magnetic field. When the current changes, the flux changes, and that creates a voltage that pushes against the change.

$$
L = \frac{N\Phi}{I} \qquad v = L\frac{di}{dt} \qquad W = \tfrac{1}{2}LI^2
$$

For a long solenoid, L = μN²A/ℓ.

## The two laws that make circuits differential

$$
i_C = C\frac{dv_C}{dt} \qquad v_L = L\frac{di_L}{dt}
$$

The current in a capacitor depends on how fast its voltage is changing. The voltage on an inductor depends on how fast its current is changing. Integrating turns these formulas around:

$$
v_C(t) = v_C(0) + \frac{1}{C}\int_0^t i\,d\tau \qquad i_L(t) = i_L(0) + \frac{1}{L}\int_0^t v\,d\tau
$$

## Deriving a differential equation

1. Choose the unknown: usually a capacitor voltage or an inductor current.
2. Write KVL (Kirchhoff’s voltage law) around a loop or KCL (Kirchhoff’s current law) at a node.
3. Use the formulas above to rewrite each capacitor current and inductor voltage.
4. Write everything using only that one unknown.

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

Put it across a power supply. It gives out charge when the voltage drops and takes charge back when it recovers. This slows changes down, but it cannot hold the voltage forever.

Example: a 100 μF capacitor on its own, giving 100 mA for 1 ms, drops by IΔt/C = 1 V.

## Using an inductor to steady a current

Put it in series with a load, and it smooths out the bumps (**ripple**) in the current. With 5 V across 10 mH for 1 ms, the current changes by only 0.5 A.

⚠️ Cutting off the current in an inductor suddenly makes a big voltage spike. In DC (direct current) circuits, a **flyback diode** gives the current a safe path.

## Mutual inductance

A changing current in one coil creates a voltage in a coil nearby. This is **mutual inductance**, M. It measures how much flux links coil 2 for each amp in coil 1.

$$
M = \frac{N_2\Phi_{21}}{i_1} = \frac{N_1\Phi_{12}}{i_2}
$$

Each coil has its own voltage, plus the voltage caused by the other coil:

$$
v_1 = L_1\frac{di_1}{dt} \pm M\frac{di_2}{dt} \qquad v_2 = L_2\frac{di_2}{dt} \pm M\frac{di_1}{dt}
$$

**Dot convention** (with each current arrow going into the + end of its coil): if both currents go into the dotted ends, or both come out of them, use +. If not, use −.

## Coupling coefficient

$$
k = \frac{M}{\sqrt{L_1L_2}} \qquad 0 \le k \le 1
$$

√(L₁L₂) is a kind of average of the two inductances (the geometric mean). M can never be bigger than this.

**Where it comes from:** only part of coil 1's flux reaches coil 2. Call that fraction k₁. Going the other way, call it k₂. So M = k₁N₂Φ₁/i₁ and also M = k₂N₁Φ₂/i₂, where Φ₁ and Φ₂ are each coil's own flux. Multiply the two, and use L₁ = N₁Φ₁/i₁ and L₂ = N₂Φ₂/i₂:

$$
M^2 = k_1k_2L_1L_2 \;\Rightarrow\; M = k\sqrt{L_1L_2}, \quad k = \sqrt{k_1k_2}
$$

- k = 0: no coupling.
- Small k: the coils share little flux, such as in some wireless chargers.
- k near 1: the coils share almost all the flux, such as in an iron-core transformer.

**Example:** L₁ = 4 mH, L₂ = 9 mH, M = 3 mH gives k = 3/6 = 0.5. In series the total is L₁ + L₂ ± 2M: 19 mH if the coils help each other, and 7 mH if they fight each other.

The energy stored is ½L₁i₁² + ½L₂i₂² ± Mi₁i₂. In [phasor](/notes/ac-circuits-and-phasors/) form, d/dt becomes jω, so V₁ = jωL₁I₁ ± jωMI₂.

## Polarity of the induced voltage

**Lenz’s law:** the new voltage pushes against the change that caused it. Its direction depends on which way each coil is wound. The dots tell you this without drawing the windings.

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

Let both currents go into the dots, and turn them up one at a time.

**Step 1.** Keep i₂ = 0 and raise i₁ from 0 to I₁. Only L₁ stores energy: ½L₁I₁².

**Step 2.** Keep i₁ = I₁ and raise i₂ from 0 to I₂. Coil 2 takes ½L₂I₂². The changing i₂ also creates a voltage M di₂/dt in coil 1, so the source holding I₁ steady must give extra energy:

$$
\int M\frac{di_2}{dt}\,I_1\,dt = MI_1\int_0^{I_2} di_2 = MI_1I_2
$$

**Total**, at any instant:

$$
E(t) = \tfrac{1}{2}L_1i_1(t)^2 + \tfrac{1}{2}L_2i_2(t)^2 + M\,i_1(t)\,i_2(t)
$$

If one current goes into a dot and the other comes out, the last term is −M i₁i₂. Turning the currents up in the other order gives the same energy, so M is the same both ways. The stored energy can never be negative, so M ≤ √(L₁L₂).

## Linear transformer

This part and the ideal transformer use phasors and impedance. Read [AC and phasors](/notes/ac-circuits-and-phasors/) first, then come back.

Take two linked coils on a core that is not full of flux (not **saturated**). Put a source on coil 1 and a load Z_L on coil 2. The impedance the source sees is:

$$
Z_{in} = R_1 + j\omega L_1 + \frac{\omega^2M^2}{R_2 + j\omega L_2 + Z_L}
$$

The last term is the load as seen from the source side (the **reflected** load). It does not depend on where the dots are. If the two coils share a bottom wire and have their dots at the top, you can swap them for a T shape of three inductors: L₁ − M, L₂ − M, and M down the middle.

## Two inductors: the transformer

Two coils share a changing flux, usually through a core made of iron or ferrite (a magnetic ceramic). For an ideal (perfect) transformer:

<figure class="diagram"><svg viewBox="0 0 760 330" role="img" aria-label="A shared core links two coils" font-size="13"><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">A shared core links two coils</text><path d="M250 60H510V280H250ZM300 100V240H460V100Z" fill-rule="evenodd" fill-opacity="0.12" stroke-width="1.5" style="fill:var(--accent-2);stroke:var(--text)"></path><g stroke-width="3" style="stroke:var(--text)"><line x1="240" y1="110" x2="310" y2="116"></line><line x1="240" y1="123" x2="310" y2="129"></line><line x1="240" y1="136" x2="310" y2="142"></line><line x1="240" y1="149" x2="310" y2="155"></line><line x1="240" y1="162" x2="310" y2="168"></line><line x1="240" y1="175" x2="310" y2="181"></line><line x1="240" y1="188" x2="310" y2="194"></line><line x1="240" y1="201" x2="310" y2="207"></line><line x1="240" y1="214" x2="310" y2="220"></line><line x1="240" y1="227" x2="310" y2="233"></line><line x1="450" y1="145" x2="520" y2="151"></line><line x1="450" y1="167" x2="520" y2="173"></line><line x1="450" y1="189" x2="520" y2="195"></line></g><text x="222" y="166" text-anchor="end" font-weight="600" style="fill:var(--text)">Primary</text><text x="222" y="186" text-anchor="end" style="fill:var(--text)">more turns, 120 V</text><text x="540" y="166" font-weight="600" style="fill:var(--text)">Secondary</text><text x="540" y="186" style="fill:var(--text)">fewer turns, 12 V</text><text x="380" y="310" text-anchor="middle" style="fill:var(--text)">changing flux travels around the core</text></svg></figure>

$$
\frac{V_s}{V_p} = \frac{N_s}{N_p} \qquad \frac{I_s}{I_p} = \frac{N_p}{N_s}
$$

With a 10:1 turns ratio, 120 V becomes 12 V. No power is created. When the voltage goes down, the current you can draw goes up.

A transformer only works with a changing current, so steady DC does not get through.

## The ideal transformer in detail

An ideal transformer has k = 1 and no losses. Its two inductances are endlessly large but keep a fixed ratio L₂/L₁ = n², where n = N₂/N₁. With dots at the top, i₁ going into its dot and i₂ coming out of its dot:

$$
\frac{V_2}{V_1} = n \qquad \frac{I_2}{I_1} = \frac{1}{n}
$$

Flipping one dot or one arrow adds a minus sign. Adding parts to the circuit does not change these ratios. It only changes how much current flows.

**Reflected impedance.** From the input side (the **primary**), a load Z_L on the output side (the **secondary**) looks like this:

$$
Z_{in} = \frac{V_1}{I_1} = \frac{V_2/n}{nI_2} = \frac{Z_L}{n^2}
$$

**This follows from the linked coils:** with M² = L₁L₂,

$$
Z_{in} = j\omega L_1 + \frac{\omega^2L_1L_2}{j\omega L_2+Z_L} = \frac{j\omega L_1Z_L}{j\omega L_2+Z_L} \;\to\; \frac{L_1}{L_2}Z_L = \frac{Z_L}{n^2}
$$

**Solving a circuit:** move the output load to the input side as Z_L/n², solve, then convert back.

**Example:** n = 1/10, V₁ = 120 V, Z_L = 8 Ω. Then V₂ = 12 V, I₂ = 1.5 A, I₁ = 0.15 A and Z_in = 800 Ω. Both sides carry 18 W.

## One inductor can also change voltage

DC converters that switch on and off very fast can do it with one inductor. In the ideal case, the current never drops to zero. With **duty cycle** D (the fraction of time the switch is on), a **buck** converter gives D·V\_in and a **boost** converter gives V\_in/(1 - D).

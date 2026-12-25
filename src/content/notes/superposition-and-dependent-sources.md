---
title: "Superposition, source transformation and dependent sources"
topic: "Circuits"
course: "ELE202"
order: 6
summary: "Three ways to make a circuit simpler, and how to solve circuits with controlled sources, with examples."
date: 2026-12-25
draft: false
---

**Read first:** [DC circuits](/notes/dc-circuits/).

## Superposition

If a circuit is **linear** and has several separate sources, solve it with one source at a time, then add the answers.

- Turn off a voltage source by replacing it with a **short**.
- Turn off a current source by replacing it with an **open**.
- Leave dependent sources **on**.

Take the example from the DC page: 12 V through 6 Ω into point A, 3 Ω from A to ground, and 1 A going into A.

| Source acting | V at A |
| --- | --- |
| 12 V alone | 12 × 3/9 = 4 V |
| 1 A alone | 1 × (6 ∥ 3) = 2 V |
| Both | **6 V** |

Add voltages or currents, never powers.

## Source transformation

A voltage source V in series with a resistor R acts, from the outside, just like a current source V/R beside R. Swapping one for the other is a **source transformation**.

In the same circuit, 12 V with 6 Ω becomes 2 A beside 6 Ω. The two current sources give 3 A into 6 ∥ 3 = 2 Ω, so V = 6 V again.

## Dependent sources

A **dependent source** has a value that depends on a voltage or current somewhere else. It is drawn as a diamond. We use these to model transistors and op-amps (operational amplifiers).

| Name | Output | Set by |
| --- | --- | --- |
| Voltage-controlled voltage source | voltage | a voltage |
| Voltage-controlled current source | current | a voltage |
| Current-controlled voltage source | voltage | a current |
| Current-controlled current source | current | a current |

**Method:** write KCL or KVL as usual, then add one more equation for the value the source depends on.

### Example 1: current-controlled current source

<figure class="diagram"><svg viewBox="0 0 640 200" role="img" aria-label="Circuit with a current controlled current source: 10 volts, 2 kilohms, 1 kilohm and a source of twice i x"><path d="M100 60H180M260 60H480V90M480 140V180H100V135M100 105V60M340 60V90M340 140V180" style="stroke:var(--text);stroke-width:2;fill:none"/><circle cx="100" cy="120" r="15" style="fill:var(--surface);stroke:var(--text);stroke-width:2"/><text x="100" y="114" text-anchor="middle" style="fill:var(--text);font-size:12px">+</text><text x="100" y="132" text-anchor="middle" style="fill:var(--text);font-size:12px">−</text><text x="76" y="125" text-anchor="end" style="fill:var(--text);font-size:14px">10 V</text><rect x="180" y="46" width="80" height="28" style="fill:var(--surface);stroke:var(--text);stroke-width:2"/><text x="220" y="65" text-anchor="middle" style="fill:var(--text);font-size:13px">2 kΩ</text><path d="M278 48H318M310 42L318 48L310 54" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><text x="298" y="36" text-anchor="middle" style="fill:var(--text);font-size:14px">iₓ</text><rect x="322" y="90" width="36" height="50" style="fill:var(--surface);stroke:var(--text);stroke-width:2"/><text x="366" y="120" text-anchor="start" style="fill:13;font-size:14px">1 kΩ</text><path d="M480 89L506 115L480 141L454 115Z" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="480" y="120" text-anchor="middle" style="fill:var(--text);font-size:13px">↑</text><text x="512" y="120" text-anchor="start" style="fill:var(--text);font-size:14px">2iₓ</text><text x="340" y="40" text-anchor="middle" style="fill:var(--text);font-size:14px">A</text><path d="M326 180H354M331 186H349M336 192H344" style="stroke:var(--text);stroke-width:2;fill:none"/></svg></figure>

$$
i_x + 2i_x = \frac{v_A}{1\text{k}} \qquad i_x = \frac{10-v_A}{2\text{k}} \;\Rightarrow\; v_A = 6\text{ V},\; i_x = 2\text{ mA}
$$

### Example 2: its Thévenin equivalent

Between point A and ground, the voltage with nothing connected is 6 V. Now connect A straight to ground: iₓ = 5 mA, so the current through that wire is 3iₓ = 15 mA.

$$
R_{th} = \frac{V_{oc}}{I_{sc}} = \frac{6}{0.015} = 400\ \Omega
$$

So the circuit acts like 6 V in series with 400 Ω. The Norton form is 15 mA beside 400 Ω. With dependent sources, you cannot find R\_th just by combining resistors.

### Example 3: voltage-controlled voltage source

12 V drives 4 Ω and 2 Ω in series with a source of 2v₂ that pushes the other way. v₂ is the voltage across the 2 Ω.

$$
12 = 4i + 2i + 2(2i) \;\Rightarrow\; i = 1.2\text{ A},\; v_2 = 2.4\text{ V}
$$

Next: [electric and magnetic fields](/notes/electric-and-magnetic-fields/).

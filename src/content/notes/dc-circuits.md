---
title: "Electronic circuits: DC"
topic: "Circuits"
summary: "DC analysis finds the voltages and currents when the sources do not change over time."
date: 2026-12-25
draft: false
order: 5
---

**Read first:** [intro circuits](/notes/intro-circuits/).

DC (direct current) analysis finds the voltages and currents when the sources do not change over time.

## Node analysis

1. Pick a ground node.
2. Name the unknown node voltages.
3. Write KCL (Kirchhoff’s current law) at each one.
4. Solve the equations.

Example: 12 V feeds node A through 6 Ω, 3 Ω goes from A to ground, and a 1 A source pushes into A.

$$
\frac{V_A - 12}{6} + \frac{V_A}{3} = 1 \;\Rightarrow\; V_A = 6\ \text{V}
$$

**Mesh analysis** is the partner method: give each loop its own current, then write KVL (Kirchhoff’s voltage law) around each loop.

## Thévenin and Norton equivalents

Take any circuit made of sources and resistors, and look at it from two points. It behaves like one voltage source V\_th in series with one resistor R\_th (**Thévenin**). **Norton** is the same thing as a current source V\_th/R\_th beside R\_th, when R\_th is not zero.

Example: 12 V with 6 Ω on top and 3 Ω to ground gives V\_th = 4 V. To find R\_th, turn the source off: 6 ∥ 3 = 2 Ω (∥ means "in parallel with").

<figure class="diagram"><svg viewBox="0 0 760 320" role="img" aria-label="A divider and its Thevenin equivalent" font-size="13"><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">Both circuits look the same from terminals a and b</text><path d="M100 90H320M230 90V250M100 90V250H320M450 90H660M450 90V250H660" stroke-width="2" fill="none" style="stroke:var(--muted)"></path><g stroke-width="1.5" style="fill:var(--surface);stroke:var(--text)"><circle cx="100" cy="170" r="24"></circle><rect x="136" y="76" width="60" height="28"></rect><rect x="216" y="140" width="28" height="60"></rect><circle cx="450" cy="170" r="24"></circle><rect x="520" y="76" width="60" height="28"></rect><circle cx="320" cy="90" r="5"></circle><circle cx="320" cy="250" r="5"></circle><circle cx="660" cy="90" r="5"></circle><circle cx="660" cy="250" r="5"></circle></g><text x="100" y="175" text-anchor="middle" style="fill:var(--text)">12 V</text><text x="166" y="66" text-anchor="middle" style="fill:var(--text)">6 Ω</text><text x="252" y="175" style="fill:var(--text)">3 Ω</text><text x="450" y="175" text-anchor="middle" style="fill:var(--text)">4 V</text><text x="550" y="66" text-anchor="middle" style="fill:var(--text)">2 Ω</text><text x="334" y="94" style="fill:var(--text)">a</text><text x="334" y="254" style="fill:var(--text)">b</text><text x="674" y="94" style="fill:var(--text)">a</text><text x="674" y="254" style="fill:var(--text)">b</text><text x="210" y="296" text-anchor="middle" style="fill:var(--text)">original</text><text x="555" y="296" text-anchor="middle" style="fill:var(--text)">Thévenin equivalent</text></svg></figure>

A load gets the most power when its resistance equals R\_th. Here a 2 Ω load gets 2 W.

## Capacitors and inductors at DC steady state

With DC, a capacitor acts like a break in the wire, and a perfect inductor acts like a plain wire. [Capacitors and inductors](/notes/capacitors-inductors-transformers/) explains why.

## Diodes and MOSFETs

A simple model says a silicon diode loses about 0.7 V when it lets current through. Take an LED (light-emitting diode) that uses 2 V, on a 5 V supply with a 330 Ω resistor. The current is about 9.1 mA.

An NMOS (n-channel MOSFET) transistor with a long channel, when it is in **saturation** (the current has levelled off), follows this. It ignores a small effect called channel-length modulation:

$$
I_D = \tfrac{1}{2}\mu_n C_{ox}\frac{W}{L}(V_{GS}-V_t)^2
$$

Here $V_{GS}$ is the gate-to-source voltage, $V_t$ the threshold voltage, $\mu_n$ the electron mobility, $C_{ox}$ the oxide capacitance per area and W/L the width over length of the channel.

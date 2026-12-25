---
title: "Digital logic from the transistor up"
topic: "Digital logic"
order: 1
summary: "From NMOS and PMOS to the CMOS inverter, logic gates, latches and flip-flops, and why each one works."
date: 2026-12-25
draft: false
---

**Read first:** [intro circuits](/notes/intro-circuits/).

## MOSFETs: NMOS and PMOS

A MOSFET (metal oxide semiconductor field effect transistor) is a voltage-controlled switch. The gate voltage decides whether a conducting channel forms between the source and drain. The gate sits on a thin insulating oxide, so ideally no DC (direct current) current flows into it. The fourth terminal is the body (substrate or well).

|  | NMOS (n-channel MOSFET) | PMOS (p-channel MOSFET) |
| --- | --- | --- |
| Source and drain | n-type | p-type |
| Body | p-type | n-type (often an n-well) |
| Channel carriers | Electrons | Holes |
| Turns on when | V\_GS > V\_tn (gate high relative to source) | V\_GS < V\_tp, where V\_tp is negative (gate low relative to source) |
| Carriers move | Source to drain | Source to drain |
| Conventional current | Drain to source | Source to drain |

In an NMOS, a positive gate voltage pushes holes away from the surface and attracts electrons. Past the threshold, the surface inverts into an n-type channel. A PMOS does the mirror image: a low gate voltage attracts holes and forms a p-type channel.

The source is defined by the carriers: it is the terminal they come from. For an NMOS that is the lower-voltage side, and for a PMOS the higher-voltage side.

## The CMOS inverter

An inverter is one PMOS from V\_DD to the output and one NMOS from the output to ground, with both gates tied to the input.

<figure class="diagram"><svg viewBox="0 0 760 340" role="img" aria-label="CMOS inverter: PMOS pulls up, NMOS pulls down" font-size="13"><text x="24" y="30" font-size="15" font-weight="600" style="fill:var(--text)">CMOS inverter: PMOS pulls up, NMOS pulls down</text><g fill="none" stroke-width="1.5" style="stroke:var(--muted)"><path d="M350 70H410M380 70V100H356V150H380V210H356V260H380V290M360 290H400M368 297H392M375 304H385"></path><path d="M220 180H280M280 125V235M280 125H334M280 235H346M346 104V146M346 214V256M380 180H500"></path><circle cx="340" cy="125" r="6"></circle></g><g style="fill:var(--text)"><circle cx="280" cy="180" r="3"></circle><circle cx="380" cy="180" r="3"></circle></g><text x="380" y="60" text-anchor="middle" font-weight="600" style="fill:var(--text)">V_DD</text><text x="210" y="184" text-anchor="end" font-weight="600" style="fill:var(--text)">IN</text><text x="510" y="184" font-weight="600" style="fill:var(--text)">OUT</text><text x="410" y="122" font-weight="600" style="fill:var(--text)">PMOS</text><text x="410" y="140" style="fill:var(--muted)">holes move from V_DD to OUT</text><text x="410" y="232" font-weight="600" style="fill:var(--text)">NMOS</text><text x="410" y="250" style="fill:var(--muted)">electrons move from ground to OUT</text><text x="380" y="326" text-anchor="middle" style="fill:var(--muted)">Ground</text></svg></figure>

| Input | PMOS | NMOS | Output |
| --- | --- | --- | --- |
| 0 | On | Off | 1 (charged to V\_DD) |
| 1 | Off | On | 0 (discharged to ground) |

### Why PMOS on top and NMOS on the bottom

**NMOS passes a strong 0.** Its source is at ground, so with the gate at V\_DD, V\_GS stays at the full V\_DD while the output falls. Electrons come from ground, cross the channel and neutralize the positive charge on the output.

**PMOS passes a strong 1.** Its source is at V\_DD, so with the gate at 0, V\_GS stays at -V\_DD while the output rises. Holes travel from V\_DD to the output. Equivalently, electrons leave the output toward the supply.

**Swapping them gives weak levels.** An NMOS on top would become a source follower. It shuts off when the output reaches about V\_DD - V\_tn. A PMOS on the bottom would stop pulling down at about |V\_tp|. The circuit would also no longer invert.

### Power

In a steady state one transistor is off, so there is no direct path from V\_DD to ground apart from leakage. Most switching energy goes into charging and discharging the load capacitance: P ≈ α C V\_DD² f, where α is the activity factor. A brief short-circuit current also flows while both transistors are partly on.

## CMOS logic gates

Every static CMOS (complementary metal oxide semiconductor) gate has a PMOS pull-up network to V\_DD and an NMOS pull-down network to ground. The two are complements, so for any valid input exactly one of them conducts.

| Gate | Pull-up (PMOS) | Pull-down (NMOS) | Output is 0 when |
| --- | --- | --- | --- |
| NAND (NOT AND) | Parallel | Series | A and B are both 1 |
| NOR (NOT OR) | Series | Parallel | A or B is 1 |

Series in one network means parallel in the other. A single CMOS stage is naturally inverting, so AND is a NAND followed by an inverter.

NAND is often preferred over NOR. Holes are less mobile than electrons, so stacking PMOS in series is slow unless those transistors are made larger. The mobility gap is smaller in modern processes than in textbook examples.

## Latches: how a value is held

A static latch holds its value through feedback, not just through charge left on a gate. Connect two inverters in a loop: the first drives the second, and the second drives the first. If node Q is 1, the other node is 0, which keeps Q at 1.

<figure class="diagram"><svg viewBox="0 0 760 300" role="img" aria-label="Two inverters in a loop hold one bit" font-size="13"><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">Two inverters in a loop hold one bit</text><g fill="none" stroke-width="2" style="stroke:var(--muted)"><path d="M260 100H330M402 100H500V220H430M358 220H260V100"></path><path d="M330 75V125L390 100ZM430 195V245L370 220Z"></path><circle cx="396" cy="100" r="6"></circle><circle cx="364" cy="220" r="6"></circle><path d="M500 160H560M260 160H200"></path></g><g style="fill:var(--text)"><circle cx="500" cy="160" r="4"></circle><circle cx="260" cy="160" r="4"></circle></g><text x="572" y="165" font-weight="600" style="fill:var(--text)">Q = 1</text><text x="188" y="165" text-anchor="end" font-weight="600" style="fill:var(--text)">not Q = 0</text><text x="380" y="282" text-anchor="middle" style="fill:var(--muted)">each inverter keeps restoring the other one&#x27;s input</text></svg></figure>

The loop has two stable states, so it stores one bit. If leakage or a little noise nudges a node, the inverter driving it pulls it back. The value lasts as long as power is on.

### D latch

A common design adds two transmission gates (an NMOS and PMOS in parallel) to that loop.

| CLK | Input gate | Feedback gate | Behaviour |
| --- | --- | --- | --- |
| 1 | On | Off | Transparent: Q follows D |
| 0 | Off | On | Opaque: the loop holds the last value |

Opening the feedback path during a write means the input does not have to fight the stored value.

### SR latch

Two cross-coupled NOR gates form the same kind of loop, with Set and Reset inputs to force it into either state. Both inputs at 0 holds. Driving both to 1 is not allowed, because both outputs go to 0 and the final state after release can be unpredictable.

## Flip-flops

A flip-flop captures its input on a clock edge. A rising-edge D flip-flop is two D latches in series on opposite clock phases.

- **CLK low:** the first (master) latch follows D, while the second (slave) latch holds the old output.
- **CLK rises:** the master closes on the value of D, and the slave opens and passes it to Q.
- **CLK high:** changes on D are blocked by the closed master.

<figure class="diagram"><svg viewBox="0 0 760 310" role="img" aria-label="Q copies D only on a rising clock edge" font-size="13"><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">Q copies D only on a rising clock edge</text><g stroke-dasharray="4 4" style="stroke:var(--muted)"><path d="M240 60V265M400 60V265M560 60V265"></path></g><g fill="none" stroke-width="2"><path d="M120 110H240V80H320V110H400V80H480V110H560V80H640" style="stroke:var(--text)"></path><path d="M120 180H190V150H360V180H520V150H640" style="stroke:var(--text)"></path><path d="M120 250H240V220H400V250H560V220H640" style="stroke:var(--accent-2)"></path></g><text x="100" y="100" text-anchor="end" style="fill:var(--text)">CLK</text><text x="100" y="170" text-anchor="end" style="fill:var(--text)">D</text><text x="100" y="240" text-anchor="end" style="fill:var(--text)">Q</text><text x="380" y="294" text-anchor="middle" style="fill:var(--muted)">changes in D between edges do not reach Q</text></svg></figure>

The data must be stable for a setup time before the edge and a hold time after it. Breaking either can leave the loop metastable, sitting between 0 and 1 for an unpredictable time before it settles.

## Leakage and dynamic storage

A value can also be held as charge on a gate capacitance (Q = CV), but only for a limited time. This is a dynamic latch: close a transmission gate and the isolated node keeps its voltage because it has nowhere fast to discharge.

The charge slowly leaks through several paths:

- **Subthreshold leakage** through the transistors that are supposed to be off.
- **Junction leakage** from source and drain diffusions into the body.
- **Gate leakage** by tunnelling through the oxide. It grows sharply as the oxide gets thinner, and high-k dielectrics were introduced to reduce it.

So a dynamic node has to be rewritten or refreshed before it drifts past the switching threshold. That sets a minimum clock frequency. A static latch avoids this by using feedback to restore the level, at the cost of more transistors.

DRAM (dynamic random access memory) relies on the same idea with a dedicated storage capacitor, which is why it needs refreshing. Flash memory traps charge on a well-insulated floating gate (or charge-trap layer) and can keep it for years without power.

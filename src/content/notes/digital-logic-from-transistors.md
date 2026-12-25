---
title: "Digital logic from the transistor up"
topic: "Digital logic"
order: 1
summary: "From NMOS and PMOS transistors to the CMOS inverter, logic gates, latches and flip-flops, and why each one works."
date: 2026-12-25
draft: false
---

**Read first:** [intro circuits](/notes/intro-circuits/).

## MOSFETs: NMOS and PMOS

A MOSFET (metal oxide semiconductor field effect transistor) is a switch controlled by a voltage. The voltage on the **gate** decides whether a path (a **channel**) forms between the other two ends, the **source** and the **drain**. The gate sits on a very thin insulator (oxide), so in the ideal case no steady DC (direct current) current flows into it. The fourth connection is the **body**, the silicon underneath.

|  | NMOS (n-channel MOSFET) | PMOS (p-channel MOSFET) |
| --- | --- | --- |
| Source and drain | n-type | p-type |
| Body | p-type | n-type (often an n-well) |
| Channel carriers | Electrons | Holes |
| Turns on when | V\_GS > V\_tn (gate high relative to source) | V\_GS < V\_tp, where V\_tp is negative (gate low relative to source) |
| Carriers move | Source to drain | Source to drain |
| Conventional current | Drain to source | Source to drain |

In an NMOS, a positive voltage on the gate pushes holes away from the surface and pulls electrons toward it. Once the voltage passes a set level (the **threshold**), the surface turns into an n-type channel. A PMOS is the mirror image: a low gate voltage pulls holes in and forms a p-type channel.

The **source** is the end that the moving charges come from. For an NMOS that is the end with the lower voltage, and for a PMOS the end with the higher voltage.

## The CMOS inverter

An inverter is one PMOS from V\_DD (the supply voltage) to the output, and one NMOS from the output to ground, with both gates connected to the input.

<figure class="diagram"><svg viewBox="0 0 760 340" role="img" aria-label="CMOS inverter: PMOS pulls up, NMOS pulls down" font-size="13"><text x="24" y="30" font-size="15" font-weight="600" style="fill:var(--text)">CMOS inverter: PMOS pulls up, NMOS pulls down</text><g fill="none" stroke-width="1.5" style="stroke:var(--muted)"><path d="M350 70H410M380 70V100H356V150H380V210H356V260H380V290M360 290H400M368 297H392M375 304H385"></path><path d="M220 180H280M280 125V235M280 125H334M280 235H346M346 104V146M346 214V256M380 180H500"></path><circle cx="340" cy="125" r="6"></circle></g><g style="fill:var(--text)"><circle cx="280" cy="180" r="3"></circle><circle cx="380" cy="180" r="3"></circle></g><text x="380" y="60" text-anchor="middle" font-weight="600" style="fill:var(--text)">V_DD</text><text x="210" y="184" text-anchor="end" font-weight="600" style="fill:var(--text)">IN</text><text x="510" y="184" font-weight="600" style="fill:var(--text)">OUT</text><text x="410" y="122" font-weight="600" style="fill:var(--text)">PMOS</text><text x="410" y="140" style="fill:var(--muted)">holes move from V_DD to OUT</text><text x="410" y="232" font-weight="600" style="fill:var(--text)">NMOS</text><text x="410" y="250" style="fill:var(--muted)">electrons move from ground to OUT</text><text x="380" y="326" text-anchor="middle" style="fill:var(--muted)">Ground</text></svg></figure>

| Input | PMOS | NMOS | Output |
| --- | --- | --- | --- |
| 0 | On | Off | 1 (charged to V\_DD) |
| 1 | Off | On | 0 (discharged to ground) |

### Why PMOS on top and NMOS on the bottom

**NMOS passes a strong 0.** Its source is at ground. With the gate at V\_DD, the gate-to-source voltage V\_GS stays at the full V\_DD while the output falls, so it stays fully on. Electrons come from ground, cross the channel and cancel out the positive charge on the output.

**PMOS passes a strong 1.** Its source is at V\_DD. With the gate at 0, V\_GS stays at -V\_DD while the output rises. Holes travel from V\_DD to the output. You can also say that electrons leave the output and go to the supply.

**Swapping them gives weak levels.** An NMOS on top would have its source on the output (a **source follower**). It turns itself off when the output reaches about V\_DD - V\_tn. A PMOS on the bottom would stop pulling down at about |V\_tp|. The circuit would also stop inverting.

### Power

When nothing is changing, one transistor is off, so there is no direct path from V\_DD to ground. Only a tiny unwanted current (**leakage**) flows. Most of the energy is used to charge and discharge the capacitance at the output: P ≈ α C V\_DD² f, where α is how often the output switches. A short burst of current also flows while both transistors are partly on.

## CMOS logic gates

Every static CMOS (complementary metal oxide semiconductor) gate has a group of PMOS transistors that connect the output to V\_DD (the **pull-up** network). It also has a group of NMOS transistors that connect it to ground (the **pull-down** network). The two are opposites, so for any valid input exactly one of them is on.

| Gate | Pull-up (PMOS) | Pull-down (NMOS) | Output is 0 when |
| --- | --- | --- | --- |
| NAND (NOT AND) | Parallel | Series | A and B are both 1 |
| NOR (NOT OR) | Series | Parallel | A or B is 1 |

Where one group is in series, the other is in parallel. A single CMOS stage always inverts, so AND is made from a NAND followed by an inverter.

NAND is often chosen over NOR. Holes move more slowly than electrons, so stacking PMOS transistors in series is slow unless they are made bigger. In newer chips this speed difference is smaller than textbook examples suggest.

## Latches: how a value is held

A **static latch** holds its value because it keeps feeding itself (**feedback**), not just because charge is left on a gate. Connect two inverters in a loop: the first drives the second, and the second drives the first. If point Q is 1, the other point is 0, which keeps Q at 1.

<figure class="diagram"><svg viewBox="0 0 760 300" role="img" aria-label="Two inverters in a loop hold one bit" font-size="13"><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">Two inverters in a loop hold one bit</text><g fill="none" stroke-width="2" style="stroke:var(--muted)"><path d="M260 100H330M402 100H500V220H430M358 220H260V100"></path><path d="M330 75V125L390 100ZM430 195V245L370 220Z"></path><circle cx="396" cy="100" r="6"></circle><circle cx="364" cy="220" r="6"></circle><path d="M500 160H560M260 160H200"></path></g><g style="fill:var(--text)"><circle cx="500" cy="160" r="4"></circle><circle cx="260" cy="160" r="4"></circle></g><text x="572" y="165" font-weight="600" style="fill:var(--text)">Q = 1</text><text x="188" y="165" text-anchor="end" font-weight="600" style="fill:var(--text)">not Q = 0</text><text x="380" y="282" text-anchor="middle" style="fill:var(--muted)">each inverter keeps restoring the other one&#x27;s input</text></svg></figure>

The loop has two stable states, so it stores one bit. If leakage or a little noise pushes a point off its value, the inverter driving it pushes it back. The value lasts as long as the power is on.

### D latch

A common design adds two **transmission gates** (an NMOS and a PMOS side by side, used as a switch) to that loop.

| CLK | Input gate | Feedback gate | Behaviour |
| --- | --- | --- | --- |
| 1 | On | Off | Transparent: Q follows D |
| 0 | Off | On | Opaque: the loop holds the last value |

Breaking the loop while writing means the new input does not have to fight the old stored value.

### SR latch

Two NOR gates that feed each other make the same kind of loop. The Set and Reset inputs force it into one state or the other. When both inputs are 0, it holds. Setting both to 1 is not allowed, because both outputs go to 0, and you cannot predict where it ends up when you let go.

## Flip-flops

A **flip-flop** grabs its input at the moment the clock changes (a **clock edge**). A rising-edge D flip-flop is two D latches in a row, working on opposite halves of the clock.

- **CLK low:** the first latch (the **master**) follows D. The second latch (the **slave**) holds the old output.
- **CLK rises:** the master locks in the value of D, and the slave opens and passes it to Q.
- **CLK high:** changes on D cannot get past the closed master.

<figure class="diagram"><svg viewBox="0 0 760 310" role="img" aria-label="Q copies D only on a rising clock edge" font-size="13"><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">Q copies D only on a rising clock edge</text><g stroke-dasharray="4 4" style="stroke:var(--muted)"><path d="M240 60V265M400 60V265M560 60V265"></path></g><g fill="none" stroke-width="2"><path d="M120 110H240V80H320V110H400V80H480V110H560V80H640" style="stroke:var(--text)"></path><path d="M120 180H190V150H360V180H520V150H640" style="stroke:var(--text)"></path><path d="M120 250H240V220H400V250H560V220H640" style="stroke:var(--accent-2)"></path></g><text x="100" y="100" text-anchor="end" style="fill:var(--text)">CLK</text><text x="100" y="170" text-anchor="end" style="fill:var(--text)">D</text><text x="100" y="240" text-anchor="end" style="fill:var(--text)">Q</text><text x="380" y="294" text-anchor="middle" style="fill:var(--muted)">changes in D between edges do not reach Q</text></svg></figure>

The data must stay steady for a short time before the edge (**setup time**) and after it (**hold time**). If you break either rule, the loop can get stuck between 0 and 1 (**metastable**) for an unknown time before it settles.

## Leakage and dynamic storage

A value can also be kept as charge on a gate, which acts like a small capacitor (Q = CV). It only lasts a short time. This is a **dynamic latch**: when the switch (a transmission gate) opens, the cut-off point keeps its voltage because the charge has no quick way out.

The charge slowly leaks through several paths:

- **Subthreshold leakage:** a small current through transistors that are supposed to be off.
- **Junction leakage:** current from the source and drain regions into the body.
- **Gate leakage:** electrons slipping through the thin oxide (**tunnelling**). It grows quickly as the oxide gets thinner. Better insulators (high-k materials) were brought in to reduce it.

So a dynamic point has to be rewritten (**refreshed**) before its voltage drifts too far. This means the clock cannot run too slowly. A static latch avoids this by using feedback to keep restoring the value, but needs more transistors.

DRAM (dynamic random access memory) uses the same idea with a small capacitor built for storage, which is why it needs refreshing. Flash memory traps charge on a gate surrounded by insulator (a **floating gate**, or a charge-trap layer) and can keep it for years without power.

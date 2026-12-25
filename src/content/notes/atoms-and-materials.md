---
title: "Atoms, conductors and semiconductors"
topic: "Circuits"
course: "ELE202"
order: 1
summary: "What charge is made of, and why some materials carry electricity, some do not, and semiconductors are in between."
date: 2026-12-25
draft: false
---

**You do not need to know anything about circuits yet.** The circuits notes start here.

## Inside an atom

| Particle | Charge | Where |
| --- | --- | --- |
| Proton | positive | nucleus |
| Neutron | none | nucleus |
| Electron | negative | around the nucleus |

A proton and an electron have the same amount of charge, 1.602 × 10⁻¹⁹ coulombs (C), but opposite signs. One coulomb is about 6.24 × 10¹⁸ electrons. A normal atom has as many electrons as protons.

**Conservation laws:** charge is never made or destroyed, only moved. Energy is never made or destroyed, only changed from one form to another. Almost every circuit law comes from these two ideas.

## Energy bands

Electrons in a solid can only have certain ranges of energy, called **bands**. The **valence band** holds the outer electrons. The **conduction band** is higher up, and electrons there can move freely. The **energy gap** between them is the energy an electron needs to jump up.

<figure class="diagram"><svg viewBox="0 0 640 235" role="img" aria-label="Energy bands: an insulator has a large gap, a semiconductor a small gap, and a conductor has overlapping bands"><rect x="60" y="20" width="130" height="40" style="fill:var(--surface);stroke:var(--text);stroke-width:2"/><rect x="60" y="160" width="130" height="40" style="fill:var(--accent-2);opacity:.45;stroke:var(--text);stroke-width:1"/><text x="125" y="225" text-anchor="middle" style="fill:var(--text);font-size:14px">insulator</text><text x="125" y="115" text-anchor="middle" style="fill:var(--text);font-size:13px">big gap</text><rect x="260" y="65" width="130" height="40" style="fill:var(--surface);stroke:var(--text);stroke-width:2"/><rect x="260" y="125" width="130" height="40" style="fill:var(--accent-2);opacity:.45;stroke:var(--text);stroke-width:1"/><text x="325" y="225" text-anchor="middle" style="fill:var(--text);font-size:14px">semiconductor</text><text x="325" y="120" text-anchor="middle" style="fill:var(--text);font-size:13px">small gap</text><rect x="460" y="105" width="130" height="40" style="fill:var(--surface);stroke:var(--text);stroke-width:2"/><rect x="460" y="115" width="130" height="40" style="fill:var(--accent-2);opacity:.45;stroke:var(--text);stroke-width:1"/><text x="525" y="225" text-anchor="middle" style="fill:var(--text);font-size:14px">conductor</text><text x="125" y="45" text-anchor="middle" style="fill:var(--text);font-size:12px">conduction</text><text x="125" y="185" text-anchor="middle" style="fill:var(--text);font-size:12px">valence</text><text x="525" y="98" text-anchor="middle" style="fill:var(--text);font-size:13px">bands overlap</text></svg></figure>

| Material | Gap | Behaviour | Example |
| --- | --- | --- | --- |
| Insulator | large | almost no electrons get up | glass, rubber, diamond (about 5.5 eV) |
| Semiconductor | small | a few get up; more when heated or lit | silicon (1.12 eV), germanium (0.66 eV) |
| Conductor | none: bands overlap or a band is partly filled | many free electrons | copper, aluminium |

An electron volt (eV) is the energy one electron gets from 1 volt.

## Why semiconductors matter

**Doping** means adding a few atoms of another kind to change how a semiconductor carries electricity. **n-type** has extra electrons. **p-type** is missing some electrons. The empty spots are called **holes**, and they act like positive charges. This is how [transistors](/notes/digital-logic-from-transistors/) are built.

Next: [charge, current and voltage](/notes/charge-current-and-voltage/).

---
title: "Computers and their parts"
topic: "Introduction to programming"
order: 1
summary: "What a computer is, the types of systems, its parts, memory, operating systems and networks."
date: 2026-12-25
draft: false
---

**No earlier knowledge needed.** This is where the programming notes start.

## Computers and programs

A **computer** takes in data, processes it, stores it and gives results. A **program** is the list of instructions that tells it how. **Programming** is writing those instructions.

## Types of computer systems

| Type | Typical use |
| --- | --- |
| Mainframe | Very large workloads, such as bank transactions, for many users at once |
| Server | Provides services to other computers over a network |
| Desktop and laptop | General personal and office work |
| Tablet and smartphone | Portable, touch-based |
| Embedded | A computer inside something else: a car, a microwave, a thermostat |

## The parts

<figure class="diagram"><svg viewBox="0 0 640 290" role="img" aria-label="Parts of a computer: input to the CPU to output, with cache, main memory and storage"><rect x="200" y="15" width="230" height="130" rx="10" style="fill:none;stroke:var(--text);stroke-width:2"/><text x="315" y="35" text-anchor="middle" style="fill:var(--text);font-size:14px">CPU</text><rect x="215" y="45" width="90" height="40" rx="6" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="260" y="70" text-anchor="middle" style="fill:var(--text);font-size:14px">ALU</text><rect x="325" y="45" width="90" height="40" rx="6" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="370" y="70" text-anchor="middle" style="fill:var(--text);font-size:13px">control</text><rect x="215" y="95" width="200" height="38" rx="6" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="315" y="119" text-anchor="middle" style="fill:var(--text);font-size:14px">registers</text><rect x="255" y="170" width="120" height="36" rx="6" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="315" y="193" text-anchor="middle" style="fill:var(--text);font-size:14px">cache</text><rect x="235" y="235" width="160" height="40" rx="6" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="315" y="260" text-anchor="middle" style="fill:var(--text);font-size:14px">main memory</text><rect x="30" y="60" width="110" height="40" rx="6" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="85" y="85" text-anchor="middle" style="fill:var(--text);font-size:14px">input</text><rect x="500" y="60" width="110" height="40" rx="6" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="555" y="85" text-anchor="middle" style="fill:var(--text);font-size:14px">output</text><rect x="455" y="235" width="155" height="40" rx="6" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="532" y="260" text-anchor="middle" style="fill:var(--text);font-size:14px">storage</text><path d="M140 80L200 80M192 76L200 80L192 84" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M430 80L500 80M492 76L500 80L492 84" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M315 145L315 170M319 162L315 170L311 162" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M315 170L315 145M311 153L315 145L319 153" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M315 206L315 235M319 227L315 235L311 227" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M315 235L315 206M311 214L315 206L319 214" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M395 255L455 255M447 251L455 255L447 259" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M455 255L395 255M403 259L395 255L403 251" style="stroke:var(--text);stroke-width:2;fill:none"/></svg></figure>

- **CPU** (central processing unit): carries out instructions. Inside it are the **ALU** (arithmetic logic unit), which does the math and comparisons, the **control unit**, which directs each step, and the **registers**, tiny very fast storage.
- **Cache:** small fast memory that keeps recently used data close to the CPU.
- **Main memory:** holds the programs that are running and their data.
- **Secondary storage:** internal and external drives that keep files when the power is off.
- **Input devices:** keyboard, mouse, microphone, camera. **Output devices:** screen, speakers, printer. Together with other add-ons they are called **peripherals**.

## Memory and storage, fastest first

| Kind | Size | Keeps data without power |
| --- | --- | --- |
| CPU registers | a few hundred bytes | no |
| Cache | kilobytes to megabytes | no |
| RAM (random access memory), the main memory | gigabytes | no |
| Secondary storage (solid state or hard disk drive) | hundreds of gigabytes and up | yes |

**ROM** (read-only memory) also keeps its contents without power. It holds the startup instructions. Faster memory costs more per byte, so computers have a little of the fast kind and a lot of the slow kind.

## Software

The **operating system** (OS), such as Windows, macOS, Linux, Android or iOS, manages the hardware and software resources and gives programs common services: running them, sharing memory, and handling files and devices.

**Application software** does a job for you: a web browser such as Google Chrome, Microsoft Excel, or the Geany code editor.

## Networks

A network connects computers so they can share data.

- **LAN** (local area network): a small area, such as a home or a school building.
- **WAN** (wide area network): long distances, joining LANs together. The internet is the biggest one.

Next: [how computers store data](/notes/how-computers-store-data/).

---
title: "Memory and a simple datapath"
topic: "Digital logic"
summary: "Addresses and words, SRAM, DRAM and ROM, and a set of registers with an ALU controlled by a state machine."
date: 2026-12-25
draft: false
order: 19
---

**Read first:** [multiplexers and decoders](/notes/multiplexers-decoders-and-thermometer-code/) and [latches to registers](/notes/latches-flip-flops-registers-and-counters/). This page is where the blocks start to become a processor.

## Memory

A memory is a stack of registers, with an **address** to pick one. With n address bits there are $2^n$ words. A decoder selects the word to write, and a multiplexer (or tri-state bus) selects the word to read. 10 address bits with 8-bit words gives 1024 bytes.

| Kind | Holds data without power | Note |
| --- | --- | --- |
| SRAM (static random access memory) | no | a feedback loop per bit, usually 6 transistors; fast |
| DRAM (dynamic random access memory) | no | charge on a capacitor, 1 transistor; must be refreshed |
| ROM (read-only memory) and flash | yes | programs and settings; lookup tables |

## A simple datapath

A **datapath** moves data and does math on it. A **control unit**, which is a state machine, tells it what to do in each clock cycle.

<figure class="diagram"><svg viewBox="0 0 640 245" role="img" aria-label="A small datapath: register file feeds an ALU, the result returns through a multiplexer, and a state machine controls it"><rect x="230" y="20" width="180" height="70" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="320" y="60" text-anchor="middle" style="fill:var(--text);font-size:14px">register file</text><rect x="250" y="150" width="140" height="60" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="320" y="185" text-anchor="middle" style="fill:var(--text);font-size:14px">ALU</text><rect x="470" y="30" width="130" height="50" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="535" y="60" text-anchor="middle" style="fill:var(--text);font-size:14px">control FSM</text><rect x="30" y="30" width="110" height="50" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="85" y="60" text-anchor="middle" style="fill:var(--text);font-size:14px">2:1 mux</text><path d="M270 90V150M370 90V150" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M320 210V232H85V80M85 232V232" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><path d="M140 55H230M40 10V30" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="52" y="18" text-anchor="start" style="fill:12;font-size:14px">external data</text><path d="M470 55H410" style="stroke:var(--muted);stroke-width:2;fill:none"/><path d="M535 80V180H390" style="stroke:var(--muted);stroke-width:2;fill:none"/><text x="440" y="47" text-anchor="middle" style="fill:var(--text);font-size:11px">control</text><text x="465" y="172" text-anchor="middle" style="fill:var(--text);font-size:12px">add / sub</text><text x="200" y="226" text-anchor="middle" style="fill:var(--text);font-size:12px">result</text><text x="258" y="122" text-anchor="middle" style="fill:var(--text);font-size:12px">A</text><text x="382" y="122" text-anchor="middle" style="fill:var(--text);font-size:12px">B</text></svg></figure>

To compute R2 = R0 + R1, the control unit reads R0 and R1 and picks "add". It then sends the result from the ALU (arithmetic logic unit) back through the multiplexer, and turns on writing to R2. It all happens on one clock edge.

## In Verilog

```verilog
module datapath(input wire clk, we, load_ext, sub,
                input wire [1:0] ra, rb, rw,
                input wire [7:0] ext,
                output wire [7:0] result);
    reg [7:0] regs [0:3];                       // register file
    wire [7:0] a = regs[ra];
    wire [7:0] b = regs[rb];
    assign result = sub ? a - b : a + b;        // ALU

    always @(posedge clk)
        if (we) regs[rw] <= load_ext ? ext : result;
endmodule
```

## Toward a microprocessor

Add a memory that holds instructions, a **program counter** that says which one is next, and control logic that reads each instruction. The processor then repeats three steps: **fetch** the instruction, **decode** it (work out what it means) and **execute** it (do it).

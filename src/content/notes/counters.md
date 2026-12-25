---
title: "Counters"
topic: "Digital logic"
summary: "Ripple and synchronous counters, up and down, parallel load, BCD, ring and Johnson counters."
date: 2026-12-25
draft: false
order: 12
---

**Read first:** [latches, flip-flops, registers and counters](/notes/latches-flip-flops-registers-and-counters/).

## Asynchronous (ripple) counters

Every T flip-flop has T = 1, so it flips (**toggles**) each time it gets a clock pulse. Only the first one gets the real clock.

<figure class="diagram"><svg viewBox="0 0 640 130" role="img" aria-label="Three bit ripple up counter: each T flip flop is clocked by the inverted output of the one before"><rect x="130" y="30" width="80" height="80" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="170" y="75" text-anchor="middle" style="fill:var(--text);font-size:14px">T FF 0</text><text x="140" y="52" text-anchor="start" style="fill:11;font-size:14px">T=1</text><path d="M210 50H235M210 90H300" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="235" y="44" text-anchor="middle" style="fill:var(--text);font-size:12px">Q0</text><text x="222" y="84" text-anchor="middle" style="fill:var(--text);font-size:12px">Q′</text><rect x="300" y="30" width="80" height="80" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="340" y="75" text-anchor="middle" style="fill:var(--text);font-size:14px">T FF 1</text><text x="310" y="52" text-anchor="start" style="fill:11;font-size:14px">T=1</text><path d="M380 50H405M380 90H470" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="405" y="44" text-anchor="middle" style="fill:var(--text);font-size:12px">Q1</text><text x="392" y="84" text-anchor="middle" style="fill:var(--text);font-size:12px">Q′</text><rect x="470" y="30" width="80" height="80" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="510" y="75" text-anchor="middle" style="fill:var(--text);font-size:14px">T FF 2</text><text x="480" y="52" text-anchor="start" style="fill:11;font-size:14px">T=1</text><path d="M550 50H575M550 90H575" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="575" y="44" text-anchor="middle" style="fill:var(--text);font-size:12px">Q2</text><text x="562" y="84" text-anchor="middle" style="fill:var(--text);font-size:12px">Q′</text><path d="M60 90H130" style="stroke:var(--muted);stroke-width:2;fill:none"/><text x="52" y="95" text-anchor="end" style="fill:var(--text);font-size:14px">CLK</text></svg></figure>

With rising edge flip-flops:

- **Up counter:** clock each stage from the previous Q'.
- **Down counter:** clock each stage from the previous Q.

It is simple, but the delay adds up from one stage to the next, so the outputs briefly show wrong values.

## Synchronous counters

All flip-flops share the clock, and logic decides which ones flip. E is the count enable (the on switch).

| | Up counter | Down counter |
| --- | --- | --- |
| T0 | E | E |
| T1 | E Q0 | E Q0' |
| T2 | E Q0 Q1 | E Q0' Q1' |

With D flip-flops, XOR (exclusive OR) the current bit with the toggle condition:

$$
D_0 = Q_0 \oplus E \qquad D_1 = Q_1 \oplus (Q_0E) \qquad D_2 = Q_2 \oplus (Q_1Q_0E)
$$

## Parallel load

Put a 2-to-1 multiplexer before each D input. When Load = 1 the counter takes the input P on the next clock edge. Otherwise it counts.

## BCD counter

Counts 0 to 9 and repeats. Watch for 1001 and make the next value 0000. Use one counter for each decimal digit, and let the next digit count only when this one is at 9.

## Ring and Johnson counters

A **ring counter** passes a single 1 around a shift register: n flip-flops give n states, and you do not need a decoder.

A **Johnson counter** feeds the last bit, flipped, back to the start: n flip-flops give 2n states, and only one bit changes at each step.

<figure class="diagram"><svg viewBox="0 0 640 145" role="img" aria-label="Johnson counter: a shift register with the inverted last output fed back"><rect x="110" y="30" width="70" height="60" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="145" y="65" text-anchor="middle" style="fill:var(--text);font-size:14px">DFF 0</text><path d="M180 60H235" style="stroke:var(--text);stroke-width:2;fill:none"/><rect x="235" y="30" width="70" height="60" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="270" y="65" text-anchor="middle" style="fill:var(--text);font-size:14px">DFF 1</text><path d="M305 60H360" style="stroke:var(--text);stroke-width:2;fill:none"/><rect x="360" y="30" width="70" height="60" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="395" y="65" text-anchor="middle" style="fill:var(--text);font-size:14px">DFF 2</text><path d="M430 60H485" style="stroke:var(--text);stroke-width:2;fill:none"/><rect x="485" y="30" width="70" height="60" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="520" y="65" text-anchor="middle" style="fill:var(--text);font-size:14px">DFF 3</text><path d="M555 75H590V130H60V60H110" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><text x="325" y="122" text-anchor="middle" style="fill:var(--text);font-size:13px">last Q′ feeds the first D</text></svg></figure>

Four bits, written Q3 to Q0: 0000, 0001, 0011, 0111, 1111, 1110, 1100, 1000, then repeat.

A ring or Johnson counter needs a reset. Without one it can start in a pattern that does not belong and stay stuck in the wrong loop.

## In Verilog

Verilog is a language for describing hardware, explained in [VHDL and Verilog](/notes/vhdl-and-verilog/).

```verilog
module bcd_counter(input wire clk, reset, output reg [3:0] q);
    always @(posedge clk)
        if (reset || q == 4'd9) q <= 4'd0;
        else                    q <= q + 1'b1;
endmodule

module johnson4(input wire clk, reset, output reg [3:0] q);
    always @(posedge clk)
        if (reset) q <= 4'b0000;
        else       q <= {q[2:0], ~q[3]};
endmodule

module updown_load(input wire clk, load, up, enable, input wire [3:0] p,
                   output reg [3:0] q);
    always @(posedge clk)
        if (load)        q <= p;
        else if (enable) q <= up ? q + 1'b1 : q - 1'b1;
endmodule
```

Next: [state machines](/notes/sequential-logic-and-state-machines/).

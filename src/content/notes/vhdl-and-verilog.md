---
title: "VHDL and Verilog"
topic: "Digital logic"
summary: "Languages that describe hardware: what they describe, how they become real circuits, and examples in both."
date: 2026-12-25
draft: false
order: 15
---

**Read first:** [flip-flops and state machines](/notes/sequential-logic-and-state-machines/).

## What they really are

VHDL (VHSIC Hardware Description Language, where VHSIC means very high speed integrated circuit) and Verilog describe **hardware**. They are not a list of steps for a processor. All the statements and blocks exist and run at the same time, like parts on a circuit board.

## From code to hardware

1. **Simulate:** a test program (**testbench**) feeds in inputs and checks the outputs.
2. **Synthesize:** a software tool turns your description into gates and flip-flops.
3. **Place and route:** the parts are placed and wired, on an FPGA (field programmable gate array) or a chip.
4. **Timing analysis:** check that every path meets the setup and hold times.

An FPGA builds logic from **lookup tables** (tiny truth tables you can program), plus flip-flops and wiring you can program.

## Introduction to CAD tools

Design software turns your design into working hardware. Common ones are Intel Quartus Prime and AMD Vivado for FPGAs, with ModelSim or GHDL for simulation.

| Stage | What happens |
| --- | --- |
| Design entry | Write HDL (hardware description language) or draw a schematic |
| Functional simulation | Check the logic, ignoring delays |
| Synthesis | Turn it into lookup tables and flip-flops |
| Fitting (place and route) | Assign them to places on the chip |
| Timing analysis | Check the delays against the clock |
| Programming | Load the design onto the board |

## Introduction to VHDL

Every design has an **entity**, which lists its inputs and outputs, and an **architecture**, which says what is inside.

```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity mux2 is                        -- the ports: what connects outside
    port (d0, d1, s : in  std_logic;
          y         : out std_logic);
end entity;

architecture rtl of mux2 is           -- the inside
begin
    y <= (not s and d0) or (s and d1);
end architecture;
```

- `std_logic` is a single bit; `std_logic_vector(3 downto 0)` is four bits.
- `<=` assigns a signal.
- `signal` declares an internal wire, before `begin`.
- `and`, `or` and `not` are built in. Use brackets when mixing them.

## Full adder in Verilog

```verilog
module full_adder(input wire a, input wire b, input wire cin,
                  output wire s, output wire cout);
    assign s    = a ^ b ^ cin;
    assign cout = (a & b) | (cin & (a ^ b));
endmodule
```

## Full adder in VHDL

```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity full_adder is
    port (a, b, cin : in  std_logic;
          s, cout   : out std_logic);
end entity;

architecture rtl of full_adder is
begin
    s    <= a xor b xor cin;
    cout <= (a and b) or (cin and (a xor b));
end architecture;
```

## Carry ripple adder in Verilog

This builds four copies of the full adder above.

```verilog
module ripple4(input wire [3:0] a, input wire [3:0] b, input wire cin,
               output wire [3:0] s, output wire cout);
    wire [4:0] c;
    assign c[0] = cin;
    assign cout = c[4];
    genvar i;
    generate
        for (i = 0; i < 4; i = i + 1) begin : stage
            full_adder fa(a[i], b[i], c[i], s[i], c[i+1]);
        end
    endgenerate
endmodule
```

## The 101 detector in Verilog

```verilog
module seq101(input wire clk, input wire reset, input wire x, output wire y);
    localparam S0 = 2'b00, S1 = 2'b01, S2 = 2'b10, S3 = 2'b11;
    reg [1:0] state, next;

    always @(posedge clk)              // flip-flops
        if (reset) state <= S0;
        else       state <= next;

    always @(*)                        // next-state logic
        case (state)
            S0: next = x ? S1 : S0;
            S1: next = x ? S1 : S2;
            S2: next = x ? S3 : S0;
            S3: next = x ? S1 : S2;
            default: next = S0;
        endcase

    assign y = (state == S3);          // output logic
endmodule
```

## The 101 detector in VHDL

```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity seq101 is
    port (clk, reset, x : in  std_logic;
          y             : out std_logic);
end entity;

architecture rtl of seq101 is
    type state_t is (S0, S1, S2, S3);
    signal state, nxt : state_t;
begin
    process (clk) begin                  -- flip-flops
        if rising_edge(clk) then
            if reset = '1' then state <= S0;
            else                state <= nxt;
            end if;
        end if;
    end process;

    process (state, x) begin             -- next-state logic
        case state is
            when S0 => if x = '1' then nxt <= S1; else nxt <= S0; end if;
            when S1 => if x = '1' then nxt <= S1; else nxt <= S2; end if;
            when S2 => if x = '1' then nxt <= S3; else nxt <= S0; end if;
            when S3 => if x = '1' then nxt <= S1; else nxt <= S2; end if;
        end case;
    end process;

    y <= '1' when state = S3 else '0';   -- output logic
end architecture;
```

## Common mistakes

- In Verilog, use `<=` in clocked blocks and `=` in combinational blocks.
- If a combinational block does not assign a signal in every case, you get an unwanted latch.
- Some things work in simulation but cannot be turned into hardware, such as delays like `#5`.

## VHDL or Verilog?

VHDL is strict about types and needs more typing. Verilog is shorter and looks a bit like C. The hardware ideas are the same.

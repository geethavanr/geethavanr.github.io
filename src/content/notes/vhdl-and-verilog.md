---
title: "VHDL and Verilog"
topic: "Digital logic"
order: 7
summary: "Hardware description languages: what they describe, how they become real circuits, and examples in both."
date: 2026-12-25
draft: false
---

**Read first:** [flip-flops and state machines](/notes/sequential-logic-and-state-machines/).

## What they really are

VHDL and Verilog describe **hardware**, not a list of steps for a processor. Separate statements and blocks all exist and run at the same time, like parts on a circuit board.

## From code to hardware

1. **Simulate:** a testbench applies inputs and checks outputs.
2. **Synthesize:** a tool turns the description into gates and flip-flops.
3. **Place and route:** the parts are placed and wired, on an FPGA or a chip.
4. **Timing analysis:** check that every path meets setup and hold.

An FPGA builds logic from small lookup tables, which are tiny programmable truth tables, plus flip-flops and programmable wiring.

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
- Not everything that simulates can be synthesized, such as delays like `#5`.

## VHDL or Verilog?

VHDL is strongly typed and more wordy. Verilog is shorter and looks a bit like C. The hardware ideas are the same.

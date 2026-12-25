---
title: "How VHDL and Verilog code works"
topic: "Digital logic"
summary: "The structure of a design file in both languages, how the statements behave and templates to start from."
date: 2026-12-25
draft: false
order: 16
---

**Read first:** [VHDL and Verilog](/notes/vhdl-and-verilog/).

## The big idea

You are describing circuits. Three kinds of description cover most designs:

| Style | What you write | What you get |
| --- | --- | --- |
| Structural | Parts and the wires between them | exactly those parts |
| Dataflow | Equations assigned to signals | combinational logic |
| Behavioural | Processes or always blocks | logic and flip-flops |

## The shape of a VHDL file

1. `library` and `use`: bring in types such as `std_logic`.
2. `entity`: the name, generics (settings) and ports.
3. `architecture`: declarations (signals, types) before `begin`, hardware after it.

Statements in the architecture run at the same time. Inside a `process`, statements are read in order. A process re-runs when a signal in its **sensitivity list** changes. A signal assigned in a process updates when the process pauses, while a `variable` updates immediately.

```vhdl
library ieee;
use ieee.std_logic_1164.all;
use ieee.numeric_std.all;

entity counter is
    generic (N : positive := 4);
    port (clk, reset, enable : in  std_logic;
          q                  : out std_logic_vector(N-1 downto 0));
end entity;

architecture rtl of counter is
    signal count : unsigned(N-1 downto 0);
begin
    process (clk) begin
        if rising_edge(clk) then
            if reset = '1' then     count <= (others => '0');
            elsif enable = '1' then count <= count + 1;
            end if;
        end if;
    end process;

    q <= std_logic_vector(count);
end architecture;
```

## The shape of a Verilog file

1. `module` with its name, parameters and ports.
2. Declarations: `wire` for connections, `reg` for anything assigned in an `always` block. A `reg` is not always a flip-flop.
3. `assign` statements, `always` blocks and instances of other modules, all running at once.
4. `endmodule`.

## Templates

| Want | VHDL (VHSIC Hardware Description Language, where VHSIC means very high speed integrated circuit) | Verilog |
| --- | --- | --- |
| Combinational, one line | `y <= a and b;` | `assign y = a & b;` |
| Combinational block | `process (all)` | `always @(*)` |
| Flip-flops | `if rising_edge(clk)` | `always @(posedge clk)` |
| Assign in a clocked block | `<=` | `<=` |
| Reuse a part | `u1: entity work.name port map (...)` | `name u1 (...);` |
| Constant setting | `generic` | `parameter` |

`process (all)` needs VHDL-2008.

## Rules that save debugging

- One signal should be driven from one place.
- Give every output a value on every path of a combinational block, or you get a latch.
- Keep clocked and combinational logic in separate blocks.
- Simulate with a **testbench**: a design with no ports that drives your circuit and checks the results.

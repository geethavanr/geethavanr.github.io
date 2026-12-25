---
title: "VHDL for every building block"
topic: "Digital logic"
summary: "Complete VHDL for gates, adders, multiplexers, decoders, encoders, parity and flip-flops."
date: 2026-12-25
draft: false
order: 17
---

**Read first:** [VHDL and Verilog](/notes/vhdl-and-verilog/).

Each block below is a complete VHDL (VHSIC Hardware Description Language, where VHSIC means very high speed integrated circuit) design. The state machine and full adder are on the [VHDL and Verilog](/notes/vhdl-and-verilog/) page.

## Basic gates and tri-state buffer

```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity gates is
    port (a, b, en : in  std_logic;
          y_and, y_or, y_nand, y_nor, y_xor, y_xnor, y_tri : out std_logic);
end entity;

architecture rtl of gates is
begin
    y_and  <= a and b;
    y_or   <= a or b;
    y_nand <= a nand b;
    y_nor  <= a nor b;
    y_xor  <= a xor b;
    y_xnor <= a xnor b;
    y_tri  <= a when en = '1' else 'Z';   -- tri-state buffer
end architecture;
```

## Half adder

```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity half_adder is
    port (a, b : in  std_logic;
          s, c : out std_logic);
end entity;

architecture rtl of half_adder is
begin
    s <= a xor b;
    c <= a and b;
end architecture;
```

## Multiplexer 4 to 1

```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity mux4 is
    port (d   : in  std_logic_vector(3 downto 0);
          sel : in  std_logic_vector(1 downto 0);
          y   : out std_logic);
end entity;

architecture rtl of mux4 is
begin
    with sel select
        y <= d(0) when "00",
             d(1) when "01",
             d(2) when "10",
             d(3) when others;
end architecture;
```

## Demultiplexer

```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity demux2 is
    port (d, s   : in  std_logic;
          y0, y1 : out std_logic);
end entity;

architecture rtl of demux2 is
begin
    y0 <= d and not s;
    y1 <= d and s;
end architecture;
```

## Decoder 2 to 4 with enable

```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity decoder2to4 is
    port (a  : in  std_logic_vector(1 downto 0);
          en : in  std_logic;
          y  : out std_logic_vector(3 downto 0));
end entity;

architecture rtl of decoder2to4 is
begin
    y <= "0000" when en = '0' else
         "0001" when a = "00" else
         "0010" when a = "01" else
         "0100" when a = "10" else
         "1000";
end architecture;
```

## Priority encoder

```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity priority4 is
    port (d     : in  std_logic_vector(3 downto 0);
          a     : out std_logic_vector(1 downto 0);
          valid : out std_logic);
end entity;

architecture rtl of priority4 is
begin
    a <= "11" when d(3) = '1' else
         "10" when d(2) = '1' else
         "01" when d(1) = '1' else
         "00";
    valid <= d(3) or d(2) or d(1) or d(0);
end architecture;
```

## BCD to seven-segment decoder

```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity bcd7seg is
    port (bcd : in  std_logic_vector(3 downto 0);
          seg : out std_logic_vector(6 downto 0));
end entity;

architecture rtl of bcd7seg is
begin
    with bcd select              -- segments a b c d e f g, 1 = lit
        seg <= "1111110" when "0000",
               "0110000" when "0001",
               "1101101" when "0010",
               "1111001" when "0011",
               "0110011" when "0100",
               "1011011" when "0101",
               "1011111" when "0110",
               "1110000" when "0111",
               "1111111" when "1000",
               "1111011" when "1001",
               "0000000" when others;
end architecture;
```

## Thermometer decoder

```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity thermo is
    port (b : in  std_logic_vector(1 downto 0);
          t : out std_logic_vector(2 downto 0));
end entity;

architecture rtl of thermo is
begin
    t(0) <= b(1) or b(0);
    t(1) <= b(1);
    t(2) <= b(1) and b(0);
end architecture;
```

## Even parity

```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity parity4 is
    port (d : in  std_logic_vector(3 downto 0);
          p : out std_logic);
end entity;

architecture rtl of parity4 is
begin
    p <= d(3) xor d(2) xor d(1) xor d(0);
end architecture;
```

## Adder and subtractor

```vhdl
library ieee;
use ieee.std_logic_1164.all;
use ieee.numeric_std.all;

entity addsub4 is
    port (a, b           : in  std_logic_vector(3 downto 0);
          sub            : in  std_logic;
          s              : out std_logic_vector(3 downto 0);
          cout, overflow : out std_logic);
end entity;

architecture rtl of addsub4 is
    signal bx    : std_logic_vector(3 downto 0);
    signal total : unsigned(4 downto 0);
begin
    bx <= b xor (3 downto 0 => sub);
    total <= unsigned('0' & a) + unsigned('0' & bx) + unsigned'("" & sub);
    s    <= std_logic_vector(total(3 downto 0));
    cout <= total(4);
    overflow <= (a(3) xnor bx(3)) and (total(3) xor a(3));
end architecture;
```

## D flip-flop with reset

```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity dff is
    port (clk, reset, d : in  std_logic;
          q             : out std_logic);
end entity;

architecture rtl of dff is
begin
    process (clk) begin
        if rising_edge(clk) then
            if reset = '1' then q <= '0';
            else                q <= d;
            end if;
        end if;
    end process;
end architecture;
```


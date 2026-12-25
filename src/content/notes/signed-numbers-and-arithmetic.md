---
title: "Signed numbers and arithmetic circuits"
topic: "Digital logic"
order: 8
summary: "Octal, BCD, sign and magnitude, one’s and two’s complement, adding, subtracting, overflow and the adder-subtractor."
date: 2026-12-25
draft: false
---

**Read first:** [number systems](/notes/number-systems-and-boolean-algebra/) and [adders](/notes/adders-and-building-blocks/).

## Octal and decimal

Octal is base 8. From octal, add place values: 31 in octal = 3 × 8 + 1 = 25. To octal, divide by 8 and read the remainders from bottom to top: 157 gives remainders 5, 3, 2, so it is 235 in octal.

## Binary coded decimal (BCD)

BCD (binary coded decimal) stores each **decimal digit** in its own 4 bits. 59 is 0101 1001 in BCD, but 111011 in plain binary. The patterns 1010 to 1111 are never used, so they make handy don't cares on a K-map (Karnaugh map). BCD suits displays, clocks and money.

**BCD addition:** add two digits in binary. If the result is over 9, or there is a carry, add 6 (0110) to skip over the six unused codes.

$$
5+8: \; 0101+1000 = 1101, \quad 1101+0110 = 1\,0011 \;(\text{digit 3, carry 1: } 13)
$$

For parity, see [adders, overflow and parity](/notes/adders-and-building-blocks/). For selectors, see [multiplexers](/notes/multiplexers-decoders-and-thermometer-code/).

## Adding unsigned numbers

Add column by column, carrying like in decimal. 13 + 9:

$$
1101 + 1001 = 10110 \;(22)
$$

Each column is a full adder:

$$
S = \overline{A}\,\overline{B}C + \overline{A}B\overline{C} + A\overline{B}\,\overline{C} + ABC \qquad C_{out} = AB + AC + BC
$$

Chaining them gives a ripple carry adder.

## Signed numbers

The top bit shows the sign. There are three common ways, shown for 4 bits:

| Bits | Unsigned | Sign and magnitude | One’s complement | Two’s complement |
| --- | --- | --- | --- | --- |
| 0000 | 0 | 0 | 0 | 0 |
| 0001 | 1 | 1 | 1 | 1 |
| 0010 | 2 | 2 | 2 | 2 |
| 0011 | 3 | 3 | 3 | 3 |
| 0100 | 4 | 4 | 4 | 4 |
| 0101 | 5 | 5 | 5 | 5 |
| 0110 | 6 | 6 | 6 | 6 |
| 0111 | 7 | 7 | 7 | 7 |
| 1000 | 8 | −0 | −7 | −8 |
| 1001 | 9 | −1 | −6 | −7 |
| 1010 | 10 | −2 | −5 | −6 |
| 1011 | 11 | −3 | −4 | −5 |
| 1100 | 12 | −4 | −3 | −4 |
| 1101 | 13 | −5 | −2 | −3 |
| 1110 | 14 | −6 | −1 | −2 |
| 1111 | 15 | −7 | −0 | −1 |

- **Sign and magnitude:** one bit for the sign, then the size. Easy to read, awkward to add.
- **One's complement:** to make a negative, flip every bit. It has two zeros.
- **Two's complement:** flip every bit and add 1. It has one zero, and the same adder works for signed and unsigned numbers. This is what computers normally use.

## One's complement addition

Add, then take any carry out and add it back into the lowest bit (**end-around carry**).

$$
(-5)+(-2): \; 1010+1101 = 1\,0111 \;\to\; 0111+1 = 1000 \;(-7)
$$

## Two's complement addition and subtraction

Add and simply drop the carry out.

$$
5+(-2): \; 0101+1110 = 1\,0011 \;\to\; 0011 \;(3)
$$

To subtract, add the two's complement:

$$
3-5: \; 0011+1011 = 1110 \;(-2)
$$

## Adder and subtractor unit

One circuit does both. Each B bit goes through an XOR (exclusive OR) with a control bit Sub, and Sub is also the first carry in. When Sub = 1, B is flipped and 1 is added, which gives its two's complement.

<figure class="diagram"><svg viewBox="0 0 640 230" role="img" aria-label="Four bit adder and subtractor: XOR gates invert B and Sub feeds the first carry"><path d="M40 30H590" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><text x="34" y="35" text-anchor="end" style="fill:var(--accent-2);font-size:14px">Sub</text><rect x="480" y="120" width="80" height="55" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="520" y="152" text-anchor="middle" style="fill:var(--text);font-size:14px">FA0</text><rect x="518" y="62" width="44" height="30" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="540" y="82" text-anchor="middle" style="fill:var(--text);font-size:14px">XOR</text><path d="M530 30V62" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><path d="M550 48V62M540 92V120M500 56V120M520 175V200" style="stroke:var(--muted);stroke-width:2;fill:none"/><text x="500" y="50" text-anchor="middle" style="fill:var(--text);font-size:14px">A0</text><text x="556" y="46" text-anchor="start" style="fill:var(--text);font-size:14px">B0</text><text x="520" y="217" text-anchor="middle" style="fill:var(--text);font-size:14px">S0</text><path d="M480 147H430" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="455" y="140" text-anchor="middle" style="fill:var(--text);font-size:12px">C1</text><rect x="350" y="120" width="80" height="55" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="390" y="152" text-anchor="middle" style="fill:var(--text);font-size:14px">FA1</text><rect x="388" y="62" width="44" height="30" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="410" y="82" text-anchor="middle" style="fill:var(--text);font-size:14px">XOR</text><path d="M400 30V62" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><path d="M420 48V62M410 92V120M370 56V120M390 175V200" style="stroke:var(--muted);stroke-width:2;fill:none"/><text x="370" y="50" text-anchor="middle" style="fill:var(--text);font-size:14px">A1</text><text x="426" y="46" text-anchor="start" style="fill:var(--text);font-size:14px">B1</text><text x="390" y="217" text-anchor="middle" style="fill:var(--text);font-size:14px">S1</text><path d="M350 147H300" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="325" y="140" text-anchor="middle" style="fill:var(--text);font-size:12px">C2</text><rect x="220" y="120" width="80" height="55" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="260" y="152" text-anchor="middle" style="fill:var(--text);font-size:14px">FA2</text><rect x="258" y="62" width="44" height="30" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="280" y="82" text-anchor="middle" style="fill:var(--text);font-size:14px">XOR</text><path d="M270 30V62" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><path d="M290 48V62M280 92V120M240 56V120M260 175V200" style="stroke:var(--muted);stroke-width:2;fill:none"/><text x="240" y="50" text-anchor="middle" style="fill:var(--text);font-size:14px">A2</text><text x="296" y="46" text-anchor="start" style="fill:var(--text);font-size:14px">B2</text><text x="260" y="217" text-anchor="middle" style="fill:var(--text);font-size:14px">S2</text><path d="M220 147H170" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="195" y="140" text-anchor="middle" style="fill:var(--text);font-size:12px">C3</text><rect x="90" y="120" width="80" height="55" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="130" y="152" text-anchor="middle" style="fill:var(--text);font-size:14px">FA3</text><rect x="128" y="62" width="44" height="30" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="150" y="82" text-anchor="middle" style="fill:var(--text);font-size:14px">XOR</text><path d="M140 30V62" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><path d="M160 48V62M150 92V120M110 56V120M130 175V200" style="stroke:var(--muted);stroke-width:2;fill:none"/><text x="110" y="50" text-anchor="middle" style="fill:var(--text);font-size:14px">A3</text><text x="166" y="46" text-anchor="start" style="fill:var(--text);font-size:14px">B3</text><text x="130" y="217" text-anchor="middle" style="fill:var(--text);font-size:14px">S3</text><path d="M90 147H40" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="65" y="140" text-anchor="middle" style="fill:var(--text);font-size:12px">C4</text><path d="M590 30V147H560" style="stroke:var(--accent-2);stroke-width:2;fill:none"/><text x="596" y="140" text-anchor="start" style="fill:var(--text);font-size:12px">C0</text></svg></figure>

## Arithmetic overflow

In two's complement the result can be too big or too small to fit: V = C4 XOR C3 for 4 bits. It can only happen when the two numbers being added have the same sign.

$$
7+1: \; 0111+0001 = 1000 \;(\text{reads as } -8)
$$

## Designing it with CAD tools

In HDL (hardware description language) you can just write + and let the software pick the adder. On an FPGA (field programmable gate array) it often uses built-in fast carry hardware. N sets the width.

```verilog
module addsub #(parameter N = 4)
    (input  wire [N-1:0] a, b,
     input  wire         sub,            // 0: a + b, 1: a - b
     output wire [N-1:0] s,
     output wire         cout, overflow);
    wire [N-1:0] bx = b ^ {N{sub}};      // invert b when subtracting
    assign {cout, s} = a + bx + sub;     // the + 1 of two's complement
    assign overflow  = (a[N-1] == bx[N-1]) && (s[N-1] != a[N-1]);
endmodule
```

Test the edge cases (largest, smallest, zero and overflow) in a simulator, then check the timing.

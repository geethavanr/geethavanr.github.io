---
title: "How computers store data"
topic: "Introduction to programming"
order: 2
summary: "Bits, bytes, words and addresses, binary and hexadecimal, floating point and ASCII."
date: 2026-12-25
draft: false
---

**Read first:** [computers and their parts](/notes/computers-and-how-they-work/).

Inside a computer everything is zeros and ones.

> There are 10 types of people in the world: those who understand binary and those who don't.

The joke works because 10 in binary is 2 in decimal.

## Bits, bytes and words

| Term | Meaning |
| --- | --- |
| Bit | One binary digit, 0 or 1 |
| Byte | 8 bits, enough for one ASCII character |
| Word | The width of a register, set by the processor: commonly 32 or 64 bits |

## Memory cells and addresses

Memory is a long row of cells, usually one byte each. Every cell has a number, its **address**. A value bigger than a byte uses neighbouring cells.

| Value | Typical size |
| --- | --- |
| Character | 1 byte |
| Integer | 4 bytes |
| Single precision floating point | 4 bytes |
| Double precision floating point | 8 bytes |

## Unsigned integers

Each place is a power of 2.

| Place value | 8 | 4 | 2 | 1 | Total |
| --- | --- | --- | --- | --- | --- |
| Bits 1101 | 1 | 1 | 0 | 1 | 8 + 4 + 1 = 13 |

**Whole number to binary:** keep dividing by 2, then read the remainders from last to first. 25 gives remainders 1, 0, 0, 1, 1, so it is 11001.

**Hexadecimal** is base 16, using 0 to 9 then A to F. One hex digit is 4 bits, so 1101 1001 is D9. More practice is on the [number systems](/notes/number-systems-and-boolean-algebra/) page, and negative numbers are on the [signed numbers](/notes/signed-numbers-and-arithmetic/) page.

## Real numbers: floating point

After the point, the places are worth 1/2, 1/4, 1/8 and so on: 13.625 is 1101.101. A **floating point** number stores it like scientific notation, 1.101101 × 2³, in three parts.

| Format | Sign | Exponent | Fraction |
| --- | --- | --- | --- |
| Single (32 bits) | 1 | 8 | 23 |
| Double (64 bits) | 1 | 11 | 52 |

Many decimals, such as 0.1, cannot be stored exactly. That is why a computer says 0.1 + 0.2 is 0.30000000000000004 (in double precision, the usual 64-bit format).

## Characters and ASCII

**ASCII** (American Standard Code for Information Interchange) gives each character a number.

| Character | Decimal | Binary | Hex |
| --- | --- | --- | --- |
| space | 32 | 0010 0000 | 20 |
| 0 | 48 | 0011 0000 | 30 |
| A | 65 | 0100 0001 | 41 |
| a | 97 | 0110 0001 | 61 |

Letters and digits are numbered in order, so B is 66 and '7' is 48 + 7 = 55. A lowercase letter is its capital plus 32. To decode, go backwards: 72, 105 is "Hi". The character '7' is not the number 7.

Next: [algorithms and problem solving](/notes/algorithms-and-problem-solving/).

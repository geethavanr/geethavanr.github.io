---
title: "Algorithms and problem solving"
topic: "Introduction to programming"
order: 3
summary: "The three building blocks (in order, repeat and choose), the steps for solving a problem, and the main kinds of algorithms."
date: 2026-12-25
draft: false
---

**Read first:** [computers and their parts](/notes/computers-and-how-they-work/).

An **algorithm** is a list of steps that solves a problem. You need to work out the steps before you can write the program.

## The three building blocks

**Sequence:** do steps in order. Baking bread:

1. Add the dry ingredients.
2. Mix.
3. Add water.
4. Knead.
5. Let it rise.
6. Bake.

**Repetition:** repeat steps while something is true. Washing dishes:

```text
stack dishes by the sink
fill the sink with hot soapy water
while there are more dishes
    get a dish from the counter
    wash the dish
    put it in the drain rack
wipe off the counter
rinse out the sink
```

<figure class="diagram"><svg viewBox="0 0 640 220" role="img" aria-label="Flowchart of washing dishes: repeat while there are more dishes"><rect x="240" y="10" width="160" height="36" rx="6" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="320" y="33" text-anchor="middle" style="fill:var(--text);font-size:13px">fill the sink</text><path d="M320 46L320 66M324 58L320 66L316 58" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M320 66L410 102L320 138L230 102Z" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="320" y="107" text-anchor="middle" style="fill:var(--text);font-size:13px">more dishes?</text><path d="M320 138L320 170M324 162L320 170L316 162" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="334" y="158" text-anchor="start" style="fill:12;font-size:14px">yes</text><rect x="220" y="170" width="200" height="36" rx="6" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="320" y="193" text-anchor="middle" style="fill:var(--text);font-size:13px">wash one dish, rack it</text><path d="M220 188H150V102" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M150 102L230 102M222 98L230 102L222 106" style="stroke:var(--text);stroke-width:2;fill:none"/><path d="M410 102L470 102M462 98L470 102L462 106" style="stroke:var(--text);stroke-width:2;fill:none"/><text x="440" y="94" text-anchor="middle" style="fill:var(--text);font-size:12px">no</text><rect x="470" y="84" width="150" height="36" rx="6" style="fill:var(--surface);stroke:var(--accent-2);stroke-width:2"/><text x="545" y="107" text-anchor="middle" style="fill:var(--text);font-size:13px">wipe counter</text></svg></figure>

**Decision:** choose what to do. Sorting the mail:

```text
get a piece of mail from the mailbox
if it is personal
    read it now
else if it is a magazine
    put it in the magazine stack
else if it is a bill
    pay it
else if it is junk mail
    throw it away
```

Every algorithm can be built from these three. The indented, everyday-English style above is called **pseudocode**.

## A good algorithm

A good algorithm has clear steps, takes known inputs, gives the right output and always finishes.

## Solving a problem with a program

1. **Define** the problem.
2. **Analyze** it: what are the inputs, outputs and limits?
3. **Design** a solution: write the algorithm.
4. **Implement** it in a programming language.
5. **Test** it, including unusual inputs.
6. **Update and maintain** it.

## Programming languages

| Level | Example | Note |
| --- | --- | --- |
| Machine code | 0s and 1s | what the processor runs |
| Assembly | ADD, MOV | names for machine instructions, specific to a processor |
| High level | C, Python, Java | closer to human language, translated by another program (a compiler or interpreter) |

## Types of algorithms

| Type | Idea | Example |
| --- | --- | --- |
| Brute force | Try every possibility | Try each 4-digit PIN from 0000 up |
| Divide and conquer | Split into smaller problems and combine | Binary search, merge sort |
| Greedy | Take the choice that looks best at each step | Making change with the largest coin first |
| Dynamic programming | Save answers to overlapping subproblems | Fewest coins for any coin set |
| Recursive | A function solves a smaller copy of the problem by calling itself | Factorial: n! = n × (n − 1)! |
| Backtracking | Try a choice, undo it at a dead end | Solving a maze or a Sudoku |
| Randomized | Use random choices | Quicksort with a random pivot |

These overlap: binary search is divide and conquer, and it can also be written with recursion.

**Greedy is not always best.** With coins 1, 3 and 4, making 6 the greedy way gives 4 + 1 + 1, which is three coins. The best is 3 + 3. **Dynamic programming** finds it.

## Worked example: binary search

To find a number in a sorted list, check the middle. Then throw away the half that cannot have it. A million items take at most 20 checks. This program uses [C](/notes/c-basics/), so come back to it after the next pages.

```c
#include <stdio.h>

/* Look for target in a sorted array. Returns its position, or -1. */
int binary_search(const int a[], int n, int target) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (a[mid] == target) {
            return mid;
        }
        if (a[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return -1;
}

int main(void) {
    int a[] = {3, 7, 12, 19, 25, 31, 44};
    printf("%d\n", binary_search(a, 7, 25));
    return 0;
}
```

It prints `4`, the position of 25 counting from 0.

Next: [C basics](/notes/c-basics/).

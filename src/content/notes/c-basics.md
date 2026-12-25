---
title: "C basics: your first programs"
topic: "Introduction to programming"
order: 4
summary: "What a program is, how to compile it, include and define, variables, input and output, decisions and loops."
date: 2026-12-25
draft: false
---

A **program** is a list of instructions for the computer. C is a small language that stays close to how the hardware works. 

**Read first:** [algorithms and problem solving](/notes/algorithms-and-problem-solving/).

## Your first program

```c
#include <stdio.h>

int main(void) {
    printf("Hello, world\n");
    return 0;
}
```

- `#include <stdio.h>` brings in the standard input and output functions, such as `printf`.
- `main` is where the program starts.
- `\n` ends the line, and `;` ends a statement.
- `return 0` reports that the program succeeded.

## Compile and run

A **compiler** turns your text into instructions the processor can run.

```bash
gcc -Wall hello.c -o hello
./hello
```

`-Wall` turns on many useful warnings. Read them: they usually point at real mistakes.

## `#include` and `#define`

Lines starting with `#` are handled by the **preprocessor**, which edits the text before compiling. `#include` pastes in a header file. `#define` replaces a name with text.

```c
#include <stdio.h>

#define PI 3.14159
#define SQUARE(x) ((x) * (x))

int main(void) {
    double r = 2.0;
    printf("area = %.2f\n", PI * SQUARE(r));
    return 0;
}
```

This prints `area = 12.57`. A `#define` has no `=` and no `;`. Keep the brackets in macros: without them, `SQUARE(1 + 2)` would expand to `1 + 2 * 1 + 2`, which is 5 instead of 9.

## Variables and types

A variable is a named box in memory. Its type says what fits in it.

| Type | Holds | `printf` format |
| --- | --- | --- |
| `int` | whole numbers | `%d` |
| `double` | numbers with decimals | `%f` |
| `char` | one character | `%c` |

Dividing two integers drops the fraction: `7 / 2` is 3, while `7 / 2.0` is 3.5. `7 % 2` is the remainder, 1.

## Input

```c
#include <stdio.h>

int main(void) {
    int n;
    printf("Enter a number: ");
    if (scanf("%d", &n) != 1) {
        return 1;               /* not a number */
    }
    printf("%d is %s\n", n, n % 2 == 0 ? "even" : "odd");
    return 0;
}
```

`&n` means "the address of n", so `scanf` knows where to store the value. `a ? b : c` picks b when a is true and c otherwise.

## Decisions and loops

```c
#include <stdio.h>

int main(void) {
    int sum = 0;
    for (int i = 1; i <= 100; i++) {
        sum += i;               /* same as sum = sum + i */
    }

    if (sum > 5000) {
        printf("%d is big\n", sum);
    } else {
        printf("%d is small\n", sum);
    }
    return 0;
}
```

This prints `5050 is big`. A `while (condition)` loop repeats as long as the condition is true. Note that `=` stores a value and `==` compares two.

Next: [functions, arrays and pointers](/notes/c-functions-arrays-pointers/).

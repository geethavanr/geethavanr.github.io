---
title: "C: functions, arrays and pointers"
topic: "Introduction to programming"
order: 5
summary: "Splitting a program into functions, storing lists and text, and what a pointer is."
date: 2026-12-25
draft: false
---

**Read first:** [C basics](/notes/c-basics/).

## Functions

A **function** is a named piece of code that takes inputs and can give back a result. C gives the function a copy of each input.

```c
#include <stdio.h>

int add(int a, int b) {
    return a + b;
}

int main(void) {
    printf("%d\n", add(2, 3));
    return 0;
}
```

## Arrays and text

An **array** is a row of values of the same type, numbered from 0. Text in C is an array of characters (`char`) that ends with a zero byte, `'\0'`.

```c
#include <stdio.h>
#include <string.h>

int main(void) {
    int marks[4] = {70, 85, 90, 75};
    int total = 0;
    for (int i = 0; i < 4; i++) {
        total += marks[i];
    }
    printf("average = %d\n", total / 4);

    char name[] = "Ada";
    printf("%s has %zu letters\n", name, strlen(name));
    return 0;
}
```

C does not check where an array ends. Reading or writing `marks[4]` here is a bug, even if the program seems to work.

## Pointers

A **pointer** is a variable that holds an address (a location in memory). `&x` gets the address of x, and `*p` means the value stored at the address in p. If you pass a pointer to a function, it can change your original variable.

```c
#include <stdio.h>

void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main(void) {
    int x = 1, y = 2;
    swap(&x, &y);
    printf("%d %d\n", x, y);
    return 0;
}
```

This prints `2 1`. When you pass an array to a function, it only gets the address of the first item, so pass the length too.

## Structs

A `struct` groups related values together under one name.

```c
#include <stdio.h>

struct point {
    int x;
    int y;
};

int main(void) {
    struct point p = {3, 4};
    printf("%d\n", p.x * p.x + p.y * p.y);
    return 0;
}
```

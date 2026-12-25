---
title: "Linear algebra basics"
topic: "Linear algebra"
order: 1
summary: "A matrix is a machine that changes vectors: it can stretch, turn, slant or flatten them."
date: 2026-12-25
draft: false
---

**Read first:** [functions](/notes/functions-refresher/).

A matrix is a machine that changes vectors: it can stretch, turn, slant or flatten them.

## Start with vectors

A vector has a size and a direction. We write it as a list of numbers. To add two vectors, add the numbers in matching places. To scale one, multiply every number.

- **Length:** (3, 4) has length √(9 + 16) = 5, so its unit vector is (0.6, 0.8).
- **Cross product (3D):** gives a new vector at right angles to both. Its length is the area of the slanted box (parallelogram) they make.
- **Linear combination:** scale some vectors and add them. Everything you can make this way is called their **span**.
- **Independence:** no vector in the group can be made from the others.

## Then matrices

An m × n matrix has m rows and n columns. To multiply AB, the columns of A must match the rows of B. Order matters: AB is usually not BA.

The **transpose** turns rows into columns. The **identity** matrix I leaves a vector unchanged. A 2 × 2 matrix has an inverse (a matrix that undoes it) when ad - bc is not 0:

$$
\begin{bmatrix}a & b\\ c & d\end{bmatrix}^{-1} = \frac{1}{ad-bc}\begin{bmatrix}d & -b\\ -c & a\end{bmatrix}
$$

## Products and determinants

- **Dot product:** a · b = |a||b| cos θ. If neither vector is zero, a result of 0 means they are at right angles.
- **Matrix times vector:** a mix of the matrix’s columns, using the vector’s numbers as the amounts.
- **Determinant of 2×2:** ad - bc. It tells you how much areas get scaled. If it is 0, there is no inverse.

<figure class="diagram"><svg viewBox="0 0 760 340" role="img" aria-label="A matrix turns the unit square into a parallelogram" font-size="13"><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">A matrix turns the unit square into a parallelogram</text><path d="M200 300H560M260 320V60" fill="none" style="stroke:var(--muted)"></path><path d="M260 300L380 240L440 120L320 180Z" fill-opacity="0.18" stroke-width="2" style="fill:var(--accent-2);stroke:var(--accent-2)"></path><path d="M260 300H320V240H260Z" fill="none" stroke-width="1.5" style="stroke:var(--text)"></path><text x="330" y="290" style="fill:var(--text)">area 1</text><text x="452" y="124" style="fill:var(--text)">area 3 = determinant</text><text x="500" y="220" style="fill:var(--text)">rows (2, 1) and (1, 2)</text></svg></figure>

## Solving a system

For 2x + y = 5 and x - y = 1, add the equations to get 3x = 6. So x = 2 and y = 1.

## Row echelon form

**Row echelon form** is a staircase shape. Rows of all zeros go at the bottom. Each row’s first nonzero number (its **pivot**) is further right than the one above. In **reduced** form, every pivot is also 1 and the rest of its column is 0.

You may swap rows, multiply a row by a nonzero number, or add a multiple of one row to another.

### Worked example

Solve x + y + z = 6, 2x + 3y + z = 11 and x - y + 2z = 5.

$$
\left[\begin{array}{ccc|c}1&1&1&6\\2&3&1&11\\1&-1&2&5\end{array}\right] \to \left[\begin{array}{ccc|c}1&1&1&6\\0&1&-1&-1\\0&-2&1&-1\end{array}\right] \to \left[\begin{array}{ccc|c}1&1&1&6\\0&1&-1&-1\\0&0&-1&-3\end{array}\right]
$$

The steps are R2 - 2R1 and R3 - R1, then R3 + 2R2. Then solve from the bottom row up: z = 3, y = 2, x = 1.

## Rank, nullity and trace

- **Rank:** the number of pivots. It counts how many rows (or columns) give new information.
- **Nullity:** number of columns minus rank.
- **Solutions of Ax = b:** there are none if adding b to the matrix raises the rank. If not, there is one answer when the rank equals the number of unknowns, and endless answers when it is lower.
- **Trace:** add up the diagonal of a square matrix. It also equals the sum of the eigenvalues (counting repeats). The determinant equals their product.

## Eigenvalues

An **eigenvector** is a vector the matrix only stretches or flips, without turning it off its line: Av = λv. The number λ is the **eigenvalue**. To have such a v that is not zero, this must be true:

$$
\det(A - \lambda I) = 0
$$

For A with rows (2, 1) and (1, 2), (2 - λ)² - 1 = 0, so λ = 3 along (1, 1) and λ = 1 along (1, -1).

## Fun fact

The Chinese text The Nine Chapters solved linear systems by elimination about 2,000 years ago.

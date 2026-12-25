---
title: "Linear algebra basics"
topic: "Linear algebra"
order: 1
summary: "A matrix is a machine that transforms vectors: it can stretch, rotate, shear or flatten space."
date: 2026-12-25
draft: false
---

**Read first:** [functions](/notes/functions-refresher/).

A matrix is a machine that transforms vectors: it can stretch, rotate, shear or flatten space.

## Start with vectors

A vector has size and direction, written as a list of components. Add them component by component, and scale them by multiplying each component.

- **Length:** (3, 4) has length √(9 + 16) = 5, so its unit vector is (0.6, 0.8).
- **Cross product (3D):** gives a vector perpendicular to both, with length equal to the parallelogram’s area.
- **Linear combination:** scaled vectors added together. All possible combinations form the span.
- **Independence:** no vector in the set can be built from the others.

## Then matrices

An m × n matrix has m rows and n columns. To multiply AB, the columns of A must match the rows of B. Order matters: AB is usually not BA.

The transpose swaps rows and columns. The identity I leaves a vector unchanged. For a 2 × 2 matrix with ad - bc ≠ 0:

$$
\begin{bmatrix}a & b\\ c & d\end{bmatrix}^{-1} = \frac{1}{ad-bc}\begin{bmatrix}d & -b\\ -c & a\end{bmatrix}
$$

## Products and determinants

- **Dot product:** a · b = |a||b| cos θ; zero means perpendicular for nonzero vectors.
- **Matrix times vector:** a weighted mix of the matrix’s columns.
- **Determinant of 2×2:** ad - bc, the signed area scale factor. Zero means no inverse.

<figure class="diagram"><svg viewBox="0 0 760 340" role="img" aria-label="A matrix turns the unit square into a parallelogram" font-size="13"><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">A matrix turns the unit square into a parallelogram</text><path d="M200 300H560M260 320V60" fill="none" style="stroke:var(--muted)"></path><path d="M260 300L380 240L440 120L320 180Z" fill-opacity="0.18" stroke-width="2" style="fill:var(--accent-2);stroke:var(--accent-2)"></path><path d="M260 300H320V240H260Z" fill="none" stroke-width="1.5" style="stroke:var(--text)"></path><text x="330" y="290" style="fill:var(--text)">area 1</text><text x="452" y="124" style="fill:var(--text)">area 3 = determinant</text><text x="500" y="220" style="fill:var(--text)">rows (2, 1) and (1, 2)</text></svg></figure>

## Solving a system

For 2x + y = 5 and x - y = 1, add the equations to get 3x = 6. So x = 2 and y = 1.

## Row echelon form

A matrix is in row echelon form when zero rows sit at the bottom and each row’s first nonzero entry (its pivot) is to the right of the pivot above. Reduced form also makes every pivot 1 and clears the rest of its column.

You may swap rows, multiply a row by a nonzero number, or add a multiple of one row to another.

### Worked example

Solve x + y + z = 6, 2x + 3y + z = 11 and x - y + 2z = 5.

$$
\left[\begin{array}{ccc|c}1&1&1&6\\2&3&1&11\\1&-1&2&5\end{array}\right] \to \left[\begin{array}{ccc|c}1&1&1&6\\0&1&-1&-1\\0&-2&1&-1\end{array}\right] \to \left[\begin{array}{ccc|c}1&1&1&6\\0&1&-1&-1\\0&0&-1&-3\end{array}\right]
$$

The steps are R2 - 2R1 and R3 - R1, then R3 + 2R2. Back-substitute: z = 3, y = 2, x = 1.

## Rank, nullity and trace

- **Rank:** the number of pivots, which is the number of independent rows or columns.
- **Nullity:** number of columns minus rank.
- **Solutions of Ax = b:** none if adding b raises the rank. Otherwise one if the rank equals the number of unknowns, and infinitely many if it is lower.
- **Trace:** the sum of the diagonal of a square matrix. It equals the sum of the eigenvalues, counted with multiplicity, and the determinant equals their product.

## Eigenvalues

An eigenvector keeps its line under the transformation: Av = λv. For a nonzero v to satisfy (A - λI)v = 0, the matrix must be singular:

$$
\det(A - \lambda I) = 0
$$

For A with rows (2, 1) and (1, 2), (2 - λ)² - 1 = 0, so λ = 3 along (1, 1) and λ = 1 along (1, -1).

## Fun fact

The Chinese text The Nine Chapters solved linear systems by elimination about 2,000 years ago.

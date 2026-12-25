---
title: "Trig identities: derive them on the spot"
topic: "Introductory calculus"
order: 2
summary: "Remember a few key formulas, then work out the rest when you need them."
date: 2026-12-25
draft: false
---

**Read first:** [functions](/notes/functions-refresher/).

Remember a few key formulas, then work out the rest when you need them.

## Know these by heart

The Pythagorean identity:

$$
\sin^2 x + \cos^2 x = 1
$$

<figure class="diagram"><svg viewBox="0 0 760 360" role="img" aria-label="On the unit circle the identity is just Pythagoras" font-size="13"><text x="24" y="28" font-size="15" font-weight="600" style="fill:var(--text)">On the unit circle the identity is just Pythagoras</text><g fill="none" style="stroke:var(--muted)"><circle cx="380" cy="200" r="130"></circle><path d="M230 200H530M380 345V50"></path></g><g><path d="M380 200H486.5V125.4Z" fill-opacity="0.15" stroke-width="2" style="fill:var(--accent-2);stroke:var(--accent-2)"></path></g><circle cx="486.5" cy="125.4" r="4" style="fill:var(--text)"></circle><text x="425" y="152" text-anchor="end" style="fill:var(--text)">1</text><text x="408" y="194" style="fill:var(--text)">x</text><text x="433" y="218" text-anchor="middle" style="fill:var(--text)">cos x</text><text x="494" y="168" style="fill:var(--text)">sin x</text></svg></figure>

The angle sum and difference identities:

$$
\begin{aligned}
\sin(A+B) &= \sin A\cos B + \sin B\cos A \\
\sin(A-B) &= \sin A\cos B - \sin B\cos A \\
\cos(A+B) &= \cos A\cos B - \sin A\sin B \\
\cos(A-B) &= \cos A\cos B + \sin A\sin B
\end{aligned}
$$

- **Sine** mixes sin with cos, and keeps the sign. A minus inside the bracket means a minus outside.
- **Cosine** pairs cos with cos and sin with sin, and flips the sign. A plus inside gives a minus outside, and a minus inside gives a plus.

## Derive: tan and cot identities

The other three functions are flips: sec x = 1/cos x, csc x = 1/sin x and cot x = cos x / sin x.

Start from the Pythagorean identity every time.

**Divide every term by cos²x** to get the tan and sec form:

$$
\frac{\sin^2 x}{\cos^2 x} + \frac{\cos^2 x}{\cos^2 x} = \frac{1}{\cos^2 x} \quad\Rightarrow\quad \tan^2 x + 1 = \sec^2 x
$$

**Divide every term by sin²x** to get the cot and csc form:

$$
\frac{\sin^2 x}{\sin^2 x} + \frac{\cos^2 x}{\sin^2 x} = \frac{1}{\sin^2 x} \quad\Rightarrow\quad 1 + \cot^2 x = \csc^2 x
$$

## Derive: double angle

Set A = B = x in the sum identities.

$$
\begin{aligned}
\sin 2x &= \sin x\cos x + \sin x\cos x = 2\sin x\cos x \\
\cos 2x &= \cos x\cos x - \sin x\sin x = \cos^2 x - \sin^2 x
\end{aligned}
$$

Then swap in the Pythagorean identity for the other two cosine forms.

$$
\begin{aligned}
\cos 2x &= (1-\sin^2 x) - \sin^2 x = 1 - 2\sin^2 x \\
\cos 2x &= \cos^2 x - (1-\cos^2 x) = 2\cos^2 x - 1
\end{aligned}
$$

### Power-reducing forms

Move the terms around in those last two. This helps when you need to integrate sin²x or cos²x.

$$
\sin^2 x = \frac{1-\cos 2x}{2} \qquad \cos^2 x = \frac{1+\cos 2x}{2}
$$

## On any exam

1. When the exam starts, write the Pythagorean identity and the sum and difference identities at the side of your page.
2. Look at what the question gives you, and what you want to turn it into.
3. See tan, sec, cot or csc squared? Divide the Pythagorean identity by cos²x or sin²x.
4. See 2x inside? Set A = B in a sum formula.
5. Want only sin or only cos? Use the Pythagorean identity to swap one for the other.
6. Need to integrate sin²x or cos²x on its own? Rearrange the cos 2x formula.
7. Test your answer with an easy angle, such as x = 0 or 45°. If the two sides differ, there is a mistake. If they match, it is a good sign but not proof.

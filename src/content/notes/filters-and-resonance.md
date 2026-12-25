---
title: "Filters and resonance"
topic: "Circuits"
order: 15
summary: "Filters and resonance: which frequencies get through a circuit and which are blocked."
date: 2026-12-25
draft: false
---

A signal is made of many frequencies. A filter lets some through and weakens the others.

<figure class="diagram"><svg viewBox="0 0 640 250" role="img" aria-label="Gain against frequency for low-pass, high-pass, band-pass and band-stop filters"><g transform="translate(20,0)"><path d="M20 20V90H180" style="stroke:var(--muted);fill:none"/><path d="M20.0 30.0 L21.6 30.0 L23.2 30.0 L24.8 30.0 L26.4 30.0 L28.0 30.0 L29.6 30.0 L31.2 30.0 L32.8 30.0 L34.4 30.0 L36.0 30.0 L37.6 30.0 L39.2 30.0 L40.8 30.0 L42.4 30.0 L44.0 30.0 L45.6 30.1 L47.2 30.1 L48.8 30.1 L50.4 30.1 L52.0 30.1 L53.6 30.1 L55.2 30.2 L56.8 30.2 L58.4 30.2 L60.0 30.3 L61.6 30.4 L63.2 30.4 L64.8 30.5 L66.4 30.6 L68.0 30.7 L69.6 30.9 L71.2 31.1 L72.8 31.3 L74.4 31.5 L76.0 31.8 L77.6 32.2 L79.2 32.6 L80.8 33.0 L82.4 33.6 L84.0 34.3 L85.6 35.0 L87.2 35.9 L88.8 36.9 L90.4 38.0 L92.0 39.3 L93.6 40.7 L95.2 42.2 L96.8 43.9 L98.4 45.7 L100.0 47.6 L101.6 49.6 L103.2 51.6 L104.8 53.7 L106.4 55.9 L108.0 58.0 L109.6 60.1 L111.2 62.1 L112.8 64.1 L114.4 66.0 L116.0 67.8 L117.6 69.5 L119.2 71.1 L120.8 72.7 L122.4 74.1 L124.0 75.4 L125.6 76.6 L127.2 77.7 L128.8 78.8 L130.4 79.7 L132.0 80.6 L133.6 81.4 L135.2 82.2 L136.8 82.8 L138.4 83.5 L140.0 84.0 L141.6 84.6 L143.2 85.0 L144.8 85.5 L146.4 85.9 L148.0 86.2 L149.6 86.6 L151.2 86.9 L152.8 87.1 L154.4 87.4 L156.0 87.6 L157.6 87.8 L159.2 88.0 L160.8 88.2 L162.4 88.3 L164.0 88.5 L165.6 88.6 L167.2 88.7 L168.8 88.9 L170.4 89.0 L172.0 89.0 L173.6 89.1 L175.2 89.2 L176.8 89.3 L178.4 89.3 L180.0 89.4" style="stroke:var(--accent-2);stroke-width:2.5;fill:none"/><text x="100" y="112" text-anchor="middle" style="fill:var(--text);font-size:14px">low-pass</text></g><g transform="translate(220,0)"><path d="M20 20V90H180" style="stroke:var(--muted);fill:none"/><path d="M20.0 89.4 L21.6 89.3 L23.2 89.3 L24.8 89.2 L26.4 89.1 L28.0 89.0 L29.6 89.0 L31.2 88.9 L32.8 88.7 L34.4 88.6 L36.0 88.5 L37.6 88.3 L39.2 88.2 L40.8 88.0 L42.4 87.8 L44.0 87.6 L45.6 87.4 L47.2 87.1 L48.8 86.9 L50.4 86.6 L52.0 86.2 L53.6 85.9 L55.2 85.5 L56.8 85.0 L58.4 84.6 L60.0 84.0 L61.6 83.5 L63.2 82.8 L64.8 82.2 L66.4 81.4 L68.0 80.6 L69.6 79.7 L71.2 78.8 L72.8 77.7 L74.4 76.6 L76.0 75.4 L77.6 74.1 L79.2 72.7 L80.8 71.1 L82.4 69.5 L84.0 67.8 L85.6 66.0 L87.2 64.1 L88.8 62.1 L90.4 60.1 L92.0 58.0 L93.6 55.9 L95.2 53.7 L96.8 51.6 L98.4 49.6 L100.0 47.6 L101.6 45.7 L103.2 43.9 L104.8 42.2 L106.4 40.7 L108.0 39.3 L109.6 38.0 L111.2 36.9 L112.8 35.9 L114.4 35.0 L116.0 34.3 L117.6 33.6 L119.2 33.0 L120.8 32.6 L122.4 32.2 L124.0 31.8 L125.6 31.5 L127.2 31.3 L128.8 31.1 L130.4 30.9 L132.0 30.7 L133.6 30.6 L135.2 30.5 L136.8 30.4 L138.4 30.4 L140.0 30.3 L141.6 30.2 L143.2 30.2 L144.8 30.2 L146.4 30.1 L148.0 30.1 L149.6 30.1 L151.2 30.1 L152.8 30.1 L154.4 30.1 L156.0 30.0 L157.6 30.0 L159.2 30.0 L160.8 30.0 L162.4 30.0 L164.0 30.0 L165.6 30.0 L167.2 30.0 L168.8 30.0 L170.4 30.0 L172.0 30.0 L173.6 30.0 L175.2 30.0 L176.8 30.0 L178.4 30.0 L180.0 30.0" style="stroke:var(--accent-2);stroke-width:2.5;fill:none"/><text x="100" y="112" text-anchor="middle" style="fill:var(--text);font-size:14px">high-pass</text></g><g transform="translate(420,0)"><path d="M20 20V90H180" style="stroke:var(--muted);fill:none"/><path d="M20.0 89.7 L21.6 89.7 L23.2 89.6 L24.8 89.6 L26.4 89.6 L28.0 89.5 L29.6 89.5 L31.2 89.4 L32.8 89.4 L34.4 89.3 L36.0 89.2 L37.6 89.2 L39.2 89.1 L40.8 89.0 L42.4 88.9 L44.0 88.8 L45.6 88.7 L47.2 88.6 L48.8 88.4 L50.4 88.3 L52.0 88.1 L53.6 87.9 L55.2 87.7 L56.8 87.5 L58.4 87.2 L60.0 87.0 L61.6 86.7 L63.2 86.3 L64.8 86.0 L66.4 85.6 L68.0 85.1 L69.6 84.6 L71.2 84.1 L72.8 83.5 L74.4 82.8 L76.0 82.0 L77.6 81.2 L79.2 80.2 L80.8 79.0 L82.4 77.7 L84.0 76.2 L85.6 74.4 L87.2 72.2 L88.8 69.6 L90.4 66.3 L92.0 62.1 L93.6 56.8 L95.2 50.0 L96.8 41.8 L98.4 33.7 L100.0 30.0 L101.6 33.7 L103.2 41.8 L104.8 50.0 L106.4 56.8 L108.0 62.1 L109.6 66.3 L111.2 69.6 L112.8 72.2 L114.4 74.4 L116.0 76.2 L117.6 77.7 L119.2 79.0 L120.8 80.2 L122.4 81.2 L124.0 82.0 L125.6 82.8 L127.2 83.5 L128.8 84.1 L130.4 84.6 L132.0 85.1 L133.6 85.6 L135.2 86.0 L136.8 86.3 L138.4 86.7 L140.0 87.0 L141.6 87.2 L143.2 87.5 L144.8 87.7 L146.4 87.9 L148.0 88.1 L149.6 88.3 L151.2 88.4 L152.8 88.6 L154.4 88.7 L156.0 88.8 L157.6 88.9 L159.2 89.0 L160.8 89.1 L162.4 89.2 L164.0 89.2 L165.6 89.3 L167.2 89.4 L168.8 89.4 L170.4 89.5 L172.0 89.5 L173.6 89.6 L175.2 89.6 L176.8 89.6 L178.4 89.7 L180.0 89.7" style="stroke:var(--accent-2);stroke-width:2.5;fill:none"/><text x="100" y="112" text-anchor="middle" style="fill:var(--text);font-size:14px">band-pass</text></g><g transform="translate(220,120)"><path d="M20 20V90H180" style="stroke:var(--muted);fill:none"/><path d="M20.0 30.0 L21.6 30.0 L23.2 30.0 L24.8 30.0 L26.4 30.0 L28.0 30.0 L29.6 30.0 L31.2 30.0 L32.8 30.1 L34.4 30.1 L36.0 30.1 L37.6 30.1 L39.2 30.1 L40.8 30.1 L42.4 30.2 L44.0 30.2 L45.6 30.2 L47.2 30.3 L48.8 30.3 L50.4 30.4 L52.0 30.5 L53.6 30.6 L55.2 30.7 L56.8 30.8 L58.4 31.0 L60.0 31.2 L61.6 31.4 L63.2 31.7 L64.8 32.0 L66.4 32.5 L68.0 32.9 L69.6 33.5 L71.2 34.2 L72.8 35.0 L74.4 36.0 L76.0 37.1 L77.6 38.5 L79.2 40.0 L80.8 41.9 L82.4 44.0 L84.0 46.4 L85.6 49.2 L87.2 52.4 L88.8 55.9 L90.4 59.9 L92.0 64.2 L93.6 68.8 L95.2 73.8 L96.8 79.1 L98.4 84.5 L100.0 90.0 L101.6 84.5 L103.2 79.1 L104.8 73.8 L106.4 68.8 L108.0 64.2 L109.6 59.9 L111.2 55.9 L112.8 52.4 L114.4 49.2 L116.0 46.4 L117.6 44.0 L119.2 41.9 L120.8 40.0 L122.4 38.5 L124.0 37.1 L125.6 36.0 L127.2 35.0 L128.8 34.2 L130.4 33.5 L132.0 32.9 L133.6 32.5 L135.2 32.0 L136.8 31.7 L138.4 31.4 L140.0 31.2 L141.6 31.0 L143.2 30.8 L144.8 30.7 L146.4 30.6 L148.0 30.5 L149.6 30.4 L151.2 30.3 L152.8 30.3 L154.4 30.2 L156.0 30.2 L157.6 30.2 L159.2 30.1 L160.8 30.1 L162.4 30.1 L164.0 30.1 L165.6 30.1 L167.2 30.1 L168.8 30.0 L170.4 30.0 L172.0 30.0 L173.6 30.0 L175.2 30.0 L176.8 30.0 L178.4 30.0 L180.0 30.0" style="stroke:var(--accent-2);stroke-width:2.5;fill:none"/><text x="100" y="112" text-anchor="middle" style="fill:var(--text);font-size:14px">band-stop</text></g><text x="40" y="180" style="fill:var(--text);font-size:14px">up: gain</text><text x="40" y="202" style="fill:var(--text);font-size:14px">right: frequency</text></svg></figure>

| Filter | Lets through | Example use |
| --- | --- | --- |
| Low-pass | Low frequencies | Smoothing a noisy sensor |
| High-pass | High frequencies | Removing a DC (direct current) offset |
| Band-pass | A range in the middle | Tuning a radio station |
| Band-stop (notch) | Everything except a range | Removing 60 Hz mains hum |

The **cutoff frequency** is where the gain is 3 dB (decibels) below the frequencies that pass. At that point you get half the power.

**Read first:** [Electronic circuits: AC and phasors](/notes/ac-circuits-and-phasors/), [Frequency domain analysis and Bode plots](/notes/frequency-domain-and-bode-plots/), [Operational amplifiers](/notes/operational-amplifiers/).

## Bandwidth means frequencies here

In everyday networking, bandwidth usually means how fast data moves. In circuits and signals it means the **range of frequencies** that get through, measured in hertz. It is usually measured between the two −3 dB points:

$$
BW = f_{high} - f_{low}
$$

The two meanings are linked: a channel with a wider range of frequencies can carry more data.

## Why they work

A capacitor's impedance is 1/(jωC): huge at low frequency and small at high frequency. An inductor's is jωL, which is the opposite. A filter is a voltage divider, so how much gets through depends on the frequency.

## Passive filters

These are built from only resistors, inductors and capacitors (**passive** filters). They need no power supply, but they cannot add power.

**First-order RC (resistor and capacitor).** Take the output across C for low-pass, or across R for high-pass:

$$
H_{LP} = \frac{1}{1+j\omega RC} \qquad H_{HP} = \frac{j\omega RC}{1+j\omega RC} \qquad f_c = \frac{1}{2\pi RC}
$$

With R = 1.6 kΩ and C = 0.1 μF, the cutoff is about 1 kHz.

**Series RLC (resistor, inductor and capacitor).** Output across R gives band-pass. Output across L and C together gives band-stop.

## Resonance

At the resonant frequency the inductor's and capacitor's effects cancel:

$$
\omega_0 = \frac{1}{\sqrt{LC}}
$$

| | Series RLC | Parallel RLC |
| --- | --- | --- |
| Impedance at ω₀ | Smallest, equal to R | Largest, equal to R |
| Fed by | A voltage source: current peaks | A current source: voltage peaks |
| Quality factor | Q = (1/R)√(L/C) | Q = R√(C/L) |

The bandwidth is ω₀/Q. So a high Q means a narrow, picky filter. These formulas assume perfect parts.

## Active filters

These add an op-amp (**active** filters), so they can make the signal bigger. Adding another stage does not disturb the one before it. No inductors are needed. Their limits are the supply voltages and how fast the op-amp can work.

**First-order low-pass:** an inverting amplifier with C in parallel with Rf, and R1 at the input:

$$
H = -\frac{R_f}{R_1}\cdot\frac{1}{1+j\omega R_fC}
$$

**First-order high-pass:** C in series with R1 at the input, and Rf as feedback:

$$
H = -\frac{R_f}{R_1}\cdot\frac{j\omega R_1C}{1+j\omega R_1C}
$$

**Band-pass:** put a high-pass stage and then a low-pass stage one after the other. The high-pass cutoff should be well below the low-pass cutoff. The gains multiply, and in dB they add.

**Band-stop:** run a low-pass and a high-pass side by side and add their outputs with a summing amplifier. The low-pass cutoff should be well below the high-pass cutoff.

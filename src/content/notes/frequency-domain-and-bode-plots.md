---
title: "Frequency domain analysis and Bode plots"
topic: "Circuits"
order: 14
summary: "How a circuit treats each frequency, shown with Bode plots of size and phase."
date: 2026-12-25
draft: false
---

Instead of watching a circuit over time, ask what it does to a sine wave of each frequency. A linear circuit keeps the frequency the same. It only changes the size and the phase (timing).

**Read first:** [Electronic circuits: AC and phasors](/notes/ac-circuits-and-phasors/), [Complex numbers](/notes/complex-numbers/).

## Transfer function

Replace each part by its impedance, R, jωL or 1/(jωC), then solve with algebra:

$$
H(j\omega) = \frac{V_{out}}{V_{in}}
$$

This works once things have settled, with sine wave inputs. Using s in place of jω (the Laplace method) also covers what happens right after a switch.

## The two Bode plots

$$
\text{magnitude} = 20\log_{10}|H(j\omega)| \text{ dB} \qquad \text{phase} = \angle H(j\omega)
$$

Both plots use a logarithmic frequency axis, where each equal step multiplies the frequency. A **decade** means 10 times the frequency.

## Magnitude plot

<figure class="diagram"><svg viewBox="0 0 640 270" role="img" aria-label="Magnitude Bode plot"><path d="M70 20.0H598" style="stroke:var(--muted);stroke-width:0.5;fill:none"/><text x="62" y="25.0" text-anchor="end" style="fill:var(--text);font-size:14px">20</text><path d="M70 60.0H598" style="stroke:var(--muted);stroke-width:0.5;fill:none"/><text x="62" y="65.0" text-anchor="end" style="fill:var(--text);font-size:14px">0</text><path d="M70 100.0H598" style="stroke:var(--muted);stroke-width:0.5;fill:none"/><text x="62" y="105.0" text-anchor="end" style="fill:var(--text);font-size:14px">-20</text><path d="M70 140.0H598" style="stroke:var(--muted);stroke-width:0.5;fill:none"/><text x="62" y="145.0" text-anchor="end" style="fill:var(--text);font-size:14px">-40</text><path d="M70 180.0H598" style="stroke:var(--muted);stroke-width:0.5;fill:none"/><text x="62" y="185.0" text-anchor="end" style="fill:var(--text);font-size:14px">-60</text><path d="M70 220.0H598" style="stroke:var(--muted);stroke-width:0.5;fill:none"/><text x="62" y="225.0" text-anchor="end" style="fill:var(--text);font-size:14px">-80</text><path d="M70.0 20V220" style="stroke:var(--muted);stroke-width:0.5;fill:none"/><text x="70.0" y="240" text-anchor="middle" style="fill:var(--text);font-size:14px">0.01</text><path d="M202.0 20V220" style="stroke:var(--muted);stroke-width:0.5;fill:none"/><text x="202.0" y="240" text-anchor="middle" style="fill:var(--text);font-size:14px">0.1</text><path d="M334.0 20V220" style="stroke:var(--muted);stroke-width:0.5;fill:none"/><text x="334.0" y="240" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><path d="M466.0 20V220" style="stroke:var(--muted);stroke-width:0.5;fill:none"/><text x="466.0" y="240" text-anchor="middle" style="fill:var(--text);font-size:14px">10</text><path d="M598.0 20V220" style="stroke:var(--muted);stroke-width:0.5;fill:none"/><text x="598.0" y="240" text-anchor="middle" style="fill:var(--text);font-size:14px">100</text><path d="M70.0 60.0 L72.6 60.0 L75.3 60.0 L77.9 60.0 L80.6 60.0 L83.2 60.0 L85.8 60.0 L88.5 60.0 L91.1 60.0 L93.8 60.0 L96.4 60.0 L99.0 60.0 L101.7 60.0 L104.3 60.0 L107.0 60.0 L109.6 60.0 L112.2 60.0 L114.9 60.0 L117.5 60.0 L120.2 60.0 L122.8 60.0 L125.4 60.0 L128.1 60.0 L130.7 60.0 L133.4 60.0 L136.0 60.0 L138.6 60.0 L141.3 60.0 L143.9 60.0 L146.6 60.0 L149.2 60.0 L151.8 60.0 L154.5 60.0 L157.1 60.0 L159.8 60.0 L162.4 60.0 L165.0 60.0 L167.7 60.0 L170.3 60.0 L173.0 60.0 L175.6 60.0 L178.2 60.0 L180.9 60.0 L183.5 60.0 L186.2 60.0 L188.8 60.1 L191.4 60.1 L194.1 60.1 L196.7 60.1 L199.4 60.1 L202.0 60.1 L204.6 60.1 L207.3 60.1 L209.9 60.1 L212.6 60.1 L215.2 60.1 L217.8 60.1 L220.5 60.2 L223.1 60.2 L225.8 60.2 L228.4 60.2 L231.0 60.2 L233.7 60.3 L236.3 60.3 L239.0 60.3 L241.6 60.3 L244.2 60.4 L246.9 60.4 L249.5 60.4 L252.2 60.5 L254.8 60.5 L257.4 60.6 L260.1 60.6 L262.7 60.7 L265.4 60.8 L268.0 60.8 L270.6 60.9 L273.3 61.0 L275.9 61.1 L278.6 61.2 L281.2 61.3 L283.8 61.4 L286.5 61.5 L289.1 61.6 L291.8 61.8 L294.4 61.9 L297.0 62.1 L299.7 62.3 L302.3 62.5 L305.0 62.7 L307.6 62.9 L310.2 63.1 L312.9 63.4 L315.5 63.7 L318.2 63.9 L320.8 64.2 L323.4 64.6 L326.1 64.9 L328.7 65.3 L331.4 65.6 L334.0 66.0 L336.6 66.4 L339.3 66.9 L341.9 67.3 L344.6 67.8 L347.2 68.2 L349.8 68.7 L352.5 69.3 L355.1 69.8 L357.8 70.3 L360.4 70.9 L363.0 71.5 L365.7 72.1 L368.3 72.7 L371.0 73.3 L373.6 73.9 L376.2 74.6 L378.9 75.2 L381.5 75.9 L384.2 76.6 L386.8 77.3 L389.4 78.0 L392.1 78.7 L394.7 79.4 L397.4 80.1 L400.0 80.8 L402.6 81.6 L405.3 82.3 L407.9 83.0 L410.6 83.8 L413.2 84.5 L415.8 85.3 L418.5 86.0 L421.1 86.8 L423.8 87.6 L426.4 88.3 L429.0 89.1 L431.7 89.9 L434.3 90.7 L437.0 91.4 L439.6 92.2 L442.2 93.0 L444.9 93.8 L447.5 94.6 L450.2 95.3 L452.8 96.1 L455.4 96.9 L458.1 97.7 L460.7 98.5 L463.4 99.3 L466.0 100.1 L468.6 100.9 L471.3 101.7 L473.9 102.5 L476.6 103.3 L479.2 104.1 L481.8 104.8 L484.5 105.6 L487.1 106.4 L489.8 107.2 L492.4 108.0 L495.0 108.8 L497.7 109.6 L500.3 110.4 L503.0 111.2 L505.6 112.0 L508.2 112.8 L510.9 113.6 L513.5 114.4 L516.2 115.2 L518.8 116.0 L521.4 116.8 L524.1 117.6 L526.7 118.4 L529.4 119.2 L532.0 120.0 L534.6 120.8 L537.3 121.6 L539.9 122.4 L542.6 123.2 L545.2 124.0 L547.8 124.8 L550.5 125.6 L553.1 126.4 L555.8 127.2 L558.4 128.0 L561.0 128.8 L563.7 129.6 L566.3 130.4 L569.0 131.2 L571.6 132.0 L574.2 132.8 L576.9 133.6 L579.5 134.4 L582.2 135.2 L584.8 136.0 L587.4 136.8 L590.1 137.6 L592.7 138.4 L595.4 139.2 L598.0 140.0" style="stroke:var(--accent-2);stroke-width:2.5;fill:none"/><path d="M70.0 60.0 L72.6 60.0 L75.3 60.0 L77.9 60.0 L80.6 60.0 L83.2 60.0 L85.8 60.0 L88.5 60.0 L91.1 60.0 L93.8 60.0 L96.4 60.0 L99.0 60.0 L101.7 60.0 L104.3 60.0 L107.0 60.0 L109.6 60.0 L112.2 60.0 L114.9 60.0 L117.5 60.0 L120.2 60.0 L122.8 60.0 L125.4 60.0 L128.1 60.0 L130.7 60.0 L133.4 60.0 L136.0 60.0 L138.6 60.0 L141.3 60.0 L143.9 60.0 L146.6 60.0 L149.2 60.0 L151.8 60.0 L154.5 60.0 L157.1 60.0 L159.8 60.0 L162.4 60.0 L165.0 60.0 L167.7 60.0 L170.3 59.9 L173.0 59.9 L175.6 59.9 L178.2 59.9 L180.9 59.9 L183.5 59.9 L186.2 59.9 L188.8 59.9 L191.4 59.9 L194.1 59.9 L196.7 59.9 L199.4 59.8 L202.0 59.8 L204.6 59.8 L207.3 59.8 L209.9 59.8 L212.6 59.8 L215.2 59.7 L217.8 59.7 L220.5 59.7 L223.1 59.7 L225.8 59.6 L228.4 59.6 L231.0 59.5 L233.7 59.5 L236.3 59.4 L239.0 59.4 L241.6 59.3 L244.2 59.3 L246.9 59.2 L249.5 59.1 L252.2 59.0 L254.8 58.9 L257.4 58.8 L260.1 58.7 L262.7 58.6 L265.4 58.4 L268.0 58.3 L270.6 58.1 L273.3 57.9 L275.9 57.7 L278.6 57.5 L281.2 57.2 L283.8 56.9 L286.5 56.6 L289.1 56.2 L291.8 55.8 L294.4 55.4 L297.0 54.9 L299.7 54.3 L302.3 53.7 L305.0 53.0 L307.6 52.2 L310.2 51.3 L312.9 50.2 L315.5 49.1 L318.2 47.8 L320.8 46.3 L323.4 44.7 L326.1 43.1 L328.7 41.6 L331.4 40.8 L334.0 40.9 L336.6 42.4 L339.3 44.8 L341.9 47.9 L344.6 51.1 L347.2 54.3 L349.8 57.4 L352.5 60.3 L355.1 63.0 L357.8 65.7 L360.4 68.2 L363.0 70.6 L365.7 72.9 L368.3 75.1 L371.0 77.3 L373.6 79.4 L376.2 81.4 L378.9 83.4 L381.5 85.4 L384.2 87.3 L386.8 89.2 L389.4 91.1 L392.1 92.9 L394.7 94.7 L397.4 96.5 L400.0 98.3 L402.6 100.0 L405.3 101.8 L407.9 103.5 L410.6 105.2 L413.2 106.9 L415.8 108.6 L418.5 110.3 L421.1 112.0 L423.8 113.7 L426.4 115.3 L429.0 117.0 L431.7 118.6 L434.3 120.3 L437.0 121.9 L439.6 123.6 L442.2 125.2 L444.9 126.9 L447.5 128.5 L450.2 130.1 L452.8 131.7 L455.4 133.4 L458.1 135.0 L460.7 136.6 L463.4 138.2 L466.0 139.8 L468.6 141.4 L471.3 143.1 L473.9 144.7 L476.6 146.3 L479.2 147.9 L481.8 149.5 L484.5 151.1 L487.1 152.7 L489.8 154.3 L492.4 155.9 L495.0 157.5 L497.7 159.1 L500.3 160.8 L503.0 162.4 L505.6 164.0 L508.2 165.6 L510.9 167.2 L513.5 168.8 L516.2 170.4 L518.8 172.0 L521.4 173.6 L524.1 175.2 L526.7 176.8 L529.4 178.4 L532.0 180.0 L534.6 181.6 L537.3 183.2 L539.9 184.8 L542.6 186.4 L545.2 188.0 L547.8 189.6 L550.5 191.2 L553.1 192.8 L555.8 194.4 L558.4 196.0 L561.0 197.6 L563.7 199.2 L566.3 200.8 L569.0 202.4 L571.6 204.0 L574.2 205.6 L576.9 207.2 L579.5 208.8 L582.2 210.4 L584.8 212.0 L587.4 213.6 L590.1 215.2 L592.7 216.8 L595.4 218.4 L598.0 220.0" style="stroke:var(--text);stroke-width:2.5;fill:none"/><text x="334" y="262" text-anchor="middle" style="fill:var(--text);font-size:14px">frequency ω/ω₀ (log scale) · dB · orange: first order · dark: second order, Q = 3</text></svg></figure>

## Phase plot

<figure class="diagram"><svg viewBox="0 0 640 270" role="img" aria-label="Phase Bode plot"><path d="M70 20.0H598" style="stroke:var(--muted);stroke-width:0.5;fill:none"/><text x="62" y="25.0" text-anchor="end" style="fill:var(--text);font-size:14px">0</text><path d="M70 70.0H598" style="stroke:var(--muted);stroke-width:0.5;fill:none"/><text x="62" y="75.0" text-anchor="end" style="fill:var(--text);font-size:14px">-45</text><path d="M70 120.0H598" style="stroke:var(--muted);stroke-width:0.5;fill:none"/><text x="62" y="125.0" text-anchor="end" style="fill:var(--text);font-size:14px">-90</text><path d="M70 170.0H598" style="stroke:var(--muted);stroke-width:0.5;fill:none"/><text x="62" y="175.0" text-anchor="end" style="fill:var(--text);font-size:14px">-135</text><path d="M70 220.0H598" style="stroke:var(--muted);stroke-width:0.5;fill:none"/><text x="62" y="225.0" text-anchor="end" style="fill:var(--text);font-size:14px">-180</text><path d="M70.0 20V220" style="stroke:var(--muted);stroke-width:0.5;fill:none"/><text x="70.0" y="240" text-anchor="middle" style="fill:var(--text);font-size:14px">0.01</text><path d="M202.0 20V220" style="stroke:var(--muted);stroke-width:0.5;fill:none"/><text x="202.0" y="240" text-anchor="middle" style="fill:var(--text);font-size:14px">0.1</text><path d="M334.0 20V220" style="stroke:var(--muted);stroke-width:0.5;fill:none"/><text x="334.0" y="240" text-anchor="middle" style="fill:var(--text);font-size:14px">1</text><path d="M466.0 20V220" style="stroke:var(--muted);stroke-width:0.5;fill:none"/><text x="466.0" y="240" text-anchor="middle" style="fill:var(--text);font-size:14px">10</text><path d="M598.0 20V220" style="stroke:var(--muted);stroke-width:0.5;fill:none"/><text x="598.0" y="240" text-anchor="middle" style="fill:var(--text);font-size:14px">100</text><path d="M70.0 20.6 L72.6 20.7 L75.3 20.7 L77.9 20.7 L80.6 20.8 L83.2 20.8 L85.8 20.8 L88.5 20.9 L91.1 20.9 L93.8 21.0 L96.4 21.0 L99.0 21.1 L101.7 21.1 L104.3 21.2 L107.0 21.2 L109.6 21.3 L112.2 21.3 L114.9 21.4 L117.5 21.5 L120.2 21.5 L122.8 21.6 L125.4 21.7 L128.1 21.8 L130.7 21.8 L133.4 21.9 L136.0 22.0 L138.6 22.1 L141.3 22.2 L143.9 22.3 L146.6 22.4 L149.2 22.5 L151.8 22.7 L154.5 22.8 L157.1 22.9 L159.8 23.0 L162.4 23.2 L165.0 23.3 L167.7 23.5 L170.3 23.7 L173.0 23.8 L175.6 24.0 L178.2 24.2 L180.9 24.4 L183.5 24.6 L186.2 24.8 L188.8 25.0 L191.4 25.3 L194.1 25.5 L196.7 25.8 L199.4 26.1 L202.0 26.3 L204.6 26.6 L207.3 27.0 L209.9 27.3 L212.6 27.6 L215.2 28.0 L217.8 28.3 L220.5 28.7 L223.1 29.1 L225.8 29.6 L228.4 30.0 L231.0 30.5 L233.7 31.0 L236.3 31.5 L239.0 32.0 L241.6 32.5 L244.2 33.1 L246.9 33.7 L249.5 34.3 L252.2 35.0 L254.8 35.7 L257.4 36.4 L260.1 37.1 L262.7 37.9 L265.4 38.7 L268.0 39.5 L270.6 40.4 L273.3 41.2 L275.9 42.2 L278.6 43.1 L281.2 44.1 L283.8 45.1 L286.5 46.2 L289.1 47.3 L291.8 48.4 L294.4 49.6 L297.0 50.8 L299.7 52.0 L302.3 53.2 L305.0 54.5 L307.6 55.8 L310.2 57.2 L312.9 58.5 L315.5 59.9 L318.2 61.3 L320.8 62.7 L323.4 64.2 L326.1 65.6 L328.7 67.1 L331.4 68.5 L334.0 70.0 L336.6 71.5 L339.3 72.9 L341.9 74.4 L344.6 75.8 L347.2 77.3 L349.8 78.7 L352.5 80.1 L355.1 81.5 L357.8 82.8 L360.4 84.2 L363.0 85.5 L365.7 86.8 L368.3 88.0 L371.0 89.2 L373.6 90.4 L376.2 91.6 L378.9 92.7 L381.5 93.8 L384.2 94.9 L386.8 95.9 L389.4 96.9 L392.1 97.8 L394.7 98.8 L397.4 99.6 L400.0 100.5 L402.6 101.3 L405.3 102.1 L407.9 102.9 L410.6 103.6 L413.2 104.3 L415.8 105.0 L418.5 105.7 L421.1 106.3 L423.8 106.9 L426.4 107.5 L429.0 108.0 L431.7 108.5 L434.3 109.0 L437.0 109.5 L439.6 110.0 L442.2 110.4 L444.9 110.9 L447.5 111.3 L450.2 111.7 L452.8 112.0 L455.4 112.4 L458.1 112.7 L460.7 113.0 L463.4 113.4 L466.0 113.7 L468.6 113.9 L471.3 114.2 L473.9 114.5 L476.6 114.7 L479.2 115.0 L481.8 115.2 L484.5 115.4 L487.1 115.6 L489.8 115.8 L492.4 116.0 L495.0 116.2 L497.7 116.3 L500.3 116.5 L503.0 116.7 L505.6 116.8 L508.2 117.0 L510.9 117.1 L513.5 117.2 L516.2 117.3 L518.8 117.5 L521.4 117.6 L524.1 117.7 L526.7 117.8 L529.4 117.9 L532.0 118.0 L534.6 118.1 L537.3 118.2 L539.9 118.2 L542.6 118.3 L545.2 118.4 L547.8 118.5 L550.5 118.5 L553.1 118.6 L555.8 118.7 L558.4 118.7 L561.0 118.8 L563.7 118.8 L566.3 118.9 L569.0 118.9 L571.6 119.0 L574.2 119.0 L576.9 119.1 L579.5 119.1 L582.2 119.2 L584.8 119.2 L587.4 119.2 L590.1 119.3 L592.7 119.3 L595.4 119.3 L598.0 119.4" style="stroke:var(--accent-2);stroke-width:2.5;fill:none"/><path d="M70.0 20.2 L72.6 20.2 L75.3 20.2 L77.9 20.2 L80.6 20.3 L83.2 20.3 L85.8 20.3 L88.5 20.3 L91.1 20.3 L93.8 20.3 L96.4 20.3 L99.0 20.4 L101.7 20.4 L104.3 20.4 L107.0 20.4 L109.6 20.4 L112.2 20.4 L114.9 20.5 L117.5 20.5 L120.2 20.5 L122.8 20.5 L125.4 20.6 L128.1 20.6 L130.7 20.6 L133.4 20.6 L136.0 20.7 L138.6 20.7 L141.3 20.7 L143.9 20.8 L146.6 20.8 L149.2 20.8 L151.8 20.9 L154.5 20.9 L157.1 21.0 L159.8 21.0 L162.4 21.1 L165.0 21.1 L167.7 21.2 L170.3 21.2 L173.0 21.3 L175.6 21.3 L178.2 21.4 L180.9 21.5 L183.5 21.5 L186.2 21.6 L188.8 21.7 L191.4 21.8 L194.1 21.9 L196.7 22.0 L199.4 22.0 L202.0 22.1 L204.6 22.2 L207.3 22.4 L209.9 22.5 L212.6 22.6 L215.2 22.7 L217.8 22.8 L220.5 23.0 L223.1 23.1 L225.8 23.3 L228.4 23.4 L231.0 23.6 L233.7 23.8 L236.3 24.0 L239.0 24.2 L241.6 24.4 L244.2 24.6 L246.9 24.9 L249.5 25.1 L252.2 25.4 L254.8 25.7 L257.4 26.0 L260.1 26.3 L262.7 26.7 L265.4 27.0 L268.0 27.4 L270.6 27.9 L273.3 28.3 L275.9 28.8 L278.6 29.4 L281.2 30.0 L283.8 30.6 L286.5 31.3 L289.1 32.1 L291.8 33.0 L294.4 34.0 L297.0 35.1 L299.7 36.3 L302.3 37.8 L305.0 39.4 L307.6 41.4 L310.2 43.7 L312.9 46.5 L315.5 49.9 L318.2 54.2 L320.8 59.6 L323.4 66.6 L326.1 75.8 L328.7 87.8 L331.4 102.8 L334.0 120.0 L336.6 137.2 L339.3 152.2 L341.9 164.2 L344.6 173.4 L347.2 180.4 L349.8 185.8 L352.5 190.1 L355.1 193.5 L357.8 196.3 L360.4 198.6 L363.0 200.6 L365.7 202.2 L368.3 203.7 L371.0 204.9 L373.6 206.0 L376.2 207.0 L378.9 207.9 L381.5 208.7 L384.2 209.4 L386.8 210.0 L389.4 210.6 L392.1 211.2 L394.7 211.7 L397.4 212.1 L400.0 212.6 L402.6 213.0 L405.3 213.3 L407.9 213.7 L410.6 214.0 L413.2 214.3 L415.8 214.6 L418.5 214.9 L421.1 215.1 L423.8 215.4 L426.4 215.6 L429.0 215.8 L431.7 216.0 L434.3 216.2 L437.0 216.4 L439.6 216.6 L442.2 216.7 L444.9 216.9 L447.5 217.0 L450.2 217.2 L452.8 217.3 L455.4 217.4 L458.1 217.5 L460.7 217.6 L463.4 217.8 L466.0 217.9 L468.6 218.0 L471.3 218.0 L473.9 218.1 L476.6 218.2 L479.2 218.3 L481.8 218.4 L484.5 218.5 L487.1 218.5 L489.8 218.6 L492.4 218.7 L495.0 218.7 L497.7 218.8 L500.3 218.8 L503.0 218.9 L505.6 218.9 L508.2 219.0 L510.9 219.0 L513.5 219.1 L516.2 219.1 L518.8 219.2 L521.4 219.2 L524.1 219.2 L526.7 219.3 L529.4 219.3 L532.0 219.3 L534.6 219.4 L537.3 219.4 L539.9 219.4 L542.6 219.4 L545.2 219.5 L547.8 219.5 L550.5 219.5 L553.1 219.5 L555.8 219.6 L558.4 219.6 L561.0 219.6 L563.7 219.6 L566.3 219.6 L569.0 219.6 L571.6 219.7 L574.2 219.7 L576.9 219.7 L579.5 219.7 L582.2 219.7 L584.8 219.7 L587.4 219.7 L590.1 219.8 L592.7 219.8 L595.4 219.8 L598.0 219.8" style="stroke:var(--text);stroke-width:2.5;fill:none"/><text x="334" y="262" text-anchor="middle" style="fill:var(--text);font-size:14px">frequency ω/ω₀ (log scale) · degrees · orange: first order · dark: second order, Q = 3</text></svg></figure>

## Worked example: RC low-pass

Output across the capacitor:

$$
H(j\omega) = \frac{1}{1+j\omega RC} \qquad \omega_c = \frac{1}{RC}
$$

$$
|H| = \frac{1}{\sqrt{1+(\omega/\omega_c)^2}} \qquad \angle H = -\tan^{-1}\frac{\omega}{\omega_c}
$$

| Frequency | Magnitude | Phase |
| --- | --- | --- |
| Much below ω_c | 0 dB (decibels) | about 0° |
| At ω_c | −3 dB | −45° |
| Ten times ω_c | −20 dB | about −84° |

For the first-order curve, ω₀ on the plots means ω_c.

## Sketching by hand

| Factor | Magnitude slope after its corner | Total phase change |
| --- | --- | --- |
| Pole 1/(1 + jω/ω_c) | −20 dB per decade | −90° |
| Zero (1 + jω/ω_c) | +20 dB per decade | +90° |
| Pole at the origin 1/(jω) | −20 dB per decade everywhere | −90° constant |
| Second-order pole pair | −40 dB per decade | −180° |

1. Write H as a product of these factors, with any constant K in front (20 log|K|).
2. Mark the corner frequencies.
3. Add the slopes and phases together.

For a single real pole or zero, the straight-line phase goes from 0.1 ω_c to 10 ω_c at 45° per decade. A second-order pair can have a bump (peak) near ω₀: with Q = 3 the peak is about 9.7 dB.

## Poles and zeros

Write H(s) as a fraction. **Zeros** are the values of s that make the top zero, so H = 0. **Poles** make the bottom zero, so H becomes huge. A circuit is **stable** (does not run away) when its poles are in the left half of the s-plane.

## Quadratic poles and zeros

A pair of complex poles is kept together as one squared (quadratic) factor, with damping ratio ζ = α/ω₀ and Q = 1/(2ζ):

$$
\text{quadratic factor} = 1 + 2\zeta\frac{j\omega}{\omega_0} + \left(\frac{j\omega}{\omega_0}\right)^2
$$

| | Quadratic pole (factor on the bottom) | Quadratic zero (factor on top) |
| --- | --- | --- |
| Slope after ω₀ | −40 dB per decade | +40 dB per decade |
| Phase | 0° to −180° | 0° to +180° (ζ > 0) |
| Exact magnitude at ω₀ | −20 log(2ζ) | +20 log(2ζ) |

On a straight-line sketch, the phase changes from 0.1 ω₀ to 10 ω₀ at 90° per decade. This is a rough guess when ζ is small, because the real phase changes very sharply near ω₀.

When ζ < 0.707, a quadratic pole has a peak (**resonance**):

$$
\omega_r = \omega_0\sqrt{1-2\zeta^2} \qquad |H|_{peak} = \frac{1}{2\zeta\sqrt{1-\zeta^2}}
$$

A quadratic zero has a matching dip.

## Fun fact

Hendrik Bode invented these plots at Bell Labs in the 1930s while designing amplifiers.

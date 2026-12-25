---
title: "RMS values"
topic: "Circuits"
order: 10
summary: "RMS (root mean square) is the DC value that would give a resistor the same average power."
date: 2026-12-25
draft: false
---

**Read first:** [integrals](/notes/integrals/) and [trig identities](/notes/trig-identities/).

The RMS (root mean square) value of a voltage is the DC (direct current) voltage that would give a resistor the same average power.

## Definition

Read the name backwards: square it, take the mean (average), then take the square root.

$$
V_{rms} = \sqrt{\frac1T\int_0^T v(t)^2\,dt}
$$

## Why it is defined this way

The power in a resistor at any instant is v²/R. Its average over one full cycle (**period**) is

$$
P = \frac1T\int_0^T\frac{v^2}{R}\,dt = \frac{V_{rms}^2}{R}
$$

This looks just like the DC formula. A simple average would not work: a sine wave averages to zero, but it still heats a resistor.

<figure class="diagram"><svg viewBox="0 0 640 230" role="img" aria-label="A sine wave, its square, and the mean of the square"><path d="M50 20V210M50 120H600" style="stroke:var(--muted);fill:none"/><path d="M50 80H590" style="stroke:var(--muted);stroke-dasharray:5 5;fill:none"/><path d="M50.0 120.0 L52.7 117.5 L55.4 115.0 L58.1 112.5 L60.8 110.0 L63.5 107.5 L66.2 105.0 L68.9 102.5 L71.6 100.1 L74.3 97.7 L77.0 95.3 L79.7 92.9 L82.4 90.6 L85.1 88.2 L87.8 85.9 L90.5 83.7 L93.2 81.5 L95.9 79.3 L98.6 77.1 L101.3 75.0 L104.0 73.0 L106.7 71.0 L109.4 69.0 L112.1 67.1 L114.8 65.2 L117.5 63.4 L120.2 61.7 L122.9 60.0 L125.6 58.4 L128.3 56.8 L131.0 55.3 L133.7 53.8 L136.4 52.5 L139.1 51.1 L141.8 49.9 L144.5 48.7 L147.2 47.6 L149.9 46.6 L152.6 45.6 L155.3 44.7 L158.0 43.9 L160.7 43.2 L163.4 42.5 L166.1 41.9 L168.8 41.4 L171.5 41.0 L174.2 40.6 L176.9 40.4 L179.6 40.2 L182.3 40.0 L185.0 40.0 L187.7 40.0 L190.4 40.2 L193.1 40.4 L195.8 40.6 L198.5 41.0 L201.2 41.4 L203.9 41.9 L206.6 42.5 L209.3 43.2 L212.0 43.9 L214.7 44.7 L217.4 45.6 L220.1 46.6 L222.8 47.6 L225.5 48.7 L228.2 49.9 L230.9 51.1 L233.6 52.5 L236.3 53.8 L239.0 55.3 L241.7 56.8 L244.4 58.4 L247.1 60.0 L249.8 61.7 L252.5 63.4 L255.2 65.2 L257.9 67.1 L260.6 69.0 L263.3 71.0 L266.0 73.0 L268.7 75.0 L271.4 77.1 L274.1 79.3 L276.8 81.5 L279.5 83.7 L282.2 85.9 L284.9 88.2 L287.6 90.6 L290.3 92.9 L293.0 95.3 L295.7 97.7 L298.4 100.1 L301.1 102.5 L303.8 105.0 L306.5 107.5 L309.2 110.0 L311.9 112.5 L314.6 115.0 L317.3 117.5 L320.0 120.0 L322.7 122.5 L325.4 125.0 L328.1 127.5 L330.8 130.0 L333.5 132.5 L336.2 135.0 L338.9 137.5 L341.6 139.9 L344.3 142.3 L347.0 144.7 L349.7 147.1 L352.4 149.4 L355.1 151.8 L357.8 154.1 L360.5 156.3 L363.2 158.5 L365.9 160.7 L368.6 162.9 L371.3 165.0 L374.0 167.0 L376.7 169.0 L379.4 171.0 L382.1 172.9 L384.8 174.8 L387.5 176.6 L390.2 178.3 L392.9 180.0 L395.6 181.6 L398.3 183.2 L401.0 184.7 L403.7 186.2 L406.4 187.5 L409.1 188.9 L411.8 190.1 L414.5 191.3 L417.2 192.4 L419.9 193.4 L422.6 194.4 L425.3 195.3 L428.0 196.1 L430.7 196.8 L433.4 197.5 L436.1 198.1 L438.8 198.6 L441.5 199.0 L444.2 199.4 L446.9 199.6 L449.6 199.8 L452.3 200.0 L455.0 200.0 L457.7 200.0 L460.4 199.8 L463.1 199.6 L465.8 199.4 L468.5 199.0 L471.2 198.6 L473.9 198.1 L476.6 197.5 L479.3 196.8 L482.0 196.1 L484.7 195.3 L487.4 194.4 L490.1 193.4 L492.8 192.4 L495.5 191.3 L498.2 190.1 L500.9 188.9 L503.6 187.5 L506.3 186.2 L509.0 184.7 L511.7 183.2 L514.4 181.6 L517.1 180.0 L519.8 178.3 L522.5 176.6 L525.2 174.8 L527.9 172.9 L530.6 171.0 L533.3 169.0 L536.0 167.0 L538.7 165.0 L541.4 162.9 L544.1 160.7 L546.8 158.5 L549.5 156.3 L552.2 154.1 L554.9 151.8 L557.6 149.4 L560.3 147.1 L563.0 144.7 L565.7 142.3 L568.4 139.9 L571.1 137.5 L573.8 135.0 L576.5 132.5 L579.2 130.0 L581.9 127.5 L584.6 125.0 L587.3 122.5 L590.0 120.0" style="stroke:var(--text);stroke-width:2.5;fill:none"/><path d="M50.0 120.0 L52.7 119.9 L55.4 119.7 L58.1 119.3 L60.8 118.7 L63.5 118.0 L66.2 117.2 L68.9 116.2 L71.6 115.1 L74.3 113.8 L77.0 112.4 L79.7 110.8 L82.4 109.2 L85.1 107.4 L87.8 105.5 L90.5 103.5 L93.2 101.4 L95.9 99.3 L98.6 97.0 L101.3 94.7 L104.0 92.4 L106.7 89.9 L109.4 87.5 L112.1 85.0 L114.8 82.5 L117.5 80.0 L120.2 77.5 L122.9 75.0 L125.6 72.5 L128.3 70.1 L131.0 67.6 L133.7 65.3 L136.4 63.0 L139.1 60.7 L141.8 58.6 L144.5 56.5 L147.2 54.5 L149.9 52.6 L152.6 50.8 L155.3 49.2 L158.0 47.6 L160.7 46.2 L163.4 44.9 L166.1 43.8 L168.8 42.8 L171.5 42.0 L174.2 41.3 L176.9 40.7 L179.6 40.3 L182.3 40.1 L185.0 40.0 L187.7 40.1 L190.4 40.3 L193.1 40.7 L195.8 41.3 L198.5 42.0 L201.2 42.8 L203.9 43.8 L206.6 44.9 L209.3 46.2 L212.0 47.6 L214.7 49.2 L217.4 50.8 L220.1 52.6 L222.8 54.5 L225.5 56.5 L228.2 58.6 L230.9 60.7 L233.6 63.0 L236.3 65.3 L239.0 67.6 L241.7 70.1 L244.4 72.5 L247.1 75.0 L249.8 77.5 L252.5 80.0 L255.2 82.5 L257.9 85.0 L260.6 87.5 L263.3 89.9 L266.0 92.4 L268.7 94.7 L271.4 97.0 L274.1 99.3 L276.8 101.4 L279.5 103.5 L282.2 105.5 L284.9 107.4 L287.6 109.2 L290.3 110.8 L293.0 112.4 L295.7 113.8 L298.4 115.1 L301.1 116.2 L303.8 117.2 L306.5 118.0 L309.2 118.7 L311.9 119.3 L314.6 119.7 L317.3 119.9 L320.0 120.0 L322.7 119.9 L325.4 119.7 L328.1 119.3 L330.8 118.7 L333.5 118.0 L336.2 117.2 L338.9 116.2 L341.6 115.1 L344.3 113.8 L347.0 112.4 L349.7 110.8 L352.4 109.2 L355.1 107.4 L357.8 105.5 L360.5 103.5 L363.2 101.4 L365.9 99.3 L368.6 97.0 L371.3 94.7 L374.0 92.4 L376.7 89.9 L379.4 87.5 L382.1 85.0 L384.8 82.5 L387.5 80.0 L390.2 77.5 L392.9 75.0 L395.6 72.5 L398.3 70.1 L401.0 67.6 L403.7 65.3 L406.4 63.0 L409.1 60.7 L411.8 58.6 L414.5 56.5 L417.2 54.5 L419.9 52.6 L422.6 50.8 L425.3 49.2 L428.0 47.6 L430.7 46.2 L433.4 44.9 L436.1 43.8 L438.8 42.8 L441.5 42.0 L444.2 41.3 L446.9 40.7 L449.6 40.3 L452.3 40.1 L455.0 40.0 L457.7 40.1 L460.4 40.3 L463.1 40.7 L465.8 41.3 L468.5 42.0 L471.2 42.8 L473.9 43.8 L476.6 44.9 L479.3 46.2 L482.0 47.6 L484.7 49.2 L487.4 50.8 L490.1 52.6 L492.8 54.5 L495.5 56.5 L498.2 58.6 L500.9 60.7 L503.6 63.0 L506.3 65.3 L509.0 67.6 L511.7 70.1 L514.4 72.5 L517.1 75.0 L519.8 77.5 L522.5 80.0 L525.2 82.5 L527.9 85.0 L530.6 87.5 L533.3 89.9 L536.0 92.4 L538.7 94.7 L541.4 97.0 L544.1 99.3 L546.8 101.4 L549.5 103.5 L552.2 105.5 L554.9 107.4 L557.6 109.2 L560.3 110.8 L563.0 112.4 L565.7 113.8 L568.4 115.1 L571.1 116.2 L573.8 117.2 L576.5 118.0 L579.2 118.7 L581.9 119.3 L584.6 119.7 L587.3 119.9 L590.0 120.0" style="stroke:var(--accent-2);stroke-width:2.5;fill:none"/><text x="300" y="30" text-anchor="middle" style="fill:var(--text);font-size:14px">orange: v², never negative</text><text x="320" y="72" text-anchor="middle" style="fill:var(--text);font-size:14px">mean of v² = ½</text><text x="160" y="190" style="fill:var(--text);font-size:14px">dark: v (its average is 0)</text></svg></figure>

## Derivation for a sine wave

Use the identity cos²x = (1 + cos 2x)/2 with v = V_p cos ωt. The cos 2ωt part averages to zero over a cycle:

$$
V_{rms}^2 = \frac{V_p^2}{T}\int_0^T\frac{1+\cos2\omega t}{2}\,dt = \frac{V_p^2}{2} \;\Rightarrow\; V_{rms} = \frac{V_p}{\sqrt2}
$$

## Other waveforms

| Waveform, peak V_p, centred on zero | RMS |
| --- | --- |
| Sine | V_p/√2 |
| Square | V_p |
| Triangle | V_p/√3 |

The V_p/√2 rule only works for sine waves. With a steady DC part and a sine wave on top, V_rms² = V_dc² + V_ac,rms².

## Where it shows up

Canadian wall outlets are 120 V rms, which is about 170 V peak. Average power with phasors is P = V_rms I_rms cos θ. See [three-phase circuits](/notes/three-phase-circuits/).

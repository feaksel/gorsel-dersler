# Araştırma Notu 01 — Olasılık, 1σ–3σ, Ki-Kare Boyut Etkisi ve Kovaryans Geometrisi

## 1. 1 Boyutlu Normal Dağılım ve Metrik Dönüşümleri
Ortalaması $\mu$ ve standart sapması $\sigma$ olan 1B Gauss değişkeni $X \sim \mathcal{N}(\mu, \sigma^2)$ için:
- $P(|X - \mu| \le 1\sigma) = \mathrm{erf}(1/\sqrt{2}) = 0{,}682689$ (%68,27; taşma %31,73)
- $P(|X - \mu| \le 2\sigma) = \mathrm{erf}(2/\sqrt{2}) = 0{,}954500$ (%95,45; taşma %4,55)
- $P(|X - \mu| \le 3\sigma) = \mathrm{erf}(3/\sqrt{2}) = 0{,}997300$ (%99,73; taşma %0,27 $\approx 1/370$)
- Ortalama Mutlak Hata (MAE, sıfır bias): $\sqrt{2/\pi}\,\sigma \approx 0{,}79788\,\sigma$
- Olası Hata ($\mathrm{PE}_{50}$): $0{,}67449\,\sigma$
- Toplam RMS (bias $b$ varken): $\mathrm{RMS} = \sqrt{b^2 + \sigma^2}$

## 2. Boyut Artışı ve Ki-Kare ($\chi^2_d$) Yasası
$d$ boyutlu standart normal vektörün kare normu $Q = \mathbf{e}^\top P^{-1}\mathbf{e} \sim \chi^2_d$ dağılır:

| Ölçek $k$ | 1B ($\chi^2_1$) | 2B ($\chi^2_2 = 1 - e^{-k^2/2}$) | 3B ($\chi^2_3$) |
|---|---|---|---|
| $1\sigma$ | %68,27 | **%39,35** | **%19,87** |
| $2\sigma$ | %95,45 | **%86,47** | **%73,85** |
| $3\sigma$ | %99,73 | **%98,89** | **%97,07** |

- 2B’de tam %99,73 kapsama için $k = \sqrt{-2\ln(0{,}0027)} = 3{,}4394$.
- 2B izotropik dönüşümler: $\mathrm{CEP}_{50} = \sqrt{2\ln 2}\,\sigma = 1{,}17741\,\sigma$, $\mathrm{DRMS} = \sqrt{2}\,\sigma = 1{,}41421\,\sigma$ (%63,21), $\mathrm{R95} = \sqrt{-2\ln(0{,}05)}\,\sigma = 2{,}44775\,\sigma$ (%95,00), $2\mathrm{DRMS} = 2\sqrt{2}\,\sigma = 2{,}82843\,\sigma$ (%98,17).

## 3. Korelasyon, RSS ve Ortak Hata İptali
$$\mathrm{Var}(X_1 \pm X_2) = \sigma_1^2 + \sigma_2^2 \pm 2\rho\sigma_1\sigma_2$$
- Bağımsız ($\rho = 0$): $\sigma_{\text{top}} = \sqrt{\sigma_1^2 + \sigma_2^2}$ (RSS).
- Fark ölçümü ($X_1 - X_2$, aynı sensörle hedef ve öz-platform takibi): $\rho > 0$ olduğunda $-2\rho\sigma_1\sigma_2$ terimi ortak sapmaları söndürür ($\sigma_1=\sigma_2=\sigma \Rightarrow \sigma_{\text{fark}} = \sigma\sqrt{2(1-\rho)}$).
- Duyarlılık esnekliği: $\frac{\partial \ln \sigma_{\text{top}}}{\partial \ln \sigma_i} = \frac{\sigma_i^2}{\sigma_{\text{top}}^2} = w_i$ (Pareto kaldıracı).

## 4. Kaynaklar
- JCGM 100:2008 (*Evaluation of measurement data — Guide to the expression of uncertainty in measurement, GUM*)
- Papoulis & Pillai, *Probability, Random Variables, and Stochastic Processes* (4th ed., McGraw-Hill)
- Bar-Shalom, Li & Kirubarajan, *Estimation with Applications to Tracking and Navigation* (Wiley, 2001)

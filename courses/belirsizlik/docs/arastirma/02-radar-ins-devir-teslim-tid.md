# Araştırma Notu 02 — Radar Açı/AESA, INS Sürüklenmesi, Devir-Teslim ve TİD Mühendisliği

## 1. Radar Menzil ve Açısal Doğruluk Fiziği
- Menzil çözünürlüğü: $\Delta R = c / (2B)$, menzil doğruluğu (CRLB yaklaşımı): $\sigma_R \approx \Delta R / \sqrt{2\,\mathrm{SNR}}$.
- Açısal birim kuralı: $1\ \text{mrad} = 10^{-3}\ \text{rad} \approx 57{,}296\ \text{mdeg} \Rightarrow \sigma_{\text{çapraz}} = R\cdot\sigma_\theta$ ($1\ \text{mrad} = 1\ \text{m/km}$).
- Monopulse açısal doğruluk: $\sigma_{\theta,\text{termal}} = \theta_{3\text{dB}} / (k_m\sqrt{2\,\mathrm{SNR}})$ ($k_m \approx 1{,}5\text{–}1{,}6$).
- AESA elektronik tarama açısı ($\theta$): etkin açıklık $D\cos\theta$, hüzme genişliği $\theta_{3\text{dB}}(0)/\cos\theta$, iki yönlü kazanç $G^2(\theta) \propto (\cos\theta)^{2\alpha}$ ($\alpha \approx 1{,}2\text{–}1{,}5$). $60^\circ$’de hüzme tam $2\times$, termal $\sigma_\theta$ ise $\approx 4{,}6\times$ artar.
- 4/3 radyo ufku: $d_{\text{ufuk}}\ [\text{km}] \approx 4{,}12(\sqrt{h_{1,\text{m}}} + \sqrt{h_{2,\text{m}}})$.

## 2. INS Sürüklenmesi, Veri Yaşı ve Kararlı Hâl Filtreleme
- Kısa süreli INS sürüklenmesi: $\delta p_{\text{acc}} = \frac{1}{2}b_a t^2$, $\delta p_{\text{gyro}} \approx \frac{1}{6}g b_g t^3$; uzun vadede Schuler salınımı ($T_S = 2\pi\sqrt{R_E/g} \approx 84{,}4\ \text{dk}$).
- Veri yaşı ileri taşıması: $\sigma_{\text{yaş}}^2(\tau) = (\sigma_v\tau)^2 + (\frac{1}{2}\sigma_a\tau^2)^2$; en kötü anlık yaş $\tau_{\max} = \tau_{\text{iletim}} + 1/f_{\text{up}}$.
- Ham iki-nokta hız türevi: $\sigma_{\hat{v}} = \sqrt{2}\,\sigma_p/\Delta t$.
- Kalman özyineleme döngüsü: $P^- = F P F^\top + Q$ (tahmin şişer), $P^+ = (I - K H)P^-$ (güncelleme daralır).

## 3. Devir-Teslim (Handover), Monte Carlo ve Kara Kutu TİD
- Odak düzlemi açısal belirsizliği: $\sigma_{\text{açı}} = \sqrt{(\sigma_{\text{göreli,çapraz}}/R_{\text{kalan}})^2 + \sigma_{\text{tutum}}^2}$.
- Dairesel FOV yarı açısı $\theta_{\text{FOV,yarı}}$ için analitik 2B kilitlenme olasılığı: $P_{\text{lock}} = 1 - \exp(-\theta_{\text{FOV,yarı}}^2 / (2\sigma_{\text{açı}}^2))$.
- Wilson %95 güven aralığı (z = 1,96): $N=20, k=20$ için alt sınır %83,9; yüksek olasılıklı kuyruk doğrulaması için $N \ge 3\,000\text{–}10\,000$ koşum ve ortak rastgele tohum (CRN) gerekir.
- Kara kutu TİD altı zorunlu öğesi: (1) istatistiksel ölçüt ($1\sigma$/RMS/R95), (2) koordinat eksen takımı, (3) çalışma zarfı (menzil, FOR, manevra), (4) kararlı hâl koşulu, (5) veri yaşı ve güncelleme hızı, (6) referans sensör (TUR $\ge 4:1$) ve kabul testi yöntemi.

## 4. Kaynaklar
- Skolnik, M. I., *Radar Handbook* (3rd ed., McGraw-Hill, 2008)
- Richards, M. A., *Fundamentals of Radar Signal Processing* (2nd ed., McGraw-Hill, 2014)
- Barton, D. K., *Radar System Analysis and Modeling* (Artech House, 2005)
- Groves, P. D., *Principles of GNSS, Inertial, and Multisensor Integrated Navigation Systems* (2nd ed., Artech House, 2013)
- Zarchan, P., *Tactical and Strategic Missile Guidance* (6th ed., AIAA)
- INCOSE *Systems Engineering Handbook* & NASA *Systems Engineering Handbook* (SP-2016-6105)
- ICAO Doc 9613 *Performance-Based Navigation (PBN) Manual*

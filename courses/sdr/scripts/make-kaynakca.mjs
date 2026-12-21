// docs/KAYNAKCA.md üretir: teknik kaynaklar + Wikimedia Commons fotoğraf lisans/atıf tablosu.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const dls = JSON.parse(fs.readFileSync(path.join(root, 'public', 'img', 'history', '_downloads.json'), 'utf8'));

let md = `# Kaynakça ve Fotoğraf Lisansları — Sıfırdan SDR'a

## 1. Teknik kaynaklar ve standartlar

- **SDR mimarisi ve donanım**: Ettus Research / Analog Devices ürün belgeleri (USRP B210, ADALM-PLUTO), Great Scott Gadgets HackRF One belgeleri, osmocom RTL-SDR wiki, RTL-SDR Blog donanım notları.
- **Örnekleme, DDC, FFT ve filtreler**: A. V. Oppenheim & R. W. Schafer, *Discrete-Time Signal Processing*; J. G. Proakis & D. G. Manolakis, *Digital Signal Processing*; Cooley & Tukey (1965), *An Algorithm for the Machine Calculation of Complex Fourier Series*, Math. Comp. 19, 297–301; fred harris (1978), *On the Use of Windows for Harmonic Analysis with the DFT*.
- **Sayısal haberleşme ve senkronizasyon**: J. G. Proakis & M. Salehi, *Digital Communications*; B. Sklar, *Digital Communications*; M. Rice, *Digital Communications: A Discrete-Time Approach* (Costas, zamanlama, interpolatör); ETSI / 3GPP TS 38.211 (OFDM numeroloji, Δf = 15·2^µ kHz).
- **Kodlama ve çerçeveleme**: R. W. Hamming (1950), *Error Detecting and Error Correcting Codes*; ICAO Annex 10 Cilt III ve RTCA DO-260B (Mode S / ADS-B); pyModeS açık kaynak çözücü referansı (BDS 0,5 / 0,8 / 0,9 alan yerleşimleri); Peterson & Brown (1961), CRC kuramı.
- **Yayın FM'i**: ITU-R BS.450, EBU R68 (de-emphasis, stereo MPX, RDS).
- **NOAA APT**: NOAA KLM User's Guide §4.2; Wikipedia "Automatic picture transmission"; noaa-apt projesi "How it works"; NOAA OSPO 19 Ağustos 2025 NOAA-15 hizmet dışı duyurusu (MSG_20250819_1547).
- **AIS**: ITU-R M.1371-5 (9600 baud GMSK, HDLC çerçeve, MMSI/konum/hız alanları).
- **FT8 ve APRS**: WSJT-X dokümantasyonu (Franke & Taylor, 2017); IARU Bölge 1 APRS frekans önerisi (144,800 MHz).
- **Yasal çerçeve**: 5809 sayılı Elektronik Haberleşme Kanunu ve BTK ikincil mevzuatı; amatör telsizcilik sınav ve çağrı işareti düzenlemeleri. Bu ders hukuki tavsiye değildir.

## 2. Wikimedia Commons fotoğrafları — lisans ve atıf tablosu

Tüm fotoğraflar Wikimedia Commons API'sinden doğrulanmış ${Object.keys(dls).length} dosyadır. Lisanslar yalnızca **Public Domain, CC0, CC BY veya CC BY-SA** arasından seçilmiştir; NC/ND lisanslı dosya kullanılmamıştır. Dosyalar ${'`'}scripts/fetch_images.py${'`'} ile indirilip WebP'ye (≤ 1200 px, ≤ 180 KB) dönüştürülmüştür.

| Dosya | Konu | Commons dosyası / URL | Yazar | Lisans |
|---|---|---|---|---|
`;
for (const [slug, d] of Object.entries(dls)) {
  const lic = d.licenseUrl ? `[${d.license}](${d.licenseUrl})` : d.license;
  md += `| \`${d.file}\` | ${d.subject} | [${d.commonsTitle.replace('File:', '')}](${d.commonsUrl}) | ${d.author} | ${lic} |\n`;
}
md += `
## 3. Sahnelerde ve tarihçede kullanım

- **Sahnelerde**: Bölüm 00 (RTL-SDR, Lamarr, Tesla, Marconi), Bölüm 01 (RTL-SDR, LimeSDR, HackRF One), Bölüm 09 (GNU Radio Companion, USRP1), Bölüm 10 (spektrum analizörü, uçak, NOAA-19, amatör istasyon, Yagi), Bölüm 11 (Yagi), Bölüm 12 (Aalto-1 yer istasyonu, FPGA).
- **Tarihçede**: Hertz, Marconi, Lamarr, NEC 440A spektrum analizörü, GNU Radio Companion, USRP1, uçak, RTL-SDR, HackRF One, FPGA, Aalto-1 yer istasyonu, Yagi (12 fotoğraflı durak + 3 özgün çizimli durak = 15 durak).
- **Lisans uyumu**: CC BY / CC BY-SA fotoğrafların her birinde yazar, lisans adı ve Wikimedia Commons kaynağı sahne köşesinde ve bu tabloda belirtilmiştir. Türetilmiş WebP kopyaları aynı lisansla paylaşılır.

## 4. Ses ve yazılım araçları

- Ses: \`yazgi-tts-1\` (erkamk/yazgi-tts-1), \`male-01\` Türkçe nöral ses; ffmpeg mastering (-16 LUFS); faster-whisper (small) kelime zamanlaması.
- Görsel/uygulama: saf JavaScript Canvas 2D + kendi FFT/DSP modülümüz (\`src/engine/dsp.js\`); Vite, KaTeX, Space Grotesk / Manrope / JetBrains Mono (Fontsource). Harici CDN veya çalışma zamanı ağ isteği yoktur.
- Sentetik IQ kaydı: \`scripts/make-capture.mjs\` (200 KB, int16 LE interleaved) — gerçek bir yayından alıntı değildir.
`;
fs.writeFileSync(path.join(root, 'docs', 'KAYNAKCA.md'), md, 'utf8');
console.log(`[kaynakca] docs/KAYNAKCA.md yazıldı (${Object.keys(dls).length} fotoğraf)`);

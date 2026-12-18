// Sayısal, veri ve metin doğrulamaları — npm run verify
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chapters, TOTAL_CHAPTERS, TOTAL_SCENES } from '../src/data/chapters.js';
import { glossary } from '../src/data/glossary.js';
import { timeline } from '../src/data/timeline.js';
import { labList, labById } from '../src/data/labs.js';
import { foySections } from '../src/data/foy.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const near = (a, b, tol = 0.15) => Math.abs(a - b) <= tol;
const rows = [];
const check = (name, actual, expected, tol = 0.15, unit = '') => {
  const pass = typeof expected === 'number' ? near(actual, expected, tol) : actual === expected;
  rows.push({ pass, name, actual: typeof actual === 'number' ? Number(actual.toFixed(4)) : actual, expected, unit });
};
const hex2 = (v) => '0x' + v.toString(16).toUpperCase().padStart(2, '0');

// --- 01/03: Saat ağacı ---
const hse = 8e6, M = 4, N = 180, P = 2;
check('HSE / PLLM (8 MHz / 4)', hse / M / 1e6, 2, 1e-9, 'MHz');
check('VCO çıkışı (2 MHz × 180)', (hse / M) * N / 1e6, 360, 1e-9, 'MHz');
check('SYSCLK (360 MHz / 2)', (hse / M) * N / P / 1e6, 180, 1e-9, 'MHz');
check('HCLK (HPRE /1)', 180 / 1, 180, 0, 'MHz');
check('PCLK1 (APB1 /4)', 180 / 4, 45, 0, 'MHz');
check('PCLK2 (APB2 /2)', 180 / 2, 90, 0, 'MHz');
check('TIM2–7 saati (2 × PCLK1)', 2 * 45, 90, 0, 'MHz');
check('TIM1/8 saati (2 × PCLK2)', 2 * 90, 180, 0, 'MHz');
check('SysTick 1 ms reload (180 MHz)', 180e6 / 1000 - 1, 179999, 0, '');
check('Başlangıç MSP (SRAM 128 KB tepesi)', 0x20000000 + 128 * 1024, 0x20020000, 0, '');

// --- 02: GPIO / linker / bootloader ---
check('PA5 MODER maske değeri (1 << 10)', 1 << 10, 0x400, 0, '');
check('BSRR PA5 SET (1 << 5)', 1 << 5, 0x20, 0, '');
check('BSRR PA5 RESET (1 << 21)', 1 << (5 + 16), 0x200000, 0, '');
check('Uygulama başlangıcı (0x08000000 + 32 KB)', 0x08000000 + 32 * 1024, 0x08008000, 0, '');
check('Flash .data kopya başlangıcı _sidata (0x08000000 + 256 + 12 480)', 0x08000000 + 256 + 12480, 0x080031C0, 0, '');
check('Flash toplam .data sonu (0x08000000 + 13 056)', 0x08000000 + 256 + 12480 + 320, 0x08003300, 0, '');
check('SRAM .bss sonu (_edata 320 B + 1856 B)', 0x20000000 + 320 + 1856, 0x20000880, 0, '');

// --- 03: RTC ---
check('RTC PREDIV çarpımı (128 × 256)', 128 * 256, 32768, 0, '');
check('32 768 Hz kristal 2^15', 2 ** 15, 32768, 0, '');

// --- 05: Zamanlayıcı / PWM / capture / encoder / watchdog ---
const fPwm = 180e6 / ((8 + 1) * (999 + 1));
check('PWM frekansı (PSC=8, ARR=999)', fPwm, 20000, 1e-6, 'Hz');
check('PWM duty (CCR=300, ARR+1=1000)', 300 / 1000, 0.3, 1e-9, '');
check('Ortalama gerilim (%30 × 3,3 V)', 0.3 * 3.3, 0.99, 1e-9, 'V');
check('PWM çözünürlüğü (1/1000)', 1 / 1000, 0.001, 1e-12, '');
check('Input capture çözünürlüğü (1/180 MHz)', 1 / 180e6 * 1e9, 5.5556, 0.001, 'ns');
check('Servo 50 Hz periyot (20 ms @1 MHz = sayım)', 0.02 * 1e6, 20000, 0, '');
check('Servo 1,5 ms darbe duty', 1.5 / 20, 0.075, 1e-9, '');
check('Enkoder 4× çözünürlük (500 × 4)', 500 * 4, 2000, 0, 'sayı/tur');
check('Enkoder hızı (20 sayı / 10 ms → RPM)', (20 / 0.01) / (4 * 500) * 60, 60, 1e-9, 'RPM');
check('IWDG zaman aşımı (RLR=2499, /64, LSI 32 kHz)', 2500 * 64 / 32000, 5, 1e-9, 's');

// --- 06: ADC / DAC / filtre ---
check('ADC LSB (3,3 V / 4096)', 3.3 / 4096 * 1e6, 805.66, 0.05, 'µV');
check('ADC kodu (1,65 V / 3,3 V × 4095)', 1.65 / 3.3 * 4095, 2047.5, 0.01, '');
check('ADC saati (PCLK2 90 MHz / 4)', 90 / 4, 22.5, 0, 'MHz');
check('ADC dönüşüm süresi ((15 + 12) / 22,5 MHz)', (15 + 12) / 22.5e6 * 1e6, 1.2, 1e-9, 'µs');
check('ADC tepe örnekleme (22,5 MHz / 27)', 22.5e6 / 27 / 1000, 833.33, 0.05, 'ksps');
check('RC kesim frekansı (1 kΩ, 100 nF)', 1 / (2 * Math.PI * 1000 * 100e-9), 1591.55, 0.05, 'Hz');
check('RC süzgecin 10 kHz’de bastırması', 20 * Math.log10(1 / Math.sqrt(1 + (10000 / 1591.55) ** 2)), -16.02, 0.1, 'dB');
check('DAC çıkışı (2048 / 4095 × 3,3 V)', 2048 / 4095 * 3.3, 1.6504, 0.001, 'V');
check('Aşırı örnekleme 256× → +4 bit', Math.log2(Math.sqrt(256)), 4, 1e-9, 'bit');

// --- 07: UART / SPI / I²C / CAN ---
const usartdiv = 90e6 / (16 * 115200);
check('USARTDIV (90 MHz, 115200 baud)', usartdiv, 48.828125, 1e-6, '');
const brr = (48 << 4) | 13;
check('USART1_BRR (48 + 13/16)', brr, 0x30d, 0, '');
const actualBaud = 90e6 / brr;
check('Gerçekleşen baud (BRR=0x30D)', actualBaud, 115236.88, 0.05, 'baud');
check('Baud hata yüzdesi', (actualBaud - 115200) / 115200 * 100, 0.032, 0.002, '%');
check('8N1 bayt süresi (10 / 115200)', 10 / 115200 * 1e6, 86.806, 0.01, 'µs');
check('8N1 saniyede bayt', 115200 / 10, 11520, 0, 'bayt/s');
check('SPI SCK (90 MHz / 16)', 90e6 / 16 / 1e6, 5.625, 1e-9, 'MHz');
check('SPI 8 bit süresi (8 / 5,625 MHz)', 8 / 5.625e6 * 1e6, 1.4222, 0.001, 'µs');
check('I²C yükselme süresi (0,8473 × 4,7 kΩ × 100 pF)', 0.8473 * 4700 * 100e-12 * 1e9, 398.2, 0.5, 'ns');
check('CAN tq (BRP=5 / 45 MHz)', 5 / 45e6 * 1e9, 111.111, 0.002, 'ns');
check('CAN bit süresi (18 tq × 111,11 ns)', 18 * 5 / 45e6 * 1e6, 2.0, 1e-9, 'µs');
check('CAN bit hızı (1 / 2 µs)', 1 / (18 * 5 / 45e6), 500000, 0.1, 'bit/s');
check('CAN örnekleme noktası (16 / 18)', 16 / 18 * 100, 88.89, 0.01, '%');
check('UART çerçeve süresi (20 bayt @115200)', 20 * 10 / 115200 * 1000, 1.7361, 0.001, 'ms');
check('Çerçeve verimi (12 / 20)', 12 / 20, 0.6, 0, '');

// --- 08: Ring buffer / DMA / CRC ---
check('64 baytlık ring tampon payı (11520 B/s)', 64 / 11520 * 1000, 5.5556, 0.001, 'ms');
check('DMA yarım tampon süresi (128 / 30 000 örnek/s)', 128 / 30000 * 1000, 4.2667, 0.001, 'ms');
check('DMA tam tampon süresi (256 / 30 000)', 256 / 30000 * 1000, 8.5333, 0.001, 'ms');
check('DMA ile CPU yükü (200 µs / 4,267 ms)', 200 / (128 / 30000 * 1e6) * 100, 4.6875, 0.01, '%');
const crc8 = (arr) => { let c = 0; for (const b of arr) { c ^= b; for (let i = 0; i < 8; i++) c = (c & 0x80) ? ((c << 1) ^ 0x07) & 0xff : (c << 1) & 0xff; } return c; };
const crc16 = (arr) => { let c = 0xffff; for (const b of arr) { c ^= b << 8; for (let i = 0; i < 8; i++) c = (c & 0x8000) ? ((c << 1) ^ 0x1021) & 0xffff : (c << 1) & 0xffff; } return c; };
const crc32 = (arr) => { let c = 0xffffffff; for (const b of arr) { c ^= b; for (let i = 0; i < 8; i++) c = (c & 1) ? ((c >>> 1) ^ 0xedb88320) : (c >>> 1); } return (c ^ 0xffffffff) >>> 0; };
const tv = Array.from('123456789', (c) => c.charCodeAt(0));
check('CRC-8 (poly 0x07) “123456789”', hex2(crc8(tv)), '0xF4', 0, '');
check('CRC-16/CCITT-FALSE “123456789”', '0x' + crc16(tv).toString(16).toUpperCase(), '0x29B1', 0, '');
check('CRC-32/ISO-HDLC “123456789”', '0x' + crc32(tv).toString(16).toUpperCase(), '0xCBF43926', 0, '');

// --- 09: RTOS ---
check('İşlemci kullanımı U (0,4/2 + 0,6/4)', 0.4 / 2 + 0.6 / 4, 0.35, 1e-9, '');
check('Oran monotonik sınır (n=3)', 3 * (Math.pow(2, 1 / 3) - 1), 0.7798, 0.001, '');
check('Oran monotonik sınır (n=2)', 2 * (Math.pow(2, 1 / 2) - 1), 0.8284, 0.001, '');
check('FreeRTOS varsayılan tick (1000 Hz)', 1 / 1000 * 1000, 1, 0, 'ms');

// --- 11: Enerji & CRA ---
const iavg = (10 * 9.9 + 30000 * 0.1) / 10;
check('Ortalama akım (10 µA × 0,99 + 30 mA × 0,01)', iavg, 309.9, 0.001, 'µA');
check('Pil ömrü (220 mAh / 309,9 µA)', 220 / (iavg / 1000), 709.9, 0.1, 'saat');
check('Pil ömrü gün', 220 / (iavg / 1000) / 24, 29.58, 0.02, 'gün');
const iavg2 = (10 * 9.98 + 30000 * 0.02) / 10;
check('0,02 s aktif ile ortalama akım', iavg2, 69.98, 0.01, 'µA');
check('0,02 s aktif ile pil ömrü (gün)', 220 / (iavg2 / 1000) / 24, 131.0, 0.05, 'gün');
check('0,05 s aktif ile ortalama akım', (10 * 9.95 + 30000 * 0.05) / 10, 159.95, 0.01, 'µA');

// --- 12: Kontrol ---
const u0 = 0.002 * 1000 + 2 * 1000 * 0.001 + 0;
check('PID k=0 çıkışı (%)', u0, 4, 1e-9, '%');
const u1 = 0.002 * 880 + 2 * (1000 + 880) * 0.001 + 0.00002 * (880 - 1000) / 0.001;
check('PID k=1 çıkışı (%)', u1, 3.12, 1e-9, '%');
check('Tamamlayıcı süzgeç adımı (°)', 0.98 * (10.0 + 20 * 0.001) + 0.02 * 10.6, 10.0316, 1e-6, '°');
check('Tamamlayıcı süzgeç zaman sabiti (α=0,98, 1 kHz)', 0.001 / (1 - 0.98) * 1000, 50, 1e-9, 'ms');
const alt = 44330 * (1 - Math.pow(900 / 1013.25, 1 / 5.255));
check('Barometrik yükseklik (900 hPa)', alt, 988.6, 0.25, 'm');
check('İki noktalı kalibrasyon kazancı', 100 / (3686 - 402), 0.03045, 0.00002, '°C/kod');
check('İki noktalı kalibrasyon ofseti', 0 - (100 / (3686 - 402)) * 402, -12.24, 0.05, '°C');

// --- Veri bütünlüğü ---
const scenes = chapters.flatMap((c) => c.scenes);
const words = scenes.reduce((a, s) => a + s.narration.trim().split(/\s+/).length, 0);
const quizCount = chapters.reduce((a, c) => a + c.quiz.length, 0);
const deepChars = chapters.reduce((a, c) => a + c.deep.length, 0);
const allDeepOk = chapters.every((c) => c.deep.length >= 4800 && (c.deep.match(/class="worked"/g) || []).length >= 3 && (c.deep.match(/callout warn/g) || []).length >= 1 && (c.deep.match(/callout field/g) || []).length >= 1 && c.deep.includes('$'));
check('Bölüm sayısı = 13', TOTAL_CHAPTERS, 13, 0, '');
check('Sahne sayısı = 55', TOTAL_SCENES, 55, 0, '');
check('Benzersiz sahne kimliği', new Set(scenes.map((s) => s.id)).size, 55, 0, '');
check('Mini test sorusu = 26', quizCount, 26, 0, '');
check('Her quiz sorusu 4 seçenekli ve cevap geçerli', chapters.every((c) => c.quiz.every((q) => q.options.length === 4 && q.answer >= 0 && q.answer < 4 && q.explain.length > 20)), true, 0, '');
check('Laboratuvar sayısı = 6', labList.length, 6, 0, '');
check('Bölüm-lab bağları geçerli (6 lab)', chapters.filter((c) => c.lab).length, 6, 0, '');
check('Bağlı lab kimlikleri labById ile uyumlu', chapters.every((c) => !c.lab || !!labById[c.lab]), true, 0, '');
check('Sözlük terimi ≥ 150', glossary.length >= 150, true, 0, `(${glossary.length})`);
check('Sözlükte kategori & bölüm alanları', glossary.every((g) => g.t && g.en && g.cat && g.ch >= 0 && g.ch <= 12 && g.d.length > 15), true, 0, '');
check('Tarihçe durağı = 16', timeline.length, 16, 0, '');
check('Tarihçe fotoğraflı durak ≥ 10', timeline.filter((t) => t.img).length >= 10, true, 0, `(${timeline.filter((t) => t.img).length})`);
check('Derinleşme toplamı ≥ 62 000 karakter', deepChars >= 62000, true, 0, `(${deepChars})`);
check('Her bölümde ≥ 3 çözümlü örnek, uyarı ve saha notu', allDeepOk, true, 0, '');
check('Anlatım toplam kelime 5500–6200', words >= 5500 && words <= 6200, true, 0, `(${words})`);
check('Her sahne 70–140 kelime aralığında', scenes.every((s) => { const n = s.narration.trim().split(/\s+/).length; return n >= 70 && n <= 140; }), true, 0, '');
check('Föy’de gerçek register adları var', ['RCC_AHB1ENR', 'GPIOA_MODER', 'GPIOA_BSRR', 'NVIC_IPR', 'SCB_AIRCR', 'TIMx_ARR', 'USART1_BRR', 'DMA1_SxCR', 'IWDG_RLR', 'SCB_VTOR', 'FLASH_KEYR', 'PWR_CR'].every((r) => JSON.stringify(foySections).includes(r)), true, 0, '');

// --- Fotoğraf dosyaları ---
const imgDir = path.join(root, 'public', 'img', 'history');
const downloads = JSON.parse(fs.readFileSync(path.join(imgDir, '_downloads.json'), 'utf8'));
const photoSlugs = Object.keys(downloads);
const photoOk = photoSlugs.length >= 16 && photoSlugs.every((slug) => {
  const f = path.join(imgDir, `${slug}.webp`);
  return fs.existsSync(f) && fs.statSync(f).size <= 180 * 1024 && /Public domain|CC0|CC BY/i.test(downloads[slug].license) && !/NC|ND/.test(downloads[slug].license);
});
check('Gerçek fotoğraf ≥ 16 ve tümü ≤ 180 KB, uygun lisanslı', photoOk, true, 0, `(${photoSlugs.length} fotoğraf)`);
check('Tarihçe ve sahnelerdeki tüm fotoğraf dosyaları mevcut', [...new Set([...timeline.filter((t) => t.img).map((t) => t.img), ...photoSlugs.map((s) => `img/history/${s}.webp`)])].every((rel) => fs.existsSync(path.join(root, 'public', rel))), true, 0, '');

// --- Metin korumaları (geçmişte yakalanan/engellenen hatalı ifadeler) ---
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const guardList = [
  ['src/data/chapters/ch03.js', /sekiz megahertzlik harici kristal HSE/, 'saat ağacı HSE 8 MHz tanımı korunmalı', true],
  ['src/data/chapters/ch02.js', /AT büyüktür Flash/, 'linker anlatımında “AT büyüktür” kalmamalı'],
  ['src/data/chapters/ch05.js', /PSC sekiz ve ARR dokuz yüz doksan dokuz.{0,40}?yirmi kilohertz/, '20 kHz PWM örneği korunmalı', true],
  ['src/data/chapters/ch07.js', /yüz on beş bin iki yüz.{0,30}?baud/, 'UART 115200 örneği korunmalı', true],
  ['src/data/chapters/ch08.js', /0xCBF43926/, 'CRC-32 kontrol değeri korunmalı', true],
  ['src/data/chapters/ch11.js', /yedi yüz on saat/, 'pil ömrü 710 saat korunmalı', true],
  ['src/data/chapters/ch12.js', /yüzde doksan sekiz/, 'tamamlayıcı süzgeç α=0,98 korunmalı', true],
  ['src/chapters/ch05.js', /127320|127321|556\.0|0\.157/, 'yanlış timer/register sabiti yok'],
  ['src/chapters/ch01.js', /0x08008000/, 'bootloader adresi ch01’de geçmemeli (ch10’a ait)'],
  ['docs/QA-RAPORU.md', /__PLACEHOLDER__/, 'QA raporu doldurulmuş olmalı', true],
];
let gOk = 0;
for (const [file, re, msg, present] of guardList) {
  const fp = path.join(root, file);
  const txt = fs.existsSync(fp) ? fs.readFileSync(fp, 'utf8') : '';
  const clean = file === 'docs/QA-RAPORU.md'
    ? txt.length > 500
    : present ? re.test(txt) : !re.test(txt);
  if (clean) gOk++;
  console.log(`${clean ? '✓' : '✗'} metin koruması: ${msg}`);
}

let ok = 0;
for (const r of rows) {
  if (r.pass) ok++;
  console.log(`${r.pass ? '✓' : '✗'} ${r.name}: ${r.actual}${r.unit ? ' ' + r.unit : ''} (beklenen ≈ ${r.expected}${r.unit ? ' ' + r.unit : ''})`);
}
console.log(`\n${ok}/${rows.length} sayısal/veri kontrolü + ${gOk}/${guardList.length} metin koruması geçti.`);
if (ok !== rows.length || gOk !== guardList.length) process.exit(1);

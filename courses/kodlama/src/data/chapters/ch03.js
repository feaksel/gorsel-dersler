export default {
  id: 3,
  number: '03',
  label: 'İLK KOD',
  title: 'Hamming ve Sendrom Çözme',
  subtitle: '1950’de tek bir bitin yerini ikili olarak söyleyen kusursuz kod: Hamming(7,4), genişletilmiş (8,4) ve SECDED.',
  accent: '#6ee7b7',
  accent2: '#fbbf24',
  lab: 'hamming',
  scenes: [
    {
      id: 'ch03-s1',
      title: 'Richard Hamming ve Durup Kalan Makine',
      narration: `Bu hikâye bir öfkeyle başlar. Richard Hamming, Bell Laboratuvarları'ndaki röleli hesap makinesinin hata bulduğunda bütün işi durdurup kartları yeniden okumasından bıkmıştı. Kendine şu soruyu sordu: makine hatayı sezebiliyorsa, neden yerini de bulup düzeltemiyor? 1950'da yayımladığı makaleyle yalnızca bir kod değil, bütün kodlama teorisinin temel bir yapı taşını verdi. Hamming kodu, veri bitlerinin arasına yerleştirilen birkaç denetim bitiyle tek bir bitin bozulduğu her yerde o bitin tam adresini çıkarır. Üstelik bunu öyle verimli yapar ki, yedi bitlik dünyada oluşabilecek sekiz olasılığı, sekiz farklı sendromla eksiksiz eşler. Bu yüzden kusursuz kod diye anılır.`,
    },
    {
      id: 'ch03-s2',
      title: 'Hamming(7,4) Kodlayıcı',
      narration: `Hamming yedi dört kodunda dört bilgi biti, yedi bitlik kod kelimesine üç denetim bitiyle yayılır. Denetim bitleri numarası ikinin kuvveti olan konumlara, yani bir, iki ve dört numaralı yerlere yerleşir; bilgi bitleri ise üç, beş, altı ve yedi numaralı konumlara. Her denetim biti, konum numarasının ikili gösteriminde kendi biti bir olan bütün konumları çift yapar. Örneğin birinci denetim biti bir, üç, beş ve yedinci konumların XOR'unu sıfırlar. Mesaj 1011 ise birinci bilgi biti üçüncü konuma, ikincisi beşinci konuma, üçüncüsü altıncı konuma, dördüncüsü yedinci konuma gider. Hesaplar sonunda kod kelimesi 0110011 olur. Dikkat ederseniz her üç çiftlik denetimi de sağlanır.`,
    },
    {
      id: 'ch03-s3',
      title: 'Sendromla Tek Bit Düzeltme',
      narration: `Alıcı yedi bitlik bir kelime aldığında üç çiftlik denetimini yeniden hesaplar. Bunların sonucu üç bitlik sendromdur: sırasıyla bir, iki ve dört katsayılı denetimlerin çıktıları. Sendrom sıfırsa kelime geçerlidir. Sıfır değilse, üç bitin ikili değeri doğrudan bozulan konumun numarasını verir. Örneğin gönderilen 0110011 kelimesinin beşinci biti bozulup 0110111 alınırsa, sendromun bir ve dört bitleri bir, ikili biti sıfır çıkar; yani değer beştir. Alıcı beşinci biti ters çevirir ve kod kelimesini kusursuz geri kazanır. Sonra ilk, ikinci ve dördüncü konumlardaki denetim bitlerini atıp üçüncü, beşinci, altıncı ve yedinci konumlardan 1011 mesajını okur. Bütün bu işlem birkaç XOR kapısı kadar hızlıdır.`,
    },
    {
      id: 'ch03-s4',
      title: 'Genişletilmiş Kod ve SECDED',
      narration: `Tek hata düzeltmek çoğu uygulamada yeterli değildir; iki bitin birlikte bozulduğu fark edilmeden geçerse Hamming kodu yanlış bir kodu doğru sanabilir. Bunun için mevcut üç denetim bitine bir genel çiftlik biti eklenir: koddaki bütün bitlerin XOR'u sıfır olacak biçimde sekizinci bir bit daha konur. Böylece sekiz dört genişletilmiş Hamming kodu doğar ve en küçük mesafesi üçten dörde yükselir. Artık tek hata düzeltilir, çift hata ise kesinlikle yakalanır: sendrom sıfırdan farklı çıkıp genel çiftlik bozuk göründüğünde hata tek, genel çiftlik sağlam göründüğünde hata çifttir. Sunucu belleklerindeki ECC modülleri bu tek hata düzelt, çift hata sez mantığını, kısaca SECDED'i hâlâ kullanır.`,
    },
  ],
  quiz: [
    {
      q: 'Hamming(7,4) sistemli düzende mesaj bitleri d₁d₂d₃d₄ = 1011 ise kod kelimesi (p₁,p₂,d₁,p₄,d₂,d₃,d₄) nedir?',
      options: ['0110011', '1011000', '0111011', '1100110'],
      answer: 0,
      explain: 'p₁ = d₁⊕d₂⊕d₄ = 1⊕0⊕1 = 0; p₂ = d₁⊕d₃⊕d₄ = 1⊕1⊕1 = 1; p₄ = d₂⊕d₃⊕d₄ = 0⊕1⊕1 = 0. Yerleşim (p₁,p₂,d₁,p₄,d₂,d₃,d₄) → 0110011.',
    },
    {
      q: 'Gönderilen 0110011 kod kelimesinin 5. biti bozulup 0110111 alınırsa sendrom (s₁,s₂,s₄) ve hatalı konum ne olur?',
      options: ['(0,0,0) — hata yok', '(1,1,0) — konum 3', '(1,0,1) — konum 5', '(0,1,1) — konum 6'],
      answer: 2,
      explain: 's₁ = r₁⊕r₃⊕r₅⊕r₇ = 0⊕1⊕1⊕1 = 1; s₂ = r₂⊕r₃⊕r₆⊕r₇ = 1⊕1⊕1⊕1 = 0; s₄ = r₄⊕r₅⊕r₆⊕r₇ = 0⊕1⊕1⊕1 = 1. Sendrom değeri 1 + 2·0 + 4·1 = 5 → 5. bit düzeltilir.',
    },
  ],
};

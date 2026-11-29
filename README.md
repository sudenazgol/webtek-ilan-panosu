# Kampüs Kariyer — Staj ve İş Panosu

**Hazırlayan:** Sude Naz Göl  
**Canlı Site:** https://sudenazgol.github.io/webtek-ilan-panosu/

## Adımlar Boyunca Yapılanlar

- **Adım 0 (Depo ve Yayın):** `webtek-ilan-panosu` adlı herkese açık GitHub deposunu oluşturdum, bilgisayarıma klonladım ve GitHub Pages üzerinden yayına açtım.
- **Adım 1 (Anlamsal İskelet):** Sayfanın temel yapısını `header`, `nav`, `main`, `section` ve `footer` gibi anlamsal HTML5 etiketleriyle kurdum.
- **Adım 2 (Başvuru Formu):** Zorunlu alanları, `05` ile başlayan 11 haneli telefon kuralını (`pattern`), e-posta ve URL doğrulamasını içeren formu oluşturdum. `form.js` ile sayfa yenilenmeden bildirim gösterilmesini sağladım.
- **Adım 3 (Tema):** Öğrenci numaramın son 3 hanesinden gelen `29` ton değerini `:root` üzerinde `--ton` değişkenine atayarak `stil.css` içinde sıcak bir renk teması oluşturdum.
- **Adım 4 (Duyarlı Izgara):** `#ilanlar` listesini CSS Grid (`repeat(auto-fit, minmax(280px, 1fr))`) ile mobil cihazlarda tek sütun, geniş ekranlarda çoklu sütun olacak şekilde düzenledim.
- **Adım 5 (Veriden Üretim):** `app.js` içindeki `fetch` ve JSON okuma kısımlarını tamamladım; `ilanlar.json` dosyasına Ordu ve Sakarya şehirlerinden iki yeni hayali ilan ekledim.
- **Adım 6 (Süzgeç ve Arama):** Alana göre seçim kutusu (`#alan`) ve pozisyon/firma adına göre anlık arama kutusu (`#arama`) ekleyip ikisinin birlikte çalışmasını sağladım.
- **Adım 7 (Başvuracaklarım ve localStorage):** Kartlara ekle/çıkar düğmeleri ve başlık yanına sayaç koydum. Seçilen ilanları `localStorage` içinde `basvuracaklarim` anahtarıyla saklayarak sayfa yenilendiğinde korunmasını sağladım.
- **Adım 8 (Modüllere Bölme):** Veri çekme işlevini `veri.js` dosyasına `export` ile taşıdım, `app.js` içinde `import` ile çağırdım ve `index.html` betik etiketini `type="module"` yaptım.

## Yapay Zekâ Kullanımı

Adımları takip ederken takıldığım noktalarda hata ayıklama, CSS düzeni ve JavaScript mantığını anlamak için yapay zekâdan rehberlik aldım. Her adımdaki deneyleri ve tarayıcı kontrollerini kendim uygulayıp doğruladım.

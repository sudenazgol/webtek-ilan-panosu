// app.js: ilanlar.json dosyasını okur, süzer, kartları basar ve başvuracaklarım listesini yönetir.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch çalışmaz.

const ADRES = "ilanlar.json";
const ANAHTAR = "basvuracaklarim";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = {
  "on-yuz": "Ön yüz",
  "arka-uc": "Arka uç",
  veri: "Veri",
  sistem: "Sistem",
};

let ilanlar = [];
let liste = JSON.parse(localStorage.getItem(ANAHTAR) || "[]");

// Sayacı günceller.
function sayaciGuncelle() {
  $("#liste-sayisi").textContent = `Başvuracaklarım: ${liste.length}`;
}

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent =
    `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  const eklendi = liste.includes(ilan.id);
  dugme.textContent = eklendi ? "Listemden çıkar" : "Listeme ekle";
  if (eklendi) dugme.classList.add("listede");

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(gosterilecek) {
  $("#ilanlar").replaceChildren(...gosterilecek.map(kart));
  if (gosterilecek.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${gosterilecek.length} ilan`);
}

// Seçili alana ve arama metnine göre ilanları süzer.
function suz() {
  const seciliAlan = $("#alan").value;
  const aranan = $("#arama").value.trim().toLocaleLowerCase("tr");

  const suzulmus = ilanlar.filter((ilan) => {
    const alanUyuyor = seciliAlan === "" || ilan.alan === seciliAlan;
    const metinUyuyor =
      aranan === "" ||
      ilan.pozisyon.toLocaleLowerCase("tr").includes(aranan) ||
      ilan.firma.toLocaleLowerCase("tr").includes(aranan);
    return alanUyuyor && metinUyuyor;
  });

  ciz(suzulmus);
}

// Olay delegasyonu: tüm .basvur tıklamalarını #ilanlar üzerinde yakala.
$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest(".basvur");
  if (!dugme) return;

  const id = Number(dugme.closest(".kart").dataset.id);
  if (liste.includes(id)) {
    liste = liste.filter((x) => x !== id);
  } else {
    liste.push(id);
  }

  localStorage.setItem(ANAHTAR, JSON.stringify(liste));
  sayaciGuncelle();
  suz();
});

$("#alan").addEventListener("change", suz);
$("#arama").addEventListener("input", suz);

async function baslat() {
  sayaciGuncelle();
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    const yanit = await fetch(ADRES);

    if (!yanit.ok) throw new Error("HTTP " + yanit.status);

    ilanlar = await yanit.json();

    suz();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

baslat();

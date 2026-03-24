# Görev Listesi — Mini Kalori Takip Uygulaması

Kaynak: `prd.md`

---

## Faz 1 — Proje iskeleti

- [x] **T1.1** HTML sayfa iskeleti: başlık, ana bölümler, semantik yapı (`index.html` veya eşdeğeri).
- [x] **T1.2** Veri girişi alanları: yiyecek seçimi için açılır menü (`select`), gramaj için sayısal giriş (`input`).
- [x] **T1.3** Aksiyon butonları: "Listeye Ekle", "Günlük Raporu PDF İndir" (PRD’deki akışa uygun etiketler).
- [x] **T1.4** Liste alanı: eklenen öğelerin gösterileceği konteyner (tablo veya liste yapısı).

## Faz 2 — Hazır yiyecek kütüphanesi ve hesaplama

- [x] **T2.1** Arka planda sabit yiyecek verisi: her öğe için ad + 100 g başına kalori (ör. elma, tavuk, pirinç ve diğer temel öğeler).
- [x] **T2.2** Seçilen yiyecek + gramajdan kalori hesabı: `(gram / 100) * kalori_per_100g`, yuvarlama kuralları net olsun.
- [x] **T2.3** Geçersiz giriş kontrolü: boş seçim, negatif/sıfır gramaj, sayı olmayan değerler için kullanıcıya net geri bildirim.

## Faz 3 — Liste ve toplam

- [x] **T3.1** "Listeye Ekle" ile satır ekleme: görünümde **yiyecek adı — gramaj — hesaplanan kalori** (PRD, bölüm 2).
- [x] **T3.2** Listenin en altında **toplam kalori** göstergesi; görsel olarak vurgulu (tipografi veya renk).
- [x] **T3.3** **Listeden silme / düzeltme:** eklenen satırı kaldırma (başarı kriteri — PRD bölüm 5); toplamın güncellenmesi.

## Faz 4 — PDF dışa aktarım

- [x] **T4.1** jsPDF (ve gerekirse eklenti) projeye dahil etme (CDN veya paket yöneticisi — PRD bölüm 4).
- [x] **T4.2** Tek tıkla indirme: günlük liste + toplam kaloriyi içeren PDF üretimi.
- [x] **T4.3** PDF biçimi: okunaklı başlık, satırlar, toplam; düzgün hizalama ve boşluklar (PRD bölüm 5).

## Faz 5 — Arayüz ve kalite

- [x] **T5.1** CSS ile temiz, modern, sade arayüz; mobilde kullanılabilir temel düzen.
- [x] **T5.2** Matematik doğruluğu: birkaç bilinen örnek (ör. 100 g elma 52 kcal → 150 g = 78) ile manuel kontrol.
- [x] **T5.3** Son gezinti: PRD bölüm 3 kullanıcı akışının uçtan uca çalışması.

---

## Özet bağı (PRD başarı kriterleri)

| Kriter | İlgili görevler |
|--------|------------------|
| Hesap hatasız | T2.2, T5.2 |
| Listeden silinebilirlik | T3.3 |
| PDF okunaklı | T4.2, T4.3 |

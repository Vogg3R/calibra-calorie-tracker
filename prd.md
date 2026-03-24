# Ürün Gereksinim Belgesi (PRD): Mini Kalori Takip Uygulaması

## 1. Projenin Amacı
Kullanıcıların gün içinde yediklerini ve bu yiyeceklerin gramajlarını girerek, aldıkları toplam kaloriyi zahmetsizce görebilmelerini sağlamak. Ayrıca, bu bilgileri diledikleri zaman bir PDF raporu olarak indirip saklayabilmelerine olanak tanımak.

## 2. Uygulamanın Temel Özellikleri

* **Hazır Yiyecek Kütüphanesi:** Uygulamanın içinde (arka planda) elma, tavuk, pirinç gibi temel yiyeceklerin 100 gramındaki kalori değerleri hazır bulunacak. Kullanıcının bunları internetten araştırmasına gerek kalmayacak.
* **Kolay Veri Girişi:** Ekranda iki basit kutucuk olacak:
    1. Yiyecek seçimi (Açılır menüden yiyecek seçilecek)
    2. Gramaj girişi (Örn: 150 gram)
* **Anında Hesaplama:** Kullanıcı "Ekle" butonuna bastığı an, uygulama o yiyeceğin kalorisini otomatik hesaplayacak (Örn: 100 gram elma 52 kaloriyse, 150 gram elma 78 kalori olarak hesaplanacak).
* **Günlük Liste Görünümü:** Eklenen her yiyecek, alt alta bir liste halinde görünecek. Listede şunlar yazacak: *Yiyeceğin Adı - Gramajı - Hesaplanan Kalorisi*.
* **Toplam Kalori Sayacı:** Listenin en altında, o güne kadar eklenen tüm yiyeceklerin toplam kalorisi vurgulu bir şekilde yazacak.
* **PDF İndirme Butonu:** Tek bir tıklama ile ekrandaki liste ve toplam kalori şık bir PDF dosyasına dönüşüp kullanıcının cihazına inecek.

## 3. Kullanıcı Deneyimi Akışı

1. Kullanıcı web sayfasını açar. Temiz ve basit bir arayüzle karşılaşır.
2. "Yiyecek Seç" menüsünden tükettiği yemeği bulur.
3. "Kaç Gram Yedin?" kutusuna miktarı yazar.
4. "Listeye Ekle" butonuna tıklar.
5. Yiyecek hemen aşağıdaki tabloya düşer ve en alttaki "Toplam Kalori" güncellenir.
6. Dilediği an "Günlük Raporu PDF İndir" butonuna basar ve dosyasını alır.

## 4. Teknik Yol Haritası

* **HTML:** Sayfanın iskeletini, butonları ve veri giriş alanlarını oluşturmak için.
* **CSS:** Arayüzün temiz, modern ve kullanıcı dostu görünmesini sağlamak için.
* **JavaScript:** Kalori hesaplamalarını yapmak, listeyi dinamik olarak güncellemek ve uygulamanın mantığını kurmak için.
* **jsPDF:** Ekrandaki verileri hızlıca PDF formatına dönüştürüp indirmeyi sağlayan yardımcı kütüphane olarak.

## 5. Başarı Kriterleri
* Girilen gramaj ve yiyecek eşleşmelerinde matematiksel hesabın hatasız çalışması.
* Eklenen yiyeceklerin listeden silinebilmesi (hata düzeltme imkanı).
* İndirilen PDF dosyasının düzgün biçimlendirilmiş ve okunaklı olması.
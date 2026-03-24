/* global html2canvas, jspdf */

/**
 * unit 'gram' | 'ml': kcal = 100 g veya 100 ml başına kalori
 * unit 'adet': kcal = 1 adet (tipik porsiyon) için tahmini kalori
 */
const FOODS = [
  { id: 'su', name: { tr: 'Su', en: 'Water' }, unit: 'ml', kcal: 0 },
  { id: 'beyaz-ekmek', name: { tr: 'Beyaz Ekmek', en: 'White Bread' }, unit: 'gram', kcal: 277 },
  { id: 'tam-bugday-ekmegi', name: { tr: 'Tam Buğday Ekmeği', en: 'Whole Wheat Bread' }, unit: 'gram', kcal: 247 },
  { id: 'simit', name: { tr: 'Simit', en: 'Simit (Turkish Bagel)' }, unit: 'adet', kcal: 290 },
  { id: 'pogaca', name: { tr: 'Poğaça (Peynirli/Patatesli)', en: 'Pastry (Cheese/Potato)' }, unit: 'adet', kcal: 295 },
  { id: 'tost', name: { tr: 'Tost (Kaşarlı/Sucuklu)', en: 'Toast (Cheese/Sucuk)' }, unit: 'adet', kcal: 310 },
  { id: 'beyaz-peynir', name: { tr: 'Beyaz Peynir', en: 'White Cheese' }, unit: 'gram', kcal: 289 },
  { id: 'kasar-peyniri', name: { tr: 'Kaşar Peyniri', en: 'Kashar Cheese' }, unit: 'gram', kcal: 353 },
  { id: 'tulum-peynir', name: { tr: 'Tulum Peynir', en: 'Tulum Cheese' }, unit: 'gram', kcal: 370 },
  { id: 'krem-peynir', name: { tr: 'Krem Peynir', en: 'Cream Cheese' }, unit: 'gram', kcal: 340 },
  { id: 'siyah-zeytin', name: { tr: 'Siyah Zeytin', en: 'Black Olive' }, unit: 'adet', kcal: 15 },
  { id: 'yesil-zeytin', name: { tr: 'Yeşil Zeytin', en: 'Green Olive' }, unit: 'adet', kcal: 12 },
  { id: 'haslanmis-yumurta', name: { tr: 'Haşlanmış Yumurta', en: 'Boiled Egg' }, unit: 'adet', kcal: 75 },
  { id: 'omlet', name: { tr: 'Çırpılmış Yumurta (Omlet)', en: 'Scrambled Egg (Omelet)' }, unit: 'adet', kcal: 150 },
  { id: 'bal-recel', name: { tr: 'Bal / Reçel', en: 'Honey / Jam' }, unit: 'gram', kcal: 304 },
  { id: 'fistik-ezmesi', name: { tr: 'Fıstık Ezmesi', en: 'Peanut Butter' }, unit: 'gram', kcal: 588 },
  { id: 'kakaolu-findik-kremasi', name: { tr: 'Kakaolu Fındık Kreması', en: 'Chocolate Hazelnut Spread' }, unit: 'gram', kcal: 530 },
  { id: 'su-boregi', name: { tr: 'Su Böreği', en: 'Water Borek' }, unit: 'gram', kcal: 280 },
  { id: 'kruvasan', name: { tr: 'Kruvasan', en: 'Croissant' }, unit: 'adet', kcal: 406 },
  { id: 'yulaf-ezmesi', name: { tr: 'Yulaf Ezmesi', en: 'Oatmeal' }, unit: 'gram', kcal: 370 },
  { id: 'tavuk-gogsu', name: { tr: 'Tavuk Göğsü (Izgara/Haşlama)', en: 'Chicken Breast (Grilled/Boiled)' }, unit: 'gram', kcal: 120 },
  { id: 'kofte', name: { tr: 'Köfte (Anne köftesi)', en: 'Meatball (Homestyle)' }, unit: 'adet', kcal: 55 },
  { id: 'dana-eti', name: { tr: 'Dana Eti (Biftek/Antrikot)', en: 'Beef (Steak/Sirloin)' }, unit: 'gram', kcal: 250 },
  { id: 'sosis', name: { tr: 'Sosis', en: 'Sausage' }, unit: 'adet', kcal: 85 },
  { id: 'sucuk', name: { tr: 'Sucuk', en: 'Turkish Sausage (Sucuk)' }, unit: 'gram', kcal: 330 },
  { id: 'ton-baligi-konserve', name: { tr: 'Ton Balığı (Konserve)', en: 'Canned Tuna' }, unit: 'gram', kcal: 110 },
  { id: 'somon-baligi', name: { tr: 'Somon Balığı (Izgara)', en: 'Grilled Salmon' }, unit: 'gram', kcal: 206 },
  { id: 'sut-tam-yagli', name: { tr: 'Tam Yağlı İnek Sütü', en: 'Whole Milk' }, unit: 'ml', kcal: 61 },
  { id: 'yogurt', name: { tr: 'Yoğurt', en: 'Yogurt' }, unit: 'gram', kcal: 61 },
  { id: 'suzme-yogurt', name: { tr: 'Süzme Yoğurt', en: 'Strained Yogurt' }, unit: 'gram', kcal: 110 },
  { id: 'ayran', name: { tr: 'Ayran', en: 'Ayran' }, unit: 'ml', kcal: 37 },
  { id: 'kefir', name: { tr: 'Kefir', en: 'Kefir' }, unit: 'ml', kcal: 65 },
  { id: 'cacik', name: { tr: 'Cacık', en: 'Cacik (Yogurt & Cucumber)' }, unit: 'ml', kcal: 45 },
  { id: 'tereyagi', name: { tr: 'Tereyağı', en: 'Butter' }, unit: 'gram', kcal: 744 },
  { id: 'zeytinyagi', name: { tr: 'Zeytinyağı', en: 'Olive Oil' }, unit: 'ml', kcal: 884 },
  { id: 'aycicek-yagi', name: { tr: 'Ayçiçek Yağı', en: 'Sunflower Oil' }, unit: 'ml', kcal: 820 },
  { id: 'pilav-pirinc', name: { tr: 'Pirinç Pilavı', en: 'Rice Pilaf' }, unit: 'gram', kcal: 160 },
  { id: 'pilav-bulgur', name: { tr: 'Bulgur Pilavı', en: 'Bulgur Pilaf' }, unit: 'gram', kcal: 115 },
  { id: 'makarna-sade', name: { tr: 'Makarna (Sade)', en: 'Pasta (Plain)' }, unit: 'gram', kcal: 158 },
  { id: 'kuru-fasulye', name: { tr: 'Kuru Fasulye', en: 'White Bean Stew' }, unit: 'gram', kcal: 110 },
  { id: 'nohut', name: { tr: 'Nohut', en: 'Chickpeas' }, unit: 'gram', kcal: 120 },
  { id: 'barbunya-pilaki', name: { tr: 'Barbunya Pilaki', en: 'Borlotti Beans (Pilaki)' }, unit: 'gram', kcal: 140 },
  { id: 'taze-fasulye-yemegi', name: { tr: 'Taze Fasulye Yemeği', en: 'Green Bean Stew' }, unit: 'gram', kcal: 60 },
  { id: 'ispanak-yemegi', name: { tr: 'Ispanak Yemeği', en: 'Spinach Dish' }, unit: 'gram', kcal: 70 },
  { id: 'patates-yemegi', name: { tr: 'Patates Yemeği', en: 'Potato Stew' }, unit: 'gram', kcal: 85 },
  { id: 'karniyarik', name: { tr: 'Karnıyarık', en: 'Stuffed Eggplant (Karniyarik)' }, unit: 'adet', kcal: 190 },
  { id: 'zeytinyagli-yaprak-sarma', name: { tr: 'Zeytinyağlı Yaprak Sarma', en: 'Stuffed Grape Leaves' }, unit: 'adet', kcal: 35 },
  { id: 'biber-dolmasi', name: { tr: 'Biber Dolması', en: 'Stuffed Bell Pepper' }, unit: 'adet', kcal: 150 },
  { id: 'manti', name: { tr: 'Mantı', en: 'Manti (Turkish Dumplings)' }, unit: 'gram', kcal: 170 },
  { id: 'corba-mercimek', name: { tr: 'Mercimek Çorbası', en: 'Lentil Soup' }, unit: 'ml', kcal: 45 },
  { id: 'corba-tavuk-suyu', name: { tr: 'Tavuk Suyu Çorba', en: 'Chicken Broth Soup' }, unit: 'ml', kcal: 35 },
  { id: 'corba-tarhana', name: { tr: 'Tarhana Çorbası', en: 'Tarhana Soup' }, unit: 'ml', kcal: 40 },
  { id: 'corba-ezogelin', name: { tr: 'Ezogelin Çorbası', en: 'Ezogelin Soup' }, unit: 'ml', kcal: 45 },
  { id: 'corba-kelle-paca', name: { tr: 'Kelle Paça Çorbası', en: 'Head & Trotter Soup' }, unit: 'ml', kcal: 90 },
  { id: 'pizza', name: { tr: 'Pizza (Karışık/Margarita)', en: 'Pizza (Mixed/Margherita)' }, unit: 'adet', kcal: 260 },
  { id: 'tavuk-doner', name: { tr: 'Tavuk Döner', en: 'Chicken Doner' }, unit: 'adet', kcal: 450 },
  { id: 'et-doner', name: { tr: 'Et Döner', en: 'Meat Doner' }, unit: 'adet', kcal: 550 },
  { id: 'iskender-kebap', name: { tr: 'İskender Kebap', en: 'Iskender Kebab' }, unit: 'adet', kcal: 750 },
  { id: 'adana-kebap', name: { tr: 'Adana Kebap', en: 'Adana Kebab' }, unit: 'adet', kcal: 600 },
  { id: 'kiymali-pide', name: { tr: 'Kıymalı Pide', en: 'Minced Meat Pide' }, unit: 'adet', kcal: 650 },
  { id: 'lahmacun', name: { tr: 'Lahmacun', en: 'Lahmacun' }, unit: 'adet', kcal: 190 },
  { id: 'hamburger', name: { tr: 'Hamburger', en: 'Hamburger' }, unit: 'adet', kcal: 530 },
  { id: 'cig-kofte', name: { tr: 'Çiğ Köfte (Etsiz)', en: 'Cig Kofte (Meatless)' }, unit: 'adet', kcal: 55 },
  { id: 'patates-kizartmasi', name: { tr: 'Patates Kızartması', en: 'French Fries' }, unit: 'gram', kcal: 311 },
  { id: 'patates-cipsi', name: { tr: 'Patates Cipsi', en: 'Potato Chips' }, unit: 'gram', kcal: 536 },
  { id: 'kuruyemis-karisik', name: { tr: 'Karışık Kuruyemiş', en: 'Mixed Nuts' }, unit: 'gram', kcal: 595 },
  { id: 'aycekirdegi', name: { tr: 'Ayçekirdeği', en: 'Sunflower Seeds' }, unit: 'gram', kcal: 584 },
  { id: 'kabak-cekirdegi', name: { tr: 'Kabak Çekirdeği', en: 'Pumpkin Seeds' }, unit: 'gram', kcal: 560 },
  { id: 'ceviz', name: { tr: 'Ceviz', en: 'Walnut' }, unit: 'adet', kcal: 30 },
  { id: 'findik', name: { tr: 'Fındık', en: 'Hazelnut' }, unit: 'gram', kcal: 628 },
  { id: 'badem', name: { tr: 'Badem', en: 'Almond' }, unit: 'gram', kcal: 598 },
  { id: 'cikolata', name: { tr: 'Çikolata (Sütlü/Bitter)', en: 'Chocolate (Milk/Dark)' }, unit: 'gram', kcal: 528 },
  { id: 'biskuvi-gofret', name: { tr: 'Bisküvi / Gofret', en: 'Biscuit / Wafer' }, unit: 'gram', kcal: 450 },
  { id: 'baklava', name: { tr: 'Baklava', en: 'Baklava' }, unit: 'adet', kcal: 160 },
  { id: 'sutlac', name: { tr: 'Sütlaç', en: 'Rice Pudding' }, unit: 'adet', kcal: 260 },
  { id: 'dondurma-sutlu', name: { tr: 'Dondurma (Sütlü)', en: 'Ice Cream (Dairy)' }, unit: 'gram', kcal: 207 },
  { id: 'kek', name: { tr: 'Kek', en: 'Cake' }, unit: 'gram', kcal: 350 },
  { id: 'cay-sekerli', name: { tr: 'Çay (1 Küp Şekerli)', en: 'Tea (1 Sugar Cube)' }, unit: 'ml', kcal: 10 },
  { id: 'turk-kahvesi', name: { tr: 'Türk Kahvesi (Sade)', en: 'Turkish Coffee (Plain)' }, unit: 'ml', kcal: 2 },
  { id: 'filtre-kahve', name: { tr: 'Filtre Kahve (Sade)', en: 'Filter Coffee (Black)' }, unit: 'ml', kcal: 2 },
  { id: 'latte-cappuccino', name: { tr: 'Latte / Cappuccino', en: 'Latte / Cappuccino' }, unit: 'ml', kcal: 45 },
  { id: 'kola-gazli', name: { tr: 'Kola / Gazlı İçecekler', en: 'Cola / Soft Drinks' }, unit: 'ml', kcal: 38 },
  { id: 'enerji-icecegi', name: { tr: 'Enerji İçeceği', en: 'Energy Drink' }, unit: 'ml', kcal: 45 },
  { id: 'maden-suyu', name: { tr: 'Maden Suyu (Sade)', en: 'Sparkling Water (Plain)' }, unit: 'ml', kcal: 0 },
  { id: 'meyve-suyu', name: { tr: 'Meyve Suyu (Paketli)', en: 'Fruit Juice (Packaged)' }, unit: 'ml', kcal: 45 },
  { id: 'elma', name: { tr: 'Elma', en: 'Apple' }, unit: 'adet', kcal: 78 },
  { id: 'muz', name: { tr: 'Muz', en: 'Banana' }, unit: 'adet', kcal: 105 },
  { id: 'mandalina-portakal', name: { tr: 'Mandalina / Portakal', en: 'Mandarin / Orange' }, unit: 'adet', kcal: 50 },
  { id: 'armut', name: { tr: 'Armut', en: 'Pear' }, unit: 'adet', kcal: 60 },
  { id: 'seftali', name: { tr: 'Şeftali', en: 'Peach' }, unit: 'adet', kcal: 50 },
  { id: 'cilek', name: { tr: 'Çilek', en: 'Strawberry' }, unit: 'gram', kcal: 32 },
  { id: 'karpuz', name: { tr: 'Karpuz', en: 'Watermelon' }, unit: 'gram', kcal: 30 },
  { id: 'kavun', name: { tr: 'Kavun', en: 'Melon' }, unit: 'gram', kcal: 34 },
  { id: 'uzum', name: { tr: 'Üzüm', en: 'Grapes' }, unit: 'gram', kcal: 69 },
  { id: 'kiraz', name: { tr: 'Kiraz', en: 'Cherries' }, unit: 'gram', kcal: 63 },
  { id: 'domates', name: { tr: 'Domates', en: 'Tomato' }, unit: 'adet', kcal: 22 },
  { id: 'salatalik', name: { tr: 'Salatalık', en: 'Cucumber' }, unit: 'adet', kcal: 15 },
  { id: 'sogan', name: { tr: 'Soğan', en: 'Onion' }, unit: 'adet', kcal: 40 },
  { id: 'havuc', name: { tr: 'Havuç', en: 'Carrot' }, unit: 'adet', kcal: 25 },
  { id: 'patlican', name: { tr: 'Patlıcan', en: 'Eggplant' }, unit: 'gram', kcal: 25 },
  { id: 'marul-salata', name: { tr: 'Marul / Yeşillik Salata', en: 'Lettuce / Leafy Salad' }, unit: 'gram', kcal: 15 },
]

const foodById = Object.fromEntries(FOODS.map((f) => [f.id, f]))

const LANG_KEY = 'calorietracker-lang'
const THEME_KEY = 'calorietracker-theme'

let currentLang = 'tr'

const getFoodDisplayName = (food) => {
  if (!food) return ''
  const n = food.name
  if (n && typeof n === 'object') {
    if (currentLang === 'en') return n.en || n.tr || ''
    return n.tr || n.en || ''
  }
  if (typeof n === 'string') return n
  return ''
}

const getSortedFoods = () =>
  [...FOODS].sort((a, b) =>
    getFoodDisplayName(a).localeCompare(getFoodDisplayName(b), currentLang === 'tr' ? 'tr' : 'en', {
      sensitivity: 'base',
    }),
  )

const normLocale = (s) =>
  currentLang === 'tr' ? s.toLocaleLowerCase('tr-TR') : s.toLowerCase()

/**
 * Netlify vb. ortamlarda yol /history.html veya temiz URL /history olabilir.
 * DOM yedek kontrolü: geçmiş kökü var, ana takip formu yoksa geçmiş sayfası sayılır.
 */
const isHistoryPage = () => {
  const path = (window.location.pathname || '').replace(/\/+$/, '')
  const lower = path.toLowerCase()
  if (lower.endsWith('history.html') || lower.endsWith('/history')) return true
  return Boolean(document.getElementById('history-list-root') && !document.getElementById('entry-form'))
}

const STRINGS = {
  tr: {
    skipLink: 'Ana içeriğe atla',
    appTitle: 'Calibra',
    appSubtitle:
      "Kişisel beslenme asistanınız Calibra'ya hoş geldiniz! Günlük hedefinizi belirleyin, dilediğiniz yiyeceği ekleyerek kalorilerinizi takip edin ve Vücut Kitle İndeksinizi (BMI) hesaplayarak sağlığınızı kontrol altına alın.",
    metaDescription:
      'Günlük yediklerinizi miktarla kaydedin; liste bu cihazda saklanır. Toplam kalori ve PDF raporu.',
    docTitle: 'Calibra',
    sectionNewEntry: 'Yeni Kayıt',
    labelFoodSelect: 'Yiyecek veya İçecek Seç',
    foodPlaceholder: 'Ara veya seç…',
    foodHint: 'Yazarak arayın veya listeden seçin; Türkçe alfaya göre sıralı listedir',
    ariaFoodClear: 'Yiyecek seçimini temizle',
    ariaFoodToggle: 'Yiyecek listesini aç veya kapat',
    amountGramLabel: 'Kaç gram yedin?',
    amountGramPh: 'Örn: 150',
    amountGramHint: 'Gram cinsinden miktar',
    amountAdetLabel: 'Kaç adet yedin?',
    amountAdetPh: 'Örn: 2',
    amountAdetHint: 'Adet cinsinden miktar',
    amountMlLabel: 'Ne kadar tükettin? (ml)',
    amountMlPh: 'Örn: 250',
    amountMlHint: 'Mililitre cinsinden miktar',
    submitAdd: 'Listeye Ekle',
    listToday: 'Bugünkü Liste',
    saveDayBtn: 'Günü Kaydet',
    myRecordsBtn: 'Kayıtlarım',
    saveDayConfirm:
      'Bugünün kaydını geçmişe ekleyip listeyi sıfırlamak istediğinize emin misiniz?',
    saveDayNeedItems: 'Kaydetmek için önce listeye en az bir yiyecek ekleyin.',
    saveDaySuccess: 'Gün kaydedildi; liste temizlendi.',
    recordNameLabel: 'Kayıt ismi',
    recordNamePh: 'Kayıt ismi (isteğe bağlı)...',
    historyCardRecordedOn: 'Tarih: {date}',
    historyClearAllBtn: 'Tüm Kayıtları Sil',
    historyClearAllConfirm: 'Tüm geçmiş kayıtları silmek istediğinize emin misiniz?',
    historyDeleteOneConfirm: 'Bu geçmiş kaydını silmek istediğinize emin misiniz?',
    historyDeleteRecordAria: 'Geçmiş kaydını sil: {title}',
    historyFoodsSectionAria: 'Kaydedilen yiyecekler',
    listActionsGroupAria: 'Liste eylemleri',
    historyDocTitle: 'Calibra — Geçmiş',
    historyMetaDescription: 'Kayıtlı günlük kalori geçmişinizi görüntüleyin.',
    historyHeading: 'Geçmiş Kayıtlarım',
    historyIntro: 'Kaydettiğiniz günlük toplamlar bu cihazda saklanır.',
    historyBackBtn: 'Takip ekranına dön',
    historyEmpty: 'Henüz bir kayıt bulunmuyor.',
    historyCardTotal: 'Toplam: {kcal} kcal',
    historyCardGoal: 'Hedef: {goal} kcal',
    historyCardNoGoal: 'Hedef belirtilmedi',
    pdfButton: 'Günlük Raporu PDF Olarak İndir',
    ariaPdf: 'Günlük raporu PDF olarak indir',
    tableCaption: 'Eklenen yiyecekler, miktarlar ve hesaplanan kaloriler',
    colFood: 'Yiyecek',
    colAmount: 'Miktar',
    colCal: 'Kalori',
    colActions: 'İşlemler',
    emptyHint: 'Henüz kayıt yok. Yukarıdan yiyecek ekleyin.',
    clearListBtn: 'Listeyi Temizle',
    clearListConfirm: 'Tüm listeyi temizlemek istediğinize emin misiniz?',
    totalCal: 'Toplam Kalori',
    footerCredit: 'Designed by Yağız Efe Yılmazer',
    noFoodMatch: 'Eşleşen yiyecek yok',
    errInvalidFood: 'Lütfen listeden geçerli bir yiyecek seçin.',
    errEmptyAdet: 'Lütfen adet girin.',
    errEmptyMl: 'Lütfen mililitre girin.',
    errEmptyGram: 'Lütfen gram girin.',
    errNanAmount: 'Miktar sayı olmalıdır.',
    errAmountPositive: 'Miktar sıfırdan büyük olmalıdır.',
    pdfNeedItems: 'PDF oluşturmak için önce listeye en az bir yiyecek ekleyin.',
    pdfLibFail: 'PDF kütüphaneleri yüklenemedi. Bağlantınızı kontrol edip yenileyin.',
    pdfPreparing: 'Hazırlanıyor…',
    pdfFail: 'PDF oluşturulurken bir hata oluştu. Tekrar deneyin.',
    deleteRecord: 'Sil: {name}',
    unknownRecord: 'Bilinmeyen kayıt',
    ariaLangTr: 'Türkçe',
    ariaLangEn: 'English',
    ariaThemeDark: 'Koyu moda geç',
    ariaThemeLight: 'Açık moda geç',
    toolbarAria: 'Dil ve görünüm',
    labelDailyGoal: 'Günlük kalori hedefi (kcal)',
    dailyGoalHint: 'Hedefinizi kcal cinsinden girin; ilerleme aşağıda güncellenir.',
    dailyGoalPh: 'Örn: 2000',
    dailyGoalHeading: 'Günlük hedef: {goal} kcal',
    dailyGoalRatio: '{current} / {goal} kcal ({pct}%)',
    dailyGoalAria: 'Günlük kalori ilerlemesi: {current} / {goal} kilokalori',
    customFoodToggle: '+ Listede yok mu? Kendin ekle',
    labelCustomFoodName: 'Yiyecek adı',
    labelCustomKcal: 'Kalori değeri (kcal)',
    customFoodNamePh: 'Örn: Ev yapımı çorba',
    customKcalPh: 'Örn: 250',
    submitCustomAdd: 'Listeye Ekle',
    errCustomName: 'Lütfen yiyecek adı girin.',
    errCustomKcalEmpty: 'Lütfen kalori değeri girin.',
    errCustomKcalInvalid: 'Kalori pozitif bir sayı olmalıdır.',
    bmiTitle: 'BMI hesaplayıcı',
    bmiIntro: 'Boy ve kilonuzu girerek vücut kitle indeksinizi öğrenin (yalnızca bilgilendirme amaçlıdır).',
    labelBmiHeight: 'Boy (cm)',
    labelBmiWeight: 'Kilo (kg)',
    bmiHeightPh: 'Örn: 175',
    bmiWeightPh: 'Örn: 70',
    bmiCalcButton: 'Hesapla',
    bmiResultLine: 'BMI: {value} — {category}',
    bmiCategoryUnderweight: 'Zayıf',
    bmiCategoryNormal: 'Normal kilodasınız',
    bmiCategoryOverweight: 'Fazla kilolusunuz',
    bmiCategoryObese: 'Obez',
    errBmiHeight: 'Lütfen geçerli bir boy (cm) girin.',
    errBmiWeight: 'Lütfen geçerli bir kilo (kg) girin.',
    errBmiRange: 'Boy ve kilo makul aralıkta olmalıdır.',
    voiceSearchAria: 'Sesli arama — mikrofona tıklayıp yiyecek adını söyleyin',
  },
  en: {
    skipLink: 'Skip to main content',
    appTitle: 'Calibra',
    appSubtitle:
      'Welcome to Calibra, your personal nutrition assistant! Set your daily goal, track your calories by adding any food you want, and take control of your health by calculating your Body Mass Index (BMI).',
    metaDescription:
      'Track meals by amount; data stays on this device. Totals and PDF export.',
    docTitle: 'Calibra',
    sectionNewEntry: 'New entry',
    labelFoodSelect: 'Select Food or Drink',
    foodPlaceholder: 'Search or pick…',
    foodHint: 'Type to filter or choose from the list (sorted A–Z)',
    ariaFoodClear: 'Clear food selection',
    ariaFoodToggle: 'Open or close food list',
    amountGramLabel: 'How many grams?',
    amountGramPh: 'e.g. 150',
    amountGramHint: 'Amount in grams',
    amountAdetLabel: 'How many pieces?',
    amountAdetPh: 'e.g. 2',
    amountAdetHint: 'Number of pieces',
    amountMlLabel: 'How much did you consume? (ml)',
    amountMlPh: 'e.g. 250',
    amountMlHint: 'Amount in millilitres',
    submitAdd: 'Add to list',
    listToday: "Today's list",
    saveDayBtn: 'Save day',
    myRecordsBtn: 'My records',
    saveDayConfirm: 'Save today to history and clear the current list?',
    saveDayNeedItems: 'Add at least one item to the list before saving the day.',
    saveDaySuccess: 'Day saved; list cleared.',
    recordNameLabel: 'Record name',
    recordNamePh: 'Record name (optional)...',
    historyCardRecordedOn: 'Date: {date}',
    historyClearAllBtn: 'Clear all records',
    historyClearAllConfirm: 'Delete all saved daily records? This cannot be undone.',
    historyDeleteOneConfirm: 'Remove this saved day from your history?',
    historyDeleteRecordAria: 'Delete history record: {title}',
    historyFoodsSectionAria: 'Saved foods',
    listActionsGroupAria: 'List actions',
    historyDocTitle: 'Calibra — History',
    historyMetaDescription: 'View your saved daily calorie history.',
    historyHeading: 'Saved daily records',
    historyIntro: 'Totals you save are stored on this device.',
    historyBackBtn: 'Back to tracker',
    historyEmpty: 'No saved records yet.',
    historyCardTotal: 'Total: {kcal} kcal',
    historyCardGoal: 'Goal: {goal} kcal',
    historyCardNoGoal: 'No goal set',
    pdfButton: 'Download daily report as PDF',
    ariaPdf: 'Download daily report as PDF',
    tableCaption: 'Logged foods, amounts and calories',
    colFood: 'Food',
    colAmount: 'Amount',
    colCal: 'Calories',
    colActions: 'Actions',
    emptyHint: 'No entries yet. Add food above.',
    clearListBtn: 'Clear List',
    clearListConfirm: 'Are you sure you want to clear the entire list?',
    totalCal: 'Total calories',
    footerCredit: 'Designed by Yağız Efe Yılmazer',
    noFoodMatch: 'No matching food',
    errInvalidFood: 'Please choose a valid food from the list.',
    errEmptyAdet: 'Please enter number of pieces.',
    errEmptyMl: 'Please enter millilitres.',
    errEmptyGram: 'Please enter grams.',
    errNanAmount: 'Amount must be a number.',
    errAmountPositive: 'Amount must be greater than zero.',
    pdfNeedItems: 'Add at least one item before creating a PDF.',
    pdfLibFail: 'PDF libraries failed to load. Check your connection and refresh.',
    pdfPreparing: 'Preparing…',
    pdfFail: 'Could not create PDF. Please try again.',
    deleteRecord: 'Remove: {name}',
    unknownRecord: 'Unknown entry',
    ariaLangTr: 'Turkish',
    ariaLangEn: 'English',
    ariaThemeDark: 'Switch to dark mode',
    ariaThemeLight: 'Switch to light mode',
    toolbarAria: 'Language and appearance',
    labelDailyGoal: 'Daily calorie goal (kcal)',
    dailyGoalHint: 'Enter your target in kcal; the bar below updates with your list.',
    dailyGoalPh: 'e.g. 2000',
    dailyGoalHeading: 'Daily goal: {goal} kcal',
    dailyGoalRatio: '{current} / {goal} kcal ({pct}%)',
    dailyGoalAria: 'Daily calorie progress: {current} of {goal} kilocalories',
    customFoodToggle: '+ Not in the list? Add your own',
    labelCustomFoodName: 'Food name',
    labelCustomKcal: 'Calories (kcal)',
    customFoodNamePh: 'e.g. Homemade soup',
    customKcalPh: 'e.g. 250',
    submitCustomAdd: 'Add to list',
    errCustomName: 'Please enter a food name.',
    errCustomKcalEmpty: 'Please enter calories.',
    errCustomKcalInvalid: 'Calories must be a positive number.',
    bmiTitle: 'BMI calculator',
    bmiIntro: 'Enter your height and weight to estimate your BMI (for general information only).',
    labelBmiHeight: 'Height (cm)',
    labelBmiWeight: 'Weight (kg)',
    bmiHeightPh: 'e.g. 175',
    bmiWeightPh: 'e.g. 70',
    bmiCalcButton: 'Calculate',
    bmiResultLine: 'BMI: {value} — {category}',
    bmiCategoryUnderweight: 'Underweight',
    bmiCategoryNormal: 'Normal weight',
    bmiCategoryOverweight: 'Overweight',
    bmiCategoryObese: 'Obese',
    errBmiHeight: 'Please enter a valid height (cm).',
    errBmiWeight: 'Please enter a valid weight (kg).',
    errBmiRange: 'Height and weight must be within sensible limits.',
    voiceSearchAria: 'Voice search — tap the microphone and say a food name',
  },
}

const t = (key, vars) => {
  let str = STRINGS[currentLang]?.[key] ?? STRINGS.tr[key] ?? key
  if (vars) {
    Object.keys(vars).forEach((k) => {
      str = str.split(`{${k}}`).join(String(vars[k]))
    })
  }
  return str
}

const loadLangPreference = () => {
  try {
    const v = localStorage.getItem(LANG_KEY)
    if (v === 'en' || v === 'tr') currentLang = v
  } catch {
    /* ignore */
  }
}

const saveLangPreference = () => {
  try {
    localStorage.setItem(LANG_KEY, currentLang)
  } catch {
    /* ignore */
  }
}

const loadThemePreference = () => {
  try {
    if (localStorage.getItem(THEME_KEY) === 'dark') {
      document.body.classList.add('dark-mode')
    } else {
      document.body.classList.remove('dark-mode')
    }
  } catch {
    /* ignore */
  }
}

const saveThemePreference = () => {
  try {
    localStorage.setItem(THEME_KEY, document.body.classList.contains('dark-mode') ? 'dark' : 'light')
  } catch {
    /* ignore */
  }
}

const updateThemeToggleAria = () => {
  const btn = document.getElementById('theme-toggle')
  if (!btn) return
  btn.setAttribute(
    'aria-label',
    document.body.classList.contains('dark-mode') ? t('ariaThemeLight') : t('ariaThemeDark'),
  )
}

const applyStaticI18n = () => {
  document.documentElement.lang = currentLang === 'tr' ? 'tr' : 'en'
  const appSubtitleEl = document.querySelector('[data-i18n="appSubtitle"]')
  if (appSubtitleEl) appSubtitleEl.setAttribute('lang', currentLang === 'tr' ? 'tr' : 'en')
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n
    if (key && STRINGS[currentLang][key]) el.textContent = STRINGS[currentLang][key]
  })
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder')
    if (key && STRINGS[currentLang][key]) el.placeholder = STRINGS[currentLang][key]
  })
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.dataset.i18nAria
    if (key && STRINGS[currentLang][key]) el.setAttribute('aria-label', STRINGS[currentLang][key])
  })
  const meta = document.querySelector('meta[name="description"]')
  if (meta) {
    meta.setAttribute(
      'content',
      isHistoryPage() ? t('historyMetaDescription') : STRINGS[currentLang].metaDescription,
    )
  }
  document.title = isHistoryPage() ? t('historyDocTitle') : STRINGS[currentLang].docTitle
  if (foodSearchInputEl) {
    foodSearchInputEl.placeholder = STRINGS[currentLang].foodPlaceholder
    foodSearchClearEl?.setAttribute('aria-label', STRINGS[currentLang].ariaFoodClear)
    foodDropdownToggleEl?.setAttribute('aria-label', STRINGS[currentLang].ariaFoodToggle)
  }
  const langTr = document.getElementById('lang-tr')
  const langEn = document.getElementById('lang-en')
  const toolbar = document.querySelector('.header-toolbar')
  if (langTr) langTr.setAttribute('aria-label', t('ariaLangTr'))
  if (langEn) langEn.setAttribute('aria-label', t('ariaLangEn'))
  if (toolbar) toolbar.setAttribute('aria-label', t('toolbarAria'))
  const listActionsGroup = document.getElementById('list-actions-group')
  if (listActionsGroup) listActionsGroup.setAttribute('aria-label', t('listActionsGroupAria'))
  if (pdfButtonEl) pdfButtonEl.textContent = STRINGS[currentLang].pdfButton
  if (dailyGoalInputEl) dailyGoalInputEl.placeholder = STRINGS[currentLang].dailyGoalPh
  updateThemeToggleAria()
  updateDailyGoalProgress()
  refreshBmiI18n()
}

/**
 * Kalori kuralları:
 * - gram / ml: (girilenMiktar / 100) * food.kcal  → kcal = 100 g veya 100 ml başına
 * - adet: girilenAdet * food.kcal → kcal = 1 adet için (100'e bölünmez)
 */
const calcKcal = (food, amount) => {
  if (food.unit === 'adet') {
    return Math.round(amount * food.kcal)
  }
  if (food.unit === 'gram' || food.unit === 'ml') {
    return Math.round((amount / 100) * food.kcal)
  }
  return Math.round((amount / 100) * food.kcal)
}

const formatAmountCell = (food, amount) => {
  if (food.unit === 'adet') {
    const n = amount % 1 === 0 ? amount.toFixed(0) : String(amount)
    return currentLang === 'en' ? `${n} pcs` : `${n} adet`
  }
  if (food.unit === 'ml') {
    return `${amount} ml`
  }
  return currentLang === 'en' ? `${amount} g` : `${amount} gram`
}

const foodComboboxEl = document.getElementById('food-combobox')
const foodSearchInputEl = document.getElementById('food-search-input')
const foodSearchClearEl = document.getElementById('food-search-clear')
const foodOptionsListEl = document.getElementById('food-options-list')
const foodDropdownToggleEl = document.getElementById('food-dropdown-toggle')
const amountInputEl = document.getElementById('amount-input')
const amountLabelEl = document.getElementById('amount-label')
const amountHintEl = document.getElementById('amount-hint')
const formEl = document.getElementById('entry-form')
const formMessageEl = document.getElementById('form-message')
const entriesBodyEl = document.getElementById('entries-body')
const emptyHintEl = document.getElementById('empty-hint')
const totalRowEl = document.getElementById('total-row')
const totalKcalEl = document.getElementById('total-kcal')
const pdfButtonEl = document.getElementById('pdf-button')
const saveDayBtnEl = document.getElementById('save-day-btn')
const pdfCaptureRootEl = document.getElementById('pdf-capture-root')
const pdfMessageEl = document.getElementById('pdf-message')
const dailyGoalInputEl = document.getElementById('daily-goal-input')
const dailyGoalProgressEl = document.getElementById('daily-goal-progress')
const dailyGoalHeadingEl = document.getElementById('daily-goal-heading')
const dailyGoalRatioEl = document.getElementById('daily-goal-ratio')
const dailyGoalTrackEl = document.getElementById('daily-goal-track')
const dailyGoalFillEl = document.getElementById('daily-goal-fill')
const clearListBtnEl = document.getElementById('clear-list-btn')
const customFoodToggleEl = document.getElementById('custom-food-toggle')
const customFoodPanelEl = document.getElementById('custom-food-panel')
const customFoodNameEl = document.getElementById('custom-food-name')
const customFoodKcalEl = document.getElementById('custom-food-kcal')
const customFoodAddEl = document.getElementById('custom-food-add')
const customFoodMessageEl = document.getElementById('custom-food-message')
const bmiHeightEl = document.getElementById('bmi-height')
const bmiWeightEl = document.getElementById('bmi-weight')
const bmiCalculateEl = document.getElementById('bmi-calculate')
const bmiResultEl = document.getElementById('bmi-result')
const bmiErrorEl = document.getElementById('bmi-error')

/** @type {number | null} */
let lastBmiValue = null
/** @type {'underweight' | 'normal' | 'overweight' | 'obese' | null} */
let lastBmiCategoryClass = null

const STORAGE_KEY = 'calorietracker-consumed-log'
const DAILY_GOAL_STORAGE_KEY = 'calibra-daily-goal-kcal'
const CALORIE_HISTORY_KEY = 'calorieHistory'
const MANUAL_ENTRY_FOOD_ID = 'manual'

/** @type {{ id: string, foodId: string, foodName: string, nameI18n?: { tr: string, en: string }, unit: string, amount: number, kcal: number }[]} */
let consumedLog = []

const saveConsumedLog = () => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(consumedLog))
  } catch {
    /* depolama kotası veya gizli mod */
  }
}

const nameI18nFromFood = (food) => {
  if (!food?.name) return null
  const n = food.name
  if (typeof n === 'object' && n !== null && (typeof n.tr === 'string' || typeof n.en === 'string')) {
    const tr = typeof n.tr === 'string' ? n.tr : n.en
    const en = typeof n.en === 'string' ? n.en : tr
    return { tr, en }
  }
  if (typeof n === 'string') return { tr: n, en: n }
  return null
}

const normalizeLogNameI18n = (row, food) => {
  const raw = row.nameI18n
  if (raw && typeof raw === 'object' && raw !== null) {
    const tr = typeof raw.tr === 'string' ? raw.tr : ''
    const en = typeof raw.en === 'string' ? raw.en : tr
    if (tr || en) return { tr: tr || en, en: en || tr }
  }
  const fromFood = nameI18nFromFood(food)
  if (fromFood) return fromFood
  const legacy = typeof row.foodName === 'string' ? row.foodName : ''
  return { tr: legacy, en: legacy }
}

const loadConsumedLog = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return
    consumedLog = parsed
      .filter(
        (row) =>
          row &&
          typeof row.id === 'string' &&
          typeof row.foodId === 'string' &&
          typeof row.amount === 'number' &&
          !Number.isNaN(row.amount) &&
          typeof row.kcal === 'number' &&
          !Number.isNaN(row.kcal),
      )
      .map((row) => {
        const food = foodById[row.foodId]
        const nameI18n = normalizeLogNameI18n(row, food)
        return {
          id: row.id,
          foodId: row.foodId,
          foodName: nameI18n.tr,
          nameI18n,
          unit: row.unit === 'gram' || row.unit === 'ml' || row.unit === 'adet' ? row.unit : food?.unit ?? 'gram',
          amount: row.amount,
          kcal: row.kcal,
        }
      })
  } catch {
    consumedLog = []
  }
}

/** @type {string | null} */
let selectedFoodId = null

let comboboxOpen = false

/** @type {number} */
let activeOptionIndex = -1

const setFormMessage = (text) => {
  formMessageEl.textContent = text || ''
}

const setCustomFoodMessage = (text) => {
  if (customFoodMessageEl) customFoodMessageEl.textContent = text || ''
}

const isCustomFoodPanelOpen = () => customFoodPanelEl?.classList.contains('is-open') ?? false

const setCustomFoodPanelOpen = (open) => {
  if (!customFoodPanelEl || !customFoodToggleEl) return
  customFoodPanelEl.classList.toggle('is-open', open)
  customFoodToggleEl.setAttribute('aria-expanded', open ? 'true' : 'false')
  customFoodPanelEl.setAttribute('aria-hidden', open ? 'false' : 'true')
  if (!open) setCustomFoodMessage('')
  if (open) customFoodNameEl?.focus()
}

const toggleCustomFoodPanel = () => {
  setCustomFoodPanelOpen(!isCustomFoodPanelOpen())
}

const setPdfMessage = (text) => {
  if (pdfMessageEl) pdfMessageEl.textContent = text || ''
}

const getConsumedTotalKcal = () => consumedLog.reduce((sum, e) => sum + e.kcal, 0)

const formatDateDMY = (d = new Date()) => {
  const dd = String(d.getDate()).padStart(2, '0')
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const yyyy = d.getFullYear()
  return `${dd}/${mm}/${yyyy}`
}

/** @param {unknown} raw */
const parseHistoryFoods = (raw) => {
  if (!Array.isArray(raw)) return []
  return raw
    .filter(
      (f) =>
        f &&
        typeof f === 'object' &&
        typeof f.foodId === 'string' &&
        typeof f.amount === 'number' &&
        !Number.isNaN(f.amount) &&
        typeof f.kcal === 'number' &&
        !Number.isNaN(f.kcal),
    )
    .map((f) => {
      const ni = f.nameI18n
      let nameI18n
      if (ni && typeof ni === 'object') {
        nameI18n = {
          tr: typeof ni.tr === 'string' ? ni.tr : '',
          en: typeof ni.en === 'string' ? ni.en : '',
        }
        if (!nameI18n.tr && nameI18n.en) nameI18n.tr = nameI18n.en
        if (!nameI18n.en && nameI18n.tr) nameI18n.en = nameI18n.tr
      }
      const food = foodById[f.foodId]
      const unit =
        f.unit === 'gram' || f.unit === 'ml' || f.unit === 'adet'
          ? f.unit
          : food?.unit ?? 'gram'
      return {
        id: typeof f.id === 'string' ? f.id : '',
        foodId: f.foodId,
        foodName: typeof f.foodName === 'string' ? f.foodName : nameI18n?.tr ?? '',
        nameI18n,
        unit,
        amount: f.amount,
        kcal: f.kcal,
      }
    })
}

/** @returns {object[]} */
const loadCalorieHistory = () => {
  try {
    const raw = localStorage.getItem(CALORIE_HISTORY_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter(
        (row) =>
          row &&
          typeof row.date === 'string' &&
          typeof row.totalKcal === 'number' &&
          !Number.isNaN(row.totalKcal),
      )
      .map((row) => {
        const date = row.date
        const titleRaw = typeof row.title === 'string' ? row.title.trim() : ''
        const title = titleRaw || date
        const savedAt = typeof row.savedAt === 'string' ? row.savedAt : ''
        const id =
          typeof row.id === 'string' && row.id
            ? row.id
            : savedAt || `legacy|${date}|${title}|${row.totalKcal}`
        return {
          id,
          title,
          date,
          totalKcal: row.totalKcal,
          goalKcal:
            row.goalKcal != null && typeof row.goalKcal === 'number' && !Number.isNaN(row.goalKcal)
              ? row.goalKcal
              : null,
          savedAt,
          foods: parseHistoryFoods(row.foods),
        }
      })
      .sort((a, b) => (b.savedAt || '').localeCompare(a.savedAt || ''))
  } catch {
    return []
  }
}

/** @param {{ id: string, title: string, date: string, totalKcal: number, goalKcal: number | null, savedAt: string, foods?: unknown }[]} rows */
const saveCalorieHistory = (rows) => {
  try {
    localStorage.setItem(CALORIE_HISTORY_KEY, JSON.stringify(rows))
  } catch {
    /* ignore */
  }
}

const parseDailyGoalFromInput = () => {
  if (!dailyGoalInputEl) return 0
  const raw = dailyGoalInputEl.value.trim().replace(',', '.')
  const n = Number.parseInt(raw, 10)
  if (Number.isNaN(n) || n < 1) return 0
  return Math.min(20000, n)
}

const saveDailyGoalPreference = () => {
  const g = parseDailyGoalFromInput()
  try {
    if (g >= 1) localStorage.setItem(DAILY_GOAL_STORAGE_KEY, String(g))
    else localStorage.removeItem(DAILY_GOAL_STORAGE_KEY)
  } catch {
    /* ignore */
  }
}

const loadDailyGoalPreference = () => {
  if (!dailyGoalInputEl) return
  try {
    const raw = localStorage.getItem(DAILY_GOAL_STORAGE_KEY)
    if (!raw) return
    const n = Number.parseInt(raw, 10)
    if (!Number.isNaN(n) && n >= 1) dailyGoalInputEl.value = String(Math.min(20000, n))
  } catch {
    /* ignore */
  }
}

const updateDailyGoalProgress = () => {
  if (
    !dailyGoalProgressEl ||
    !dailyGoalHeadingEl ||
    !dailyGoalRatioEl ||
    !dailyGoalTrackEl ||
    !dailyGoalFillEl
  ) {
    return
  }

  const goal = parseDailyGoalFromInput()
  if (goal < 1) {
    dailyGoalProgressEl.classList.add('hidden')
    return
  }

  dailyGoalProgressEl.classList.remove('hidden')

  const current = getConsumedTotalKcal()
  const pctRaw = (current / goal) * 100
  const pctRounded = Math.round(pctRaw * 10) / 10

  dailyGoalHeadingEl.textContent = t('dailyGoalHeading', { goal })
  dailyGoalRatioEl.textContent = t('dailyGoalRatio', {
    current,
    goal,
    pct: pctRounded,
  })

  dailyGoalFillEl.className =
    'goal-progress-fill h-2.5 rounded-full transition-all duration-300 ease-out'
  if (pctRaw > 125) {
    dailyGoalFillEl.classList.add('goal-progress-fill--danger')
  } else if (pctRaw > 100) {
    dailyGoalFillEl.classList.add('goal-progress-fill--warn')
  }

  dailyGoalFillEl.style.width = pctRaw >= 100 ? '100%' : `${Math.max(0, Math.min(100, pctRaw))}%`

  const ariaPct = Math.min(100, Math.round(pctRaw))
  dailyGoalTrackEl.setAttribute('aria-valuenow', String(Number.isFinite(ariaPct) ? ariaPct : 0))
  dailyGoalTrackEl.setAttribute('aria-valuetext', t('dailyGoalAria', { current, goal }))
  dailyGoalTrackEl.setAttribute('aria-label', t('dailyGoalAria', { current, goal }))
}

const handleDailyGoalInput = () => {
  saveDailyGoalPreference()
  updateDailyGoalProgress()
}

const syncAmountFieldForFood = (food) => {
  const unit = food?.unit ?? 'gram'
  const L = STRINGS[currentLang]
  if (unit === 'adet') {
    amountLabelEl.textContent = L.amountAdetLabel
    amountInputEl.placeholder = L.amountAdetPh
    amountHintEl.textContent = L.amountAdetHint
  } else if (unit === 'ml') {
    amountLabelEl.textContent = L.amountMlLabel
    amountInputEl.placeholder = L.amountMlPh
    amountHintEl.textContent = L.amountMlHint
  } else {
    amountLabelEl.textContent = L.amountGramLabel
    amountInputEl.placeholder = L.amountGramPh
    amountHintEl.textContent = L.amountGramHint
  }
}

const updateFoodClearVisibility = () => {
  const hasText = foodSearchInputEl.value.trim().length > 0
  foodSearchClearEl.classList.toggle('hidden', !hasText)
  foodSearchClearEl.classList.toggle('flex', hasText)
}

const handleFoodSearchClear = (e) => {
  e.preventDefault()
  e.stopPropagation()
  foodSearchInputEl.value = ''
  selectedFoodId = null
  syncAmountFieldForFood(null)
  updateFoodClearVisibility()
  activeOptionIndex = -1
  openFoodDropdown()
  foodSearchInputEl.focus()
}

const getFilteredFoods = () => {
  const q = foodSearchInputEl.value.trim()
  if (!q) return getSortedFoods()
  return getSortedFoods().filter((f) =>
    normLocale(getFoodDisplayName(f)).includes(normLocale(q)),
  )
}

const findFoodByExactInput = () => {
  const raw = foodSearchInputEl.value.trim()
  if (!raw) return null
  const nq = normLocale(raw)
  return getSortedFoods().find((f) => normLocale(getFoodDisplayName(f)) === nq) ?? null
}

const resolveFoodForSubmit = () => {
  if (selectedFoodId) {
    const f = foodById[selectedFoodId]
    if (f && normLocale(getFoodDisplayName(f)) === normLocale(foodSearchInputEl.value.trim())) {
      return f
    }
  }
  return findFoodByExactInput()
}

const setComboboxOpen = (open) => {
  comboboxOpen = open
  foodSearchInputEl.setAttribute('aria-expanded', open ? 'true' : 'false')
  foodOptionsListEl.classList.toggle('hidden', !open)
}

const renderFoodOptions = () => {
  foodOptionsListEl.innerHTML = ''
  const filtered = getFilteredFoods()
  if (filtered.length === 0) {
    const li = document.createElement('li')
    li.className = 'px-3 py-2.5 text-sm text-slate-500'
    li.setAttribute('role', 'presentation')
    li.textContent = t('noFoodMatch')
    foodOptionsListEl.appendChild(li)
    return
  }
  filtered.forEach((food, i) => {
    const li = document.createElement('li')
    li.id = `food-opt-${food.id}`
    li.setAttribute('role', 'option')
    li.setAttribute('aria-selected', i === activeOptionIndex ? 'true' : 'false')
    li.dataset.foodId = food.id
    li.textContent = getFoodDisplayName(food)
    li.className =
      'cursor-pointer px-3 py-2.5 text-sm text-slate-800 outline-none hover:bg-emerald-50 focus:bg-emerald-50'
    if (i === activeOptionIndex) {
      li.classList.add('bg-emerald-100', 'text-emerald-950')
    }
    li.addEventListener('mousedown', (e) => {
      e.preventDefault()
      selectFood(food)
    })
    foodOptionsListEl.appendChild(li)
  })
  const hi = foodOptionsListEl.querySelector('[aria-selected="true"]')
  hi?.scrollIntoView({ block: 'nearest' })
}

const selectFood = (food) => {
  selectedFoodId = food.id
  foodSearchInputEl.value = getFoodDisplayName(food)
  syncAmountFieldForFood(food)
  updateFoodClearVisibility()
  activeOptionIndex = -1
  setComboboxOpen(false)
}

const openFoodDropdown = () => {
  setComboboxOpen(true)
  renderFoodOptions()
}

const closeFoodDropdown = () => {
  activeOptionIndex = -1
  setComboboxOpen(false)
}

const handleFoodSearchInput = () => {
  if (selectedFoodId) {
    const prev = foodById[selectedFoodId]
    if (
      prev &&
      normLocale(foodSearchInputEl.value.trim()) !== normLocale(getFoodDisplayName(prev))
    ) {
      selectedFoodId = null
      syncAmountFieldForFood(null)
    }
  }
  activeOptionIndex = -1
  setComboboxOpen(true)
  renderFoodOptions()
  updateFoodClearVisibility()
}

const handleFoodSearchFocus = () => {
  activeOptionIndex = -1
  openFoodDropdown()
}

const handleFoodSearchBlur = () => {
  window.setTimeout(() => {
    const exact = findFoodByExactInput()
    if (exact) {
      selectedFoodId = exact.id
      foodSearchInputEl.value = getFoodDisplayName(exact)
      syncAmountFieldForFood(exact)
    }
    updateFoodClearVisibility()
    closeFoodDropdown()
  }, 180)
}

const handleFoodSearchKeydown = (e) => {
  const filtered = getFilteredFoods()
  if (e.key === 'Escape') {
    e.preventDefault()
    closeFoodDropdown()
    return
  }
  if (e.key === 'ArrowDown') {
    e.preventDefault()
    if (!comboboxOpen) {
      activeOptionIndex = -1
      openFoodDropdown()
    }
    if (filtered.length === 0) return
    activeOptionIndex = activeOptionIndex < filtered.length - 1 ? activeOptionIndex + 1 : 0
    if (activeOptionIndex < 0) activeOptionIndex = 0
    renderFoodOptions()
    return
  }
  if (e.key === 'ArrowUp') {
    e.preventDefault()
    if (!comboboxOpen) {
      activeOptionIndex = filtered.length
      openFoodDropdown()
    }
    if (filtered.length === 0) return
    activeOptionIndex =
      activeOptionIndex > 0 ? activeOptionIndex - 1 : filtered.length - 1
    renderFoodOptions()
    return
  }
  if (e.key === 'Enter' && comboboxOpen && filtered.length > 0) {
    if (activeOptionIndex >= 0 && filtered[activeOptionIndex]) {
      e.preventDefault()
      selectFood(filtered[activeOptionIndex])
      return
    }
    if (filtered.length === 1) {
      e.preventDefault()
      selectFood(filtered[0])
    }
  }
}

const handleFoodDropdownToggle = () => {
  if (comboboxOpen) {
    closeFoodDropdown()
  } else {
    activeOptionIndex = -1
    foodSearchInputEl.focus()
    openFoodDropdown()
  }
}

const handleDocPointerDown = (e) => {
  if (!foodComboboxEl.contains(e.target)) {
    closeFoodDropdown()
  }
}

const voiceSearchBtnEl = document.getElementById('voice-search-btn')

/** @type {SpeechRecognition | null} */
let activeVoiceRecognition = null

const setVoiceSearchListening = (listening) => {
  voiceSearchBtnEl?.classList.toggle('voice-search-btn--listening', listening)
}

/*
 * Sesli arama — mikrofon izni:
 * Localhost’ta tarayıcının her tıklamada izin sorması sık görülür; bu normaldir.
 * Canlı sitede (ör. Netlify, HTTPS) genelde bir kez izin vermek yeterlidir. Daha akıcı
 * deneyim için tarayıcı site ayarlarında “Bu site için mikrofona her zaman izin ver”
 * seçeneğini açabilirsiniz.
 */

const applyVoiceTranscriptAndSubmit = (rawTranscript) => {
  const text = String(rawTranscript || '').trim()
  if (!text) {
    console.error('Voice search: empty transcript')
    return
  }
  if (!foodSearchInputEl || !formEl) return
  foodSearchInputEl.value = text
  updateFoodClearVisibility()
  handleFoodSearchInput()
  const filtered = getFilteredFoods()
  if (filtered.length === 1) {
    selectFood(filtered[0])
  } else {
    const exact = findFoodByExactInput()
    if (exact) selectFood(exact)
  }
  const submitBtn = formEl.querySelector('button[type="submit"]')
  if (submitBtn) submitBtn.click()
}

const initVoiceSearch = () => {
  if (!voiceSearchBtnEl || !foodSearchInputEl || !formEl) return

  voiceSearchBtnEl.addEventListener('mousedown', (e) => e.preventDefault())

  voiceSearchBtnEl.addEventListener('click', () => {
    const SpeechRecognitionCtor = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognitionCtor) {
      console.error('Voice search: SpeechRecognition API is not available in this browser')
      return
    }

    if (activeVoiceRecognition) {
      try {
        activeVoiceRecognition.stop()
      } catch {
        /* ignore */
      }
      return
    }

    const recognition = new SpeechRecognitionCtor()
    activeVoiceRecognition = recognition
    recognition.lang = currentLang === 'en' ? 'en-US' : 'tr-TR'
    /* Her komuttan sonra dinleme dursun; yalnızca nihai (final) sonuçları kullan */
    recognition.continuous = false
    recognition.interimResults = false

    recognition.onstart = () => setVoiceSearchListening(true)

    recognition.onend = () => {
      setVoiceSearchListening(false)
      activeVoiceRecognition = null
    }

    recognition.onerror = (ev) => {
      console.error('Voice search error:', ev.error)
      setVoiceSearchListening(false)
      activeVoiceRecognition = null
    }

    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript ?? ''
      if (!String(transcript).trim()) {
        console.error('Voice search: no speech detected')
        return
      }
      applyVoiceTranscriptAndSubmit(transcript)
    }

    try {
      recognition.start()
    } catch (err) {
      console.error('Voice search: recognition.start() failed', err)
      setVoiceSearchListening(false)
      activeVoiceRecognition = null
    }
  })
}

const validateAndParse = () => {
  const food = resolveFoodForSubmit()
  if (!food) {
    return { ok: false, error: t('errInvalidFood') }
  }
  selectedFoodId = food.id
  const raw = amountInputEl.value.trim()
  if (raw === '') {
    const msg =
      food.unit === 'adet'
        ? t('errEmptyAdet')
        : food.unit === 'ml'
          ? t('errEmptyMl')
          : t('errEmptyGram')
    return { ok: false, error: msg }
  }
  const amount = Number.parseFloat(raw.replace(',', '.'))
  if (Number.isNaN(amount)) {
    return { ok: false, error: t('errNanAmount') }
  }
  if (amount <= 0) {
    return { ok: false, error: t('errAmountPositive') }
  }
  return { ok: true, food, amount }
}

const formatAmountForStoredEntry = (entry) => {
  const food = foodById[entry.foodId]
  const unit = food?.unit ?? entry.unit
  return formatAmountCell({ unit }, entry.amount)
}

const getLogEntryDisplayName = (entry) => {
  const food = foodById[entry.foodId]
  if (food) return getFoodDisplayName(food)
  const ni = entry.nameI18n
  if (ni && typeof ni === 'object') {
    if (currentLang === 'en') return ni.en || ni.tr || entry.foodName || t('unknownRecord')
    return ni.tr || ni.en || entry.foodName || t('unknownRecord')
  }
  return entry.foodName || t('unknownRecord')
}

const normalizeMergeNameKey = (s) => {
  const x = s.trim()
  if (!x) return ''
  return currentLang === 'tr' ? x.toLocaleLowerCase('tr-TR') : x.toLowerCase()
}

const findCatalogEntryToMerge = (foodId) => {
  if (foodId === MANUAL_ENTRY_FOOD_ID) return undefined
  return consumedLog.find((e) => e.foodId === foodId)
}

const findManualEntryToMerge = (nameKey) =>
  consumedLog.find((e) => {
    if (e.foodId !== MANUAL_ENTRY_FOOD_ID) return false
    return normalizeMergeNameKey(getLogEntryDisplayName(e)) === nameKey
  })

const newHistoryRowId = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `h-${Date.now()}-${Math.random().toString(16).slice(2)}`

const renderEntries = () => {
  if (!entriesBodyEl) return
  entriesBodyEl.innerHTML = ''
  let sum = 0

  consumedLog.forEach((entry) => {
    const displayName = getLogEntryDisplayName(entry)
    sum += entry.kcal

    const tr = document.createElement('tr')
    tr.className = 'border-b border-slate-100 last:border-0'
    tr.dataset.entryId = entry.id

    const tdName = document.createElement('td')
    tdName.className = 'align-middle px-4 py-3 text-slate-800'
    tdName.textContent = displayName

    const tdAmount = document.createElement('td')
    tdAmount.className = 'align-middle px-4 py-3 tabular-nums text-slate-700'
    tdAmount.textContent = formatAmountForStoredEntry(entry)

    const tdKcal = document.createElement('td')
    tdKcal.className = 'align-middle px-4 py-3 font-medium tabular-nums text-emerald-800'
    tdKcal.textContent = `${entry.kcal} kcal`

    const tdAction = document.createElement('td')
    tdAction.className =
      'w-16 min-w-[3.25rem] align-middle px-2 py-3 text-center'
    const removeBtn = document.createElement('button')
    removeBtn.type = 'button'
    removeBtn.className =
      'mx-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-lg leading-none text-slate-400 transition hover:bg-red-50 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-red-400/60 focus:ring-offset-1'
    removeBtn.setAttribute('aria-label', t('deleteRecord', { name: displayName }))
    removeBtn.innerHTML =
      '<svg class="block h-4 w-4 shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M8.75 1A2.75 2.75 0 006 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 10.23 1.482l.149-.022.841 10.518A1.75 1.75 0 007.596 19h4.807a1.75 1.75 0 001.742-1.981L13.63 4.478l.149-.022a.75.75 0 00.23-1.482A41.47 41.47 0 0014 4.193V3.75A2.75 2.75 0 0011.25 1h-2.5zM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4zM8.58 7.72a.75.75 0 00-1.5.06l.3 7.5a.75.75 0 101.5-.06l-.3-7.5zm4.34.06a.75.75 0 10-1.5-.06l-.3 7.5a.75.75 0 101.5.06l.3-7.5z" clip-rule="evenodd" /></svg>'
    removeBtn.addEventListener('click', () => handleRemoveEntry(entry.id))
    tdAction.appendChild(removeBtn)

    tr.append(tdName, tdAmount, tdKcal, tdAction)
    entriesBodyEl.appendChild(tr)
  })

  const hasRows = consumedLog.length > 0
  emptyHintEl.classList.toggle('hidden', hasRows)
  totalRowEl.classList.toggle('hidden', !hasRows)
  clearListBtnEl?.classList.toggle('hidden', !hasRows)
  totalKcalEl.textContent = `${sum} kcal`
  updateDailyGoalProgress()
}

const handleRemoveEntry = (entryId) => {
  consumedLog = consumedLog.filter((e) => e.id !== entryId)
  saveConsumedLog()
  renderEntries()
}

const handleClearList = () => {
  if (consumedLog.length === 0) return
  if (!confirm(t('clearListConfirm'))) return
  consumedLog = []
  saveConsumedLog()
  renderEntries()
}

const handleClearAllHistory = () => {
  if (!isHistoryPage()) return
  const rows = loadCalorieHistory()
  if (rows.length === 0) return
  if (!confirm(t('historyClearAllConfirm'))) return
  saveCalorieHistory([])
  renderHistoryList()
}

const handleDeleteHistoryEntry = (entryId) => {
  if (!confirm(t('historyDeleteOneConfirm'))) return
  const next = loadCalorieHistory().filter((r) => r.id !== entryId)
  saveCalorieHistory(next)
  renderHistoryList()
}

const renderHistoryList = () => {
  const root = document.getElementById('history-list-root')
  const emptyEl = document.getElementById('history-empty')
  const clearAllBtn = document.getElementById('history-clear-all-btn')
  if (!root || !emptyEl) return

  const rows = loadCalorieHistory()
  root.innerHTML = ''

  if (clearAllBtn) {
    clearAllBtn.disabled = rows.length === 0
    clearAllBtn.setAttribute('aria-disabled', rows.length === 0 ? 'true' : 'false')
    clearAllBtn.classList.toggle('opacity-50', rows.length === 0)
  }

  if (rows.length === 0) {
    emptyEl.classList.remove('hidden')
    emptyEl.textContent = t('historyEmpty')
    return
  }

  emptyEl.classList.add('hidden')

  rows.forEach((row) => {
    const card = document.createElement('article')
    card.setAttribute('role', 'listitem')
    card.className =
      'history-card-accent history-record-card relative site-card rounded-2xl border border-emerald-100 bg-white p-5 pr-12 shadow-sm shadow-emerald-900/5 sm:pr-14'

    const headerRow = document.createElement('div')
    headerRow.className = 'min-w-0 pr-1'

    const titleEl = document.createElement('p')
    titleEl.className = 'text-xl font-bold leading-snug text-slate-900 sm:text-2xl'
    titleEl.textContent = row.title

    headerRow.appendChild(titleEl)
    if (row.title !== row.date) {
      const dateSubEl = document.createElement('p')
      dateSubEl.className = 'history-card-date-sub mt-1 text-xs font-medium tabular-nums tracking-wide'
      dateSubEl.textContent = t('historyCardRecordedOn', { date: row.date })
      headerRow.appendChild(dateSubEl)
    }

    const delBtn = document.createElement('button')
    delBtn.type = 'button'
    delBtn.className =
      'history-record-delete-btn absolute right-3 top-3 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg leading-none transition focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:ring-offset-1 sm:right-4 sm:top-4'
    delBtn.setAttribute('aria-label', t('historyDeleteRecordAria', { title: row.title }))
    delBtn.innerHTML =
      '<svg class="block h-4 w-4 shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M8.75 1A2.75 2.75 0 006 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 10.23 1.482l.149-.022.841 10.518A1.75 1.75 0 007.596 19h4.807a1.75 1.75 0 001.742-1.981L13.63 4.478l.149-.022a.75.75 0 00.23-1.482A41.47 41.47 0 0014 4.193V3.75A2.75 2.75 0 0011.25 1h-2.5zM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4zM8.58 7.72a.75.75 0 00-1.5.06l.3 7.5a.75.75 0 101.5-.06l-.3-7.5zm4.34.06a.75.75 0 10-1.5-.06l-.3 7.5a.75.75 0 101.5.06l.3-7.5z" clip-rule="evenodd" /></svg>'
    delBtn.addEventListener('click', () => handleDeleteHistoryEntry(row.id))

    const totalEl = document.createElement('p')
    totalEl.className = 'mt-2 text-lg font-bold tabular-nums text-emerald-700'
    totalEl.textContent = t('historyCardTotal', { kcal: row.totalKcal })

    const goalEl = document.createElement('p')
    goalEl.className = 'mt-1 text-sm text-slate-600'
    goalEl.textContent =
      row.goalKcal != null && row.goalKcal >= 1
        ? t('historyCardGoal', { goal: row.goalKcal })
        : t('historyCardNoGoal')

    card.append(headerRow, delBtn, totalEl, goalEl)

    if (Array.isArray(row.foods) && row.foods.length > 0) {
      const foodsWrap = document.createElement('div')
      foodsWrap.className = 'history-foods-detail'
      foodsWrap.setAttribute('role', 'region')
      foodsWrap.setAttribute('aria-label', t('historyFoodsSectionAria'))

      row.foods.forEach((entry) => {
        const line = document.createElement('div')
        line.className = 'history-food-item'
        const nameSpan = document.createElement('span')
        nameSpan.className = 'history-food-item-name'
        nameSpan.textContent = getLogEntryDisplayName(entry)
        const amtSpan = document.createElement('span')
        amtSpan.className = 'history-food-item-amount'
        amtSpan.textContent = formatAmountForStoredEntry(entry)
        const kcalSpan = document.createElement('span')
        kcalSpan.className = 'history-food-item-kcal'
        kcalSpan.textContent = `${entry.kcal} kcal`
        line.append(nameSpan, amtSpan, kcalSpan)
        foodsWrap.appendChild(line)
      })

      card.appendChild(foodsWrap)
    }

    root.appendChild(card)
  })
}

const handleSaveDay = () => {
  if (consumedLog.length === 0) {
    setPdfMessage(t('saveDayNeedItems'))
    return
  }
  if (!confirm(t('saveDayConfirm'))) return

  const totalKcal = getConsumedTotalKcal()
  const g = parseDailyGoalFromInput()
  const goalKcal = g >= 1 ? g : null

  const dateStr = formatDateDMY(new Date())
  const nameRaw = document.getElementById('record-name-input')?.value?.trim() ?? ''
  const title = nameRaw || dateStr

  let foodsSnapshot = []
  try {
    foodsSnapshot = JSON.parse(JSON.stringify(consumedLog))
  } catch {
    foodsSnapshot = consumedLog.map((e) => ({ ...e }))
  }

  const snapshot = {
    id: newHistoryRowId(),
    title,
    date: dateStr,
    totalKcal,
    goalKcal,
    savedAt: new Date().toISOString(),
    foods: foodsSnapshot,
  }

  const hist = loadCalorieHistory()
  hist.unshift(snapshot)
  saveCalorieHistory(hist)

  const recordNameInput = document.getElementById('record-name-input')
  if (recordNameInput) recordNameInput.value = ''

  consumedLog = []
  saveConsumedLog()
  setFormMessage('')
  setPdfMessage(t('saveDaySuccess'))
  renderEntries()
}

const bmiCategoryToClass = (bmi) => {
  if (bmi < 18.5) return 'underweight'
  if (bmi < 25) return 'normal'
  if (bmi < 30) return 'overweight'
  return 'obese'
}

const bmiCategoryToStringKey = (cls) => {
  const map = {
    underweight: 'bmiCategoryUnderweight',
    normal: 'bmiCategoryNormal',
    overweight: 'bmiCategoryOverweight',
    obese: 'bmiCategoryObese',
  }
  return map[cls]
}

const renderBmiResult = () => {
  if (lastBmiValue == null || !lastBmiCategoryClass || !bmiResultEl) return
  const catKey = bmiCategoryToStringKey(lastBmiCategoryClass)
  bmiResultEl.textContent = t('bmiResultLine', {
    value: lastBmiValue.toFixed(1),
    category: t(catKey),
  })
  bmiResultEl.className = `bmi-result mt-4 rounded-xl border px-4 py-3.5 text-center text-base font-semibold leading-snug sm:text-lg bmi-result--${lastBmiCategoryClass}`
  bmiResultEl.classList.remove('hidden')
}

const refreshBmiI18n = () => {
  if (lastBmiValue != null && lastBmiCategoryClass) renderBmiResult()
}

const setBmiError = (msg) => {
  if (bmiErrorEl) bmiErrorEl.textContent = msg || ''
}

const handleBmiCalculate = () => {
  setBmiError('')
  const hRaw = bmiHeightEl?.value?.trim().replace(',', '.') ?? ''
  const wRaw = bmiWeightEl?.value?.trim().replace(',', '.') ?? ''
  if (hRaw === '') {
    setBmiError(t('errBmiHeight'))
    return
  }
  if (wRaw === '') {
    setBmiError(t('errBmiWeight'))
    return
  }
  const h = Number.parseFloat(hRaw)
  const w = Number.parseFloat(wRaw)
  if (Number.isNaN(h) || h <= 0) {
    setBmiError(t('errBmiHeight'))
    return
  }
  if (Number.isNaN(w) || w <= 0) {
    setBmiError(t('errBmiWeight'))
    return
  }
  if (h < 50 || h > 300 || w < 15 || w > 500) {
    setBmiError(t('errBmiRange'))
    return
  }
  const meters = h / 100
  const bmi = w / (meters * meters)
  if (!Number.isFinite(bmi) || bmi <= 0 || bmi > 100) {
    setBmiError(t('errBmiRange'))
    return
  }
  lastBmiValue = bmi
  lastBmiCategoryClass = bmiCategoryToClass(bmi)
  renderBmiResult()
}

const handleCustomFoodAdd = () => {
  setCustomFoodMessage('')
  const nameRaw = customFoodNameEl?.value?.trim() ?? ''
  const kcalRaw = customFoodKcalEl?.value?.trim().replace(',', '.') ?? ''

  if (!nameRaw) {
    setCustomFoodMessage(t('errCustomName'))
    return
  }
  if (kcalRaw === '') {
    setCustomFoodMessage(t('errCustomKcalEmpty'))
    return
  }
  const kcalVal = Number.parseFloat(kcalRaw)
  if (Number.isNaN(kcalVal) || kcalVal <= 0) {
    setCustomFoodMessage(t('errCustomKcalInvalid'))
    return
  }
  const kcal = Math.min(50000, Math.round(kcalVal))
  const nameKey = normalizeMergeNameKey(nameRaw)
  const existingManual = findManualEntryToMerge(nameKey)
  if (existingManual) {
    existingManual.amount += 1
    existingManual.kcal += kcal
    saveConsumedLog()
    if (customFoodNameEl) customFoodNameEl.value = ''
    if (customFoodKcalEl) customFoodKcalEl.value = ''
    renderEntries()
    return
  }

  const id =
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `e-${Date.now()}-${Math.random().toString(16).slice(2)}`

  const nameI18n = { tr: nameRaw, en: nameRaw }
  consumedLog.push({
    id,
    foodId: MANUAL_ENTRY_FOOD_ID,
    foodName: nameRaw,
    nameI18n,
    unit: 'adet',
    amount: 1,
    kcal,
  })
  saveConsumedLog()
  if (customFoodNameEl) customFoodNameEl.value = ''
  if (customFoodKcalEl) customFoodKcalEl.value = ''
  renderEntries()
}

const handleFormSubmit = (e) => {
  e.preventDefault()
  setFormMessage('')

  const result = validateAndParse()
  if (!result.ok) {
    setFormMessage(result.error)
    return
  }

  const { food, amount } = result
  const existing = findCatalogEntryToMerge(food.id)
  if (existing) {
    const mergedAmount = existing.amount + amount
    existing.amount = mergedAmount
    existing.kcal = calcKcal(food, mergedAmount)
    saveConsumedLog()
    amountInputEl.value = ''
    renderEntries()
    return
  }

  const kcal = calcKcal(food, amount)
  const id =
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `e-${Date.now()}-${Math.random().toString(16).slice(2)}`

  const nm = food.name
  const nameI18n =
    nm && typeof nm === 'object' ? { tr: nm.tr, en: nm.en } : { tr: String(nm), en: String(nm) }

  consumedLog.push({
    id,
    foodId: food.id,
    foodName: nameI18n.tr,
    nameI18n,
    unit: food.unit,
    amount,
    kcal,
  })
  saveConsumedLog()
  amountInputEl.value = ''
  renderEntries()
}

const waitNextPaint = () =>
  new Promise((resolve) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(resolve)
    })
  })

const handlePdfDownload = async () => {
  setPdfMessage('')
  if (!pdfButtonEl) return
  if (consumedLog.length === 0) {
    setPdfMessage(t('pdfNeedItems'))
    return
  }

  if (typeof html2canvas === 'undefined' || typeof jspdf === 'undefined') {
    setPdfMessage(t('pdfLibFail'))
    return
  }

  pdfButtonEl.disabled = true
  const prevText = pdfButtonEl.textContent
  pdfButtonEl.textContent = t('pdfPreparing')

  const hadDarkMode = document.body.classList.contains('dark-mode')
  if (hadDarkMode) {
    document.body.classList.remove('dark-mode')
  }

  /** @type {{ el: HTMLElement, display: string }[]} */
  const pdfExportUiRestore = []
  const stashPdfExportUiHidden = (el) => {
    if (!el) return
    pdfExportUiRestore.push({ el, display: el.style.display })
    el.style.display = 'none'
  }
  const restorePdfExportUi = () => {
    pdfExportUiRestore.forEach(({ el, display }) => {
      el.style.display = display
    })
  }

  try {
    await waitNextPaint()

    stashPdfExportUiHidden(clearListBtnEl)
    pdfCaptureRootEl.querySelectorAll('table thead tr th:last-child').forEach((th) => {
      stashPdfExportUiHidden(th)
    })
    entriesBodyEl.querySelectorAll('td:last-child').forEach((td) => {
      stashPdfExportUiHidden(td)
    })
    await waitNextPaint()

    const canvas = await html2canvas(pdfCaptureRootEl, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
      logging: false,
      onclone: (_clonedDoc, clonedRoot) => {
        clonedRoot.querySelectorAll('thead th:last-child').forEach((cell) => cell.remove())
        clonedRoot.querySelectorAll('tbody td:last-child').forEach((cell) => cell.remove())

        clonedRoot.querySelectorAll('table thead tr').forEach((tr) => {
          tr.style.backgroundColor = '#f1f5f9'
          tr.style.borderColor = '#e2e8f0'
        })
        clonedRoot.querySelectorAll('table thead th').forEach((th) => {
          th.style.setProperty('color', '#1e293b', 'important')
        })
        clonedRoot.querySelectorAll('#entries-body td:nth-child(1), #entries-body td:nth-child(2)').forEach((td) => {
          td.style.setProperty('color', '#1e293b', 'important')
        })
        clonedRoot.querySelectorAll('#entries-body td:nth-child(3)').forEach((td) => {
          td.style.setProperty('color', '#047857', 'important')
        })
        clonedRoot.querySelectorAll('#entries-body tr').forEach((tr) => {
          tr.style.borderColor = '#e2e8f0'
        })
      },
    })

    const imgData = canvas.toDataURL('image/png')
    const { jsPDF } = jspdf
    const orientation = canvas.width > canvas.height ? 'l' : 'p'
    const pdf = new jsPDF({
      orientation,
      unit: 'mm',
      format: 'a4',
    })

    const pageW = pdf.internal.pageSize.getWidth()
    const pageH = pdf.internal.pageSize.getHeight()
    const margin = 12
    const maxW = pageW - margin * 2
    const maxH = pageH - margin * 2

    const imgW = canvas.width
    const imgH = canvas.height
    const ratio = Math.min(maxW / imgW, maxH / imgH)
    const drawW = imgW * ratio
    const drawH = imgH * ratio
    const x = margin + (maxW - drawW) / 2
    const y = margin + (maxH - drawH) / 2

    pdf.setProperties({ title: 'Gunluk Kalori Raporu' })
    pdf.addImage(imgData, 'PNG', x, y, drawW, drawH)
    pdf.save(`kalori-raporu-${new Date().toISOString().slice(0, 10)}.pdf`)
  } catch (err) {
    console.error(err)
    setPdfMessage(t('pdfFail'))
  } finally {
    restorePdfExportUi()
    if (hadDarkMode) {
      document.body.classList.add('dark-mode')
    }
    pdfButtonEl.disabled = false
    pdfButtonEl.textContent = prevText
  }
}

const setLang = (lang) => {
  if (lang !== 'tr' && lang !== 'en') return
  currentLang = lang
  saveLangPreference()
  applyStaticI18n()
  if (foodSearchInputEl) {
    if (selectedFoodId) {
      const f = foodById[selectedFoodId]
      if (f) foodSearchInputEl.value = getFoodDisplayName(f)
    }
    syncAmountFieldForFood(selectedFoodId ? foodById[selectedFoodId] : null)
    if (comboboxOpen) renderFoodOptions()
  }
  if (entriesBodyEl) renderEntries()
  if (isHistoryPage()) renderHistoryList()
}

const toggleTheme = () => {
  document.body.classList.toggle('dark-mode')
  saveThemePreference()
  updateThemeToggleAria()
}

const initHistoryPage = () => {
  const rawHistory = localStorage.getItem('calorieHistory')
  console.log(
    '[Calibra history] localStorage.getItem("calorieHistory"):',
    rawHistory === null ? null : `string, ${rawHistory.length} chars`,
  )
  const parsedRows = loadCalorieHistory()
  console.log('[Calibra history] parsed row count after loadCalorieHistory():', parsedRows.length)

  applyStaticI18n()
  document.getElementById('lang-tr')?.addEventListener('click', () => setLang('tr'))
  document.getElementById('lang-en')?.addEventListener('click', () => setLang('en'))
  document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme)
  document.getElementById('history-clear-all-btn')?.addEventListener('click', handleClearAllHistory)
  renderHistoryList()
}

const initTrackerPage = () => {
  loadConsumedLog()
  loadDailyGoalPreference()
  applyStaticI18n()
  syncAmountFieldForFood(null)
  updateFoodClearVisibility()
  document.getElementById('lang-tr')?.addEventListener('click', () => setLang('tr'))
  document.getElementById('lang-en')?.addEventListener('click', () => setLang('en'))
  document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme)
  foodSearchInputEl.addEventListener('input', handleFoodSearchInput)
  foodSearchInputEl.addEventListener('focus', handleFoodSearchFocus)
  foodSearchInputEl.addEventListener('blur', handleFoodSearchBlur)
  foodSearchInputEl.addEventListener('keydown', handleFoodSearchKeydown)
  foodSearchClearEl.addEventListener('mousedown', (e) => e.preventDefault())
  foodSearchClearEl.addEventListener('click', handleFoodSearchClear)
  foodDropdownToggleEl.addEventListener('click', handleFoodDropdownToggle)
  document.addEventListener('mousedown', handleDocPointerDown)
  formEl.addEventListener('submit', handleFormSubmit)
  pdfButtonEl?.addEventListener('click', handlePdfDownload)
  saveDayBtnEl?.addEventListener('click', handleSaveDay)
  clearListBtnEl?.addEventListener('click', handleClearList)
  dailyGoalInputEl?.addEventListener('input', handleDailyGoalInput)
  dailyGoalInputEl?.addEventListener('change', handleDailyGoalInput)
  customFoodToggleEl?.addEventListener('click', toggleCustomFoodPanel)
  customFoodAddEl?.addEventListener('click', handleCustomFoodAdd)
  bmiCalculateEl?.addEventListener('click', handleBmiCalculate)
  initVoiceSearch()
  renderEntries()
}

const bootstrap = () => {
  loadThemePreference()
  loadLangPreference()
  if (isHistoryPage()) initHistoryPage()
  else initTrackerPage()
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap)
} else {
  bootstrap()
}

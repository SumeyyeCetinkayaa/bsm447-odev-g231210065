
# Dead Archive

Rick and Morty evrenindeki ölmüş karakterlerin
listelenmesini, incelenmesini ve kişisel bir arşive
kaydedilmesini sağlayan mobil uygulamadır.

React Native ve Expo kullanılarak BSM447 Mobil
Programlama dersi kapsamında geliştirilmiştir.

## Öğrenci Bilgileri

| Bilgi | Açıklama |
|---|---|
| Öğrenci Numarası | G231210065 |
| Ders | BSM447 |
| Öğretim | İkinci Öğretim |
| Konu | K22 - Rick and Morty Karakterleri |
| Varyant | d - Ölmüş Karakterler (Dead) |
| Ek Kural | Aşağı çekerek yenileme (Pull-to-Refresh) |
| Kalıcı Veri Yöntemi | AsyncStorage |

## Uygulama Özellikleri

- Rick and Morty API üzerinden dinamik veri çekme
- Yalnızca ölmüş karakterleri listeleme
- Karakter adı, fotoğrafı ve durum bilgisini gösterme
- Büyük/küçük harfe duyarsız karakter arama
- Otomatik sayfalama (Infinite Scroll)
- Aşağı çekerek listeyi yenileme (Pull-to-Refresh)
- Karakter detaylarını görüntüleme
- Karakterleri kişisel arşive kaydetme
- AsyncStorage ile kalıcı veri saklama
- Kaydedilen karakter sayısını gösterme
- Kayıt silme öncesinde kullanıcı onayı alma
- Yükleniyor, boş liste ve hata durumlarını yönetme
- Özgün koyu tema ve uygulama simgesi

## Ekran Görüntüleri

<table>
  <tr>
    <th>Liste Ekranı</th>
    <th>Detay Ekranı</th>
    <th>Kaydedilenler</th>
  </tr>
  <tr>
    <td><img src="screenshots/list.jpg" width="250" alt="Liste Ekranı"></td>
    <td><img src="screenshots/detail.jpg" width="250" alt="Detay Ekranı"></td>
    <td><img src="screenshots/saved.jpg" width="250" alt="Kaydedilenler Ekranı"></td>
  </tr>
</table>

## Kullanılan Teknolojiler

- React Native
- Expo
- JavaScript
- React Navigation
  - Native Stack Navigator
  - Bottom Tab Navigator
- React Context API
- AsyncStorage
- Expo Vector Icons
- Rick and Morty REST API
- EAS Build

## API Bilgileri

Uygulamada Rick and Morty API kullanılmaktadır.

**API adresi:**

https://rickandmortyapi.com/api/character?status=Dead

API üzerinden karakter verileri çalışma zamanında
çekilmektedir. Arama işlemleri API'nin name parametresi
ile gerçekleştirilmektedir. Otomatik sayfalama için
API yanıtındaki info.next bilgisi kullanılmaktadır.

## Uygulama Ekranları

### Liste Ekranı

Ölmüş karakterlerin fotoğraf, isim ve durum bilgilerini
gösterir. Arama, otomatik sayfalama ve aşağı çekerek
yenileme özelliklerini içerir.

### Detay Ekranı

Seçilen karakterin fotoğrafını, adını, durumunu,
türünü, cinsiyetini, kökenini, konumunu ve yer aldığı
bölüm sayısını gösterir.

Karakter bu ekran üzerinden kaydedilebilir veya
kaydedilenlerden çıkarılabilir.

### Kaydedilenler Ekranı

Kullanıcının kaydettiği karakterleri listeler.
Kayıtlar AsyncStorage ile cihazda kalıcı olarak
saklanır ve uygulama yeniden açıldığında korunur.

## Proje Dosya Yapısı

```text
bsm447-odev-g231210065/
├── assets/
├── components/
│   ├── CharacterCard.js
│   └── StatusBadge.js
├── context/
│   └── SavedContext.js
├── screens/
│   ├── ListScreen.js
│   ├── DetailScreen.js
│   └── SavedScreen.js
├── services/
│   └── api.js
├── theme/
│   └── colors.js
├── screenshots/
│   ├── list.jpg
│   ├── detail.jpg
│   └── saved.jpg
├── App.js
├── index.js
├── app.json
├── eas.json
├── package.json
├── package-lock.json
└── README.md
```

## Kurulum ve Çalıştırma

Projeyi bilgisayarınıza indirin:

```bash
git clone https://github.com/SumeyyeCetinkayaa/bsm447-odev-g231210065.git
cd bsm447-odev-g231210065
```

Gerekli bağımlılıkları yükleyin:

```bash
npm install
```

Uygulamayı başlatın:

```bash
npx expo start
```

## APK İndirme

Uygulamanın Android APK dosyası EAS Build
kullanılarak oluşturulmuş ve fiziksel Android
cihaz üzerinde test edilmiştir.

[Android APK Dosyası](https://expo.dev/accounts/smyectk/projects/dead-archive/builds/44d80705-77c1-4de0-93b0-d0b9c9ac323b)

## Tanıtım Videosu

[Uygulama Tanıtım Videosu](https://drive.google.com/file/d/1ZKXaaVvte8vA17fH6E-Bprr1GSkvs07j/view?usp=drive_link)

## Proje Kontrolü

Expo Doctor kontrolü başarıyla tamamlanmıştır.

```text
20/20 checks passed. No issues detected!
```

## GitHub Deposu

https://github.com/SumeyyeCetinkayaa/bsm447-odev-g231210065

---

BSM447 Mobil Programlama Dersi - 2026

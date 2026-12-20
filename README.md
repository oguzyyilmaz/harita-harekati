# Harita Harekâtı

Gerçek dünya haritasında, tarayıcıda oynanan strateji oyunu.

Oyna: https://oguzyyilmaz.github.io/harita-harekati/

Sınır verisi: Natural Earth (world-atlas).

## Çevrimiçi savaş

2-4 oyuncu aynı haritada canlı savaşır, boş kollara bilgisayar geçer. Ayrı bir sunucu yoktur:

- `ag.js`: oyuncular herkese açık Nostr röleleri üzerinden birbirini bulur. Maç verisi WebRTC ile doğrudan, olmazsa röleler üzerinden gider.
- Kurucunun tarayıcısı savaşı yürütür, diğerleri aynı motoru onun komut kaydıyla çalıştırır (`motor.js`).
- Sıralama, oyuncuların imzalı kayıtlarından oluşur. Hakem sunucusu olmadığı için puanlar hileye karşı korumalı değildir.
- `secp256k1.js`: noble-secp256k1 2.3.0 (MIT, Paul Miller).

## v2 (`v2/`)

Yakın ölçek: gerçek yükseklik verisi üstünde tank, topçu, helikopter ve hava savunma.

- `motor2.js`: savaş motoru, yol bulma, sınıf dengesi (`UNIT`, `HIT`, `KIND` tabloları).
- `arazi.js`: yükseklik karolarını indirir ve araziyi çizer. Veri: [AWS Terrain Tiles](https://registry.opendata.aws/terrain-tiles/).
- `oyun2.js`: arayüz ve çevrimiçi savaş. `ag.js`, `cizim.js` ve `secp256k1.js` v1 ile ortaktır.

## v3, v4, v5

| Klasör | Eklenen |
| --- | --- |
| `v3/` | 8 kol, takım ve birlikte türleri, süren savaşa katılma, izleme, kurucu devri, rövanş, küçük harita |
| `v4/` | Haftalık dünya cephesi, toplanma saati, görevler, arkadaşlar (motor ve arazi v3 ile ortak) |
| `v5/` | İkmal hattı, hava durumu, kilit nokta, komutan uzmanlığı |

Ana adres en yeni sürüme yönlendirir; bütün sürümler `surumler/` sayfasındadır. `v1/` ilk sürümün sayfasıdır, dosyaları köktedir.

`v6/`: eğitim, tekrar izleme, seri, oyuncu kartı ve engelleme, onaylı sonuç, telefona kurma (motor v5 ile ortak).

`v7/`: seçilebilir süre, nokta geliştirme, yedek kuvvet, birlikte varış (kendi motoru, arazi v3 ile ortak).

## Birlik sahası (`birlik-ornegi/`)

GLB paketindeki 288 unsurun tamamıyla çalışan, savaştan bağımsız bir örnek saha.

- Birlik ekle menüsü: kategori ve arama. Modeller eklendikçe yüklenir.
- Hareket: klavye okları ya da ekrandaki oklar. Kule: Q ve E.
- Seçili birliğin yanındaki yüzen panel gövde, kule ve silah yönünü ve hasarını ayrı ayrı değiştirir.
- Hasarlı ya da imha olan parça içi boş ve saydam çizilir, çalışmaz. Opaklık ve kilit, görünüm ayarlarından değişir.

| Dosya | Görev |
| --- | --- |
| `modeller/` | GLB paketi ve `manifest.json`. Menü, kule ve silah montaj noktaları bu dosyadan kurulur. |
| `glb.js` | GLB okuyucu ve kenar çizgileri |
| `cizim.js` | WebGL2 çizimi |
| `saha.js` | Kumanda, panel, menü, kayıt |
| `araclar/kucuk-resim.js` | Menü resimlerini modellerden üretir |

Yerelde denemek için: `npx http-server .` ve `/birlik-ornegi/` adresi.

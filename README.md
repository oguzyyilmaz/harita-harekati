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

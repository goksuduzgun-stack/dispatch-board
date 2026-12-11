# Dispatch Board

Görevleri planlamak, devam eden işleri sınırlamak ve tamamlanma oranını takip etmek için mobil uyumlu bir Kanban panosu. HTML, CSS ve JavaScript modülleriyle hazırlanmıştır.

*English summary: A responsive Kanban board with a work-in-progress limit, accessible controls, and browser persistence.*

## Çalıştırma

```sh
git clone https://github.com/goksuduzgun-stack/dispatch-board.git
cd dispatch-board
python3 -m http.server 8080 --bind 127.0.0.1
```

Tarayıcıda [yerel panoyu aç](http://localhost:8080). İlk açılışta örnek görevler görünür. Bir görev ekle, **In progress** veya **Done** sütununa taşı ve sayfayı yenile. Görevler aynı tarayıcı profili ve adres kullanıldığında korunur.

## Özellikler

- Her göreve öncelik ata ve görevleri başlığından ara.
- Görevleri **Backlog**, **In progress** ve **Done** durumları arasında taşı.
- Aktif iş sayısını üç ile sınırla. Dördüncü bir iş başlatmaya çalıştığında pano hangi kuralın uygulandığını gösterir.
- Toplam görev sayısını, aktif iş sayısını ve tamamlanma yüzdesini gör. Başlık filtresi bu özet değerleri değiştirmez.
- Görev ekleme ve taşıma gibi işlemleri klavyeyle yap. Durum bildirimleri canlı bir erişilebilirlik bölgesinden de duyurulur.

## Proje yapısı

| Dosya | Sorumluluk |
| --- | --- |
| `index.html` | Form, özet alanı ve pano yapısı |
| `board.css` | Mobil düzen, görev kartları ve klavye odağı |
| `state.mjs` | İş sınırı, durum geçişi, filtreleme ve kayıt doğrulama |
| `board.mjs` | DOM işlemleri ve `localStorage` üzerinden kalıcılık |

Pano tek tarayıcı profili için çalışır. Kullanıcı hesabı ve cihazlar arası eşitleme bu demonun kapsamı dışındadır.

## Testler

```sh
node --test test_board.mjs
```

Node.js 20+ ile çalışan üç test, değişmez durum güncellemesini, üçüncü aktif görevden sonra uygulanan sınırı, aramayı ve boş bir kayıtlı panonun yüklenmesini doğrular.

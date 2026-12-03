# Tokopedia & Toco Dark Mode

Ekstensi Chrome (Manifest V3) yang menambahkan dark mode ke **Tokopedia** dan **Toco**, lengkap dengan pengaturan kecerahan dan kontras.

## Fitur

- Dark mode untuk `*.tokopedia.com` dan `*.toco.id`
- Aktif/nonaktif per situs (Tokopedia dan Toco bisa diatur terpisah)
- Slider kecerahan dan kontras (50%–150%)
- Pintasan keyboard **Alt+Shift+D** untuk menyalakan/mematikan
- Gambar, video, dan iframe tetap tampil dengan warna aslinya
- Diterapkan saat `document_start` supaya halaman tidak sempat berkedip putih
- Pengaturan tersimpan di `chrome.storage.sync`, jadi ikut di semua perangkat yang login ke akun Chrome yang sama

## Instalasi

### Dari file ZIP

1. Unduh ZIP terbaru dari halaman [Releases](https://github.com/mgilank/darkmodemarketplace/releases/latest), lalu ekstrak.
2. Buka `chrome://extensions`.
3. Nyalakan **Developer mode** (pojok kanan atas).
4. Klik **Load unpacked**, lalu pilih folder hasil ekstrak.

### Dari source

```bash
git clone https://github.com/mgilank/darkmodemarketplace.git
```

Lalu ikuti langkah 2–4 di atas dan pilih folder repo.

Ekstensi ini juga bisa dipakai di browser berbasis Chromium lain (Edge, Brave, Arc, Opera).

## Penggunaan

Klik ikon ekstensi di toolbar untuk membuka popup:

| Kontrol | Fungsi |
| --- | --- |
| Switch utama | Menyalakan/mematikan dark mode di semua situs |
| Situs aktif | Pilih situs mana yang memakai dark mode |
| Kecerahan | Atur kecerahan halaman |
| Kontras | Atur kontras halaman |
| Reset | Kembalikan kecerahan dan kontras ke 100% |

Pintasan keyboard bisa diubah di `chrome://extensions/shortcuts`.

## Cara kerja

Saat aktif, `content.js` memasang atribut `data-tkp-dark="on"` di elemen `<html>`. `content.css` lalu membalik warna seluruh halaman dengan `filter: invert(1) hue-rotate(180deg)`, kemudian membalik lagi elemen media (gambar, video, canvas, iframe, elemen dengan `background-image`) supaya warnanya tetap asli. Kecerahan dan kontras diteruskan lewat CSS variable `--tkp-brightness` dan `--tkp-contrast`.

Karena Tokopedia dan Toco adalah SPA, sebuah `MutationObserver` memastikan atribut tersebut dipasang lagi kalau halaman mereset `<html>`.

## Struktur proyek

```
├── manifest.json     # Konfigurasi ekstensi (MV3)
├── background.js     # Service worker: pintasan keyboard & default pengaturan
├── content.js        # Menerapkan dark mode di halaman
├── content.css       # Style invert untuk dark mode
├── popup.html/.css/.js  # UI pengaturan
├── icons/            # Ikon 16, 48, 128 px
├── scripts/pack.sh   # Build ZIP ekstensi
└── dist/             # Hasil build
```

## Build

```bash
./scripts/pack.sh
```

Menghasilkan `dist/darkmode-tokopedia-toco-v<versi>.zip` berdasarkan `version` di `manifest.json`. File ZIP ini bisa langsung di-upload ke Chrome Web Store.

## Izin yang dipakai

- `storage`: menyimpan pengaturan
- Host `*.tokopedia.com` dan `*.toco.id`: menyuntikkan style dark mode hanya di dua situs ini

Ekstensi tidak mengumpulkan atau mengirim data apa pun.

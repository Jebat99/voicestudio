# EP010 — Suara, Muzik dan SFX

| Fail (tidak di-commit) | Keterangan |
|---|---|
| `suara/narasi_asal.mp3` | Muat naik pengguna, 73.9 s |
| `suara/narasi.wav` | Jeda dirapatkan kepada 0.3 s (`audio_ketat.py`), 72.4 s; 51.43–52.45 s disenyapkan (lihat bawah) |
| `suara/campuran.wav` | Suara + muzik + SFX (`bunyi.py`: record scratch, boing, pengatup kamera, jeritan, glissando subuh) |

- Masa setiap perkataan diukur terus daripada suara dengan `alat/selaras_kata.py` (166/167 perkataan; emoji tanpa bunyi).
  Transkripsi model sepadan dengan skrip pengguna baris demi baris (`--semak`).
- **Rakaman**: pada 51.5 s terakam bacaan label "Lelaki Perlis" dan baris "Nak kelam doh ni!" tiada. Label itu
  disenyapkan (masa lain tidak berubah); baris tersebut dipaparkan sebagai gelembung kata dalam SH23.
- Penutur: N = narator, A = pelancong, P = lelaki Perlis; "ORANG PERLIH, BETUIH TAK?!" = A+P serentak.
- Scene, kad kamus, babak dan SFX dijana oleh `bina_adegan.py` daripada `kata[].mula` (jalankan semula selepas `selaras_kata.py`).

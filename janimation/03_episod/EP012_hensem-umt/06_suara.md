# EP012 — Suara, Muzik dan SFX

| Fail (tidak di-commit) | Keterangan |
|---|---|
| `suara/narasi_asal.mp3` | Muat naik pengguna, 43.9 s |
| `suara/narasi.wav` | Jeda dirapatkan kepada 0.3 s (`audio_ketat.py`), 43.3 s |
| `suara/campuran.wav` | Suara + muzik pantai + SFX (`bunyi.py`: ting setiap nama, cop, gulungan dram, fanfare) |

- Masa setiap perkataan diukur daripada suara dengan `alat/selaras_kata.py`: 101/101 perkataan; transkripsi model sepadan
  baris demi baris ("5" disebut "lima", "UMT" dieja huruf).
- Kad ranking, cop dan SFX dijana oleh `bina_adegan.py` daripada `kata[].mula`.

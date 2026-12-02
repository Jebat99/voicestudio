# EP011 — Suara, Muzik dan SFX

| Fail (tidak di-commit) | Keterangan |
|---|---|
| `suara/narasi_asal.mp3` | Muat naik pengguna, 79.5 s |
| `suara/narasi.wav` | Jeda dirapatkan kepada 0.3 s (`audio_ketat.py`), 77.8 s |
| `suara/campuran.wav` | Suara + muzik + SFX (`bunyi.py`: tampar, DUM pistol, record scratch, boing perut, glissando tangan kuning) |

- Masa setiap perkataan diukur daripada suara dengan `alat/selaras_kata.py` (205/206 perkataan; emoji tanpa bunyi).
  Transkripsi model sepadan baris demi baris dengan skrip pengguna (`--semak`). Nombor "3" dijajarkan sebagai "tiga".
- Penutur: N = narator ("POV…", "Inilah orang Pulau Pinang…"), A = Dinda, B = Kanda Man; "ORANG PENANG, HANGPA SETUJU TAK?!" = A+B.
- Scene, kad kamus, label pagi/tengah hari/malam dan SFX dijana oleh `bina_adegan.py` daripada `kata[].mula`.

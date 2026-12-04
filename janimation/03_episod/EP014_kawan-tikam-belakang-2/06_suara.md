# EP014 — Suara, Muzik dan SFX

| Fail (tidak di-commit) | Keterangan |
|---|---|
| `suara/narasi_asal.mp3` | Muat naik pengguna, 79.7 s |
| `suara/narasi.wav` | Jeda dirapatkan kepada 0.3 s (`audio_ketat.py`), tajuk babak dipotong: 72.4 s |
| `suara/campuran.wav` | Suara + muzik licik (Babak 1–2) → tegang (Babak 3) → manis palsu (Babak 4) → dengung + degupan jantung makin laju (Amir) + SFX |

- Masa setiap perkataan diukur daripada suara dengan `alat/selaras_kata.py`: **197/197 perkataan**; transkripsi sepadan baris demi baris.
- v2 (permintaan pengguna): tajuk babak yang dibaca ("Bella mula bermain kotor", 0–1.95 s) **dipotong** daripada `suara/narasi.wav`
  (`narasi_dengan_tajuk.wav` = versi asal yang dirapatkan) dan semua kad/tajuk "BABAK" dibuang. Masa perkataan dijajarkan semula (193/193).
- Arahan pentas dibaca ("Dari jauh, Amir melihat…", "Amir membuka telefon…") → dikekalkan sebagai narasi (N).
- "Dalam hati" (BH, AH) tiada lip-sync; label sari kata 💭. "Jangan lupa follow Janimation" → kad FOLLOW berlogo.

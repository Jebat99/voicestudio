# EP009 — Suara, Muzik dan SFX

| Fail (tidak di-commit) | Keterangan |
|---|---|
| `suara/narasi_asal.mp3` | Muat naik pengguna, 45.9 s |
| `suara/narasi.wav` | Jeda dirapatkan kepada 0.3 s, 42.9 s |
| `suara/campuran.wav` | Suara + muzik + SFX (`bunyi.py`) |

- v3: masa setiap perkataan diukur terus daripada suara dengan `alat/selaras_kata.py` (penjajaran paksa CTC, model
  Omnilingual ASR). Ini membetulkan v1/v2 yang teranjak satu ayat pada 20 s pertama (pemadanan suku kata
  tersalah anggap "POV: kau orang Selangor" sebagai dialog A). Tamat baris diikat pada perkataan terakhir.
- Lip-sync: mulut watak dibuka ikut sampul amplitud suara dalam julat `cakap` (A / B).
- `do_times` dalam `adegan.json` = masa setiap "do/dowh" → zoom kamera tekanan + bunyi hentakan.

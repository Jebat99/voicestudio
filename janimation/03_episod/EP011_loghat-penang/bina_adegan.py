#!/usr/bin/env python3
"""EP011 — tulis scene, tindanan dan kata_kunci ke adegan.json, diikat kepada kata[].mula
(jalankan alat/selaras_kata.py dahulu). Guna: python3 janimation/03_episod/EP011_loghat-penang/bina_adegan.py
"""
import json
import pathlib

HERE = pathlib.Path(__file__).resolve().parent
D = json.loads((HERE / "adegan.json").read_text(encoding="utf-8"))
SUB = D["sari_kata"]
W = lambda li, wi=0: SUB[li]["kata"][wi]["mula"]  # noqa: E731
r = lambda v: round(v, 3)  # noqa: E731
AKHIR = r(SUB[-1]["tamat"] + 1.0)
K, N = "LOK-KOPITIAM-PENANG", "LOK-NASI-KANDAR-PENANG"
AB, A_, B_ = ["DINDA", "KANDA-MAN"], ["DINDA"], ["KANDA-MAN"]
B1, B2, B3, PN = "B1 · Jangan Dok Pandai Buat Hal", "B2 · Kena Nasi Kandaq 3 Kali", "B3 · Nasi Kandaq Tak Boleh Dilupakan", "Penutup"
# (id, tajuk, babak, lokasi, watak, mula, visual, gerakan, ekspresi, sudut, gerak_kamera, teknik, sfx)
SC = [
    ("SH01", "Tajuk POV", B1, K, AB, 0.0, "Kopitiam klasik: meja marmar, dinding jubin hijau, kipas siling berpusing", "Dinda mengeluh, Kanda silang tangan", "Sedih / garang", "Lebar", "Tolak masuk perlahan", "Paralaks", "whoosh"),
    ("SH02", "Renjit skit", B1, K, A_, W(2) - .15, "Dinda mengadu", "Tangan cubit 'sikit'", "Sedih, merayu", "Dekat Dinda", "Statik", "Tangan berjari", "-"),
    ("SH03", "Adik lu adik gue", B1, K, AB, W(3) - .15, "Dua orang di meja", "Dinda bertangan terbuka", "Merayu / sinis", "Sedang", "Statik", "-", "-"),
    ("SH04", "Cubit pehe", B1, K, A_, W(4) - .15, "Cubit paha kanan, kiri", "Tangan cubit paha", "Sakit, air mata", "Sedang", "Statik", "Percikan sakit", "pop"),
    ("SH05", "Dinda pi belasah", B1, K, AB, W(5) - .15, "Dinda bangun bersemangat", "Bangun, tunjuk otot", "Marah bersemangat", "Sedang", "Statik", "Otot", "braam"),
    ("SH06", "Dua pistol DUM!", B1, K, [], W(6, 5) - .12, "Sisipan meja: dua pistol prop jatuh atas meja marmar", "-", "-", "Sangat dekat meja", "Hentakan setiap DUM", "Bingkai hentakan", "DUM x2"),
    ("SH07", "Tampar 1", B1, K, AB, W(7) - .11, "Kanda bangun dan tampar (slapstick)", "Hayun tangan terbuka", "Bengis / terkejut", "Sedang", "Gegar pada tampar", "PAK!, bintang", "tampar"),
    ("SH08", "Pi bincang la kanda", B1, K, A_, W(8) - .15, "Pipi merah bekas tangan", "Usap pipi", "Sedih, air mata", "Dekat Dinda", "Statik", "-", "-"),
    ("SH09", "Bawok semuo ni", B1, K, AB, W(9) - .15, "Kanda tunjuk pistol atas meja", "Tunjuk ke bawah", "Marah, urat", "Sedang", "Statik", "-", "-"),
    ("SH10", "Hakim sendiri", B1, K, B_, W(10) - .15, "Kanda membebel", "Goyang jari", "Marah", "Dekat Kanda", "Gegar kecil", "Ton merah berdenyut", "-"),
    ("SH11", "Blahh! / Mari sat", B1, K, AB, W(11, 3) - .12, "Dinda beredar, kemudian berpatah balik", "Jalan pergi, pusing, jalan balik", "Sedih → takut", "Lebar", "Statik", "Kitaran jalan", "record scratch"),
    ("SH12", "Tampar 2 / Keyel", B1, K, AB, W(13) - .15, "Tampar kali kedua, Dinda pening", "Hayun tangan", "Pening", "Sedang", "Gegar", "PAK!, bintang berpusing", "tampar"),
    ("SH13", "Mak hang beranak mana", B1, K, AB, W(14) - .15, "Kanda membongkok dekat muka Dinda", "Condong ke depan", "Mengancam / takut", "Dua muka dekat", "Statik", "-", "-"),
    ("SH14", "Nibong Tebel", B1, K, A_, W(15) - .15, "Suara kecil", "Kaku", "Takut, peluh", "Dekat Dinda", "Statik", "-", "-"),
    ("SH15", "KAT MANA?! / NIBONG TEBEL!", B1, K, AB, W(16) - .15, "Garis laju merah → oren", "Jerit", "Bengis / terkejut", "Sangat dekat", "Zum mengejut", "Garis laju", "record scratch"),
    ("SH16", "Kena nasi kandaq", B2, N, A_, W(18) - .15, "Kedai nasi kandar, kaunter kari", "Jalan bawa pinggan", "Gembira", "Sedang", "Statik", "Kitaran jalan", "whoosh"),
    ("SH17", "3 kali: pagi, tengahhari, malam", B2, N, A_, W(20) - .15, "Tingkap bertukar pagi → tengah hari → malam, pinggan makin besar", "Tunjuk 3 jari, suap", "Gembira", "Dekat → sedang", "Statik", "Tangan 3 jari, peralihan masa", "pop"),
    ("SH18", "Perut penuh kari", B2, N, [], W(21) - .15, "Sisipan pinggan, kuah banjir melimpah", "-", "-", "Sangat dekat", "Statik", "Kuah mengalir", "slide"),
    ("SH19", "Memang suntiiik!", B2, N, A_, W(22) - .15, "Bersandar kenyang", "Usap perut", "Puas", "Sedang", "Statik", "Perut besar", "ting"),
    ("SH20", "Tangan kuning", B2, N, A_, W(23) - .15, "Tangan kuning bercahaya, latar sinaran emas", "Angkat tangan seperti trofi", "Bangga, mata bintang", "Sedang", "Statik", "Cahaya dramatik", "glissando"),
    ("SH21", "Awat tangan kuning?", B3, N, AB, W(26) - .15, "Kanda masuk terkejut", "Tunjuk tangan", "Terkejut", "Lebar", "Statik", "-", "whoosh"),
    ("SH22", "Pasai nasi kandaq", B3, N, A_, W(28) - .15, "Bangga dengan pinggan", "Pegang pinggan, ibu jari", "Bangga", "Dekat Dinda", "Statik", "-", "-"),
    ("SH23", "Lupa dunia", B3, N, AB, W(29) - .15, "Mata hati pada pinggan", "Tunjuk", "Angau", "Sedang", "Statik", "Hati terapung", "-"),
    ("SH24", "Tong minyak", B3, N, AB, W(30) - .15, "Perut mengembang macam belon", "Angkat pinggan minta tambah", "Gembira", "Sedang", "Statik", "Picit-regang perut", "boing"),
    ("SH25", "Selagi ada kuah kari", B3, N, AB, W(31) - .15, "Peluk pinggan; Kanda tepuk dahi", "Peluk, tepuk dahi", "Bahagia / pasrah", "Sedang", "Statik", "Hati terapung", "-"),
    ("SH26", "Nasi kandaq berjalan", B3, N, AB, W(32) - .15, "Dinda berjalan dengan pinggan gergasi", "Geleng kepala, berjalan", "Pasrah / gembira", "Sedang", "Statik", "Kitaran jalan", "langkah"),
    ("SH27", "Inilah orang Pulau Pinang", PN, N, [], W(34) - .15, "Zum ke pinggan nasi kandar penuh kuah, teks besar", "-", "-", "Sangat dekat", "Tolak masuk", "Cahaya", "-"),
    ("SH28", "Hangpa setuju tak?!", PN, N, AB, W(36) - .15, "Konfeti, kad akhir", "Bersorak", "Gembira", "Sedang", "Tarik keluar", "Konfeti", "fanfare"),
]
scenes = []
for i, (sid, tajuk, babak, lok, watak, mula, vis, ger, eks, sud, gk, tek, sfx) in enumerate(SC):
    tamat = SC[i + 1][5] if i + 1 < len(SC) else AKHIR
    inn = [s for s in SUB if mula - 0.01 <= s["mula"] < tamat]
    scenes.append({"id": sid, "tajuk": tajuk, "mula": r(mula), "tamat": r(tamat), "babak": babak, "lokasi": lok, "watak": watak or ["DINDA"],
                   "visual": vis, "gerakan": ger, "ekspresi": eks, "dialog": " / ".join(f"{s['watak']}: {s['teks']}" for s in inn) or "(tiada dialog)",
                   "sudut": sud, "gerak_kamera": gk, "teknik": f"2D flat, {tek}", "sfx": sfx,
                   "sari_kata": " ".join(s["teks"] for s in inn if not s.get("sembunyi")) or "—",
                   "cap_suara": f"{inn[0]['mula']:.2f}–{inn[-1]['tamat']:.2f} s" if inn else "—",
                   "nota_sunting": "Pistol ialah prop kartun (hujung oren), tidak digunakan; tampar gaya slapstick tanpa kecederaan." if sid in ("SH06", "SH07", "SH12") else "",
                   "mod": "komedi", "bercakap": any(s["watak"] != "N" for s in inn)})
SH = {s["id"]: s for s in scenes}
ov = [{"jenis": "tajuk", "mula": 0.0, "tamat": r(W(2) - .15), "baris": ["POV:", "APA JADI KALAU KAU", "ORANG PULAU PINANG? 😂"],
       "masa": [r(W(0) - .05), r(W(1) - .05), r(W(1, 4) - .05)], "saiz": [104, 80, 100], "warna": ["#FFFFFF", "#FFFFFF", "#FFD23F"]}]
KAMUS = [("PEHE", "paha 🦵", W(4, 1), 230), ("LA NI", "sekarang ⏰", W(7) + .55, 230), ("MARI SAT", "mai sini kejap ✋", W(12, 1), 230),
         ("KEYEL", "gaya cakap KL 🏙️", W(13, 4), 230), ("KENA", "makan 🍛", max(W(18, 4), W(18) - .15 + 1.5), 230), ("AWAT", "kenapa ❓", W(27, 2), 230), ("PASAI", "sebab ☝️", W(28, 2), 230)]
for i, (kata, maksud, t0, y) in enumerate(KAMUS):
    habis = next((s["mula"] for s in scenes if s["mula"] > t0), AKHIR)
    ov.append({"jenis": "kamus", "kepala": "📖 KAMUS PENANG", "kata": kata, "maksud": maksud, "mula": r(t0 - .03), "tamat": r(min(t0 + 1.7, habis - .02)), "y": y, "rot": -3 if i % 2 else 3})
for sid, teks, sub in [("SH16", "BABAK 2", "KENA NASI KANDAq TIGA KALI! 🍛"), ("SH21", "BABAK 3", "NASI KANDAq TAK BOLEH DILUPAKAN!")]:
    ov.append({"jenis": "babak", "teks": teks, "sub": sub, "mula": SH[sid]["mula"], "tamat": r(SH[sid]["mula"] + 1.45), "y": 330})
masa3 = [W(20, 4), W(20, 5), W(20, 7), SH["SH18"]["mula"]]
for i, (t, c) in enumerate([("☀️ PAGI", "#FFD23F"), ("🌤️ TENGAH HARI", "#FF9800"), ("🌙 MALAM", "#90CAF9")]):
    ov.append({"jenis": "pop", "mula": r(masa3[i] - .03), "tamat": r(masa3[i + 1] - .02), "teks": t, "x": 540, "y": 420, "warna": c, "rot": [-5, 4, -3][i]})
ov.append({"jenis": "besar", "mula": r(SH["SH27"]["mula"] + .1), "tamat": SH["SH27"]["tamat"], "baris": ["PENANG TAK BOLEH", "DIPISAHKAN DENGAN", "NASI KANDAq! 🍛"]})
ov.append({"jenis": "besar", "mula": r(W(36) - .05), "tamat": r(SUB[-1]["tamat"] + .1), "baris": ["ORANG PENANG,", "HANGPA SETUJU TAK?! 😂"]})
ov.append({"jenis": "akhir", "mula": r(SUB[-1]["tamat"] + .1), "tamat": AKHIR, "baris": ["NEGERI NEXT?", "KOMEN KAT BAWAH 👇"],
           "nota": "Gurauan mesra. Pistol prop kartun, tampar slapstick. Tiada niat menghina mana-mana pihak.", "latar": True})
D["scene"], D["overlay"] = scenes, ov
D["kata_kunci"] = {"tampar1": r(SH["SH07"]["mula"] + .28), "tampar2": r(SH["SH12"]["mula"] + .08), "pistol1": W(6, 5), "pistol2": W(6, 6), "katmana": W(16),
                   "nibong": W(17), "blah": W(11, 3), "mari": W(12, 1), "tong": W(30, 3), "kuning": W(24), "syuntik": W(25), "berjalan": W(33, 4),
                   "pagi": W(20, 4), "tengah": W(20, 5), "malam": W(20, 7), "kanan": W(4, 2), "kiri": W(4, 4)}
(HERE / "adegan.json").write_text(json.dumps(D, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print(f"OK: {len(scenes)} scene, {AKHIR:.1f} s, {len(ov)} tindanan")

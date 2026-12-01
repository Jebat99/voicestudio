#!/usr/bin/env python3
"""EP010 — tulis scene, tindanan (kad kamus, babak, tajuk) dan kata_kunci ke adegan.json.

Semua masa diikat kepada kata[].mula yang diukur oleh alat/selaras_kata.py (jalankan itu dahulu).
Guna: python3 janimation/03_episod/EP010_loghat-perlis/bina_adegan.py
"""
import json
import pathlib

HERE = pathlib.Path(__file__).resolve().parent
D = json.loads((HERE / "adegan.json").read_text(encoding="utf-8"))
SUB = D["sari_kata"]
W = lambda li, wi=0: SUB[li]["kata"][wi]["mula"]  # noqa: E731
r = lambda v: round(v, 3)  # noqa: E731
AKHIR = r(SUB[-1]["tamat"] + 1.0)

# (id, tajuk, babak, lokasi, watak, mula, visual, gerakan, ekspresi, sudut, gerak_kamera, teknik, sfx)
L = {"b": "LOK-BENDANG-PERLIS", "k": "LOK-KAMPUNG-PERLIS", "n": "LOK-NAT-PERLIS", "g": "LOK-GEDUNG-PERLIS"}
AP, A_, P_ = ["PELANCONG", "LELAKI-PERLIS"], ["PELANCONG"], ["LELAKI-PERLIS"]
SC = [
    ("SH01", "Tajuk POV", "B1 · Uii Ketiaq", "b", AP, 0.0, "Bendang luas, bukit batu kapur; pelancong masuk mengheret beg roda, orang Perlis melambai dua tangan", "Pelancong berjalan masuk, Perlis angkat dua tangan", "Kagum, ceria", "Lebar", "Tolak masuk perlahan", "Paralaks berlapis", "whoosh"),
    ("SH02", "UII KETIAQ!", "B1 · Uii Ketiaq", "b", AP, W(2) - 0.15, "Ketiak terdedah, garis bau", "Pelancong tutup hidung, tersandar ke belakang", "Muka hijau, mata pejam", "Dekat pelancong", "Zum mengejut + gegar", "Bingkai hentakan", "record scratch"),
    ("SH03", "Bayangkan…", "B1 · Uii Ketiaq", "b", AP, W(3) - 0.2, "Berjalan di batas bendang, ambil gambar", "Berjalan, pelancong angkat kamera", "Teruja", "Lebar", "Pan kanan", "Paralaks, denyar kamera", "shutter kamera"),
    ("SH04", "Satu pun tak faham", "B1 · Uii Ketiaq", "b", A_, W(4) - 0.2, "Tanda soal besar atas kepala", "Garu kepala", "Terkejut, berpeluh", "Dekat pelancong", "Statik", "Tanda soal melantun", "boing"),
    ("SH05", "Kami orang perlih", "B1 · Uii Ketiaq", "b", P_, W(5) - 0.2, "Orang Perlis bangga", "Ibu jari ke dada, kemudian goyang jari 'bukan'", "Separuh mata, senyum sinis", "Dekat Perlis", "Tolak masuk perlahan", "Kad kamus", "pop"),
    ("SH06", "P bendang", "B1 · Uii Ketiaq", "b", P_, W(6) - 0.17, "Tunjuk bendang luas hingga kaki langit", "Menunjuk dengan yakin", "Gembira", "Sedang → lebar", "Tarik keluar + pan", "Paralaks", "boing"),
    ("SH07", "PETAK?!", "B1 · Uii Ketiaq", "b", A_, W(6, 8) - 0.1, "Muka pelancong terpinga-pinga", "Kaku", "Terkejut, peluh", "Sangat dekat", "Zum mengejut", "Bingkai hentakan", "record scratch"),
    ("SH08", "Weh! Lama tak jumpa!", "B2 · Lama Tak Kelih", "k", AP, W(7) - 0.24, "Jalan kampung, rumah kayu bertiang", "Pelancong berlari sambil melambai", "Teruja", "Lebar", "Statik", "Kitaran jalan", "whoosh"),
    ("SH09", "Lama tak nampok", "B2 · Lama Tak Kelih", "k", AP, W(8) - 0.21, "Orang Perlis membetulkan", "Goyang jari", "Sinis", "Sedang Perlis", "Pan perlahan", "Kad kamus", "pop"),
    ("SH10", "Lama tak KELIH", "B2 · Lama Tak Kelih", "k", AP, W(9) - 0.11, "Tunjuk mata → muka pelancong", "Tunjuk ke mata", "Terpinga-pinga", "Dekat → sangat dekat", "Zum mengejut pada 'kelih'", "Bingkai hentakan", "record scratch"),
    ("SH11", "Kelih apa?", "B2 · Lama Tak Kelih", "k", A_, W(10) - 0.13, "Tanda soal besar", "Garu kepala", "Keliru", "Dekat pelancong", "Hentakan pada 'Hah' & 'Kelih'", "Tanda soal", "boing"),
    ("SH12", "Jom pi nat", "B3 · Jom Pi Nat", "n", AP, W(11) - 0.14, "Nat meriah: gerai berkanopi, longgok sayur", "Perlis tarik tangan pelancong", "Ceria / terkejut", "Lebar", "Ikut gerakan", "Kitaran jalan", "langkah"),
    ("SH13", "Beli sayuq", "B3 · Jom Pi Nat", "n", P_, W(12) - 0.14, "Gerai sayur, mak cik penjual", "Ambil kobis", "Gembira", "Sedang", "Statik", "Percikan", "pop"),
    ("SH14", "Nat dalam game?", "B3 · Jom Pi Nat", "n", A_, W(13) - 0.14, "Gelembung fikiran alat kawalan permainan", "Terfikir", "Keliru → faham salah", "Dekat pelancong", "Statik", "Gelembung fikiran", "boing"),
    ("SH15", "Makan puluit", "B3 · Jom Pi Nat", "n", P_, W(14) - 0.15, "Sisipan dekat pulut + mangga", "Suap ke mulut", "Gembira", "Dekat → sisipan", "Potong", "Sisipan", "ting"),
    ("SH16", "Sakit lutuit", "B3 · Jom Pi Nat", "n", P_, W(15) - 0.14, "Pakai kasut sebelah kaki", "Angkat kaki, pegang lutut", "Sakit, air mata", "Sedang", "Hentakan pada 'sakit'", "Percikan sakit", "hit"),
    ("SH17", "Sakit pergi mana?", "B4 · Bahasa Lain", "g", AP, W(16) - 0.15, "Depan gedung (hospital)", "Pelancong tunjuk bangunan", "Keliru", "Lebar", "Statik", "-", "whoosh"),
    ("SH18", "Gedung la!", "B4 · Bahasa Lain", "g", P_, W(17) - 0.14, "Jawapan selamba", "Ibu jari ke belakang", "Separuh mata", "Dekat Perlis", "Statik", "-", "pop"),
    ("SH19", "Gedung apa?!", "B4 · Bahasa Lain", "g", A_, W(18) - 0.12, "Tanda soal", "Kaku", "Terkejut", "Dekat pelancong", "Zum mengejut", "Bingkai hentakan", "record scratch"),
    ("SH20", "Hospital la!", "B4 · Bahasa Lain", "g", P_, W(19) - 0.15, "Angkat bahu", "Dua tangan terbuka", "Selamba", "Dekat Perlis", "Statik", "Kad kamus", "pop"),
    ("SH21", "Kalau menjerit?", "B4 · Bahasa Lain", "g", A_, W(20) - 0.19, "Bertanya", "Tangan ke mulut", "Ingin tahu", "Sedang", "Statik", "-", "-"),
    ("SH22", "Jerkoh la!", "B4 · Bahasa Lain", "g", AP, W(21) - 0.14, "Kepala menjerit di tingkap gedung", "-", "Terkejut", "Sedang → tingkap", "Zum ke bangunan", "Gegar", "jeritan"),
    ("SH23", "Nak kelam doh ni", "B5 · Kelam Dah", "b", P_, r(SUB[21]["tamat"] + 0.54), "Bendang senja jingga, gelembung kata (baris tiada dalam rakaman)", "Tunjuk matahari", "Tenang", "Lebar", "Statik", "Gelembung kata", "angin"),
    ("SH24", "Kelam? Gelap ke?!", "B5 · Kelam Dah", "b", A_, W(22) - 0.07, "Cahaya senja", "Kaku", "Keliru", "Dekat pelancong", "Statik", "Tanda soal", "boing"),
    ("SH25", "Kelam tu gelap", "B5 · Kelam Dah", "b", P_, W(23) - 0.13, "Pada 'gelap' skrin menjadi gelap seketika", "Angguk", "Gembira", "Dekat Perlis", "Statik", "Lampu padam", "whoosh"),
    ("SH26", "Menyatuh", "B5 · Kelam Dah", "b", AP, W(24) - 0.08, "Matahari terbenam ke kaki langit", "Tunjuk", "Kagum", "Lebar", "Statik", "Selang masa", "angin"),
    ("SH27", "Mentenaik", "B5 · Kelam Dah", "b", AP, W(25) - 0.08, "Langit malam → subuh → pagi, matahari naik", "Tunjuk ke atas", "Kagum", "Lebar", "Statik", "Selang masa", "glissando"),
    ("SH28", "Pergh!", "B5 · Kelam Dah", "b", A_, W(26) - 0.09, "Bintang berpusing atas kepala", "Pegang kepala dua tangan", "Mata berpusing", "Dekat pelancong", "Statik", "Pening", "boing"),
    ("SH29", "Satu Malaysia", "Penutup", "k", AP, W(27) - 0.21, "Penduduk kampung, gelembung perkataan Perlis timbul", "Bersorak", "Gembira / pening", "Lebar", "Tarik keluar", "Gelembung kata", "pop"),
    ("SH30", "Pening kepala", "Penutup", "b", AP, W(28) - 0.15, "AKU DAH TAK FAHAM!", "Pegang kepala", "Mata berpusing, air mata", "Sedang", "Tolak masuk", "Teks besar", "hit"),
    ("SH31", "Orang Perlih, betuih tak?!", "Penutup", "b", AP, W(29) - 0.1, "Konfeti, kad akhir", "Angkat tangan bersorak", "Gembira", "Sedang", "Tarik keluar", "Konfeti", "fanfare"),
]
scenes = []
for i, (sid, tajuk, babak, lok, watak, mula, vis, ger, eks, sud, gk, tek, sfx) in enumerate(SC):
    tamat = SC[i + 1][5] if i + 1 < len(SC) else AKHIR
    inn = [s for s in SUB if mula - 0.01 <= s["mula"] < tamat]
    scenes.append({"id": sid, "tajuk": tajuk, "mula": r(mula), "tamat": r(tamat), "babak": babak, "lokasi": L[lok], "watak": watak,
                   "visual": vis, "gerakan": ger, "ekspresi": eks,
                   "dialog": " / ".join(f"{s['watak']}: {s['teks']}" for s in inn) or "(tiada dialog)",
                   "sudut": sud, "gerak_kamera": gk, "teknik": f"2D flat, {tek}", "sfx": sfx,
                   "sari_kata": " ".join(s["teks"] for s in inn if not s.get("sembunyi")) or "—",
                   "cap_suara": f"{inn[0]['mula']:.2f}–{inn[-1]['tamat']:.2f} s" if inn else "—",
                   "nota_sunting": "", "mod": "komedi", "bercakap": any(s["watak"] != "N" for s in inn)})

KAMUS = [("KETIAQ", "ketiak 🤢", W(2, 1)), ("BENDANG", "sawah 🌾", W(6, 3)), ("PETAK", "sawah jugak?! 😵", W(6, 8)), ("KELIH", "nampak 👀", W(9, 4)),
         ("NAT", "pasar 🛒", W(12, 4)), ("SAYUQ", "sayur 🥬", W(12, 7)), ("PULUIT", "pulut 🍚", W(14, 5)), ("KASUIT", "kasut 👟", W(15, 3)),
         ("LUTUIT", "lutut 🦵", W(15, 6)), ("GEDUNG", "hospital 🏥", W(19)), ("JERKOH", "menjerit 😱", W(21)), ("KELAM", "gelap 🌑", W(23, 1)),
         ("MENYATUH", "sunset 🌇", W(24, 2)), ("MENTENAIK", "sunrise 🌅", W(25))]
ov = [{"jenis": "tajuk", "mula": 0.0, "tamat": r(W(2) - 0.15), "baris": ["POV:", "APA JADI KALAU", "SEMUA ORANG GUNA", "LOGHAT PERLIS? 😂"],
       "masa": [r(W(0) - 0.05), r(W(1) - 0.05), r(W(1, 3) - 0.05), r(W(1, 6) - 0.05)], "saiz": [104, 78, 78, 120], "warna": ["#FFFFFF", "#FFFFFF", "#FFFFFF", "#FFD23F"]}]
ATAS = {"BENDANG", "NAT", "SAYUQ", "PULUIT", "KASUIT", "LUTUIT", "MENYATUH", "MENTENAIK"}  # syot lebar/aksi di bawah → kad di atas
for i, (kata, maksud, t0) in enumerate(KAMUS):
    nxt = KAMUS[i + 1][2] - 0.05 if i + 1 < len(KAMUS) else 1e9
    habis = next(s[5] for s in SC[1:] + [(0, 0, 0, 0, 0, 1e9)] if s[5] > t0)  # tidak melepasi syot semasa
    if kata == "JERKOH": habis = W(21, 1) + 0.05  # kamera zum ke tingkap selepas itu
    ov.append({"jenis": "kamus", "kata": kata, "maksud": maksud, "mula": r(t0 - 0.03), "tamat": r(min(t0 + 1.7, nxt, habis - 0.02)),
               "y": 230 if kata in ATAS else 730, "rot": -3 if i % 2 else 3})
SH = {s["id"]: s for s in scenes}
for sid, teks, sub, y in [("SH08", "BABAK 2", "LAMA TAK KELIH! 👀", 330), ("SH12", "BABAK 3", "JOM PI NAT! 🥬", 330), ("SH17", "BABAK 4", "BAHASA PERLIS MEMANG LAIN! 🏥", 330), ("SH23", "BABAK 5", "KELAM DAH! 🌇", 1150)]:
    ov.append({"jenis": "babak", "teks": teks, "sub": sub, "mula": SH[sid]["mula"], "tamat": r(SH[sid]["mula"] + 1.45), "y": y})
ov.append({"jenis": "besar", "mula": r(SH["SH30"]["mula"] + 0.15), "tamat": SH["SH30"]["tamat"], "baris": ["AKU DAH", "TAK FAHAM! 😵"]})
ov.append({"jenis": "besar", "mula": r(W(29) - 0.05), "tamat": r(SUB[-1]["tamat"] + 0.1), "baris": ["ORANG PERLIH,", "BETUIH TAK?! 😂"]})
ov.append({"jenis": "akhir", "mula": r(SUB[-1]["tamat"] + 0.1), "tamat": AKHIR, "baris": ["NEGERI NEXT?", "KOMEN KAT BAWAH 👇"],
           "nota": "Gurauan mesra. Tiada niat menghina mana-mana pihak.", "latar": True})

D["scene"], D["overlay"] = scenes, ov
D["kata_kunci"] = {"ketiaq": W(2), "petak": W(6, 8), "kelih": W(9, 4), "hah": W(10), "nat_game": W(13, 4), "sakit": W(15, 5), "hah2": W(18),
                   "jerkoh": W(21, 1), "gelap": W(23, 3), "kamera": W(3, 7)}
D["kamus_masa"] = [k[2] for k in KAMUS]
(HERE / "adegan.json").write_text(json.dumps(D, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print(f"OK: {len(scenes)} scene, {AKHIR:.1f} s, {len(ov)} tindanan")

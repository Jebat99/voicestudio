#!/usr/bin/env python3
"""EP014 — tulis scene, tindanan dan kata_kunci ke adegan.json, diikat kepada kata[].mula
(jalankan alat/selaras_kata.py dahulu). Guna: python3 janimation/03_episod/EP014_kawan-tikam-belakang-2/bina_adegan.py
"""
import json
import pathlib

HERE = pathlib.Path(__file__).resolve().parent
D = json.loads((HERE / "adegan.json").read_text(encoding="utf-8"))
D["episod"]["gaya"] = "anime"
SUB = D["sari_kata"]
W = lambda li, wi=0: SUB[li]["kata"][wi]["mula"]  # noqa: E731
r = lambda v: round(v, 3)  # noqa: E731
END_AUDIO = SUB[-1]["tamat"]
AKHIR = r(END_AUDIO + 0.4)  # kad FOLLOW pendek, seiring suara "Jangan lupa follow Janimation"
K = "LOK-KAFE-UNIVERSITI"
B1, B2, B3, B4 = "B1 · Bella Mula Bermain Kotor", "B2 · Fitnah Yang Dirancang", "B3 · Mira Dipersalahkan", "B4 · Topeng Bella Hampir Terbuka"
BH, BHM, B_, H_, M_, A_ = ["BELLA", "HAZIQ"], ["BELLA", "HAZIQ", "MIRA"], ["BELLA"], ["HAZIQ"], ["MIRA"], ["AMIR"]
SC = [
    ("SH01", "Senyum sinis", B1, B_, 0.0, "Extreme close-up Bella tersenyum sinis", "-", "Sinis", "Sangat dekat", "Tarik keluar perlahan"),
    ("SH02", "Gambar Haziq & Mira", B1, B_, W(1) - .15, "Telefon Bella: gambar Haziq & Mira bersama (Bella dalam hati)", "-", "-", "Sangat dekat telefon", "Telefon naik"),
    ("SH03", "Mira dari jauh", B1, ["BELLA", "MIRA"], W(2) - .15, "Bella melihat Mira berjalan menghampiri; senyum → kononnya risau", "-", "Sinis → risau palsu", "Sedang", "Pan"),
    ("SH04", "Bisikan (OTS)", B1, BH, W(3) - .13, "Over-the-shoulder Haziq: Bella condong berbisik", "Condong", "Risau palsu", "Atas bahu", "Tolak masuk"),
    ("SH05", "Apa dia?", B1, H_, W(4) - .13, "Haziq terkejut, mula curiga", "-", "Terkejut", "Dekat Haziq", "Tolak masuk"),
    ("SH06", "Tak sampai hati", B1, B_, W(5) - .12, "Bella tangan di dada, mata ke bawah", "Tangan di dada", "Sedih palsu", "Dekat", "Tolak masuk"),
    ("SH07", "Kau berhak tahu", B1, BH, W(6) - .1, "Bella sentuh lengan Haziq; Haziq curiga", "Sentuh lengan", "Pura-pura prihatin", "Dua orang", "Statik"),
    ("SH08", "Imbas kembali versi Bella", B2, ["MIRA", "RAKAN-KUMPULAN"], W(7) - .14, "Imbas kembali kabur & pudar: Mira berjalan ketawa bersama rakan sekumpulan", "Berjalan", "Gembira", "Sedang", "Ikut", ),
    ("SH09", "Tak nak masuk campur", B2, B_, W(8) - .12, "Bella bercakap perlahan", "-", "Prihatin palsu", "Dekat", "Tolak masuk"),
    ("SH10", "Haziq genggam telefon", B2, H_, W(8, 5) - .12, "Haziq genggam telefon, dahi berkerut", "Angkat telefon", "Curiga", "Dekat", "Tolak masuk"),
    ("SH11", "Seriuslah?", B2, H_, W(9) - .14, "Haziq ragu-ragu", "-", "Ragu", "Dekat", "Statik"),
    ("SH12", "Tak nak kau terluka", B2, B_, W(10) - .14, "Bella innocent berkilauan", "-", "Manis, innocent", "Dekat", "Tolak masuk"),
    ("SH13", "Sayang sebagai kawan", B2, BH, W(11) - .14, "Bella tunduk sedih; bila Haziq pandang telefon, dia senyum puas", "Tunduk", "Sedih → puas", "Dua orang", "Tolak masuk"),
    ("SH14", "Kenapa tak balas mesej?", B3, BHM, W(12) - .16, "Mira datang gembira → keliru melihat Haziq masam", "Berjalan", "Gembira → risau", "Sedang", "Pan"),
    ("SH15", "Kau ingat aku tak tahu?", B3, H_, W(13) - .16, "Haziq menuduh", "-", "Marah", "Dekat", "Tolak masuk"),
    ("SH16", "Apa?!", B3, M_, W(14) - .14, "Zoom pantas wajah Mira terkejut", "Tangan ke dada", "Terkejut → sedih", "Sangat dekat", "Zoom pantas"),
    ("SH17", "Tak payah menipu", B3, BHM, W(15) - .14, "Bella bangun, masuk di antara mereka", "Bangun, tangan menenangkan", "Pura-pura menenangkan", "Sedang", "Statik"),
    ("SH18", "Salahkan orang lain", B3, BHM, W(16) - .14, "Bella di antara Mira & Haziq; Mira menangis", "Gerak tangan", "Prihatin palsu", "Sedang", "Pan"),
    ("SH19", "Bella! Kenapa?!", B3, M_, W(17) - .14, "Mira menjerit, marah & menangis", "Genggam tangan", "Marah, air mata", "Dekat", "Gegar"),
    ("SH20", "Senyum sinis seketika", B3, B_, W(17, 4) - .12, "Close-up Bella: sedih → senyum sinis seketika → sedih", "-", "Sedih ↔ sinis", "Sangat dekat", "Zoom"),
    ("SH21", "Sudahlah Haziq", B4, BH, W(18) - .18, "Bella memujuk Haziq", "Condong", "Manis", "Dua orang", "Tolak masuk"),
    ("SH22", "Pegang tangan", B4, BH, W(19) - .14, "Bella perlahan memegang tangan Haziq", "Pegang tangan", "Manis", "Dekat tangan → dua orang", "Tarik keluar"),
    ("SH23", "Terima kasih Bella", B4, H_, W(20) - .12, "Haziq senyum lemah, masih ragu", "-", "Lega tapi ragu", "Dekat", "Statik"),
    ("SH24", "Amir dari jauh", B4, ["AMIR", "BELLA", "HAZIQ"], W(21) - .14, "Kamera tarik ke belakang: Amir memerhati sambil pegang telefon", "Pegang telefon", "Curiga", "Lebar", "Tarik keluar"),
    ("SH25", "Aku tahu apa Bella buat", B4, A_, W(22) - .14, "Amir sedar sesuatu (dalam hati)", "-", "Curiga → tersedar", "Dekat Amir", "Tolak masuk"),
    ("SH26", "Rakaman di telefon Amir", B4, A_, W(23) - .14, "Extreme close-up rakaman separa kabur (rahsia tidak didedahkan)", "-", "-", "Sangat dekat telefon", "Telefon naik"),
    ("SH27", "Habislah kau Bella", B4, A_, W(24) - .11, "Amir angkat muka, serius", "Angkat muka", "Serius", "Dekat", "Tolak masuk"),
    ("SH28", "Freeze frame Bella", B4, B_, W(25) - .21, "Freeze frame wajah Bella → skrin hitam", "-", "-", "Sangat dekat", "Freeze"),
    ("SH29", "Follow Janimation", B4, B_, W(26) - .14, "Kad FOLLOW berlogo (pendek)", "-", "-", "-", "-"),
]
scenes = []
for i, row in enumerate(SC):
    sid, tajuk, babak, watak, mula, vis, ger, eks, sud, gk = row[:10]
    tamat = SC[i + 1][4] if i + 1 < len(SC) else AKHIR
    inn = [s for s in SUB if mula - 0.01 <= s["mula"] < tamat]
    scenes.append({"id": sid, "tajuk": tajuk, "mula": r(mula), "tamat": r(tamat), "babak": babak, "lokasi": "LOK-LALUAN-KAMPUS" if sid == "SH08" else K, "watak": watak, "visual": vis,
                   "gerakan": ger, "ekspresi": eks, "dialog": " / ".join(f"{s['watak']}: {s['teks']}" for s in inn) or "(tiada dialog)", "sudut": sud, "gerak_kamera": gk,
                   "teknik": "2D anime cel-shade, peralihan pose licin", "sfx": "", "sari_kata": " ".join(s["teks"] for s in inn if not s.get("sembunyi")) or "—",
                   "cap_suara": f"{inn[0]['mula']:.2f}–{inn[-1]['tamat']:.2f} s" if inn else "—", "nota_sunting": "",
                   "mod": "misteri" if babak in (B1, B4) else "komedi", "bercakap": any(s["watak"] in ("B", "H", "M", "A") for s in inn)})
SH = {s["id"]: s for s in scenes}
ov = [{"jenis": "tajuk", "mula": 0.0, "tamat": SH["SH02"]["mula"], "baris": ["EPISOD 2", "JANGAN PERCAYA", "DIA! 🐍"], "masa": [0.0, 0.35, 0.7], "saiz": [80, 108, 132], "warna": ["#FFD23F", "#FFFFFF", "#FF4D6D"]},
      {"jenis": "nota", "teks": "🎬 DIA BUKAN MACAM PEREMPUAN LAIN · EP 2/4", "mula": SH["SH02"]["mula"], "tamat": SH["SH28"]["mula"]}]
for sid, teks, sub, t0, y in [("SH01", "BABAK 1", "BELLA MULA BERMAIN KOTOR", W(0) - .05, 1180), ("SH08", "BABAK 2", "FITNAH YANG DIRANCANG", SH["SH08"]["mula"], 1500),
                              ("SH14", "BABAK 3", "MIRA DIPERSALAHKAN", SH["SH14"]["mula"], 330), ("SH21", "BABAK 4", "TOPENG BELLA HAMPIR TERBUKA", SH["SH21"]["mula"], 330)]:
    ov.append({"jenis": "babak", "teks": teks, "sub": sub, "mula": r(t0), "tamat": r(min(t0 + 1.6, SH[sid]["tamat"])), "y": y})
ov.append({"jenis": "pop", "mula": r(W(14, 0) - .05), "tamat": r(W(14, 0) + 0.9), "teks": "APA?! 😱", "x": 540, "y": 380, "warna": "#FF80AB", "rot": -6})
ov.append({"jenis": "teks-hitam", "mula": r(W(25, 3) - .1), "tamat": SH["SH29"]["mula"], "baris": [
    {"teks": "ADAKAH BELLA", "masa": r(W(25, 3) - .05), "saiz": 100}, {"teks": "AKAN TERBONGKAR?", "masa": r(W(25, 4) - .05), "saiz": 88, "warna": "#FF1744"},
    {"teks": "EPISOD 3: TOPENG DIA DAH TERBUKA", "masa": r(W(25, 4) + .35), "saiz": 50, "warna": "#FFD23F"}]})
ov.append({"jenis": "logo-follow", "mula": SH["SH29"]["mula"], "tamat": AKHIR, "teks": "EPISOD 3 AKAN DATANG 🔥"})
SUB[-1]["sembunyi"] = True  # kad FOLLOW sendiri memaparkan ajakan yang disebut
D["scene"], D["overlay"] = scenes, ov
D["kata_kunci"] = {"apa": W(14, 0), "smirk": SH["SH20"]["mula"] + .55, "b2": SH["SH08"]["mula"], "b3": SH["SH14"]["mula"], "b4": SH["SH21"]["mula"], "amir": SH["SH24"]["mula"],
                   "video": SH["SH26"]["mula"], "habis": W(24, 5), "freeze": W(25, 1), "hitam": r(W(25, 3) - .1), "logo": SH["SH29"]["mula"], "fb": SH["SH08"]["mula"], "fb_tamat": SH["SH09"]["mula"]}
(HERE / "adegan.json").write_text(json.dumps(D, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print(f"OK: {len(scenes)} scene, {AKHIR:.1f} s, {len(ov)} tindanan")

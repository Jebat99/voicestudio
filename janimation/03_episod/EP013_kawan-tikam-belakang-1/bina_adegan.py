#!/usr/bin/env python3
"""EP013 — tulis scene, tindanan dan kata_kunci ke adegan.json, diikat kepada kata[].mula
(jalankan alat/selaras_kata.py dahulu). Guna: python3 janimation/03_episod/EP013_kawan-tikam-belakang-1/bina_adegan.py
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
AKHIR = r(END_AUDIO + 2.3)  # kad FOLLOW berlogo (permintaan pengguna)
K = "LOK-KAFE-UNIVERSITI"
BHK, BMH, BH, BM, B_, H_, M_ = ["BELLA", "HAZIQ"], ["BELLA", "MIRA", "HAZIQ"], ["BELLA", "HAZIQ"], ["BELLA", "MIRA"], ["BELLA"], ["HAZIQ"], ["MIRA"]
B1, B2, B3, B4 = "B1 · Aku Bukan Macam Perempuan Lain", "B2 · Mula Menunjuk Perangai", "B3 · Kau Insecure Sangat!", "B4 · Rahsia Di Sebalik Senyuman"
# (id, tajuk, babak, watak, mula, visual, gerakan, ekspresi, sudut, gerak_kamera, teknik)
SC = [
    ("SH01", "Hook: Bella ketawa", B1, BHK, 0.0, "Extreme close-up Bella ketawa manja bersama kawan lelaki di kafe universiti", "Ketawa, tangan ke mulut", "Ketawa manja", "Sangat dekat", "Tarik keluar perlahan", "Sinar cahaya"),
    ("SH02", "Tak suka kawan perempuan", B1, B_, W(2) - .3, "Bella bermain rambut", "Main rambut", "Sinis, separuh mata", "Dekat", "Zum perlahan ke muka", "Cel-shade"),
    ("SH03", "Selesa dengan lelaki", B1, BHK, W(3) - .2, "Bella di tengah tiga lelaki; dekatkan kerusi ke Haziq", "Anjak kerusi", "Ketawa manja", "Lebar", "Tolak masuk", "-"),
    ("SH04", "Kenapa pula?", B1, H_, W(5) - .18, "Haziq bertanya", "-", "Ingin tahu", "Dekat Haziq", "Statik", "-"),
    ("SH05", "Lelaki ni simple", B1, BH, W(6) - .2, "Bella menjeling perempuan di meja sebelah", "Gerak tangan, jeling", "Senyum → sinis", "Dekat → pan ke meja sebelah", "Pan", "-"),
    ("SH06", "Mira datang", B2, BM, W(7) - .13, "Mira berjalan ke meja (dari belakang) lalu senyum", "Berjalan", "Senyum", "Dari belakang → dekat Mira", "Ikut", "Pandangan belakang"),
    ("SH07", "Alaaa…", B2, BM, W(8) - .14, "Bella pandang Mira atas ke bawah", "Sandar", "Acuh tak acuh", "Dekat Bella", "Statik", "-"),
    ("SH08", "Tak biasa kawan perempuan", B2, BM, W(9) - .14, "Gerak tangan 'biasalah'", "Lambai tangan malas", "Sinis", "Dua orang", "Statik", "-"),
    ("SH09", "Oh, okey…", B2, M_, W(10) - .16, "Mira tunduk, tarik tangan", "Tunduk", "Kecewa", "Dekat Mira", "Statik", "-"),
    ("SH10", "Haziq, kau ni baiklah", B2, BH, W(11) - .17, "Bella berpaling ke Haziq, manis; hati terapung", "Condong ke Haziq", "Manis, blush", "Dua orang", "Statik", "Hati"),
    ("SH11", "Lelaki yang faham", B2, BH, W(12) - .16, "Bella main rambut depan Haziq", "Main rambut", "Manja", "Dua orang", "Tolak masuk", "-"),
    ("SH12", "Mira kecewa", B2, M_, r(SUB[12]["tamat"] - 0.85), "Close-up Mira kecewa", "-", "Kecewa, air mata", "Dekat Mira", "Statik", "Ton biru"),
    ("SH13", "Haziq tu boyfriend aku", B3, BM, W(13) - .15, "Over-the-shoulder: belakang Bella, Mira serius", "Berdiri tegak", "Serius", "Atas bahu", "Tolak masuk", "Pandangan belakang"),
    ("SH14", "Eh, relaxlah!", B3, B_, W(15) - .14, "Bella sandar, silang tangan", "Silang tangan", "Senyum sinis", "Dekat Bella", "Statik", "-"),
    ("SH15", "Insecure!", B3, B_, W(16) - .14, "Zoom dramatik pada 'insecure', garis laju ungu-merah jambu", "Silang tangan", "Sinis", "Sangat dekat", "Zoom dramatik", "Garis laju"),
    ("SH16", "Sudahlah korang", B3, BMH, W(17) - .14, "Haziq bangun angkat dua tangan meleraikan", "Bangun, angkat tangan", "Serba salah", "Lebar", "Statik", "-"),
    ("SH17", "Nampak tak?", B3, B_, W(18) - .14, "Bella berlakon mangsa", "Tangan di dada", "Sedih palsu", "Dekat Bella", "Statik", "Kilauan"),
    ("SH18", "Fikir negatif", B3, M_, W(18, 10) - .2, "Mira pandang Haziq, kecewa", "-", "Kecewa", "Dekat Mira", "Statik", "Ton biru"),
    ("SH19", "Bella berlalu", B4, B_, W(19) - .14, "Tracking dari belakang: Bella keluar kafe bawa beg tangan", "Berjalan", "-", "Dari belakang", "Ikut", "Pandangan belakang"),
    ("SH20", "Bisikan Bella", B4, B_, W(20) - .12, "Close-up Bella berbisik", "-", "Licik", "Dekat", "Tolak masuk", "Vinyet"),
    ("SH21", "TING! Mesej Haziq", B4, B_, W(21) - .2, "Extreme close-up telefon: mesej Haziq boleh dibaca", "-", "-", "Sangat dekat telefon", "Telefon naik", "Notifikasi"),
    ("SH22", "Senyum sinis", B4, B_, W(22) - .14, "Senyuman biasa berubah sinis", "Pegang telefon", "Biasa → sinis", "Dekat", "Tolak masuk perlahan", "-"),
    ("SH23", "Pandai simpan rahsia", B4, B_, W(23) - .14, "Bella pegang telefon", "-", "Sinis", "Dekat", "Statik", "-"),
    ("SH24", "Mira memerhati", B4, M_, W(24) - .12, "Mira jauh di belakang memandang curiga", "Berdiri", "Curiga", "Jauh → sedang", "Tolak masuk", "Vinyet gelap"),
    ("SH25", "Apa yang berlaku malam tadi?!", B4, B_, W(24, 2) - .2, "Skrin hitam, teks besar bergegar", "-", "-", "-", "-", "Teks glitch"),
    ("SH26", "Follow Janimation", B4, B_, r(END_AUDIO + .08), "Kad FOLLOW dengan logo Janimation bercahaya merah", "-", "-", "-", "-", "Logo"),
]
scenes = []
for i, (sid, tajuk, babak, watak, mula, vis, ger, eks, sud, gk, tek) in enumerate(SC):
    tamat = SC[i + 1][4] if i + 1 < len(SC) else AKHIR
    inn = [s for s in SUB if mula - 0.01 <= s["mula"] < tamat]
    scenes.append({"id": sid, "tajuk": tajuk, "mula": r(mula), "tamat": r(tamat), "babak": babak, "lokasi": K, "watak": watak, "visual": vis, "gerakan": ger, "ekspresi": eks,
                   "dialog": " / ".join(f"{s['watak']}: {s['teks']}" for s in inn) or "(tiada dialog)", "sudut": sud, "gerak_kamera": gk, "teknik": f"2D anime cel-shade, {tek}",
                   "sfx": "", "sari_kata": " ".join(s["teks"] for s in inn if not s.get("sembunyi")) or "—", "cap_suara": f"{inn[0]['mula']:.2f}–{inn[-1]['tamat']:.2f} s" if inn else "—",
                   "nota_sunting": "", "mod": "romantik" if sid in ("SH10", "SH11") else "misteri" if babak == B4 else "komedi", "bercakap": any(s["watak"] in ("B", "H", "M") for s in inn)})
SH = {s["id"]: s for s in scenes}
ov = [{"jenis": "tajuk", "mula": 0.0, "tamat": r(W(2) - .2), "baris": ["POV:", "KAWAN TIKAM", "BELAKANG 🔪"], "masa": [r(W(0) - .05), r(W(1) - .05), r(W(1, 2) - .05)],
       "saiz": [92, 112, 128], "warna": ["#FFFFFF", "#FFFFFF", "#FF4D6D"]},
      {"jenis": "babak", "teks": "EPISOD 1/4", "sub": "AKU BUKAN MACAM PEREMPUAN LAIN", "mula": r(W(2) - .2), "tamat": r(W(2) + 1.9), "y": 300},
      {"jenis": "nota", "teks": "🎬 DIA BUKAN MACAM PEREMPUAN LAIN · EP 1/4", "mula": r(W(2) + 1.9), "tamat": SH["SH25"]["mula"]},
      {"jenis": "teks-hitam", "mula": SH["SH25"]["mula"], "tamat": SH["SH26"]["mula"], "baris": [
          {"teks": "APA YANG BERLAKU", "masa": r(W(24, 4) - .05), "saiz": 118},
          {"teks": "MALAM TADI?!", "masa": r(W(24, 9) - .05), "saiz": 150, "warna": "#FF1744"},
          {"teks": "BERSAMBUNG KE EPISOD 2…", "masa": r(W(25) - .05), "saiz": 64, "warna": "#FFD23F"}]},
      {"jenis": "logo-follow", "mula": SH["SH26"]["mula"], "tamat": AKHIR, "teks": "EPISOD 2 AKAN DATANG 🔥"}]
for li, wi, teks, warna in [(16, 2, "INSECURE?! 🙄", "#FF80AB"), (21, 0, "TING! 📱", "#FFFFFF")]:
    ov.append({"jenis": "pop", "mula": r(W(li, wi) - (.05 if li == 16 else .3)), "tamat": r(W(li, wi) + 1.0), "teks": teks, "x": 540, "y": 420 if li == 16 else 300, "warna": warna, "rot": -5})
D["scene"], D["overlay"] = scenes, ov
D["kata_kunci"] = {"insecure": W(16, 2), "ting": SH["SH21"]["mula"] + .05, "malam": W(24, 9), "bersambung": W(25), "tapi": W(24), "hitam": SH["SH25"]["mula"], "logo": SH["SH26"]["mula"],
                   "b3": SH["SH13"]["mula"], "b4": SH["SH19"]["mula"], "senyum": SH["SH22"]["mula"]}
(HERE / "adegan.json").write_text(json.dumps(D, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print(f"OK: {len(scenes)} scene, {AKHIR:.1f} s, {len(ov)} tindanan")

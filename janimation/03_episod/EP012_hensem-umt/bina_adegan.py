#!/usr/bin/env python3
"""EP012 — tulis scene, tindanan (tajuk, kad ranking nama, cop HENSEM) dan kata_kunci ke adegan.json,
diikat kepada kata[].mula (jalankan alat/selaras_kata.py dahulu). Guna: python3 janimation/03_episod/EP012_hensem-umt/bina_adegan.py
"""
import json
import pathlib

HERE = pathlib.Path(__file__).resolve().parent
D = json.loads((HERE / "adegan.json").read_text(encoding="utf-8"))
SUB = D["sari_kata"]
W = lambda li, wi=0: SUB[li]["kata"][wi]["mula"]  # noqa: E731
r = lambda v: round(v, 3)  # noqa: E731
AKHIR = r(SUB[-1]["tamat"] + 1.0)
L, A = "LOK-PANTAI-UMT", ["ABANG-UMT"]
NAMA = [("Whymi", "🥇", "#F9A825", "YANG PERTAMA"), ("Hakimi", "🥈", "#78909C", "YANG KEDUA"), ("Wan", "🥉", "#A1673A", "YANG KETIGA"),
        ("Ahmad", "🏅", "#7E57C2", "YANG KEEMPAT"), ("Syazwan", "🏆", "#E53935", "YANG TERAKHIR")]
SC = [("SH01", "Hook: membelakangkan kamera", "Hook", 0.0, "Pantai kampus, ombak, pulau di kaki langit; abang berdiri membelakangkan kamera", "Berdiri menghadap laut", "-", "Lebar dari belakang", "Tolak masuk perlahan", "Tajuk ikut perkataan"),
      ("SH02", "Maaaat Minaaah!", "Pengumuman", W(1) - .25, "Berpusing menghadap kamera; Mat & Minah muncul di belakang", "Pusing (picit-regang), lambai dua tangan", "Teruja", "Sedang", "Zum masuk", "Pusingan picit-regang"),
      ("SH03", "Aku nak share", "Pengumuman", W(2) - .15, "Duduk bersahaja di kerusi pantai bawah payung", "Duduk, sandar, tunjuk 5 jari pada 'lime'", "Bersahaja, sinis", "Sedang", "Tolak masuk perlahan", "-")]
for i, (nm, md, wn, atas) in enumerate(NAMA):
    a, s = 3 + 2 * i, 4 + 2 * i
    SC.append((f"SH{4 + 2 * i:02d}", f"#{i + 1} {nm}", "Pengumuman", W(a) - .14, f"Kad ranking #{i + 1} {nm.upper()} {md} meluncur masuk" + ("; lampu malap + sorotan, konfeti" if i == 4 else "") + ("; cermin mata hitam jatuh ke muka" if i == 3 else ""),
               "Tunjuk ke atas lalu tangan terbuka", "Terkejut → mata bintang", "Dekat", "Zum hentakan pada nama", "Kad nama + kilauan"))
    SC.append((f"SH{5 + 2 * i:02d}", f"Siapa bernama {nm}", "Pengumuman", W(s) - .15, "Tunjuk ke kamera; cop HENSEM pada perkataan 'hensem'" + ("; 2 jari pada 'nombor dua'" if i == 1 else ""),
               "Tunjuk ke penonton", "Yakin, senyum", "Sedang", "Statik", "Cop + kilauan"))
SC += [("SH14", "Tahniah!", "Penutup", W(13) - .15, "Bangun dari kerusi, tepuk tangan; konfeti pada 'tahniah'", "Bangun, tepuk tangan", "Gembira", "Sedang", "Statik", "Konfeti"),
       ("SH15", "Paling hensem di UMT", "Penutup", W(14) - .15, "Ibu jari ke kamera, kilauan senyum; kad akhir TAMAT", "Ibu jari", "Bangga", "Dekat", "Tolak masuk", "Kad akhir")]
scenes = []
for i, (sid, tajuk, babak, mula, vis, ger, eks, sud, gk, tek) in enumerate(SC):
    tamat = SC[i + 1][3] if i + 1 < len(SC) else AKHIR
    inn = [s for s in SUB if mula - 0.01 <= s["mula"] < tamat]
    scenes.append({"id": sid, "tajuk": tajuk, "mula": r(mula), "tamat": r(tamat), "babak": babak, "lokasi": L, "watak": A, "visual": vis, "gerakan": ger, "ekspresi": eks,
                   "dialog": " / ".join(f"A: {s['teks']}" for s in inn) or "(tiada dialog)", "sudut": sud, "gerak_kamera": gk, "teknik": f"2D flat, {tek}",
                   "sfx": "", "sari_kata": " ".join(s["teks"] for s in inn if not s.get("sembunyi")) or "—",
                   "cap_suara": f"{inn[0]['mula']:.2f}–{inn[-1]['tamat']:.2f} s" if inn else "—", "nota_sunting": "", "mod": "komedi", "bercakap": bool(inn) and sid != "SH01"})
SH = {s["id"]: s for s in scenes}
ov = [{"jenis": "tajuk", "mula": 0.0, "tamat": SH["SH02"]["mula"], "baris": ["5 NAMA LELAKI", "TERHENSEM 🔥", "UNIVERSITI MALAYSIA", "TERENGGANU! 😂"],
       "masa": [r(W(0) - .05), r(W(0, 3) - .05), r(W(0, 4) - .05), r(W(0, 6) - .05)], "saiz": [96, 132, 76, 96], "warna": ["#FFFFFF", "#FFD23F", "#FFFFFF", "#FF7043"]},
      {"jenis": "pop", "mula": r(W(2, 5) - .05), "tamat": r(W(2, 5) + 1.1), "teks": "5 NAMA! 🖐️", "x": 540, "y": 360, "warna": "#FFD23F", "rot": -5}]
for i, (nm, md, wn, atas) in enumerate(NAMA):
    a, s = 3 + 2 * i, 4 + 2 * i
    tn = W(a, 2 if i == 0 else 4 if i == 4 else 3)
    ov.append({"jenis": "kad-nama", "no": i + 1, "nama": nm.upper(), "medal": md, "warna": wn, "atas": atas, "mula": r(tn - .06), "tamat": SH[f"SH{5 + 2 * i:02d}"]["tamat"], "y": 230, "rot": -3 if i % 2 else 3})
    hens = next(j for j, w in enumerate(SUB[s]["kata"]) if w["w"].lower().startswith("hensem"))
    cop = ["HENSEM ✅", "HENSEM NO.2 😅", "HENSEM DI UMT 🏝️", "HENSEM 😎", "PALING HENSEM 👑"][i]
    ov.append({"jenis": "cop", "teks": cop, "mula": r(W(s, hens) - .02), "tamat": SH[f"SH{5 + 2 * i:02d}"]["tamat"], "y": 470, "rot": -10 if i % 2 else -6, "warna": "#E53935" if i != 1 else "#FB8C00"})
ov.append({"jenis": "pop", "mula": r(W(13, 8) - .05), "tamat": SH["SH14"]["tamat"], "teks": "TAHNIAH! 🎉", "x": 540, "y": 330, "warna": "#FFD23F", "rot": -4})
ov.append({"jenis": "akhir", "mula": r(SUB[-1]["tamat"] + .05), "tamat": AKHIR, "baris": ["TAMAT 😂", "NAMA KAU ADA? KOMEN! 👇"], "nota": "Gurauan mesra. Semua nama untuk lawak semata-mata.", "latar": True})
D["scene"], D["overlay"] = scenes, ov
D["kata_kunci"] = {"mat": W(1, 0), "minah": W(1, 1), "lime": W(2, 5), "dua": W(6, 9), "tahniah": W(13, 8), "ahmad_kacamata": W(9, 3),
                   "nama": [W(3 + 2 * i, 2 if i == 0 else 4 if i == 4 else 3) for i in range(5)], "hensem": [W(4 + 2 * i, next(j for j, w in enumerate(SUB[4 + 2 * i]["kata"]) if w["w"].lower().startswith("hensem"))) for i in range(5)]}
(HERE / "adegan.json").write_text(json.dumps(D, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print(f"OK: {len(scenes)} scene, {AKHIR:.1f} s, {len(ov)} tindanan")

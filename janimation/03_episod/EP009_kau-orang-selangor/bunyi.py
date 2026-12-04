#!/usr/bin/env python3
"""EP009 — muzik & SFX (masa ikut suara/narasi.wav yang dirapatkan)."""
import json, pathlib, sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / "alat"))
import bunyi as B  # noqa: E402

D = json.loads((HERE / "adegan.json").read_text(encoding="utf-8"))
PANJANG = D["scene"][-1]["tamat"]; KK = D["kata_kunci"]; SH = {s["id"]: s for s in D["scene"]}
C, Am, F, G, Dm, E7 = (60, 64, 67), (57, 60, 64), (53, 57, 60), (55, 59, 62), (62, 65, 69), (56, 59, 64)
NAKAL = [72, 76, 79, 76, 74, 77, 81, 77, 72, 76, 79, 84, 83, 79, 74, 71]
HERO = [69, 72, 76, 74, 72, 69, 67, 69, 72, 76, 79, 77, 76, 74, 72, 74]
SEDIH = [69, 67, 65, 64, 65, 64, 62, 60]

mz, fx = B.Trek(PANJANG), B.Trek(PANJANG)
fx.add(.02, B.whoosh(.4, .25)); fx.add(.35, B.hit(.35))
mz.add(0, B.dram(SH["SH09"]["mula"], 100, .16)); mz.lagu(.5, SH["SH09"]["mula"] - .1, NAKAL, .3, [C, F, G, C], voice="pluck", amp=.1, pad_amp=.03)
fx.add(KK["takde"], B.guruh(.45)); fx.add(KK["takde"], B.hit(.35))
fx.add(KK["busuk"], B.slide_down(.6, .14)); fx.add(KK["busuk"] + .1, B.pop(.3))
s6, s7 = SH["SH06"]["mula"], SH["SH07"]["mula"]  # salam petik: hulur, goncang, petik (B berbunyi, A gagal)
fx.add(s6, B.whoosh(.25, .14))
for t in (s6 + .4, s6 + .62, s6 + .84): fx.add(t, B.pop(.16))
fx.add(s7 + .12, B.pop(.3)); fx.add(s7 + .3, B.slide_down(.35, .1))
fx.add(KK["klik"], B.wah_wah(.18))
mz.lagu(SH["SH09"]["mula"], SH["SH10"]["mula"] - .05, SEDIH, .45, [Am, Dm], amp=.09, pad_amp=.06, bass=False)
fx.add(SH["SH10"]["mula"], B.braam(.5)); mz.add(SH["SH10"]["mula"], B.dram(SH["SH15"]["mula"] - SH["SH10"]["mula"], 140, .24))
mz.lagu(SH["SH10"]["mula"], SH["SH15"]["mula"] - .05, HERO, .21, [Am, F, Dm, E7], voice="pluck", amp=.11, pad_amp=.04)
for t in D["do_times"]: fx.add(t, B.hit(.25))
w0 = SH["SH10"]["mula"] + 3.4
for i in range(8): fx.add(w0 + i * .2, B.tup(.25))
fx.add(KK["mazlan"], B.fanfare(.24))
fx.add(SH["SH12"]["mula"], B.braam(.45)); fx.add(SH["SH12"]["mula"] + .15, B.hit(.3))
fx.add(SH["SH13"]["mula"], B.whoosh(.6, .2)); fx.add(SH["SH14"]["mula"], B.whoosh(.6, .2)); mz.add(SH["SH13"]["mula"], B.angin(4.0, .07))
mz.lagu(SH["SH15"]["mula"], PANJANG - .1, NAKAL, .26, [C, Am, F, G], voice="pluck", amp=.11, pad_amp=.05)
fx.add(SH["SH15"]["tamat"] - 1.1, B.ting(.24)); fx.add(SH["SH16"]["mula"], B.fanfare(.26)); fx.add(SH["SH17"]["mula"], B.hit(.3))

B.campur(str(HERE / "suara/narasi.wav"), mz.y, fx.y, str(HERE / "suara/campuran.wav"), PANJANG)
print("OK: suara/campuran.wav")

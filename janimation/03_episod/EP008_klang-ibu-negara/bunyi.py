#!/usr/bin/env python3
"""EP008 — muzik trailer aksi + SFX berita/perang komedi (masa ikut suara/narasi_beep.wav)."""
import json, pathlib, sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / "alat"))
import bunyi as B  # noqa: E402

D = json.loads((HERE / "adegan.json").read_text(encoding="utf-8"))
PANJANG = D["scene"][-1]["tamat"]
def kata(w):  # masa mula perkataan pertama yang bermula dengan w
    for s in D["sari_kata"]:
        for k in s["kata"]:
            if k["w"].strip("“”!,.?").lower().startswith(w.lower()): return k["mula"]
    raise KeyError(w)
Am, F, C, G, Dm, E7 = (57, 60, 64), (53, 57, 60), (60, 64, 67), (55, 59, 62), (62, 65, 69), (56, 59, 64)
HERO = [69, 72, 76, 74, 72, 69, 67, 69, 72, 76, 79, 77, 76, 74, 72, 74]
NAKAL = [72, 76, 79, 76, 74, 77, 81, 77, 72, 76, 79, 84, 83, 79, 74, 71]
MENANG = [72, 76, 79, 84, 79, 84, 88, 84, 86, 84, 83, 79, 81, 79, 76, 79]

mz, fx = B.Trek(PANJANG), B.Trek(PANJANG)
fx.add(.05, B.braam(.55)); fx.add(.05, B.whoosh(.5, .2)); fx.add(1.0, B.hit(.4))
fx.add(3.0, B.stinger_berita(.4))
mz.add(6.8, B.dram(4.3, 128, .22)); mz.lagu(6.8, 11.1, HERO, .23, [Am, F, C, G], voice="pluck", amp=.11, pad_amp=.03)
for t in (7.6, 8.7, 9.8): fx.add(t, B.whoosh(.3, .22)); fx.add(t + .25, B.pop(.3))
fx.add(11.25, B.braam(.45)); mz.add(11.3, B.dram(8.9, 96, .25))
for w in ("beg", "pembaris", "pistol"): fx.add(kata(w), B.stamp_sfx(.5))
mz.lagu(20.3, 26.95, NAKAL, .2, [C, F, G, C], voice="pluck", amp=.11, pad_amp=.03); fx.add(kata("Bergaduh"), B.stamp_sfx(.55))
fx.add(27.1, B.braam(.5)); mz.add(27.1, B.dram(7.3, 140, .28)); mz.add(34.4, B.angin(3.5, .06))
fx.add(34.45, B.loceng(.4)); fx.add(37.0, B.fanfare(.25))
fx.add(38.0, B.braam(.45)); mz.add(38.0, B.drone(4.4, .05))
for i in range(8): fx.add(38.3 + i * .5, B.tick(.12))
fx.add(42.5, B.braam(.5)); mz.lagu(42.5, 48.1, HERO, .3, [Am, F, Dm, E7], amp=.1, pad_amp=.05)
fx.add(kata("helmet"), B.stamp_sfx(.5)); fx.add(kata("jaket"), B.whoosh(.35, .2)); fx.add(kata("pistol") if False else 46.0, B.ting(.2))
for t in (48.2, 48.45, 48.6, 48.9, 49.6, 49.75, 50.5): fx.add(t, B.tembak(.35))
for t in (49.1, 50.2, 51.6, 53.1): fx.add(t, B.letupan(.45))
fx.add(56.4, B.whoosh(.5, .22)); fx.add(57.0, B.pop(.3)); fx.add(57.2, B.pop(.3)); fx.add(57.9, B.slide_down(.5, .14))
fx.add(58.45, B.braam(.45)); fx.add(60.4, B.stinger_berita(.35)); mz.add(60.5, B.drone(9.2, .05))
for w in ("Bukit", "Rantau", "Pandamaran"): fx.add(kata(w), B.stamp_sfx(.5))
mz.add(69.7, B.drone(11.2, .05)); fx.add(kata("turun"), B.whoosh(.4, .2))
fx.add(78.05, B.braam(.55)); fx.add(78.05, B.hit(.5))
fx.add(80.95, B.fanfare(.3)); mz.add(81.0, B.dram(6.6, 128, .25)); mz.lagu(81.0, 87.6, MENANG, .25, [C, G, Am, F], voice="pluck", amp=.12, pad_amp=.05)
for t in (81.5, 82.4, 83.3, 84.5, 85.6): fx.add(t, B.pop(.25))
fx.add(87.7, B.braam(.45)); mz.lagu(88.2, PANJANG - .1, [72, 76, 79, 84], .3, [C], amp=.12)

B.campur(str(HERE / "suara/narasi_beep.wav"), mz.y, fx.y, str(HERE / "suara/campuran.wav"), PANJANG)
print("OK: suara/campuran.wav")

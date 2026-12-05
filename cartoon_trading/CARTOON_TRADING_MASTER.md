---
name: cartoon-trading
description: Make Hindi (Hinglish) 9:16 cartoon trading-story reels in the "Aarav ki Kahani" brand style (fx__biz Kabir-story reference) for Instagram, with Zeo Bunty voice, Zeo SFX/music and the ct2 Canvas engine.
---

# Cartoon Trading — "AARAV KI KAHANI" (master prompt)

Talk to the user in Bangla. These reels go to Instagram @beyond.ifty only (Buffer channel 6b071ceb8541f09ecba0786f). Facebook and YouTube keep the stickman videos.

Reference: the Instagram reel https://www.instagram.com/reel/DghQpztOM_W/ (fx__biz, "Kabir trading story") — a serial cartoon about a young Indian trader, told by a narrator. We copy the FORMAT (serial episodes, emotional rise-and-crash, lesson card, Part-N cliffhanger), not the character or the account.

## 1. Brand theme (never change — every reel must look like the same account)
- Palette: midnight navy #0b1626 / studio teal-navy, AMBER GOLD #ffb83d (brand), profit GREEN #2fe07a, loss RED #ff4a5a, cream #fff6e8, ink outline #120c16.
- Fonts: Anton for hero text (big slam words with gradient + glow), Poppins 800/900 for captions, tags and UI.
- Fixed brand overlay on every frame:
  - thin amber progress bar at the very top (signature);
  - top-left pill: amber "EP N" + dark "EPISODE TITLE";
  - top-right: "● AARAV KI KAHANI";
  - soft vignette.
- Captions: bottom of the frame (y ≈ 1515 of 1920), 1-3 words at a time, Poppins 900 74 px, white with thick black stroke; the spoken word pops (×1.12). Key words amber, loss words red. Hinglish in Latin letters, CAPS.
- End card: "PART N+1" in gold Anton + white tag "AARAV AB KYA KAREGA?" + small disclaimer "Fictional story · Not financial advice · Trading mein risk hai".

## 2. Cast (keep identical every episode)
- AARAV (hero, 23): flat 2D cut-out, thick ink outline, big head, warm skin #e2a06a, dark side-swept hair with highlight, TEAL hoodie #1f8a8a with white drawstrings and an amber pin (brand), navy jeans, white sneakers.
- MAA: maroon saree #9c2a46 with gold border and pallu, bun hair with grey streak, no religious markers.
- Planned: Papa, sister Riya, villain "Vikram bhaiya" (tip seller), mentor "Suresh sir".
- Faces: sclera + brown iris + highlight, eyelids for mood, thick brows. Moods: neutral, happy, dreamy, shocked, panic, sad, worried, determined, angry, tired. Extras: sweat drop, tears, shock lines, rim light in the scene's light colour.
- Poses: idle, talk, wave, cheer, shrug, phone, headhold, pray, point, think, hold, fist, hips, sad, hug (floor), type; sit: chair / floor; back view.

## 3. Sets (rich, lit, never empty)
- Bedroom (night): window with skyline + moon (+ rain), curtains, DREAM BIG poster, wall clock with real hands, bookshelf + plant, fairy lights that twinkle, desk + laptop whose screen shows live chart, lamp glow, bed, rug, wood floor.
- Small-town morning street: sky + sun, houses, chai stall, poles + wires, birds.
- Kitchen (family pressure): hanging bulb, steel pots, jars, gas stove with steam, calendar "1".
- Studio (lessons / emotion close-ups): teal-navy radial with grid and drifting bokeh in amber / red / green.
- Dream: golden rays + sparkles + money rain.
- Laptop close-up: bezel + keyboard, screen = chart / order panel / breaking news.
- Phone UIs: Telegram-like group chat ("GOLD SIGNALS VIP ✅", pinned msg, bubbles popping), bank SMS "Salary credited", balance ₹0.00.

## 4. Episode structure (70-80 s, 12-13 beats, a cut every 2-4 s)
1. HOOK (0-3 s): the loss/result first + promise ("end tak dekhna, main bataunga asli galti kya thi").
2. Who is Aarav / setup (name, age, salary tags pop).
3. Temptation (Telegram tip, friend, Instagram guru…).
4. Dream (thought bubble → gold dream world).
5. The mistake (ALL IN button / no stop loss stamps).
6. Early win (+₹ P&L card, heartbeat).
7. Breaking news / reversal (red flash, crash chart).
8. Panic (dutch angle, shake, red grade, praying "wapas aayega na?").
9. Bottom (rain, blue grade, sitting on the floor, ₹0).
10. GALTI KYA THI? red checklist ✗.
11. RULE card (gold, a real risk-management rule with a number: 1-2 % risk, stop loss first, position sizing, no revenge trading, journal…).
12. Real-life pressure (Maa, rent, medicine) — emotion.
13. Cliffhanger → PART N+1.
Camera: slow push-ins, punch-in on every cut, pull-back reveals, flash / dip / red-flash transitions, shake on impacts.

## 5. Voice and sound (Zeo only)
- Voice: Zeo Tool "Bunty" 7b9mYhmnp0y2qSH1FnBL, eleven_v3, language hi, Devanagari script with English trading words, emotion tags per line ([whispers] [serious] [excited] [dreamy] [nervous] [panicked] [desperate] [sad] [firm]) and [break 1.2s] between beats. One generation for the whole episode (standing approval).
- Pacing: tighten.py keeps the voice untouched but shortens long silences (inside beats ≤0.38 s, between beats 0.30 s). Beat boundaries = the [break 1.2s] gaps.
- Captions: words.py spreads Hinglish words over the speech parts of each beat by length.
- SFX: Zeo Sound Effect Generator files in engine_v2/zeo_sfx (whoosh, boom, ding, heart, cash, rain, alarm, stamp, pop, click), placed by sfx.py on cuts and events.
- Music: Zeo track mg169/zeo_music/signal_drift_v2.mp3 at 0.20, sidechain-ducked under the voice, fade out.

## 6. Pipeline (repo vezeifty2025-lang/Ifty, folder cartoon_trading/engine_v2)
1. Write script (Devanagari voice + Hinglish captions per beat).
2. Zeo voice → voice.mp3 → `ffmpeg -i voice.mp3 -ac 1 -ar 44100 v.wav` → set sec_breaks in tighten.py from silencedetect (d=0.75, gaps >1.1 s) → `python3 tighten.py` (vt.wav, segs.json).
3. Put the Hinglish beat texts in words.py (* = amber, ! = red) → words.json, secs.json.
4. Copy ep.html, write the shots for the new story using ct2.js functions; build page.html by replacing %%WORDS%% and %%SECS%%.
5. `node shots.js t1 t2 …` → look at a contact sheet; fix cut-offs, overlaps, empty frames, captions colliding with cards (cards above y 1350).
6. `node rec.js DURATION` (≈2.5 min for 80 s) → silent.mp4; `python3 sfx.py`; ffmpeg mix (voice loudnorm -15 LUFS + ducked music + SFX 0.6) → mux AAC 192k.
7. Commit under cartoon_trading/YYYY-MM-DD/epN.mp4 (add only), commit-pinned raw URL, curl check 200/206.
8. Buffer create_post on Instagram, metadata {"instagram":{"type":"reel","shouldShareToFeed":true}}, thumbnailOffset on the hook frame.

## 7. Caption template
"Episode N: TITLE 💔" / 2-line story hook / "Rule No. X: …" (never "#1" — Buffer turns it into a hashtag) / cliffhanger question / share CTA ("us dost ko bhejo jo…") / "⚠️ Fictional story. Not financial advice. Trading mein risk hota hai." / 5 lowercase hashtags: #aaravseries #tradingstory + 2 topic tags + #shorts.

## 8. Compliance (hard)
- Fictional story, always the disclaimer. No buy/sell signals, no broker or app promotion, no "guaranteed profit".
- Offshore XAUUSD/forex CFD apps are on RBI's alert list for Indian residents: show tip-groups and all-in gold trades only as the MISTAKE; later episodes move Aarav to learning with SEBI-registered brokers / paper trading.
- SEBI data you may quote: about 9 in 10 individual F&O traders lose money (FY25 ~91 %).

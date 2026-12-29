# KanaMind

Learn **Hiragana, Katakana and Kanji** with picture stories, native audio, animated stroke order, a writing pad and spaced repetition.

## Features

- **Drawn memory illustrations** for all 46 hiragana, 46 katakana and 97 JLPT N5 kanji: the character's real strokes sit inside a little scene (ア is a dropped ice-cream cone, け a keg and a beer tap), with a *Test yourself* switch that fades the picture away
- **All JLPT N5–N2 kanji (1,029)** with meanings, on/kun readings, stroke order, example words, and a parts breakdown story for each (海 = 氵 water + 毎 every). The N2 set (417) covers the open JLPT N2 list plus the 50 kanji N2 textbooks add to it
- **Vocabulary section** with ~5,400 JLPT N5–N2 words: kanji, hiragana, katakana and romaji forms, meaning, native audio, a line-art picture for ~590 concrete words, search and a word quiz
- **Picture stories** with an emoji picture and a stamped picture word for every character, plus dakuten (が, ぱ…) and combos (きゃ…)
- **Pronunciation**: native Japanese voice through the browser (normal and slow), a *Say it* microphone check (Chrome/Edge), and a guide to the tricky sounds (ふ, つ, R, long vowels, small っ, particles)
- **Listening practice** (聴解) for N5 to N2 in the JLPT formats, on its own or inside the full mock test: original dialogues read by the device's Japanese voices, with the script shown after you answer
- **N2 book tab** in Learn and Words: the 739 kanji and about 2,100 words of 日本語総まとめ N2 漢字, to study alongside the book
- **Handwriting checker** for every hiragana, katakana (including combinations like きゃ) and kanji: each stroke is checked for shape, position, direction and order the moment the pen lifts, with sounds, hints after two misses, and an OK / Not OK result. Passing needs every stroke right, in order. Trace mode (guide shown) and From-memory mode, plus a "write it from memory" question type in Practice and Review
- **Quizzes like real tests**: move back and forth with every answer saved, a question strip to jump around, "check right away" or "test" style (change answers until you submit), an optional timer with a one-minute warning, an alarm at time-up and optional auto-submit, and a full answer review
- **JLPT-style tests (N5, N4, N3, N2)**: original questions in the real exam's formats (文字・語彙 問題1–5, 文法 問題1–3 with ★ ordering and 文章の文法, 読解) — about 95–115 hand-written questions per level for N5–N3, with each test drawing a real-exam-sized mix, official section times, scores by section and explanations. Kanji reading and writing questions are generated from each level's word list using real exam traps (long vowels, voicing, small っ, same-sound kanji), so every test is different. N2 is a single 105-minute paper with all 14 parts of the real one, including word formation (語形成), comparing two texts (統合理解), a long opinion text (主張理解) and finding facts in a notice (情報検索), drawn from 191 hand-written questions
- **Grammar section (N5 28, N4 50, N3 97, N2 117 points)**: grouped with the points that are easy to mix up, each with how it connects, the meaning, how it differs from its neighbours and example sentences with audio. N3 covers every point in the usual N3 grammar textbooks (the 84 points of 文法Buddy-style courses and the six-week So-Matome syllabus) plus a few extras. Practise any point or group with JLPT-style 文法形式の判断 (fill the blank) and 文の組み立て (★ ordering) questions, or take a 20-question mixed test with a timer. Explanations and sentences are original
- **Kanji ⇄ hiragana drill**: every one of the 1,029 N5–N2 kanji (79 / 166 / 367 / 417), one question each, in the exam's 問題1 漢字読み and 問題2 表記 formats, in sets of 20 or all at once. Wrong options use the exam's traps (long vowels, voicing, small っ, look-alike kanji, same-sound kanji, wrong okurigana), each round picks different words, and "practise the ones I missed" repeats only the misses until you reach 100%. Plus exam-style sentence questions per level built around words from past papers and the official samples
- **Kana conversion drill**: hiragana ⇄ katakana with JLPT words and look-alike traps
- **Accounts**: email + password or Google sign-in (Firebase Auth). Each learner's progress lives in their own Firestore document, synced automatically and restored on every sign-in
- **Stroke order** animations from [KanjiVG](https://kanjivg.tagaini.net) and a **tracing pad** to write each character yourself
- **Lessons** that walk a row one character at a time, then quiz it
- **Quizzes**: see → choose / type the sound, sound → character, listening, kanji meaning and reading
- **Spaced repetition** (Leitner boxes): misses come back in a minute, known characters are spaced out to days and weeks
- **Look-alike drill** for シ/ツ, ソ/ン, ね/れ/わ, ぬ/め and more
- **Your own mnemonics**: write a personal story for any character
- Streak, XP, daily goal, export/import progress. Works on phones. Three colour modes: Washi (light), Sumi (night) and Omakase (follows the device).

Progress works offline-first: it is saved instantly in the browser and, when signed in, synced to the learner's own Firestore document. Firebase's free Spark plan; no paid services.

## Tech

React 18 + TypeScript + Vite 6, plain CSS, a custom SVG icon set, self-hosted fonts (Shippori Mincho, Zen Kaku Gothic New, Klee One via Fontsource), Web Speech API. Deployed as a static site on Vercel (free tier).

## Security

- Static site with no custom server code. Accounts and storage use Firebase Auth and Cloud Firestore. `firestore.rules` lets a signed-in user get, create, update and delete only `kanamind_users/{their uid}`, validates the document shape, and denies everything else (listing, other users, signed-out visitors).
- Sync never overwrites: each save is a Firestore transaction that merges this device's progress with the cloud copy, and a live listener merges changes from other devices. Erase and Import carry a replace timestamp so an older copy elsewhere can't bring erased progress back. Cloud writes wait until the account's cloud copy has loaded, sign-out refuses to drop unsaved progress without asking, and signing out removes the account's copy from the browser.
- Users can delete their account (after re-confirming their password or Google sign-in): their progress document and login are removed. A privacy page explains what is stored where.
- Strict security headers in `vercel.json`: a Content-Security-Policy allowing only same-origin scripts, styles and fonts plus the exact Firebase, Google sign-in and pinned stroke-data hosts; `frame-ancestors none`, HSTS, `nosniff`, a referrer policy, and a Permissions-Policy that allows only the microphone, on this site only.
- `npm run preview` serves the same headers, so CSP problems show up locally.
- Saved and imported progress is treated as untrusted: size-capped, then rebuilt field by field (known character ids only, bounded numbers, capped note length).
- Stroke SVGs come from a pinned KanjiVG release, are size-capped, parsed as inert XML, and only path data matching a strict pattern is rendered.
- No third-party fonts, analytics or trackers.

## Data

`node scripts/build-data.mjs` rebuilds `src/data/jlpt/*`, `src/data/art.json` and `public/art/*` from the sources listed in the script. Picture matches for words were reviewed by hand; misleading ones are overridden in the script. `node scripts/build-kanji-drill.mjs` rebuilds `src/data/jlpt/kanji-words.json` (practice words for every kanji, only using kanji of the same level or easier). Hand-picked N2 words are in `scripts/n2-words.mjs`.

## Run locally

```bash
npm install
npm run dev
```

## Credits

Stroke order data: KanjiVG © Ulrich Apel, CC BY-SA 3.0. The bundled copy in `src/data/strokes.json` is shared under the same licence. Line art: OpenMoji (CC BY-SA 4.0). Kanji meanings and readings: KANJIDIC via kanji-data (EDRDG licence, CC BY-SA). Word lists: Jonathan Waller’s JLPT lists via open-anki-jlpt-decks (CC BY / MIT). Fonts: Shippori Mincho, Zen Kaku Gothic New and Klee One (SIL OFL), self-hosted via Fontsource.

// Builds the JLPT kanji (N5–N2), vocabulary and artwork data used by the app.
// Run with: node scripts/build-data.mjs   (needs network; outputs are committed)
//
// Sources (all free, open licences):
//   kanji-data (MIT, from KANJIDIC © EDRDG, CC BY-SA)   https://github.com/davidluzgouveia/kanji-data
//   open-anki-jlpt-decks (MIT, from Jonathan Waller's JLPT lists, CC BY)  https://github.com/jamsinclair/open-anki-jlpt-decks
//   KanjiVG r20260714 (CC BY-SA 3.0)                    https://kanjivg.tagaini.net
//   OpenMoji 15.1.0 line-art "black" set (CC BY-SA 4.0) https://openmoji.org
import fs from 'node:fs'
import path from 'node:path'
import { N2_WORDS } from './n2-words.mjs'

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')), '..')
const out = (p) => path.join(root, p)
const get = async (url, type = 'text') => {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url)
      if (r.ok) return type === 'json' ? r.json() : r.text()
      if (r.status === 404) return null
    } catch {}
  }
  return null
}
async function pool(items, n, fn) {
  const res = []
  let i = 0
  await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; res[k] = await fn(items[k]) } }))
  return res
}

// ---------- sources ----------
const LEVELS = ['n5', 'n4', 'n3', 'n2']
const KD = await get('https://raw.githubusercontent.com/davidluzgouveia/kanji-data/master/kanji.json', 'json')
const CSV = {}
for (const l of LEVELS) CSV[l] = await get(`https://raw.githubusercontent.com/jamsinclair/open-anki-jlpt-decks/main/src/${l}.csv`)
const OM = await get('https://raw.githubusercontent.com/hfg-gmuend/openmoji/15.1.0/data/openmoji.json', 'json')

// ---------- vocabulary ----------
function parseCsv(text) {
  const rows = []
  let row = [], cur = '', q = false
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (q) {
      if (ch === '"' && text[i + 1] === '"') { cur += '"'; i++ } else if (ch === '"') q = false
      else cur += ch
    } else if (ch === '"') q = true
    else if (ch === ',') { row.push(cur); cur = '' }
    else if (ch === '\n' || ch === '\r') { if (ch === '\r' && text[i + 1] === '\n') i++; row.push(cur); rows.push(row); row = []; cur = '' }
    else cur += ch
  }
  if (cur || row.length) { row.push(cur); rows.push(row) }
  return rows.slice(1).filter((r) => r[0])
}

// ---------- artwork matching (OpenMoji line art) ----------
const SKIP_GROUPS = new Set(['flags', 'symbols', 'extras-unicode', 'component', 'extras-openmoji'])
const TAG_GROUPS = new Set(['animals-nature', 'food-drink', 'travel-places', 'objects', 'activities'])
const byAnno = new Map()
const byTag = new Map()
for (const e of OM) {
  if (e.skintone || SKIP_GROUPS.has(e.group) || e.hexcode.includes('-200D-')) continue
  const a = e.annotation.toLowerCase()
  if (!byAnno.has(a)) byAnno.set(a, e.hexcode)
  if (TAG_GROUPS.has(e.group)) for (const t of `${e.tags}`.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean)) if (!byTag.has(t)) byTag.set(t, e.hexcode)
}
const STOP = new Set(['to', 'a', 'an', 'the', 'be', 'one', 'some', 'etc', 'of', 'in', 'on', 'at', 'is', 'do'])
function pictureFor(meaning) {
  // Verbs and adjectives rarely have a clear picture; only nouns get one.
  if (/^to /i.test(meaning.trim())) return ''
  const senses = meaning.toLowerCase().replace(/\([^)]*\)/g, '').split(/[,;/]/).map((s) => s.trim()).filter(Boolean).slice(0, 3)
  for (const s of senses) {
    const clean = s.replace(/^(to|a|an|the) /, '').trim()
    if (byAnno.has(clean)) return byAnno.get(clean)
  }
  for (const s of senses) {
    const words = s.replace(/^(to|a|an|the) /, '').split(/\s+/).filter((w) => w.length >= 3 && !STOP.has(w))
    if (words.length === 1 && s.split(/s+/).length <= 2 && byAnno.has(words[0])) return byAnno.get(words[0])
  }
  const first = senses[0]?.replace(/^(a|an|the) /, '')
  if (first && /^[a-z]{3,}$/.test(first) && byTag.has(first)) return byTag.get(first)
  return ''
}
const hexOfEmoji = new Map(OM.map((e) => [e.emoji.replace(/️/g, ''), e.hexcode]))

// Reviewed by hand: pictures that would mislead are removed ('') or replaced.
const OVERRIDE = {
  青: '', 青い: '', 一: '', 二: '', 三: '', 五: '', 六: '', 七: '', 八: '', 九: '', 十: '', 顔: '', 風邪: '', 小さい: '', 小さな: '', 細かい: '', 小: '',
  つまらない: '', だめ: '', 箱: '1F4E6', 話: '', 店: '', 漫画: '', 点: '', 印: '', 目標: '', お祭り: '', 祭: '', 間: '', 間隔: '', 文化: '',
  字: '', 文字: '', 芝居: '', 順番: '', 人生: '', 生命: '', 命: '', 墨: '', インク: '', セット: '', 円: '', 丸: '', 応援: '', お辞儀: '',
  カード: '', 名刺: '', 器械: '', 管: '', パイプ: '', 魅力: '', 面: '', 衣料: '', 癌: '', 中止: '', 頂上: '', トップ: '', 釣: '', 鉄: '', 党: '',
  隊: '', 野: '', 畑: '', 原: '', 分野: '', 秒: '', ボール: '', 並: '', 単位: '', 弾: '', 浅い: '', 一杯: '', たっぷり: '', 毛: '', 髪: '',
  髪の毛: '', まず: '', 鳴る: '', 鳴らす: '', 結ぶ: '', 取り上げる: '', 摘む: '', 局: '',
  車: '1F697', カー: '1F697', 手: '270B', 水: '1F4A7', 熱: '1F321', 心: '2764', 心臓: '2764', 愛: '2764', 愛情: '2764', 恋: '2764', 光: '1F4A1',
  灯: '1F4A1', ケーキ: '1F370', 植物: '1FAB4', 泡: '1FAE7', 渦: '1F300', 翼: '1FABD', トラック: '1F69A', ビール: '1F37A', 包装: '1F4E6',
  飲み物: '1F964', 手袋: '1F9E4', 道具: '1F9F0', 葉: '1F343', 月: '1F319',
  // N2
  '～科': '', '～教': '', '～等': '', '～滴': '', '～紙': '', '～歩': '', '～家': '', '現～': '', 'ばつ (×)': '', 衣食住: '', インキ: '', ウール: '', 開通: '', 開放: '',
  学術: '', カーブ: '', 曲線: '', カバー: '', 殻: '', 空っぽ: '', 観念: '', 看板: '', 符号: '', 目印: '', 器具: '', 儀式: '', 教養: '', 構造: '',
  サークル: '', 在学: '', 寺院: '', 縞: '', 蒸気: '', 湯気: '', 正味: '', 汁: '', 人命: '', 水平: '', 狡い: '', 葬式: '', 交差: '', ダム: '',
  頂点: '', 粒: '', 停止: '', 不通: '', 都心: '', 中指: '', ネックレス: '', 鉢: '', 反映: '', 反省: '', 判子: '', 武士: '', 蓋: '', 麓: '',
  プリント: '', モーター: '', 火傷: '', 軟らかい: '', 悠々: '', 'しいんと (する)': '', リズム: '', 朗らか: '', 重たい: '', 窓口: '',
  海洋: '1F30A', 羊毛: '1F411', 漁業: '1F3A3', 酒場: '1F37A', 演劇: '1F3AD', ストップ: '1F6D1', スピーカー: '1F50A', 図表: '1F4CA', 生長: '1F331',
  ダイヤモンド: '1F48E', マスク: '1F637', 店屋: '1F3EA', 薬品: '1F48A', 食器: '1F37D',
}
// Mistakes in the source N2 list: [word, reading] → what it should be.
const FIX = { '琴きん': ['琴', 'こと'], '蒸すふす': ['蒸す', 'むす'], '傾らかなだらか': ['なだらか', 'なだらか'], '×ばつ': ['ばつ (×)', 'ばつ'] }
const vocab = {}
const allWords = []
for (const l of LEVELS) {
  const seen = new Set()
  vocab[l] = parseCsv(CSV[l])
    .map(([w, r, m]) => [w.trim(), r.trim(), m.replace(/&nbsp;/g, ' ').trim().replace(/\s+/g, ' ')])
    .map(([w, r, m]) => [...(FIX[w + r] ?? [w, r]), m])
    .filter(([w, r, m]) => w && r && m && !seen.has(w + r) && seen.add(w + r))
    .map(([w, r, m]) => [w, r, m, w in OVERRIDE ? OVERRIDE[w] : pictureFor(m)])
  allWords.push(...vocab[l].map((v) => [...v, l]))
}

// ---------- kanji N5–N2 ----------
// Waller's N2 list leaves out 50 kanji that N2 kanji textbooks teach (the old 2級 list has them all).
// They are studied at N2, so they are added to that level.
const N2_EXTRA = new Set('案検賃救看第整暖標保修拡製器結異畑張健康壁節的可身操泣司坊価無展狭応級基志仮故率恵授条善批評環宙独較')
const LEVEL = { 5: 'n5', 4: 'n4', 3: 'n3', 2: 'n2' }
const jlptOf = (c, v) => (N2_EXTRA.has(c) ? 2 : v.jlpt_new)
const kanjiList = Object.entries(KD)
  .filter(([c, v]) => jlptOf(c, v) >= 2 && jlptOf(c, v) <= 5)
  .sort((a, b) => jlptOf(...b) - jlptOf(...a) || (a[1].freq ?? 9999) - (b[1].freq ?? 9999))

const RADICAL = {
  '亻': 'person', '氵': 'water', '扌': 'hand', '忄': 'heart', '艹': 'grass', '宀': 'roof', '辶': 'road', '冖': 'cover', '囗': 'enclosure',
  '广': 'shelter', '疒': 'sickness', '礻': 'altar', '衤': 'clothes', '糸': 'thread', '阝': 'village', '刂': 'knife', '灬': 'fire', '罒': 'net',
  '癶': 'feet', '夂': 'walking legs', '彳': 'step', '廴': 'stride', '尸': 'flag', '冫': 'ice', '丷': 'horns', '⺌': 'small', '亠': 'lid',
  '儿': 'legs', '卩': 'seal', '厶': 'private', '匕': 'spoon', '勹': 'wrap', '几': 'table', '凵': 'container', '匚': 'box', '卜': 'fortune',
  '丶': 'dot', '丿': 'slash', '丨': 'line', '乙': 'hook', '亅': 'hook', '爫': 'claw', '耂': 'old', '⺮': 'bamboo', '𧾷': 'foot', '飠': 'food',
  '牜': 'cow', '犭': 'dog', '王': 'king', '攵': 'strike', '殳': 'weapon', '隹': 'bird', '頁': 'head', '彡': 'hair', '欠': 'yawn', '斤': 'axe',
  '戈': 'spear', '酉': 'sake jar', '豕': 'pig', '貝': 'shell', '门': 'gate', '𠂉': 'hat', '龷': 'sprout', '业': 'business', '疋': 'leg',
  '⺍': 'small', '罓': 'net', '䒑': 'grass', '𠃊': 'hook', '乚': 'hook', '𠂇': 'hand', '彐': 'snout', '肀': 'brush', '聿': 'brush', '冂': 'frame',
  '一': 'one', '十': 'ten', '口': 'mouth', '日': 'sun', '月': 'moon', '木': 'tree', '人': 'person', '大': 'big', '小': 'small', '土': 'earth',
}
const svgCache = {}
async function kanjiSvg(c) {
  const f = c.codePointAt(0).toString(16).padStart(5, '0') + '.svg'
  svgCache[c] ??= await get(`https://raw.githubusercontent.com/KanjiVG/kanjivg/r20260714/kanji/${f}`)
  return svgCache[c]
}
function parse(svg, c) {
  const hex = c.codePointAt(0).toString(16).padStart(5, '0')
  const strokes = [...svg.matchAll(/<path id="kvg:[0-9a-f]+-s\d+"[^>]*?\sd="([^"]+)"/g)].map((m) => m[1])
  // top-level parts: groups whose parent is the root group
  const parts = []
  const stack = []
  for (const m of svg.matchAll(/<g\b([^>]*)>|<\/g>/g)) {
    if (m[0] === '</g>') { stack.pop(); continue }
    const attrs = m[1]
    const id = attrs.match(/id="([^"]+)"/)?.[1] ?? ''
    if (stack.length && stack[stack.length - 1] === `kvg:${hex}`) {
      const el = attrs.match(/kvg:element="([^"]+)"/)?.[1]
      const orig = attrs.match(/kvg:original="([^"]+)"/)?.[1]
      if (el) parts.push([el, orig ?? el])
    }
    stack.push(id)
  }
  return { strokes, parts }
}
const meaningOf = (ch) => RADICAL[ch] ?? (KD[ch]?.meanings?.[0] ? KD[ch].meanings[0].toLowerCase() : null)
const toKata = (s) => s.replace(/[ぁ-ゖ]/g, (x) => String.fromCharCode(x.charCodeAt(0) + 0x60))

const KANJI_OVERRIDE = {
  一: '', 二: '', 三: '', 五: '', 六: '', 七: '', 八: '', 九: '', 十: '', 大: '', 生: '', 円: '', 男: '1F468', 公: '', 空: '', 店: '', 秋: '1F341',
  洋: '1F30A', 服: '1F455', 現: '', 産: '', 解: '', 面: '', 放: '', 球: '', 番: '', 望: '', 満: '', 精: '', 静: '', 捕: '', 舞: '', 顔: '',
  列: '', 心: '2764', 愛: '2764', 具: '1F9F0', 箱: '1F4E6', 水: '1F4A7', 車: '1F697', 手: '270B', 葉: '1F343', 杯: '', 飛: '2708',
  // N2
  党: '', 可: '', 身: '', 武: '', 環: '', 管: '', 採: '', 根: '', 鉄: '', 印: '', 標: '', 均: '', 帯: '', 練: '', 誌: '', 宇: '', 律: '', 奥: '', 宝: '',
  封: '', 床: '', 毛: '', 緑: '', 甘: '', 浅: '', 軟: '', 拾: '', 汗: '', 蒸: '', 灰: '', 占: '', 針: '1FAA1', 植: '1FAB4', 城: '1F3EF', 郵: '1F4EE',
  燃: '1F525', 包: '1F4E6', 秒: '23F1', 漁: '1F3A3', 荷: '1F9F3', 恋: '2764', 踊: '1F483', 菜: '1F96C', 隻: '1F6A2', 帽: '1F9E2', 舟: '1F6F6',
  貝: '1F41A', 皿: '1F37D',
}
// KANJIDIC lists rare senses first for some N2 kanji (省 "focus", 召 "seduce"). These put the sense
// N2 words use first, and keep near-synonyms (干 / 乾 / 燥) apart so quiz options stay distinct.
const MEANING = {
  党: 'political party', 的: 'target, -ish (adjective ending)', 協: 'cooperate', 総: 'whole, total', 設: 'set up, establish', 保: 'keep, protect, preserve',
  改: 'revise, change', 第: 'number (第一 = No. 1), ordinal prefix', 府: 'urban prefecture (Osaka, Kyoto), government', 基: 'base, foundation',
  革: 'reform, leather', 勢: 'force, energy, momentum', 減: 'decrease, reduce', 応: 'respond, answer', 無: 'nothing, without, not', 検: 'inspect, examine',
  営: 'run a business, manage', 可: 'possible, acceptable', 身: 'body, oneself', 防: 'prevent, defend', 補: 'supplement, make up for', 展: 'unfold, display, expand',
  導: 'guide, lead', 副: 'assistant, vice-, secondary', 算: 'calculate, count', 条: 'clause, article, condition', 独: 'alone, single, Germany', 輸: 'transport',
  述: 'express, mention', 課: 'lesson, section', 触: 'touch, feel', 率: 'rate, ratio, lead', 象: 'elephant, shape, image', 張: 'spread, stretch tight', 額: 'amount of money, forehead, frame', 環: 'ring, surround',
  担: 'carry, take on (a duty)', 準: 'standard, semi-, prepare', 辺: 'area, vicinity', 造: 'build, make', 被: 'suffer (damage), be covered', 低: 'low, short',
  復: 'restore, return, repeat', 個: 'individual, counter for small things', 極: 'extreme, pole', 蔵: 'storehouse, store', 整: 'arrange, put in order',
  製: 'manufacture, made in', 専: 'exclusive, specialty', 管: 'pipe, manage', 接: 'contact, connect', 器: 'container, tool', 授: 'grant, teach',
  細: 'slender, narrow, detailed', 効: 'effect, be effective', 丸: 'round, circle', 省: 'omit, save, government ministry', 旧: 'former, old', 材: 'material, timber',
  批: 'criticism', 戸: 'door', 編: 'knit, edit', 並: 'line up, ordinary', 修: 'master, study, repair', 採: 'pick, gather, adopt', 競: 'compete',
  故: 'reason, accident, the late', 介: 'mediate, be in between', 根: 'root', 販: 'sell, trade', 異: 'different, unusual', 歴: 'passage of time, history, career',
  将: 'commander, leader, future', 幅: 'width', 般: 'general, sort, kind', 装: 'dress, equip, pretend', 児: 'infant, child', 標: 'mark, sign, target', 換: 'exchange, replace',
  久: 'long time', 短: 'short', 暴: 'violent, rough', 占: 'occupy, fortune-telling', 均: 'equal, average, level', 圧: 'pressure', 芸: 'art, skill, performance',
  署: 'station (police, fire), sign one’s name', 庁: 'government agency', 伸: 'lengthen, stretch, grow', 停: 'stop, halt', 陸: 'land', 波: 'wave', 延: 'postpone, prolong, extend', 固: 'solid, harden',
  則: 'rule', 乱: 'disorder, riot, confused', 普: 'widespread, general', 司: 'official, preside over', 康: 'health, peace', 測: 'measure', 豊: 'abundant, rich',
  善: 'good, virtuous', 卒: 'graduate', 略: 'abbreviate, omit, outline', 承: 'consent, accept, be informed', 順: 'sequence, order', 練: 'practice, train, knead',
  軽: 'light (in weight), easy', 患: 'be ill, disease', 救: 'rescue, save, help', 層: 'layer, social class', 版: 'edition, printing', 令: 'command, order',
  絡: 'entwine, connect', 裏: 'back, reverse side', 仏: 'Buddha, France', 績: 'achievements, results', 築: 'construct, build', 志: 'ambition, aim, intention',
  温: 'warm (things), temperature', 著: 'write, author, remarkable', 誌: 'magazine, journal, record', 刊: 'publish', 香: 'fragrance, smell', 宇: 'universe, roof',
  希: 'hope, rare', 依: 'depend on, request', 籍: 'register, membership', 複: 'multiple, double, complex', 仲: 'relationship, go-between', 栄: 'flourish, glory',
  札: 'bill (paper money), tag, label', 節: 'season, joint, saving', 巻: 'roll, volume, wind', 跡: 'trace, remains, track', 駐: 'park, be stationed', 紹: 'introduce',
  替: 'replace, substitute', 預: 'deposit, leave with someone', 焼: 'grill, bake, burn', 章: 'chapter, badge', 臓: 'internal organs', 律: 'law, rhythm',
  照: 'illuminate, shine, compare', 宙: 'mid-air, space', 薄: 'thin, weak, pale', 操: 'operate, handle', 奥: 'inner part, back, depths', 詰: 'pack, stuff, be blocked',
  双: 'pair, both, twin', 刺: 'stab, pierce, thorn', 仮: 'temporary, provisional', 看: 'watch over, look after', 片: 'one side, piece', 快: 'pleasant, comfortable',
  敬: 'respect, honor', 荒: 'rough, wild', 貯: 'save up, store', 硬: 'hard, stiff', 埋: 'bury, fill in', 祭: 'festival, worship', 訓: 'instruction, Japanese reading',
  浴: 'bathe, be exposed to', 童: 'child (児童)', 床: 'floor, bed', 殿: 'palace, hall, formal title', 零: 'zero, spill', 荷: 'load, baggage, cargo', 甘: 'sweet, indulgent',
  浅: 'shallow', 掘: 'dig', 沈: 'sink', 凍: 'freeze', 恋: 'romantic love', 腰: 'waist, lower back, hips', 踊: 'dance', 冊: 'counter for books', 勇: 'courage, brave',
  械: 'machine, device', 菜: 'vegetable, greens', 干: 'dry in the sun, ebb', 虫: 'insect', 暖: 'warm (weather), heating', 匹: 'counter for small animals, equal',
  鋭: 'sharp, keen', 軒: 'counter for houses, eaves', 毒: 'poison', 拝: 'worship, look (humble)', 氷: 'ice', 乾: 'dry, dried', 瓶: 'bottle, jar',
  召: 'summon, call for, eat or wear (honorific)', 缶: 'tin can', 隻: 'counter for ships', 脂: 'fat, grease', 蒸: 'steam, humid', 肌: 'skin (surface), complexion',
  耕: 'plow, cultivate', 鈍: 'dull, blunt, slow', 泥: 'mud', 磨: 'polish, brush', 詞: 'word, part of speech', 胃: 'stomach', 膚: 'skin (皮膚)', 皮: 'peel, hide, skin',
  濯: 'wash, rinse', 沸: 'boil', 灰: 'ash', 帽: 'hat, cap', 枯: 'wither, dry up', 涼: 'cool, refreshing', 貝: 'shellfish, shell', 符: 'sign, ticket, mark', 皿: 'plate, dish',
  肯: 'agree, consent', 燥: 'parched, dry out', 畜: 'livestock', 坊: 'monk, boy', 曇: 'cloudy, cloud over', 伺: 'visit or ask (humble)', 挟: 'pinch, insert between',
  賃: 'wages, fare, rent', 兆: 'trillion, sign, omen', 億: 'hundred million', 塔: 'tower', 包: 'wrap', 憎: 'hate', 郵: 'mail, post', 枚: 'counter for flat things', 史: 'history',
  玉: 'ball, jewel', 湯: 'hot water, bath',
}
const kanjiOut = []
const strokesOut = {}
await pool(kanjiList, 12, async ([c, v]) => {
  const svg = await kanjiSvg(c)
  const { strokes, parts } = svg ? parse(svg, c) : { strokes: [], parts: [] }
  if (strokes.length) strokesOut[c] = strokes
  const examples = allWords
    // N2 words only illustrate N2 kanji, so easier kanji keep easier examples.
    .filter(([w, , , , l]) => w.includes(c) && w.length <= 4 && (l !== 'n2' || LEVEL[jlptOf(c, v)] === 'n2'))
    .sort((a, b) => a[0].length - b[0].length || a[4].localeCompare(b[4], 'en', { numeric: true }) * -1)
    .slice(0, 3)
    .map(([w, r, m]) => ({ w, r, m: m.split(/[,;]/).slice(0, 2).join(',').trim() }))
  for (const [w, r, m] of N2_WORDS[c] ?? []) if (examples.length < 3 && !examples.some((e) => e.w === w)) examples.push({ w, r, m })
  let named = parts.map(([el, orig]) => [el, meaningOf(orig) ?? meaningOf(el)]).filter(([, m]) => m)
  // N2: name each part once (KanjiVG splits enclosures in two) and drop "radical (no. 23)" from names.
  if (jlptOf(c, v) === 2) named = named.filter(([el], i) => named.findIndex(([x]) => x === el) === i).map(([el, m]) => [el, m.replace(/ radical \(no\. \d+\)/, '')])
  const meanings = MEANING[c] ? [MEANING[c]] : v.meanings.map((m) => m.toLowerCase()).filter((m) => !m.includes('kokuji'))
  kanjiOut.push({
    c,
    l: LEVEL[jlptOf(c, v)],
    m: meanings.slice(0, 3).join(', '),
    on: v.readings_on.map(toKata),
    kun: v.readings_kun.map((k) => k.replace('.', '(') + (k.includes('.') ? ')' : '')).filter((k) => !k.startsWith('-') && !/[ァ-ヶ]/.test(k)), // katakana “kun” are old unit names (粉 デシメートル)
    parts: named,
    ex: examples,
    p: c in KANJI_OVERRIDE ? KANJI_OVERRIDE[c] : pictureFor(meanings.join(', ')),
    n: strokes.length,
  })
})
const order = new Map(kanjiList.map(([c], i) => [c, i]))
kanjiOut.sort((a, b) => order.get(a.c) - order.get(b.c))

// ---------- artwork files ----------
const kanaPics = fs.readFileSync(out('src/data/pictures.ts'), 'utf8')
const pictureHex = {}
for (const m of kanaPics.matchAll(/'(.)': '([^']+)'/g)) {
  const hex = hexOfEmoji.get(m[2].replace(/️/g, ''))
  if (hex) pictureHex[m[1]] = hex
}
const hexes = new Set([...Object.values(pictureHex), ...kanjiOut.map((k) => k.p), ...Object.values(vocab).flat().map((v) => v[3])].filter(Boolean))
fs.mkdirSync(out('public/art'), { recursive: true })
let saved = 0
await pool([...hexes], 16, async (hex) => {
  const file = out(`public/art/${hex}.svg`)
  if (fs.existsSync(file)) return saved++
  const svg = await get(`https://raw.githubusercontent.com/hfg-gmuend/openmoji/15.1.0/black/svg/${hex}.svg`)
  if (svg && svg.length < 60000 && !/<script|on\w+=|href=/i.test(svg)) { fs.writeFileSync(file, svg); saved++ }
})
const available = new Set(fs.readdirSync(out('public/art')).map((f) => f.replace('.svg', '')))
const keep = (h) => (available.has(h) ? h : '')

// ---------- write ----------
fs.mkdirSync(out('src/data/jlpt'), { recursive: true })
fs.writeFileSync(out('src/data/jlpt/kanji.json'), JSON.stringify(kanjiOut.map((k) => ({ ...k, p: keep(k.p) }))))
for (const l of LEVELS) fs.writeFileSync(out(`src/data/jlpt/vocab-${l}.json`), JSON.stringify(vocab[l].map((v) => [v[0], v[1], v[2], keep(v[3])])))
// Two stroke files, so learners below N2 don't download the N2 strokes.
const isN2 = new Set(kanjiOut.filter((k) => k.l === 'n2').map((k) => k.c))
const pick = (n2) => Object.fromEntries(kanjiOut.filter((k) => isN2.has(k.c) === n2 && strokesOut[k.c]).map((k) => [k.c, strokesOut[k.c]]))
fs.writeFileSync(out('src/data/jlpt/kanji-strokes.json'), JSON.stringify(pick(false)))
fs.writeFileSync(out('src/data/jlpt/kanji-strokes-n2.json'), JSON.stringify(pick(true)))
fs.writeFileSync(out('src/data/art.json'), JSON.stringify(Object.fromEntries(Object.entries(pictureHex).filter(([, h]) => available.has(h)))))

const withPic = Object.values(vocab).flat().filter((v) => keep(v[3])).length
console.log(`kanji ${kanjiOut.length} (${LEVELS.map((l) => `${l} ${kanjiOut.filter((k) => k.l === l).length}`).join(', ')}), strokes ${Object.keys(strokesOut).length}`)
console.log(`vocab ${LEVELS.map((l) => `${l} ${vocab[l].length}`).join(', ')}; with picture ${withPic}`)
console.log(`artwork files ${saved}; kanji with picture ${kanjiOut.filter((k) => keep(k.p)).length}`)

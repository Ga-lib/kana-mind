import type { GGroup } from './types'

export const N5: GGroup[] = [
  {
    t: 'Particles: who, what, where',
    d: 'Particles come after a word and show its job in the sentence. The verb is always at the end.',
    pts: [
      {
        p: 'は / が', f: 'N + は (topic) · N + が (subject)',
        m: 'は marks what you are talking about; が marks who or what does it, or the new information.',
        n: 'Question words (だれ, なに, どれ) take が, and so does the answer: だれが来ましたか。→ 田中さんが来ました。 Likes, dislikes, skills and "there is" use が: すしが好きです。',
        ex: [['わたしは 学生です。', 'I am a student.'], ['あそこに ねこが います。', 'There is a cat over there.']],
        q: ['だれ（　）この 本を 書きましたか。', ['が', 'は', 'を', 'で'], 'A question word as the subject always takes が.'],
        o: ['つくえの ＃ あります。', ['上', 'に', '本', 'が'], 2],
      },
      {
        p: 'を', f: 'N + を + verb',
        m: 'The object: the thing the action is done to. Also the place you go through or leave (公園を さんぽする, 家を 出る).',
        ex: [['毎朝 コーヒーを 飲みます。', 'I drink coffee every morning.'], ['この 道を まっすぐ 行って ください。', 'Please go straight along this road.']],
        q: ['八時に 家（　）出ます。', ['を', 'に', 'へ', 'が'], 'Leaving a place: 家を出る.'],
      },
      {
        p: 'に / へ', f: 'N + に · N + へ',
        m: 'に: a point in time (七時に), where something is (いえに いる), the goal (学校に 行く), the person you give to (ともだちに あげる). へ: direction (東京へ 行く).',
        n: 'For "go to", に and へ both work. Days of the week take に; 今日, あした, 毎日 take nothing.',
        ex: [['日曜日に 友だちと 会います。', 'I will meet a friend on Sunday.'], ['来年 日本へ 行きたいです。', 'I want to go to Japan next year.']],
        q: ['母（　）花を あげました。', ['に', 'を', 'で', 'が'], 'The person you give to takes に.'],
        o: ['これは ＃ です。', ['母', 'に', 'もらった', 'とけい'], 2],
      },
      {
        p: 'で', f: 'N + で',
        m: 'Where an action happens (としょかんで 勉強する), the tool or way (バスで 行く, はしで 食べる), and "in total" (三つで 300円).',
        n: 'に is where something IS; で is where something HAPPENS: 公園に いる / 公園で あそぶ.',
        ex: [['えきで 友だちを まちます。', 'I will wait for my friend at the station.'], ['日本語で 話しましょう。', "Let's speak in Japanese."]],
        q: ['きのう デパート（　）くつを 買いました。', ['で', 'に', 'を', 'へ'], 'Buying is an action, so the place takes で.'],
      },
      {
        p: 'と / や / も / の', f: 'N と N · N や N · N も · N の N',
        m: 'と: and / with (a complete list). や: and (some examples, "…and so on"). も: also, too. の: of, \'s.',
        ex: [['パンや たまごを 買いました。', 'I bought bread, eggs and things.'], ['わたしも 行きます。', 'I will go too.']],
        q: ['父（　）いっしょに 山に のぼりました。', ['と', 'や', 'の', 'を'], 'Together with someone: と.'],
      },
      {
        p: 'から / まで', f: 'N + から · N + まで',
        m: 'から: from. まで: until, as far as.',
        ex: [['ぎんこうは 九時から 三時までです。', 'The bank is open from 9 to 3.'], ['えきから 学校まで あるきます。', 'I walk from the station to school.']],
        q: ['うちから 会社（　）一時間 かかります。', ['まで', 'から', 'に', 'で'], 'From A to B: AからBまで.'],
      },
      {
        p: 'か / よ / ね', f: 'sentence + か / よ / ね',
        m: 'か: makes a question. よ: tells the listener something new. ね: checks agreement ("isn\'t it?").',
        ex: [['あしたは 休みですか。', 'Is tomorrow a holiday?'], ['いい 天気ですね。', "It's nice weather, isn't it?"]],
        q: ['A「この ケーキ、おいしいです（　）。」B「そうですね。」', ['ね', 'よ', 'か', 'の'], 'B agrees (そうですね), so A was asking for agreement: ね.'],
      },
    ],
  },
  {
    t: 'Verbs and adjectives: the basic forms',
    pts: [
      {
        p: '〜ます / 〜ません / 〜ました / 〜ませんでした', f: 'V-ます stem + ます…',
        m: 'Polite verb endings: do / don\'t / did / didn\'t.',
        ex: [['きのう テレビを 見ませんでした。', "I didn't watch TV yesterday."], ['あした 何を しますか。', 'What will you do tomorrow?']],
        q: ['先週 その えいがを（　）。', ['見ました', '見ます', '見ません', '見ましょう'], '先週 (last week) needs the past: 見ました.'],
      },
      {
        p: 'い-adjectives / な-adjectives', f: '高い → 高くない, 高かった · しずかな → しずかじゃない, しずかだった',
        m: 'い-adjectives change their ending; な-adjectives take な before a noun and だ/です at the end.',
        n: 'いい is irregular: よくない, よかった.',
        ex: [['きのうは さむかったです。', 'It was cold yesterday.'], ['ここは しずかな 町です。', 'This is a quiet town.']],
        q: ['この へやは あまり（　）。', ['ひろくないです', 'ひろいじゃないです', 'ひろくです', 'ひろいないです'], 'Negative of an い-adjective: drop い, add くない.'],
      },
      {
        p: '〜て-form (and) / 〜てから', f: 'V-て + V · V-て + から',
        m: 'The て-form joins actions in order ("and then"). 〜てから stresses "after doing".',
        ex: [['あさ おきて、かおを あらいます。', 'I get up and wash my face.'], ['しゅくだいを してから あそびます。', 'I play after doing my homework.']],
        q: ['手を（　）から ごはんを 食べましょう。', ['あらって', 'あらう', 'あらった', 'あらい'], '〜てから takes the て-form.'],
        o: ['ごはんは ＃ ください。', ['手を', 'あらって', 'から', '食べて'], 2],
      },
      {
        p: '〜ている', f: 'V-て + いる',
        m: 'Doing now (いま 本を 読んでいる), a lasting state (けっこんしている, 住んでいる), or a habit.',
        ex: [['いま 雨が ふっています。', "It's raining now."], ['あには 大阪に 住んでいます。', 'My older brother lives in Osaka.']],
        q: ['父は いま しんぶんを（　）。', ['読んでいます', '読みます', '読みました', '読みましょう'], 'いま + an action going on: 〜ています.'],
      },
      {
        p: '〜ない-form / 〜た-form', f: '書く → 書かない, 書いた · 食べる → 食べない, 食べた · する → しない, した · 来る → こない, きた',
        m: 'The plain negative and plain past, used with friends and inside longer patterns.',
        ex: [['きょうは 何も 食べない。', "I won't eat anything today."], ['もう しゅくだいを した。', 'I already did my homework.']],
        q: ['きのう どこにも（　）。', ['行かなかった', '行かない', '行った', '行きない'], 'Past negative plain: 行かなかった.'],
      },
    ],
  },
  {
    t: 'Wanting, inviting and asking',
    pts: [
      {
        p: '〜たい / 〜がほしい', f: 'V-ます stem + たい · N + が ほしい',
        m: 'たい: I want to do. ほしい: I want (a thing).',
        n: 'Only for yourself (or to ask "you"). For other people use 〜たがっている / ほしがっている (N4).',
        ex: [['つめたい 水が 飲みたいです。', 'I want to drink cold water.'], ['新しい かばんが ほしいです。', 'I want a new bag.']],
        q: ['なつやすみに うみへ（　）です。', ['行きたい', '行くたい', '行ったい', 'ほしい'], 'たい attaches to the ます stem: 行き + たい.'],
        o: ['わたしは ＃ です。', ['大きい', 'いえ', 'が', 'ほしい'], 2],
      },
      {
        p: '〜ましょう / 〜ましょうか / 〜ませんか', f: 'V-ます stem + ましょう…',
        m: 'ましょう: let\'s. ましょうか: shall I / shall we? ませんか: won\'t you…? (a polite invitation)',
        ex: [['いっしょに 帰りましょう。', "Let's go home together."], ['にもつを もちましょうか。', 'Shall I carry your bag?']],
        q: ['あした いっしょに えいがを 見に 行き（　）。', ['ませんか', 'ましたか', 'ないですか', 'ますか'], 'A polite invitation: 〜ませんか.'],
      },
      {
        p: '〜てください / 〜ないでください', f: 'V-て + ください · V-ない + でください',
        m: 'Please do / please don\'t.',
        ex: [['ここに 名前を 書いてください。', 'Please write your name here.'], ['ここで しゃしんを とらないでください。', "Please don't take photos here."]],
        q: ['あぶないですから、さわら（　）ください。', ['ないで', 'なくて', 'ない', 'なくで'], 'Please don\'t: V-ない + でください.'],
      },
      {
        p: '〜に行く / 〜に来る', f: 'V-ます stem / N + に 行く・来る',
        m: 'Go / come in order to do something.',
        ex: [['デパートへ 買い物に 行きます。', "I'm going to the department store to shop."], ['日本へ 日本語を 勉強しに 来ました。', 'I came to Japan to study Japanese.']],
        q: ['こうえんへ さくらを（　）に 行きました。', ['見', '見る', '見て', '見た'], 'Purpose: ます stem + に 行く.'],
      },
    ],
  },
  {
    t: 'Permission, rules and experience',
    pts: [
      {
        p: '〜てもいい / 〜てはいけない', f: 'V-て + もいい · V-て + はいけない',
        m: 'You may / you must not.',
        ex: [['まどを あけてもいいですか。', 'May I open the window?'], ['ここで たばこを すってはいけません。', 'You must not smoke here.']],
        q: ['テストの とき、じしょを 見て（　）。', ['はいけません', 'ください', 'もいいですか', 'います'], 'A rule against doing it: 〜てはいけません.'],
      },
      {
        p: '〜なければならない / 〜なくてもいい', f: 'V-ない (−い) + ければならない · V-ない (−い) + くてもいい',
        m: 'Must / don\'t have to.',
        n: 'In speech: 〜なきゃ, 〜なくちゃ (N4).',
        ex: [['あしたは 早く おきなければなりません。', 'I have to get up early tomorrow.'], ['くつを ぬがなくてもいいです。', "You don't have to take your shoes off."]],
        q: ['しゅくだいは あしたまでに 出さ（　）なりません。', ['なければ', 'なくても', 'ないで', 'なくて'], 'Must: 〜なければなりません.'],
      },
      {
        p: '〜たことがある', f: 'V-た + ことがある',
        m: 'Have done (at least once): experience.',
        ex: [['すしを 食べたことが ありますか。', 'Have you ever eaten sushi?'], ['ふじさんに のぼったことが あります。', 'I have climbed Mt Fuji.']],
        q: ['わたしは 一度も ひこうきに（　）ことが ありません。', ['のった', 'のる', 'のって', 'のり'], 'Experience: V-た + ことがある.'],
        o: ['わたしは ＃ ありません。', ['すしを', '食べた', 'こと', 'が'], 2],
      },
      {
        p: '〜たり〜たりする', f: 'V-た + り, V-た + り + する',
        m: 'Doing things like A and B (examples, not a full list).',
        ex: [['日曜日は そうじを したり せんたくを したり します。', 'On Sundays I do things like cleaning and laundry.']],
        q: ['休みの 日は 本を 読んだり、音楽を（　）します。', ['聞いたり', '聞いて', '聞く', '聞きたり'], 'The pattern needs たり each time: 聞いたり.'],
      },
    ],
  },
  {
    t: 'Time: before, after, while, when',
    pts: [
      {
        p: '〜前に / 〜後で', f: 'V-dict + 前に · N の 前に · V-た + 後で · N の 後で',
        m: 'Before doing / after doing.',
        n: 'Watch the verb form: before = dictionary form (ねる前に), after = た-form (食べた後で).',
        ex: [['ねる前に はを みがきます。', 'I brush my teeth before going to bed.'], ['じゅぎょうの 後で としょかんに 行きます。', "I'll go to the library after class."]],
        q: ['ごはんを（　）前に 手を あらいましょう。', ['食べる', '食べた', '食べて', '食べ'], '前に takes the dictionary form.'],
      },
      {
        p: '〜ながら', f: 'V-ます stem + ながら',
        m: 'While doing (one person doing two things at once). The main action comes second.',
        ex: [['音楽を 聞きながら 勉強します。', 'I study while listening to music.']],
        q: ['テレビを（　）ごはんを 食べないで ください。', ['見ながら', '見るながら', '見て', '見たり'], 'ながら attaches to the ます stem.'],
        o: ['あには いつも ＃ 勉強します。', ['テレビ', 'を', '見', 'ながら'], 2],
      },
      {
        p: '〜とき', f: 'V (plain) / い-adj / な-adj + な / N + の + とき',
        m: 'When…',
        ex: [['ひまな とき、何を しますか。', 'What do you do when you are free?'], ['子どもの とき、犬が いました。', 'When I was a child, I had a dog.']],
        q: ['さむい（　）は あたたかい おちゃが いいです。', ['とき', 'ときに', 'ながら', 'から'], 'When it is cold: さむいとき.'],
      },
      {
        p: 'もう / まだ', f: 'もう + V-ました · まだ + V-ていません',
        m: 'もう: already. まだ: not yet / still.',
        ex: [['もう ひるごはんを 食べましたか。', 'Have you had lunch yet?'], ['いいえ、まだ 食べていません。', "No, I haven't eaten yet."]],
        q: ['A「しゅくだいは おわりましたか。」B「いいえ、まだ（　）。」', ['おわっていません', 'おわりません', 'おわりました', 'おわりませんでした'], 'Not yet: まだ〜ていません.'],
      },
    ],
  },
  {
    t: 'Reasons, but, and comparing',
    pts: [
      {
        p: '〜から (because) / 〜が (but)', f: 'sentence + から · sentence + が',
        m: 'から gives a reason. が joins two contrasting sentences ("but").',
        ex: [['あついですから、まどを あけましょう。', "It's hot, so let's open the window."], ['この みせは 高いですが、おいしいです。', 'This shop is expensive, but good.']],
        q: ['あたまが いたい（　）、学校を 休みました。', ['から', 'が', 'まで', 'でも'], 'A reason: から.'],
      },
      {
        p: '〜より〜のほうが / 〜の中で〜がいちばん', f: 'A より B のほうが + adj · N の中で X が いちばん + adj',
        m: 'B is more … than A / Of all N, X is the most …',
        ex: [['バスより 電車の ほうが はやいです。', 'The train is faster than the bus.'], ['くだものの 中で りんごが いちばん すきです。', 'Of all fruit, I like apples best.']],
        q: ['ねこと 犬と（　）が すきですか。', ['どちら', 'どれ', 'なに', 'いちばん'], 'Choosing between two: どちら.'],
        o: ['クラスの ＃ 高いです。', ['中で', '田中さん', 'が', 'いちばん'], 0],
      },
      {
        p: '〜くなる / 〜になる', f: 'い-adj (−い) + くなる · な-adj / N + になる',
        m: 'Become.',
        ex: [['さむく なりましたね。', "It's got cold, hasn't it?"], ['あには いしゃに なりました。', 'My older brother became a doctor.']],
        q: ['くすりを 飲んで、げんき（　）なりました。', ['に', 'く', 'で', 'が'], 'な-adjective + に なる.'],
      },
      {
        p: '〜でしょう', f: 'plain form (な-adj / N without だ) + でしょう',
        m: 'Probably (a guess); with rising tone, "right?"',
        ex: [['あしたは 雨が ふるでしょう。', 'It will probably rain tomorrow.']],
        q: ['あの 人は たぶん 先生（　）。', ['でしょう', 'だでしょう', 'ですでしょう', 'のでしょう'], 'Noun + でしょう (no だ).'],
      },
    ],
  },
]

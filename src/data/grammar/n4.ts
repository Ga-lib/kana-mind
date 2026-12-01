import type { GGroup } from './types'

export const N4: GGroup[] = [
  {
    t: 'Can, might, should be',
    d: 'How sure the speaker is: はずだ (sure, from a reason) > でしょう / だろう (probably) > かもしれない (maybe).',
    pts: [
      {
        p: '〜ことができる / potential form', f: 'V-dict + ことができる · 書く → 書ける, 食べる → 食べられる, する → できる, 来る → こられる',
        m: 'Can do.',
        n: 'With the potential form the object usually takes が: 日本語が 話せます.',
        ex: [['ピアノを ひくことが できます。', 'I can play the piano.'], ['この 店では カードが 使えません。', "You can't use cards in this shop."]],
        q: ['弟は まだ 自転車に（　）。', ['乗れません', '乗りません', '乗られます', '乗れます'], 'まだ + negative: he still can\'t ride: 乗れません.'],
        o: ['わたしは ＃ できます。', ['漢字を', '百字', '書く', 'ことが'], 2],
      },
      {
        p: '〜かもしれない', f: 'plain form (な-adj / N without だ) + かもしれない',
        m: 'Might, maybe (about 50% sure).',
        ex: [['午後から 雨が ふるかもしれません。', 'It might rain from the afternoon.'], ['あの 人は 学生かもしれない。', 'That person might be a student.']],
        q: ['道が こんでいるので、少し（　）かもしれません。', ['おくれる', 'おくれて', 'おくれ', 'おくれるだ'], 'かもしれない follows the plain form.'],
      },
      {
        p: '〜はずだ / 〜はずがない', f: 'plain form + はずだ (な-adj + な, N + の)',
        m: 'はずだ: should be, I\'m sure (because of a reason). はずがない: there\'s no way.',
        ex: [['かぎは かばんの 中に ある はずです。', 'The key should be in the bag.'], ['あんなに 練習したから、まける はずが ない。', 'We practised so much, there\'s no way we\'ll lose.']],
        q: ['手紙は きのう 出したので、あした（　）はずです。', ['とどく', 'とどいて', 'とどか', 'とどき'], 'はず follows the plain form; sure because it was sent yesterday.'],
        o: ['田中さんは ＃ はずです。', ['今日', 'ここに', '来る', '予定の'], 3],
      },
    ],
  },
  {
    t: 'Looks like, I hear, it seems',
    d: 'そうだ (looks): what you can see. そうだ (hear): what you were told. ようだ / みたいだ: your judgement from clues. らしい: what you heard or read, or "typical of".',
    pts: [
      {
        p: '〜そうだ (looks like)', f: 'V-ます stem / adj stem + そうだ · いい → よさそう, ない → なさそう',
        m: 'Looks like, about to (from what you see).',
        n: 'Not used for things you can see plainly: ×きれいそう for a pretty person you are looking at (use きれいだ).',
        ex: [['この ケーキ、おいしそうですね。', 'This cake looks delicious.'], ['雨が ふりそうです。', 'It looks like it\'s going to rain.']],
        q: ['この かばんは じょうぶ（　）ですね。', ['そう', 'らしい', 'よう', 'みたい'], 'Judging from how it looks: じょうぶそう.'],
      },
      {
        p: '〜そうだ (I hear)', f: 'plain form + そうだ',
        m: 'I hear that, they say (passing on information). Often with 〜によると.',
        ex: [['天気予報によると、あしたは 雪が ふるそうです。', 'According to the forecast, it will snow tomorrow.']],
        q: ['ニュースに よると、きのう 大きい 地震が（　）そうです。', ['あった', 'あり', 'ある', 'あって'], 'Hearsay そうだ follows the plain form: あったそうです.'],
      },
      {
        p: '〜ようだ / 〜みたいだ', f: 'plain form (な-adj + な, N + の) + ようだ · plain form (な-adj / N without な・の) + みたいだ',
        m: 'It seems (my judgement from clues); also "like" in comparisons (まるで ゆめの ようだ). みたいだ is the casual version.',
        ex: [['だれも いない ようです。', 'It seems nobody is in.'], ['この 薬は あめ みたいな 味が する。', 'This medicine tastes like candy.']],
        q: ['電気が きえているから、だれも いない（　）。', ['ようだ', 'そうだ', 'のようだ', 'らしいだ'], 'A judgement from a clue (lights off): ようだ.'],
      },
      {
        p: '〜らしい', f: 'plain form (な-adj / N without だ) + らしい · N + らしい (typical)',
        m: 'Apparently (from what I heard or read). N らしい: typical of N, a real N.',
        ex: [['あの 店は 来月 しまるらしい。', 'Apparently that shop closes next month.'], ['今日は 春らしい あたたかい 日だ。', 'Today is a warm, real spring day.']],
        q: ['うわさでは、山田さんは 会社を（　）らしい。', ['やめる', 'やめて', 'やめ', 'やめるだ'], 'らしい follows the plain form.'],
      },
    ],
  },
  {
    t: 'If and when: conditionals',
    d: 'たら: the most general "if / when". ば: general conditions, often "if only". と: always, automatic results. なら: "if that\'s the case" (reacting to what someone said).',
    pts: [
      {
        p: '〜たら', f: 'V-た / adj-た + ら · N + だったら',
        m: 'If, when (after A happens, B).',
        ex: [['駅に ついたら、電話して ください。', 'Call me when you get to the station.'], ['もし 雨だったら、行きません。', "If it rains, I won't go."]],
        q: ['大学を（　）、何を したいですか。', ['卒業したら', '卒業すると', '卒業すれば', '卒業なら'], 'A request/plan after something happens: たら.'],
        o: ['もし ＃ 何を したいですか。', ['お金', 'が', 'たくさん', 'あったら'], 3],
      },
      {
        p: '〜ば', f: '書く → 書けば, 食べる → 食べれば, 高い → 高ければ, N / な-adj → なら(ば)',
        m: 'If (a condition).',
        ex: [['この ボタンを おせば、ドアが あきます。', 'If you press this button, the door opens.'], ['時間が あれば、手伝います。', "If I have time, I'll help."]],
        q: ['安けれ（　）買いたいです。', ['ば', 'たら', 'と', 'なら'], '安い → 安ければ.'],
      },
      {
        p: '〜と', f: 'V-dict / V-ない + と',
        m: 'When / whenever (a natural or automatic result). Not for wishes or requests.',
        ex: [['春に なると、さくらが さきます。', 'When spring comes, the cherry trees bloom.'], ['右に まがると、ゆうびんきょくが あります。', 'Turn right and there is the post office.']],
        q: ['この 道を まっすぐ（　）と、駅に つきます。', ['行く', '行った', '行って', '行けば'], 'と follows the dictionary form.'],
      },
      {
        p: '〜なら', f: 'plain form / N + なら',
        m: 'If it\'s the case that…, as for… (advice based on what the other person said).',
        ex: [['A「京都へ 行きます。」B「京都へ 行くなら、きんかくじが いいですよ。」', 'A: I\'m going to Kyoto. B: If you\'re going to Kyoto, Kinkaku-ji is good.']],
        q: ['パソコンを 買う（　）、あの 店が 安いですよ。', ['なら', 'と', 'たら', 'ば'], 'Advice about the listener\'s plan: なら.'],
      },
      {
        p: '〜ても / 〜でも', f: 'V-て + も · い-adj (−い) + くても · な-adj / N + でも',
        m: 'Even if, even though.',
        ex: [['雨が ふっても、しあいは あります。', 'Even if it rains, the match will go ahead.'], ['高くても、この くつが ほしい。', 'Even if they are expensive, I want these shoes.']],
        q: ['いくら（　）、わかりませんでした。', ['考えても', '考えたら', '考えれば', '考えると'], 'いくら〜ても: no matter how much.'],
      },
    ],
  },
  {
    t: 'Because, although, and',
    pts: [
      {
        p: '〜ので', f: 'plain form (な-adj / N + な) + ので',
        m: 'Because, so (softer and more polite than から).',
        ex: [['かぜを ひいたので、休みます。', "I've caught a cold, so I'll take the day off."]],
        q: ['あしたは しけんな（　）、今日は 早く ねます。', ['ので', 'のに', 'から', 'ため'], 'N + な + ので.'],
      },
      {
        p: '〜のに', f: 'plain form (な-adj / N + な) + のに',
        m: 'Although, even though (with surprise or complaint).',
        n: 'Not for your own wishes or requests after it.',
        ex: [['たくさん 勉強したのに、しけんに おちた。', 'I studied a lot, yet I failed the exam.']],
        q: ['やくそくしたのに、友だちは（　）。', ['来なかった', '来た', '来るだろう', '来てください'], 'のに: the result goes against what you expected.'],
      },
      {
        p: '〜し', f: 'plain form + し',
        m: 'And also (listing reasons).',
        ex: [['この 店は 安いし、おいしいし、よく 来ます。', 'This place is cheap and tasty, so I come often.']],
        q: ['今日は 雨だ（　）、さむいし、出かけたくない。', ['し', 'から', 'ので', 'て'], 'Listing reasons: 〜し、〜し.'],
      },
    ],
  },
  {
    t: 'In order to, so that, becoming',
    d: 'ために: for a goal you control (勉強するために). ように: so that something you can\'t directly control happens (聞こえるように, わすれないように).',
    pts: [
      {
        p: '〜ために (purpose)', f: 'V-dict / N の + ために',
        m: 'In order to, for (a goal you can control).',
        ex: [['家を 買うために、ちょきんして います。', "I'm saving to buy a house."], ['けんこうの ために、毎日 歩きます。', 'I walk every day for my health.']],
        q: ['日本の 大学に（　）ために、日本語を 勉強して います。', ['入る', '入れる', '入った', '入って'], 'ために follows the dictionary form of a verb you control.'],
      },
      {
        p: '〜ように (so that)', f: 'V-dict / V-ない / potential + ように',
        m: 'So that (a result you can\'t fully control).',
        ex: [['うしろの 人にも 聞こえるように、大きい 声で 話して ください。', 'Please speak loudly so the people at the back can hear.'], ['わすれないように、メモします。', "I'll write it down so I don't forget."]],
        q: ['かぜを（　）ように、あたたかく して ねて ください。', ['ひかない', 'ひく', 'ひいた', 'ひいて'], 'So that you don\'t catch a cold: ひかないように.'],
      },
      {
        p: '〜ようにする', f: 'V-dict / V-ない + ようにする',
        m: 'Try to, make a habit of doing.',
        ex: [['毎日 野菜を 食べるように して います。', 'I make sure to eat vegetables every day.']],
        q: ['夜 おそく あまい ものを 食べない（　）。', ['ように して います', 'ように なります', 'ことが あります', 'ために します'], 'A habit you keep up: 〜ようにしている.'],
        o: ['けんこうの ために、＃ います。', ['毎日', '歩く', 'ように', 'して'], 2],
      },
      {
        p: '〜ようになる', f: 'V-dict / potential / V-ない + ようになる',
        m: 'Come to (be able to) do: a change over time.',
        ex: [['日本語が 話せるように なりました。', 'I became able to speak Japanese.'], ['子どもが 野菜を 食べるように なった。', 'My child has started eating vegetables.']],
        q: ['練習して、およげる（　）。', ['ように なりました', 'ように しました', 'ことに しました', 'ために なりました'], 'A change in ability: ようになる.'],
      },
    ],
  },
  {
    t: 'Plans and decisions',
    d: 'つもり: your own intention. 予定: a fixed schedule. ようと思う: what you\'ve just decided or are thinking of doing. ことにする: you decide. ことになる: it gets decided (not by you alone).',
    pts: [
      {
        p: '〜ようと思う (volitional)', f: '書こう, 食べよう, しよう, こよう + と思う',
        m: 'I\'m thinking of doing, I\'ll do.',
        ex: [['今年は 車の めんきょを とろうと 思います。', "I'm thinking of getting a driving licence this year."]],
        q: ['夏休みに 国へ（　）と 思って います。', ['帰ろう', '帰る', '帰りたい', '帰れ'], 'Volitional + と思う: 帰ろう.'],
      },
      {
        p: '〜つもりだ / 〜予定だ', f: 'V-dict / V-ない + つもりだ · V-dict / N の + 予定だ',
        m: 'つもり: intend to. 予定: be scheduled to.',
        ex: [['来年 けっこんする つもりです。', 'I intend to get married next year.'], ['会議は 三時に はじまる 予定です。', 'The meeting is scheduled to start at three.']],
        q: ['もう たばこは すわない（　）です。', ['つもり', 'よう', 'そう', 'ほう'], 'An intention: V-ない + つもりです.'],
      },
      {
        p: '〜ことにする / 〜ことになる', f: 'V-dict / V-ない + ことにする・ことになる',
        m: 'ことにする: I decide to. ことになる: it has been decided that (by others or by circumstances).',
        ex: [['毎朝 ジョギングを する ことに しました。', "I've decided to jog every morning."], ['来月から 大阪に てんきんする ことに なりました。', "It's been decided I'll transfer to Osaka next month."]],
        q: ['会社の きまりで、来週 しゅっちょうする（　）。', ['ことに なりました', 'ことに しました', 'ように しました', 'ことが できました'], 'Decided by the company, not by me: ことになる.'],
      },
    ],
  },
  {
    t: 'Helper verbs after the て-form',
    pts: [
      {
        p: '〜てしまう', f: 'V-て + しまう (casual: 〜ちゃう / 〜じゃう)',
        m: 'Finish completely; or do by mistake / with regret.',
        ex: [['この 本は もう 読んで しまいました。', "I've already finished this book."], ['さいふを なくして しまった。', "I've lost my wallet (and I'm upset)."]],
        q: ['電車の 中に かさを わすれて（　）。', ['しまいました', 'おきました', 'みました', 'ありました'], 'An accident you regret: てしまう.'],
      },
      {
        p: '〜ておく', f: 'V-て + おく (casual: 〜とく / 〜どく)',
        m: 'Do in advance, or leave as it is.',
        ex: [['パーティーの 前に 飲み物を 買って おきます。', "I'll buy drinks before the party."], ['まどは あけて おいて ください。', 'Please leave the window open.']],
        q: ['お客さんが 来るから、へやを そうじして（　）。', ['おこう', 'しまおう', 'あろう', 'いこう'], 'Preparing in advance: ておく.'],
      },
      {
        p: '〜てみる', f: 'V-て + みる',
        m: 'Try doing (to see what it\'s like).',
        ex: [['この くつを はいて みても いいですか。', 'May I try these shoes on?']],
        q: ['おいしいか どうか、食べて（　）ないと わかりません。', ['み', 'おか', 'しまわ', 'あら'], 'Try and see: 食べてみないと.'],
      },
      {
        p: '〜てある', f: 'V-て (transitive) + ある',
        m: 'Has been done (on purpose) and stays that way.',
        n: 'Compare: ドアが あいている (it\'s open) / ドアが あけてある (someone opened it on purpose).',
        ex: [['かべに ちずが はって あります。', 'A map has been put up on the wall.']],
        q: ['テーブルの 上に 花が（　）あります。', ['かざって', 'かざり', 'かざる', 'かざった'], 'A state someone made on purpose: かざってある.'],
      },
      {
        p: '〜ていく / 〜てくる', f: 'V-て + いく・くる',
        m: 'Do and go / do and come back; also change moving away into the future (いく) or toward now (くる).',
        ex: [['ちょっと 飲み物を 買って きます。', "I'll go and buy a drink (and come back)."], ['これから 寒く なって いきます。', "It's going to get colder from now on."]],
        q: ['さいきん、日本に 来る 外国人が ふえて（　）。', ['きました', 'いきました', 'おきました', 'しまいました'], 'A change up to now: てくる.'],
      },
    ],
  },
  {
    t: 'Giving and receiving',
    d: 'あげる: I/we give to others. くれる: others give to me/us. もらう: I receive (from someone: に or から). The same with actions: 〜てあげる, 〜てくれる, 〜てもらう.',
    pts: [
      {
        p: 'あげる / くれる / もらう', f: 'A は B に N を あげる · A が わたしに N を くれる · わたしは A に N を もらう',
        m: 'Give (away from me) / give (to me) / receive.',
        ex: [['友だちが わたしに 本を くれました。', 'My friend gave me a book.'], ['わたしは 先生に 辞書を もらいました。', 'I received a dictionary from my teacher.']],
        q: ['姉が わたしに セーターを（　）。', ['くれました', 'あげました', 'もらいました', 'やりました'], 'Someone gives to me: くれる.'],
        o: ['この とけいは ＃ です。', ['父', 'に', 'もらった', 'もの'], 2],
      },
      {
        p: '〜てあげる / 〜てくれる / 〜てもらう', f: 'V-て + あげる・くれる・もらう',
        m: 'Do for someone / someone does for me / I have someone do (I get it done).',
        ex: [['友だちが 駅まで 送って くれました。', 'My friend kindly took me to the station.'], ['母に 弁当を 作って もらいました。', 'My mother made me a lunch box.']],
        q: ['道に まよって いたら、知らない 人が 教えて（　）。', ['くれました', 'あげました', 'やりました', 'もらいました'], 'Someone did something for me: てくれる.'],
      },
    ],
  },
  {
    t: 'Passive and causative',
    pts: [
      {
        p: 'Passive 〜れる・られる', f: '書く → 書かれる, 食べる → 食べられる, する → される, 来る → こられる',
        m: 'Be done (by someone: に). Also "suffering passive": something bad happens to me (雨に ふられた).',
        ex: [['先生に ほめられました。', 'I was praised by my teacher.'], ['電車で 足を ふまれました。', 'Someone stepped on my foot on the train.']],
        q: ['この 寺は 三百年前に（　）。', ['たてられました', 'たてました', 'たてさせました', 'たちました'], 'Was built: passive たてられる.'],
      },
      {
        p: 'Causative 〜せる・させる / 〜させてください', f: '書く → 書かせる, 食べる → 食べさせる, する → させる, 来る → こさせる',
        m: 'Make / let someone do. 〜させてください: please let me do.',
        ex: [['母は 弟に 野菜を 食べさせました。', 'Mum made my brother eat vegetables.'], ['すみません、ちょっと 休ませて ください。', 'Excuse me, please let me rest a little.']],
        q: ['その 仕事は ぜひ わたしに（　）ください。', ['やらせて', 'やられて', 'やって', 'やらされて'], 'Please let me do it: 〜させてください.'],
      },
      {
        p: 'Causative-passive 〜させられる', f: '書く → 書かせられる (書かされる), 食べる → 食べさせられる',
        m: 'Be made to do (against your will).',
        ex: [['子どもの とき、母に ピアノを 練習させられました。', 'As a child I was made to practise the piano by my mother.']],
        q: ['ぶちょうに おそくまで（　）。', ['はたらかされた', 'はたらかせた', 'はたらかれた', 'はたらいた'], 'I was made to work: causative-passive.'],
      },
    ],
  },
  {
    t: 'Polite language (敬語)',
    d: '尊敬語 raises the other person\'s actions. 謙譲語 lowers your own actions.',
    pts: [
      {
        p: 'お〜になる / special honorific verbs', f: 'お + V-ます stem + になる · いらっしゃる, めしあがる, おっしゃる, ごらんになる, くださる',
        m: 'Honorific: what a customer, teacher or boss does.',
        ex: [['社長は もう お帰りに なりました。', 'The president has already gone home.'], ['先生は 何と おっしゃいましたか。', 'What did the teacher say?']],
        q: ['どうぞ、えんりょなく（　）ください。', ['めしあがって', 'いただいて', 'まいって', 'おめにかかって'], 'Inviting a guest to eat: めしあがる (honorific).'],
      },
      {
        p: 'お〜する / special humble verbs', f: 'お + V-ます stem + する · まいる, いただく, もうす, いたす, うかがう, はいけんする',
        m: 'Humble: what I do for someone above me.',
        ex: [['にもつを お持ちします。', 'Let me carry your bag.'], ['あした そちらに うかがいます。', "I'll visit you tomorrow."]],
        q: ['わたしは 田中と（　）。', ['もうします', 'おっしゃいます', 'いらっしゃいます', 'なさいます'], 'Saying your own name: もうします (humble).'],
      },
    ],
  },
  {
    t: 'Easy, too much, how to',
    pts: [
      {
        p: '〜やすい / 〜にくい', f: 'V-ます stem + やすい・にくい',
        m: 'Easy to do / hard to do.',
        ex: [['この ペンは 書きやすい。', 'This pen is easy to write with.'], ['先生の 字は 読みにくい。', "The teacher's handwriting is hard to read."]],
        q: ['この くつは かるくて、とても（　）です。', ['歩きやすい', '歩きにくい', '歩くやすい', '歩いてやすい'], 'Light shoes are easy to walk in: 歩きやすい.'],
      },
      {
        p: '〜すぎる', f: 'V-ます stem / adj stem + すぎる',
        m: 'Too much, over-.',
        ex: [['きのう 飲みすぎました。', 'I drank too much yesterday.'], ['この 問題は むずかしすぎる。', 'This question is too hard.']],
        q: ['この カレーは（　）て、食べられません。', ['からすぎ', 'からいすぎ', 'からくすぎ', 'からさすぎ'], 'い-adjective: drop い + すぎる: からすぎて.'],
      },
      {
        p: '〜方 / 〜さ', f: 'V-ます stem + 方 · い/な-adj stem + さ',
        m: '方: how to do, the way of doing. さ: turns an adjective into a noun (高さ: height).',
        ex: [['この 漢字の 読み方を 教えて ください。', 'Please tell me how to read this kanji.'], ['山の 高さは 三千メートルです。', 'The height of the mountain is 3,000 m.']],
        q: ['きっぷの 買い（　）が わかりません。', ['方', 'さ', 'こと', 'もの'], 'How to buy: 買い方.'],
      },
    ],
  },
  {
    t: 'Time: just did, about to, until',
    pts: [
      {
        p: '〜ところだ', f: 'V-dict + ところだ · V-ている + ところだ · V-た + ところだ',
        m: 'About to / in the middle of / just did (at this exact moment).',
        ex: [['今から 出かける ところです。', "I'm just about to go out."], ['今 ごはんを 食べて いる ところです。', "I'm in the middle of eating."]],
        q: ['A「もう しゅくだい した？」B「今 やって いる（　）だよ。」', ['ところ', 'ばかり', 'まま', 'はず'], 'In the middle of doing it right now: ているところ.'],
      },
      {
        p: '〜たばかり', f: 'V-た + ばかり',
        m: 'Have only just done (it feels recent, even if days ago).',
        ex: [['先月 日本に 来たばかりです。', 'I only came to Japan last month.']],
        q: ['買った（　）の かさを なくして しまった。', ['ばかり', 'ところ', 'まま', 'だけ'], 'Only just bought: たばかり.'],
      },
      {
        p: '〜間 / 〜間に', f: 'V-ている / N の + 間 (に)',
        m: '間: during the whole time. 間に: at some point during.',
        ex: [['夏休みの 間、ずっと 国に いました。', 'I was back home for the whole summer holiday.'], ['母が ねている 間に、そうじを した。', 'I cleaned while my mother was asleep.']],
        q: ['子どもが ねて いる（　）、本を 読みました。', ['間に', 'までに', 'うちで', 'ために'], 'At some point during the time: 間に.'],
      },
      {
        p: '〜まで / 〜までに', f: 'N / V-dict + まで・までに',
        m: 'まで: until (keep doing). までに: by (a deadline).',
        ex: [['五時まで 待ちます。', "I'll wait until five."], ['五時までに 来て ください。', 'Please come by five.']],
        q: ['レポートは 金曜日（　）出して ください。', ['までに', 'まで', 'から', 'に'], 'A deadline: までに.'],
      },
      {
        p: '〜ないで / 〜ずに', f: 'V-ない + で · V-ない (−ない) + ずに (する → せずに)',
        m: 'Without doing.',
        ex: [['あさごはんを 食べないで 学校へ 行った。', 'I went to school without eating breakfast.'], ['じしょを 使わずに 読みました。', 'I read it without using a dictionary.']],
        q: ['かさを 持た（　）出かけたら、雨に ふられた。', ['ずに', 'ないで', 'なくて', 'ず'], '持た + ずに: without taking.'],
      },
    ],
  },
  {
    t: 'Feelings, advice and orders',
    pts: [
      {
        p: '〜がる / 〜てほしい', f: 'adj stem + がる · V-て + ほしい',
        m: 'がる: (someone else) shows they feel. てほしい: I want someone to do.',
        ex: [['弟は 新しい ゲームを ほしがって います。', 'My little brother wants a new game.'], ['もっと ゆっくり 話して ほしい。', 'I want you to speak more slowly.']],
        q: ['子どもが ちゅうしゃを（　）。', ['こわがって います', 'こわいです', 'こわそうです', 'こわくて ほしい'], 'Someone else\'s feeling: こわがる.'],
      },
      {
        p: '〜たほうがいい / 〜ばいい', f: 'V-た + ほうがいい · V-ない + ほうがいい · V-ば + いい',
        m: 'You\'d better (advice) / you just need to, it would be good to.',
        ex: [['ねつが あるなら、休んだ ほうが いいですよ。', "If you have a fever, you'd better rest."], ['どう すれば いいですか。', 'What should I do?']],
        q: ['かぜの ときは、おふろに 入らない（　）。', ['ほうが いい', 'ば いい', 'ても いい', 'と いい'], 'Advice not to: V-ないほうがいい.'],
      },
      {
        p: '〜なさい / 〜な (don\'t!)', f: 'V-ます stem + なさい · V-dict + な',
        m: 'なさい: do it (parent, teacher). な: don\'t! (strong, on signs, from men).',
        ex: [['早く ねなさい。', 'Go to bed now.'], ['ここで およぐな。', "Don't swim here!"]],
        q: ['こうじちゅう。ここに 入る（　）。', ['な', 'なさい', 'ない', 'ね'], 'A strong prohibition on a sign: V-dict + な.'],
      },
    ],
  },
  {
    t: 'Only, just, not as … as',
    pts: [
      {
        p: '〜しか〜ない / 〜だけ', f: 'N + しか + negative · N + だけ',
        m: 'Only. しか always goes with a negative verb and sounds like "not more than".',
        ex: [['さいふに 百円しか ありません。', 'I only have 100 yen in my wallet.'], ['一つだけ 質問が あります。', 'I have just one question.']],
        q: ['この 店には ペンが 一本（　）ありませんでした。', ['しか', 'だけ', 'も', 'ほど'], 'しか with a negative verb.'],
      },
      {
        p: '〜ばかり', f: 'N + ばかり · V-て + ばかり いる',
        m: 'Nothing but, always (often a complaint).',
        ex: [['弟は ゲームばかり して いる。', 'My brother does nothing but play games.'], ['妹は ないて ばかり いる。', 'My little sister just keeps crying.']],
        q: ['あそんで（　）いないで、勉強しなさい。', ['ばかり', 'しか', 'だけ', 'ほど'], 'Doing nothing but: てばかりいる.'],
      },
      {
        p: '〜ほど〜ない', f: 'A は B ほど + negative',
        m: 'A is not as … as B.',
        ex: [['今年の 夏は きょねんほど あつくない。', "This summer isn't as hot as last year."]],
        q: ['わたしの 町は 東京（　）にぎやかじゃ ありません。', ['ほど', 'より', 'だけ', 'しか'], 'Not as lively as Tokyo: ほど〜ない.'],
      },
    ],
  },
  {
    t: 'Questions and quotes inside a sentence',
    pts: [
      {
        p: '〜か / 〜かどうか', f: 'question word … + か · plain form + かどうか',
        m: 'Embedded questions: "where he went", "whether or not".',
        ex: [['会議が 何時に はじまるか 知って いますか。', 'Do you know what time the meeting starts?'], ['あした 来られるか どうか、教えて ください。', 'Please tell me whether you can come tomorrow.']],
        q: ['この 答えが 正しい（　）、先生に 聞いて みます。', ['かどうか', 'か', 'のか', 'と'], 'Yes/no question inside a sentence: かどうか.'],
        o: ['パーティーに ＃ わかりません。', ['だれ', 'が', '来る', 'か'], 3],
      },
      {
        p: '〜と思う / 〜と言う', f: 'plain form + と思う・と言う',
        m: 'I think that / say that (a quote).',
        ex: [['あの 映画は おもしろいと 思います。', 'I think that film is interesting.'], ['田中さんは あした 休むと 言って いました。', 'Mr Tanaka said he will be off tomorrow.']],
        q: ['この 問題は かんたんだ（　）思います。', ['と', 'を', 'に', 'が'], 'Quoting a thought: と思う.'],
      },
    ],
  },
]

import type { GGroup } from './types'

// N3, part 3: conditions, わけ and こと, feelings, casual speech, states, connectors.
export const N3C: GGroup[] = [
  {
    t: 'If, even if, depending on',
    pts: [
      {
        p: '〜ば / 〜たら / 〜なら…のに', f: 'V-ば・V-たら・N なら + …のに',
        m: 'If only (it would have been good, but it didn\'t happen): regret or complaint.',
        ex: [['もっと 早く 言えば よかったのに。', 'If only you had said so earlier.'], ['時間が あれば 行けたのに。', 'If I had had time, I could have gone.']],
        q: ['もう 少し 安ければ 買った（　）。', ['のに', 'ので', 'から', 'のは'], 'It wasn\'t cheap, so I didn\'t buy it: …のに.'],
      },
      {
        p: '〜としたら / 〜としても / 〜にしても', f: 'plain form + としたら・としても · N / plain form + にしても',
        m: 'としたら: if we suppose that. としても: even if we suppose that. にしても: even if / even granting (a judgement still holds).',
        ex: [['もし 宝くじが 当たったと したら、何を したい？', 'Supposing you won the lottery, what would you want to do?'], ['いそがしいに しても、電話ぐらい できる だろう。', 'Even if you are busy, you can at least phone.']],
        q: ['今から 走った（　）、もう 間に合わないだろう。', ['としても', 'としたら', 'ところで', 'からには'], 'Even if we suppose we run, it\'s too late: としても.'],
      },
      {
        p: '(もし) 〜なら / もしも〜なら', f: 'plain form / N + なら',
        m: 'If (the case is that…). もしも: stronger "if by any chance".',
        ex: [['もしも 道に 迷ったら、この 番号に 電話して。', 'If by any chance you get lost, call this number.']],
        q: ['お酒を 飲む（　）、車の 運転は だめですよ。', ['なら', 'ても', 'のに', 'から'], 'If that\'s your plan, then…: なら.'],
      },
      {
        p: 'たとえ〜ても / どんなに〜ても', f: 'たとえ / どんなに + V-て・adj-くて + も',
        m: 'Even if / no matter how ….',
        ex: [['たとえ 反対されても、わたしは 行く。', "Even if they're against it, I'll go."], ['どんなに 練習しても、うまく ならない。', "No matter how much I practise, I don't get better."]],
        q: ['どんなに いそがしく（　）、毎日 日記を 書きます。', ['ても', 'たら', 'ば', 'ので'], 'No matter how busy: どんなに〜ても.'],
        o: ['たとえ ＃ あきらめない。', ['何度', '失敗', 'して', 'も'], 2],
      },
      {
        p: '〜からといって', f: 'plain form + からといって + negative',
        m: 'Just because … doesn\'t mean ….',
        ex: [['日本人だ からと いって、敬語が 上手だとは かぎらない。', "Just because someone is Japanese doesn't mean they're good at keigo."]],
        q: ['高い（　）、品質が いいとは かぎらない。', ['からといって', 'からには', 'ばかりに', 'としたら'], 'Just because it\'s expensive doesn\'t mean…: からといって.'],
      },
      {
        p: '〜といっても', f: 'plain form / N + といっても',
        m: 'Although I say …, it\'s not much (correcting what the listener might think).',
        ex: [['料理が できると いっても、カレーぐらいです。', 'I say I can cook, but only curry.']],
        q: ['休み（　）、一日だけです。', ['といっても', 'といえば', 'としたら', 'というより'], 'I have a holiday, but it\'s only one day: といっても.'],
      },
      {
        p: '〜ないこともない / 〜ないことはない', f: 'V-ない + こともない',
        m: 'It\'s not that I can\'t / don\'t (I could, a little): a weak "yes".',
        ex: [['さしみは 食べられない ことも ない。', "It's not that I can't eat sashimi."]],
        q: ['急げば、九時の 電車に 間に合わない（　）。', ['こともない', 'ことにする', 'ようにする', 'ものだ'], 'Possible if we hurry: ないこともない.'],
      },
      {
        p: '〜を問わず / 〜に応じて / 〜次第だ', f: 'N + を問わず・に応じて · N + 次第だ・次第で',
        m: 'を問わず: regardless of. に応じて: according to, in response to. 次第だ: depends on.',
        ex: [['この 仕事は 年齢を 問わず、だれでも 応募できます。', 'Anyone can apply for this job, regardless of age.'], ['料金は 時間に 応じて 変わります。', 'The fee changes according to the time.'], ['合格できるか どうかは あなたの 努力次第だ。', 'Whether you pass depends on your effort.']],
        q: ['この 大会には 男女（　）参加できます。', ['を問わず', 'に応じて', '次第で', 'に比べて'], 'Regardless of gender: を問わず.'],
      },
      {
        p: 'もしかすると〜かもしれない / かならずしも〜とは限らない', f: 'もしかすると … かもしれない · かならずしも … とは限らない',
        m: 'Possibly, maybe / not necessarily, not always.',
        ex: [['もしかすると、彼は もう 帰った かもしれない。', 'He might possibly have gone home already.'], ['高い ものが かならずしも いいとは 限らない。', 'Expensive things are not necessarily good.']],
        q: ['お金持ちが かならずしも 幸せだ（　）。', ['とは限らない', 'に違いない', 'に決まっている', 'はずだ'], 'かならずしも goes with とは限らない.'],
      },
    ],
  },
  {
    t: 'わけ and こと expressions',
    d: 'わけだ: no wonder. わけがない: impossible. わけではない: it\'s not that…. わけにはいかない: can\'t (for social or moral reasons). ことはない: no need to.',
    pts: [
      {
        p: '〜わけがない', f: 'plain form (な-adj + な, N + の) + わけがない',
        m: 'There\'s no way; impossible (strong denial).',
        ex: [['あんなに やさしい 人が うそを つく わけが ない。', 'There\'s no way someone that kind would lie.']],
        q: ['一度も 練習して いないのだから、上手に できる（　）。', ['わけがない', 'わけだ', 'わけではない', 'ことになる'], 'Impossible: わけがない.'],
      },
      {
        p: '〜わけではない', f: 'plain form + わけではない',
        m: 'It doesn\'t mean that, it\'s not that (partial denial).',
        ex: [['きらいな わけでは ないが、あまり 食べない。', "It's not that I dislike it, I just don't eat it much."]],
        q: ['日本に 住んで いても、みんな 日本語が 話せる（　）。', ['わけではない', 'わけがない', 'わけだ', 'ことはない'], 'Not everyone (partial denial): わけではない.'],
      },
      {
        p: '〜わけにはいかない', f: 'V-dict + わけにはいかない · V-ない + わけにはいかない (must)',
        m: 'Can\'t (because of duty, morals, the situation). V-ない わけにはいかない: have no choice but to.',
        ex: [['明日は 試験だから、遊んで いる わけには いかない。', "There's an exam tomorrow, so I can't be playing around."], ['先生に たのまれたから、行かない わけには いかない。', 'My teacher asked me, so I have to go.']],
        q: ['大切な 会議なので、休む（　）。', ['わけにはいかない', 'わけがない', 'わけではない', 'ことはない'], 'Can\'t, because it\'s an important meeting: わけにはいかない.'],
        o: ['友だちとの ＃ いかない。', ['約束', 'だから', 'やぶる', 'わけには'], 2],
      },
      {
        p: '〜ことはない', f: 'V-dict + ことはない',
        m: 'There\'s no need to.',
        ex: [['たいした けがでは ないから、心配する ことは ない。', "It's not a serious injury, so there's no need to worry."]],
        q: ['電話で 聞けば いいから、わざわざ 行く（　）。', ['ことはない', 'わけはない', 'ことにする', 'ものだ'], 'No need to go all the way: ことはない.'],
      },
      {
        p: '〜ということだ / 〜ことだ / 〜ことか', f: 'plain form + ということだ · V-dict / V-ない + ことだ · question word … + ことか',
        m: 'ということだ: I hear that / that means. ことだ: you should (advice). ことか: how (very) …! (strong feeling).',
        ex: [['かぜを 治すには、よく 寝る ことだ。', 'To get over a cold, you should sleep well.'], ['合格の 知らせを どんなに 待った ことか。', 'How I waited for news that I had passed!']],
        q: ['日本語が 上手に なりたいなら、毎日 話す（　）。', ['ことだ', 'ことか', 'ものか', 'わけか'], 'Advice: ことだ.'],
      },
      {
        p: '〜のではないだろうか', f: 'plain form (な-adj / N + な) + のではないだろうか',
        m: 'Isn\'t it the case that…? I think perhaps… (a soft opinion).',
        ex: [['この 計画は 少し むずかしいのでは ないだろうか。', "Isn't this plan a little difficult, perhaps?"]],
        q: ['もっと 早く 出発した ほうが いいの（　）。', ['ではないだろうか', 'ではない', 'だろう', 'かもしれない'], 'A soft opinion: のではないだろうか.'],
      },
      {
        p: '〜しかない / 〜おそれがある', f: 'V-dict + しかない · V-dict / N の + おそれがある',
        m: 'しかない: have no choice but to. おそれがある: there is a risk that (something bad: news, warnings).',
        ex: [['終電が 出たので、タクシーで 帰る しかない。', 'The last train has gone, so I have no choice but to take a taxi.'], ['大雨で 川の 水が あふれる おそれが ある。', 'There is a risk the river will overflow in the heavy rain.']],
        q: ['台風が 近づいて いるため、明日は 電車が 止まる（　）。', ['おそれがある', 'しかない', 'わけだ', 'ことにする'], 'Warning of a bad possibility: おそれがある.'],
      },
    ],
  },
  {
    t: 'Wishes, feelings, attitudes',
    pts: [
      {
        p: '〜てほしい / 〜てもらいたい', f: 'V-て + ほしい・もらいたい · V-ないで + ほしい',
        m: 'I want (someone) to do / not to do.',
        ex: [['もう 少し 静かに して ほしい。', 'I wish you would be a little quieter.'], ['この 本を ぜひ 読んで もらいたい。', 'I really want you to read this book.']],
        q: ['図書館では 大きな 声で 話さないで（　）。', ['ほしい', 'あげたい', 'たい', 'くれる'], 'I want you not to: ないでほしい.'],
      },
      {
        p: '〜がる / 〜ほしがる / 〜たがる', f: 'adj stem + がる · N を ほしがる · V-ます stem + たがる',
        m: 'Shows (someone else\'s) feeling or wish.',
        ex: [['妹は ねこを ほしがって いる。', 'My little sister wants a cat.'], ['子どもは 何でも やりたがる。', 'Children want to do everything.']],
        q: ['息子は 医者に なり（　）。', ['たがって いる', 'たい', 'ほしい', 'がる'], 'Someone else\'s wish: たがっている.'],
      },
      {
        p: '〜ふりをする', f: 'plain form (な-adj + な, N + の) + ふりをする',
        m: 'Pretend to.',
        ex: [['弟は ねて いる ふりを して いた。', 'My brother was pretending to be asleep.']],
        q: ['話しかけられたくないので、聞こえない（　）を した。', ['ふり', 'ため', 'はず', 'ところ'], 'Pretended not to hear: ふりをした.'],
      },
      {
        p: '〜といい(のに)なあ / 〜ばよかった / 〜かな(あ)', f: 'V-dict + といいなあ · V-ば + よかった(のに) · plain form + かな',
        m: 'といいなあ: I hope. ばよかった: I should have (regret). よかったのに: you should have (it\'s a pity). かな: I wonder.',
        ex: [['明日 晴れると いいなあ。', 'I hope it\'s sunny tomorrow.'], ['かさを 持って くれば よかった。', 'I should have brought an umbrella.']],
        q: ['もっと 勉強して おけ（　）。', ['ば よかった', 'と いい', 'かな', 'ても いい'], 'Regret about the past: ばよかった.'],
      },
      {
        p: '〜づらい', f: 'V-ます stem + づらい',
        m: 'Hard to do (because it\'s physically painful or emotionally awkward).',
        n: 'にくい is more general (the thing is hard by nature). づらい is about how the person feels.',
        ex: [['この くつは 足が いたくて 歩きづらい。', 'These shoes hurt, so they\'re hard to walk in.'], ['先輩には 言いづらい。', "It's hard to say to my senior."]],
        q: ['友だちに お金を 貸して と 言い（　）。', ['づらい', 'がち', 'っぽい', 'かけ'], 'Emotionally awkward to say: 言いづらい.'],
      },
      {
        p: '〜くせに', f: 'plain form (な-adj + な, N + の) + くせに',
        m: 'Even though (criticising someone): he knows, yet ….',
        ex: [['知って いる くせに、教えて くれない。', "He knows, yet he won't tell me."]],
        q: ['自分は 何も しない（　）、文句ばかり 言う。', ['くせに', 'おかげで', 'わりに', 'ついでに'], 'Criticising: くせに.'],
      },
      {
        p: '〜に決まっている', f: 'plain form / N + に決まっている',
        m: 'Definitely, surely (the speaker\'s strong conviction).',
        ex: [['そんな 話、うそに 決まって いる。', "That story is surely a lie."]],
        q: ['毎日 遊んで ばかり いたら、試験に 落ちる（　）。', ['に決まっている', 'わけではない', 'ことはない', 'とは限らない'], 'Strong conviction: に決まっている.'],
      },
    ],
  },
  {
    t: 'Saying, quoting and casual speech',
    pts: [
      {
        p: '〜という N / 〜というのは / 〜というの', f: 'N1 という N2 · N + というのは … ことだ',
        m: 'という: called, named; the content of (という話). というのは: what … means is.',
        ex: [['「さくら」と いう 店を 知って いますか。', 'Do you know a shop called "Sakura"?'], ['「JLPT」と いうのは 日本語能力試験の ことです。', '"JLPT" means the Japanese Language Proficiency Test.']],
        q: ['田中さんが 結婚する（　）話を 聞いた。', ['という', 'として', 'といえば', 'とって'], 'The content of the story: という.'],
        o: ['「ちこく」 ＃ ことです。', ['という', 'のは', '時間に', 'おくれる'], 1],
      },
      {
        p: '〜というより / 〜というと', f: 'N / plain form + というより',
        m: 'Rather than (A, it\'s more like B).',
        ex: [['今日は すずしい と いうより 寒い。', "Today it's more cold than cool."]],
        q: ['彼は 友だち（　）、家族の ような 存在だ。', ['というより', 'といっても', 'といえば', 'としたら'], 'More like family than a friend: というより.'],
      },
      {
        p: '〜っけ / 〜って / 〜(んだ)って / 〜もん', f: 'plain form + っけ · plain form + って · plain form + もん',
        m: 'っけ: what was it again? (checking a memory). って: casual と / は / they say. もん: because (casual excuse).',
        ex: [['会議は 何時から だっけ？', 'What time was the meeting again?'], ['田中さん、来週 引っ越すんだって。', 'I heard Tanaka is moving next week.'], ['だって、知らなかったんだ もん。', 'Well, I didn\'t know!']],
        q: ['あの 人の 名前、何（　）？', ['だっけ', 'だって', 'だもん', 'なんか'], 'Trying to remember: っけ.'],
      },
      {
        p: '〜ごらん / 〜ように言う / 〜と言われる', f: 'V-て + ごらん · V-dict / V-ない + ように言う',
        m: 'ごらん: try and see (to a child or junior). ように言う: tell someone to. と言われる: be told; it is said that.',
        ex: [['ちょっと この 本を 読んで ごらん。', 'Have a read of this book.'], ['この 寺は 日本で 一番 古いと 言われて いる。', 'This temple is said to be the oldest in Japan.']],
        q: ['母に、早く 帰る（　）言われた。', ['ように', 'ために', 'ことに', 'そうに'], 'Reporting an order: ように言われた.'],
      },
      {
        p: '〜ないと / 〜なくちゃ / 〜ちゃう / 〜とく', f: 'なければ → ないと・なくちゃ · てしまう → ちゃう・じゃう · ておく → とく・どく',
        m: 'Casual spoken forms: must / end up doing / do in advance.',
        ex: [['もう 行かなくちゃ。', 'I have to go now.'], ['ケーキ、全部 食べちゃった。', 'I ate all the cake.'], ['ビール、冷やしとくね。', "I'll put the beer in to chill."]],
        q: ['あしたは テストだから、勉強し（　）。', ['なくちゃ', 'ちゃう', 'とく', 'てる'], 'Must study: なくちゃ.'],
      },
      {
        p: '〜み / 〜さ / 〜こと / 〜の (making nouns)', f: 'い-adj stem + み・さ · な-adj + さ · V-dict + こと・の',
        m: 'Turn adjectives and verbs into nouns. さ: degree (高さ). み: a feeling or quality (楽しみ, 悲しみ). こと / の: the act of.',
        ex: [['旅行を 楽しみに して います。', "I'm looking forward to the trip."], ['ピアノを ひくのが 好きです。', 'I like playing the piano.']],
        q: ['この 川の 深（　）は 三メートルです。', ['さ', 'み', 'こと', 'の'], 'A measurable degree: 深さ.'],
      },
      {
        p: 'Passive of general facts 〜れている / 〜たりして', f: 'V-passive + ている · V-た + りして',
        m: 'れている: is (widely) done (世界中で 読まれている). たりして: casual "maybe…!" (joking guess).',
        ex: [['この 歌は 多くの 人に 愛されて いる。', 'This song is loved by many people.'], ['あの 二人、つきあって たりして。', "Maybe those two are going out!"]],
        q: ['この 本は 世界中で（　）いる。', ['読まれて', '読ませて', '読んで', '読めて'], 'Widely read: passive 読まれている.'],
      },
    ],
  },
  {
    t: 'States: as it is, left on, only',
    pts: [
      {
        p: '〜まま / 〜っぱなし', f: 'V-た / adj / N の + まま · V-ます stem + っぱなし',
        m: 'まま: unchanged, as it is. っぱなし: left that way (and it\'s bad), or continuously.',
        ex: [['くつを はいた まま 入らないで ください。', 'Please don\'t come in with your shoes on.'], ['電気を つけっぱなしで 寝て しまった。', 'I fell asleep with the light left on.']],
        q: ['まどを あけた（　）出かけて しまった。', ['まま', 'ばかり', 'ところ', 'しだい'], 'Left unchanged: たまま.'],
      },
      {
        p: '〜きり / 〜きりだ', f: 'V-た + きり · N + きり',
        m: 'Since (that one time) and not again; only (二人きり).',
        ex: [['彼とは 去年 会った きりだ。', "I've only met him once, last year."], ['二人きりで 話したい。', 'I want to talk with just the two of us.']],
        q: ['息子は 朝 出かけた（　）、まだ 帰って こない。', ['きり', 'まま', 'ばかり', 'ほど'], 'Left once and not come back: たきり.'],
      },
      {
        p: '〜ずに', f: 'V-ない (−ない) + ずに (する → せずに)',
        m: 'Without doing (written version of ないで).',
        ex: [['朝ごはんを 食べずに 出かけた。', 'I went out without eating breakfast.']],
        q: ['だれにも 相談（　）、一人で 決めた。', ['せずに', 'しずに', 'さずに', 'するずに'], 'する → せずに.'],
      },
      {
        p: '〜とおり(に) / 〜どおり(に)', f: 'V-dict / V-た / N の + とおり · N + どおり',
        m: 'Exactly as, in the same way as.',
        ex: [['説明書の とおりに 組み立てて ください。', 'Please assemble it exactly as the manual says.'], ['計画どおりに 進んで いる。', "It's going according to plan."]],
        q: ['先生が 言った（　）に やって みた。', ['とおり', 'まま', 'ほど', 'ばかり'], 'Exactly as the teacher said: たとおりに.'],
      },
      {
        p: '〜を通して / 〜を通じて', f: 'N + を通して・を通じて',
        m: 'Through (a means or a person); throughout (a period).',
        ex: [['友だちを 通して 彼と 知り合った。', 'I got to know him through a friend.'], ['この 島は 一年を 通じて 暖かい。', 'This island is warm all year round.']],
        q: ['インターネット（　）、世界中の 人と 話せる。', ['を通して', 'をはじめ', 'をもとに', 'を問わず'], 'By means of the internet: を通して.'],
      },
    ],
  },
  {
    t: 'Adverbs and connectors',
    d: 'けっして / まったく / めったに / ちっとも all go with a negative. Connectors join two sentences: ところが (but, unexpectedly), ところで (by the way), それとも (or, in questions), そのうえ (what\'s more).',
    pts: [
      {
        p: 'けっして / まったく / めったに / ちっとも + negative', f: 'adverb + V-ない',
        m: 'けっして: never (strong promise). まったく: not at all. めったに: rarely. ちっとも: not at all (casual).',
        ex: [['この ことは けっして だれにも 言いません。', "I'll never tell anyone this."], ['父は めったに 怒らない。', 'My father rarely gets angry.']],
        q: ['この 店は 安いので、（　）すいて いない。', ['めったに', 'よく', 'ときどき', 'いつも'], 'Rarely empty: めったに + negative.'],
      },
      {
        p: 'それと / それとも / そのうえ', f: 'sentence。それと / それとも / そのうえ、sentence',
        m: 'それと: and also (adding). それとも: or (choosing, in questions). そのうえ: on top of that.',
        ex: [['コーヒーに しますか。それとも 紅茶に しますか。', 'Would you like coffee, or tea?'], ['この 部屋は 広い。そのうえ 駅に 近い。', "This flat is spacious. What's more, it's near the station."]],
        q: ['電車で 行きますか。（　）バスで 行きますか。', ['それとも', 'そのうえ', 'それと', 'ところで'], 'Choosing in a question: それとも.'],
      },
      {
        p: 'だけど / ですから / ところが / ところで', f: 'sentence。connector、sentence',
        m: 'だけど: but (casual). ですから: so, therefore. ところが: however (an unexpected result). ところで: by the way (changing the topic).',
        ex: [['天気予報では 晴れだった。ところが、午後から 雨に なった。', 'The forecast said sunny. However, it rained from the afternoon.'], ['ところで、来週の 会議は 何時からですか。', "By the way, what time is next week's meeting?"]],
        q: ['急いで 駅へ 行った。（　）、電車は もう 出た あとだった。', ['ところが', 'ところで', 'それとも', 'ですから'], 'An unexpected result: ところが.'],
      },
    ],
  },
]

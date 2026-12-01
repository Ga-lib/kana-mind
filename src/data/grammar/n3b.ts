import type { GGroup } from './types'

// N3, part 2: topics and relations, appearance, degree and comparison.
export const N3B: GGroup[] = [
  {
    t: 'About, for, as, toward',
    d: 'について / に関して: about (a topic). にとって: from the standpoint of (for me, it is…). として: in the role of. に対して: toward (a person), or in contrast to.',
    pts: [
      {
        p: '〜について / 〜に関して', f: 'N + について・に関して (N に関する N)',
        m: 'About, concerning. に関して is more formal.',
        ex: [['日本の 歴史に ついて 調べて います。', "I'm researching Japanese history."], ['この 件に 関して、ご質問は ありますか。', 'Do you have any questions regarding this matter?']],
        q: ['環境問題（　）レポートを 書いた。', ['について', 'にとって', 'に対して', 'として'], 'Writing about a topic: について.'],
      },
      {
        p: '〜にとって', f: 'N + にとって',
        m: 'For, from the point of view of (followed by a judgement: important, difficult…).',
        n: 'Not for actions done for someone: ×母にとって 料理を 作る (use 母の ために).',
        ex: [['わたしに とって、家族が 一番 大切です。', 'For me, family is the most important thing.']],
        q: ['この 仕事は 新人（　）少し むずかしい だろう。', ['にとって', 'について', 'に対して', 'によって'], 'A judgement from someone\'s standpoint: にとって.'],
        o: ['子どもに ＃ 遊ぶ ことです。', ['とって', '一番', '大切な', 'ことは'], 1],
      },
      {
        p: '〜として', f: 'N + として',
        m: 'As, in the role / capacity of.',
        ex: [['彼は 通訳と して この 会社で 働いて いる。', 'He works at this company as an interpreter.']],
        q: ['留学生（　）日本に 来て、もう 三年に なる。', ['として', 'にとって', 'によって', 'において'], 'In the role of a student: として.'],
      },
      {
        p: '〜に対して', f: 'N + に対して · plain form + のに対して',
        m: 'Toward, to (an attitude toward a person); or in contrast to.',
        ex: [['お客様に 対して 失礼な ことを 言っては いけない。', "You mustn't say rude things to customers."], ['姉は 背が 高いのに 対して、妹は 低い。', 'The older sister is tall, whereas the younger is short.']],
        q: ['先生の 質問（　）、学生は だれも 答えなかった。', ['に対して', 'にとって', 'について', 'として'], 'A response directed at the question: に対して.'],
      },
      {
        p: '〜において / 〜における', f: 'N + において (N における N)',
        m: 'In, at (a place, time, field: formal version of で).',
        ex: [['会議は 第一会議室に おいて 行われます。', 'The meeting will be held in Meeting Room 1.']],
        q: ['この 研究は 医学（　）大きな 意味を 持つ。', ['において', 'に対して', 'について', 'に比べて'], 'Formal "in (a field)": において.'],
      },
      {
        p: '〜をはじめ / 〜を中心に / 〜をもとに', f: 'N + をはじめ・を中心に・をもとに',
        m: 'をはじめ: starting with, including (the main example). を中心に: centred on. をもとに: based on.',
        ex: [['東京を はじめ、大きな 都市では 家賃が 高い。', 'Rent is high in big cities, Tokyo first among them.'], ['この 映画は 本当の 話を もとに 作られた。', 'This film was made based on a true story.']],
        q: ['この ドラマは 若者（　）人気が ある。', ['を中心に', 'をもとに', 'をはじめ', 'において'], 'Popular centred on young people: を中心に.'],
      },
      {
        p: '〜といえば / 〜というと', f: 'N + といえば・というと',
        m: 'Speaking of, when you think of… (the first thing that comes to mind).',
        ex: [['日本の 料理と いえば、やはり すしだろう。', 'When you think of Japanese food, it has to be sushi.']],
        q: ['夏（　）、やっぱり 花火ですね。', ['といえば', 'といっても', 'としたら', 'というより'], 'The first thing that comes to mind: といえば.'],
      },
      {
        p: '〜から〜にかけて / 〜まで', f: 'N1 から N2 にかけて',
        m: 'From around A to around B (a rough span of time or place). から〜まで is exact.',
        ex: [['今夜から 明日の 朝に かけて 雪が 降るでしょう。', 'Snow is expected from tonight through tomorrow morning.']],
        q: ['九州から 四国（　）、大雨に なる でしょう。', ['にかけて', 'までに', 'について', 'によって'], 'A rough span: から〜にかけて.'],
      },
      {
        p: '〜によると / 〜によれば / 〜によって', f: 'N + によると・によれば (+ そうだ / らしい) · N + によって',
        m: 'によると / によれば: according to (a source). によって: by (who made it), depending on, by means of.',
        ex: [['ニュースに よると、台風が 来るそうだ。', 'According to the news, a typhoon is coming.'], ['この 寺は 有名な 大工に よって 建てられた。', 'This temple was built by a famous carpenter.'], ['国に よって 習慣が ちがう。', 'Customs differ from country to country.']],
        q: ['人（　）考え方は ちがう。', ['によって', 'によると', 'にとって', 'について'], 'It differs depending on the person: によって.'],
        o: ['天気予報 ＃ そうだ。', ['に', 'よると', '明日は', '雪が降る'], 1],
      },
    ],
  },
  {
    t: 'Seems, looks like, -ish',
    d: 'ようだ: your judgement. らしい: what you heard, or "typical of". っぽい: casual, "-ish, tends to". みたいだ: casual ようだ. かのようだ: as if (but it isn\'t).',
    pts: [
      {
        p: '〜ようだ / 〜みたいだ / まるで〜ようだ', f: 'plain form (な-adj + な, N + の) + ようだ · まるで + … + ようだ・みたいだ',
        m: 'It seems (judgement); like (comparison). まるで: just like (strong comparison).',
        ex: [['部屋に だれか いる ようだ。', 'It seems someone is in the room.'], ['まるで ゆめを 見て いる ようだ。', "It's just like a dream."]],
        q: ['彼女は まるで 人形（　）きれいだ。', ['のように', 'らしく', 'っぽく', 'そうに'], 'Comparison: N の ように.'],
      },
      {
        p: '〜らしい', f: 'plain form (な-adj / N without だ) + らしい · N + らしい',
        m: 'Apparently (heard); N らしい: typical, just like an N should be.',
        ex: [['田中さんは 来月 結婚する らしい。', 'Apparently Tanaka is getting married next month.'], ['今日は 本当に 秋らしい 天気だ。', "Today is real autumn weather."]],
        q: ['泣かないで。男（　）しなさい。', ['らしく', 'っぽく', 'ように', 'みたいに'], 'Act like a (real) man: 男らしく.'],
      },
      {
        p: '〜っぽい', f: 'N / V-ます stem / い-adj stem + っぽい',
        m: '-ish, looks like (often negative); tends to (わすれっぽい).',
        ex: [['この 服は 子どもっぽい。', 'These clothes look childish.'], ['年を とって、わすれっぽく なった。', "I've become forgetful with age."]],
        q: ['あの 人は おこり（　）から、気を つけて。', ['っぽい', 'らしい', 'そうだ', 'ようだ'], 'Tends to get angry: おこりっぽい.'],
      },
      {
        p: '〜かのようだ', f: 'plain form (な-adj である, N である) + かのようだ・かのように',
        m: 'As if (though in fact it is not).',
        ex: [['彼は 何も 知らない かのような 顔を して いた。', 'He looked as if he knew nothing.']],
        q: ['今日は 三月なのに、まるで 夏が 来た（　）暑さだ。', ['かのような', 'らしい', 'っぽい', 'そうな'], 'As if summer had come (it hasn\'t): かのような.'],
      },
      {
        p: '〜がする', f: 'N (声, 音, におい, 味, 気) + がする',
        m: 'Sense something: hear a voice / sound, smell, taste; have a feeling (気がする).',
        ex: [['となりの 部屋から 変な 音が する。', "There's a strange noise from the next room."], ['どこかで 会った ような 気が する。', 'I feel as if I\'ve met you somewhere.']],
        q: ['台所から いい におい（　）。', ['が する', 'を する', 'に なる', 'が ある'], 'Sensing a smell: においがする.'],
      },
      {
        p: '〜気味 / 〜がち / 〜だらけ', f: 'N / V-ます stem + 気味・がち · N + だらけ',
        m: '気味: a touch of, slightly (かぜ気味). がち: tends to (bad habits: 休みがち). だらけ: covered in, full of (bad things: どろだらけ, まちがいだらけ).',
        ex: [['少し かぜ気味なので、早く 寝ます。', "I've got a bit of a cold, so I'll go to bed early."], ['冬は 運動不足に なりがちだ。', 'In winter we tend not to get enough exercise.'], ['子どもが どろだらけで 帰って きた。', 'The child came home covered in mud.']],
        q: ['この 作文は まちがい（　）だ。', ['だらけ', '気味', 'がち', 'っぽい'], 'Full of mistakes: まちがいだらけ.'],
      },
      {
        p: '〜なさそうだ / 〜そうもない / 〜そうにない', f: 'ない → なさそう · いい → よさそう · V-ます stem + そうもない',
        m: 'なさそうだ: doesn\'t look like. そうもない: is unlikely to, doesn\'t look like it will happen.',
        ex: [['この 仕事は 今日中に 終わり そうも ない。', "This job doesn't look like it'll be done today."], ['あの 人は お金が なさそうだ。', "He doesn't seem to have money."]],
        q: ['この 雨は しばらく やみ（　）。', ['そうもない', 'なさそうだ', 'そうだった', 'らしくない'], 'Unlikely to stop: やみそうもない.'],
      },
    ],
  },
  {
    t: 'How much: degree and comparison',
    pts: [
      {
        p: '〜ほど / 〜くらい・ぐらい', f: 'V-dict / adj / N + ほど・くらい',
        m: 'To the extent that, so … that. くらい also: at least, the minimum (それくらい 自分で しなさい).',
        ex: [['声が 出なく なる ほど 笑った。', 'I laughed so hard I lost my voice.'], ['あいさつ くらい ちゃんと しなさい。', 'At least say hello properly.']],
        q: ['なみだが 出る（　）うれしかった。', ['ほど', 'ばかり', 'だけ', 'しか'], 'So happy that tears came: ほど.'],
      },
      {
        p: '〜ほど…はない / 〜くらい…はない', f: 'N + ほど + adj + N + はない',
        m: 'Nothing is as … as N (N is the most).',
        ex: [['母の 料理ほど おいしい ものは ない。', "Nothing is as delicious as my mother's cooking."]],
        q: ['かぞく（　）大切な ものは ない。', ['ほど', 'より', 'だけ', 'しか'], 'Nothing is as important as: ほど…はない.'],
        o: ['この 町で ＃ ない。', ['あの', '店ほど', '安い', '店は'], 1],
      },
      {
        p: '〜くらいなら', f: 'V-dict + くらいなら',
        m: 'If it comes to (doing that bad thing), I\'d rather ….',
        ex: [['あの 人に あやまる くらいなら、死んだ ほうが ましだ。', "I'd rather die than apologise to him."]],
        q: ['まずい 料理を 食べる（　）、何も 食べない ほうが いい。', ['くらいなら', 'ほどなら', 'からには', 'ばかりに'], 'I\'d rather not than do that: くらいなら.'],
      },
      {
        p: '〜ばかり / 〜ばかりか / 〜はもちろん', f: 'N + ばかり · plain form / N + ばかりか · N + はもちろん',
        m: 'ばかり: nothing but. ばかりか: not only … but also (often surprising). はもちろん: … of course, and also ….',
        ex: [['彼は 漢字ばかりか、敬語も 完ぺきだ。', 'Not only kanji, even his keigo is perfect.'], ['この 店は 味は もちろん、サービスも いい。', 'The food here is good of course, and the service too.']],
        q: ['この 歌は 子ども（　）、大人にも 人気が ある。', ['はもちろん', 'ばかりに', 'くせに', 'だけしか'], 'Children, of course, and adults too: はもちろん.'],
      },
      {
        p: '〜だけしか / 〜さえ / 〜こそ', f: 'N + だけしか + negative · N + さえ · N + こそ',
        m: 'だけしか: only (strong). さえ: even (an extreme example). こそ: precisely, this is the one (emphasis).',
        ex: [['ひらがなさえ 書けない。', "He can't even write hiragana."], ['今年こそ 合格するぞ。', 'This year, for sure, I\'ll pass.']],
        q: ['いそがしくて、ごはんを 食べる 時間（　）ない。', ['さえ', 'こそ', 'ほど', 'まで'], 'Not even time to eat: さえ.'],
      },
      {
        p: '〜さえ…ば', f: 'N + さえ + V-ば · V-ます stem + さえ すれば',
        m: 'If only, as long as (that one thing is enough).',
        ex: [['この 薬さえ 飲めば、すぐ 治ります。', "As long as you take this medicine, you'll soon get better."]],
        q: ['時間（　）あれば、もっと 旅行したい。', ['さえ', 'こそ', 'まで', 'だけしか'], 'If only I had time: さえ〜ば.'],
        o: ['あなたが ＃ わたしは しあわせです。', ['そばに', 'い', 'さえ', 'すれば'], 2],
      },
      {
        p: '〜に比べて / 〜一方(で)', f: 'N + に比べて · plain form + 一方(で)',
        m: 'に比べて: compared with. 一方で: on the other hand, while (two sides).',
        ex: [['去年に 比べて、今年は 雨が 多い。', "Compared with last year, there's more rain this year."], ['都会は 便利な 一方で、家賃が 高い。', 'Cities are convenient, but on the other hand the rent is high.']],
        q: ['兄（　）、弟は 背が 高い。', ['に比べて', 'に対して', 'について', 'によって'], 'Comparing the two: に比べて.'],
      },
      {
        p: '〜かわりに / 〜にかわって', f: 'V-dict / N の + かわりに · N + にかわって',
        m: 'かわりに: instead of; in exchange for. にかわって: on behalf of, replacing.',
        ex: [['英語を 教える かわりに、日本語を 教えて もらった。', 'In exchange for teaching English, I was taught Japanese.'], ['社長に かわって、わたしが ごあいさつ します。', 'I will greet you on behalf of the president.']],
        q: ['病気の 父（　）、わたしが 会議に 出た。', ['にかわって', 'について', 'にとって', 'として'], 'On behalf of / replacing my father: にかわって.'],
      },
      {
        p: '〜わりに(は)', f: 'plain form (な-adj + な, N + の) + わりに',
        m: 'Considering, for (better or worse than expected).',
        ex: [['この 店は 安い わりに おいしい。', "This place is tasty, considering how cheap it is."]],
        q: ['よく 勉強した（　）、点数が 低かった。', ['わりに', 'ばかりに', 'おかげで', 'とたん'], 'Lower than expected considering the effort: わりに.'],
      },
      {
        p: '〜なんか / 〜なんて / 〜など', f: 'N + なんか・なんて・など',
        m: 'Things like; looking down on it ("something like that"); surprise (なんて: how…!).',
        ex: [['わたしなんか まだ まだです。', "Someone like me still has a long way to go."], ['彼が うそを つく なんて 信じられない。', "I can't believe he would lie."]],
        q: ['あんな 人の 言う こと（　）、気に しなくて いい。', ['なんか', 'こそ', 'さえ', 'ほど'], 'Looking down on it: なんか.'],
      },
      {
        p: 'たいして〜ない', f: 'たいして + adj / V (negative)',
        m: 'Not very, not particularly.',
        ex: [['この 映画は たいして おもしろく なかった。', "This film wasn't particularly interesting."]],
        q: ['試験は たいして（　）。', ['むずかしくなかった', 'むずかしかった', 'むずかしそうだ', 'むずかしすぎた'], 'たいして goes with a negative.'],
      },
    ],
  },
]

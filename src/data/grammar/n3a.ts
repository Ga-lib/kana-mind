import type { GGroup } from './types'

// N3, part 1: plans and duty, change, time.
export const N3A: GGroup[] = [
  {
    t: 'Intending, trying, deciding',
    d: 'つもり: your intention. ようとする: try / be about to. ことにする: you decide; ことになる: it is decided. ことにしている / ことになっている: a habit you keep / a rule.',
    pts: [
      {
        p: '〜つもり / 〜つもりだった', f: 'V-dict / V-ない + つもり · V-た / adj / N の + つもり',
        m: 'Intend to; V-た / adj + つもり: believe you did / are (when it isn\'t really so). つもりだった: I meant to (but didn\'t).',
        ex: [['かぎを かけた つもりだったが、あいて いた。', 'I thought I had locked it, but it was open.'], ['彼は 自分では 若い つもりで いる。', 'He thinks of himself as young.']],
        q: ['ちゃんと 説明した（　）だったが、だれも わかって いなかった。', ['つもり', 'はず', 'よう', 'ところ'], 'I believed I had explained it (but no one understood): たつもり.'],
        o: ['今日は 早く ＃ 、また おそく なって しまった。', ['帰る', 'つもり', 'だった', 'のに'], 1],
      },
      {
        p: '〜ようとする / 〜ようとしない / 〜ようと思う', f: 'V-volitional (書こう, 食べよう) + とする・としない・と思う',
        m: 'ようとする: try to / be just about to. ようとしない: won\'t (refuses to). ようと思う: I\'m thinking of doing.',
        ex: [['家を 出ようと したら、電話が なった。', 'Just as I was about to leave, the phone rang.'], ['子どもが 薬を 飲もうと しない。', 'My child refuses to take the medicine.']],
        q: ['何度 聞いても、彼は 本当の ことを 話そうと（　）。', ['しない', 'する', '思う', 'なる'], 'He refuses to tell: ようとしない.'],
        o: ['バスに ＃ ドアが しまって しまった。', ['乗ろう', 'と', 'した', 'とき'], 2],
      },
      {
        p: '〜ことにする / 〜ことにしている', f: 'V-dict / V-ない + ことにする',
        m: 'Decide to (your own decision). ことにしている: a rule you keep for yourself.',
        ex: [['健康の ために、毎朝 歩く ことに した。', 'I decided to walk every morning for my health.'], ['夜 十時 以降は 何も 食べない ことに して いる。', "I make it a rule not to eat anything after 10 p.m."]],
        q: ['よく 考えて、留学する（　）。', ['ことに しました', 'ことに なりました', 'ように なりました', 'ことが あります'], 'My own decision after thinking: ことにする.'],
      },
      {
        p: '〜ことになる / 〜ことになっている', f: 'V-dict / V-ない + ことになる',
        m: 'It has been decided (by others / by circumstances). ことになっている: it\'s the rule, it\'s arranged.',
        ex: [['来月から 大阪支店で 働く ことに なりました。', "It's been decided I'll work at the Osaka branch from next month."], ['この 寮では 十一時までに 帰る ことに なって いる。', "In this dorm, you're supposed to be back by eleven."]],
        q: ['この 会社では、休む ときは 前の 日までに 連絡する（　）。', ['ことに なって いる', 'ことに して いる', 'ように して いる', 'ことに した'], 'A company rule: ことになっている.'],
      },
      {
        p: '〜べき / 〜べきではない', f: 'V-dict + べきだ (する → するべき / すべき)',
        m: 'Should, ought to (what is right). べきではない: shouldn\'t.',
        n: 'Stronger than ほうがいい. Not for laws: use なければならない.',
        ex: [['約束は 守る べきだ。', 'You should keep your promises.'], ['人の 悪口を 言う べきでは ない。', "You shouldn't speak ill of others."]],
        q: ['自分が 悪いと 思ったら、すぐ（　）べきだ。', ['あやまる', 'あやまって', 'あやまった', 'あやまら'], 'べき follows the dictionary form.'],
      },
      {
        p: '〜ものだ', f: 'V-dict + ものだ · V-た + ものだ',
        m: 'V-dict ものだ: that\'s how things should be / are (general truth, advice). V-た ものだ: used to (nostalgic).',
        ex: [['子どもの ころは よく この 川で 泳いだ ものだ。', 'I often used to swim in this river as a child.'], ['人の 話は 最後まで 聞く ものだ。', 'You should listen to people until they finish.']],
        q: ['学生時代は 毎晩 友だちと 朝まで（　）ものだ。', ['話した', '話す', '話して', '話そう'], 'Nostalgic "used to": V-た + ものだ.'],
      },
      {
        p: '〜ように (wishes, requests) / 〜ますように', f: 'V-dict / V-ない + ように (言う・頼む・注意する) · V-ます + ように',
        m: 'Reporting a request ("told me to"); ますように: a wish or prayer ("I hope…").',
        ex: [['医者に たばこを やめるように 言われた。', 'The doctor told me to stop smoking.'], ['試験に 合格できますように。', 'I hope I pass the exam.']],
        q: ['先生に、教室で 食べない（　）注意された。', ['ように', 'ために', 'ことに', 'そうに'], 'A reported request/warning: ように.'],
        o: ['医者に ＃ 言われた。', ['あまい', 'ものを', 'ひかえる', 'ように'], 2],
      },
    ],
  },
  {
    t: 'Change and things that move together',
    d: 'につれて / にしたがって / にともなって / とともに: as A changes, B changes too. につれて is the most everyday; にともなって and とともに are formal (news, reports).',
    pts: [
      {
        p: '〜ようになる (change)', f: 'V-dict / potential / V-ない + ようになる',
        m: 'Come to do, reach the point of doing (a change of habit or ability).',
        ex: [['毎日 練習して、少し ずつ 話せるように なった。', 'Practising every day, I gradually became able to speak.'], ['最近 夜 よく ねむれるように なった。', "I've been sleeping well recently."]],
        q: ['引っ越してから、毎朝 早く 起きる（　）なった。', ['ように', 'ことに', 'ために', 'ほうに'], 'A change in habit: ようになる.'],
      },
      {
        p: '〜てくる / 〜ていく (change)', f: 'V-て + くる・いく',
        m: 'てくる: a change that has been happening up to now. ていく: a change that will continue from now.',
        ex: [['だんだん 寒く なって きた。', "It's been getting colder."], ['これから 子どもの 数は 減って いく だろう。', 'The number of children will keep falling.']],
        q: ['日本で 生活する 外国人は これからも 増えて（　）だろう。', ['いく', 'くる', 'おく', 'みる'], 'From now on into the future: ていく.'],
      },
      {
        p: '〜始める / 〜終わる / 〜続ける / 〜出す', f: 'V-ます stem + はじめる・おわる・つづける・だす',
        m: 'Start doing / finish doing / keep doing / suddenly start doing (出す: sudden, out of your control).',
        ex: [['急に 雨が ふり出した。', 'It suddenly started raining.'], ['この 本は もう 読み終わりました。', "I've finished reading this book."]],
        q: ['赤ちゃんが 急に 泣き（　）。', ['出した', '始めた', '終わった', '続けた'], 'Sudden start: 〜出す.'],
      },
      {
        p: '〜につれて / 〜にしたがって', f: 'V-dict / N + につれて・にしたがって',
        m: 'As A changes, B changes too. にしたがって also means "following (rules, instructions)".',
        ex: [['年を とるに つれて、体が 弱く なる。', 'As you get older, your body grows weaker.'], ['係員の 指示に したがって ください。', "Please follow the staff's instructions."]],
        q: ['山を 高く 登る（　）、気温が 下がって きた。', ['につれて', 'について', 'に対して', 'によって'], 'As one thing changes, the other does: につれて.'],
        o: ['町が ＃ 人口も 増えて きた。', ['大きく', 'なる', 'に', 'つれて'], 2],
      },
      {
        p: '〜にともなって / 〜とともに', f: 'V-dict / N + にともなって · N / V-dict + とともに',
        m: 'Along with, as (formal). とともに also: together with (家族とともに).',
        ex: [['人口の 増加に ともなって、ごみの 問題も 大きく なった。', 'With the population increase, the rubbish problem grew too.'], ['家族と ともに 新しい 年を むかえた。', 'I saw in the New Year together with my family.']],
        q: ['経済の 発展（　）、生活も 便利に なった。', ['とともに', 'とおりに', 'のかわりに', 'のせいで'], 'Along with development, life became convenient: とともに.'],
      },
    ],
  },
  {
    t: 'Time: while, since, the moment',
    d: 'うちに: while the situation lasts (do it before it changes). 間に: at some point within a period. 以来: ever since. とたん: the moment (something unexpected). 最中: right in the middle of.',
    pts: [
      {
        p: '〜うちに', f: 'V-dict / V-ている / V-ない / adj / N の + うちに',
        m: 'While (before it changes, so do it now); or: while doing A, without noticing, B happened.',
        ex: [['温かい うちに 食べて ください。', 'Please eat it while it\'s warm.'], ['話して いる うちに、だんだん 仲よく なった。', 'As we talked, we gradually became friends.']],
        q: ['若い（　）、いろいろな 国へ 行って みたい。', ['うちに', 'あいだ', 'までに', 'たびに'], 'While I\'m young (before that changes): うちに.'],
        o: ['雨が ＃ 帰りましょう。', ['ふらない', 'うち', 'に', '早く'], 1],
      },
      {
        p: '〜間 / 〜間に', f: 'V-ている / N の + 間・間に',
        m: '間: the whole time. 間に: at one point during the time.',
        ex: [['夏休みの 間、ずっと アルバイトを した。', 'I worked part-time the whole summer break.'], ['留守の 間に どろぼうが 入った。', 'A burglar got in while we were out.']],
        q: ['電車を 待って いる（　）、ずっと 本を 読んで いた。', ['間', '間に', 'うちに', '前に'], 'The whole time (ずっと): 間.'],
      },
      {
        p: '〜以来', f: 'V-て + 以来 · N + 以来',
        m: 'Ever since (and it continues up to now).',
        ex: [['日本に 来て 以来、一度も 国に 帰って いない。', "I haven't been home once since I came to Japan."]],
        q: ['大学を 卒業して（　）、彼には 会って いない。', ['以来', '以上', '以内', '以前'], 'Ever since graduating: て以来.'],
      },
      {
        p: '〜てからでないと / 〜てからでなければ', f: 'V-て + からでないと + negative / difficult',
        m: 'Not until you have done; you can\'t … without first ….',
        ex: [['親に 相談して からでないと、決められない。', "I can't decide until I've talked to my parents."]],
        q: ['実際に 見て（　）、買うか どうか 決められない。', ['からでないと', 'からといって', 'ばかりに', 'からには'], 'Can\'t decide without seeing first: てからでないと.'],
        o: ['チケットを ＃ 入れません。', ['買って', 'から', 'で', 'ないと'], 1],
      },
      {
        p: '〜とたん(に)', f: 'V-た + とたん(に)',
        m: 'The moment A happened, B happened (unexpectedly).',
        n: 'Not for your own planned action after it: ×ついたとたん、電話します.',
        ex: [['立ち上がった とたん、めまいが した。', 'The moment I stood up, I felt dizzy.']],
        q: ['ドアを（　）とたん、ねこが 外に 飛び出した。', ['あけた', 'あける', 'あけて', 'あけ'], 'とたん follows the た-form.'],
      },
      {
        p: '〜最中(に) / 〜中(ちゅう・じゅう)', f: 'V-ている / N の + 最中(に) · N + 中',
        m: '最中: right in the middle of (and something interrupts). 中(ちゅう): during, in progress (会議中). 中(じゅう): throughout (一日中, 世界中).',
        ex: [['会議の 最中に 電話が なった。', 'The phone rang right in the middle of the meeting.'], ['この 歌は 世界中で 歌われて いる。', 'This song is sung all over the world.']],
        q: ['食事の（　）に、地震が あった。', ['最中', '最後', '途中で', 'うち'], 'Right in the middle of a meal: 最中に.'],
      },
      {
        p: '〜たびに', f: 'V-dict / N の + たびに',
        m: 'Every time, whenever.',
        ex: [['この 写真を 見る たびに、国を 思い出す。', 'Every time I see this photo, I remember home.']],
        q: ['あの 人は 会う（　）、ちがう 服を 着て いる。', ['たびに', 'うちに', 'あいだに', 'とたんに'], 'Every time we meet: たびに.'],
      },
      {
        p: '〜ついでに', f: 'V-dict / V-た / N の + ついでに',
        m: 'While you\'re at it (doing A, you also do B).',
        ex: [['買い物の ついでに、銀行に よった。', 'While I was out shopping, I stopped by the bank.']],
        q: ['駅へ 行く（　）、この 手紙を 出して きて くれない？', ['ついでに', 'たびに', 'うちに', 'とたんに'], 'While you\'re going anyway: ついでに.'],
      },
      {
        p: '〜ところに / 〜ところだった / はじめて', f: 'V-ている / V-た / V-dict + ところに · V-dict + ところだった · V-て + はじめて',
        m: 'ところに: just when (someone/something arrives). ところだった: nearly happened. てはじめて: only after doing, for the first time.',
        ex: [['出かけようと した ところに、友だちが 来た。', 'Just as I was about to go out, a friend came.'], ['あぶなく 事故を 起こす ところだった。', 'I nearly caused an accident.'], ['病気に なって はじめて、健康の 大切さが わかった。', 'Only after falling ill did I realise how important health is.']],
        q: ['寝坊して、もう 少しで 飛行機に おくれる（　）。', ['ところだった', 'ところだ', 'ばかりだ', 'はずだった'], 'Nearly happened (but didn\'t): ところだった.'],
      },
      {
        p: '〜次第 (as soon as)', f: 'V-ます stem + 次第',
        m: 'As soon as (polite/business; the second part is your action or a request).',
        ex: [['資料が とどき 次第、お送りします。', "I'll send them to you as soon as the documents arrive."]],
        q: ['結果が わかり（　）、ご連絡いたします。', ['次第', 'とたん', 'ついでに', 'うちに'], 'Business "as soon as": ます stem + 次第.'],
      },
    ],
  },
  {
    t: 'Compound verbs: completely, half-done, just made',
    pts: [
      {
        p: '〜きる / 〜ぬく', f: 'V-ます stem + きる・ぬく',
        m: 'きる: do completely, to the end (食べきる, 使いきる). ぬく: see it through to the end in spite of difficulty (走りぬく).',
        ex: [['一日で 全部 読みきった。', 'I read it all in one day.'], ['最後まで 走りぬいた。', 'I ran all the way to the finish.']],
        q: ['こんなに たくさんの 料理は 一人では 食べ（　）。', ['きれない', 'かけない', 'すぎない', 'だせない'], 'Can\'t eat it all: 食べきれない.'],
      },
      {
        p: '〜かけ / 〜かける', f: 'V-ます stem + かけ (の N) · かける',
        m: 'Half-done, started but not finished.',
        ex: [['テーブルに 飲みかけの コーヒーが ある。', "There's a half-drunk coffee on the table."], ['何か 言いかけて、やめた。', 'He started to say something and stopped.']],
        q: ['読み（　）の 本が 三冊も ある。', ['かけ', 'きり', 'たて', 'ぬき'], 'Started but not finished: 読みかけ.'],
      },
      {
        p: '〜たて / あげる・あがる・きる・かける', f: 'V-ます stem + たて · 書きあげる, できあがる',
        m: 'たて: freshly, just done (焼きたて). あげる / あがる: finish, complete (書きあげる, できあがる).',
        ex: [['焼きたての パンは おいしい。', 'Freshly baked bread is delicious.'], ['レポートを やっと 書きあげた。', 'I finally finished writing the report.']],
        q: ['ペンキ ぬり（　）ですから、さわらないで ください。', ['たて', 'かけ', 'きり', 'がち'], 'Freshly painted: ぬりたて.'],
      },
    ],
  },
  {
    t: 'Because of, thanks to, so',
    d: 'おかげで: a good result (thanks to). せいで: a bad result (blame). ばかりに: just because of one thing, something bad happened (regret). ことから: judging from, for that reason (formal).',
    pts: [
      {
        p: '〜おかげで / 〜おかげだ', f: 'plain form (な-adj + な, N + の) + おかげで',
        m: 'Thanks to (a good result).',
        ex: [['先生の おかげで、合格できました。', 'Thanks to my teacher, I passed.']],
        q: ['薬を 飲んだ（　）、熱が 下がった。', ['おかげで', 'せいで', 'くせに', 'ばかりに'], 'A good result: おかげで.'],
      },
      {
        p: '〜せいで / 〜せいだ / 〜せいか', f: 'plain form (な-adj + な, N + の) + せいで',
        m: 'Because of (a bad result, blaming). せいか: maybe because.',
        ex: [['電車が おくれた せいで、ちこくした。', 'I was late because the train was delayed.'], ['年の せいか、つかれやすく なった。', 'Maybe it\'s my age, but I get tired easily.']],
        q: ['ゆうべ コーヒーを 飲みすぎた（　）、ねむれなかった。', ['せいで', 'おかげで', 'ために', 'わりに'], 'A bad result you blame: せいで.'],
        o: ['大雨の ＃ 中止に なった。', ['せい', 'で', '試合', 'が'], 0],
      },
      {
        p: '〜ばかりに', f: 'V-た / adj + ばかりに',
        m: 'Just because (one small thing), something bad happened (regret).',
        ex: [['一度 うそを ついた ばかりに、信じて もらえなく なった。', 'Just because I lied once, no one believes me anymore.']],
        q: ['かぎを かけ わすれた（　）、どろぼうに 入られた。', ['ばかりに', 'おかげで', 'くせに', 'ついでに'], 'One mistake led to a bad result: ばかりに.'],
      },
      {
        p: '〜ことから', f: 'plain form (な-adj + な / である, N + である) + ことから',
        m: 'From the fact that, because (explaining a name or a judgement).',
        ex: [['富士山が 見える ことから、この 町は 「富士見町」と よばれて いる。', 'Because you can see Mt Fuji, this town is called Fujimi-cho.']],
        q: ['この 鳥は 鳴き声が 笛に にて いる（　）、「笛鳥」と よばれる。', ['ことから', 'ことには', 'ことだから', 'ことなく'], 'Explaining a name: ことから.'],
      },
      {
        p: '〜ために (reason) / 〜によって (cause)', f: 'plain form (N の) + ために · N + によって',
        m: 'Because of (formal reason or cause).',
        ex: [['事故の ために、電車が とまって いる。', 'The trains are stopped because of an accident.'], ['地震に よって、多くの 家が こわれた。', 'Many houses were destroyed by the earthquake.']],
        q: ['大雪（　）ために、学校が 休みに なった。', ['の', 'な', 'に', 'で'], 'Noun + の + ために.'],
      },
      {
        p: '〜わけだ', f: 'plain form (な-adj + な, N + の / という) + わけだ',
        m: 'That\'s why, no wonder (a natural conclusion from a fact).',
        ex: [['十年も 住んで いたのか。日本語が 上手な わけだ。', 'He lived there for ten years? No wonder his Japanese is good.']],
        q: ['毎日 練習して いるのだから、上手に なる（　）。', ['わけだ', 'わけがない', 'わけではない', 'わけにはいかない'], 'A natural conclusion: わけだ.'],
      },
      {
        p: 'つまり / そのため(に) / その結果 / なぜかというと', f: 'connectors at the start of a sentence',
        m: 'つまり: in other words. そのため: for that reason. その結果: as a result. なぜかというと〜からだ: the reason is that ….',
        ex: [['毎日 練習した。その結果、試合に 勝った。', 'I practised every day. As a result, we won the match.'], ['会社を やめた。なぜかと いうと、家族と いる 時間が ほしかったからだ。', 'I quit my job. The reason is that I wanted time with my family.']],
        q: ['父の 弟の むすこ、（　）わたしの いとこです。', ['つまり', 'その結果', 'ところが', 'それとも'], 'Saying the same thing in other words: つまり.'],
      },
    ],
  },
]

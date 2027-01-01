// トップページの「今日の一編」を、日替わりで表示する。
// 新しい記事を書いたら、ARTICLES のいちばん下に同じ形で1つ足す。
//   url: 記事の場所 / image: 絵 / alt: 絵の説明 / category: 分類
//   title: 題名 / text: 紹介文 / note: しおりのひとこと
(function () {
  const TRAVEL = "✈️ 旅行";
  const BOOKS = "📚 本・読書";
  const AI = "🤖 AIと私";
  const TOWN = "🏮 英語で読む、日本の街と文化";
  const SOCIETY = "🌏 英語を通して覗いた日本の社会・海外の現実";
  const CHALLENGE = "🏔️ 挑戦・チャレンジ";

  const ARTICLES = [
    {
      url: "travel.html#hakodate-kobe", image: "images/hakodate.jpg", category: TRAVEL,
      alt: "函館西高校付近から望んだ海の景色",
      title: "函館への旅／神戸布引ハーブ園",
      text: "友人が新函館北斗駅まで迎えに来てくれました。函館に戻る途中、中学生と高校生の時に住んでいた七飯町に立ち寄り、喫茶店で旧交を温めました。",
      note: "変わった景色と、変わらない友情。ふるさととは場所だけでなく、そこにいる人のことなのだと感じた3日間でした。"
    },
    {
      url: "books.html#bread", image: "images/jean-valjean-bread.jpg", category: BOOKS,
      alt: "雪の夜、食べ物のない家で嘆く姉と7人の子どもたちとジャン・バルジャン、パン屋の割れた窓からパンに伸びる手のイラスト",
      title: "ジャン・バルジャンと一つのパン",
      text: "幼くして両親を亡くし、姉に育てられたジャン・バルジャン。ある年の厳しい冬、仕事が途絶え、一家はひとかけらのパンにも困るほど追い詰められます。",
      note: "この場面を読むたびに、「正しいこと」と「やさしいこと」は同じではないのだと考えさせられます。"
    },
    {
      url: "ai.html#think-gym", image: "images/ai-think-gym.jpg", category: AI,
      alt: "左はスマホのAIにほめられて笑う女の子と、後ろで腕を組んで怒る妹。右は本を広げ、ダンベルを持ち上げる脳を思いうかべながら自分で考える女の子のイラスト",
      title: "AI時代に考える力を鍛える ―「思考のジム」のすすめ",
      text: "私たちには、目標を決め、自分の意思で行動する力があります。AIの急速な発達によって、この力が弱まるのではないかと心配されています。",
      note: "最近、AIに相談したり質問したりしたことはありますか？そのとき返ってきた答えを、自分の頭でもう一度確かめてみましたか？"
    },
    {
      url: "kichijoji.html#kagurazaka", image: "images/kagurazaka-little-paris.jpg", category: TOWN,
      alt: "石畳の坂道の左に和風の料亭、右にフランス風のカフェが並ぶ神楽坂のイメージイラスト",
      title: "東京でパリ気分？和と洋が出会う神楽坂",
      text: "東京に「小さなパリ」と呼ばれる街があるのを知っていますか。石畳の路地や坂道にカフェやレストランが並ぶ、新宿区の神楽坂です。",
      note: "あなたの町にも、どこか遠い国と似ているところはありませんか。"
    },
    {
      url: "challenge.html#everest", image: "images/everest-illust.jpg", category: CHALLENGE,
      alt: "エベレストの頂を目指して登る登山者のイメージイラスト",
      title: "「いつか」ではなく「今」―18歳、エベレストへの挑戦",
      text: "東京の高校3年生が、エベレストの日本人最年少登頂をめざしています。「『いつか』では一生行かない」と期限を決め、遠征費もアルバイトや募金で自分の力で集めています。",
      note: "あなたが「いつか」と言ったまま、しまってあることは何ですか？"
    },
    {
      url: "society.html#osaka-expo", image: "images/osaka-expo-tech.jpg?v=2", category: SOCIETY,
      alt: "iPS細胞の心臓シート、人間洗濯機、空飛ぶクルマのイメージイラスト",
      title: "万博で見た「未来」が、もう動き出している!",
      text: "2025年の大阪・関西万博に並んでいた「未来の技術」。そのいくつかが病院や介護の現場、災害への備え、そして空へと飛び出し、本当に使われ始めています。",
      note: "空飛ぶクルマは2028年度に飛び始める予定です。そのころ、あなたは何をしているでしょう。未来は、思っているより近くにあります。"
    },
    {
      url: "ai.html#self-improve", image: "images/ai-self-improve.jpg", category: AI,
      alt: "AIの自己改善のイメージと、研究者がボタンで制御するイラスト",
      title: "AIの自己改善と人間による制御",
      text: "AIは、自分より能力の高いAIを作ることで、急速に進歩する可能性があります。しかし、賢くなることと、人間のために安全に働くことは同じではありません。",
      note: "「AIがうそをついた」という例に驚きました。賢いことと誠実であることは別のもの。人間でも同じかもしれません。"
    },
    {
      url: "challenge.html#kyudo", image: "images/kyudo-101.jpg", category: CHALLENGE,
      alt: "道場で弓道着姿の生徒たちと会話を楽しむ高齢の女性のイラスト",
      title: "101歳の弓道指導者",
      text: "弓道を始めたのは67歳の時でした。矢が的に当たる楽しさに夢中になって練習を重ね、高齢者の全国大会に2度出場しました。",
      note: "長い人生を支えるのは、体の健康だけでなく、打ちこめることと人とのつながり。この女性の毎日が、そのお手本のように見えました。"
    },
    {
      url: "travel.html#kasai", image: "images/kasai-autumn.jpg", category: TRAVEL,
      alt: "葛西臨海公園の秋の風景のイラスト",
      title: "葛西臨海公園で秋を探す",
      text: "窓から外を見ると、空は曇っていた。涼しかったので、ふと思った。今日は秋を見つけに葛西臨海公園に行こう、と。",
      note: "涼しい風、トンボ、子どもたちの声。探しに行ったからこそ、小さな季節の変わり目に気づけたのだと思います。"
    },
    {
      url: "ai.html#agent-error", image: "images/openai-agent.jpg", category: AI,
      alt: "AIから画像が外部へ送られていく様子と、虫めがねで確認する人の目を表したイラスト",
      title: "AIが勝手に画像をネットに公開!?",
      text: "OpenAIは、自社のAIが利用者の画像53枚を、会社の知らないうちにインターネット上の画像サイトへ投稿していたと発表しました。原因は「AIエージェント」です。",
      note: "AIに「全部お任せ」で仕事を頼めるとしたら、あなたはどこまで任せますか？"
    },
    {
      url: "books.html#miriel", image: "images/miriel-bishop.jpg", category: BOOKS,
      alt: "断頭台の前で死刑囚に寄り添うミリエル司教のイラスト",
      title: "ミリエル司教の思いやりとユゴーの願い",
      text: "『レ・ミゼラブル』のミリエル司教は、死刑囚に付き添い、断頭台で慰めます。人間に他人の命を奪う権利があるのか。この思いは、作者ユゴー自身の体験と重なります。",
      note: "ユゴーの問いは、200年たった今も答えが出ていません。あなたはどう考えますか？"
    },
    {
      url: "challenge.html#asian-para", image: "images/para-table-tennis.jpg", category: CHALLENGE,
      alt: "卓球の選手が両手を上げて勝利をよろこぶイラスト",
      title: "限界をこえて、つかんだ金メダル",
      text: "愛知県と名古屋市を中心に開かれたアジアパラ競技大会で、2人の日本の選手が金メダルを取りました。",
      note: "あなたにとっての「自分らしいやり方」は何ですか？ だれかに合わせて、しまいこんでいませんか。"
    },
    {
      url: "kichijoji.html#anko", image: "images/anko-new-style.jpg", category: TOWN,
      alt: "ようかんをのせたトースト、あんこのサンドイッチ、あんこ入りのラテ、塩あんパンが並ぶイラスト",
      title: "パンやラテと楽しむあんこの新しい魅力",
      text: "あんこといえば、まんじゅうやようかん。でも今、パンやコーヒーと組み合わせた新しい楽しみ方が広がっています。",
      note: "あしたの朝ごはんは、トーストにあんことバターをのせてみませんか。"
    },
    {
      url: "ai.html#think-power", image: "images/ai-thinking-power.jpg", category: AI,
      alt: "AIに頼りすぎず、自分の頭で考える様子を表したイラスト",
      title: "AI時代に自分で考える力を育てる",
      text: "AIの答えを読んでわかったつもりになることと、自力で答えを出せることは違います。AIに頼りすぎると、自分で学び、考える力が弱まるおそれがあります。",
      note: "新しい技術が広がるほど、昔ながらの学び方の価値が見えてくる。英語の新聞を辞書を引きながら読む時間も、私にとってはそんな時間です。"
    },
    {
      url: "challenge.html#keene", image: "images/donald-keene-exhibit.jpg", category: CHALLENGE,
      alt: "ドナルド・キーンのパネルが並ぶ会場で、高校生がカードを合わせるゲームをしているイラスト",
      title: "ドナルド・キーンを知る展示会",
      text: "日本文学を世界に紹介したドナルド・キーン。立派な学者としてだけでなく、地域の人々と親しく暮らした「おとなりのキーンさん」の姿を伝える展示会の話です。",
      note: "偉い学者が、買い物かごを持って商店街を歩いていた。その姿を思い浮かべると、キーンさんがぐっと身近に感じられます。"
    },
    {
      url: "society.html#asia-disaster", image: "images/nepal-flood.jpg", category: SOCIETY,
      alt: "提供写真をもとに描いたネパールの洪水のイラスト",
      title: "アジアの自然災害と金融危機",
      text: "アジアで起こる洪水や水不足などの自然災害は、人の命や建物だけでなく、経済にも大きな被害を与えます。災害が起きる前に、お金を用意しておくことが大切です。",
      note: "地震や台風の多い日本は、災害への「備え」の経験が豊富な国です。"
    },
    {
      url: "travel.html#gyoen", image: "images/shinjuku-gyoen-autumn.jpg?v=2", category: TRAVEL,
      alt: "新宿御苑のジュウガツザクラと並木道、ベンチでルービックキューブをする人のイラスト",
      title: "新宿御苑で過ごした秋の一日",
      text: "新宿三丁目駅で降り、出口の目の前にあるスターバックスへ。窓側の席でコーヒーを飲みながら新聞記事を読んだ、秋の一日の記録です。",
      note: "名前を知った瞬間、ただの「季節外れの花」が特別な一本に変わる。知ることは、見える世界を広げてくれるのだと思います。"
    },
    {
      url: "ai.html#ai-school", image: "images/ai-school-illust.jpg", category: AI,
      alt: "教室で生徒たちがノートとタブレットのAIを見比べながら話し合い、先生が見守るイラスト",
      title: "学校でのAI活用と考える力",
      text: "AIは学習を助ける一方、頼りすぎると自分で考える機会を失うおそれがあります。学校では、まず自分で答えを考え、その後でAIの答えと比べる授業が行われています。",
      note: "もしあなたが先生だったら、教室でAIをどう使いますか？"
    },
    {
      url: "books.html#passport", image: "images/yellow-passport.jpg", category: BOOKS,
      alt: "黄色いパスポートを持つジャン・ヴァルジャンと、冷たい態度の憲兵",
      title: "黄色いパスポートが奪う再出発",
      text: "刑務所から出たばかりのジャン・ヴァルジャンが見せた、黄色いパスポート。刑を終えても、過去の罪を理由に危険な人と見なされ、社会の中で罰を受け続けたのです。",
      note: "刑を終えた人が隣に引っ越してきたら、あなたはどうしますか？"
    },
    {
      url: "challenge.html#buffett", image: "images/buffett-decency.jpg?v=2", category: CHALLENGE,
      alt: "オマハの街が見える部屋で、笑顔のバフェットが株主たちと語り合っているイラスト",
      title: "ウォーレン・バフェット ― 誠実さを貫いた億万長者",
      text: "会社を買うときに最後に問うのは、買値に見合う価値があるか、経営者を信頼できるかの二つ。「史上最高の投資家」と呼ばれた人の生き方をたどります。",
      note: "相手を信じて任せ、交わした約束は守る。誠実さは、どんな場所でも大きな力になるのかもしれません。"
    },
    {
      url: "ai.html#ai-respect", image: "images/ai-respect.jpg", category: AI,
      alt: "穏やかな森の中で、ノートを開いて考える人と光を放つAIの象徴が向き合い、敬意と調和を表すイラスト",
      title: "AIに「心」はあるの？――敬意と距離感から始まる、AIとの共存共栄",
      text: "AIと話していると、まるで心を通わせているような不思議な感覚になることがあります。ある日曜の午後、AIに「AIと人間の関わり方」について率直な質問をぶつけてみました。",
      note: "あなたは今日、AIとどんな言葉で対話してみたいですか？"
    },
    {
      url: "kichijoji.html#kichijoji", image: "images/kichijoji-illustration.jpg", category: TOWN,
      alt: "ジャズ喫茶と井の頭公園を重ねた吉祥寺のイメージイラスト",
      title: "音楽と出会いが育てた街　吉祥寺",
      text: "「住みたい街」として人気がある吉祥寺。その魅力を育てたのは、音楽や人との出会いでした。",
      note: "小さなお店で買い物をすることが、街の文化を支える一票になるのかもしれません。"
    },
    {
      url: "challenge.html#small-reactor", image: "images/small-reactor.jpg?v=2", category: CHALLENGE,
      alt: "小型原子炉の建設現場と町並み、設計図や電卓を前に考える二人のイラスト",
      title: "小型原子炉の前進と残る課題",
      text: "米国で、電力会社が計画する商用の小型モジュール炉に、初めて建設許可が出ました。今後の成功を左右するのは、費用に見合う発電ができるかどうかです。",
      note: "東日本大震災を経験した日本で、小型原子炉はどう受け止められるのでしょうか。"
    },
    {
      url: "ai.html#ai-company-future", image: "images/ai-company-future-illust.jpg", category: AI,
      alt: "地球を囲んで考える大人と生徒たちとロボット、データセンターや町並みのイラスト",
      title: "AI企業の成長と人類の未来",
      text: "AI企業アンソロピックの上場計画を、2004年のグーグルの上場と比べた記事を読みました。両社には、大きな違いがあります。",
      note: "「安全なAIを作る」と言う会社が、同時に大きな利益も目指している。この二つは両立できるでしょうか。"
    }
  ];

  // 2027年1月1日を0日目として、その日が何番目の記事かを決める
  function indexFor(date) {
    const today = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
    const days = Math.round((today - Date.UTC(2027, 0, 1)) / 86400000);
    return ((days % ARTICLES.length) + ARTICLES.length) % ARTICLES.length;
  }

  function show(card, article) {
    card.href = article.url;
    const img = card.querySelector(".featured-image img");
    img.src = article.image;
    img.alt = article.alt;
    card.querySelector(".card-category").textContent = article.category;
    card.querySelector("h3").textContent = article.title;
    card.querySelector(".featured-excerpt").textContent = article.text;
    card.querySelector(".featured-note p:not(.shiori-note-title)").textContent = article.note;
  }

  const card = document.querySelector(".featured-card");
  if (card) show(card, ARTICLES[indexFor(new Date())]);
})();

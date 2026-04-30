const API_BASE = "https://overfast-api.tekrop.fr";
const FALLBACK_URLS = ["data/fallback-heroes.json", "fallback-heroes.json"];

const roleLabels = { tank: "タンク", damage: "ダメージ", support: "サポート" };
const rankOrder = ["S", "A", "B", "C"];
const roleOrder = { tank: 0, damage: 1, support: 2 };

const rankCopy = {
  beginner: {
    title: "使いやすさと強さで見る初心者向けランク",
    lead: "Sが一番使いやすく現環境でも強め、Cは強い場面があっても操作や判断が難しいヒーローです。",
    descriptions: {
      S: "初心者でも使いやすく、現環境でも強みを出しやすい",
      A: "おすすめしやすいが、少し練習するとさらに安定する",
      B: "強みはあるが、立ち回りや判断の理解が必要",
      C: "難易度が高く、最初に選ぶにはやや不向き"
    }
  },
  advanced: {
    title: "現環境メタ重視の中級者～上級者向けランク",
    lead: "Sは現環境で特に強く、使いこなせると試合を動かしやすいヒーローです。Cは専門練度や構成を選びやすい枠です。",
    descriptions: {
      S: "現環境で特に強く、高ランクや競技寄りでも採用価値が高い",
      A: "かなり強く、構成・マップ・練度次第で主力になる",
      B: "十分使えるが、相性や味方構成に左右されやすい",
      C: "現環境ではやや限定的で、専門練度が必要"
    }
  }
};

const beginnerRankData = [
  { key: "dva", name: "D.Va", role: "tank", rank: "S", reason: "機動力・防御マトリックス・自衛力が高く、初心者でも味方を守る感覚を掴みやすい。高台への移動も簡単で、現在の評価も高い。" },
  { key: "zarya", name: "ザリア", role: "tank", rank: "A", reason: "バリアで味方を守りながら火力を出せる。エネルギー管理は必要だが、やることが明確で強さも安定。" },
  { key: "sigma", name: "シグマ", role: "tank", rank: "A", reason: "盾・吸収・スタン・遠距離火力が揃う万能型。操作は少し忙しいが、正面戦闘が分かりやすく長く使える。" },
  { key: "reinhardt", name: "ラインハルト", role: "tank", rank: "S", reason: "盾を構えて前に出る役割が直感的。近距離戦に持ち込めば強く、初心者がタンクの基本を覚えやすい。" },
  { key: "orisa", name: "オリーサ", role: "tank", rank: "S", reason: "硬く、前線維持がしやすい。逃げスキルは少ないが、倒されにくく操作も比較的シンプル。" },
  { key: "roadhog", name: "ロードホッグ", role: "tank", rank: "A", reason: "自己回復が強く単独でも生き残りやすい。フック精度に左右されるため、初心者向けだが練習要素は大きい。" },
  { key: "ramattra", name: "ラマットラ", role: "tank", rank: "B", reason: "遠距離形態と近距離形態を切り替える必要があり、状況判断がやや難しい。耐久力と圧力は高い。" },
  { key: "winston", name: "ウィンストン", role: "tank", rank: "B", reason: "ジャンプで敵後衛に入る判断が重要。エイムは簡単だが、突入タイミングを間違えるとすぐ倒される。" },
  { key: "mauga", name: "マウガ", role: "tank", rank: "A", reason: "撃ち合いと自己回復が分かりやすく、初心者でも火力を出しやすい。ただし被弾が多く、引き際の判断が必要。" },
  { key: "junker-queen", name: "ジャンカー・クイーン", role: "tank", rank: "C", reason: "近距離で傷を付けて回復する設計で、距離管理・スキル命中・攻め時判断が難しい。" },
  { key: "doomfist", name: "ドゥームフィスト", role: "tank", rank: "C", reason: "コンボ、地形理解、退避ルート、敵スキル管理が必須。上級者向けの代表的タンク。" },
  { key: "wrecking-ball", name: "レッキング・ボール", role: "tank", rank: "C", reason: "マップ知識・移動技術・単独行動の判断が必要。初心者には味方との連携が難しい。" },
  { key: "hazard", name: "ハザード", role: "tank", rank: "B", reason: "機動力と妨害性能が高いが、攻め込みすぎると孤立しやすい。操作に慣れると強い。" },
  { key: "domina", name: "ドミナ", role: "tank", rank: "B", reason: "盾と火力で前線を作れるが、固定的な防御をどう活かすかの理解が必要。環境評価は高いが初心者には少し複雑。" },
  { key: "soldier-76", name: "ソルジャー76", role: "damage", rank: "S", reason: "FPSの基本に近い操作で、走る・撃つ・回復するが分かりやすい。初心者の基準キャラとして最適。" },
  { key: "bastion", name: "バスティオン", role: "damage", rank: "S", reason: "瞬間火力が高く、狙う対象が分かりやすい。変形タイミングだけ覚えれば初心者でも貢献しやすい。" },
  { key: "reaper", name: "リーパー", role: "damage", rank: "S", reason: "近距離で撃つ、危なくなったら逃げる、という流れが分かりやすい。タンクにも圧をかけやすい。" },
  { key: "torbjorn", name: "トールビョーン", role: "damage", rank: "S", reason: "タレットが自動で圧をかけてくれるため、初心者でも最低限の価値を出しやすい。防衛系マップと相性が良い。" },
  { key: "junkrat", name: "ジャンクラット", role: "damage", rank: "S", reason: "直撃エイムが完璧でなくても範囲ダメージで貢献できる。狭い場所で特に強く、初心者向け。" },
  { key: "mei", name: "メイ", role: "damage", rank: "A", reason: "自己回復と壁で生存しやすい。壁の使い方は難しいが、近距離戦と足止めで役割を持ちやすい。" },
  { key: "symmetra", name: "シンメトラ", role: "damage", rank: "A", reason: "タレットとビームで近距離制圧が強い。テレポーター運用は難しいが、設置型として使いやすい。" },
  { key: "cassidy", name: "キャスディ", role: "damage", rank: "A", reason: "中距離の基本を学びやすいヒットスキャン。エイム依存はあるが、立ち回りは比較的素直。" },
  { key: "ashe", name: "アッシュ", role: "damage", rank: "B", reason: "強いがADS、ダイナマイト、ボブ管理が必要。中距離エイムに自信がある人向け。" },
  { key: "sojourn", name: "ソジョーン", role: "damage", rank: "B", reason: "機動力と高火力を両立するが、レールガン精度が重要。強いが初心者にはやや忙しい。" },
  { key: "pharah", name: "ファラ", role: "damage", rank: "B", reason: "空中から攻撃できるが、燃料管理と敵ヒットスキャンへの警戒が必要。マップ相性も大きい。" },
  { key: "echo", name: "エコー", role: "damage", rank: "C", reason: "飛行・爆発・ビーム・コピーを使い分ける必要があり、全体理解が必要。上達すると非常に強い。" },
  { key: "genji", name: "ゲンジ", role: "damage", rank: "C", reason: "手裏剣、木の葉返し、風斬り、龍撃剣の判断が難しい。反射神経とコンボ理解が必要。" },
  { key: "tracer", name: "トレーサー", role: "damage", rank: "C", reason: "体力が低く、ブリンク管理とリコール判断が必須。強いが初心者には最難関クラス。" },
  { key: "widowmaker", name: "ウィドウメイカー", role: "damage", rank: "C", reason: "高いエイム力と射線管理が必要。外すと貢献度が下がりやすく、初心者には厳しい。" },
  { key: "hanzo", name: "ハンゾー", role: "damage", rank: "C", reason: "偏差射撃と位置取りが難しい。強い場面はあるが、安定して価値を出すには練習が必要。" },
  { key: "sombra", name: "ソンブラ", role: "damage", rank: "C", reason: "ハック、裏取り、情報共有、撤退判断が必要。チーム理解がないと価値を出しにくい。" },
  { key: "venture", name: "ベンチャー", role: "damage", rank: "B", reason: "近距離奇襲と離脱が分かりやすいが、潜るタイミングを誤ると孤立する。慣れれば扱いやすい。" },
  { key: "freja", name: "フレイヤ", role: "damage", rank: "C", reason: "機動力と精密射撃を両立する必要があり、最新評価でも低めに置かれがち。初心者には難しい。" },
  { key: "anran", name: "アンラン", role: "damage", rank: "B", reason: "機動力と燃焼系の圧力があるが、距離感とスキル回しの理解が必要。中級者向け寄り。" },
  { key: "emre", name: "エムレ", role: "damage", rank: "A", reason: "射撃主体で比較的分かりやすく、最新Tierでも高評価。FPS経験者なら入りやすい。" },
  { key: "vendetta", name: "ヴェンデッタ", role: "damage", rank: "B", reason: "近接寄りで爆発力はあるが、突入判断を誤ると倒されやすい。初心者は慎重な練習が必要。" },
  { key: "sierra", name: "シエラ", role: "damage", rank: "A", reason: "新しめのダメージヒーローで、移動・範囲制圧・射撃が揃う。強さはあるが、完全な初心者には操作確認が必要。" },
  { key: "moira", name: "モイラ", role: "support", rank: "S", reason: "回復と攻撃が分かりやすく、エイム要求も低め。フェードで逃げやすく初心者サポート最有力。" },
  { key: "mercy", name: "マーシー", role: "support", rank: "S", reason: "味方に付いて回復・ダメージブーストする役割が明確。高度な移動は難しいが、基本貢献しやすい。" },
  { key: "lucio", name: "ルシオ", role: "support", rank: "A", reason: "範囲回復とスピードで常に貢献できる。壁走りを極めると難しいが、基本操作は入りやすい。" },
  { key: "brigitte", name: "ブリギッテ", role: "support", rank: "A", reason: "味方の近くで守る動きが分かりやすい。前に出すぎると倒されるため、位置取りの練習が必要。" },
  { key: "baptiste", name: "バティスト", role: "support", rank: "B", reason: "回復弾、無敵フィールド、火力を同時に扱う必要がある。強いが操作量は多め。" },
  { key: "ana", name: "アナ", role: "support", rank: "C", reason: "回復も妨害も強力だが、エイム・スリープ・阻害瓶の判断が難しい。上級者向け。" },
  { key: "kiriko", name: "キリコ", role: "support", rank: "B", reason: "鈴とワープで生存力が高いが、クナイ精度と解除タイミングが重要。強いが判断力が必要。" },
  { key: "zenyatta", name: "ゼニヤッタ", role: "support", rank: "B", reason: "操作はシンプルで火力も高いが、逃げスキルがなく狙われやすい。位置取りが重要。" },
  { key: "illari", name: "イラリー", role: "support", rank: "A", reason: "設置ヒールで回復補助しつつ火力を出せる。エイムは必要だが、役割は比較的分かりやすい。" },
  { key: "lifeweaver", name: "ライフウィーバー", role: "support", rank: "B", reason: "味方救出が強いが、回復・移動・引き寄せの判断が難しい。誤使用のリスクもある。" },
  { key: "juno", name: "ジュノ", role: "support", rank: "A", reason: "機動力と範囲支援があり、味方に合わせて動きやすい。操作は少し忙しいが初心者にも勧めやすい。" },
  { key: "wuyang", name: "ウーヤン", role: "support", rank: "B", reason: "支援性能は高いが、独自の操作感とスキル判断が必要。初心者向けとしてはやや慣れがいる。" },
  { key: "jetpack-cat", name: "ジェットパック・キャット", role: "support", rank: "B", reason: "機動力と味方支援が魅力だが、空中移動・位置取り・味方との連携が必要。中級者向け。" },
  { key: "mizuki", name: "ミズキ", role: "support", rank: "A", reason: "回復・妨害・移動が揃い、汎用性が高い。複数要素を覚える必要はあるが、現環境ではおすすめしやすい。" }
];

const advancedRankData = [
  { key: "dva", name: "D.Va", role: "tank", rank: "S", reason: "機動力、ピール、ダイブ、射線管理、Defense Matrixによる高価値スキル消しが強い。PokeにもDiveにも合わせやすく、ヒーローバン環境でも優先度が高い。" },
  { key: "zarya", name: "ザリア", role: "tank", rank: "S", reason: "バリアによる味方保護と高火力の両立が強い。D.Vaなどのメタタンクへの対抗枠としても価値が高く、キャリー性能が高い。" },
  { key: "sigma", name: "シグマ", role: "tank", rank: "S", reason: "ポーク構成の中心。盾、吸収、岩、遠距離火力、Ultが高水準で、競技寄りの環境でも評価されやすい。" },
  { key: "winston", name: "ウィンストン", role: "tank", rank: "S", reason: "ダイブ構成の代表格。味方とタイミングを合わせられるなら、後衛破壊力とエリア取り性能が高い。" },
  { key: "ramattra", name: "ラマットラ", role: "tank", rank: "A", reason: "ポークとラッシュを切り替えられる万能タンク。ネメシスフォームとUltで前線を押し込める。" },
  { key: "hazard", name: "ハザード", role: "tank", rank: "A", reason: "高い機動力と荒らし性能を持ち、上手く入れば相手の陣形を壊しやすい。突入と退避判断が重要。" },
  { key: "domina", name: "ドミナ", role: "tank", rank: "A", reason: "遠距離圧、エリア制圧、バリア運用が強い。ポーク寄り構成では高い採用価値がある。" },
  { key: "junker-queen", name: "ジャンカー・クイーン", role: "tank", rank: "A", reason: "ラッシュ寄り構成で強く、シャウトと自己回復でテンポを作れる。味方と一緒に詰める判断ができると強い。" },
  { key: "wrecking-ball", name: "レッキング・ボール", role: "tank", rank: "A", reason: "専門練度が必要だが、マップ理解と荒らし性能が高いプレイヤーなら相手の構成を崩せる。" },
  { key: "orisa", name: "オリーサ", role: "tank", rank: "B", reason: "耐久力と前線維持はあるが、上位タンクほど試合を動かす力は出しにくい。刺さる場面がある安定枠。" },
  { key: "mauga", name: "マウガ", role: "tank", rank: "B", reason: "火力とラッシュ性能は高いが、阻害・フォーカス・射線管理に弱い。相性が良い試合では強い。" },
  { key: "reinhardt", name: "ラインハルト", role: "tank", rank: "B", reason: "ラッシュ構成や特定マップでは強いが、ポーク・高機動構成に苦しみやすくマップ依存が強め。" },
  { key: "doomfist", name: "ドゥームフィスト", role: "tank", rank: "B", reason: "専門プレイヤーなら後衛破壊と攪乱で価値を出せるが、CCやフォーカス、味方連携への依存が大きい。" },
  { key: "roadhog", name: "ロードホッグ", role: "tank", rank: "C", reason: "単体ピック性能はあるが、味方保護や構成全体への貢献が限定的。フックが通らない試合で厳しい。" },
  { key: "sojourn", name: "ソジョーン", role: "damage", rank: "S", reason: "高い機動力とレールガンの決定力を持つ最上位級DPS。上手いプレイヤーほどワンピックで試合を壊せる。" },
  { key: "tracer", name: "トレーサー", role: "damage", rank: "S", reason: "高ランク・競技寄りで常に価値が高いフランカー。サイド圧、後衛荒らし、フォーカス合わせ、Ult回転が強い。" },
  { key: "emre", name: "エムレ", role: "damage", rank: "S", reason: "射撃性能と汎用性が高く、現環境で非常に評価が高いDPS。射線管理とフォーカスで差を出せる。" },
  { key: "ashe", name: "アッシュ", role: "damage", rank: "S", reason: "中長距離の圧、ダイナマイト、B.O.B.によるエリア制圧が強く、ポーク環境や高台で価値が高い。" },
  { key: "echo", name: "エコー", role: "damage", rank: "S", reason: "空中からの圧、バースト、ビーム、コピーによるUlt価値が高い。操作難度は高いが環境上位DPS。" },
  { key: "cassidy", name: "キャスディ", role: "damage", rank: "S", reason: "フランカー対策と中距離火力で価値が高い。正確なエイムとポジショニングがあればメタDPSへの回答になる。" },
  { key: "sierra", name: "シエラ", role: "damage", rank: "A", reason: "移動・射撃・範囲制圧を持つ新しめのDPS。強力だが研究が進んでいる段階なのでS手前のA評価。" },
  { key: "vendetta", name: "ヴェンデッタ", role: "damage", rank: "A", reason: "ナーフ後も爆発力があり、上手く入れば一気にキルを取れる。リスク管理ができる練度なら上位。" },
  { key: "symmetra", name: "シンメトラ", role: "damage", rank: "A", reason: "特定マップ・特定構成で非常に強い。テレポーター戦術、ビーム火力、タレットで試合を壊せる。" },
  { key: "genji", name: "ゲンジ", role: "damage", rank: "A", reason: "難度は高いが、通常時の圧とキル回収力を出せるならフランカーとして十分強い。" },
  { key: "freja", name: "フレイヤ", role: "damage", rank: "A", reason: "高機動・高精度系DPSで、扱いは難しいが練度があると強い。ポテンシャル重視でA。" },
  { key: "soldier-76", name: "ソルジャー76", role: "damage", rank: "A", reason: "安定した継続火力、自己回復、スプリントによるポジション変更が強く、どの構成にも合わせやすい。" },
  { key: "pharah", name: "ファラ", role: "damage", rank: "A", reason: "マップと敵ヒットスキャン次第で非常に強い。空中圧と範囲火力で相手の構成を歪ませられる。" },
  { key: "venture", name: "ベンチャー", role: "damage", rank: "A", reason: "近距離奇襲と離脱性能があり、サイドから試合を動かせる。マップ理解と突入判断が重要。" },
  { key: "reaper", name: "リーパー", role: "damage", rank: "B", reason: "ラッシュや近距離戦では強いが、射程と機動面で環境上位DPSに比べると限定的。対策されやすい。" },
  { key: "mei", name: "メイ", role: "damage", rank: "B", reason: "壁による分断と生存力は強いが構成依存が強い。ラッシュや狭所では価値が高い。" },
  { key: "bastion", name: "バスティオン", role: "damage", rank: "B", reason: "瞬間火力は高いが、読みやすくフォーカスされやすい。タンク削りや盾割りが必要な試合で強い。" },
  { key: "junkrat", name: "ジャンクラット", role: "damage", rank: "B", reason: "狭所や混戦では強いが、開けたマップや空中ヒーロー相手に不安定。ワンチャン性能はある。" },
  { key: "widowmaker", name: "ウィドウメイカー", role: "damage", rank: "B", reason: "エイムとマップ次第でS級の圧を出せるが、ダイブや高機動に狙われやすい条件付き高火力枠。" },
  { key: "hanzo", name: "ハンゾー", role: "damage", rank: "B", reason: "ワンピック性能はあるが、安定火力と環境適性で上位DPSにやや劣る。ポーク構成なら十分使える。" },
  { key: "anran", name: "アンラン", role: "damage", rank: "B", reason: "火力と機動のポテンシャルはあるが、現環境上位DPSほど評価が固まっていない。使い手の理解度で変わる。" },
  { key: "torbjorn", name: "トールビョーン", role: "damage", rank: "B", reason: "タレットによるフランカー対策やエリア管理は便利。ただし主導的に試合を壊す力は限定的。" },
  { key: "sombra", name: "ソンブラ", role: "damage", rank: "C", reason: "情報取りやハックの価値はあるが、火力不足・連携依存・対策されやすさが目立つ。" },
  { key: "kiriko", name: "キリコ", role: "support", rank: "S", reason: "鈴、機動力、クナイ火力、Ultのすべてが強い。高ランクでも競技寄りでも腐りにくい最優先級サポート。" },
  { key: "lucio", name: "ルシオ", role: "support", rank: "S", reason: "スピードブーストによるエンゲージ/ディスエンゲージが競技寄りで重要。ラッシュ・ダイブ構成の起点になる。" },
  { key: "ana", name: "アナ", role: "support", rank: "S", reason: "阻害瓶、スリープ、ナノブーストが試合を変える性能。自衛難度はあるが、使いこなせば極めて強い。" },
  { key: "illari", name: "イラリー", role: "support", rank: "S", reason: "高火力とパイロン回復でサポートながらDPS的な圧を出せる。エイムがある人ほど強い。" },
  { key: "juno", name: "ジュノ", role: "support", rank: "S", reason: "機動力、範囲支援、チーム全体のテンポ作りが強い。競技寄りの構成でも価値が高い。" },
  { key: "wuyang", name: "ウーヤン", role: "support", rank: "A", reason: "回復・攻撃・支援の総合力が高く、構成に合わせやすい。現環境で十分上位のサポート。" },
  { key: "brigitte", name: "ブリギッテ", role: "support", rank: "A", reason: "フランカー対策、後衛保護、インスパイア維持が強い。ダイブ対策として価値が高い。" },
  { key: "baptiste", name: "バティスト", role: "support", rank: "A", reason: "高火力、範囲回復、イモータリティ・フィールド、増幅マトリックスが強い。ポークや高台構成で強力。" },
  { key: "zenyatta", name: "ゼニヤッタ", role: "support", rank: "A", reason: "不和によるフォーカス性能と高火力が魅力。守られる構成やポークでは非常に強い。" },
  { key: "mizuki", name: "ミズキ", role: "support", rank: "A", reason: "汎用性が高く、回復・妨害・生存のバランスが良い。練度があれば十分上位。" },
  { key: "jetpack-cat", name: "ジェットパック・キャット", role: "support", rank: "A", reason: "空中支援と味方移動補助に独自の価値がある。使いこなせるプレイヤーならA評価。" },
  { key: "mercy", name: "マーシー", role: "support", rank: "B", reason: "ダメージブーストと蘇生は強いが、自分で試合を動かす力はやや低い。強いDPSと組む時に価値が上がる。" },
  { key: "lifeweaver", name: "ライフウィーバー", role: "support", rank: "B", reason: "救出・高台作成・安全な回復は便利だが、攻撃的な圧が少ない。試合を決定づける力は弱め。" },
  { key: "moira", name: "モイラ", role: "support", rank: "C", reason: "生存力と回復量は高いが、高ランク・競技寄りではユーティリティ不足が目立つ。" }
];

const rankDataSets = {
  beginner: beginnerRankData,
  advanced: advancedRankData
};

const state = {
  mode: "beginner",
  role: "all",
  heroMap: new Map()
};

const rankBoard = document.querySelector("#rankBoard");
const rankTitle = document.querySelector("#rankTitle");
const rankLead = document.querySelector("#rankLead");
const modeButtons = document.querySelectorAll(".rank-mode-button");
const filterButtons = document.querySelectorAll(".rank-filter-button");

init();

async function init() {
  bindEvents();
  state.heroMap = await loadHeroes();
  renderRanks();
}

function bindEvents() {
  modeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      state.mode = button.dataset.mode;
      modeButtons.forEach((item) => item.classList.toggle("active", item === button));
      renderRanks();
    });
  });

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      state.role = button.dataset.role;
      filterButtons.forEach((item) => item.classList.toggle("active", item === button));
      renderRanks();
    });
  });
}

function renderRanks() {
  const copy = rankCopy[state.mode] || rankCopy.beginner;
  const dataSet = rankDataSets[state.mode] || beginnerRankData;
  rankTitle.textContent = copy.title;
  rankLead.textContent = copy.lead;

  const filtered = dataSet
    .filter((hero) => state.role === "all" || hero.role === state.role)
    .sort((a, b) => rankOrder.indexOf(a.rank) - rankOrder.indexOf(b.rank) || roleOrder[a.role] - roleOrder[b.role] || a.name.localeCompare(b.name, "ja"));

  rankBoard.innerHTML = rankOrder.map((rank) => {
    const heroes = filtered.filter((hero) => hero.rank === rank);
    if (!heroes.length) return "";
    return `
      <section class="rank-tier rank-${rank.toLowerCase()}">
        <div class="rank-tier-heading">
          <div class="rank-badge">${rank}</div>
          <div>
            <h2>${rank}ランク</h2>
            <p>${escapeHtml(copy.descriptions[rank])}</p>
          </div>
        </div>
        <div class="rank-card-grid">
          ${heroes.map(renderRankCard).join("")}
        </div>
      </section>
    `;
  }).join("");
}

function renderRankCard(item) {
  const apiHero = state.heroMap.get(item.key) || {};
  const portrait = apiHero.portrait || "";
  return `
    <article class="rank-card role-${escapeHtml(item.role)}">
      <a class="rank-hero-link" href="index.html?hero=${encodeURIComponent(item.key)}" aria-label="${escapeHtml(`${item.name}の詳細を見る`)}">
        ${portrait ? `<img src="${escapeHtml(portrait)}" alt="${escapeHtml(item.name)}">` : `<span>${escapeHtml(item.name.slice(0, 1))}</span>`}
      </a>
      <div>
        <p class="eyebrow">${escapeHtml(roleLabels[item.role])}</p>
        <h3>${escapeHtml(item.name)}</h3>
        <p>${escapeHtml(item.reason)}</p>
      </div>
    </article>
  `;
}

async function loadHeroes() {
  try {
    const heroes = await fetchJson(`${API_BASE}/heroes`, 7000);
    return new Map(heroes.map((hero) => [hero.key, hero]));
  } catch (error) {
    for (const url of FALLBACK_URLS) {
      try {
        const data = await fetchJson(url, 3000);
        return new Map((data.heroes || []).map((hero) => [hero.key, hero]));
      } catch (fallbackError) {
        // Try the next fallback URL.
      }
    }
  }
  return new Map();
}

async function fetchJson(url, timeoutMs) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } finally {
    clearTimeout(timeoutId);
  }
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  }[char]));
}

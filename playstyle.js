const API_BASE = "https://overfast-api.tekrop.fr";
const FALLBACK_URLS = ["data/fallback-heroes.json", "fallback-heroes.json"];

const roleLabels = {
  tank: "タンク",
  damage: "ダメージ",
  support: "サポート"
};

const heroNameJa = {
  ana: "アナ",
  anran: "アンラン",
  ashe: "アッシュ",
  baptiste: "バティスト",
  bastion: "バスティオン",
  brigitte: "ブリギッテ",
  cassidy: "キャスディ",
  domina: "ドミナ",
  doomfist: "ドゥームフィスト",
  dva: "D.Va",
  echo: "エコー",
  emre: "エムレ",
  freja: "フレイヤ",
  genji: "ゲンジ",
  hanzo: "ハンゾー",
  hazard: "ハザード",
  illari: "イラリー",
  "jetpack-cat": "ジェットパック・キャット",
  "junker-queen": "ジャンカー・クイーン",
  junkrat: "ジャンクラット",
  juno: "ジュノ",
  kiriko: "キリコ",
  lifeweaver: "ライフウィーバー",
  lucio: "ルシオ",
  mauga: "マウガ",
  mei: "メイ",
  mercy: "マーシー",
  mizuki: "ミズキ",
  moira: "モイラ",
  orisa: "オリーサ",
  pharah: "ファラ",
  ramattra: "ラマットラ",
  reaper: "リーパー",
  reinhardt: "ラインハルト",
  roadhog: "ロードホッグ",
  sigma: "シグマ",
  sierra: "シエラ",
  sojourn: "ソジョーン",
  "soldier-76": "ソルジャー76",
  sombra: "ソンブラ",
  symmetra: "シンメトラ",
  torbjorn: "トールビョーン",
  tracer: "トレーサー",
  vendetta: "ヴェンデッタ",
  venture: "ベンチャー",
  widowmaker: "ウィドウメイカー",
  winston: "ウィンストン",
  "wrecking-ball": "レッキング・ボール",
  wuyang: "ウーヤン",
  zarya: "ザリア",
  zenyatta: "ゼニヤッタ"
};

const rolePools = {
  tank: ["dva", "doomfist", "hazard", "junker-queen", "mauga", "orisa", "ramattra", "reinhardt", "roadhog", "sigma", "winston", "wrecking-ball", "zarya", "domina"],
  damage: ["anran", "ashe", "bastion", "cassidy", "echo", "emre", "freja", "genji", "hanzo", "junkrat", "mei", "pharah", "reaper", "sierra", "sojourn", "soldier-76", "sombra", "symmetra", "torbjorn", "tracer", "vendetta", "venture", "widowmaker"],
  support: ["ana", "baptiste", "brigitte", "illari", "jetpack-cat", "juno", "kiriko", "lifeweaver", "lucio", "mercy", "mizuki", "moira", "wuyang", "zenyatta"]
};

const diagnosisAxes = ["lead", "aim", "mechanics", "awareness", "risk", "team", "patience"];

const axisLabels = {
  lead: "流れを作る力",
  aim: "エイム・射撃精度",
  mechanics: "操作・コンボ適性",
  awareness: "戦況把握",
  risk: "勝負勘・リスク許容",
  team: "味方との連携",
  patience: "準備・待ちの上手さ"
};

const vector = (lead, aim, mechanics, awareness, risk, team, patience) => ({ lead, aim, mechanics, awareness, risk, team, patience });

const optionScores = {
  tankStyle: {
    shield: vector(4, 2, 2, 4, 2, 5, 4),
    dive: vector(5, 2, 5, 5, 5, 3, 2),
    brawl: vector(5, 3, 3, 4, 4, 4, 2),
    control: vector(4, 3, 3, 5, 2, 4, 5)
  },
  tankJob: {
    initiate: vector(5, 2, 4, 4, 5, 4, 2),
    protect: vector(4, 2, 3, 5, 2, 5, 4),
    disrupt: vector(4, 2, 5, 5, 4, 2, 3),
    anchor: vector(4, 3, 2, 4, 2, 4, 5)
  },
  tankRange: {
    close: vector(5, 2, 3, 3, 4, 4, 2),
    mid: vector(3, 3, 3, 5, 2, 4, 5),
    mobile: vector(4, 2, 5, 5, 4, 3, 2)
  },
  tankSurvive: {
    armor: vector(4, 3, 2, 3, 3, 3, 3),
    barrier: vector(4, 2, 3, 5, 2, 5, 5),
    selfheal: vector(3, 3, 3, 4, 3, 2, 4),
    mobility: vector(4, 2, 5, 5, 4, 3, 3)
  },
  tankDamage: {
    melee: vector(5, 1, 3, 4, 4, 4, 2),
    shotgun: vector(3, 3, 3, 4, 3, 2, 3),
    projectile: vector(3, 3, 3, 5, 2, 4, 5),
    beam: vector(4, 3, 3, 5, 3, 5, 5)
  },
  tankPace: {
    fast: vector(5, 2, 5, 5, 5, 3, 2),
    steady: vector(4, 3, 2, 4, 2, 4, 4),
    patient: vector(3, 3, 3, 5, 2, 4, 5)
  },
  tankDifficulty: {
    simple: vector(4, 2, 2, 3, 3, 3, 3),
    technical: vector(4, 3, 4, 5, 3, 5, 4),
    high: vector(4, 2, 5, 5, 5, 3, 3)
  },
  damageStyle: {
    hitscan: vector(2, 5, 3, 4, 2, 3, 4),
    flank: vector(2, 3, 5, 5, 5, 3, 2),
    burst: vector(2, 4, 4, 4, 4, 3, 3),
    control: vector(3, 2, 3, 5, 2, 4, 5)
  },
  damageRange: {
    close: vector(2, 2, 4, 4, 5, 2, 2),
    mid: vector(2, 4, 3, 4, 2, 3, 4),
    long: vector(1, 5, 3, 4, 2, 2, 5)
  },
  damageAim: {
    tracking: vector(2, 4, 3, 4, 3, 3, 3),
    flick: vector(2, 5, 3, 4, 3, 3, 4),
    projectile: vector(2, 3, 4, 4, 3, 3, 4),
    lowaim: vector(3, 2, 3, 4, 2, 4, 5)
  },
  damageMobility: {
    high: vector(2, 4, 5, 5, 4, 3, 3),
    medium: vector(2, 4, 3, 4, 3, 3, 3),
    low: vector(2, 3, 2, 4, 2, 4, 5)
  },
  damageTeam: {
    pick: vector(2, 5, 4, 4, 4, 2, 4),
    pressure: vector(3, 3, 3, 3, 3, 3, 3),
    utility: vector(3, 2, 4, 5, 2, 5, 5)
  },
  damageRisk: {
    safe: vector(2, 4, 2, 4, 2, 3, 5),
    high: vector(2, 3, 5, 4, 5, 2, 2),
    setup: vector(2, 3, 3, 5, 2, 4, 5)
  },
  damageDifficulty: {
    simple: vector(2, 3, 2, 3, 2, 3, 4),
    technical: vector(3, 3, 4, 5, 3, 4, 4),
    high: vector(2, 5, 5, 5, 4, 3, 4)
  },
  supportStyle: {
    heal: vector(2, 1, 2, 4, 1, 5, 5),
    save: vector(3, 2, 4, 5, 2, 5, 4),
    damage: vector(3, 5, 3, 5, 2, 4, 4),
    speed: vector(4, 2, 5, 5, 4, 5, 2)
  },
  supportRange: {
    close: vector(3, 1, 3, 5, 2, 5, 4),
    mid: vector(3, 3, 4, 5, 2, 5, 4),
    long: vector(3, 4, 3, 5, 2, 5, 5)
  },
  supportAim: {
    aim: vector(3, 5, 4, 5, 2, 5, 4),
    moderate: vector(3, 3, 4, 5, 3, 5, 4),
    low: vector(2, 1, 2, 5, 1, 5, 5)
  },
  supportSurvive: {
    escape: vector(3, 2, 4, 5, 3, 5, 3),
    duel: vector(3, 4, 3, 5, 2, 4, 4),
    protect: vector(3, 2, 3, 5, 2, 5, 5)
  },
  supportUtility: {
    cleanse: vector(3, 3, 4, 5, 2, 5, 4),
    boost: vector(3, 2, 3, 5, 2, 5, 4),
    control: vector(4, 3, 4, 5, 2, 5, 5),
    position: vector(3, 2, 4, 5, 2, 5, 5)
  },
  supportPace: {
    fast: vector(4, 2, 5, 5, 4, 5, 2),
    steady: vector(3, 3, 3, 5, 2, 5, 5),
    reactive: vector(3, 3, 4, 5, 2, 5, 4)
  },
  supportDifficulty: {
    simple: vector(2, 1, 2, 4, 1, 5, 5),
    technical: vector(3, 3, 4, 5, 2, 5, 4),
    high: vector(4, 4, 4, 5, 2, 5, 5)
  }
};

const heroProfiles = {
  dva: { playstyle: "高機動ダイブ／味方カバー／リソース吸収", fit: "反応が速く、状況を見て味方を助けたい人。", avoid: "正面でじっくり耐えるだけが好きな人", scores: vector(4, 3, 4, 5, 4, 5, 3) },
  doomfist: { playstyle: "コンボ型ダイブ／攪乱／ワンチャンス創出", fit: "大胆で瞬時の判断ができ、失敗を恐れず仕掛けられる人。", avoid: "安定志向が強い人", scores: vector(5, 2, 5, 5, 5, 3, 2) },
  hazard: { playstyle: "機動力＋地形操作／接近戦の圧／前線荒らし", fit: "前に出て空間を壊すのが好きな人。", avoid: "遠距離で安全に戦いたい人", scores: vector(5, 3, 4, 4, 4, 3, 2) },
  winston: { playstyle: "集団ダイブ／エリア制圧／後衛プレッシャー", fit: "チームの突入タイミングを重視できる人。", avoid: "単独キャリーだけしたい人", scores: vector(5, 1, 3, 5, 4, 5, 3) },
  "wrecking-ball": { playstyle: "超高機動攪乱／ヘルスパック管理／敵陣荒らし", fit: "自由に動き回り、敵の注意を散らすのが好きな人。", avoid: "味方と固まって進みたい人", scores: vector(3, 2, 5, 5, 4, 2, 3) },
  mauga: { playstyle: "高火力正面戦闘／継続圧／体力で押す", fit: "火力と存在感で押し切りたい人。", avoid: "繊細な立ち回りや高機動戦が好きな人", scores: vector(4, 3, 2, 3, 4, 3, 2) },
  orisa: { playstyle: "堅実な前線維持／CC耐性／エリア固定", fit: "安定志向で、味方の前に立って堅く戦いたい人。", avoid: "派手なワンコンボを狙いたい人", scores: vector(4, 3, 2, 4, 2, 4, 4) },
  roadhog: { playstyle: "ピック狙い／自己完結／圧による制圧", fit: "一撃のチャンスを待てる人。", avoid: "味方保護を最優先したい人", scores: vector(3, 3, 3, 4, 3, 2, 4) },
  zarya: { playstyle: "バリア管理／味方救助／高エネルギー火力", fit: "我慢して勝ち筋を育てるのが得意な人。", avoid: "常に自分から突っ込みたい人", scores: vector(4, 3, 3, 5, 3, 5, 5) },
  domina: { playstyle: "バリア設置／ゾーニング／ポーク前線", fit: "配置・射線・遮蔽を考える人。", avoid: "直感的に突っ込みたい人", scores: vector(4, 3, 3, 5, 2, 4, 5) },
  "junker-queen": { playstyle: "近距離ラッシュ／出血管理／集団突撃", fit: "攻撃的にチームを鼓舞しながら前に出たい人。", avoid: "遠距離で安全に戦いたい人", scores: vector(5, 3, 4, 4, 4, 4, 2) },
  ramattra: { playstyle: "ポーク＋変身ラッシュ／テンポ切替／圧殺", fit: "冷静に削って勝負所で一気に押す人。", avoid: "常に高機動で動きたい人", scores: vector(4, 3, 3, 4, 3, 4, 4) },
  reinhardt: { playstyle: "盾ラッシュ／接近戦／チームの先頭", fit: "仲間を背負って前に進む感覚が好きな人。", avoid: "孤独に動きたい人", scores: vector(5, 1, 2, 4, 4, 5, 3) },
  sigma: { playstyle: "ポーク／角待ち制圧／リソース管理", fit: "距離、遮蔽、クールダウン管理で勝つのが好きな人。", avoid: "スピード感ある突撃だけしたい人", scores: vector(3, 3, 3, 5, 2, 4, 5) },
  bastion: { playstyle: "形態変化による高火力／盾割り／定点制圧", fit: "位置取りを決めてから確実に仕事をしたい人。", avoid: "機動力で翻弄したい人", scores: vector(2, 3, 2, 3, 2, 4, 4) },
  emre: { playstyle: "中距離バースト／爆発物／戦術火力", fit: "堅実なDPS運用が好きな人。", avoid: "超高機動の裏取りだけを求める人", scores: vector(2, 4, 3, 4, 2, 4, 4) },
  junkrat: { playstyle: "爆発物スパム／罠／チョーク制圧", fit: "直感と創造性で敵をハメたい人。", avoid: "精密エイムで正面勝負したい人", scores: vector(2, 2, 3, 4, 3, 2, 3) },
  mei: { playstyle: "壁分断／足止め／近中距離コントロール", fit: "相手の動きを読んで嫌な選択を迫るのが好きな人。", avoid: "純粋な火力キャリーをしたい人", scores: vector(3, 3, 3, 5, 2, 5, 5) },
  "soldier-76": { playstyle: "中距離安定火力／自己回復／基本型DPS", fit: "基礎力で安定して貢献したい人。", avoid: "尖った個性や高難度コンボを求める人", scores: vector(2, 4, 2, 4, 2, 3, 4) },
  symmetra: { playstyle: "タレット／テレポーター／エリア構築", fit: "準備と設計で勝ちたい人。", avoid: "即興の撃ち合いだけで勝ちたい人", scores: vector(3, 2, 3, 5, 2, 5, 5) },
  torbjorn: { playstyle: "タレット防衛／中距離圧／エリア固定", fit: "自分の陣地を作って相手を消耗させたい人。", avoid: "スピード重視で常に動きたい人", scores: vector(2, 3, 2, 4, 2, 4, 5) },
  echo: { playstyle: "空中機動／バースト／コピー適応", fit: "柔軟で学習意欲が高く、創造的に刺すタイプ。", avoid: "空中操作が苦手な人", scores: vector(2, 4, 5, 5, 4, 3, 3) },
  freja: { playstyle: "クロスボウ精密射撃／縦機動／バースト", fit: "冷静な照準とポジション変更が得意な人。", avoid: "エイム精度への依存を避けたい人", scores: vector(2, 5, 4, 4, 3, 3, 4) },
  pharah: { playstyle: "空爆／高所圧／範囲ダメージ", fit: "大胆な角度取りが好きな人。", avoid: "ヒットスキャンに狙われるのが苦手な人", scores: vector(2, 3, 4, 4, 4, 3, 3) },
  sierra: { playstyle: "機動力＋ユーティリティ／索敵・展開型DPS", fit: "器用な立ち回りが好きな人。", avoid: "情報管理が苦手な人", scores: vector(3, 4, 4, 5, 3, 4, 3) },
  sombra: { playstyle: "ステルス／ハック／情報戦／バックライン妨害", fit: "情報・心理戦で勝ちたい人。", avoid: "正々堂々撃ち合いたい人", scores: vector(3, 3, 4, 5, 3, 4, 4) },
  anran: { playstyle: "炎上付与／近中距離フランク／機動的圧", fit: "直感的に攻めつつ継続ダメージで追い詰めたい人。", avoid: "リスクを避けたい人", scores: vector(2, 3, 4, 4, 4, 3, 2) },
  genji: { playstyle: "高機動フランク／リセット／ブレード勝負", fit: "美しいコンボを決めたい人。", avoid: "安定火力を求める人", scores: vector(2, 3, 5, 5, 5, 3, 3) },
  reaper: { playstyle: "近距離奇襲／タンク圧／自己回復", fit: "シンプルに近づいて倒すのが好きな人。", avoid: "遠距離で繊細に戦いたい人", scores: vector(2, 2, 2, 3, 4, 2, 2) },
  tracer: { playstyle: "高速フランク／時間管理／1v1圧", fit: "細かい判断を連続できる人。", avoid: "ゆっくり構えたい人", scores: vector(2, 4, 5, 5, 4, 3, 3) },
  vendetta: { playstyle: "近接剣撃／奇襲／高リスク高火力", fit: "大胆な接近と退き際の判断を楽しめる人。", avoid: "接近戦のリスクが苦手な人", scores: vector(2, 2, 4, 4, 5, 2, 2) },
  venture: { playstyle: "地中移動／バースト／近距離奇襲", fit: "型にハマらない動きで相手を驚かせたい人。", avoid: "遠距離で落ち着いて撃ちたい人", scores: vector(2, 3, 4, 4, 4, 3, 2) },
  ashe: { playstyle: "中長距離精密射撃／ダイナマイト／BOB展開", fit: "冷静に高所から火力を出したい人。", avoid: "近距離で暴れたい人", scores: vector(2, 5, 3, 4, 2, 3, 4) },
  cassidy: { playstyle: "中距離デュエル／対フランカー／確実なピック", fit: "落ち着いた1v1と正確な射撃が好きな人。", avoid: "高機動で逃げ回りたい人", scores: vector(2, 5, 3, 4, 2, 4, 4) },
  hanzo: { playstyle: "弓の高火力／予測射撃／索敵", fit: "読みと勘で当てるのが好きな人。", avoid: "連射で安定火力を出したい人", scores: vector(2, 5, 4, 4, 3, 3, 4) },
  sojourn: { playstyle: "機動力＋レールガン／中距離キャリー", fit: "エイムで試合を動かしたい人。", avoid: "エイム依存を避けたい人", scores: vector(2, 5, 4, 4, 3, 3, 3) },
  widowmaker: { playstyle: "長距離狙撃／一撃ピック／射線支配", fit: "孤独に集中して一撃で流れを変えたい人。", avoid: "近距離乱戦が好きな人", scores: vector(1, 5, 3, 4, 3, 2, 5) },
  ana: { playstyle: "遠距離ヒール／阻害／睡眠／司令塔", fit: "冷静に全体を見て戦術的に支援したい人。", avoid: "エイム回復が苦手な人", scores: vector(4, 4, 4, 5, 2, 5, 5) },
  baptiste: { playstyle: "高火力＋範囲回復／不死フィールド／高所管理", fit: "攻撃も回復も両立したい人。", avoid: "完全なヒーラー専念を求める人", scores: vector(3, 4, 4, 5, 2, 5, 4) },
  "jetpack-cat": { playstyle: "飛行支援／機動ヒール／味方追従", fit: "味方を機動的に助けたい人。", avoid: "空中操作が苦手な人", scores: vector(3, 2, 4, 5, 3, 5, 3) },
  lucio: { playstyle: "スピード支援／壁走り／集団テンポ操作", fit: "テンポとノリで流れを作れる人。", avoid: "後方で静かに回復したい人", scores: vector(4, 2, 5, 5, 4, 5, 2) },
  zenyatta: { playstyle: "火力支援／不和／超越／低機動高影響", fit: "少ない操作で大きな影響を出したい人。", avoid: "高機動な逃げ性能が欲しい人", scores: vector(3, 4, 2, 5, 2, 4, 5) },
  kiriko: { playstyle: "瞬間救助／機動ヒール／クナイ火力", fit: "味方をギリギリで救う判断力があり、攻撃もしたい人。", avoid: "攻撃と回復の切替が苦手な人", scores: vector(3, 4, 4, 5, 3, 5, 4) },
  lifeweaver: { playstyle: "救出／位置調整／高回復／守備支援", fit: "観察力と優しさが強い人。", avoid: "攻撃的にキルを取りたい人", scores: vector(3, 1, 3, 5, 1, 5, 5) },
  mercy: { playstyle: "単体支援／蘇生／ダメージブースト／機動生存", fit: "味方の良さを引き出すのが好きな人。", avoid: "自分でキルを取りたい人", scores: vector(2, 1, 3, 5, 2, 5, 5) },
  moira: { playstyle: "範囲回復／自己生存／リソース管理／簡単操作", fit: "生き残りながら安定回復したい人。", avoid: "精密なクラッチを求める人", scores: vector(2, 1, 2, 4, 2, 4, 4) },
  brigitte: { playstyle: "対フランカー／護衛／近距離支援", fit: "味方を守る番人タイプ。", avoid: "遠距離で安全にヒールしたい人", scores: vector(3, 1, 2, 5, 2, 5, 5) },
  illari: { playstyle: "火力支援／設置ヒール／中距離エイム", fit: "攻撃的なサポートが好きな人。", avoid: "回復だけに集中したい人", scores: vector(2, 5, 3, 4, 2, 4, 4) },
  juno: { playstyle: "機動支援／スピードリング／広範囲補助", fit: "軽やかに動いて味方全体を押し上げたい人。", avoid: "一点集中のポケット支援だけをしたい人", scores: vector(3, 3, 4, 5, 3, 5, 3) },
  mizuki: { playstyle: "結界・傘系支援／生存補助／守備的ユーティリティ", fit: "守りから勝ち筋を作るサポートが好きな人。", avoid: "自分からキルを取りに行く攻撃型を求める人", scores: vector(3, 2, 3, 5, 1, 5, 5) },
  wuyang: { playstyle: "水流操作／機動回復／ユーティリティ支援", fit: "流れを読んで味方を動かすのが好きな人。", avoid: "単純なヒールビームだけを求める人", scores: vector(3, 2, 4, 5, 2, 5, 4) }
};

const roleQuestions = {
  tank: [
    {
      id: "tankStyle",
      title: "1. どんな前線の作り方が好き？",
      options: [
        ["shield", "盾や守りで味方を前に進めたい"],
        ["dive", "一気に飛び込んで敵を崩したい"],
        ["brawl", "近距離で圧をかけ続けたい"],
        ["control", "位置取りと妨害でエリアを支配したい"]
      ]
    },
    {
      id: "tankJob",
      title: "2. チームで一番やりたい仕事は？",
      options: [
        ["initiate", "最初に仕掛ける"],
        ["protect", "味方を守る"],
        ["disrupt", "敵の陣形を乱す"],
        ["anchor", "前線を安定させる"]
      ]
    },
    {
      id: "tankRange",
      title: "3. 戦いやすい距離は？",
      options: [
        ["close", "近距離"],
        ["mid", "中距離"],
        ["mobile", "距離を素早く変えたい"]
      ]
    },
    {
      id: "tankSurvive",
      title: "4. 生き残り方の好みは？",
      options: [
        ["armor", "硬さで耐える"],
        ["barrier", "バリアや防御で受ける"],
        ["selfheal", "自己回復で粘る"],
        ["mobility", "機動力で避ける"]
      ]
    },
    {
      id: "tankDamage",
      title: "5. 攻撃方法の好みは？",
      options: [
        ["melee", "近接攻撃"],
        ["shotgun", "ショットガン系"],
        ["projectile", "投射物"],
        ["beam", "ビームや継続火力"]
      ]
    },
    {
      id: "tankPace",
      title: "6. 試合中のテンポは？",
      options: [
        ["fast", "速く動きたい"],
        ["steady", "落ち着いて進めたい"],
        ["patient", "チャンスを待って決めたい"]
      ]
    },
    {
      id: "tankDifficulty",
      title: "7. 操作難易度の好みは？",
      options: [
        ["simple", "扱いやすい方がいい"],
        ["technical", "少しテクニカルでもいい"],
        ["high", "難しくても強みが大きい方がいい"]
      ]
    }
  ],
  damage: [
    {
      id: "damageStyle",
      title: "1. どうやってキルを取りたい？",
      options: [
        ["hitscan", "正確な射撃で倒したい"],
        ["flank", "裏取りや奇襲で倒したい"],
        ["burst", "一瞬の火力で倒したい"],
        ["control", "エリア制圧で追い詰めたい"]
      ]
    },
    {
      id: "damageRange",
      title: "2. 得意な距離は？",
      options: [
        ["close", "近距離"],
        ["mid", "中距離"],
        ["long", "遠距離"]
      ]
    },
    {
      id: "damageAim",
      title: "3. エイムの好みは？",
      options: [
        ["tracking", "追いエイム"],
        ["flick", "単発・フリック"],
        ["projectile", "弾速や偏差を読む"],
        ["lowaim", "エイム負担は軽め"]
      ]
    },
    {
      id: "damageMobility",
      title: "4. 機動力はどれくらい欲しい？",
      options: [
        ["high", "高い機動力が欲しい"],
        ["medium", "ほどほどでいい"],
        ["low", "移動より火力や安定感"]
      ]
    },
    {
      id: "damageTeam",
      title: "5. チームへの関わり方は？",
      options: [
        ["pick", "重要な敵を落とす"],
        ["pressure", "前線に圧をかける"],
        ["utility", "妨害や補助で有利を作る"]
      ]
    },
    {
      id: "damageRisk",
      title: "6. リスクの取り方は？",
      options: [
        ["safe", "安全に火力を出したい"],
        ["high", "危険でも大きく勝負したい"],
        ["setup", "準備して刺さる動きがしたい"]
      ]
    },
    {
      id: "damageDifficulty",
      title: "7. 操作難易度の好みは？",
      options: [
        ["simple", "扱いやすい方がいい"],
        ["technical", "アビリティ管理も楽しみたい"],
        ["high", "難しくても極めたい"]
      ]
    }
  ],
  support: [
    {
      id: "supportStyle",
      title: "1. どんな支援が好き？",
      options: [
        ["heal", "回復を厚くしたい"],
        ["save", "味方を救う動きがしたい"],
        ["damage", "攻撃にも参加したい"],
        ["speed", "味方を動かして有利を作りたい"]
      ]
    },
    {
      id: "supportRange",
      title: "2. 支援しやすい距離は？",
      options: [
        ["close", "味方の近く"],
        ["mid", "中距離"],
        ["long", "後方から広く見る"]
      ]
    },
    {
      id: "supportAim",
      title: "3. エイムはどれくらい使いたい？",
      options: [
        ["aim", "しっかり狙いたい"],
        ["moderate", "ほどほどに使いたい"],
        ["low", "エイム負担は軽めがいい"]
      ]
    },
    {
      id: "supportSurvive",
      title: "4. 自衛の好みは？",
      options: [
        ["escape", "逃げやすさ重視"],
        ["duel", "自分で撃ち返したい"],
        ["protect", "守りのスキルで耐えたい"]
      ]
    },
    {
      id: "supportUtility",
      title: "5. 便利スキルで重視したいものは？",
      options: [
        ["cleanse", "状態異常や危険を解除したい"],
        ["boost", "味方を強化したい"],
        ["control", "敵を妨害したい"],
        ["position", "味方の位置を助けたい"]
      ]
    },
    {
      id: "supportPace",
      title: "6. 好きなテンポは？",
      options: [
        ["fast", "素早く動きたい"],
        ["steady", "落ち着いて支えたい"],
        ["reactive", "ピンチに反応したい"]
      ]
    },
    {
      id: "supportDifficulty",
      title: "7. 操作難易度の好みは？",
      options: [
        ["simple", "扱いやすい方がいい"],
        ["technical", "判断力で差をつけたい"],
        ["high", "難しくても強力なヒーローがいい"]
      ]
    }
  ]
};

const recommendationRules = {
  tank: {
    tankStyle: {
      shield: ["reinhardt", "sigma", "ramattra", "orisa"],
      dive: ["winston", "dva", "doomfist", "wrecking-ball", "hazard"],
      brawl: ["junker-queen", "mauga", "roadhog", "reinhardt", "zarya"],
      control: ["sigma", "orisa", "ramattra", "zarya", "hazard"]
    },
    tankJob: {
      initiate: ["winston", "doomfist", "reinhardt", "junker-queen", "dva"],
      protect: ["zarya", "dva", "sigma", "reinhardt", "orisa"],
      disrupt: ["wrecking-ball", "doomfist", "hazard", "roadhog", "winston"],
      anchor: ["orisa", "sigma", "ramattra", "mauga", "reinhardt"]
    },
    tankRange: {
      close: ["reinhardt", "junker-queen", "roadhog", "mauga", "doomfist"],
      mid: ["sigma", "orisa", "ramattra", "zarya", "dva"],
      mobile: ["dva", "winston", "wrecking-ball", "doomfist", "hazard"]
    },
    tankSurvive: {
      armor: ["orisa", "mauga", "ramattra", "reinhardt"],
      barrier: ["sigma", "reinhardt", "ramattra", "winston", "zarya"],
      selfheal: ["roadhog", "mauga", "junker-queen", "hazard"],
      mobility: ["dva", "winston", "doomfist", "wrecking-ball"]
    },
    tankDamage: {
      melee: ["reinhardt", "ramattra", "doomfist", "junker-queen"],
      shotgun: ["roadhog", "junker-queen", "dva", "hazard"],
      projectile: ["sigma", "orisa", "ramattra", "winston"],
      beam: ["zarya", "winston", "mauga", "orisa"]
    },
    tankPace: {
      fast: ["dva", "winston", "doomfist", "wrecking-ball", "hazard"],
      steady: ["orisa", "sigma", "ramattra", "reinhardt"],
      patient: ["zarya", "roadhog", "sigma", "junker-queen"]
    },
    tankDifficulty: {
      simple: ["orisa", "reinhardt", "mauga", "roadhog"],
      technical: ["sigma", "zarya", "dva", "ramattra", "junker-queen"],
      high: ["doomfist", "wrecking-ball", "winston", "hazard"]
    }
  },
  damage: {
    damageStyle: {
      hitscan: ["soldier-76", "cassidy", "ashe", "sojourn", "widowmaker"],
      flank: ["tracer", "genji", "sombra", "reaper", "venture"],
      burst: ["junkrat", "pharah", "hanzo", "cassidy", "vendetta"],
      control: ["mei", "symmetra", "torbjorn", "bastion", "sierra"]
    },
    damageRange: {
      close: ["reaper", "tracer", "genji", "venture", "vendetta"],
      mid: ["soldier-76", "cassidy", "sojourn", "bastion", "echo"],
      long: ["widowmaker", "ashe", "hanzo", "pharah", "freja"]
    },
    damageAim: {
      tracking: ["soldier-76", "sojourn", "tracer", "bastion", "sombra"],
      flick: ["cassidy", "ashe", "widowmaker", "hanzo", "freja"],
      projectile: ["pharah", "junkrat", "echo", "genji", "venture"],
      lowaim: ["symmetra", "torbjorn", "mei", "reaper", "junkrat"]
    },
    damageMobility: {
      high: ["tracer", "genji", "echo", "pharah", "venture"],
      medium: ["sojourn", "sombra", "cassidy", "reaper", "vendetta"],
      low: ["bastion", "torbjorn", "widowmaker", "symmetra", "ashe"]
    },
    damageTeam: {
      pick: ["widowmaker", "ashe", "cassidy", "genji", "tracer"],
      pressure: ["bastion", "soldier-76", "junkrat", "pharah", "sojourn"],
      utility: ["sombra", "mei", "symmetra", "torbjorn", "echo"]
    },
    damageRisk: {
      safe: ["soldier-76", "torbjorn", "ashe", "mei", "bastion"],
      high: ["tracer", "genji", "reaper", "venture", "pharah"],
      setup: ["sombra", "symmetra", "junkrat", "widowmaker", "hanzo"]
    },
    damageDifficulty: {
      simple: ["soldier-76", "reaper", "bastion", "torbjorn", "junkrat"],
      technical: ["mei", "sombra", "symmetra", "echo", "venture"],
      high: ["tracer", "genji", "widowmaker", "hanzo", "sojourn"]
    }
  },
  support: {
    supportStyle: {
      heal: ["moira", "mercy", "baptiste", "ana", "lifeweaver"],
      save: ["kiriko", "baptiste", "lifeweaver", "brigitte", "mercy"],
      damage: ["zenyatta", "illari", "baptiste", "ana", "kiriko"],
      speed: ["lucio", "juno", "jetpack-cat", "kiriko", "brigitte"]
    },
    supportRange: {
      close: ["brigitte", "lucio", "moira", "jetpack-cat", "mizuki"],
      mid: ["kiriko", "baptiste", "juno", "illari", "lifeweaver"],
      long: ["ana", "zenyatta", "mercy", "illari", "wuyang"]
    },
    supportAim: {
      aim: ["ana", "illari", "baptiste", "zenyatta", "kiriko"],
      moderate: ["juno", "kiriko", "lucio", "wuyang", "mizuki"],
      low: ["mercy", "moira", "lifeweaver", "brigitte", "jetpack-cat"]
    },
    supportSurvive: {
      escape: ["kiriko", "moira", "lucio", "mercy", "juno"],
      duel: ["zenyatta", "illari", "baptiste", "kiriko", "brigitte"],
      protect: ["brigitte", "baptiste", "lifeweaver", "ana", "wuyang"]
    },
    supportUtility: {
      cleanse: ["kiriko", "baptiste", "lifeweaver", "ana"],
      boost: ["mercy", "ana", "juno", "zenyatta", "lucio"],
      control: ["ana", "zenyatta", "brigitte", "lucio", "mizuki"],
      position: ["lifeweaver", "lucio", "juno", "mercy", "jetpack-cat"]
    },
    supportPace: {
      fast: ["lucio", "juno", "kiriko", "mercy", "jetpack-cat"],
      steady: ["baptiste", "illari", "zenyatta", "lifeweaver", "wuyang"],
      reactive: ["kiriko", "baptiste", "ana", "moira", "brigitte"]
    },
    supportDifficulty: {
      simple: ["mercy", "moira", "brigitte", "lucio", "lifeweaver"],
      technical: ["baptiste", "kiriko", "illari", "juno", "wuyang"],
      high: ["ana", "zenyatta", "lucio", "kiriko", "mizuki"]
    }
  }
};

const form = document.querySelector("#playstyleForm");
const questionFields = document.querySelector("#questionFields");
const roleQuestionIntro = document.querySelector("#roleQuestionIntro");
const diagnosisButton = document.querySelector("#diagnosisButton");
const diagnosisStatus = document.querySelector("#diagnosisStatus");
const resultList = document.querySelector("#resultList");

const state = {
  heroes: new Map(),
  selectedRole: ""
};

init();

async function init() {
  bindEvents();
  state.heroes = await loadHeroes();
  renderRoleQuestions("");
}

function bindEvents() {
  form.addEventListener("input", () => {
    const role = getSelectedRole();
    if (role !== state.selectedRole) {
      state.selectedRole = role;
      renderRoleQuestions(role);
      renderEmpty(role);
    }
    updateButtonState();
  });

  form.addEventListener("reset", () => {
    window.setTimeout(() => {
      state.selectedRole = "";
      renderRoleQuestions("");
      updateButtonState();
      renderEmpty("");
    }, 0);
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const answers = getAnswers();
    renderResults(calculateRecommendations(answers), answers);
  });
}

function renderRoleQuestions(role) {
  const questions = roleQuestions[role] || [];
  roleQuestionIntro.innerHTML = role
    ? `<p>${roleLabels[role]}専用の7つの質問に答えてください。</p>`
    : "<p>ロールを選ぶと、そのロール専用の7つの質問が表示されます。</p>";

  questionFields.innerHTML = questions.map((question) => `
    <fieldset class="question-card">
      <legend>${escapeHtml(question.title)}</legend>
      ${question.options.map(([value, label]) => `
        <label><input type="radio" name="${escapeHtml(question.id)}" value="${escapeHtml(value)}"> ${escapeHtml(label)}</label>
      `).join("")}
    </fieldset>
  `).join("");
}

function updateButtonState() {
  const role = getSelectedRole();
  const answers = getAnswers();
  diagnosisButton.disabled = !role || roleQuestions[role].some((question) => !answers[question.id]);
}

function getSelectedRole() {
  return new FormData(form).get("selectedRole") || "";
}

function getAnswers() {
  return Object.fromEntries(new FormData(form).entries());
}

function calculateRecommendations(answers) {
  const role = answers.selectedRole;
  const allowedHeroes = new Set(rolePools[role] || []);
  const userScores = buildUserScores(answers, roleQuestions[role] || []);

  return [...allowedHeroes]
    .map((key) => {
      const profile = heroProfiles[key];
      if (!profile) {
        return null;
      }
      const distance = getProfileDistance(userScores, profile.scores);
      return {
        key,
        role,
        distance,
        match: getMatchPercent(distance),
        reasons: getClosestAxes(userScores, profile.scores),
        profile
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.distance - b.distance || getDisplayName(a.key).localeCompare(getDisplayName(b.key), "ja"))
    .slice(0, 5)
    .map((result, index) => ({
      ...result,
      rank: index + 1
    }));
}

function renderResults(results, answers) {
  const role = answers.selectedRole;
  const answerLabels = roleQuestions[role]
    .map((question) => question.options.find(([value]) => value === answers[question.id])?.[1])
    .filter(Boolean);
  const userScores = buildUserScores(answers, roleQuestions[role] || []);
  const dominantAxes = getDominantAxes(userScores);

  diagnosisStatus.innerHTML = `
    <h2>${escapeHtml(roleLabels[role])}おすすめ TOP ${results.length}</h2>
    <p>${escapeHtml(dominantAxes.join(" / "))}が強めのプレイスタイルです。</p>
    <p>${escapeHtml(answerLabels.join(" / "))}</p>
  `;
  resultList.innerHTML = results.map(renderResultCard).join("");
}

function renderResultCard(result) {
  const hero = state.heroes.get(result.key) || {};
  const name = getDisplayName(result.key, hero);
  const role = hero.role || result.role || "hero";
  const portrait = hero.portrait || "";
  const heroUrl = `index.html?hero=${encodeURIComponent(result.key)}`;
  return `
    <article class="result-card role-${escapeHtml(role)}">
      <div class="result-rank">${result.rank}</div>
      <a class="result-hero-link" href="${heroUrl}" aria-label="${escapeHtml(`${name}の詳細を見る`)}">
        ${portrait ? `<img src="${portrait}" alt="${escapeHtml(name)}">` : `<div class="result-initial">${escapeHtml(name.slice(0, 1))}</div>`}
      </a>
      <div>
        <p class="eyebrow">${escapeHtml(roleLabels[role] || "ヒーロー")}</p>
        <h3>${escapeHtml(name)}</h3>
        <p class="result-score">おすすめ度 ${escapeHtml(result.match)}%</p>
        <p>${escapeHtml(result.profile.fit)}</p>
        <p class="result-detail">${escapeHtml(result.profile.playstyle)}</p>
        <p class="result-tags">${escapeHtml(result.reasons.join("、"))}が近いヒーローです。</p>
        <p class="result-detail">合いにくいかも: ${escapeHtml(result.profile.avoid)}</p>
      </div>
    </article>
  `;
}

function buildUserScores(answers, questions) {
  const totals = vector(0, 0, 0, 0, 0, 0, 0);
  let count = 0;

  questions.forEach((question) => {
    const answer = answers[question.id];
    const score = optionScores[question.id]?.[answer];
    if (!score) {
      return;
    }
    diagnosisAxes.forEach((axis) => {
      totals[axis] += score[axis];
    });
    count += 1;
  });

  if (!count) {
    return vector(3, 3, 3, 3, 3, 3, 3);
  }

  const averaged = {};
  diagnosisAxes.forEach((axis) => {
    averaged[axis] = totals[axis] / count;
  });
  return averaged;
}

function getProfileDistance(userScores, heroScores) {
  const total = diagnosisAxes.reduce((sum, axis) => {
    return sum + Math.abs((userScores[axis] || 3) - (heroScores[axis] || 3));
  }, 0);
  return total / diagnosisAxes.length;
}

function getMatchPercent(distance) {
  return Math.max(1, Math.min(99, Math.round((1 - distance / 4) * 100)));
}

function getClosestAxes(userScores, heroScores) {
  return diagnosisAxes
    .map((axis) => ({
      axis,
      distance: Math.abs((userScores[axis] || 3) - (heroScores[axis] || 3)),
      userValue: userScores[axis] || 3
    }))
    .sort((a, b) => a.distance - b.distance || b.userValue - a.userValue)
    .slice(0, 3)
    .map(({ axis }) => axisLabels[axis]);
}

function getDominantAxes(userScores) {
  return diagnosisAxes
    .map((axis) => ({ axis, value: userScores[axis] || 3 }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 3)
    .map(({ axis }) => axisLabels[axis]);
}

function renderEmpty(role = state.selectedRole) {
  diagnosisStatus.innerHTML = role
    ? `<h2>${escapeHtml(roleLabels[role])}の質問に答えてください</h2><p>7つすべて選ぶと、おすすめヒーローTOP5を表示します。</p>`
    : "<h2>最初にロールを選んでください</h2><p>タンク、ダメージ、サポートの中から選ぶと専用の質問が表示されます。</p>";
  resultList.innerHTML = "";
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
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return await response.json();
  } finally {
    clearTimeout(timeoutId);
  }
}

function getDisplayName(key, hero = {}) {
  return heroNameJa[key] || hero.name || key;
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  }[char]));
}

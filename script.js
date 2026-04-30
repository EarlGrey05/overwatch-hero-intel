const API_BASE = "https://overfast-api.tekrop.fr";
const FALLBACK_URLS = ["data/fallback-heroes.json", "fallback-heroes.json"];
const JP_DETAILS_URLS = ["data/hero-details-jp.json", "hero-details-jp.json"];
const OFFICIAL_JA_URLS = ["data/official-ja-details.json", "official-ja-details.json"];
const MARKDOWN_GUIDE_URLS = ["data/markdown-official-guide.json", "markdown-official-guide.json"];
const ROLE_ORDER = { tank: 0, damage: 1, support: 2 };
const ROLE_LABELS = { tank: "タンク", damage: "ダメージ", support: "サポート", hero: "ヒーロー" };

const dvaOfficialJa = {
  nameJa: "D.Va",
  main: "フュージョン・キャノン / ライト・ガン",
  ultimate: "自爆 / メック召喚",
  abilities: [
    {
      name: "フュージョン・キャノン",
      tier: "ability",
      description: "近距離用のオートマチック兵装。範囲攻撃に適している",
      icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/1b8dd81bd8353ce0a66009578dc4d7b6a51464e5bc7898010053ff46159f4fa1.png"
    },
    {
      name: "ライト・ガン",
      tier: "ability",
      description: "オートマチック・ウェポン",
      icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/969a72050f376bf6ee5ed5550a8033cdd661f2f9883c1229e9ee70dd3ae58ec4.png"
    },
    {
      name: "ブースター",
      tier: "ability",
      description: "進行方向に飛び上がる",
      icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/7076c739fe2c1d11f4f118d9e22a3d8f66303242434b71a7e4451e62f5d27b65.png"
    },
    {
      name: "ディフェンス・マトリックス",
      tier: "ability",
      description: "正面からの投射物をブロックする",
      icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/e3806878b38cbab585c4d48e05f2dd63817a36a4f69cedbaf62fd3af6ca5bbd2.png"
    },
    {
      name: "マイクロ・ミサイル",
      tier: "ability",
      description: "爆発するロケット弾を一斉に発射する",
      icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/adcd1c898f2ab66779554711451303ee83ca15b70a0951e18964520f5f02566a.png"
    },
    {
      name: "自爆",
      tier: "ultimate",
      description: "メックをオーバーロードさせてから脱出する。メックは一定時間後に爆発する",
      icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/3ae91694dd2901ced5b3c6789b686fbda4175f807abe602101df6a26bfdf3491.png"
    },
    {
      name: "メック召喚",
      tier: "ultimate",
      description: "新しいメックを召喚する",
      icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/7117851e322ccefb98a710f926daffe1aabee9d47662c26d35c938c633897e71.png"
    },
    {
      name: "緊急脱出！",
      tier: "ability",
      description: "メックが破壊された際、緊急脱出する",
      icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/3aa95031ecc236c99d902971910edece23982e95743630e949b1259ba48f5c63.png"
    }
  ],
  powers: [
    {
      name: "マイナーパーク: バニー・パワー",
      description: "〈緊急脱出！〉後、一時的に75の追加ライフを得る。〈メック召喚〉のダメージ範囲が50%広がる",
      icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/54ead00f47feb653f1f96d36df958d12a4d8134f800e6047985011ee5e636f2c.png"
    },
    {
      name: "マイナーパーク: 延長ブースター",
      description: "〈ブースター〉の体当たりダメージが40%増加する。また、〈ブースター〉の体当たりに成功すると、同アビリティの持続時間が0.5秒長くなる",
      icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/b608a2bec9030da11e1ba0aaaa09276ab5bbd50f5c4b29b937c6fea7292145b0.png"
    },
    {
      name: "メジャーパーク: シールド・システム",
      description: "150のライフをシールドに変換する。〈ディフェンス・マトリックス〉で吸収したダメージの25%分、シールドが回復する",
      icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/8c050a50706ca610e8a4500865366d993e644125f1b2a987e6c763d9cc5d7763.png"
    },
    {
      name: "メジャーパーク: フュージョン・エイム",
      description: "Rを押すことで〈フュージョン・キャノン〉の弾の拡散が3秒間、75%抑えられる",
      icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/8399d146264d0b180cf50a2e96661d7ae408a4a7eb60cad67c80812a18c35f1a.png"
    }
  ]
};

const officialJaOverrides = {
  dva: dvaOfficialJa,
  reinhardt: {
    nameJa: "ラインハルト",
    main: "ロケット・ハンマー",
    ultimate: "アース・シャター",
    abilities: [
      {
        name: "ロケット・ハンマー",
        tier: "ability",
        description: "威力抜群の近接武器",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/22c800a8529b46a64f391cd432c94023dca2745ef9c9eec52ad9a7843d7df4e5.png"
      },
      {
        name: "チャージ",
        tier: "ability",
        description: "前方に突進し、敵を壁に叩きつける",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/6b7b226ab508dc7a45908b0613dc889558cf2cc217c04d072940e0a539ac56aa.png"
      },
      {
        name: "ファイア・ストライク",
        tier: "ability",
        description: "火炎弾を発射する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/ca90071b2e0c9cbf5a6e91e580682c73456298b88e34d40d7bf5eb5c098173a1.png"
      },
      {
        name: "バリア・フィールド",
        tier: "ability",
        description: "長押しで自身の前方にエネルギー・バリアを展開する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/423dec435587464e24a663cdd4f35178020854e1f924af5902eebba5be9607f2.png"
      },
      {
        name: "アース・シャター",
        tier: "ultimate",
        description: "正面の敵すべてをノックダウン状態にする",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/c5c5d0db3af35de00d60dd68e6350a540febbbac094bafaf0663f25ae4dcfd2b.png"
      }
    ],
    powers: [
      {
        name: "マイナーパーク: クルセイダーの焔",
        description: "敵をスタンさせると、〈ファイア・ストライク〉のチャージが1つ回復する（最大3回分チャージ可能）",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/c52c47ea96e1485d5eefb4b968b8ddd3c85705023f9696f4d5ea9c70887e060f.png"
      },
      {
        name: "マイナーパーク: クルセイダーの覚悟",
        description: "〈バリア・フィールド〉の展開中、ライフ回復のパッシブが75%早く発動する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/c5b0de9c882813ed237ae4822f9059b9c496f5b249ceeb79fdb2fbc4cff05e07.png"
      },
      {
        name: "メジャーパーク: シールド・スラム",
        description: "〈バリア・フィールド〉の展開中に使用すると、ノックバック攻撃を繰り出す",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/f439f368062a58b9ee190afb5d4ea3ad28692d298600292f1f47e6e68151d108.png"
      },
      {
        name: "メジャーパーク: 燃え上がる憤怒",
        description: "〈ファイア・ストライク〉が敵1人にヒットするごとに2秒間、攻撃速度が25%上がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/543ee152a75898b667a5c0a0127326b36716df02b6e2baace4bb0d9784571c6a.png"
      }
    ]
  },
  winston: {
    nameJa: "ウィンストン",
    main: "テスラ・キャノン",
    ultimate: "プライマル・レイジ",
    abilities: [
      {
        name: "テスラ・キャノン",
        tier: "ability",
        description: "前方に電撃を放つ。長押しで充電し、放すと溜めた電気を発射する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/bee62b73fa25c243366aa1334aaac2d3b14b626156155895c4355dc3601ecb27.png"
      },
      {
        name: "ジャンプ・パック",
        tier: "ability",
        description: "前方に大きく跳躍する。敵の上に直接着地するとダメージを与える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/2bdebd912f34716becf022295dd66d83abd6d156dde2aad43c87498445050f62.png"
      },
      {
        name: "バリア・プロジェクター",
        tier: "ability",
        description: "敵の攻撃から身を守るバリア・ドームを展開する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/37fc72590a04cbcc4d8ddc3b839e853640a617bad0b6ce8904f6ebe8f07400ba.png"
      },
      {
        name: "プライマル・レイジ",
        tier: "ultimate",
        description: "ライフが大幅に増加するが跳躍とパンチしかできなくなってしまう",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/3dc843c002049f4c954545f8a11570fb347caddb24365a8839563e2302a2ad7c.png"
      }
    ],
    powers: [
      {
        name: "マイナーパーク: エレクトリック・チャージ",
        description: "〈テスラ・キャノン〉のメイン攻撃でダメージを与えた敵1人につき、移動速度が10%増える（最大30%）",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/cd3ce407e3817830cf930bdf156b96669a9d811f73a2ed9cd421e6b27b64cc9c.png"
      },
      {
        name: "マイナーパーク: ヘビー・ランディング",
        description: "〈プライマル・レイジ〉の発動中、〈ジャンプ・パック〉のダメージと攻撃範囲が、滞空時間に応じて最大75%上がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/e75d5742d239f04d14979fee4015ecd173b21786324b88739721b1b75db500fa.png"
      },
      {
        name: "メジャーパーク: チェイン・ライトニング",
        description: "サブ攻撃をフルチャージすると、電撃がさらに最大2人の敵へと伝播する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/07057b7cb8a72dfe55a0880562ab4afbe9a056e226e19c3c1ae6e2fa88d59c14.png"
      },
      {
        name: "メジャーパーク: 回復バリア",
        description: "〈バリア・プロジェクター〉内にいる味方のライフが毎秒30回復する（自身を含む）",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/92c7620c5f92eb1eabb51b9ffeeab93e6be9e0966e7981b3cf515f3fe6ae27ae.png"
      }
    ]
  },
  domina: {
    nameJa: "ドミナ",
    main: "フォトン・マグナム",
    ultimate: "パノプティコン",
    abilities: [
      {
        name: "フォトン・マグナム",
        tier: "ability",
        description: "中距離まで届くビームを放つ。最後まで放射し続けると、高威力のショットへと変化する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/6a661b5275bfbc67f584a80c080b17b7cb4d91d665294b9bbb364e9bcf31812b.png"
      },
      {
        name: "バリア・アレイ",
        tier: "ability",
        description: "複数のパネルで構成されたバリアを設置する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/909e0bb235934d7961a51fe41f90fadafaee33784b8199f62c92f3dd946da76f.png"
      },
      {
        name: "ソニック・リパルサー",
        tier: "ability",
        description: "敵を押しのける。その際に壁へとぶつかった敵はスタン状態になる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/7f54ab0fa0be464fe670b61ee5665e5b3b562909f2e9afa7ad1b95e568e91b1f.png"
      },
      {
        name: "クリスタル・チャージ",
        tier: "ability",
        description: "着弾後に爆発するクリスタルを投射する。再入力で爆発のタイミングを制御することも可能",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/e2a15136441c63461f9c187e39d902fd64710aebc7e87d8430839cc083ca9b45.png"
      },
      {
        name: "パノプティコン",
        tier: "ultimate",
        description: "硬質光のバリアを投射して、敵を閉じ込める。バリアは一定時間経つと爆発する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/5685ed099de9b6438a493e6060d692bd10ce08424cff88a767dc5b13a7edcb5e.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: 効率的デザイン",
        tier: "minor",
        description: "〈バリア・アレイ〉使用時、自己回復のパッシブが発動する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/e875e96eb7ae576aadb73eda105c4c75c7d6ee8e838db32d7f157e381eaff665.png"
      },
      {
        name: "マイナー・パーク: マグナム・ブースター",
        tier: "minor",
        description: "〈フォトン・マグナム〉の射程が20%伸びる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/8525083a67878879365273e04f3a6b2f8585b804f457a4b34b005d52204a70cc.png"
      },
      {
        name: "メジャー・パーク: ディスラプティブ・デトネーション",
        tier: "major",
        description: "〈クリスタル・チャージ〉の爆発がヒットした敵の移動速度が2秒間、40%下がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/7dc9179235d865d3d3725fec2c7dce9a042a727dd2715028e30484ca97610336.png"
      },
      {
        name: "メジャー・パーク: パワー・ムーブ",
        tier: "major",
        description: "敵を〈バリア・アレイ〉へと〈ソニック・リパルサー〉で衝突させ、スタン状態に追い込めるようになる。その際のダメージは100%増える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/b323ce262b4a78ac62179d862e48600b093d296fbcc3bdc98b5b34bc65b5e864.png"
      }
    ]
  },
  doomfist: {
    nameJa: "ドゥームフィスト",
    main: "ハンド・キャノン",
    ultimate: "メテオ・ストライク",
    abilities: [
      {
        name: "ハンド・キャノン",
        tier: "ability",
        description: "近距離で有効な範囲攻撃武器。リロードは自動で行われる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/3b3a99fadfbd19067a787782d7152ae500ada480f40ae773b9c6d5f8909dd80f.png"
      },
      {
        name: "ロケット・パンチ",
        tier: "ability",
        description: "長押しでパワーをチャージし、離すと前方に突進して敵を吹き飛ばす。さらに敵を壁に叩き付けると追加ダメージを与える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/79fa2ac1beeaaecc23735e2bc41068a99838c76ff626a12ac07fcdc5efd70bd9.png"
      },
      {
        name: "サイズミック・スラム",
        tier: "ability",
        description: "狙った方向にジャンプし、地面を砕く",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/4bc170a43b0d19921079fefcf16e66d720019271e37303413971b12e0ced9eca.png"
      },
      {
        name: "パワー・ブロック",
        tier: "ability",
        description: "前方からの攻撃を防御する。ブロックしたダメージが大きいと〈ロケット・パンチ〉の威力が高まる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/2af34b2442543da4b3a588ae8791c2b9f8a24cf5e17c935f146a7c88b0d02bd4.png"
      },
      {
        name: "メテオ・ストライク",
        tier: "ultimate",
        description: "Qで上空に飛ぶ。着地点を指定後、アビリティ3で地上に突撃する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/dd68ed0cdc85d2bd688a487dc0778cd64e7dc1d11f8e4d5e7bbf421fb1144315.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: ワン・ツー",
        tier: "minor",
        description: "〈ロケット・パンチ〉で敵を壁に叩きつけると、〈ハンド・キャノン〉が全弾+2発追加でリロードされる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/cba3de1c0d4fa0f5283b1a5490952d52ba3e6de9b1e01fde4241bf3bfe453b07.png"
      },
      {
        name: "マイナー・パーク: 適者生存",
        tier: "minor",
        description: "敵をキルすると、〈攻撃は最大の防御なり〉により25の追加ライフを得る。また、得られる追加ライフの最大値が50増える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/0eaf218a00f6a8070c4ead8272cb00113022d89d145a94bf3cebb812b062798f.png"
      },
      {
        name: "メジャー・パーク: アフターショック",
        tier: "major",
        description: "〈サイズミック・スラム〉がヒットした敵の移動速度が2秒間、40%下がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/8fd3cab5cd978820e2d79bf8180d3b76bfdf22cdf622cf8671bba3924385f025.png"
      },
      {
        name: "メジャー・パーク: パワー・マトリックス",
        tier: "major",
        description: "〈パワー・ブロック〉を発動した直後の1秒間、投射物を吸収する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/0b831053f68b3255806c0da470c2c8b9a8fff17f5bd04839bba0fa407618ea43.png"
      }
    ]
  }
};

const heroSearchAliases = {
  ana: ["アナ", "あな"],
  anran: ["アンラン", "あんらん"],
  ashe: ["アッシュ", "あっしゅ"],
  baptiste: ["バティスト", "ばてぃすと"],
  bastion: ["バスティオン", "ばすてぃおん"],
  brigitte: ["ブリギッテ", "ぶりぎって", "ブリ", "ぶり"],
  cassidy: ["キャスディ", "きゃすでぃ", "マクリー", "まくりー"],
  domina: ["ドミナ", "どみな"],
  doomfist: ["ドゥームフィスト", "どぅーむふぃすと", "ドゥーム", "どぅーむ"],
  dva: ["ディーバ", "でぃーば", "ディーヴァ", "でぃーヴぁ", "d.va", "dva"],
  echo: ["エコー", "えこー"],
  emre: ["エムレ", "えむれ"],
  freja: ["フレイヤ", "ふれいや", "フレヤ", "ふれや"],
  genji: ["ゲンジ", "げんじ"],
  hanzo: ["ハンゾー", "はんぞー", "ハンゾウ", "はんぞう"],
  hazard: ["ハザード", "はざーど"],
  illari: ["イラリー", "いらりー"],
  "jetpack-cat": ["ジェットパックキャット", "じぇっとぱっくきゃっと", "猫", "ねこ"],
  "junker-queen": ["ジャンカークイーン", "じゃんかーくいーん", "ジャンカー", "じゃんかー"],
  junkrat: ["ジャンクラット", "じゃんくらっと", "ジャンク", "じゃんく"],
  juno: ["ジュノ", "じゅの"],
  kiriko: ["キリコ", "きりこ"],
  lifeweaver: ["ライフウィーバー", "らいふうぃーばー", "ライフウィーバ", "らいふうぃーば"],
  lucio: ["ルシオ", "るしお"],
  mauga: ["マウガ", "まうが"],
  mei: ["メイ", "めい"],
  mercy: ["マーシー", "まーしー"],
  mizuki: ["ミズキ", "みずき"],
  moira: ["モイラ", "もいら"],
  orisa: ["オリーサ", "おりーさ"],
  pharah: ["ファラ", "ふぁら"],
  ramattra: ["ラマットラ", "らまっとら", "ラマ", "らま"],
  reaper: ["リーパー", "りーぱー"],
  reinhardt: ["ラインハルト", "らいんはると", "ライン", "らいん"],
  roadhog: ["ロードホッグ", "ろーどほっぐ", "ホッグ", "ほっぐ"],
  sierra: ["シエラ", "しえら"],
  sigma: ["シグマ", "しぐま"],
  sojourn: ["ソジョーン", "そじょーん", "ソージョーン", "そーじょーん"],
  "soldier-76": ["ソルジャー", "そるじゃー", "ソルジャー76", "そるじゃー76"],
  sombra: ["ソンブラ", "そんぶら"],
  symmetra: ["シンメトラ", "しんめとら", "シンメ", "しんめ"],
  torbjorn: ["トールビョーン", "とーるびょーん", "トールビョルン", "とーるびょるん", "タレ爺", "たれじい"],
  tracer: ["トレーサー", "とれーさー"],
  vendetta: ["ヴェンデッタ", "ゔぇんでった", "ベンデッタ", "べんでった"],
  venture: ["ベンチャー", "べんちゃー", "ヴェンチャー", "ゔぇんちゃー"],
  widowmaker: ["ウィドウメイカー", "うぃどうめいかー", "ウィドウ", "うぃどう"],
  winston: ["ウィンストン", "うぃんすとん"],
  "wrecking-ball": ["レッキングボール", "れっきんぐぼーる", "ハモンド", "はもんど", "ボール", "ぼーる"],
  wuyang: ["ウーヤン", "うーやん", "ウーヤング", "うーやんぐ"],
  zarya: ["ザリア", "ざりあ"],
  zenyatta: ["ゼニヤッタ", "ぜにやった", "ゼニ", "ぜに"]
};

const heroDescriptionsJa = {
  ana: "遠距離から味方を回復し、敵を妨害するサポートヒーローです。",
  anran: "高い機動力で側面から圧力をかけるダメージヒーローです。",
  ashe: "精密射撃とダイナマイトで中距離を支配するダメージヒーローです。",
  baptiste: "回復と火力を両立し、味方の生存力を高めるサポートヒーローです。",
  bastion: "形態を切り替えながら高い継続火力を出すダメージヒーローです。",
  brigitte: "近接戦と範囲回復で前線を支えるサポートヒーローです。",
  cassidy: "正確な単発射撃で敵を仕留める中距離向けダメージヒーローです。",
  domina: "バリアと妨害でチームの前線を作るタンクヒーローです。",
  doomfist: "コンボと機動力で敵陣を崩すタンクヒーローです。",
  dva: "機動力と防御マトリックスで味方を守るタンクヒーローです。",
  echo: "空中機動と多彩な攻撃で敵を追い詰めるダメージヒーローです。",
  emre: "独自の武装で戦況に合わせて圧力をかけるダメージヒーローです。",
  freja: "クロスボウを使い、精密射撃と機動力で戦うダメージヒーローです。",
  genji: "手裏剣と高い機動力で敵の隙を突くダメージヒーローです。",
  hanzo: "弓による高火力の狙撃と索敵を得意とするダメージヒーローです。",
  hazard: "近距離で敵を押し込み、前線を荒らすタンクヒーローです。",
  illari: "太陽エネルギーを使い、回復と精密射撃をこなすサポートヒーローです。",
  "jetpack-cat": "機動力を活かして味方を支援するサポートヒーローです。",
  "junker-queen": "近距離戦と継続ダメージで敵を削るタンクヒーローです。",
  junkrat: "爆発物でエリアを制圧するダメージヒーローです。",
  juno: "機動支援と回復でチームを動かすサポートヒーローです。",
  kiriko: "札と鈴で味方を守り、クナイで反撃するサポートヒーローです。",
  lifeweaver: "位置操作と回復で味方を救うサポートヒーローです。",
  lucio: "音楽で味方の回復や移動速度を支援するサポートヒーローです。",
  mauga: "二丁のチェーンガンで前線を押し広げるタンクヒーローです。",
  mei: "凍結技術で敵の動きを制限するダメージヒーローです。",
  mercy: "回復、蘇生、ダメージブーストで味方を支えるサポートヒーローです。",
  mizuki: "味方の生存を助けながら戦線を整えるサポートヒーローです。",
  moira: "回復とダメージを切り替えながらリソースを管理するサポートヒーローです。",
  orisa: "耐久力と妨害で前線を維持するタンクヒーローです。",
  pharah: "空中からロケットで範囲火力を出すダメージヒーローです。",
  ramattra: "形態を切り替えて遠距離と近距離を戦うタンクヒーローです。",
  reaper: "近距離で高火力を出し、自己回復しながら戦うダメージヒーローです。",
  reinhardt: "巨大な盾とハンマーで味方を守るタンクヒーローです。",
  roadhog: "フックで敵を引き寄せ、近距離で仕留めるタンクヒーローです。",
  sierra: "偵察力と射撃能力で戦場を動かすダメージヒーローです。",
  sigma: "重力を操り、盾と投射物で戦うタンクヒーローです。",
  sojourn: "レールガンのエネルギーを溜めて高火力を出すダメージヒーローです。",
  "soldier-76": "扱いやすい自動小銃と自己回復を持つダメージヒーローです。",
  sombra: "ハックとステルスで敵の行動を妨害するダメージヒーローです。",
  symmetra: "タレットとテレポーターでエリアを作るダメージヒーローです。",
  torbjorn: "タレットとリベットガンで防衛線を築くダメージヒーローです。",
  tracer: "時間を操る機動力で敵の側面を突くダメージヒーローです。",
  vendetta: "近接戦を中心に敵へ圧力をかけるダメージヒーローです。",
  venture: "地中移動と短射程火力で奇襲するダメージヒーローです。",
  widowmaker: "遠距離から敵を狙撃するダメージヒーローです。",
  winston: "ジャンプで敵陣に入り、バリアで戦場を分断するタンクヒーローです。",
  "wrecking-ball": "高い機動力で敵陣をかき乱すタンクヒーローです。",
  wuyang: "水の力で回復、攻撃、移動支援を行うサポートヒーローです。",
  zarya: "バリアでエネルギーを溜め、ビーム火力を高めるタンクヒーローです。",
  zenyatta: "オーブで味方を回復し、敵へダメージを通しやすくするサポートヒーローです。"
};

const weaponStats = {
  ana: { weapon: "Biotic Rifle", damage: "75", fire: "単発 / スコープ可", crit: "無効（Headhunterパーク時のみ x2: 150）", note: "味方には同量の回復。" },
  anran: { weapon: "Zhuque Fans", damage: "22 x 2 / 44", fire: "2連投射物", crit: "有効 x2: 44 x 2 / 88", note: "Fan The Flamesはビームのためクリティカル不可。" },
  ashe: { weapon: "The Viper", damage: "35 / ADS 75", fire: "腰撃ち / ADS", crit: "有効 x2: 70 / ADS 150", note: "距離減衰あり。" },
  baptiste: { weapon: "Biotic Launcher", damage: "25 x 3 / 75", fire: "3点バースト", crit: "有効 x2: 50 x 3 / 150", note: "サブ射撃は回復弾。" },
  bastion: { weapon: "Configuration: Recon", damage: "23", fire: "自動射撃", crit: "有効 x2: 46", note: "Assault形態はクリティカル不可。" },
  brigitte: { weapon: "Rocket Flail", damage: "45", fire: "近接", crit: "無効", note: "命中でインスパイアが発動。" },
  cassidy: { weapon: "Peacekeeper", damage: "70", fire: "単発", crit: "有効 x2: 140", note: "距離減衰あり。" },
  domina: { weapon: "Photon Magnum", damage: "60", fire: "ビーム / チャージ射撃", crit: "一部有効 x1.5: 90（チャージ射撃のみ）", note: "通常ビーム部分はクリティカル不可。" },
  doomfist: { weapon: "Hand Cannon", damage: "5 x 11 / 55", fire: "投射ショットガン", crit: "有効 x2: 10 x 11 / 110", note: "自動で弾が再装填される。" },
  dva: { weapon: "フュージョン・キャノン", damage: "2 x 11 / 22", fire: "散弾", crit: "有効 x2: 4 x 11 / 44", note: "射撃中もリロード不要。メック外ではライト・ガンを使用。" },
  echo: { weapon: "Tri-Shot", damage: "17 x 3 / 51", fire: "三角形の弾を発射", crit: "有効 x2: 34 x 3 / 102", note: "中距離で扱いやすい。" },
  emre: { weapon: "Synthetic Burst Rifle", damage: "22 x 3 / 66", fire: "3点バースト", crit: "有効 x2: 44 x 3 / 132", note: "ADS時も同じ基礎ダメージ。" },
  freja: { weapon: "Revdraw Crossbow", damage: "30", fire: "連射 / Take Aim", crit: "有効 x2: 60（Take Aim直撃は70）", note: "Take Aimの爆発部分はクリティカル不可。" },
  genji: { weapon: "Shuriken", damage: "27 x 3 / 81", fire: "直線 / 扇状", crit: "有効 x2: 54 x 3 / 162", note: "直線・扇状どちらもクリティカル可。" },
  hanzo: { weapon: "Storm Bow", damage: "25 - 125", fire: "チャージ弓", crit: "有効 x2: 50 - 250", note: "チャージ量で威力変化。" },
  hazard: { weapon: "Bonespur", damage: "7.5 x 10 / 75", fire: "投射ショットガン", crit: "有効 x2: 15 x 10 / 150", note: "近距離で最大火力。" },
  illari: { weapon: "Solar Rifle", damage: "25 - 75", fire: "チャージ単発", crit: "有効 x1.5: 37.5 - 112.5", note: "時間経過で威力が戻る。" },
  "jetpack-cat": { weapon: "Biotic Pawjectiles", damage: "24", fire: "投射ショットガン", crit: "一部有効 x2: paw弾のみ 8", note: "中心弾はクリティカル対象外。" },
  "junker-queen": { weapon: "Scattergun", damage: "8 x 10 / 80", fire: "ショットガン", crit: "有効 x2: 16 x 10 / 160", note: "近距離向け。" },
  junkrat: { weapon: "Frag Launcher", damage: "45直撃 + 80爆風", fire: "バウンド弾", crit: "無効", note: "爆発武器はヘッドショット不可。" },
  juno: { weapon: "Mediblaster", damage: "6 x 12 / 72", fire: "バースト", crit: "有効 x1.5: 9 x 12 / 108（ダメージのみ）", note: "味方には回復。" },
  kiriko: { weapon: "Kunai", damage: "60", fire: "投射物", crit: "有効 x2: 120", note: "正確なヘッドショットが強力。" },
  lifeweaver: { weapon: "Thorn Volley", damage: "6 x 2 / 12", fire: "連射", crit: "有効 x2: 12 x 2 / 24", note: "サブ武器として使用。" },
  lucio: { weapon: "Sonic Amplifier", damage: "20 x 4 / 80", fire: "4点バースト", crit: "有効 x2: 40 x 4 / 160", note: "弾速あり。" },
  mauga: { weapon: "Incendiary / Volatile Chaingun", damage: "4", fire: "連射", crit: "有効 x2: 8（燃焼ダメージは対象外）", note: "燃焼とクリティカル補助が重要。" },
  mei: { weapon: "Endothermic Blaster", damage: "5.5 x 20 / 秒", fire: "ビーム", crit: "無効", note: "サブ射撃のIcicleは有効 x2: 170。" },
  mercy: { weapon: "Caduceus Blaster", damage: "20", fire: "投射物", crit: "有効 x2: 40", note: "通常は味方支援が主役。" },
  mizuki: { weapon: "Spirit Glaive", damage: "30 + 継続30", fire: "投射物", crit: "有効 x2: 直撃60 + 継続30", note: "継続ダメージ部分はクリティカル対象外。" },
  moira: { weapon: "Biotic Grasp", damage: "80 / 秒", fire: "ビーム", crit: "無効", note: "Alt Fireは65/秒、自動ロック寄りのビーム。" },
  orisa: { weapon: "Augmented Fusion Driver", damage: "14", fire: "熱管理式の連射", crit: "有効 x2: 28", note: "リロード不要、過熱あり。" },
  pharah: { weapon: "Rocket Launcher", damage: "140直撃 + 80爆風", fire: "ロケット", crit: "無効", note: "爆発武器はヘッドショット不可。" },
  ramattra: { weapon: "Void Accelerator", damage: "5", fire: "高速投射物", crit: "有効 x2: 10", note: "ネメシス形態のPummelはクリティカル不可。" },
  reaper: { weapon: "Hellfire Shotguns", damage: "5.75 x 20 / 115", fire: "二丁ショットガン", crit: "有効 x2: 11.5 x 20 / 230", note: "近距離で高火力。" },
  reinhardt: { weapon: "ロケット・ハンマー", damage: "100", fire: "近接スイング", crit: "無効", note: "範囲内の複数敵に命中。" },
  roadhog: { weapon: "Scrap Gun", damage: "7 x 25 / 175", fire: "投射ショットガン", crit: "有効 x2: 14 x 25 / 350", note: "フック後の追撃が強力。" },
  sierra: { weapon: "Helix Rifle", damage: "9 x 2 / 18", fire: "投射物", crit: "有効 x2: 18 x 2 / 36", note: "連射で継続火力を出す。" },
  sigma: { weapon: "Hyperspheres", damage: "20直撃 + 40爆風", fire: "反射する球体", crit: "無効", note: "爆発込みで1発最大60。" },
  sojourn: { weapon: "Railgun", damage: "9", fire: "連射", crit: "有効 x2: 18（Charged Shotはx1.5: 最大180）", note: "ヒットでサブ射撃のエネルギーを獲得。" },
  "soldier-76": { weapon: "Heavy Pulse Rifle", damage: "19", fire: "自動小銃", crit: "有効 x2: 38", note: "安定した中距離火力。" },
  sombra: { weapon: "Machine Pistol", damage: "8", fire: "連射", crit: "有効 x2: 16", note: "ハックや奇襲と合わせる。" },
  symmetra: { weapon: "Photon Projector", damage: "60 / 120 / 180 / 秒", fire: "ビーム", crit: "無効", note: "照射継続で段階上昇。" },
  torbjorn: { weapon: "Rivet Gun", damage: "70", fire: "単発", crit: "有効 x2: 140", note: "サブ射撃は散弾で最大125、クリティカル可。" },
  tracer: { weapon: "Pulse Pistols", damage: "5.75 x 2 / 11.5", fire: "二丁連射", crit: "有効 x2: 11.5 x 2 / 23", note: "近距離で全弾を当てるほど強い。" },
  vendetta: { weapon: "Palatine Fang", damage: "45 / 120", fire: "近接コンボ", crit: "無効", note: "オーバーヘッド攻撃は120だがヘッドショットではない。" },
  venture: { weapon: "Smart Excavator", damage: "35直撃 + 40爆風", fire: "短射程の衝撃弾", crit: "無効", note: "爆風あり。" },
  widowmaker: { weapon: "Widow's Kiss", damage: "14 / ADS最大120", fire: "自動小銃 / スナイパー", crit: "有効: 通常x2: 28、ADS x2.5: 最大300", note: "チャージ量で威力変化。" },
  winston: { weapon: "テスラ・キャノン", damage: "70 / 秒", fire: "範囲ビーム", crit: "無効", note: "複数敵に連鎖。サブ攻撃はチャージして電撃を発射。" },
  "wrecking-ball": { weapon: "Quad Cannons", damage: "5", fire: "連射", crit: "有効 x2: 10", note: "機動力で射線を作る。" },
  wuyang: { weapon: "Xuanwu Staff", damage: "30未チャージ / 100チャージ", fire: "操作できる水弾", crit: "無効", note: "直撃ボーナスと爆風の合計値。" },
  zarya: { weapon: "Particle Cannon", damage: "95 - 175 / 秒", fire: "ビーム", crit: "無効", note: "エネルギー量で変化。" },
  zenyatta: { weapon: "Orb of Destruction", damage: "50", fire: "投射物", crit: "有効 x2: 100", note: "チャージ一斉射撃も可能。" }
};

const abilityDescriptionsJa = {
  "ana:Biotic Rifle": "味方を回復し、敵にダメージを与える長射程ライフルです。",
  "ana:Sleep Dart": "敵を短時間眠らせて行動不能にします。",
  "ana:Biotic Grenade": "味方の回復量を増やし、敵の回復を妨害するグレネードです。",
  "ana:Nano Boost": "味方1人を強化し、与えるダメージと耐久力を高めます。",
  "ashe:The Viper": "腰撃ちと照準射撃を使い分けるレバーアクションライフルです。",
  "ashe:Dynamite": "投げた爆薬を爆発させ、範囲内の敵に継続ダメージを与えます。",
  "ashe:Coach Gun": "敵を吹き飛ばし、自分も後方へ移動できるショットガンです。",
  "ashe:B.O.B.": "B.O.B.を呼び出し、敵を打ち上げて自動攻撃させます。",
  "bastion:Configuration: Recon": "移動しながら中距離射撃を行う通常形態です。",
  "bastion:Configuration: Assault": "短時間、移動可能な高火力ガトリング形態に変形します。",
  "bastion:A-36 Tactical Grenade": "壁で跳ね返り、敵や地面に付着して爆発するグレネードです。",
  "bastion:Configuration: Artillery": "砲撃地点を指定し、広範囲へ爆発ダメージを与えます。",
  "cassidy:Peacekeeper": "高威力のリボルバーで正確な射撃を行います。",
  "cassidy:Combat Roll": "移動しながらリロードし、受けるダメージを抑えます。",
  "cassidy:Flashbang": "近くの敵を妨害する投てきアビリティです。",
  "cassidy:Deadeye": "視界内の敵をロックオンし、高威力の射撃を行います。",
  "dva:Fusion Cannons": "近距離で強い散弾を連射します。",
  "dva:Defense Matrix": "前方の投射物を一定時間消します。",
  "dva:Boosters": "向いている方向へ高速移動し、接触した敵を押しのけます。",
  "dva:Micro Missiles": "小型ミサイルを連続発射します。",
  "dva:Self-Destruct": "メックを自爆させ、広範囲に大ダメージを与えます。",
  "genji:Shuriken": "手裏剣を直線または扇状に投げます。",
  "genji:Deflect": "正面から受けた投射物を跳ね返します。",
  "genji:Swift Strike": "前方へ素早く斬り抜け、敵を倒すと再使用できます。",
  "genji:Dragonblade": "刀を抜き、短時間強力な近接攻撃を行います。",
  "hanzo:Storm Bow": "チャージして威力を高める弓です。",
  "hanzo:Sonic Arrow": "着弾地点周辺の敵を味方に表示します。",
  "hanzo:Storm Arrows": "複数の矢を素早く連射できます。",
  "hanzo:Lunge": "空中で横方向へ跳びます。",
  "hanzo:Dragonstrike": "壁を貫通する龍を放ち、範囲内の敵に大ダメージを与えます。",
  "junker-queen:Scattergun": "近距離向けのショットガンです。",
  "junker-queen:Jagged Blade": "ナイフを投げ、再使用で引き戻します。",
  "junker-queen:Commanding Shout": "自分と周囲の味方に一時的な体力と移動速度を付与します。",
  "junker-queen:Carnage": "斧で前方を攻撃し、傷による継続ダメージを与えます。",
  "junker-queen:Rampage": "突進して敵に傷を与え、回復を妨害します。",
  "junkrat:Frag Launcher": "跳ねるグレネードを発射します。",
  "junkrat:Concussion Mine": "起爆できる地雷で敵や自分を吹き飛ばします。",
  "junkrat:Steel Trap": "踏んだ敵を短時間動けなくする罠です。",
  "junkrat:RIP-Tire": "爆発するタイヤを操作して敵に大ダメージを与えます。",
  "kiriko:Healing Ofuda": "味方を追尾する札で回復します。",
  "kiriko:Kunai": "クリティカル時に高いダメージを出す投射武器です。",
  "kiriko:Swift Step": "味方の位置へ瞬間移動します。",
  "kiriko:Protection Suzu": "味方を短時間無敵化し、悪影響を解除します。",
  "kiriko:Kitsune Rush": "狐の道を作り、味方の移動速度や攻撃速度を高めます。",
  "lucio:Sonic Amplifier": "音波弾を連射し、サブ射撃で敵を吹き飛ばします。",
  "lucio:Crossfade": "回復と移動速度上昇の曲を切り替えます。",
  "lucio:Amp It Up": "現在流している曲の効果を一時的に強化します。",
  "lucio:Sound Barrier": "周囲の味方に大きな一時シールドを付与します。",
  "mercy:Caduceus Staff": "味方を回復、または与えるダメージを強化します。",
  "mercy:Caduceus Blaster": "自衛用のブラスターです。",
  "mercy:Guardian Angel": "味方の位置へ素早く飛びます。",
  "mercy:Resurrect": "倒れた味方を復活させます。",
  "mercy:Valkyrie": "短時間飛行し、支援能力を強化します。",
  "moira:Biotic Grasp": "味方を回復するビームと、敵からエネルギーを吸収するビームを使います。",
  "moira:Biotic Orb": "回復またはダメージを与える球体を放ちます。",
  "moira:Fade": "短時間姿を消し、素早く移動します。",
  "moira:Coalescence": "味方を回復し敵にダメージを与える長射程ビームを放ちます。",
  "pharah:Rocket Launcher": "爆風を伴うロケットを発射します。",
  "pharah:Jump Jet": "上空へ素早く飛び上がります。",
  "pharah:Concussive Blast": "爆風で敵を吹き飛ばします。",
  "pharah:Barrage": "大量のロケットを連射します。",
  "reaper:Hellfire Shotguns": "近距離で高火力を出す二丁ショットガンです。",
  "reaper:Wraith Form": "短時間無敵になり、移動しながらリロードします。",
  "reaper:Shadow Step": "指定地点へテレポートします。",
  "reaper:Death Blossom": "周囲にショットガンを乱射して大ダメージを与えます。",
  "reinhardt:Rocket Hammer": "広い範囲を攻撃できる近接武器です。",
  "reinhardt:Barrier Field": "大きなバリアで味方を守ります。",
  "reinhardt:Charge": "前方へ突進し、敵を壁に叩きつけます。",
  "reinhardt:Fire Strike": "貫通する炎の衝撃波を飛ばします。",
  "reinhardt:Earthshatter": "前方の敵を転倒させる衝撃波を放ちます。",
  "sojourn:Railgun": "連射でエネルギーを溜め、サブ射撃で高威力の弾を撃ちます。",
  "sojourn:Power Slide": "地面を滑り、ジャンプへつなげられる移動技です。",
  "sojourn:Disruptor Shot": "範囲内の敵に継続ダメージを与えるエネルギー弾です。",
  "sojourn:Overclock": "レールガンのエネルギーを自動で充填し、強力な射撃を連発できます。",
  "soldier-76:Heavy Pulse Rifle": "安定した自動小銃です。",
  "soldier-76:Helix Rockets": "小型ロケットをまとめて発射します。",
  "soldier-76:Sprint": "前方へ素早く走ります。",
  "soldier-76:Biotic Field": "周囲の味方を回復するフィールドを展開します。",
  "soldier-76:Tactical Visor": "視界内の敵へ自動で照準を合わせます。",
  "sombra:Machine Pistol": "近距離向けの連射武器です。",
  "sombra:Hack": "敵のアビリティ使用を妨害し、追加ダメージを狙いやすくします。",
  "sombra:Virus": "敵に継続ダメージを与える投射物です。",
  "sombra:Translocator": "投げたビーコンの位置へ素早く移動します。",
  "sombra:EMP": "周囲の敵にダメージを与え、バリアやアビリティを妨害します。",
  "tracer:Pulse Pistols": "近距離で高い連射力を持つ二丁拳銃です。",
  "tracer:Blink": "移動方向へ短距離テレポートします。",
  "tracer:Recall": "数秒前の位置と体力状態へ戻ります。",
  "tracer:Pulse Bomb": "敵や地形にくっつく強力な爆弾を投げます。",
  "widowmaker:Widow's Kiss": "自動小銃とスナイパーを切り替えられる武器です。",
  "widowmaker:Grappling Hook": "フックを使って高所や離れた場所へ移動します。",
  "widowmaker:Venom Mine": "敵が近づくと毒を与える地雷を設置します。",
  "widowmaker:Infra-Sight": "敵の位置を味方全員に表示します。",
  "winston:Tesla Cannon": "近くの敵へ電撃を放つ範囲武器です。",
  "winston:Jump Pack": "指定方向へ大きく跳び、着地時にダメージを与えます。",
  "winston:Barrier Projector": "球状のバリアを展開します。",
  "winston:Primal Rage": "体力が増え、近接攻撃とジャンプで敵を吹き飛ばします。",
  "zarya:Particle Cannon": "エネルギー量に応じて威力が上がるビーム武器です。",
  "zarya:Particle Barrier": "自分を守るバリアを張り、受けたダメージをエネルギーに変えます。",
  "zarya:Projected Barrier": "味方にバリアを付与し、受けたダメージをエネルギーに変えます。",
  "zarya:Graviton Surge": "敵を一点に引き寄せる重力弾を発射します。",
  "zenyatta:Orb of Destruction": "単発またはチャージでエネルギー弾を撃ちます。",
  "zenyatta:Orb of Harmony": "味方に回復オーブを付与します。",
  "zenyatta:Orb of Discord": "敵に被ダメージ増加のオーブを付与します。",
  "zenyatta:Transcendence": "短時間無敵になり、周囲の味方を高速回復します。"
};

const state = {
  heroes: [],
  fallbackDetails: {},
  jpDetails: {},
  officialJaDetails: {},
  markdownGuide: {},
  details: new Map(),
  role: "all",
  query: "",
  selectedKey: ""
};

const heroGrid = document.querySelector("#heroGrid");
const heroDetail = document.querySelector("#heroDetail");
const statusText = document.querySelector("#status");
const searchInput = document.querySelector("#heroSearch");
const roleTabs = document.querySelectorAll(".role-tab");

init();

async function init() {
  bindEvents();
  loadSupplementalData();
  applyDvaOfficialJapaneseData();
  try {
    const heroes = await fetchJson(`${API_BASE}/heroes`, 7000);
    state.heroes = sortHeroes(heroes);
    statusText.textContent = `OverFast APIから${heroes.length}人の最新一覧を取得しました。`;
  } catch (error) {
    const fallback = await loadFallbackData();
    state.heroes = sortHeroes(fallback.heroes);
    state.fallbackDetails = fallback.details;
    statusText.innerHTML = `<span class="error">ライブ取得に失敗。</span>フォールバック表示中です。`;
  }
  renderHeroes();
  if (state.heroes.length) {
    selectHero(state.heroes[0].key);
  }
}

async function loadSupplementalData() {
  const [jpDetails, officialJaDetails, markdownGuide] = await Promise.all([
    loadJapaneseDetails(),
    loadOfficialJapaneseDetails(),
    loadMarkdownGuide()
  ]);
  state.jpDetails = jpDetails;
  state.officialJaDetails = officialJaDetails;
  state.markdownGuide = markdownGuide;
  applyDvaOfficialJapaneseData();
  if (state.selectedKey && state.details.has(state.selectedKey)) {
    renderDetail(state.selectedKey, state.details.get(state.selectedKey));
  }
}

function bindEvents() {
  searchInput.addEventListener("input", (event) => {
    state.query = normalizeSearchText(event.target.value);
    renderHeroes();
  });

  roleTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      roleTabs.forEach((item) => item.classList.remove("active"));
      tab.classList.add("active");
      state.role = tab.dataset.role;
      renderHeroes();
    });
  });
}

function renderHeroes() {
  const filtered = state.heroes.filter((hero) => {
    const matchesRole = state.role === "all" || hero.role === state.role;
    const matchesQuery = getHeroSearchText(hero).includes(state.query);
    return matchesRole && matchesQuery;
  });

  heroGrid.innerHTML = filtered.map((hero) => `
    <button class="hero-button ${hero.key === state.selectedKey ? "active" : ""}" data-key="${hero.key}" title="${escapeHtml(hero.name)}">
      <span class="role-dot ${hero.role}"></span>
      <img src="${hero.portrait}" alt="${escapeHtml(hero.name)}">
      <span>${escapeHtml(hero.name)}</span>
    </button>
  `).join("");

  heroGrid.querySelectorAll(".hero-button").forEach((button) => {
    button.addEventListener("click", () => selectHero(button.dataset.key));
  });
}

async function selectHero(key) {
  state.selectedKey = key;
  renderHeroes();
  heroDetail.className = "hero-detail";
  heroDetail.innerHTML = `<div class="empty-state"><p class="eyebrow">読み込み中</p><h2>ヒーロー情報を取得中...</h2></div>`;

  try {
    const detail = await getHeroDetail(key);
    renderDetail(key, detail);
  } catch (error) {
    const fallback = await loadFallbackData();
    state.fallbackDetails = fallback.details;
    const detail = state.fallbackDetails[key];
    if (detail) {
      renderDetail(key, detail);
      return;
    }
    heroDetail.innerHTML = `<div class="empty-state"><p class="eyebrow error">エラー</p><h2>詳細を取得できませんでした</h2><p>ネットワーク接続を確認して、もう一度ヒーローを選んでください。</p></div>`;
  }
}

async function getHeroDetail(key) {
  if (state.details.has(key)) {
    return state.details.get(key);
  }
  const detail = await fetchJson(`${API_BASE}/heroes/${key}`, 7000);
  state.details.set(key, detail);
  return detail;
}

function renderDetail(key, hero) {
  const stats = weaponStats[key];
  const officialGuide = state.officialJaDetails[key];
  const markdownGuide = state.markdownGuide[key];
  const abilities = hero.abilities || [];
  const perks = [...(hero.perks?.minor || []), ...(hero.perks?.major || [])];
  const hp = hero.hitpoints || {};
  const primary = abilities[0];

  heroDetail.innerHTML = `
    <div class="hero-hero">
      <div class="portrait-wrap">
        <img src="${hero.portrait}" alt="${escapeHtml(hero.name)}">
      </div>
      <div class="hero-copy">
        <p class="eyebrow">${escapeHtml(formatRole(hero.role))} / ${escapeHtml(formatSubrole(hero.subrole))}</p>
        <h2>${escapeHtml(hero.name)}</h2>
        <p>${escapeHtml(getHeroDescription(key, hero))}</p>
        <div class="meta-pills">
          <span class="pill">ロール: ${escapeHtml(formatRole(hero.role))}</span>
          <span class="pill">タイプ: ${escapeHtml(formatSubrole(hero.subrole))}</span>
          <span class="pill">拠点: ${escapeHtml(hero.location || "-")}</span>
        </div>
        <div class="stat-strip">
          <span class="stat">体力 <strong>${hp.health ?? "-"}</strong></span>
          <span class="stat">アーマー <strong>${hp.armor ?? 0}</strong></span>
          <span class="stat">シールド <strong>${hp.shields ?? 0}</strong></span>
          <span class="stat">合計 <strong>${hp.total ?? "-"}</strong></span>
        </div>
      </div>
    </div>

    <div class="content-grid">
      <div class="section">
        <h3>メイン攻撃</h3>
        ${renderDamageBox(stats, primary)}
        <h3>アビリティ / ウルト</h3>
        <div class="ability-list">
          ${renderAbilityInfoList(abilities, markdownGuide, officialGuide)}
        </div>
      </div>
      <aside class="section">
        <h3>パーク / 追加情報</h3>
        <div class="perk-list">
          ${renderPowerInfoList(officialGuide?.powers?.length ? officialGuide.powers : perks, markdownGuide)}
        </div>
      </aside>
    </div>
  `;
}

function renderDamageBox(stats, primary) {
  if (!stats) {
    return `
      <div class="damage-box">
        <strong>${escapeHtml(primary?.name || "Primary weapon")}</strong>
        <p class="small-note">${escapeHtml(getAbilityDescription(state.selectedKey, primary) || "このヒーローのメイン攻撃です。数値はパッチで変わるため、最新情報も確認してください。")}</p>
      </div>
    `;
  }

  return `
    <div class="damage-box">
      <strong>${escapeHtml(stats.weapon)}</strong>
      <dl>
        <dt>ダメージ</dt><dd>${escapeHtml(stats.damage)}</dd>
        <dt>クリティカル</dt><dd>${escapeHtml(stats.crit || "未確認")}</dd>
        <dt>射撃方式</dt><dd>${escapeHtml(stats.fire)}</dd>
      </dl>
    </div>
  `;
}

function renderJapaneseAbilityGuide(guide) {
  if (!guide) {
    return "<p class='small-note'>日本語のアビリティ補足は確認できませんでした。</p>";
  }

  const rows = [
    ["メイン補足", guide.main],
    ["通常アビリティ", guide.abilities],
    ["ウルト", guide.ultimate]
  ].filter(([, value]) => value);

  if (!rows.length) {
    return "<p class='small-note'>日本語のアビリティ補足は確認できませんでした。</p>";
  }

  return `
    <div class="guide-box">
      ${rows.map(([label, value]) => `
        <div class="guide-row">
          <strong>${escapeHtml(label)}</strong>
          <p>${escapeHtml(value)}</p>
        </div>
      `).join("")}
    </div>
  `;
}

function renderJapaneseAbilityCards(guide) {
  const cards = [
    ...splitJapaneseGuideLine(guide.abilities, "通常"),
    ...splitJapaneseGuideLine(guide.ultimate, "ウルト")
  ];

  if (!cards.length) {
    return "<p>アビリティ情報がありません。</p>";
  }

  return cards.map((card) => `
    <article class="ability-card japanese-ability-card">
      <span class="ability-type">${escapeHtml(card.type)}</span>
      <div>
        <h3>${escapeHtml(card.name)}</h3>
        <p>${escapeHtml(card.description)}</p>
      </div>
    </article>
  `).join("");
}

function splitJapaneseGuideLine(value = "", type) {
  return value
    .split(" / ")
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const separator = part.indexOf("：");
      if (separator === -1) {
        return { type, name: type, description: part };
      }
      return {
        type,
        name: part.slice(0, separator).trim(),
        description: part.slice(separator + 1).trim()
      };
    });
}

function renderAbility(ability) {
  const source = ability.description || "";
  return `
    <article class="ability-card">
      <img src="${ability.icon || ""}" alt="">
      <div>
        <h3>${escapeHtml(ability.name)}</h3>
        <p class="source-text">${escapeHtml(source)}</p>
        <p>${escapeHtml(translateOfficialText(source))}</p>
      </div>
    </article>
  `;
}

function renderAbilityIcon(ability) {
  return `
    <button class="icon-only-card" type="button" title="${escapeHtml(ability.name)}" aria-label="${escapeHtml(ability.name)}">
      <img src="${ability.icon || ""}" alt="">
    </button>
  `;
}

function renderAbilityInfoList(abilities, markdownGuide, officialGuide) {
  if (officialGuide?.source === "official-ja-override") {
    if (officialGuide.abilities.some((ability) => ability.tier)) {
      return renderAbilityGroups(officialGuide.abilities);
    }
    return officialGuide.abilities.map((ability, index) => renderInfoCard({
      icon: ability.icon || abilities[index]?.icon,
      label: "公式",
      name: ability.name,
      description: ability.description
    })).join("");
  }

  const guideCards = [
    ...splitSlashList(markdownGuide?.abilities).map((name) => ({ name, type: "アビリティ" })),
    ...splitSlashList(markdownGuide?.ultimate).map((name) => ({ name, type: "ウルト" }))
  ];

  if (guideCards.length) {
    return guideCards.map((card, index) => {
      const icon = abilities[index]?.icon || "";
      const official = findOfficialAbilityDescription(card.name, officialGuide);
      return renderInfoCard({
        icon,
        label: card.type,
        name: card.name,
        description: official || `${card.name}に関するアビリティです。`
      });
    }).join("");
  }

  return abilities.map((ability) => renderInfoCard({
    icon: ability.icon,
    label: "公式",
    name: ability.name,
    description: translateOfficialText(ability.description)
  })).join("") || "<p class='small-note'>アビリティ情報がありません。</p>";
}

function renderAbilityGroups(abilities = []) {
  const groups = [
    { key: "ability", title: "アビリティ" },
    { key: "ultimate", title: "ウルト" }
  ];

  const html = groups.map((group) => {
    const groupAbilities = abilities.filter((ability) => ability.tier === group.key);
    if (!groupAbilities.length) {
      return "";
    }
    return `
      <div class="info-group">
        <h3>${group.title}</h3>
        <div class="stack">
          ${groupAbilities.map((ability) => renderInfoCard({
            icon: ability.icon,
            label: group.title,
            name: ability.name,
            description: ability.description
          })).join("")}
        </div>
      </div>
    `;
  }).join("");

  return html || abilities.map((ability) => renderInfoCard({
    icon: ability.icon,
    label: "公式",
    name: ability.name,
    description: ability.description
  })).join("") || "<p class='small-note'>アビリティ情報がありません。</p>";
}

function renderOfficialAbility(ability) {
  return `
    <article class="ability-card japanese-ability-card">
      <span class="ability-type">公式</span>
      <div>
        <h3>${escapeHtml(ability.name)}</h3>
        <p>${escapeHtml(ability.description)}</p>
      </div>
    </article>
  `;
}

function renderPerk(perk) {
  const source = perk.description || "";
  return `
    <article class="perk-card">
      <img src="${perk.icon || ""}" alt="">
      <div>
        <h3>${escapeHtml(perk.name)}</h3>
        <p class="source-text">${escapeHtml(source)}</p>
        <p>${escapeHtml(translateOfficialText(source))}</p>
      </div>
    </article>
  `;
}

function renderPerkIcon(perk) {
  return `
    <button class="icon-only-card" type="button" title="${escapeHtml(perk.name)}" aria-label="${escapeHtml(perk.name)}">
      ${perk.icon ? `<img src="${perk.icon}" alt="">` : "<span class=\"perk-tier\">公式</span>"}
    </button>
  `;
}

function renderPowerInfoList(powers, markdownGuide) {
  if (markdownGuide?.source === "official-ja-override") {
    return renderPerkGroups(powers);
  }

  const markdownPowers = markdownGuide?.powers || [];

  if (markdownPowers.length) {
    return markdownPowers.map((text, index) => {
      const parsed = splitPowerSummary(text);
      const power = powers[index] || {};
      return renderInfoCard({
        icon: power.icon,
        label: "追加",
        name: parsed.name,
        description: parsed.description
      });
    }).join("");
  }

  return powers.map((power) => renderInfoCard({
    icon: power.icon,
    label: "公式",
    name: power.name,
    description: power.description || translateOfficialText(power.description)
  })).join("") || "<p class='small-note'>パーク情報がありません。</p>";
}

function renderPerkGroups(powers = []) {
  const groups = [
    { key: "minor", title: "マイナー・パーク" },
    { key: "major", title: "メジャー・パーク" }
  ];

  const html = groups.map((group) => {
    const groupPowers = powers.filter((power) => getPerkTier(power) === group.key);
    if (!groupPowers.length) {
      return "";
    }
    return `
      <div class="perk-group">
        <h3>${group.title}</h3>
        <div class="stack">
          ${groupPowers.map((power) => renderInfoCard({
            icon: power.icon,
            label: group.title,
            name: cleanPerkName(power.name),
            description: power.description
          })).join("")}
        </div>
      </div>
    `;
  }).join("");

  return html || powers.map((power) => renderInfoCard({
    icon: power.icon,
    label: "公式",
    name: cleanPerkName(power.name),
    description: power.description
  })).join("") || "<p class='small-note'>パーク情報がありません。</p>";
}

function getPerkTier(power = {}) {
  if (power.tier === "minor" || /^マイナー/.test(power.name || "")) {
    return "minor";
  }
  if (power.tier === "major" || /^メジャー/.test(power.name || "")) {
    return "major";
  }
  return "";
}

function cleanPerkName(name = "") {
  return String(name)
    .replace(/^マイナー(?:・)?パーク[:：]\s*/, "")
    .replace(/^メジャー(?:・)?パーク[:：]\s*/, "")
    .trim();
}

function renderInfoCard({ icon = "", label = "", name = "", description = "" }) {
  return `
    <article class="ability-card">
      ${icon ? `<img src="${icon}" alt="">` : `<span class="ability-type">${escapeHtml(label)}</span>`}
      <div>
        <h3>${escapeHtml(name || label)}</h3>
        <p>${escapeHtml(description)}</p>
      </div>
    </article>
  `;
}

function splitSlashList(value = "") {
  return String(value)
    .split("/")
    .map((item) => item.trim())
    .filter(Boolean);
}

function splitPowerSummary(value = "") {
  const perkMatch = String(value).match(/^(マイナーパーク|メジャーパーク)[:：](.+?)\s+—\s+(.+)$/);
  if (perkMatch) {
    return {
      name: `${perkMatch[1]}: ${perkMatch[2]}`,
      description: perkMatch[3]
    };
  }

  const parts = String(value).split("：");
  if (parts.length >= 2) {
    return {
      name: parts.shift().trim(),
      description: parts.join("：").trim()
    };
  }
  return {
    name: "パワー情報",
    description: String(value).trim()
  };
}

function findOfficialAbilityDescription(name, officialGuide) {
  if (!officialGuide?.abilities?.length) {
    return "";
  }
  const normalizedName = normalizeSearchText(name);
  const matched = officialGuide.abilities.find((ability) => normalizeSearchText(ability.name) === normalizedName);
  return matched?.description || "";
}

function renderOfficialPower(power) {
  return `
    <article class="perk-card">
      ${power.icon ? `<img src="${power.icon}" alt="">` : "<span class=\"perk-tier\">公式</span>"}
      <div>
        <h3>${escapeHtml(power.name)}</h3>
        <p>${escapeHtml(power.description)}</p>
      </div>
    </article>
  `;
}

function renderJapanesePerk(perk) {
  return `
    <article class="perk-card">
      <span class="perk-tier">${escapeHtml(perk.tier)}</span>
      <div>
        <h3>${escapeHtml(perk.name)}</h3>
        <p>${escapeHtml(perk.description)}</p>
      </div>
    </article>
  `;
}

async function fetchJson(url, timeoutMs = 5000) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
    return response.json();
  } finally {
    clearTimeout(timeoutId);
  }
}

async function loadFallbackData() {
  for (const url of FALLBACK_URLS) {
    try {
      return await fetchJson(url, 3000);
    } catch (error) {
      // Try the next location. GitHub uploads sometimes flatten the data folder.
    }
  }
  return {
    heroes: [
      {
        key: "tracer",
        name: "Tracer",
        role: "damage",
        subrole: "flanker",
        portrait: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/4504f6f15cb3feaa92ecd38e01dcf751cb5abdac2e0bb52d0555727e53277502.png"
      }
    ],
    details: {}
  };
}

async function loadJapaneseDetails() {
  for (const url of JP_DETAILS_URLS) {
    try {
      const data = await fetchJson(url, 3000);
      return data.heroes || {};
    } catch (error) {
      // Try the next location. GitHub uploads sometimes flatten the data folder.
    }
  }
  return {};
}

async function loadOfficialJapaneseDetails() {
  for (const url of OFFICIAL_JA_URLS) {
    try {
      const data = await fetchJson(url, 3000);
      return data.heroes || {};
    } catch (error) {
      // Try the next location. GitHub uploads sometimes flatten the data folder.
    }
  }
  return {};
}

async function loadMarkdownGuide() {
  for (const url of MARKDOWN_GUIDE_URLS) {
    try {
      const data = await fetchJson(url, 3000);
      return data.heroes || {};
    } catch (error) {
      // Try the next location. GitHub uploads sometimes flatten the data folder.
    }
  }
  return {};
}

function applyDvaOfficialJapaneseData() {
  Object.entries(officialJaOverrides).forEach(([key, data]) => {
    const ultimateNames = (data.ultimate || "")
      .split(" / ")
      .map((name) => name.trim())
      .filter(Boolean);
    state.officialJaDetails[key] = {
      source: "official-ja-override",
      name: data.nameJa,
      abilities: data.abilities,
      powers: data.powers
    };
    state.markdownGuide[key] = {
      source: "official-ja-override",
      nameJa: data.nameJa,
      main: data.main,
      abilities: data.abilities
        .filter((ability) => !ultimateNames.includes(ability.name))
        .map((ability) => ability.name)
        .join(" / "),
      ultimate: data.ultimate,
      powers: data.powers
    };
  });
}

function sortHeroes(heroes) {
  return [...heroes].sort((a, b) => {
    const roleDiff = (ROLE_ORDER[a.role] ?? 99) - (ROLE_ORDER[b.role] ?? 99);
    if (roleDiff !== 0) {
      return roleDiff;
    }
    return a.name.localeCompare(b.name, "ja");
  });
}

function formatRole(role) {
  return ROLE_LABELS[role] || ROLE_LABELS.hero;
}

function formatSubrole(subrole) {
  if (!subrole) {
    return "-";
  }
  const labels = {
    bruiser: "ブロウラー",
    flanker: "フランカー",
    initiator: "イニシエーター",
    medic: "メディック",
    recon: "リコン",
    sharpshooter: "シャープシューター",
    specialist: "スペシャリスト",
    stalwart: "スタルワート",
    survivor: "サバイバー",
    tactician: "タクティシャン"
  };
  return labels[subrole] || subrole;
}

function getHeroSearchText(hero) {
  const aliases = heroSearchAliases[hero.key] || [];
  return [
    hero.key,
    hero.name,
    hero.role,
    formatRole(hero.role),
    formatSubrole(hero.subrole),
    ...aliases
  ].map(normalizeSearchText).join(" ");
}

function normalizeSearchText(value = "") {
  return String(value)
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\u30a1-\u30f6]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0x60))
    .replace(/[\s・:._-]/g, "");
}

function getHeroDescription(key, hero) {
  return heroDescriptionsJa[key] || `${hero.name}は${formatRole(hero.role)}ロールのヒーローです。アビリティや体力、メイン攻撃の情報を確認できます。`;
}

function getAbilityDescription(heroKey, ability = {}) {
  const translated = abilityDescriptionsJa[`${heroKey}:${ability.name}`];
  if (translated) {
    return translated;
  }
  const guide = state.jpDetails[heroKey];
  return findDescriptionInJapaneseGuide(guide, ability.name) || "このアビリティの日本語説明は未登録です。";
}

function getPerkDescription(perk = {}) {
  return findPerkDescriptionInJapaneseGuide(state.jpDetails[state.selectedKey], perk.name) || "このパークの日本語説明は未登録です。";
}

function translateOfficialText(text = "") {
  const source = String(text).trim();
  if (!source) {
    return "説明文はありません。";
  }

  const exact = {
    "Short-range automatic weapons.": "近距離用の自動連射武器です。",
    "Teleport in the direction you are moving.": "移動している方向へテレポートします。",
    "Travel back in time to your previous location and health.": "時間を巻き戻し、以前の位置と体力に戻ります。",
    "Throw out a powerful sticky explosive.": "強力な粘着爆弾を投げます。",
    "Blink distance is increased by 20%.": "ブリンクの移動距離が20%増加します。",
    "Melee hits grant 20 ammo.": "近接攻撃が命中すると弾薬を20得ます。",
    "Health Packs restore 1 Blink charge.": "ヘルスパックを取ると、ブリンクのチャージが1回復します。",
    "Recall grants 50 overhealth and 20 ammo that decays over time.": "リコール使用時、一時ライフ50と弾薬20を得ます。これは時間経過で減少します。",
    "Long-range rifle that heals allies and damages enemies.": "味方を回復し、敵にダメージを与える長距離ライフルです。",
    "Launch a dart that puts an enemy to sleep.": "敵を眠らせるダーツを発射します。",
    "Throw a grenade that heals and increases healing on allies, while damaging and preventing healing on enemies.": "グレネードを投げます。味方には回復と回復量増加を与え、敵にはダメージと回復阻害を与えます。",
    "Increase an ally's damage, while reducing damage taken.": "味方の与えるダメージを増加させ、受けるダメージを減少させます。",
    "Automatic assault rifle.": "自動式のアサルトライフルです。",
    "Launch a volley of explosive rockets.": "爆発するロケットを一斉に発射します。",
    "Run faster while moving forward.": "前方へ移動している間、より速く走ります。",
    "Deploy a field that heals you and your allies.": "自分と味方を回復するフィールドを展開します。",
    "Automatically aims your weapon at targets in view.": "視界内の対象へ武器の照準を自動で合わせます。",
    "Close-range shotgun weapons.": "近距離用のショットガン武器です。",
    "Move faster and become invulnerable, but you cannot shoot.": "より速く移動し無敵になりますが、射撃はできません。",
    "Teleport to a targeted location.": "指定した位置へテレポートします。",
    "Damage all nearby enemies.": "近くのすべての敵にダメージを与えます。",
    "Automatic weapon.": "自動式の武器です。",
    "Launch an explosive that bounces off walls and floors.": "壁や床で跳ね返る爆発物を発射します。",
    "Deploy a trap that immobilizes an enemy.": "敵を移動不能にするトラップを設置します。",
    "Drive and detonate an exploding tire.": "爆発するタイヤを操作し、起爆します。"
  };

  if (exact[source]) {
    return exact[source];
  }

  let translated = source;
  const replacements = [
    [/\bAbility Power\b/g, "アビリティ・パワー"],
    [/\bUltimate Charge\b/g, "アルティメット・チャージ"],
    [/\bHealth Packs\b/g, "ヘルスパック"],
    [/\bHealth Pack\b/g, "ヘルスパック"],
    [/\bQuick Melee\b/g, "クイック近接攻撃"],
    [/\bMelee hits\b/g, "近接攻撃の命中"],
    [/\bCritical hits\b/g, "クリティカルヒット"],
    [/\bCritical hit\b/g, "クリティカルヒット"],
    [/\bdistance\b/g, "距離"],
    [/\bHeadshots\b/g, "ヘッドショット"],
    [/\boverhealth\b/g, "一時ライフ"],
    [/\bammo\b/g, "弾薬"],
    [/\bcooldown\b/g, "クールダウン"],
    [/\bcharge\b/g, "チャージ"],
    [/\bcharges\b/g, "チャージ"],
    [/\bdamage\b/g, "ダメージ"],
    [/\bheal allies\b/g, "味方を回復"],
    [/\ballies\b/g, "味方"],
    [/\benemies\b/g, "敵"],
    [/\benemy\b/g, "敵"],
    [/\btargets\b/g, "対象"],
    [/\btarget\b/g, "対象"],
    [/\bprojectiles\b/g, "投射物"],
    [/\bHitscan\b/g, "ヒットスキャン"],
    [/\bMove Speed\b/g, "移動速度"],
    [/\bWeapon Lifesteal\b/g, "武器ライフスティール"],
    [/\bMax Ammo\b/g, "最大弾薬"],
    [/\bBlink\b/g, "ブリンク"],
    [/\bRecall\b/g, "リコール"],
    [/\bPulse Bomb\b/g, "パルス・ボム"]
  ];

  for (const [pattern, value] of replacements) {
    translated = translated.replace(pattern, value);
  }

  translated = translated
    .replace(/ that decays over time/g, "。これは時間経過で減少します")
    .replace(/ and /g, "と")
    .replace(/ with /g, "で")
    .replace(/ while /g, "しながら");

  const rules = [
    [/^(.+) is increased by (.+)\.$/i, "$1が$2増加します。"],
    [/^(.+) is reduced by (.+)\.$/i, "$1が$2減少します。"],
    [/^(.+) are increased by (.+)\.$/i, "$1が$2増加します。"],
    [/^(.+) are reduced by (.+)\.$/i, "$1が$2減少します。"],
    [/^(.+) grants (.+)\.$/i, "$1は$2を付与します。"],
    [/^(.+) grant (.+)\.$/i, "$1は$2を付与します。"],
    [/^(.+) restore (.+)\.$/i, "$1は$2を回復します。"],
    [/^(.+) restores (.+)\.$/i, "$1は$2を回復します。"],
    [/^(.+) deals (.+)\.$/i, "$1は$2を与えます。"],
    [/^(.+) deal (.+)\.$/i, "$1は$2を与えます。"],
    [/^(.+) can (.+)\.$/i, "$1は$2できます。"],
    [/^(.+) cannot (.+)\.$/i, "$1は$2できません。"],
    [/^If you (.+), (.+)\.$/i, "$1した場合、$2。"],
    [/^When you (.+), (.+)\.$/i, "$1した時、$2。"],
    [/^After using (.+), (.+)\.$/i, "$1を使用した後、$2。"],
    [/^For (.+) after using (.+), (.+)\.$/i, "$2を使用した後$1の間、$3。"],
    [/^Throw (.+)\.$/i, "$1を投げます。"],
    [/^Launch (.+)\.$/i, "$1を発射します。"],
    [/^Deploy (.+)\.$/i, "$1を展開します。"],
    [/^Teleport (.+)\.$/i, "$1へテレポートします。"],
    [/^Move (.+)\.$/i, "$1移動します。"]
  ];

  for (const [pattern, output] of rules) {
    if (pattern.test(translated)) {
      return translated.replace(pattern, output);
    }
  }

  return translated
    .replace(/\.$/, "。")
    .replace(/\bwithin\b/g, "以内")
    .replace(/\bfor\b/g, "の間")
    .replace(/\bby\b/g, "だけ")
    .replace(/\band\b/g, "と")
    .replace(/\bor\b/g, "または");
}

function findDescriptionInJapaneseGuide(guide, englishName = "") {
  if (!guide) {
    return "";
  }
  const cards = [
    ...splitJapaneseGuideLine(guide.abilities, "通常"),
    ...splitJapaneseGuideLine(guide.ultimate, "ウルト")
  ];
  const normalizedEnglish = normalizeSearchText(englishName);
  const matched = cards.find((card) => normalizeSearchText(card.name) === normalizedEnglish);
  if (matched) {
    return matched.description;
  }
  return cards.map((card) => `${card.name}: ${card.description}`).join(" / ");
}

function findPerkDescriptionInJapaneseGuide(guide, englishName = "") {
  if (!guide?.perks?.length) {
    return "";
  }
  const normalizedEnglish = normalizeSearchText(englishName);
  const matched = guide.perks.find((perk) => normalizeSearchText(perk.name) === normalizedEnglish);
  if (matched) {
    return matched.description;
  }
  return guide.perks.map((perk) => `${perk.tier}: ${perk.name} - ${perk.description}`).join(" / ");
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

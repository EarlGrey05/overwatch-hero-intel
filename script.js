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
  },
  hazard: {
    nameJa: "ハザード",
    main: "ボーン・スティング",
    ultimate: "ヘヴィ・レイン",
    abilities: [
      {
        name: "ボーン・スティング",
        tier: "ability",
        description: "複数のスパイクを一斉に発射する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/a840d02b1e6b87c8f1884b386be7a216842fac65ad24fa6c8aa88c45c4a4421a.png"
      },
      {
        name: "スパイク・ガード",
        tier: "ability",
        description: "前方からの攻撃を防御し、追尾式のスパイクを付近の敵に発射する。発動中は弾薬を回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/d1d1bb23a702a4e9f831b3acf5dd85f2da68459059f84f080b6c519f0f1db1d9.png"
      },
      {
        name: "バイオレント・リープ",
        tier: "ability",
        description: "前方に突進する。もう一度発動すると、切り裂き攻撃で敵をノックバックする",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/b82ab1a5ed08f039461be720c32b8c54e66cdb78d40b798feb69dbbea807303f.png"
      },
      {
        name: "ジャギー・ウォール",
        tier: "ability",
        description: "付近の敵にダメージを与えてノックバックする棘の壁を射出する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/8c82b489f5d8756f98a6671e445d394e93ee5658135c9a54122d079d5d59995b.png"
      },
      {
        name: "ヘヴィ・レイン",
        tier: "ultimate",
        description: "無数のスパイクを上空から降らせ、敵の動きを止める",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/85894376fb7803b87f71e900d73606e2daa14c0ca11122c100871b3d20bd2024.png"
      },
      {
        name: "クライミング",
        tier: "ability",
        description: "低い壁をよじ登り、足場の際をつかむ",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/d006aeb97a48941414492f160bf22b9a5c129ddb6e1956275752953eb1b0472e.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: ディープ・リープ",
        tier: "minor",
        description: "〈バイオレント・リープ〉の距離が15%伸びる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/26384e47df6a6723ce3a777ae72b667f60f4bdf317ac87bd01df4af34dbb95b9.png"
      },
      {
        name: "マイナー・パーク: アナーキスト・レイジ",
        tier: "minor",
        description: "〈スパイク・ガード〉に30%のライフ吸収効果が付く",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/5769d726c1fd432aee499cc0adfc4812a82bd3a928af713302de5157e03986cd.png"
      },
      {
        name: "メジャー・パーク: 再結合",
        tier: "major",
        description: "〈ジャギー・ウォール〉がヒットすると、〈スパイク・ガード〉のエネルギーが25回復する（最大50まで蓄積）",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/62bfe61a4ea9e9152030ab3b52d52d16eeb5db74fdb1109d1e9545e79011d62c.png"
      },
      {
        name: "メジャー・パーク: 棘爆弾",
        tier: "major",
        description: "〈ボーン・スティング〉のヒットで棘を敵に突き刺し、その敵にクイック近接攻撃か〈バイオレント・リープ〉の切り裂き攻撃を当てると、棘の爆発でダメージを40与える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/d6c6cff5997b09cc6c02c03b0d2bfce48afc4bbf3f95717ea337f633af985b5f.png"
      }
    ]
  },
  "junker-queen": {
    nameJa: "ジャンカー・クイーン",
    main: "スキャッターガン",
    ultimate: "ランペイジ",
    abilities: [
      {
        name: "スキャッターガン",
        tier: "ability",
        description: "ポンプアクション式のショットガン",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/2d5df1a8232c23ea96183a39a9ce930b26c53e87dc12ff77bd972e4805690c6f.png"
      },
      {
        name: "コマンディング・シャウト",
        tier: "ability",
        description: "自分と味方の最大ライフと移動速度を一時的に上昇させる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/ef3c2fb9bdb4c913d2b048ef4363fce335553c8f4ee74524f2af86af961ba648.png"
      },
      {
        name: "カーネイジ",
        tier: "ability",
        description: "前方のすべての敵に傷口を残し、継続ダメージを与える。命中した敵1人につきクールダウンが短縮される",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/85c3796fdb062e1038fb130450f1586ce1f3c047886b0baf13f937d93a4e05d4.png"
      },
      {
        name: "ランペイジ",
        tier: "ultimate",
        description: "前方に突進して接触した敵に傷口を残し、継続ダメージを与え、さらに回復を阻止する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/17ff06bcf2e7fe6c2f66590573e6b274b416f0a8855f925c4479ac20b4d8d977.png"
      },
      {
        name: "アドレナリンラッシュ",
        tier: "ability",
        description: "傷で与えたダメージの分だけ、継続的に回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/5a05a31b7196b53d751219c5d4d0814cc58e37db5eeb37a1648b37327309f794.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: ランペイジ・チャージ",
        tier: "minor",
        description: "〈ランペイジ〉を発動すると移動妨害不可の状態になり、全アビリティのクールダウンが6秒短くなる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/69acb5b21896563bbddc2d166f1d53b31ab96257adec55ca0fb20a9d38f1e726.png"
      },
      {
        name: "マイナー・パーク: バトル・シャウト",
        tier: "minor",
        description: "〈コマンディング・シャウト〉を発動すると、〈スキャッターガン〉の弾薬がすべて回復し、味方のリロード速度も50%上昇する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/c0c7a9fabfe1e722d591074d61212cd951ca241daf4f857e16277520f66a7bf2.png"
      },
      {
        name: "メジャー・パーク: ハリケーン・ブレード",
        tier: "major",
        description: "〈ギザギザブレード〉の回収時、ナイフの攻撃範囲が100%広がり、その直撃ダメージも30増える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/79f03361567257341b863613a591508eca0077c5b934a590f6ed34822616f005.png"
      },
      {
        name: "メジャー・パーク: 戦士の充足",
        tier: "major",
        description: "〈カーネイジ〉の直撃ダメージの100%分、ライフを吸収する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/6f359a8501d72e8e4b4fcceff1dc353b68a4303bfb5e0f853d894b2478d0bce4.png"
      }
    ]
  },
  mauga: {
    nameJa: "マウガ",
    main: "焼夷チェーンガン / ヴォラタイル・チェーンガン",
    ultimate: "ケージ・ファイト",
    abilities: [
      {
        name: "オーバーラン",
        tier: "ability",
        description: "前方に突進し、地面を踏み付けて敵を吹き飛ばす。突進中は移動を妨害されない",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/10f358f93cd59c2f2b31278cd09bfc7a986c7af6e9a15cdf96db16375b596cee.png"
      },
      {
        name: "カーディアック・オーバードライブ",
        tier: "ability",
        description: "自身の受けるダメージ量が軽減され、付近の味方は敵にダメージを与えるとライフが回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/33ccf2e8708d8625137b15c81528efd8b5c5100dcb29d137ab9a4750be3c9229.png"
      },
      {
        name: "バーサーカー",
        tier: "ability",
        description: "クリティカル・ダメージを与えると一時的に追加ライフを得る",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/50b53f48c47c549e7926ef5ab9976a3b03327b0cf6d6df4dea501c8e544aa204.png"
      },
      {
        name: "ケージ・ファイト",
        tier: "ultimate",
        description: "自分と敵を閉じ込めるバリアを展開する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/fca5c4296a62de30239f2f372ff70574b74da36d1524101485038e94a86c658d.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: キネティック・バンドリア",
        tier: "minor",
        description: "〈オーバーラン〉の突進開始後1秒間、弾薬が最大150回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/6adca5324793138777cdd09152168778785188b1d32962e42df933638ab49321.png"
      },
      {
        name: "マイナー・パーク: 灼熱のサモア魂",
        tier: "minor",
        description: "〈焼夷チェーンガン〉で敵を炎上させるごとに追加ライフを50得る",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/3b22a3f8c185339e203c006abf3b40ef16074f8439855dcd27ecbf3779f46792.png"
      },
      {
        name: "メジャー・パーク: 炎のタックル",
        tier: "major",
        description: "〈オーバーラン〉でヒットした敵を炎上させる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/83b13a8976492b76d22ef89abd6815e90fcc7f3133853d86a9e898bc07db8c5a.png"
      },
      {
        name: "メジャー・パーク: みなぎる血",
        tier: "major",
        description: "クリティカル・ヒットを与えると、次に〈カーディアック・オーバードライブ〉を使用した時に一時的な追加ライフを得る（1ヒットにつき3ライフ、最大150まで。自身のみが獲得）",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/69aae6d3636721510e30bc9d1578944c8e9705ab403d9e421798aceebf0f1a9b.png"
      }
    ]
  },
  orisa: {
    nameJa: "オリーサ",
    main: "フュージョン・ドライバー改",
    ultimate: "テラ・サージ",
    abilities: [
      {
        name: "フュージョン・ドライバー改",
        tier: "ability",
        description: "オートマチック式のヒート・ウェポン",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/80e4eabdaee092406062ae026ab50f5491d0d634fd27d791e999f03f798ae5ab.png"
      },
      {
        name: "エネルギー・ジャベリン",
        tier: "ability",
        description: "敵をスタンさせ、ノックバックする槍を放つ。敵を壁に叩きつけるとより効果的",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/50c5f92db1d3688b0395c88270a04f9730e468d0ca63f1c13c259b848b6e1b49.png"
      },
      {
        name: "フォーティファイ",
        tier: "ability",
        description: "一時的な追加ライフを獲得し、受けるダメージを軽減する。移動も妨害されなくなる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/a2003ee5e140d12cf850a0e5f1092e47f78b8111464d55489abb194bbbfa5523.png"
      },
      {
        name: "ジャベリン・スピン",
        tier: "ability",
        description: "槍を回転させることで前進速度を上昇させ、飛んでくる弾丸を破壊し、近接攻撃をブロックし、敵を押しのける",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/3d688c6c6361f15ec3f83e6e42a39accb5b498f4e1fd8de9cd8d7daf805be759.png"
      },
      {
        name: "テラ・サージ",
        tier: "ultimate",
        description: "掲げた槍を回転させて敵を引き寄せ、Qで槍を振り下ろす。振り下ろすまでの時間が長いほど威力が上昇する。発動中は〈フォーティファイ〉が発動する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/a0e2704fdc1d50a9670c8629b9da8cb7b2491523c3dd4616912e25b477b35427.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: ディフェンス・プロトコル",
        tier: "minor",
        description: "〈テラ・サージ〉のチャージ中、ライフが毎秒100回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/319851240bac7253ea1601534c66860a126c2f6a9bd6af56bdb25265c3521fe0.png"
      },
      {
        name: "マイナー・パーク: 移動要塞",
        tier: "minor",
        description: "〈フォーティファイ〉の発動中の移動速度低下と熱の生成がなくなる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/02ffaf6f362417f64e8bd50919d2d2d5d9238c2f9a7e168b3d68192c4c604004.png"
      },
      {
        name: "メジャー・パーク: チャージ・ジャベリン",
        tier: "major",
        description: "サブ攻撃の長押しで〈エネルギー・ジャベリン〉をチャージし、ノックバックを最大25%、弾速を最大100%までアップさせる。最大までチャージすると、敵を貫通する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/79fbe7ca9c3b645dd510dbf395d3741d89ea7d2c9ff9edb2c157951ba45f0852.png"
      },
      {
        name: "メジャー・パーク: プロテクティブ・バリア",
        tier: "major",
        description: "〈ジャベリン・スピン〉の代わりにバリアを繰り出す",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/88b6e3613c49bf6c6edbd2e32fb8aaa71ba58d556ff0d6403688d1ceabc70f31.png"
      }
    ]
  },
  ramattra: {
    nameJa: "ラマットラ",
    main: "ヴォイド・アクセラレーター",
    ultimate: "アナイアレーション",
    abilities: [
      {
        name: "ヴォイド・アクセラレーター（オムニック・フォーム）",
        tier: "ability",
        description: "投射物を連続で発射する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/b860a9ba344656b591451cf17d419633e75c0c1abf2737e0c3c470fe94b70768.png"
      },
      {
        name: "ヴォイド・バリア（オムニック・フォーム）",
        tier: "ability",
        description: "狙った位置にバリアを張る",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/94d29f925b938d4898f440d06d8543e49c772e09cb89ef9812826fb2be54f9c7.png"
      },
      {
        name: "パメル（ネメシス・フォーム）",
        tier: "ability",
        description: "パンチを繰り出す。殴るたびにバリアを貫通するエネルギーの波を発生させる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/b38ab7e9dddd67875853b77de9a3b9db270ea1d9d107753debae2c07f1f5061f.png"
      },
      {
        name: "貪欲な渦",
        tier: "ability",
        description: "エネルギーの球体を放ち、着弾地点に渦巻く力場を発生させる。範囲内の敵はダメージを受け、下向きに引っ張られ、動きが鈍くなる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/80e96eddbc10af5e1b08c7392f4f61aabc0e5408e31e72961595a936ccceabcc.png"
      },
      {
        name: "アナイアレーション",
        tier: "ultimate",
        description: "〈ネメシス・フォーム〉になり、近くの敵を自動攻撃するエネルギー体で自身を取り囲む。敵にダメージを与えている間は、持続時間の減少がゆっくりになる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/283267c35bf45ecfaf8f8fdeee5f8b29e36ab6937fda9112f730dce85e963213.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: 無慈悲たる覚悟",
        tier: "minor",
        description: "〈ネメシス・フォーム〉中に敵をキルすると、同アビリティの持続時間が1秒延びる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/8671fcad5ba90ab73fe1c01d831801d5ecac6f9b75bf1bbabde065d2277dc4de.png"
      },
      {
        name: "マイナー・パーク: ロング・バリア",
        tier: "minor",
        description: "〈ヴォイド・バリア〉の持続時間とサイズが25%増える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/b94428b88e5858d65ac4a0f9800c344ecd11c9f31698d42d55a9f3ab4df241cb.png"
      },
      {
        name: "メジャー・パーク: ヴォイド・サージ",
        tier: "major",
        description: "〈ヴォイド・アクセラレーター〉の連射中、さらに6発の投射物を一定間隔でバースト発射する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/8c4ab35a42b172b78cc2124f5c6098e1da757ff31c2c73e51d45c43b0b382bb2.png"
      },
      {
        name: "メジャー・パーク: ナノ・リペア",
        tier: "major",
        description: "〈貪欲な渦〉の中にいる間、自身のライフが毎秒75回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/0f01814ad4c072dbbaddb1f15e72178f6bb5e7bc2c0eb3874c9f5838f98e30e7.png"
      }
    ]
  },
  roadhog: {
    nameJa: "ロードホッグ",
    main: "スクラップ・ガン",
    ultimate: "ホール・ホッグ",
    abilities: [
      {
        name: "スクラップ・ガン",
        tier: "ability",
        description: "近距離で有効な範囲攻撃武器。サブ攻撃では中距離の榴弾を発射する。榴弾は爆発し、メイン攻撃の短距離射程の散弾と同様の攻撃をする",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/d48d0b264d765e3732abda784e986595f7a6c5ad0e56f1929c008ffc0492a39d.png"
      },
      {
        name: "チェイン・フック",
        tier: "ability",
        description: "フックで敵を引き寄せる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/7edc1cdef13c2fd21e279043816aa1d2975dc784298502fd121b927729e1e86d.png"
      },
      {
        name: "テイク・ア・ブリーザー",
        tier: "ability",
        description: "ライフを回復し、受けるダメージを減らす",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/064bde1e9f9f65e2a1ca0898abe09432394dca3b0729da0dcccff41b5f5be69b.png"
      },
      {
        name: "ホール・ホッグ",
        tier: "ultimate",
        description: "正面の敵にダメージを与え、ノックバックさせる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/907eeb4e179b70ea279ca8dd0e276bf45a1b1a13875757ae3b8fd2305f2affa9.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: スクラップ・フック",
        tier: "minor",
        description: "〈チェイン・フック〉が命中すると、弾が2発リロードされる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/2ca8a50b6b369d47a33ec5d4a3e42e12ca1aebb8144a29d959a134fb4226934a.png"
      },
      {
        name: "マイナー・パーク: 榴弾",
        tier: "minor",
        description: "〈スクラップ・ガン〉（サブ攻撃）の射程が50%伸び、弾の拡散が25%抑えられる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/d48d0b264d765e3732abda784e986595f7a6c5ad0e56f1929c008ffc0492a39d.png"
      },
      {
        name: "メジャー・パーク: シェア・ザ・ブリーザー",
        tier: "major",
        description: "〈テイク・ア・ブリーザー〉の使用時、付近の味方も自分の回復量の50%分回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/bbeb9d0110d04466eda5f4a845bd27685f80703264c967c0cf224f1b99d6f49d.png"
      },
      {
        name: "メジャー・パーク: 豚印の運送便",
        tier: "major",
        description: "〈チェイン・フック〉使用時、敵を引き寄せた距離に応じて追加ライフを最大300得る",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/db9a0129262448dad0c5f70558b561d77b40c9bc721c0cae1dd75a7ed647d4b7.png"
      }
    ]
  },
  sigma: {
    nameJa: "シグマ",
    main: "ハイパースフィア",
    ultimate: "グラビティ・フラックス",
    abilities: [
      {
        name: "ハイパースフィア",
        tier: "ability",
        description: "2つのチャージを射出する。射出したチャージは一定時間後に爆発し、一定範囲にダメージを与える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/30fc5dd8efdcc6aa5a34191c3ff308fb77fdfd542b2bfc36e1536f0db7bdb618.png"
      },
      {
        name: "キネティック・グラスプ",
        tier: "ability",
        description: "正面からの投射物を吸収し、追加ライフに変換する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/c8af801acf16c796c38a8aa8abb571eda481d6490f0562105aa20f319cccdf41.png"
      },
      {
        name: "アクリーション",
        tier: "ability",
        description: "大量の岩石を引き寄せ、敵に向かって投げつけてノックダウンさせる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/f7fd30ad038cc989f39b28bac6744b6ab0215e9817adfd67d077f3b40bc10fdf.png"
      },
      {
        name: "エクスペリメンタル・バリア",
        tier: "ability",
        description: "長押しで浮遊するバリアが前進し、離すと停止する。もう一度押すとバリアを呼び戻す",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/2ad5aa270071c229fd0a83b49d0ebd6b502489f0a0b5bcb109140eea79a5fb6b.png"
      },
      {
        name: "グラビティ・フラックス",
        tier: "ultimate",
        description: "重力を操作して敵を空中に持ち上げ、地面に叩きつける",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/0a5cda51d0e802e9adbdedefee7461c5abe2b6c6a7027d55903ac9a28281b2e4.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: 運動量変換",
        tier: "minor",
        description: "〈キネティック・グラスプ〉で弾を吸収すると、〈アクリーション〉のクールダウンも減る",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/f22dbfb1aaeff73f2fea11906bf431b2063f68160ba54473337c24a8d01cc524.png"
      },
      {
        name: "マイナー・パーク: ハイパー・リジェネレーション",
        tier: "minor",
        description: "〈ハイパースフィア〉で与えたダメージの40%分、〈エクスペリメンタル・バリア〉のライフが回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/a6f10bff0408ce201f848449e2ae55ae8b2f368b42165090922b08854a90cb86.png"
      },
      {
        name: "メジャー・パーク: ハイパー・ストライク",
        tier: "major",
        description: "〈ハイパースフィア〉を5回直撃させると、次にクイック近接攻撃が命中した相手を空中へと吹き飛ばす",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/f5bbae6e666458d5d8a382c67056ea3cf0ce0781d575c540a6afb58267e92027.png"
      },
      {
        name: "メジャー・パーク: レヴィテーション",
        tier: "major",
        description: "ジャンプした後、もう一度ジャンプを長押しすると、わずかな時間上昇する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/15828d0a39a88da3687e84e52a1a119fb0b5b08812e11c356bfffb8fe90d8a41.png"
      }
    ]
  },
  "wrecking-ball": {
    nameJa: "レッキング・ボール",
    main: "クアッド・キャノン",
    ultimate: "マインフィールド",
    abilities: [
      {
        name: "クアッド・キャノン",
        tier: "ability",
        description: "オートマチック・ウェポン",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/ac31602c3ce6b5732e1730f3b9745a5d10573b819332f730f6f3f0e9cd7fffba.png"
      },
      {
        name: "グラップリング・クロー",
        tier: "ability",
        description: "グラップリング・クローで壁や天井などに固定し、巨大な振り子と化す。高速で敵と衝突した場合はダメージを与え、ノックバックする",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/59622a0a190adb30f2ac004485b44e1956cd5fd7a984df1bb4b0e0c156878ed6.png"
      },
      {
        name: "ロール",
        tier: "ability",
        description: "ボールに変形し、移動速度が向上する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/657f78a26e980f5fa339edb9cd318f348e00b9a0fd0079e4989584cedad40f52.png"
      },
      {
        name: "パイルドライバー",
        tier: "ability",
        description: "空中から地面に激突し、敵を宙にノックバックする",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/dfb63a6f4f8f8e4d69109d5db9107be47deaec938b1bac6725e756b0a74b8aaa.png"
      },
      {
        name: "アダプティブ・シールド",
        tier: "ability",
        description: "追加のライフを一時的に獲得できる。得られる追加ライフは周囲の敵が多いほど増え、またその一部は、味方に分け与えることもできる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/0424cbb07a23692153df454ddbab6cbd11d735a7ac4f680d449e36e49d4fbd02.png"
      },
      {
        name: "マインフィールド",
        tier: "ultimate",
        description: "広範囲に感知式地雷を展開する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/3477845322ea7befaff326fd662ff07eda2d7d49cb1a3518d27ec9531d10afaa.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: スチームローラー",
        tier: "minor",
        description: "タンクに対する転がり攻撃のダメージが100%増える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/61ba1ca38638f3d83c7feaf3370ae8040c72bc49e77bad42a311d36031363155.png"
      },
      {
        name: "マイナー・パーク: マルチ・ボール",
        tier: "minor",
        description: "〈マインフィールド〉を使用してから5秒以内にQを押すと、地雷をさらに7個設置できる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/e542dc40c07eeb35f2c0c4c01e30357c408a8d343c14d6b177e6a904644a2a18.png"
      },
      {
        name: "メジャー・パーク: ハング・タイム",
        tier: "major",
        description: "〈パイルドライバー〉の滞空時間が伸び、空中で姿勢をコントロールできるようになる。ダメージも50%増える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/3647153c08c0af7933fa49fff4669ff44db4fb20aa893a047307c08da5288115.png"
      },
      {
        name: "メジャー・パーク: アダプティブ・バリア",
        tier: "major",
        description: "〈アダプティブ・シールド〉発動時にバリアを1.5秒間得る",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/91c944d1e02f4bf1619b3b2f81d4af774a08c61d2974ee956e501dfc21a20f41.png"
      }
    ]
  },
  zarya: {
    nameJa: "ザリア",
    main: "パーティクル・キャノン",
    ultimate: "グラビトン・サージ",
    abilities: [
      {
        name: "パーティクル・キャノン",
        tier: "ability",
        description: "近距離用のビーム兵器。サブ攻撃ではエネルギー弾を射出するグレネード・ランチャーとして使う",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/b7f554bd5736dcf6493d9ba6c4961f5b93252d692123c7d10d43a4d1b3db62c3.png"
      },
      {
        name: "パーティクル・バリア",
        tier: "ability",
        description: "自分の周囲にバリアを発生させる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/2311738a2f08aa2e72198b01ef5131337d39275fe0722143e53509592b22612a.png"
      },
      {
        name: "バリア・ショット",
        tier: "ability",
        description: "味方の周囲にバリアを発生させる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/80f5c53f2835ef60c6527802de36a603b90ea212af41bce469664817692fc97e.png"
      },
      {
        name: "グラビトン・サージ",
        tier: "ultimate",
        description: "重力の塊を発射し、敵を引き寄せる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/9a3f92c4af25b973f82ea2d8ea9a2ec266e0ccd387b053b317eb3cd977f10073.png"
      },
      {
        name: "エネルギー吸収",
        tier: "ability",
        description: "ブロックしたダメージ量に応じて、〈パーティクル・キャノン〉の攻撃力が上昇",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/34d08df453dae3f8c01cabc9015e43ecfbb5fa764885a6f1f431ee90a98dcee2.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: ジャンプ・アップ",
        tier: "minor",
        description: "サブ攻撃で受ける自分へのノックバックが75%増える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/a1c471e92b4c70a11e2ad276fcc7589f653ae06cdfb0e38967a4593653866de6.png"
      },
      {
        name: "マイナー・パーク: スポッター",
        tier: "minor",
        description: "〈バリア・ショット〉を付与した味方の自己回復が即座に始まり、移動速度が20%上昇する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/198c67146cb8a79d7584fab1a0762bc9bba2f37e24852bf716dc9587acffecbc.png"
      },
      {
        name: "メジャー・パーク: エクストラ・エネルギー",
        tier: "major",
        description: "バリア発動中に〈パーティクル・キャノン〉のビームでダメージを与えると、エネルギーが生成される",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/e1327b5d6c493bf9a2b89e7c6a0e68d6fbb5f5dd3f1291b648534ddb68f2dc44.png"
      },
      {
        name: "メジャー・パーク: エネルギー・ランス",
        tier: "major",
        description: "〈パーティクル・キャノン〉のビームが敵を貫通する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/7592ce85cb4ce0f6bc90aeca6da706a2e73dcc42f31372553c8fa44c501931ea.png"
      }
    ]
  },
  anran: {
    nameJa: "アンラン",
    main: "朱雀扇",
    ultimate: "朱羽焚 / 朱魂返",
    abilities: [
      {
        name: "朱雀扇",
        tier: "ability",
        description: "炎の弾を放つ扇",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/b575eb7daebdb64b81b0942c466b00117b31925678d10ab8739781e0ccf1bd69.png"
      },
      {
        name: "煽火風",
        tier: "ability",
        description: "炎上ダメージを増幅させる灼熱の突風",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/66ed3af8219952edc022c4ef08c65191cdd6839aae0a2c451f70f8f61d2bc7de.png"
      },
      {
        name: "熠閃舞",
        tier: "ability",
        description: "あらゆるダメージを回避しながら付近の敵を攻撃する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/c8a106a2acae1b9edf47495af102cf17fd7e8320c76b201d533f5723afc45d14.png"
      },
      {
        name: "怒炎衝",
        tier: "ability",
        description: "前方に突進し、接触した敵にダメージを与える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/92cd63b84d95581dfbe8c3974be31c9f303db4d25bfd117474f93ab5bc9cca4b.png"
      },
      {
        name: "朱羽焚",
        tier: "ultimate",
        description: "突撃して、当たった敵を爆破する。爆発した敵は即時燃え上がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/a7f971f4e0c7c898e634d0787f4a0da48ae78b7adbdc7b71149efa0352319c76.png"
      },
      {
        name: "朱魂返",
        tier: "ultimate",
        description: "デス時に発動することで、爆発とともに自己蘇生する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/9060d9e2e407a31ab95948e6512373a4318ebd8883aefa91e9f2fa9bbffb7076.png"
      },
      {
        name: "焚身焔",
        tier: "ability",
        description: "炎の攻撃で敵を炎上させる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/f4a70d5eacbfa0f6e8290ad352df6e06e72e5dc755ecc650e120697bf59fa7ad.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: 燻火",
        tier: "minor",
        description: "敵の炎上が1.5秒長く続く",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/5d927315af0a5729ab1be838556dc1e2d9206bbe0fd69bf3c084b64a761c9b12.png"
      },
      {
        name: "マイナー・パーク: 炎鎧",
        tier: "minor",
        description: "アルティメット発動時と、同アビリティで炎上した敵が1人カウントされるごとに、50の追加ライフを得る",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/52a35ec19286d15384a73910c2763d02774674069f3cfd0ee5681afd545f3c82.png"
      },
      {
        name: "メジャー・パーク: 怒火",
        tier: "major",
        description: "〈怒炎衝〉が敵にヒットすると、同アビリティのクールダウンが1.5秒減る",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/6aedcee19eff304025cefdba8f089cf356293389088f53c8c6f4de11a008ba63.png"
      },
      {
        name: "メジャー・パーク: 烈火",
        tier: "major",
        description: "〈熠閃舞〉の連続ヒットで得られる回復量が25増える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/110e0b00345b359281b3ae871725d149051bed40fce266435806b4c390729722.png"
      }
    ]
  },
  ashe: {
    nameJa: "アッシュ",
    main: "ザ・ヴァイパー",
    ultimate: "B.O.B",
    abilities: [
      {
        name: "ザ・ヴァイパー",
        tier: "ability",
        description: "セミオートマチック・ライフル。長押しでズームインできる。ダメージと精度が上がるが、連射速度が低下する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/1e5c0d3360d2357d28d4c5eacb6727589ac3d4ca99b09e3f8fd67846b6b2ef4e.png"
      },
      {
        name: "コーチ・ガン",
        tier: "ability",
        description: "正面の敵を吹き飛ばし、自身も後方にノックバックされる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/834538cfbc7c2eb7f9fd18aea7ba91264446af706199d716526060e6e34b48ed.png"
      },
      {
        name: "ダイナマイト",
        tier: "ability",
        description: "時限式の爆発物を投げる。直接撃って起爆することも可能",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/0e2cc18253fc824f3eac3df4623dfb03210937e27901cc868a8694a4a65e68ad.png"
      },
      {
        name: "B.O.B",
        tier: "ultimate",
        description: "ボブを召喚する。ボブは前方に突進しながら敵を空中に放り投げ、アームキャノンで攻撃する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/224dd7fd039ee71e2633520cac81186fddabe4d399a64650263514829b936295.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: 遠隔起爆",
        tier: "minor",
        description: "〈ダイナマイト〉の使用後にもう一度Eを押すと、投げた爆弾が0.5秒後に爆発する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/aa6a6fe0ff9bc45cd066c0938191f02c59b81c97c4b1d74d6de14550894fbf7c.png"
      },
      {
        name: "マイナー・パーク: ダブルバレル",
        tier: "minor",
        description: "〈コーチ・ガン〉で敵をノックバックしてから一定時間、同アビリティをもう一度使用できる。2発目のノックバックは通常の25%",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/cb7352dd49a08b2b95183a0ae7ef831f711754167e84968316c72052ec0affe8.png"
      },
      {
        name: "メジャー・パーク: 毒蛇の一撃",
        tier: "major",
        description: "スコープ射撃を同じターゲットに2連続で当てると、その相手に25の追加ダメージが発生すると同時に、弾薬が1発回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/24f39937222b86f1b15717b96ab8b344104a9b69aaca142965d6c8ebc841a5ca.png"
      },
      {
        name: "メジャー・パーク: エア・バースト",
        tier: "major",
        description: "〈ダイナマイト〉の空中での爆発半径が40%広がる。また、投擲した際に弾が3発回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/5c01e6810c9aac8d790e97f6b1e090aef6e89970c16eb9601812332e1cdb8f8f.png"
      }
    ]
  },
  bastion: {
    nameJa: "バスティオン",
    main: "偵察モード / 強襲モード",
    ultimate: "砲台モード",
    abilities: [
      {
        name: "強襲モード",
        tier: "ability",
        description: "強力なガトリング砲に変形するが、移動速度が低下する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/c3391c7eb4ce0ac2483d1821299fa684072e2ace043ac6ae7839f81f09c187f9.png"
      },
      {
        name: "偵察モード",
        tier: "ability",
        description: "軽量で精密な武器を構え、身軽に移動できる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/9febc039b8d8f7743539e8743f78b15495e3ea619615ab763dc747acd29b9615.png"
      },
      {
        name: "A-36タクティカル・グレネード",
        tier: "ability",
        description: "壁に当たると跳ね返る爆弾を発射する。爆弾は敵に命中するか地面に落ちると爆発する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/80deb4f0bd0d41f4f9747c3728e31758dee523821abded024b6c242c659ff454.png"
      },
      {
        name: "モード変更",
        tier: "ability",
        description: "モードを切り替える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/eb87350ce8e74c06df5b7fb33cfc2904cbb918777d3740f9e0ee87ff5260265f.png"
      },
      {
        name: "砲台モード",
        tier: "ultimate",
        description: "地面に固定され、最大3発の強力な砲弾で空から砲撃する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/891396b354d31ef404bf525651f8f95048da8f8816a381021ce8d6e8ccabfafa.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: 装甲砲",
        tier: "minor",
        description: "〈砲台モード〉を発動すると、300の追加ライフを一時的に得る",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/d53c432d1f8a3f533ad285fb11ded84e2806deed11000f0d61d43096dd64c324.png"
      },
      {
        name: "マイナー・パーク: 変形リロード",
        tier: "minor",
        description: "モードを切り替えると、〈A-36タクティカル・グレネード〉のクールダウンが減る",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/0e3078ec09e5ad1bf131e3cfd820e6dd7fe0cf568545a7093e0b2b41e019f995.png"
      },
      {
        name: "メジャー・パーク: リンドホルム製爆薬",
        tier: "major",
        description: "〈強襲モード〉の攻撃手段が、ガトリング砲から連射速度の遅い炸裂弾に変わる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/18e73dc037267e2b8e315bbbc76c826360633cc67f16dedeed21a86cd4f7f97e.png"
      },
      {
        name: "メジャー・パーク: 自己修復",
        tier: "major",
        description: "Eを押すと、素早く自己回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/0322e5394e3b67a011c27be4d8c84c0a4f74771d557339ac680dae7edbc3aaf7.png"
      }
    ]
  },
  cassidy: {
    nameJa: "キャスディ",
    main: "ピースキーパー",
    ultimate: "デッド・アイ",
    abilities: [
      {
        name: "ピースキーパー",
        tier: "ability",
        description: "精度の高い強力なリボルバー。サブ攻撃では残弾を一気に撃ち尽くす",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/96aadaed5019913a61810e895d9c17d38d369f7c3a3213ced78ef562147a83a5.png"
      },
      {
        name: "コンバット・ロール",
        tier: "ability",
        description: "進行方向に前転し、受けるダメージを軽減しリロードする",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/b22144e644a4a63963e063fc8cc969cfb9061e29993d713b0c64a89b1ac9f280.png"
      },
      {
        name: "デッド・アイ",
        tier: "ultimate",
        description: "早抜きで敵を倒す。Qでロックオンし、再度Qまたはアビリティ3で射撃",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/6b78a5cb96040a70e6b41e767a6ea59c2af4e773521b8b4e0bf2c6fd642a3824.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: バン・バン",
        tier: "minor",
        description: "投擲距離がより長い2発目の〈フラッシュバン〉を投げる。ただし、ダメージは2発とも40%減る",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/4cf99ebedab5eb72e47c1388000cb29ad521fb2faf7e7b31f526bbbe3f212632.png"
      },
      {
        name: "マイナー・パーク: 不屈のガンマン",
        tier: "minor",
        description: "〈デッド・アイ〉発動中、ライフがターゲット1人あたり毎秒30回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/dea10fbc3c905970630c2304ff19f852363cafc4a2b51bdd604c02dfad18e6ab.png"
      },
      {
        name: "メジャー・パーク: ロール＆ヒール",
        tier: "major",
        description: "〈コンバット・ロール〉で弾を1発リロードするごとに、ライフが15回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/4eb33f06a39774d03562b84d4541ed691de840de3aedefc18fb6b809a9f01b8f.png"
      },
      {
        name: "メジャー・パーク: シルバー・バレット",
        tier: "major",
        description: "〈ピースキーパー〉のサブ攻撃が、出血を与える貫通攻撃に置き換わる。そのクールダウンは〈コンバット・ロール〉か〈デッド・アイ〉を使用するとリセットされる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/383425b058c7a8a60439132ecb199ea59e91be71b7e57835019c28beb7f080a2.png"
      }
    ]
  },
  echo: {
    nameJa: "エコー",
    main: "トライ・ショット",
    ultimate: "コピー",
    abilities: [
      {
        name: "トライ・ショット",
        tier: "ability",
        description: "トライアングル状に同時に3発の弾を発射する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/eda680580d3957d2c06b3006fbe0f0b2f7637a3931c05a266a357984587e4f9f.png"
      },
      {
        name: "スティッキー・ボム",
        tier: "ability",
        description: "時間差で起爆する粘着性の爆弾を一斉に発射する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/5dd1a8e7c4097e3822db4a36d6bb5277203da4ba6bfd1ebe5ecab0311d199dbc.png"
      },
      {
        name: "フライト",
        tier: "ability",
        description: "前方に急上昇し、自由に飛び回る",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/edbca7879024d5b35a24e942ee5ebdec9780a425ef5e8d64f8113f7d5f2048b3.png"
      },
      {
        name: "フォーカス・ビーム",
        tier: "ability",
        description: "数秒間にわたってビームを放つ。ライフが半分以下の敵に大ダメージを与える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/864e210890c8ac666d29fdda118a2a8c0ae16fc5471812ef4da4ab322d11bb8e.png"
      },
      {
        name: "コピー",
        tier: "ultimate",
        description: "ターゲットにした敵ヒーローをコピーする。発動中、敵はヒーローを変更できなくなる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/d374c55bb34248543dc4b63b73738fd17a488afa29eaa63f800008edda7f3907.png"
      },
      {
        name: "グライド",
        tier: "ability",
        description: "ジャンプボタン長押しで降下中に滑空できる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/4668bf556984868ba73b931a45fa61bae503f7c67371f1a4f8085c8f992cd6bd.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: フォーカス・ラッシュ",
        tier: "minor",
        description: "〈フォーカス・ビーム〉の射程が4メートル伸び、同アビリティ発動中の移動速度が20%上がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/13a06093b579b9a0588d37534cf8fd8f31e3c129f67b3585b58dca171fcdca68.png"
      },
      {
        name: "マイナー・パーク: 部分スキャン",
        tier: "minor",
        description: "アルティメット・チャージ50%から〈コピー〉を発動できる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/150c696d8ec1329c43c139c68729ea408ae03216d41b5e759d5b7648d8584605.png"
      },
      {
        name: "メジャー・パーク: 一斉発射",
        tier: "major",
        description: "〈スティッキー・ボム〉の弾数が50%分増える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/47a96fff39ffc551e830cd5cb3f3baf424563e9fd263a2779e01eb1bd5a7d8a4.png"
      },
      {
        name: "メジャー・パーク: フライト・ビーム",
        tier: "major",
        description: "〈フォーカス・ビーム〉でキルすると、〈フライト〉のクールダウンがリセットされる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/0f69d5a737cf6d1fcc7ce70c41fd29dcabcdf2815ad8fa99df136d14f4864c69.png"
      }
    ]
  },
  emre: {
    nameJa: "エムレ",
    main: "シンセティック・バースト・ライフル",
    ultimate: "オーバーライド・プロトコル",
    abilities: [
      {
        name: "シンセティック・バースト・ライフル",
        tier: "ability",
        description: "3点バースト式の武器。長押し中、ズームインする。射撃精度が向上するほか、減衰距離が伸びる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/6db52d088dd5272c7b6aca53746b68a0f6ea7ad23a2ee8143c11d495d602f64b.png"
      },
      {
        name: "サイバー・フラグ",
        tier: "ability",
        description: "バウンド直後に起爆するグレネードを投げる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/58eeb3950828ceadc16565163bfc03231a0cecdf3a0a6ce78de34bdff4bf09bf.png"
      },
      {
        name: "オーバーライド・プロトコル",
        tier: "ultimate",
        description: "オーバーライドが始まり、破壊兵器へと変貌する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/fc8088a2968e2850ef438645fd2286ea7abe1779b2eae5cf85638168736ecddc.png"
      },
      {
        name: "オルタード・バイタル",
        tier: "ability",
        description: "自己回復のパッシブが早期に発動する。またパッシブ開始時、ライフが即座に30回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/fec616f100308698fe85eb6c7a36daa8af6d26181de8fa2f0e59ee2414bcb6df.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: 敵性対象、抑制",
        tier: "minor",
        description: "〈オーバーライド〉のライト・ショットで敵の移動速度を1秒間、30%遅くできる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/241ca51517666e1a6d64dda896c55d67151beab7e7ba1a54936beddb00186261.png"
      },
      {
        name: "マイナー・パーク: 俊敏性強化",
        tier: "minor",
        description: "〈サイフォン・ブラスター〉の発動中、射撃していない間に限り、移動速度が20%上がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/0a82995c66a16506c6637fa41deefa87b913bb398126e68091ff308f544d9219.png"
      },
      {
        name: "メジャー・パーク: 放熱バレル",
        tier: "major",
        description: "〈サイフォン・ブラスター〉が直撃すると、同アビリティの熱量が60%減り、持続時間が0.1秒伸びる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/be7d093a726667fb18c02a46983edf58dda1e07c1e6b411e202461414d28ccba.png"
      },
      {
        name: "メジャー・パーク: スティッキー・フラグ",
        tier: "major",
        description: "〈サイバー・フラグ〉が投擲先に吸着する。敵に付着すると、その敵に対する同アビリティのダメージが40増える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/c1e486e48f92254734e19a47d63672f81c187bfbcb524f9634fe295ea89d36ee.png"
      }
    ]
  },
  freja: {
    nameJa: "フレイヤ",
    main: "リバースドロー・クロスボウ",
    ultimate: "ボーラ・ショット",
    abilities: [
      {
        name: "ボーラ・ショット",
        tier: "ultimate",
        description: "爆発するボーラを発射する。当てた敵を拘束し、周囲の敵を引き寄せる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/f3b485b68fdf2b703537b38d2c9a30a6377772ca42e5ae6442c3cad5c3cc98be.png"
      },
      {
        name: "クイック・ダッシュ",
        tier: "ability",
        description: "移動方向にダッシュし、〈テイク・エイム〉の矢を装填する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/571c4a87204cad7117e3f127e94f5a54c93f6e81674f46d25b73eddd76eaa2c2.png"
      },
      {
        name: "テイク・エイム",
        tier: "ability",
        description: "照準を絞り、爆薬付きの矢を勢いよく発射する。照準中は移動速度が下がる。〈テイク・エイム〉の矢は〈クイック・ダッシュ〉を使うと回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/a86fa2849d7ab515d256e390e75387e4ae306f5d64c5cf24a1ba33038da91e45.png"
      },
      {
        name: "アップドラフト",
        tier: "ability",
        description: "風の力を利用して、上空へと飛び上がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/cf6b96a730b9a772c6ff9320dfb0723dbb304c52b2ef666651739d8716d5f96e.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: 矢の雨",
        tier: "minor",
        description: "〈テイク・エイム〉の矢を敵に直撃させると、連射用の矢が8本回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/b4716c0312754221a259f0d7dd2bf04eb3671b8f2bb70692854217403137d0d4.png"
      },
      {
        name: "マイナー・パーク: ダッシュ・ブースト",
        tier: "minor",
        description: "〈クイック・ダッシュ〉の距離が20%伸びる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/2444e973875857e2425dfcc64f3aa5de3aba82fe12887134e6cfb38172a074f6.png"
      },
      {
        name: "メジャー・パーク: エアリアル・リカバリー",
        tier: "major",
        description: "〈アップドラフト〉の使用後、着地するまでライフが毎秒30回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/e374851a1c97f54461526905d9e97b3466ea7ef0c7c592994eb098e404a7ef2a.png"
      },
      {
        name: "メジャー・パーク: ライジング・ウィンド",
        tier: "major",
        description: "〈アップドラフト〉のチャージ数が1増える。ただし、そのジャンプ高は20%減る",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/4ac4daca1df0efba3715a3406834bf8efb379dc636682e7d771377dc5139c3f9.png"
      }
    ]
  },
  genji: {
    nameJa: "ゲンジ",
    main: "手裏剣",
    ultimate: "龍撃剣",
    abilities: [
      {
        name: "手裏剣",
        tier: "ability",
        description: "高精度の手裏剣3連射。サブ攻撃では3本の手裏剣を扇状に発射する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/75fe50db5b246e9786632963f6e1126029bd270bfaaa8b9f564e303a9b938906.png"
      },
      {
        name: "木の葉返し",
        tier: "ability",
        description: "自分に向かってくる投射物を照準方向にはね返し、近接攻撃をブロックする",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/6947d8eeddce8d295ed96525cdabfe36c94b3b67b50baf87aabb8ae61d32495a.png"
      },
      {
        name: "風斬り",
        tier: "ability",
        description: "前方に斬り込み、ダメージを与える。敵を倒すとクールダウン時間がリセットされる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/76519481d06f1a23600eb1f3d3c163268ff6e55ecde410751b508de434a7426b.png"
      },
      {
        name: "龍撃剣",
        tier: "ultimate",
        description: "超強力な近接攻撃",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/12e6d44381805e22db2b69679028bdf5ee626586663d44e8deb20e96ae7657c2.png"
      },
      {
        name: "サイバー体術",
        tier: "ability",
        description: "壁登りと二段ジャンプが可能",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/d006aeb97a48941414492f160bf22b9a5c129ddb6e1956275752953eb1b0472e.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: 旋風刃",
        tier: "minor",
        description: "クイック近接攻撃が敵にヒットすると、〈風斬り〉のクールダウンが3秒短くなる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/72c205ea67dbe8dad29066f1b63b9377fe269eb134a2d58c203c16ed9e641f0c.png"
      },
      {
        name: "マイナー・パーク: 龍の飢え",
        tier: "minor",
        description: "〈龍撃剣〉に30%のライフ吸収効果が付与される",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/8eaca93d060776d4d3204338656e0aaad85afeeae516d21e47ccfc91aae4efde.png"
      },
      {
        name: "メジャー・パーク: 旋風剣",
        tier: "major",
        description: "ライフが半分未満の敵に〈風斬り〉を命中させると、25の継続ダメージを追加で与える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/abcef6f42d1803faa1442b14f351ba1165f93c993e8530145d165e43419dda1d.png"
      },
      {
        name: "メジャー・パーク: 無心",
        tier: "major",
        description: "〈木の葉返し〉の発動中、ライフが毎秒35回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/f6046ca3bc6b1dde0cece4f255b2e30eba0ef50aecff6ecfbe3858b0ee7cc4c2.png"
      }
    ]
  },
  hanzo: {
    nameJa: "ハンゾー",
    main: "嵐ノ弓",
    ultimate: "龍撃波",
    abilities: [
      {
        name: "嵐ノ弓",
        tier: "ability",
        description: "長押ししてチャージすると矢の飛距離が延びる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/e38382e38d83492de12d3428bc30ef2f8833f8cef89298daa5a5a6d0b4420269.png"
      },
      {
        name: "電光石火",
        tier: "ability",
        description: "発動後の矢5本が跳ね返るようになり、ある程度の威力を保ったまま速射できる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/5b2a2a02cf8087005216db110ab5aba37112eeca29c32f4491abb29caeb1910b.png"
      },
      {
        name: "鳴響矢水",
        tier: "ability",
        description: "着弾後、一定時間だけ敵の位置を明らかにする",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/3a378bcfc321bb2b2416db2ae3a52d22b2ca771d6f69522c1950132c5fefa59d.png"
      },
      {
        name: "体術",
        tier: "ability",
        description: "2回ジャンプする",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/8b0423ecd27436f808b99254ad57bc453a839c5590c6a5b925855f13dd4ecc18.png"
      },
      {
        name: "龍撃波",
        tier: "ultimate",
        description: "龍の精霊を解き放ち、軌道上の敵に大ダメージを与える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/ec52a328bd2febd049dddd9f61a0004b0688688d3254929002ef22338e205366.png"
      },
      {
        name: "壁登り",
        tier: "ability",
        description: "壁に向かってジャンプすると、壁を駆け上がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/d23ec9b85d43aa414b489bf5ccfcc683b9f6b66f866d723ed4c0cb7556a8cbbd.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: 無明長矢",
        tier: "minor",
        description: "〈鳴響矢水〉の矢付近のライフ・パックを30秒間ハックする",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/87e55e35423446812982cb7bb692f2ae1f3f344b9eff67240468c3eb884bad87.png"
      },
      {
        name: "マイナー・パーク: 龍の怒り",
        tier: "minor",
        description: "メイン攻撃を命中させてから1.5秒間、攻撃速度が20%上がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/19a87e5ad2913df72cfb62ab905bd15328ef6b02a6aa4beb15fe37337f3d69ad.png"
      },
      {
        name: "メジャー・パーク: 氷結矢",
        tier: "major",
        description: "Rを押すことで爆発する氷結矢を構える。敵に当てると2秒間、その敵の移動速度が35%下がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/73b91f4b7b4e7b5250ff1e7c1e027bb3a543fce82d607e3363d1cca2771fc83d.png"
      },
      {
        name: "メジャー・パーク: 矢散五裂",
        tier: "major",
        description: "最初の跳弾時、〈電光石火〉が5発に分裂する。分裂した矢は33%のダメージを与え、追加で1回跳弾する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/32b18f33f63e27446cb66662a1e26ec9fff6456bbfe75e17634174ca44885c14.png"
      }
    ]
  },
  ana: {
    nameJa: "アナ",
    main: "バイオティック・ライフル",
    ultimate: "ナノ・ブースト",
    abilities: [
      {
        name: "バイオティック・ライフル",
        tier: "ability",
        description: "味方を回復し、敵にダメージを与える長射程ライフル。長押しでズームインする",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/db33c39f25d96a2cabcacb778cf784535279180f6d9119ef56311bdcdf6077df.png"
      },
      {
        name: "スリープ・ダーツ",
        tier: "ability",
        description: "敵を眠らせる矢を発射する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/620a97282b81ea178951b565e8249361e67c868387e61a4297261ffa11bace13.png"
      },
      {
        name: "バイオティック・グレネード",
        tier: "ability",
        description: "範囲内の味方を回復し、回復量を増加させる。敵にはダメージを与え、回復を阻止する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/886454bdb7df9ad8a47c4a3a8fa5dd488f5b2996e311f16d42a5f022942c4d18.png"
      },
      {
        name: "ナノ・ブースト",
        tier: "ultimate",
        description: "味方のダメージを増加させ、受けるダメージを低下させる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/726f2fa5b149e5ac58310f11893db1850a7312270db4f88c164bb43a84f962cf.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: グロッキー",
        tier: "minor",
        description: "〈スリープ・ダーツ〉のスリープから覚めた敵に2秒間かけてダメージを50与えると同時に、その間の移動速度を下げる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/261f0fabdaf55159b9e13103abd465cfe3bf50a3906f97b1a47e9c2dc961905b.png"
      },
      {
        name: "マイナー・パーク: スピード・セラム",
        tier: "minor",
        description: "〈ナノ・ブースト〉を使用すると、ターゲットと自身の移動速度が40%上がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/2dc4cdf319916abf18c9972b4fb8d14e5dd92e319960b36846c270b3bd5ffa4f.png"
      },
      {
        name: "メジャー・パーク: バイオティック・バウンス",
        tier: "major",
        description: "〈バイオティック・グレネード〉が一度爆発した後に跳弾し、また爆発する。2回目の爆発によるダメージと回復量は60になる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/388dfc3c6fb4cb6a233350b887d1400876890a33c79e49d7fb3c6ca220eddc31.png"
      },
      {
        name: "メジャー・パーク: ヘッド・ハンティング",
        tier: "major",
        description: "〈バイオティック・ライフル〉でクリティカル攻撃を繰り出せる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/fe56a0ef536dd3f17d3c7728151ff60ef1a48071e93c2071c095f4e1712e6721.png"
      }
    ]
  },
  baptiste: {
    nameJa: "バティスト",
    main: "バイオティック・ランチャー",
    ultimate: "アンプリフィケーション・マトリックス",
    abilities: [
      {
        name: "バイオティック・ランチャー",
        tier: "ability",
        description: "3点バースト式の銃。サブ攻撃では味方を回復する弾を発射する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/3c6e635c598b687805163bd2173624d18e3c989ca3c0f7b37e7dadd5179a59c1.png"
      },
      {
        name: "リジェネ・バースト",
        tier: "ability",
        description: "自身と付近の味方を即座に回復し、その後さらに継続回復する。ライフが半分未満の味方には即時回復の効果が増す",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/995d4c830cd4d6d458333a645561fefb75aab4f5228fe6b7923ea55b29f0496d.png"
      },
      {
        name: "イモータリティ・フィールド",
        tier: "ability",
        description: "装置を投げてフィールドを発生させる。フィールド内の味方は倒されなくなる。装置は破壊可能",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/8e586114b79ae8281255d8e5a5a48d3a855be6e88b3d7abeda93288f4fffe909.png"
      },
      {
        name: "アンプリフィケーション・マトリックス",
        tier: "ultimate",
        description: "味方の弾丸や投射物のダメージと回復効果を増幅するマトリックスを展開する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/35311fd3b5a6bdd90d9e58101685675e0ee3562b2d63eb0c5775dd1f7b86cc3b.png"
      },
      {
        name: "エグゾブーツ",
        tier: "ability",
        description: "しゃがむとチャージし、ジャンプで高く跳ぶ",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/b3451a608be2eea1a38669721c9cd96ef9114172cec10b06c27e8048f42614bd.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: 拡張フィールド",
        tier: "minor",
        description: "〈イモータリティ・フィールド〉の範囲が30%広がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/99a5dc8c29d169d2c8e095495657d8d69a57e19e311f8282c8d5f6648cd74f9e.png"
      },
      {
        name: "マイナー・パーク: アサルト・バースト",
        tier: "minor",
        description: "〈リジェネ・バースト〉を発動してから3秒間、バティストの攻撃速度が20%上がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/78de19e8f754a2882980435a03ada17d1bd791bbec10bfa9a076cdf82ef9ccce.png"
      },
      {
        name: "メジャー・パーク: 自動回復",
        tier: "major",
        description: "アビリティを使用すると、ライフを40回復する回復弾が最大3発、肩のタレットから味方に向けて一定間隔で発射される",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/0ba2344d9af993c4ba4f74f7a381327f20bcf153e78d2b0269a2fa1ef5884a6a.png"
      },
      {
        name: "メジャー・パーク: ロケット・ブーツ",
        tier: "major",
        description: "〈エグゾブーツ〉でジャンプしている間にSpaceを使うと、水平方向にダッシュする",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/d2a943d5fce3bba49e1f482c0cd56973cb287fb40d2fd089f40a15047856a378.png"
      }
    ]
  },
  brigitte: {
    nameJa: "ブリギッテ",
    main: "ロケット・フレイル",
    ultimate: "ラリー",
    abilities: [
      {
        name: "ロケット・フレイル",
        tier: "ability",
        description: "範囲の広い近接武器",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/e75775c837abbf4aa1ec944fb08f3978819699a27242c64e27f3d52201dee5dc.png"
      },
      {
        name: "リペア・パック",
        tier: "ability",
        description: "味方を一定時間、回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/6a2c40a4d0a87dfb1d07dada2a3aa4bc46e8361e76f10294585fcb28008903b8.png"
      },
      {
        name: "ウィップ・ショット",
        tier: "ability",
        description: "フレイルを前方に飛ばし、敵を自分から遠ざける",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/b1f72a2f8c1c8df901af39ec7fa33ab69d79c8b92d7bf3319e4a2081e4712dac.png"
      },
      {
        name: "バリア・シールド",
        tier: "ability",
        description: "長押しで前方にバリアを展開する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/d90077573a1495f77345c56ea9231366bac05d3750053e26ccf0b733225ea4c1.png"
      },
      {
        name: "シールド・バッシュ",
        tier: "ability",
        description: "バリア・シールドの展開中に使用可能。前方に突進して敵をノックバックする",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/da7bcc6cd41e74adbe68450d5afc7809745717e8bdac3fd9cba22f12d6419297.png"
      },
      {
        name: "ラリー",
        tier: "ultimate",
        description: "移動速度が上がり、付近の味方に追加ライフを付与する。発動中はバリア・シールドが大型化して強化され、シールド・バッシュが複数の敵に当たるようになり、短時間スタンさせる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/28664c18171b484aefc61836b34d749dac8971f1393c6a17c88ccb60b8c2d0b3.png"
      },
      {
        name: "インスパイア",
        tier: "ability",
        description: "敵にダメージを与えると、付近の味方を回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/2d239f8ca1265f4c5f7be415edc5568481ca347e70a6e2dbf5790551fe63ea9b.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: コンバット・メディック",
        tier: "minor",
        description: "近接攻撃が敵にヒットするたびに〈リペア・パック〉のクールダウンが0.75秒短くなる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/653e76687c41ac4c2f6aa02bcb0277228c13a7d0ac62b8b4dc6259191bad98ff.png"
      },
      {
        name: "マイナー・パーク: 士気向上",
        tier: "minor",
        description: "〈ウィップ・ショット〉で発動した〈インスパイア〉の持続時間が3秒伸びる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/ce74272f296ac761d22db50718ce39fe4622c0304cc2570ab9a7e2bb82ca135f.png"
      },
      {
        name: "メジャー・パーク: 奮起の一撃",
        tier: "major",
        description: "〈シールド・バッシュ〉を使用すると2秒間、移動速度が30%上がる。また、同アビリティで発動した〈インスパイア〉の回復が即時に適用される",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/a1a518ab82a42370401a2b3e4284e7efca3f2eb4bc2dd55d11755ea192afcae8.png"
      },
      {
        name: "メジャー・パーク: ウィップラッシュ",
        tier: "major",
        description: "〈ウィップ・ショット〉のノックバックで敵を壁に打ちつけることができる。打ちつけ攻撃には50のダメージがある",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/9d6a8ce740dd9b84adc1b60a518501c66d83f4c592ae84dec4cd3c9e4f159a40.png"
      }
    ]
  },
  illari: {
    nameJa: "イラリー",
    main: "ソーラー・ライフル",
    ultimate: "キャプティブ・サン",
    abilities: [
      {
        name: "ソーラー・ライフル",
        tier: "ability",
        description: "自動チャージ式の長距離ライフル。サブ攻撃で味方を回復する中距離ビームを放つ",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/b5bbee12c4a45526f3ab0c73b0027eae88f4da57192e68e9b30bbc9da3e032a6.png"
      },
      {
        name: "キャプティブ・サン",
        tier: "ultimate",
        description: "爆発する太陽エネルギーの弾を発射する。命中した敵は減速し、一定量のダメージを受けると爆発する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/853a9ed59d241e1fd477a7c36dc826a1cf3321114b5ee3095780aa800649ff8e.png"
      },
      {
        name: "ヒーリング・パイロン",
        tier: "ability",
        description: "味方を回復するパイロンを設置する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/97656e46d5815627032b7e9783381a09b1dee4c553c802afc3c57767768bd281.png"
      },
      {
        name: "アウトバースト",
        tier: "ability",
        description: "移動方向へ飛び、敵をノックバックする。長押しで高く飛べる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/fa2fa52626c761a91588ac62d835ddc7ec2f9a1d9034d06587e39129b8c2a94b.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: 急速展開",
        tier: "minor",
        description: "〈ヒーリング・パイロン〉の設置速度が300%上昇する。パイロンのクールダウンも1.5秒縮まる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/4b8c74a61160d2de10a3105ce10635be1d623c52f3dfacd633ae20c1d6a1045b.png"
      },
      {
        name: "マイナー・パーク: サマー・ソルスティス",
        tier: "minor",
        description: "〈キャプティブ・サン〉発動中の飛行速度と攻撃速度が20%上昇し、飛行時間も3秒伸びる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/b31ad6c4eea05cd96084c7b87509b0c3678ac8f04678f388863f16a271e496c4.png"
      },
      {
        name: "メジャー・パーク: ソーラー・フレア",
        tier: "major",
        description: "〈ソーラー・ライフル〉で回復している間にサブ攻撃を押すと、前方にいるすべての味方が100回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/3b39d69790004174fc0367ed9c7fbce8e430ffe8e885c8e32ae1d678fd8c42e5.png"
      },
      {
        name: "メジャー・パーク: サンバーン",
        tier: "major",
        description: "〈アウトバースト〉に炎上効果が備わり、3秒間に50ダメージを追加で与える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/2405e6d589b8d6c7bd5e072f7788480bbcfeda6a1ce48ad67e2d8915289e8798.png"
      }
    ]
  },
  "jetpack-cat": {
    nameJa: "ジェットパック・キャット",
    main: "バイオティック・パウショット",
    ultimate: "キャットナッパー",
    abilities: [
      {
        name: "バイオティック・パウショット",
        tier: "ability",
        description: "味方を回復し、敵にダメージを与える中射程の拡散弾",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/f69a07e928053431f7a1ac72a29c045d3eba5b6ae3bf29fdb21ee24e6f5d41e3.png"
      },
      {
        name: "ワイルド・フライト",
        tier: "ability",
        description: "進行方向へと加速する。味方を運搬している間、燃料の回復は遅くなる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/f957b6f5803bd08a99eec642365c30f22e817ad33afb4b95d8e1856c87cba1b2.png"
      },
      {
        name: "ライフライン",
        tier: "ability",
        description: "運搬モードへと切り替わり、味方にワイヤーを繋げて運ぶことができる。移動速度が上昇し、繋がれた味方は回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/d0c899ac61aa5b72e7de931b014b02176605fba7c9f022cc7a968b6cc6ebf19b.png"
      },
      {
        name: "ゴロゴロ",
        tier: "ability",
        description: "回復パルスを展開する。展開時に付近の敵がノックバックするほか、回復パルスの間隔は時を追うごとに狭まっていく",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/4632fb81d5af7bcac3502108fa283f614b98cbeb18e3149808dcc2e50042f927.png"
      },
      {
        name: "キャットナッパー",
        tier: "ultimate",
        description: "地上に向かってダイブし、敵をノックダウンする。その後、最も近くにいる敵を拘束する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/01fd22b375088be5c2b0e3a00a8e09c97de48d634d939627d3d46b13a2428c28.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: 空中給油",
        tier: "minor",
        description: "〈バイオティック・パウショット〉で与えた回復の15%分、燃料が回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/6d7c27041b9a59820556eb5b7795fb1a320973482553c6f509d386b2cd371a80.png"
      },
      {
        name: "マイナー・パーク: 運搬シールド",
        tier: "minor",
        description: "他のヒーローを運搬している間、追加のシールドを最大75まで得る",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/acd4b58fc4607cf4471de067547d9dd1fd1760fbf55d67217f0574567aa0e98b.png"
      },
      {
        name: "メジャー・パーク: ヘッドバット",
        tier: "major",
        description: "〈ワイルド・フライト〉使用中、一定の速度で敵に体当たりすると、その敵がノックバックする",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/8acbab332f33f9c286388451d5ba322cc0aea8baddaee562900dad4da1b9d777.png"
      },
      {
        name: "メジャー・パーク: ひっかき攻撃",
        tier: "major",
        description: "クイック近接攻撃が6秒ごとに強化される。この強化には、裂傷（40ダメージ）の効果と、移動速度を1秒間、30%下げる効果がある",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/989caae5faf782438c32b4ed7451ac93ebff03d884c065c768c1cee265b8aae9.png"
      }
    ]
  },
  juno: {
    nameJa: "ジュノ",
    main: "メディブラスター",
    ultimate: "オービタル・レイ",
    abilities: [
      {
        name: "メディブラスター",
        tier: "ability",
        description: "バースト式の武器。味方を回復し、敵にダメージを与える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/d75b0943dbbf45729efb48ab3d40bef9de9e4742d208f887d57ed9fd75d4ed9e.png"
      },
      {
        name: "パルサー・トーピード",
        tier: "ability",
        description: "味方と敵をロックオンして、味方を回復し敵にダメージを与える投射物を発射する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/24ad567c5400d4eb7a5d7b9f938a197654e5465dfd2e881754e8f4f699f84088.png"
      },
      {
        name: "オービタル・レイ",
        tier: "ultimate",
        description: "前進する光線を呼び、味方を回復し、ダメージを増加させる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/5723182cddc6719ee19a5b35d840d2fb3ed933c861f3f66514d66fc29630c84a.png"
      },
      {
        name: "ハイパー・リング",
        tier: "ability",
        description: "通過した味方の移動速度を上げるリングを展開する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/bfdddb5d1857a8a13713381d3fe6cc6b690f71efef9131147116adc10b00d245.png"
      },
      {
        name: "グライド・ブースト",
        tier: "ability",
        description: "水平方向に滑空する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/39ea7b359006e25f0b6d373c87e690209c9daefed5196b51f945f3d1a2743af0.png"
      },
      {
        name: "マーシャン・オーバーブーツ",
        tier: "ability",
        description: "空中でジャンプすると二段ジャンプし、長押しでホバリングする",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/edb2f175e4231589a8fc9fd2607f8c98c2566ec6f517e699194164274bfee94e.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: ファミリアー・バイタル",
        tier: "minor",
        description: "〈パルサー・トーピード〉の味方へのロックオン速度が35%上昇する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/c797b7a1b9be4f7df0cf86824570d408ed7a0e4112ad51545b3eaf78c4dbf44a.png"
      },
      {
        name: "マイナー・パーク: ロックオン",
        tier: "minor",
        description: "〈パルサー・トーピード〉が敵にヒットするたびに、同アビリティのクールダウンが1秒短くなる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/477a3abe9f68e2a2324e3f2a8faeb14bb6102b2e0c272d93463d6d27726629ae.png"
      },
      {
        name: "メジャー・パーク: リフト・オフ",
        tier: "major",
        description: "〈マーシャン・オーバーブーツ〉で3段ジャンプが可能になる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/efe7a92601ea7fc95274ee11d1628fb31238c707331b87545a7c754fcd48ca68.png"
      },
      {
        name: "メジャー・パーク: スピード・ブラスター",
        tier: "major",
        description: "〈グライド・ブースト〉使用中、〈メディブラスター〉を連続で発射する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/7b122bd8091f5005bfee07aa787f98126ddbe80aacdd11e7a2d076b9d03e35b2.png"
      }
    ]
  },
  kiriko: {
    nameJa: "キリコ",
    main: "快気の御札",
    ultimate: "狐走り",
    abilities: [
      {
        name: "快気の御札",
        tier: "ability",
        description: "味方を自動追尾するお札を投げて回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/4ebf8c956da05591160da7416299bb3b641a268fbf334debf7892b8c7b3c326d.png"
      },
      {
        name: "クナイ",
        tier: "ability",
        description: "クリティカル・ダメージが高い投射物を投げる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/81466ccd866d29b1edc9884cd0842b2e32ef0b5712198ea137ae212494feb1f4.png"
      },
      {
        name: "神出鬼没",
        tier: "ability",
        description: "味方の位置へ瞬間移動する。障害物も通り抜けられる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/155642954764b574f3b6845af58961e941a26a12e5d05053a8f7101f6005cc97.png"
      },
      {
        name: "鈴のご加護",
        tier: "ability",
        description: "味方を短時間無敵にし、状態異常を解除する鈴を投げる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/a5c1a2e74ccb598d376aac2c1cd255aa46570a08886e72b06d5a6f64203c8072.png"
      },
      {
        name: "狐走り",
        tier: "ultimate",
        description: "狐の精霊を呼び出し、進路上の味方の移動速度、攻撃速度、クールダウン速度を上げる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/4ad7d2913e24d538c906eaa95c0e87f148d63f8dfe3c443c408f443c2de8bae8.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: 神速快気",
        tier: "minor",
        description: "〈快気の御札〉でライフが半分未満の味方を対象にすると、お札の飛翔速度が50%上がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/d057fa16941cc466d1d934ad3270ba3e6dc6fdd30b8ae78af0d8c684a4afbd21.png"
      },
      {
        name: "マイナー・パーク: 巫女の占い",
        tier: "minor",
        description: "〈クナイ〉が敵にヒットするたびに、正面の味方1人に向かって〈快気の御札〉を2枚放つ",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/50a9304063fc8ea8c23b6533940563cf666fb0a1f80e6240b30344aa014d40b6.png"
      },
      {
        name: "メジャー・パーク: 二の手の構え",
        tier: "major",
        description: "〈神出鬼没〉を使用すると3秒間、自身の攻撃速度とリロード速度が40%上がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/e5443afa1c9fe57e7839befb9a986eb960fb08d66a0085f1bba898335a7eb740.png"
      },
      {
        name: "メジャー・パーク: 狐火",
        tier: "major",
        description: "〈鈴のご加護〉を使用すると4秒間、その効果を受けた味方の移動速度が30%上がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/cd3b70802f80c187212db9a9db342e6aa4f0cd349d1979055e52eb7539a8cc30.png"
      }
    ]
  },
  lifeweaver: {
    nameJa: "ライフウィーバー",
    main: "ヒーリング・ブロッサム",
    ultimate: "命の樹",
    abilities: [
      {
        name: "ヒーリング・ブロッサム",
        tier: "ability",
        description: "長押しで回復量をチャージし、離すと味方を回復する花を発射する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/bd2fde345ddbf726922a007add13188566a2810aee2fe14773c5dedf2778d34f.png"
      },
      {
        name: "ソーン・ボレー",
        tier: "ability",
        description: "棘を連射する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/6f96b55eaf1922f2ea57166062c4cd7f7c373cbcc1795888def7a9aa24abb258.png"
      },
      {
        name: "ペタル・プラットフォーム",
        tier: "ability",
        description: "踏むと上昇する足場を投げる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/040f6c05bfe6a0540c0139034d13ac09f3a4f6e2c611ff75113ac70596a65da7.png"
      },
      {
        name: "若返りの風",
        tier: "ability",
        description: "進行方向にダッシュし、自身を少し回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/9be0b14c8d6a1ac5f73ca118487e1fbe0feaae1be7b87c12bd9eb44bd0e82f57.png"
      },
      {
        name: "ライフグリップ",
        tier: "ability",
        description: "味方を自分の位置へ引き寄せ、移動中は守る",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/7202804f05ffb9fce9f66f7dabfd4104981671fe1d632326c4b3a04a5bbfe2ad.png"
      },
      {
        name: "命の樹",
        tier: "ultimate",
        description: "味方を即座に回復し、周囲を継続回復する樹を設置する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/03d294ff2fbd7cf4a66220be5734b3607bc5cfc57d3af2a0ce4ad823e1656b75.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: 癒しの花弁",
        tier: "minor",
        description: "〈ペタル・プラットフォーム〉に立っている間、自身を含む味方のライフが毎秒20回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/1efd5d2d43a1bcbd135d7fb815d8fa8211d43a0c9aaf9bb091652ebb543e4a6a.png"
      },
      {
        name: "マイナー・パーク: 追い風",
        tier: "minor",
        description: "〈若返りの風〉の距離が30%伸びる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/3fd45b41f03f1d54652bf4581c7894cbef10a3b6dfe0f3a13132537cf0b4ff58.png"
      },
      {
        name: "メジャー・パーク: 活力の種",
        tier: "major",
        description: "〈ヒーリング・ブロッサム〉発動中にクイック近接攻撃を繰り出すと、種を前方に放つ。この種を拾った味方は追加ライフと移動速度のボーナスを得る",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/53c7d91e379667b66889bffbd535f14c62e1dbdfc10622f43c25ad9d3d973291.png"
      },
      {
        name: "メジャー・パーク: スーパーブルーム",
        tier: "major",
        description: "一定数の棘を2.5秒以内に同一の敵へ当てると、棘が爆発して40の追加ダメージを与える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/fc70f669169965a725f86e2d4dc21d3bd2f1610b2dd2c1a5b4abb948413e1c05.png"
      }
    ]
  },
  junkrat: {
    nameJa: "ジャンクラット",
    main: "フラグ・ランチャー",
    ultimate: "RIPタイヤ",
    abilities: [
      {
        name: "フラグ・ランチャー",
        tier: "ability",
        description: "バウンドするグレネード弾を発射",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/b8ba613f23c771523b25caf8db1d43f518c9267b13fea2a684a2610ae46585f1.png"
      },
      {
        name: "コンカッション・マイン",
        tier: "ability",
        description: "Shift (左)で地雷を投げ、アビリティ1で起爆可能。ノックバック効果あり",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/11dd2b5573ebc5ec231911d443733507e5d92822ff5b6d5dd93cd69c9827c92a.png"
      },
      {
        name: "スティール・トラップ",
        tier: "ability",
        description: "敵の動きを止める罠を設置する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/3b231767363675405aeda173403c44740cca76b8d3653730c075f561e513f935.png"
      },
      {
        name: "RIPタイヤ",
        tier: "ultimate",
        description: "爆発するタイヤを操作し、起爆する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/946029ed03ebc3dae775fd0b0ca80faa2f8627cb568c51170190a432ba9e3e50.png"
      },
      {
        name: "トータル・メイヘム",
        tier: "ability",
        description: "自分の爆弾でダメージを受けない。死亡時に爆弾をばらまく",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/4720883e2f44ebac617748f717908183a4cb7e6e90d29226602a54708c4f57d1.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: ニトロ・ブースト",
        tier: "minor",
        description: "〈RIPタイヤ〉発動中にShift (左)を使用すると、タイヤが一時的に加速する。加速時、ダメージは50%減る",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/150e4b3594f8ddc25eca19a90f39ca146c9dfcd5449e7538c5c131ee15b2277b.png"
      },
      {
        name: "マイナー・パーク: ボン・ボヤージュ！",
        tier: "minor",
        description: "〈コンカッション・マイン〉を利用して飛び上がってから3秒間、攻撃速度が25%上がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/11b40305e441dbcdfcd86232e84758683d290f13ef0d28fe9dc7e0c3aa8d3d24.png"
      },
      {
        name: "メジャー・パーク: 地雷再利用",
        tier: "major",
        description: "〈コンカッション・マイン〉で敵をキルすると、同アビリティのチャージ数が1回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/76e4650ee601f21fa966ff326d80366271d862199f7250edaafa9033aa29e236.png"
      },
      {
        name: "メジャー・パーク: フラグ・キャノン",
        tier: "major",
        description: "〈フラグ・ランチャー〉の弾速が25%上がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/046617c7617e09bec3445e0b3059d6157f1bdabe842650ec2ed3962634a52da0.png"
      }
    ]
  },
  lucio: {
    nameJa: "ルシオ",
    main: "ソニック・アンプリファイア",
    ultimate: "サウンド・バリア",
    abilities: [
      {
        name: "ソニック・アンプリファイア",
        tier: "ability",
        description: "音波弾を発射するランチャー",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/5dc58c552d2b8ee4018f166b7a1c7eeda839c631fa09fb3bfac3e413e2a6e47d.png"
      },
      {
        name: "クロスフェード",
        tier: "ability",
        description: "〈ヒーリング・ブースト〉（回復）と〈スピード・ブースト〉（移動速度上昇）の2曲で付近の味方をサポート",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/452af9dde57a4c3c85c9089dd28b57738fe33e225048602196989bea672450bd.png"
      },
      {
        name: "アンプ・イット・アップ",
        tier: "ability",
        description: "再生中の曲の効果がアップする",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/9b1c9a43f51d39286dd9204b24cc590eae9f40fa4970d54676565240285a8339.png"
      },
      {
        name: "サウンドウェーブ",
        tier: "ability",
        description: "衝撃波で近距離の敵をノックバックさせる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/f0ccd9830fc8f3b3a719faf0a6b4babf06677bd136287812efe7c6fa358cc389.png"
      },
      {
        name: "サウンド・バリア",
        tier: "ultimate",
        description: "一定時間、付近の味方を守る追加ライフを展開する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/f84b670bff38d0b97c44a084159bb41c140b5cf7e52348782ab9755d47cdbb0a.png"
      },
      {
        name: "ウォール・ライド",
        tier: "ability",
        description: "壁に向かってジャンプすると、壁伝いに移動できる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/20518d53a53b3f8cc26816f7d55182e43331b33b5d0eb2b491d12d6a59ea0941.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: サウンドウェーブ・ライダー",
        tier: "minor",
        description: "〈ウォール・ライド〉で移動すると次の〈サウンドウェーブ〉のノックバックが25%、ダメージが50%アップする",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/5ab9044637d85c3c53022189dbab7913eec2faedc95176069a754441588ac630.png"
      },
      {
        name: "マイナー・パーク: ビート・ドロップ",
        tier: "minor",
        description: "〈サウンド・バリア〉中に〈アンプ・イット・アップ〉を発動する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/4639fbbde04ac4e8ca26a56ebd4ddc3f34ccf5c20add8796fe2282a2b2b739fa.png"
      },
      {
        name: "メジャー・パーク: メイク・サム・ノイズ",
        tier: "major",
        description: "〈アンプ・イット・アップ〉の発動中、〈クロスフェード〉の範囲が150%拡大する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/37679a0a1cca337b61885f503002dd8698de32df504b0e8de93a627d89afb59f.png"
      },
      {
        name: "メジャー・パーク: アッチェレランド",
        tier: "major",
        description: "〈スピード・ブースト〉中のルシオ自身の攻撃速度が15%上がる。このボーナスは〈アンプ・イット・アップ〉中、3倍に増える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/c932c84f75d245fb1308f918d80e6a0a9ba93004e40f27e55d63016bd29fb340.png"
      }
    ]
  },
  mei: {
    nameJa: "メイ",
    main: "凍結ブラスター",
    ultimate: "ブリザード",
    abilities: [
      {
        name: "凍結ブラスター",
        tier: "ability",
        description: "敵の動きを鈍らせる近距離用スプレー・ガン 長距離用のつららを発射する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/02f402130df2ecfcedb6c5bdb7dd3eea199d1d1e833c567bb810c7edd7a717e7.png"
      },
      {
        name: "クリオフリーズ",
        tier: "ability",
        description: "無敵状態になり、ライフを回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/b7d01a56fe14d8b456aa716773760f51581a61e88a889e3e48e6a2f929388c48.png"
      },
      {
        name: "アイス・ウォール",
        tier: "ability",
        description: "正面に壁を作る",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/d5ac85b5a26546ea052de796e1da27090b559bbcda27b7e9613aaaa09813d2f7.png"
      },
      {
        name: "ブリザード",
        tier: "ultimate",
        description: "広範囲の敵を凍結させる天候制御ドローンを展開する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/7d834967543c76f8bccf5ea7b4d33a8ee9b335ec1e7a96ed444c0251b9fe937d.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: スケート・リンク",
        tier: "minor",
        description: "〈ブリザード〉範囲内にいる味方の移動速度が25%上がり、そのライフも毎秒50回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/10f6bf7a34140e74cf639ae596ccaaf4a84d2850f7b4058662a922ce45c58515.png"
      },
      {
        name: "マイナー・パーク: アイシクル・ジャンプ",
        tier: "minor",
        description: "その場でジャンプを2回すると、足元に小さな氷柱が1本生えて、その勢いで飛び上がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/55f25d042e203d5c4fb858df4caadd51875b51d7344e0c7e49427eaf64c61229.png"
      },
      {
        name: "メジャー・パーク: ディープ・フリーズ",
        tier: "major",
        description: "メイン攻撃を敵に当て続けると、その敵が短時間、凍結する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/e6241c9fb1a5cfd31085dd1a5ab417a6ad29904d75989f7718aa417b390126e6.png"
      },
      {
        name: "メジャー・パーク: クリオストーム",
        tier: "major",
        description: "〈クリオフリーズ〉で付近の敵の動きを遅くし、毎秒70ダメージを与える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/6d0f58c3d4df90c6562b381a584da6608beef0826e03d34a0bcf7b964afaff3a.png"
      }
    ]
  },
  mercy: {
    nameJa: "マーシー",
    main: "カデュケウス・スタッフ",
    ultimate: "ヴァルキリー",
    abilities: [
      {
        name: "カデュケウス・スタッフ",
        tier: "ability",
        description: "長押しで味方のライフを回復 長押しで味方が与えるダメージを増加",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/149e46752f75bc9f6fece61f1a7b8e08bd1d3dbea8a723efd518f6b9aa4a70b0.png"
      },
      {
        name: "カデュケウス・ブラスター",
        tier: "ability",
        description: "オートマチック武器",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/d113f98e3c2a70b43ea99d9f4ccf7f9cc3b140c029e4fa9db6733a9ab3474fb0.png"
      },
      {
        name: "ガーディアン・エンジェル",
        tier: "ability",
        description: "味方のもとに飛んでいく。飛行中はジャンプで前方に発進し、しゃがみで上方向に発進する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/b8cee01a366f6c5fb1298426463aa27724bec1dd2b6a92a36b42b3884a73e8d5.png"
      },
      {
        name: "リザレクト",
        tier: "ability",
        description: "倒れた味方を1人生き返らせる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/9dcafd3a6c3cbb12be763d13ee1b06a677fdf7f740eee29f20921927d6cab337.png"
      },
      {
        name: "エンジェリック・ディセント",
        tier: "ability",
        description: "ゆっくりと降下する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/8a0f7aad37480b3adbe6e7ebafc2bd253397bec324148812e27caa3d1ee8ab92.png"
      },
      {
        name: "ヴァルキリー",
        tier: "ultimate",
        description: "飛行できるようになり、各アビリティが強化される",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/8465f0b6e120a6cdbd7b4b0124adcfe6a1585e6b417275f9c6cf86d248318ffd.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: エンジェリック・リザレクション",
        tier: "minor",
        description: "〈リザレクト〉の発動後、マーシー自身が追加ライフを100得る",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/39c6fcef8a4380d73f7714d7276c6559bc25547d0c090631d603d05ed4d6620e.png"
      },
      {
        name: "マイナー・パーク: ディヴァイン・ムーブ",
        tier: "minor",
        description: "〈ガーディアン・エンジェル〉のキャンセル後、自身の移動速度が15%上がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/fac2b2f063d6afe8bc192a10405a2980bd461a63e9b654f63ef94b27ad8412cd.png"
      },
      {
        name: "メジャー・パーク: チェイン・ブースト",
        tier: "major",
        description: "〈カデュケウス・スタッフ〉のサブ攻撃が、付近にいるもう1人の味方にもリンクする",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/48d23bc9eebad7092ef2b1895abc99ff1f4207a1ac423a88b8418b388f10f4eb.png"
      },
      {
        name: "メジャー・パーク: ダブル・ドーズ",
        tier: "major",
        description: "〈フラッシュ・ヒール〉のチャージ数が1増える。ただし、基本回復量は10減る",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/e0887d16a296e6419cf0e8a32ed74ceea31bd96efbd25576511516ba0339c870.png"
      }
    ]
  },
  mizuki: {
    nameJa: "ミズキ",
    main: "霊伐鎌",
    ultimate: "霊域結界",
    abilities: [
      {
        name: "霊伐鎌",
        tier: "ability",
        description: "鎌刃を投射して敵にダメージを与える。鎌刃には、オブジェクトに当たると跳ね返る性質がある",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/407d795518aaf89ffd41fda4c392421c7e783c3486292bcabd412274ae8bfe6d.png"
      },
      {
        name: "快気の笠",
        tier: "ability",
        description: "味方の間で跳ね返る笠を投げ、命中した味方を回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/c97cbb4a6b1e7be7ce6d0f26434efc8e6d18674b24d29bff3d17389b43dedec9.png"
      },
      {
        name: "呪縛",
        tier: "ability",
        description: "鎖を放ち、敵の移動を妨害する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/3404150b1babd17665ceced735828eedb701ee1d276debcedcd1a5d95d8d1cf7.png"
      },
      {
        name: "形代",
        tier: "ability",
        description: "前方に跳躍する。再入力すると、元の位置へとワープ可能。発動中、移動速度が上昇する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/291ad4dfccb3678979f4f5ca8c24d219b9bb61a383731057547760646dcd5c04.png"
      },
      {
        name: "霊域結界",
        tier: "ultimate",
        description: "結界を展開する。結界には、味方（自身を含む）を回復する効果と、外部から放たれた敵の投射物を吸収する効果がある",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/79d5017e5ae3c3fb8fa91b5ea13f890add3042c5b0ed9532e62fe4ee138ca033.png"
      },
      {
        name: "癒しの波動",
        tier: "ability",
        description: "付近の味方を回復する。ダメージか回復を与えると効果が大きくなる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/11ba949531e0cf7d2fab159f0806c08c31a9e770836ec5efcc408df043b72995.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: 溢れる泉",
        tier: "minor",
        description: "〈癒しの波動〉のリソース生成量が25%増える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/65dc63c40f3f40290ad291f9dda4f981e4cf9980b676946d1b145336b4aa1858.png"
      },
      {
        name: "マイナー・パーク: 露魂",
        tier: "minor",
        description: "〈呪縛〉を当てた敵に対するミズキのダメージが2秒間、30%増える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/44773ab19e89d3732249176897c44c9164c5099e5c8e29599255ba3cc3e29f62.png"
      },
      {
        name: "メジャー・パーク: 快気の共鳴",
        tier: "major",
        description: "〈快気の笠〉がさらに1回バウンドする。また、同アビリティの回復量がバウンドするごとに10増える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/f87c6cc1b61157dc4d40cac191544a3ebfa2c0a44b956e8526e6bf6eef6d5351.png"
      },
      {
        name: "メジャー・パーク: 変幻出没",
        tier: "major",
        description: "〈形代〉発動中、〈癒しの波動〉内の味方の移動速度が25%上がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/d29b3404035091c9429058c468bef3b7cd9299a366e8fa203ef343177db586bd.png"
      }
    ]
  },
  moira: {
    nameJa: "モイラ",
    main: "バイオティック・グラスプ",
    ultimate: "コアレッセンス",
    abilities: [
      {
        name: "バイオティック・グラスプ",
        tier: "ability",
        description: "長押しで前方の味方を回復する。使用するとバイオティック・エネルギーを消費する 長射程のビーム・ウェポン。ダメージを与えると自身を回復し、バイオティック・エネルギーを補充する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/e74ba239c376cb9de7a0f82418f4713e3183092d48988198825dd376da0b0a12.png"
      },
      {
        name: "バイオティック・オーブ",
        tier: "ability",
        description: "付近の味方を回復、あるいは敵にダメージを与えるボールを展開する。ボールは壁などに当たると跳ね返る",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/66a472473965ecbe525afb991bab0f950248542232a13a3d34607d9b71a8ddee.png"
      },
      {
        name: "フェード",
        tier: "ability",
        description: "透明になり、移動速度が上昇、さらに無敵状態になるが攻撃ができなくなる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/e71cb3d2a4e880089a87b3a2ff609c5484fb8e04d6151507179646b1b4d97d64.png"
      },
      {
        name: "コアレッセンス",
        tier: "ultimate",
        description: "味方を回復し、敵にダメージを与えるビームを発射する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/8791876838df722d9153ecc6d1c7a76445892d13fcec304609435b2f91fcc2c1.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: 一極集中",
        tier: "minor",
        description: "〈コアレッセンス〉のビームが回復のみとダメージのみの切り替え式になり、効果が30%上がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/5278bcb65c1456dde7bf000c52953a6f08dfff2264bff6b81e70a1879340804b.png"
      },
      {
        name: "マイナー・パーク: 高濃度注入",
        tier: "minor",
        description: "〈バイオティック・オーブ〉と干渉した味方は、最初の回復量30が即時に回復する（自身を含む）",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/f2da4eb4ebcd69bfc9a7f7b9be13e9b4aa80ba4828e9b6406c97b3e032de4690.png"
      },
      {
        name: "メジャー・パーク: リバーサル",
        tier: "major",
        description: "〈バイオティック・オーブ〉を再発動すると移動方向が逆転する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/202e75ee3c419f82f8557cd12864995d583faded5f6654b043372fd42d4206a7.png"
      },
      {
        name: "メジャー・パーク: ファントム・ステップ",
        tier: "major",
        description: "〈フェード〉の持続時間が0.5秒伸び、発動中は50%高くジャンプできる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/6d3b8b3719ce56537a1279e91318980d66752490946799643bd5226987115ed6.png"
      }
    ]
  },
  pharah: {
    nameJa: "ファラ",
    main: "ロケット・ランチャー",
    ultimate: "バレッジ",
    abilities: [
      {
        name: "ロケット・ランチャー",
        tier: "ability",
        description: "遠距離用のロケット砲",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/f41d86b7413491d430cf2bf9802f8110062ab190819b423098a642286443ff74.png"
      },
      {
        name: "ジェット・ダッシュ",
        tier: "ability",
        description: "水平方向に加速する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/025fb94110f48c67d64e41536962e670410d6ba9fe38f2bb6255ff0750c6b9c8.png"
      },
      {
        name: "ジャンプ・ジェット",
        tier: "ability",
        description: "上空に急上昇する。さらに燃料が回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/4bf45e79768cc35aadd3ac66e31d19ac75e1bb088480c490866fdafcf9fc49b6.png"
      },
      {
        name: "コンカッシブ・ブラスト",
        tier: "ability",
        description: "榴弾を発射して、敵をノックバックさせる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/666c55a0b7810194a486e73fddac9dac6b64eb0303a14be8d1453c9f29c210df.png"
      },
      {
        name: "バレッジ",
        tier: "ultimate",
        description: "その場でホバリングし、小型ロケット弾による集中砲火を繰り出す",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/69a9067ddf8a7138d200c3bad9d01e09760df5b3f07bfb1cfa82ee70f385576c.png"
      },
      {
        name: "ホバー・ジェット",
        tier: "ability",
        description: "長押しでホバリングする。燃料が空の場合は落下速度が遅くなる。燃料は地上にいる間のみ充填される",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/452f72706d3da3b217d0a2e749aebcd7483f7128b048692ebd86dc905612b866.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: コンカッシブ・フォース",
        tier: "minor",
        description: "〈コンカッシブ・ブラスト〉の爆発ダメージが最大50増える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/f539cb6ea0b24ef0edd895d2d734d3fb2bc85345c1c5371c5987f92e784eb82e.png"
      },
      {
        name: "マイナー・パーク: ヘリックス・シールド",
        tier: "minor",
        description: "ライフを125、シールドに変換する。〈ロケット・ランチャー〉が直撃すると、シールドは自動で徐々に回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/4136731c24d8b49678a8a9def5f5d3e5f7e3c5897cd9c151c1409dbdead93f71.png"
      },
      {
        name: "メジャー・パーク: 燃料補給",
        tier: "major",
        description: "〈ジェット・ダッシュ〉を使用すると、燃料が50%回復する。最大燃料値の余剰が100%増加する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/1b28fe153dc36c6b379ff6793420d280d5ce16bb855188cd35b6f078393cb134.png"
      },
      {
        name: "メジャー・パーク: ランチャー・ユニット",
        tier: "major",
        description: "移動系アビリティの使用後にメイン攻撃を放つと、2発の小型ロケット弾がらせん状に同時発射される。小型ロケット弾の1発あたりのダメージは40",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/34efa97b9ef729fabe003953ca7e5e33e23d07c07c37aee8a6ffa4c5a88cf6bd.png"
      }
    ]
  },
  reaper: {
    nameJa: "リーパー",
    main: "ヘルファイア・ショットガン",
    ultimate: "デス・ブロッサム",
    abilities: [
      {
        name: "ヘルファイア・ショットガン",
        tier: "ability",
        description: "近距離で有効な範囲攻撃武器",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/903d169dd299e13294d43bf01c61ad5351169ef7cc0bd69bddb3855472b88359.png"
      },
      {
        name: "シャドウ・ステップ",
        tier: "ability",
        description: "指定位置にテレポートする",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/e20a77100283c55a2e3366eb903936eae445364f96575975005c5373f30d722d.png"
      },
      {
        name: "レイス・フォーム",
        tier: "ability",
        description: "移動速度が上昇し無敵状態になるが、攻撃はできない",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/b85663ad878344ecf1de8037ff96b4df699d003db95c409b8de46485cdae47c2.png"
      },
      {
        name: "デス・ブロッサム",
        tier: "ultimate",
        description: "付近の敵すべてにダメージを与える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/01b5c2f0f26e964707ff9e382a639a402f9f7b3fff3025dadd79f8e6a3f902d1.png"
      },
      {
        name: "ザ・リーピング",
        tier: "ability",
        description: "ダメージを与えると回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/d6efc2a1bddf6bdafd95d6bf650bea70fe83d45000c400a1eaa6a86b042ef0a5.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: 霊魂奪取",
        tier: "minor",
        description: "ライフが50回復する〈ソウル・グローブ〉を、倒れた敵から回収する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/703054950487245c1a60a25bf65e8301d6050559e5216c17f4970c1adc46fd0b.png"
      },
      {
        name: "マイナー・パーク: 銀光の死霊",
        tier: "minor",
        description: "〈レイス・フォーム〉の解除後2秒間、移動速度が40%上がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/6fe85e04ebeacfca484fbd776da1bf7935102577c30a5d9e9b12ad7e859cc415.png"
      },
      {
        name: "メジャー・パーク: 瞬く影",
        tier: "major",
        description: "〈シャドウ・ステップ〉の発動時間とクールダウンが25%短くなるが、テレポートの範囲も25%狭くなる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/ad2d66c3c90bb3b92e262998d99f3ff30cc9b917205339cb59a4e13f8e23fa33.png"
      },
      {
        name: "メジャー・パーク: トリガー・フィンガー",
        tier: "major",
        description: "アビリティを使うかリロードすると、〈恐怖の引き金〉のクールダウンがリセットされる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/668cd4b407c22f66b8c0f703c352293542dce4d6e0535efd2fb4f2123ff8ed1a.png"
      }
    ]
  },
  sierra: {
    nameJa: "シエラ",
    main: "ヘリックス・ライフル",
    ultimate: "トレイルブレイザー",
    abilities: [
      {
        name: "ヘリックス・ライフル",
        tier: "ability",
        description: "オートマチック式のアサルトライフル。弾はらせん状に発射され、射撃し続けることで精度が高まる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/d12e2bc19f1619b71d13816c01ef96ad54bb6a7cb4ee00ae8bea8be3d2e2102d.png"
      },
      {
        name: "トラッキング・ショット",
        tier: "ability",
        description: "1人の敵をマークする。〈ヘリックス・ライフル〉の弾がマーク中の敵を自動追尾するようになる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/6c77d58daaeaae211088786b8bf9bff92178ef2df3f0ca6ec9a721d6b4258e55.png"
      },
      {
        name: "トレマー・チャージ",
        tier: "ability",
        description: "爆弾を投げる。爆弾は着弾すると衝撃波を生む",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/f4b141af6f5e6b6c392cdde07083f29d1b5374303c7fc39e37c3f4ed51985e52.png"
      },
      {
        name: "アンカー・ドローン",
        tier: "ability",
        description: "アンカー・ドローンを放つ。再入力するとドローンにグラップルする",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/f9e6fff99bff3c24a9ea9e57ae7c71b067982e6df9b0acb50529fe58131b6e7b.png"
      },
      {
        name: "トレイルブレイザー",
        tier: "ultimate",
        description: "前方へと飛んで爆弾を落とすドローンを放つ",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/4a300c381bac87785f406965cf94ef8d75ee2592bb07d867d50d1c738d8312c8.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: フル・フライト",
        tier: "minor",
        description: "〈アンカー・ドローン〉の飛行距離とグラップルの範囲が25%アップする",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/87310bf39feb0d3fb4d672e3f4a78a212c678971301fc33abc5bf619431474f9.png"
      },
      {
        name: "マイナー・パーク: タイト・グリップ",
        tier: "minor",
        description: "〈ヘリックス・ライフル〉の拡散が100%早く狭まる。拡散の拡大も30%遅くなる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/b61cf59f034272059a12bc580f5554c80cada3d3efb58bd2a50b6422f8dd228f.png"
      },
      {
        name: "メジャー・パーク: メディドローン",
        tier: "major",
        description: "〈アンカー・ドローン〉をグラップルすると、自己回復可能なライフ・パックが1個手に入る",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/40bee6462dc1424e2a7b0edf20ed84689f3ea5729d41377187a257982524e818.png"
      },
      {
        name: "メジャー・パーク: ロック・イン",
        tier: "major",
        description: "〈トラッキング・ショット〉を使用してから2秒間、シエラ自身の攻撃速度が20%上がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/656d1dee1ba31c2433d36512c973f0958231dae8dcfc70226c16497819ddc65f.png"
      }
    ]
  },
  sojourn: {
    nameJa: "ソジョーン",
    main: "レールガン",
    ultimate: "オーバークロック",
    abilities: [
      {
        name: "レールガン",
        tier: "ability",
        description: "命中するとエネルギーが充電される高速弾 溜めたエネルギーを放出して敵を貫く高威力弾",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/e5b9de0193dfaf675dd1cd1cbfe4ac96c8cc62059b376a728da56f59f639ee25.png"
      },
      {
        name: "パワー・スライド",
        tier: "ability",
        description: "地面を滑走し、途中でジャンプすると高く跳べる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/96315794f51b0dd88c540803fc3930472d75dca3cf00c02ad89dda1b0551493c.png"
      },
      {
        name: "ディスラプター・ショット",
        tier: "ability",
        description: "エネルギーバーストを発射し、範囲内の敵にダメージを与える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/aeee6090d3c14383487584bda86043add0b69c02331ad01dfd01958a545dddcf.png"
      },
      {
        name: "オーバークロック",
        tier: "ultimate",
        description: "短時間レールガンのエネルギーが自動チャージされる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/5772b79f0a9d28125abb69412bce2a025d79f9b6023b561427592ece2b761588.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: オーバーチャージ",
        tier: "minor",
        description: "〈オーバークロック〉の発動中、〈レールガン〉の最大エネルギーが50増える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/5e3658d0e7ce5ab2941fad17e8201fc2f658db8554d7f83c114bafcbc54740b8.png"
      },
      {
        name: "マイナー・パーク: 減速フィールド",
        tier: "minor",
        description: "〈ディスラプター・ショット〉がヒットした敵の移動速度が25%下がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/f9a050171b880b1cba0411bfd11eb0739f3d06bf579dd5f3e9cfc9ed767d05e5.png"
      },
      {
        name: "メジャー・パーク: 熱エネルギー変換",
        tier: "major",
        description: "〈パワー・スライド〉によるスライド中、エネルギーを最大で50生成する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/26003dd94835d340f1045db8be6b5342b23790e73bb13d258748d6fe86af8a8e.png"
      },
      {
        name: "メジャー・パーク: デュアル・スラスター",
        tier: "major",
        description: "〈パワー・スライド〉をもう1回連続で使用できる。ただし、スライド時のジャンプ高は下がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/78ec26ed402e4ea8a1a2cafcbab9759f35886d3d529c7fa653527cd554f2ed9f.png"
      }
    ]
  },
  "soldier-76": {
    nameJa: "ソルジャー76",
    main: "ヘビー・パルス・ライフル",
    ultimate: "タクティカル・バイザー",
    abilities: [
      {
        name: "ヘビー・パルス・ライフル",
        tier: "ability",
        description: "オートマチック式のアサルトライフル",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/92a278e67041e7d4fa9b1a392a0a632ae61878b166c07bfa4486fc8f331542c5.png"
      },
      {
        name: "スプリント",
        tier: "ability",
        description: "前方への移動速度が上昇する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/5b9ad6138762e898cd82c4d4573580004ee603976b7cd8e18362c902a00b496e.png"
      },
      {
        name: "バイオティック・フィールド",
        tier: "ability",
        description: "フィールドを展開し、自分と味方のライフを回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/a7ff449a9b1d26894358265bedbe1f6cbb75707359f9b5b86266e2ce5d1aa3a3.png"
      },
      {
        name: "ヘリックス・ロケット",
        tier: "ability",
        description: "爆発するロケット弾を一斉に発射する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/4b430bbf1650e264875441dab1f4bd1083d106375fc1a7ef0e0c88e1d7371bc4.png"
      },
      {
        name: "タクティカル・バイザー",
        tier: "ultimate",
        description: "視界内のターゲットに自動で照準を合わせる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/be3396e23ba0199441cfa6f3b1ed92400031c662b933c2354288111070210e6f.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: ヘリックス・ブースト",
        tier: "minor",
        description: "〈ヘリックス・ロケット〉の弾速が50%上がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/f3edf6d186c45e6e380ea7402199287e9724390b8b48f6702687ab6f18f47655.png"
      },
      {
        name: "マイナー・パーク: 戦術的掃射",
        tier: "minor",
        description: "〈タクティカル・バイザー〉使用中、〈ヘリックス・ロケット〉のクールダウンが80%短くなると同時に、同アビリティを〈ヘビー・パルス・ライフル〉の射撃を遮ることなく発射できるようになる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/c2b0f0b31aa7064f89843efe9f3d4a1ed47b235e9727a925b8a268c6981ddf57.png"
      },
      {
        name: "メジャー・パーク: フル・ストライド",
        tier: "major",
        description: "〈スプリント〉中、移動速度のボーナスが2秒かけて25%増える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/062d822ee3836054bd987c73831c74c87f9e18ce74b7ceec14e0450d582aa524.png"
      },
      {
        name: "メジャー・パーク: スティム・パック",
        tier: "major",
        description: "〈バイオティック・フィールド〉の代わりに〈スティム・パック〉を使用する。使用すると、ライフが毎秒30回復し、攻撃速度が5秒間20%上がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/534498771c3a5a981a3d3f8c2f55df2998753e791f2fd77b51ac95fe501edafd.png"
      }
    ]
  },
  sombra: {
    nameJa: "ソンブラ",
    main: "マシン・ピストル",
    ultimate: "EMP",
    abilities: [
      {
        name: "マシン・ピストル",
        tier: "ability",
        description: "近距離用のオートマチック小銃",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/5750af901db77f479be41f01c55a5b3d5e644d2f99c179b77bd824eecf5fcbbc.png"
      },
      {
        name: "ハック",
        tier: "ability",
        description: "長押しでハックする。ハックした敵はアビリティを使用できず、壁越しに姿が見えるようになる。ライフ・パックをハックした場合、スポーンするまでの時間が短縮され、敵は使えなくなる。ハック完了前にダメージを受けると中断される",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/8ab2253eef852a5a038df53fe84ff1dfff0dfea2224bddf881797093695f2261.png"
      },
      {
        name: "トランズロケーター",
        tier: "ability",
        description: "ビーコンを投擲し、そこにテレポートする。テレポート後、短時間だけステルス状態になる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/13259eeec8db36c3158d1d4bd4fe99667067ee7bf678349eec5cbd0d32da3a7f.png"
      },
      {
        name: "ウイルス",
        tier: "ability",
        description: "継続ダメージを与える投射物で敵を汚染する。ハックされた敵はダメージを受ける速度が増す",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/2e933c2c42fea37400c5e296cfc9ea1fc2958071b04bde8960c0fa7ca17f3251.png"
      },
      {
        name: "EMP",
        tier: "ultimate",
        description: "付近の敵にその残りライフの割合に等しいダメージを与える。敵をハッキングし、自分の周囲にあるバリアを破壊する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/9ccf2688b89c3f17c3f6410c3142510ea413718f0d165f78e712184ec636b2e4.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: 暗号化アップロード",
        tier: "minor",
        description: "〈ハック〉をステルス状態でも使えるようになり、ハッキングに成功すると、ステルスの持続時間が3秒延びる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/282c6799d179564162500a2baff9dd78add8c67aab0142ae4164f7da39a95acb.png"
      },
      {
        name: "マイナー・パーク: Ctrl+Alt+Esc",
        tier: "minor",
        description: "ライフが半分未満の間〈トランズロケーター〉でテレポートすると、パッシブの自己回復が始まる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/b6d526c6b4a6dc8af1266bafb5dca4e649754e3ad4ffd8b7338601f40adb0b87.png"
      },
      {
        name: "メジャー・パーク: 超高速回線",
        tier: "major",
        description: "味方がハック済みのライフ・パックを取得すると4秒間、移動速度が25%上がり、追加ライフを50得る",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/74aaa7eed6e3eda7d9336006455230e43c769500027b95e68062ddf836a237ab.png"
      },
      {
        name: "メジャー・パーク: ウイルス複製",
        tier: "major",
        description: "ハックした敵に〈ウイルス〉を当てると、その相手の8メートル以内にいる敵にも〈ウイルス〉が伝播する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/f07dadc22d6b469a372f58031769729390acbcbd3541d0d4f9f69b98153b5b25.png"
      }
    ]
  },
  symmetra: {
    nameJa: "シンメトラ",
    main: "フォトン・プロジェクター",
    ultimate: "フォトン・バリア",
    abilities: [
      {
        name: "フォトン・プロジェクター",
        tier: "ability",
        description: "可変ダメージの近距離用ビーム兵器 炸裂オーブを発射。長押しでチャージ可能",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/8a4fdf92378cdc77364729fe493013e913d794975c5a9b94865cd740f471d528.png"
      },
      {
        name: "セントリー・タレット",
        tier: "ability",
        description: "小型タレットを設置する。タレットは敵にダメージを与え、同時に移動速度を低下させる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/2b4544ab4d75b4499b7cb6b1b6b44e8487b6d3d3857ee119ebbf29d59e903d45.png"
      },
      {
        name: "テレポーター",
        tier: "ability",
        description: "一定時間、互いを瞬時に行き来可能なテレポーターを2個設置する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/1c4fb9dbd9b6d02c2e75c3ad142b79955ba3e6e73469d676c79bdaef7f7a610f.png"
      },
      {
        name: "フォトン・バリア",
        tier: "ultimate",
        description: "巨大なエネルギー・バリアを展開する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/33e5dd2a53729dad19d77e7528de49e2e3e3a6500657d47fe1c331afd1c0a88f.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: セントリー増強",
        tier: "minor",
        description: "〈セントリー・タレット〉をもう1個追加で使用できる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/4e1fb364d87d9e78b9103b2bac3b553f743fd44a1bb5170aaae128fe4d79eac5.png"
      },
      {
        name: "マイナー・パーク: 秩序と調和",
        tier: "minor",
        description: "〈フォトン・プロジェクター〉のメイン攻撃の射程が20%伸びる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/b36193e986b8e815b07ebf01a85bc2c29a1cd34c2ee50c458f7d07d933b4a0d8.png"
      },
      {
        name: "メジャー・パーク: ホバリング・バリア",
        tier: "major",
        description: "任意で、前方へと移動するバリアを〈テレポーター〉の代わりに生成できる。Eをもう一度押すことで、バリアの移動が遅くなる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/674c0286e244b391dbda20695dfb4ed08c9ab7265741c91be4549f7fcbf4d3a7.png"
      },
      {
        name: "メジャー・パーク: シールド・バッテリー",
        tier: "major",
        description: "〈テレポーター〉の半径10メートル以内にいる間、シンメトラ自身のシールドが毎秒20回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/2bec4e3cd61b5516075b478abdb34676bd458579ab1764699a1ab106a1dbaefb.png"
      }
    ]
  },
  torbjorn: {
    nameJa: "トールビョーン",
    main: "リベット・ガン",
    ultimate: "モルテン・コア",
    abilities: [
      {
        name: "リベット・ガン",
        tier: "ability",
        description: "連射は効かないが、遠距離攻撃が可能な武器 命中精度は低いものの、威力の高い近距離用武器",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/2020ce8ffa1d19edbfa7097499ed5763ac18500a0f76cde75cc37243fd6aab27.png"
      },
      {
        name: "フォージ・ハンマー",
        tier: "ability",
        description: "ハンマーでタレットの修理を行う。敵を殴打してダメージを与えることも可能",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/f88b11b8a6cceb1ba4a15e3d6bc4beb5a1bce9ae5dbcb088b2d51ace54af13bc.png"
      },
      {
        name: "タレット設置",
        tier: "ability",
        description: "自動式タレットを設置する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/856576a7a6b8bc93e8024a152a8a300178ed4030c869edebaaf61469cdbc330c.png"
      },
      {
        name: "オーバーロード",
        tier: "ability",
        description: "追加ライフを獲得し、攻撃力と移動速度、リロード速度が上昇する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/9751ee2ad26041a274f60dab106a3d52eb0f0d7941b4bc48cd14e737e05dc6bd.png"
      },
      {
        name: "モルテン・コア",
        tier: "ultimate",
        description: "敵にダメージを与える高熱スラグを地面にばらまく。アーマーには、より高いダメージを与える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/f90a17a62ce6d21dfca5f9dd0df6598f582872f88269c76f51efdec1e198ffe4.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: ハンマー・タイム",
        tier: "minor",
        description: "〈フォージ・ハンマー〉装備中の移動速度が20%上がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/d60050f7eff6fa99e2914cceacd5fcc2e5bec6b1c898155246743d51be4bebc4.png"
      },
      {
        name: "マイナー・パーク: マグマ・ヒート",
        tier: "minor",
        description: "〈モルテン・コア〉で〈オーバーロード〉が発動する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/510847cb9a3e297cea8bdab984e2589cc30f72dd611899b26409dbb5fe8a84fd.png"
      },
      {
        name: "メジャー・パーク: アンカー・ボルト",
        tier: "major",
        description: "〈タレット設置〉の投擲距離が50%伸びる。タレットを壁や天井に設置できるようになる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/5f3ae1fcd2f9a78ae44293324d53c8cd9273b42cf9be0d56ff920ee5f45c589d.png"
      },
      {
        name: "メジャー・パーク: タレット・オーバーロード",
        tier: "major",
        description: "〈オーバーロード〉を発動すると、タレットが5秒間アップグレードされ、ライフとダメージが増える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/c6eb6f52be58ddb12bf57b744d374f00871fd0068345e61b0c962eb04c0901b5.png"
      }
    ]
  },
  tracer: {
    nameJa: "トレーサー",
    main: "パルス・ピストル",
    ultimate: "パルス・ボム",
    abilities: [
      {
        name: "パルス・ピストル",
        tier: "ability",
        description: "近距離用のオートマチックピストル",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/17a3bc41fc57a8527c4f44a5615e249acca62cb69319e52b61d499e4e91cf346.png"
      },
      {
        name: "ブリンク",
        tier: "ability",
        description: "進行方向にテレポートする",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/b8c86be415dba78af80c8f1536aba583096396327e0609607d21acea6a806276.png"
      },
      {
        name: "リコール",
        tier: "ability",
        description: "時間をさかのぼり、直前の位置とライフの状態に戻る",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/cfa2264173c1d8a365c514972412fbb802d78cd70451b1d38f37579cea500872.png"
      },
      {
        name: "パルス・ボム",
        tier: "ultimate",
        description: "あらゆる場所にくっつけられる強力な爆弾",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/a2613e52845b252aee119c75e1b527cd0dd1c6d4c0605b3d48983188268d3581.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: リープ・エクステンダー",
        tier: "minor",
        description: "〈ブリンク〉の距離が20%伸びる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/644e5b1f52930510c1172c5b68f9cb2769195f71a84310ff1b2824dbfa2dab18.png"
      },
      {
        name: "マイナー・パーク: キネティック・リロード",
        tier: "minor",
        description: "近接攻撃がヒットすると弾薬が20回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/0f73a044de1866a093ccb2e7e368a730387936eae6cb18274b4dbafed26fa0fe.png"
      },
      {
        name: "メジャー・パーク: ブリンク・パック",
        tier: "major",
        description: "ライフ・パックを拾うと、〈ブリンク〉のストックが1つ回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/de00cd532bf045c7d4e242d01944723f724f2eaa6f8df8a44769450d8f49b0d3.png"
      },
      {
        name: "メジャー・パーク: エンタングルメント",
        tier: "major",
        description: "〈リコール〉を発動すると、追加ライフを50、弾薬を20発得る。それらは時間とともに減少する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/ace0ed5106148847a2b2f4dfcee58b883ed38bb2851ccbd106528f4ddea6cf41.png"
      }
    ]
  },
  vendetta: {
    nameJa: "ヴェンデッタ",
    main: "パラティーノ・ファング",
    ultimate: "サンダリング・ブレード",
    abilities: [
      {
        name: "パラティーノ・ファング",
        tier: "ability",
        description: "硬質光の刀身を持つ大剣。連続入力することで、横薙ぎに斬りつけた後に強力な縦斬りを繰り出す",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/9754a770516c07712b3cbababb825972eec78c08b3fbc141dbcee31d9c58c137.png"
      },
      {
        name: "ウォーディング・スタンス",
        tier: "ability",
        description: "剣を盾にして前方から受けるダメージを軽減し、近接攻撃をはじく。ダメージをブロックするとエネルギーを消費する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/fa9a88278d46e3fc49aad27df9a0b70541f16fb517e96711514e7c736c377243.png"
      },
      {
        name: "ワールウィンド",
        tier: "ability",
        description: "前方に突進し、回転斬りを繰り出す",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/646af7a4d6b6b65adee6543ec70b33c9ffd36989c8dd4e8b22079c6b9e074c79.png"
      },
      {
        name: "ソアリング・スライス",
        tier: "ability",
        description: "進行方向に剣を投げ、投げた剣に向かって飛翔する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/785bffa90ccf067fbfd86c7a6d6729ed12566a02554f28d76974b573d3a5c6a0.png"
      },
      {
        name: "ブレード・ウェーブ",
        tier: "ability",
        description: "〈ウォーディング・スタンス〉使用中、エネルギーを消費して、広範囲に効果のある一閃を放つ",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/82d88959c1044cf01449e6909cb962590a6ff4a188565f367a5b8a3b3a038ccb.png"
      },
      {
        name: "サンダリング・ブレード",
        tier: "ultimate",
        description: "正面にいるすべての敵に対して、防御のほとんどを切り裂いて大ダメージを与える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/827e0c55b3d2f335f5950c676f1f52c8668ad33f34ea4c6052c4a122ac005ce8.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: エクストラ・ウェーブ",
        tier: "minor",
        description: "〈ブレード・ウェーブ〉のエネルギー消費量が25%減る",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/e970c9fa76693e93f3f490fdfd46efd56ba6a603d9b9169daa32b4b9a9cae1e8.png"
      },
      {
        name: "マイナー・パーク: レイジング・ストーム",
        tier: "minor",
        description: "〈ワールウィンド〉の回転斬りが続き、広範囲に30のダメージをさらに3回与える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/954fc7de0d9e63b963e255eb433ceba0a8fe7af235e93023bbc2788decec218e.png"
      },
      {
        name: "メジャー・パーク: 捕食者の牙",
        tier: "major",
        description: "縦斬りに40%のライフ吸収効果が付与される",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/2f56f724364510363723ecace47dd3d08358146b1d689dca22fe1040c7f61705.png"
      },
      {
        name: "メジャー・パーク: 虎狼の心",
        tier: "major",
        description: "〈猛狼〉の蓄積数が3つ増え、蓄積するごとに攻撃速度が5%、移動速度が2%上がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/6f16af6f1ddffb07db1c5885caf9ed63754c025d0ad7d0be09d7b45908fad80e.png"
      }
    ]
  },
  venture: {
    nameJa: "ベンチャー",
    main: "スマート・エクスカベーター",
    ultimate: "テクトニック・ショック",
    abilities: [
      {
        name: "スマート・エクスカベーター",
        tier: "ability",
        description: "衝撃波を放つ弾を発射する。弾は短距離で爆発する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/b2cc1eb839f7e907defe189101077716373a30e6ee17859521ab558a907a7925.png"
      },
      {
        name: "ドリル・ダッシュ",
        tier: "ability",
        description: "前方にダッシュして敵を押しのける。地上と地中の両方で使用可能。〈バロー〉発動中、クールダウンが早くなる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/dd98f66d96b860803bd144bb4376d236275bf994228de6f9bd7826ec5c4522e6.png"
      },
      {
        name: "バロー",
        tier: "ability",
        description: "地中を無敵状態で移動できる。Shift (左)を押すか長押しで浮上して、敵にダメージを与える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/725f02ba7e5bba99db26300cdf1d7478e111b2a4049b7fd41b6ef3a4a6cb0e57.png"
      },
      {
        name: "テクトニック・ショック",
        tier: "ultimate",
        description: "ダメージを与える衝撃波を放つ",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/41ee94ca95e5e7258fc67aa501aa9972c7a828f4df7b578b4eb44e01490e2679.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: 深度掘削",
        tier: "minor",
        description: "地中にいる間、〈ドリル・ダッシュ〉の距離が50%伸びる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/74c79013c0286944d1b98298ed164d3d7d8f8c4248c3369af265fecadb7154b1.png"
      },
      {
        name: "マイナー・パーク: 世紀の大発掘",
        tier: "minor",
        description: "〈テクトニック・ショック〉の発動中、クールダウンの速度が300%上昇する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/d960ab39306289f689d7796d9ed40bc638e5ff8179c48be8cc6f7fa8a5b22497.png"
      },
      {
        name: "メジャー・パーク: スマート・エクステンダー",
        tier: "major",
        description: "Eで〈スマート・エクスカベーター〉が強化され、4秒間、投射物の最大射程距離が100%伸びる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/8d8769f9aedd55622b1c994ae8cf7cddefbc66a55e0b33bbb4f07b2de7220e15.png"
      },
      {
        name: "メジャー・パーク: 土の鎧",
        tier: "major",
        description: "〈クラバー〉でダメージを与えると、〈探検家の決意〉のシールドを最大30得る",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/bd3a6e0335e5c643bac274f1c7e6920712eb2844d2ef60e19434f1841990a238.png"
      }
    ]
  },
  widowmaker: {
    nameJa: "ウィドウメイカー",
    main: "ウィドウズ・キス",
    ultimate: "インフラサイト",
    abilities: [
      {
        name: "ウィドウズ・キス",
        tier: "ability",
        description: "オートマチック式のアサルトライフル 長押しで遠距離狙撃モードに切り替える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/da5b161187088a765de4a40df65e8737bd9b6b09c896c9cc960f8fa322a78f22.png"
      },
      {
        name: "グラップリング・フック",
        tier: "ability",
        description: "フックを射出して、離れた足場に移動する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/9984591b905b66ab69c48c04e2f2829e32ffce04941b57403f1ec21c125fe573.png"
      },
      {
        name: "ヴェノム・マイン",
        tier: "ability",
        description: "毒ガスを放出する罠を展開",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/800b4cd6b00024479ac681dc160a50030a3883a334499da6c6918d7c239bec55.png"
      },
      {
        name: "インフラサイト",
        tier: "ultimate",
        description: "味方に敵の位置を知らせる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/7f5d2bca0cdf2d33170ed1253344059db14755fc69efb524d19cebb4f3dc2903.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: 狙撃効率向上",
        tier: "minor",
        description: "スコープ射撃時の消費弾薬数が、5発から3発に減少する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/7b4791cbfcc18876850b21a4c555d150081fa4689e9b489d6291bee40e0d8e9e.png"
      },
      {
        name: "マイナー・パーク: スナイパーの本能",
        tier: "minor",
        description: "〈グラップリング・フック〉使用後2秒間、スコープ射撃のチャージ速度が100%上がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/c7788454504da63392a16b1cee6c2edc3675eb4520c0c6e08fb2543c289648b2.png"
      },
      {
        name: "メジャー・パーク: シーカー・マイン",
        tier: "major",
        description: "〈ヴェノム・マイン〉が10メートル以内の敵に毒の針を放つ。また、一度トラップが発動しても展開し続ける",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/24e57c5145c859408f311fd13ca239da270c9258f0749e6e302a3ecdbdfb9044.png"
      },
      {
        name: "メジャー・パーク: 蜘蛛の毒牙",
        tier: "major",
        description: "スコープ射撃の最大チャージ率が125%まで上がり、フルチャージ時に弾が敵を貫通するようになる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/0643cb690b369b1c2bcaab485ea20113ad629755c37bf2e14b7beb9b470cddba.png"
      }
    ]
  },
  wuyang: {
    nameJa: "ウーヤン",
    main: "玄武之杖",
    ultimate: "驚濤破",
    abilities: [
      {
        name: "玄武之杖",
        tier: "ability",
        description: "ダメージを与える水球を放つ。長押しで弾道を操作し、爆発を強化する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/51dee96ac9a92d773bfa56a45272db8cf94ade9c051981f7a240782b0d16f8ec.png"
      },
      {
        name: "養神泉",
        tier: "ability",
        description: "徐々にライフを自動回復する水流を味方に付与する。長押しでリソースを消費し、より速いスピードで回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/f4d4b3abcf4581b0cfb268f571aa1e657533c294d475043b8ef0ca0d3e9696b0.png"
      },
      {
        name: "飛流歩",
        tier: "ability",
        description: "水流に乗って素早く移動し、より高くジャンプする",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/b545f1bee1ec06f66fee071afcece10cee6bf5f4eb2323e4daeacb7861dd8b1d.png"
      },
      {
        name: "驚濤破",
        tier: "ultimate",
        description: "自分か味方1人に水の護りを与える。水は一定時間後に爆発し、対象を大きく回復すると同時に敵をノックダウンする",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/1c1289f947063b60cdb43226bd997557161910a3ea8f5ffcb1d1ad69e91b24b7.png"
      },
      {
        name: "守衛波浪",
        tier: "ability",
        description: "味方の受ける回復量を増やし敵をノックバックする波を前方に放つ",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/a1a3efdb2c0db62876f6e39dc82b6095a1058803e3f428ca12c912391f818d35.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: 氾濫",
        tier: "minor",
        description: "〈飛流歩〉使用時に弾薬を10、回復リソースを50%得る",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/4159af4f1e6cb3fa0879727deec0d07d151a8b96e883b4b2e13ab570d840d514.png"
      },
      {
        name: "マイナー・パーク: 均衡",
        tier: "minor",
        description: "水球でダメージを与えると2秒間、〈養神泉〉の自動回復量が30%増える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/0ef4ae1adde715d22a18b57810ede98b0ed61b649d71364b0077ffe3dbb965fc.png"
      },
      {
        name: "メジャー・パーク: 引潮",
        tier: "major",
        description: "〈守衛波浪〉が開始地点へと引き返す。波の効果は引き返している間50%減る",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/ce177940cb80eb007a9b845861407335caf18048affe226b1e2c39b4a01c6b22.png"
      },
      {
        name: "メジャー・パーク: 降雨",
        tier: "major",
        description: "与えるダメージが60%低く、強化時の爆発範囲が25%小さい水球を3つ同時に操作できる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/b4b736a801ab836d8c66825bb8dfc7051333b54f42406ef79520c11d43159a7a.png"
      }
    ]
  },
  zenyatta: {
    nameJa: "ゼニヤッタ",
    main: "破壊のオーブ",
    ultimate: "心頭滅却",
    abilities: [
      {
        name: "破壊のオーブ",
        tier: "ability",
        description: "エネルギー弾を放つ チャージすることで、放出するオーブの数が増える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/9aaea64b6fd5f024741aab112dea6ef5e3adc706af58122a6beb92505889a5f1.png"
      },
      {
        name: "不和のオーブ",
        tier: "ability",
        description: "敵に当てると、敵が受けるダメージが増加する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/4000886b6906480f519f4a87c167bc1877b131f1dc43e8583bfc0fcf7e415904.png"
      },
      {
        name: "調和のオーブ",
        tier: "ability",
        description: "味方に当てると、味方のライフが回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/c8e37e2f3e147fde823bb9566b57e3e20d238430f0cb4f8aa8b581525a4f225e.png"
      },
      {
        name: "心頭滅却",
        tier: "ultimate",
        description: "無敵状態になり、移動速度が上昇する。さらに、付近の味方のライフを回復する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/bb8671b591d6310c3a956c354669fe8ef4b581517dea0813b5172092a8ab420c.png"
      },
      {
        name: "スナップ・キック",
        tier: "ability",
        description: "クイック近接攻撃のダメージが50%増加し、ノックバックが大幅に増加する",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/4bf9bae454ad8571a99b5418fe14b42b18922ca9521981797b66e9b1a9791fc7.png"
      }
    ],
    powers: [
      {
        name: "マイナー・パーク: 生気を司りし者",
        tier: "minor",
        description: "〈不和のオーブ〉を付与した敵のライフを10%吸収できる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/9f317bc17cfa00574118e7a32fe2853e0a9a6fe71abcdae996dabacd58b3adf2.png"
      },
      {
        name: "マイナー・パーク: 沖天",
        tier: "minor",
        description: "ジャンプした後、もう一度ジャンプを長押しすると、最大3秒間ホバリングする",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/54dffa6e3725551b4c14147386ed29351e495f2571401dbfc9e51034764025c5.png"
      },
      {
        name: "メジャー・パーク: 集中破壊",
        tier: "major",
        description: "サブ攻撃のチャージ時間が20%早くなり、〈破壊のオーブ〉が追加で1つ増える",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/95348852bb0e41f8e9dd66917be4d89f9536daa7afa660c9212dc3fd3ca5826e.png"
      },
      {
        name: "メジャー・パーク: 二重の調和",
        tier: "major",
        description: "〈調和のオーブ〉をもう1つ付与できるが、それぞれの回復量は70%に下がる",
        icon: "https://d15f34w2p8l1cc.cloudfront.net/overwatch/9898f52ec09a2846050183112728e3baa06bd46061897644db6423f357486628.png"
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
  "junker-queen": ["ジャンカー・クイーン", "ジャンカークイーン", "じゃんかーくいーん", "ジャンカー", "じゃんかー", "クイーン", "くいーん"],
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
    const requestedKey = getRequestedHeroKey();
    const initialHero = state.heroes.find((hero) => hero.key === requestedKey) || state.heroes[0];
    selectHero(initialHero.key);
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

function getRequestedHeroKey() {
  const params = new URLSearchParams(window.location.search);
  return String(params.get("hero") || "").normalize("NFKC").toLowerCase().trim();
}

function renderHeroes() {
  const filtered = state.heroes.filter((hero) => {
    const matchesRole = state.role === "all" || hero.role === state.role;
    const matchesQuery = matchesHeroSearch(hero, state.query);
    return matchesRole && matchesQuery;
  });

  heroGrid.innerHTML = filtered.map((hero) => `
    <button class="hero-button role-${hero.role} ${hero.key === state.selectedKey ? "active" : ""}" data-key="${hero.key}" title="${escapeHtml(hero.name)}">
      <span class="role-dot ${hero.role}"></span>
      <img src="${hero.portrait}" alt="${escapeHtml(hero.name)}">
      <span>${escapeHtml(hero.name)}</span>
    </button>
  `).join("");

  heroGrid.querySelectorAll(".hero-button").forEach((button) => {
    button.addEventListener("click", () => selectHero(button.dataset.key, true));
  });
}

async function selectHero(key, shouldFocusDetail = false) {
  state.selectedKey = key;
  renderHeroes();
  heroDetail.className = "hero-detail";
  heroDetail.innerHTML = `<div class="empty-state"><p class="eyebrow">読み込み中</p><h2>ヒーロー情報を取得中...</h2></div>`;
  focusDetailOnSmallScreen(shouldFocusDetail);

  try {
    const detail = await getHeroDetail(key);
    renderDetail(key, detail);
    focusDetailOnSmallScreen(shouldFocusDetail);
  } catch (error) {
    const fallback = await loadFallbackData();
    state.fallbackDetails = fallback.details;
    const detail = state.fallbackDetails[key];
    if (detail) {
      renderDetail(key, detail);
      focusDetailOnSmallScreen(shouldFocusDetail);
      return;
    }
    heroDetail.innerHTML = `<div class="empty-state"><p class="eyebrow error">エラー</p><h2>詳細を取得できませんでした</h2><p>ネットワーク接続を確認して、もう一度ヒーローを選んでください。</p></div>`;
    focusDetailOnSmallScreen(shouldFocusDetail);
  }
}

function focusDetailOnSmallScreen(shouldFocusDetail) {
  if (!shouldFocusDetail || !window.matchMedia("(max-width: 760px)").matches) {
    return;
  }
  heroDetail.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start"
  });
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

function getHeroSearchTerms(hero) {
  const aliases = heroSearchAliases[hero.key] || [];
  return [
    hero.key,
    hero.name,
    ...aliases
  ].map(normalizeSearchText).filter(Boolean);
}

function matchesHeroSearch(hero, query) {
  if (!query) {
    return true;
  }
  return getHeroSearchTerms(hero).some((term) => term.startsWith(query));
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

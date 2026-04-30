const API_BASE = "https://overfast-api.tekrop.fr";
const FALLBACK_URLS = ["data/fallback-heroes.json", "fallback-heroes.json"];

const MAP_IMAGES = {
  "Busan": "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/blt19018333ac53fdb0/5cef20c34e4776020a333ecb/busan-screenshot-001.jpg",
  "Ilios": "https://bnetcmsus-a.akamaihd.net/cms/page_media/PXFGTOLWOJTJ1731050108751.png",
  "Lijiang Tower": "https://bnetcmsus-a.akamaihd.net/cms/page_media/59WRLLN5A9DG1731050107878.png",
  "Nepal": "https://bnetcmsus-a.akamaihd.net/cms/page_media/NYAEFJJCP40M1731050108833.png",
  "Oasis": "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/blt3ab49562cd62947a/5cf15eb37b48be290a7f8d29/oasis-screenshot-001.jpg",
  "Circuit Royal": "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/blt1b637811dec1f9ab/62298ab691f4232f0085d3fe/circuit-royal_screenshot_01_thumb.png",
  "Dorado": "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/blt8721798fe5c08ca8/5cef20d072eb37ee099218e8/dorado-screenshot-001.jpg",
  "Havana": "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/bltd4bb17d09610b2c1/5cef20eb578308e409457310/havana-screenshot-001.jpg",
  "Junkertown": "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/blt6b5fca909650413d/5cef20eb72eb37ee09921912/junkertown-screenshot-001.jpg",
  "Rialto": "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/blt73edbb0e4d505987/5cef212d486d1c3d0af7232e/rialto-screenshot-001.jpg",
  "Route 66": "https://bnetcmsus-a.akamaihd.net/cms/page_media/AAXLDC0BCY7J1731050109550.png",
  "Shambali Monastery": "https://bnetcmsus-a.akamaihd.net/cms/page_media/gp/GPHQ6QIO7VHE1669240435381.png",
  "Watchpoint: Gibraltar": "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/blt121c29c626560fc2/5cef20e072eb37ee09921900/gibraltar-screenshot-001.jpg",
  "Blizzard World": "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/bltbc50eba1da1b9318/5cf19e1a425980470abcaaf1/blizzardworld-screenshot-001.jpg",
  "Eichenwalde": "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/blt3566dd8cc9e86910/5cef20d54e4776020a333ee5/eichenwalde-screenshot-001.jpg",
  "Hollywood": "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/blt9998bbb8c8fae89a/5cef20eb7b48be290a7f8722/hollywood-screenshot-001.jpg",
  "King's Row": "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/bltec2e7d9feb13ee24/5cef20f6cf7aa6330ac66489/kings-row-screenshot-001.jpg",
  "Midtown": "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/blt06a5b2d0889160a9/62298ab69485354f9b460bca/midtown_screenshot_01_thumb.png",
  "Numbani": "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/bltd045e827335fa56d/5cef2118425980470abca511/numbani-screenshot-001.jpg",
  "Colosseo": "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/blt37f7f982c5db6679/62298ab604503350d255bce0/colosseo_screenshot_01_thumb.png",
  "New Queen Street": "https://blz-contentstack-images.akamaized.net/v3/assets/blt2477dcaf4ebd440c/blt702c5a0a442b5d69/62298ab6e47e3d2eff2101be/new-queen-street_screenshot_01_thumb.png"
  ,"Aatlis": "https://bnetcmsus-a.akamaihd.net/cms/page_media/yj/YJ9T3QK03YAP1750172244093.png",
  "New Junk City": "https://bnetcmsus-a.akamaihd.net/cms/page_media/8u/8UQBYE17SCMM1691550327264.png",
  "Suravasa": "https://bnetcmsus-a.akamaihd.net/cms/page_media/rn/RNR95XGSACGY1691550081581.png"
};

const MAP_DATA = [
  ["Control", "Antarctic Peninsula", "ダイブ寄りブロウル / 高機動ピック構成", "屋内外の切り替えが多く、遮蔽物・小部屋・高低差を使った近中距離戦が中心。", ["D.Va", "ウィンストン", "ザリア", "ラマットラ", "ハザード"], ["トレーサー", "ソジョーン", "エムレ", "リーパー", "メイ", "エコー", "シンメトラ"], ["キリコ", "ルシオ", "イラリー", "アナ", "ブリギッテ"], ["ウィドウメイカー", "ハンゾー", "バスティオン", "ライフウィーバー"], "射線が固定されにくく、拠点周辺で一気に人数差を作る力が重要。機動力・自衛・近距離圧のあるヒーローが安定しやすい。"],
  ["Control", "Busan", "マップごとにダイブ/ポーク/ブロウルを切替", "市街地・高台・狭所が混在。MEKA Baseは近距離、Downtownは高台と射線、Sanctuaryは開けた射線が重要。", ["D.Va", "シグマ", "ザリア", "ウィンストン", "ラマットラ"], ["トレーサー", "ソジョーン", "アッシュ", "エムレ", "キャスディ", "エコー", "メイ"], ["キリコ", "イラリー", "ルシオ", "アナ", "バティスト"], ["ロードホッグ", "ジャンクラット", "マーシー単独運用", "シンメトラ固定"], "サブマップで適性が変わるため、対応幅が広いキャラが強い。長射線ではアッシュ/イラリー、拠点戦ではルシオ/メイが刺さる。"],
  ["Control", "Ilios", "環境キル＋ポーク/ダイブ切替", "Wellの環境キル、Ruinsの長射線、Lighthouseの拠点周りの乱戦が特徴。", ["D.Va", "シグマ", "ウィンストン", "ザリア", "ハザード"], ["ルシオ", "トレーサー", "ソジョーン", "アッシュ", "エコー", "ファラ", "メイ", "エムレ"], ["ルシオ", "キリコ", "イラリー", "アナ", "ブリギッテ"], ["ロードホッグ以外の低機動近接固定", "バスティオン", "シンメトラ固定"], "Wellではノックバックと機動力、Ruinsでは長射線、Lighthouseでは近距離戦が強い。サブマップごとの使い分けが重要。"],
  ["Control", "Lijiang Tower", "ラッシュ/ブロウル＋一部環境キル", "Control Centerは狭所、Gardenは橋と環境キル、Night Marketは拠点周りの近距離戦。", ["ラインハルト", "ラマットラ", "ザリア", "D.Va", "ウィンストン"], ["メイ", "リーパー", "シンメトラ", "トレーサー", "ソジョーン", "エムレ", "ジャンクラット"], ["ルシオ", "キリコ", "バティスト", "イラリー", "ブリギッテ"], ["ウィドウメイカー", "ハンゾー", "ファラ単独", "ライフウィーバー"], "狭所と拠点接触が多く、スピードで詰める構成が強い。Gardenだけは落下キルや高台処理の価値が高い。"],
  ["Control", "Nepal", "ブロウル/ラッシュ中心、状況でダイブ", "Sanctumの環境キル、Villageの狭所、Shrineの中距離射線が混在。", ["ラマットラ", "ザリア", "ラインハルト", "D.Va", "ウィンストン"], ["メイ", "リーパー", "トレーサー", "ソジョーン", "エムレ", "シンメトラ", "ジャンクラット"], ["ルシオ", "キリコ", "バティスト", "アナ", "ブリギッテ"], ["ウィドウメイカー", "ファラ単独", "ソンブラ単独行動", "ライフウィーバー"], "拠点周りの取り合いが強く、スピード・範囲火力・生存力が勝敗に直結しやすい。"],
  ["Control", "Oasis", "高機動ダイブ/ミッドレンジポーク", "高台、ジャンプパッド、開けた射線、車線の危険がある。Universityは近距離、City Centerは縦移動が重要。", ["D.Va", "ウィンストン", "シグマ", "ザリア", "ハザード"], ["トレーサー", "ソジョーン", "アッシュ", "エコー", "ファラ", "エムレ", "キャスディ"], ["キリコ", "イラリー", "ルシオ", "アナ", "ジュノ"], ["ラインハルト固定", "ロードホッグ", "バスティオン固定", "メイ固定"], "高台処理と機動力が重要。射線が開く場面も多いため、ソジョーンやアッシュの圧力が出しやすい。"],
  ["Control", "Samoa", "ダイブ寄りブロウル / 高機動構成", "火山/海岸/市街地系のサブマップで、環境キルと中近距離の乱戦が起きやすい。", ["D.Va", "ウィンストン", "ザリア", "ラマットラ", "ハザード"], ["トレーサー", "ソジョーン", "エムレ", "リーパー", "メイ", "エコー", "ファラ"], ["キリコ", "ルシオ", "イラリー", "ブリギッテ", "アナ"], ["ウィドウメイカー固定", "トールビョーン固定", "ライフウィーバー", "低機動ポーク固定"], "拠点周辺で素早く当たり、落下や高台を絡めて人数差を作れるキャラが強い。"],
  ["Escort", "Circuit Royal", "ポーク / スナイパー構成", "長い直線、強い高台、第一・第三の長射線が特徴。ポークとスナイパーが機能しやすい。", ["シグマ", "D.Va", "ドミナ", "ラマットラ", "ザリア"], ["ウィドウメイカー", "アッシュ", "ソジョーン", "エムレ", "キャスディ", "エコー", "シエラ"], ["イラリー", "アナ", "キリコ", "ゼニヤッタ", "バティスト"], ["ラインハルト", "リーパー", "ジャンクラット", "メイ", "ルシオのみでの突撃"], "長射線を制圧できるヒーローの価値が高い。シグマ系の盾・ポークと、ヒットスキャンの圧で相手の進行を止めやすい。"],
  ["Escort", "Dorado", "ダイブ/高台制圧構成", "第一・第二の高台管理が重要。屋根上・橋・曲がり角で射線とダイブが交差する。", ["D.Va", "ウィンストン", "レッキング・ボール", "ハザード", "シグマ"], ["トレーサー", "ソジョーン", "エコー", "ゲンジ", "アッシュ", "エムレ", "ソンブラ"], ["アナ", "キリコ", "ブリギッテ", "イラリー", "ジュノ"], ["ラインハルト固定", "ザリア単独", "バスティオン", "メイ固定"], "高台を取れないと押し引きが苦しくなる。D.Va/Winstonで高台を奪い、Tracer/Echoが後衛に圧をかける形が強い。"],
  ["Escort", "Havana", "ポーク/スナイパー、第二だけブロウル対応", "第一と第三が非常に長射線。第二はやや近距離・曲がり角戦。", ["シグマ", "ドミナ", "D.Va", "ラマットラ", "オリーサ"], ["ウィドウメイカー", "アッシュ", "ソジョーン", "ハンゾー", "エムレ", "キャスディ", "シエラ"], ["イラリー", "アナ", "ゼニヤッタ", "バティスト", "キリコ"], ["ラインハルト", "リーパー", "メイ固定", "ジャンクラット固定"], "長射線を制した側が有利。スナイパーとポーク火力が強いが、第二だけは近距離対応できるピックに切替えると安定する。"],
  ["Escort", "Junkertown", "ポーク/スナイパー＋高台管理", "第一・第三は開けた長射線、第二は屋内・高台・曲がり角が増える。", ["シグマ", "ドミナ", "D.Va", "オリーサ", "ラマットラ"], ["ウィドウメイカー", "アッシュ", "ソジョーン", "エムレ", "ハンゾー", "シエラ", "エコー"], ["イラリー", "アナ", "ゼニヤッタ", "キリコ", "バティスト"], ["ラインハルト", "リーパー", "メイ固定", "シンメトラ固定"], "遮蔽の少ない区間が多く、遠距離火力の差が出やすい。第二では高台に触れるD.Va/Echoの価値が上がる。"],
  ["Escort", "Rialto", "ポーク寄りブロウル / 環境キル対応", "橋、曲がり角、水路、狭い通路が多い。第一は環境キル、第二以降は高台とポークが重要。", ["シグマ", "D.Va", "ラマットラ", "ザリア", "ハザード"], ["アッシュ", "ソジョーン", "エムレ", "メイ", "トレーサー", "エコー", "ハンゾー"], ["キリコ", "イラリー", "アナ", "バティスト", "ルシオ"], ["ロードホッグ以外の鈍足近接固定", "バスティオン固定", "ファラ単独"], "狭い曲がり角を突破するための耐久と、橋や高台を制圧する遠距離圧の両方が必要。"],
  ["Escort", "Route 66", "高台ポーク/ダイブハイブリッド", "第一のガソリンスタンド高台、第二の洞窟、第三の長い射線が特徴。", ["D.Va", "シグマ", "ウィンストン", "ドミナ", "ラマットラ"], ["アッシュ", "ソジョーン", "トレーサー", "エコー", "エムレ", "キャスディ", "ウィドウメイカー"], ["アナ", "キリコ", "イラリー", "ブリギッテ", "ゼニヤッタ"], ["ラインハルト固定", "リーパー固定", "ジャンクラット固定", "ライフウィーバー"], "高台を取れるかで試合が変わる。D.Va/Winstonで高台に触り、Sojourn/Asheが中長距離から圧をかける形が強い。"],
  ["Escort", "Shambali Monastery", "ポーク寄りミッドレンジ / 終盤ブロウル", "坂道、曲がり角、長めの射線、終盤の狭所が混在。ポークとブロウルの切替が必要。", ["シグマ", "ラマットラ", "D.Va", "ドミナ", "ザリア"], ["ソジョーン", "アッシュ", "エムレ", "キャスディ", "メイ", "エコー", "シエラ"], ["イラリー", "アナ", "キリコ", "バティスト", "ゼニヤッタ"], ["ラインハルト初手固定", "リーパー固定", "ソンブラ単独", "ファラ単独"], "長めの射線で削りながら、終盤は角を使った近距離戦に対応できる構成が安定する。"],
  ["Escort", "Watchpoint: Gibraltar", "本格ダイブ / 高台制圧", "全体を通して高台が非常に重要。第一・第二・第三すべてで縦移動が勝敗に直結。", ["ウィンストン", "D.Va", "レッキング・ボール", "ハザード", "ドゥームフィスト"], ["トレーサー", "ソジョーン", "エコー", "ゲンジ", "ソンブラ", "エムレ", "アッシュ"], ["アナ", "ブリギッテ", "キリコ", "ジュノ", "ゼニヤッタ"], ["ラインハルト", "ザリア固定", "バスティオン固定", "メイ固定"], "高台を無視すると押せない・守れない。ダイブタンクと機動DPSで後衛や高台を崩す構成が最も噛み合う。"],
  ["Hybrid", "Blizzard World", "ポーク/ミッドレンジ＋終盤ブロウル", "第一は高台と広場、第二は曲がり角、第三は狭い終点。ポークからブロウルへ移行しやすい。", ["シグマ", "D.Va", "ラマットラ", "ザリア", "ドミナ"], ["ソジョーン", "アッシュ", "エムレ", "キャスディ", "メイ", "トレーサー", "エコー"], ["イラリー", "アナ", "キリコ", "バティスト", "ルシオ"], ["ロードホッグ", "ウィドウ固定", "ファラ単独", "ライフウィーバー"], "第一は射線管理、第二以降は曲がり角の突破力が重要。マップ進行に合わせて構成を寄せると強い。"],
  ["Hybrid", "Eichenwalde", "ラッシュ/ブロウル", "第一は門前の突破、城内は狭所、終盤は高低差と角。ブロウルが強い代表マップ。", ["ラインハルト", "ラマットラ", "ザリア", "D.Va", "ハザード"], ["メイ", "リーパー", "ソジョーン", "エムレ", "キャスディ", "ジャンクラット", "トレーサー"], ["ルシオ", "キリコ", "バティスト", "アナ", "ブリギッテ"], ["ウィドウメイカー", "ファラ単独", "シンメトラ固定攻め", "ゼニヤッタ単独"], "門や城内の狭所をスピードで押し切る力が強い。メイ壁・ルシオ加速・近距離火力が噛み合う。"],
  ["Hybrid", "Hollywood", "ミッドレンジ/ダイブ＋終盤ブロウル", "第一は高台と建物、第二は長めの通り、第三は屋内狭所。対応幅が必要。", ["D.Va", "シグマ", "ウィンストン", "ラマットラ", "ザリア"], ["ソジョーン", "アッシュ", "トレーサー", "エコー", "エムレ", "キャスディ", "メイ"], ["アナ", "キリコ", "イラリー", "バティスト", "ブリギッテ"], ["ラインハルト初手固定", "ロードホッグ", "ジャンクラット固定", "ライフウィーバー"], "第一の高台処理と、第三の狭所戦の両対応が必要。D.VaやSojournのような万能寄りピックが安定しやすい。"],
  ["Hybrid", "King's Row", "ラッシュ/ブロウル", "狭いチョーク、曲がり角、屋内終点。ラッシュ/ブロウルの代表マップ。", ["ラインハルト", "ラマットラ", "ザリア", "ジャンカー・クイーン", "D.Va"], ["メイ", "リーパー", "キャスディ", "ソジョーン", "エムレ", "ジャンクラット", "トレーサー"], ["ルシオ", "バティスト", "キリコ", "アナ", "ブリギッテ"], ["ウィドウメイカー", "ファラ単独", "エコー単独", "ゼニヤッタ単独"], "角を使った集団戦が多く、スピードで詰める・壁で分断する・範囲回復で耐える動きが強い。"],
  ["Hybrid", "Midtown", "ミッドレンジポーク＋終盤ブロウル", "第一は駅周辺の高台、第二は長い通り、第三は屋内終点。ポークとブロウルの両方が必要。", ["シグマ", "D.Va", "ラマットラ", "ザリア", "ウィンストン"], ["ソジョーン", "アッシュ", "エムレ", "キャスディ", "トレーサー", "メイ", "エコー"], ["イラリー", "アナ", "キリコ", "バティスト", "ルシオ"], ["ロードホッグ", "ラインハルト初手固定", "ジャンクラット固定", "マーシー単独"], "駅周辺の高台と長めの射線を取れるヒーローが強く、終盤は狭所での耐久と突破力も求められる。"],
  ["Hybrid", "Numbani", "ダイブ/高台制圧", "第一の高台防衛が強く、第二以降も縦移動と射線管理が重要。", ["ウィンストン", "D.Va", "レッキング・ボール", "シグマ", "ハザード"], ["トレーサー", "ソジョーン", "エコー", "ゲンジ", "アッシュ", "エムレ", "ソンブラ"], ["アナ", "キリコ", "ブリギッテ", "イラリー", "ジュノ"], ["ラインハルト", "ザリア固定", "リーパー固定", "バスティオン固定"], "第一を正面から歩くだけでは苦しい。高台へ直接圧をかけられるタンクとDPSが強い。"],
  ["Hybrid", "Paraiso", "ダイブ/ミッドレンジ", "広く複雑で、第一は高台・建物、第二以降は曲がり角と長い移動が多い。", ["D.Va", "ウィンストン", "シグマ", "ハザード", "ラマットラ"], ["トレーサー", "ソジョーン", "エコー", "アッシュ", "エムレ", "キャスディ", "ゲンジ"], ["キリコ", "アナ", "イラリー", "ブリギッテ", "ジュノ"], ["ラインハルト固定", "ロードホッグ", "メイ固定", "低機動サポート単独"], "広く分断されやすいため、機動力と自衛力が重要。サポートの射線が切れやすいので、孤立しにくい構成が安定する。"],
  ["Push", "Colosseo", "ミッドレンジポーク/ブロウル", "中央から長い直線と狭い通路があり、リグループと高台管理が重要。", ["シグマ", "ラマットラ", "D.Va", "ザリア", "ドミナ"], ["ソジョーン", "アッシュ", "エムレ", "キャスディ", "トレーサー", "メイ", "シエラ"], ["イラリー", "キリコ", "アナ", "ルシオ", "バティスト"], ["ロードホッグ", "ファラ単独", "ジャンクラット固定", "ライフウィーバー"], "長い中央射線と曲がり角の戦闘が多い。ポークで削ってから、角で一気に当たれる構成が強い。"],
  ["Push", "Esperanca", "ポーク/フランカー混合", "長い通り、スナイパー射線、屋内フランクルートが多い。", ["シグマ", "D.Va", "ウィンストン", "ドミナ", "ラマットラ"], ["ウィドウメイカー", "アッシュ", "ソジョーン", "トレーサー", "エムレ", "エコー", "キャスディ"], ["イラリー", "アナ", "キリコ", "ゼニヤッタ", "ブリギッテ"], ["ラインハルト固定", "リーパー固定", "メイ固定", "モイラ単独"], "長射線を活かすヒットスキャンと、裏取りルートを使うフランカーが強い。視界を取られ続けるとロボット管理が苦しくなる。"],
  ["Push", "New Queen Street", "高機動ミッドレンジ/ブロウル", "市街地の曲がり角、室内ルート、長い復帰距離が特徴。乱戦とピック判断が重要。", ["D.Va", "ザリア", "ラマットラ", "ウィンストン", "ハザード"], ["トレーサー", "ソジョーン", "エムレ", "リーパー", "メイ", "キャスディ", "エコー"], ["キリコ", "ルシオ", "アナ", "イラリー", "ブリギッテ"], ["ウィドウメイカー固定", "ロードホッグ", "バスティオン固定", "ライフウィーバー"], "押し引きのテンポが速く、倒された時の損失が大きい。機動力・自衛・再集合のしやすさが重要。"],
  ["Push", "Runasapi", "ポーク/高機動ハイブリッド", "高低差と開けた通路、曲がり角が混ざるPushマップ。長射線と移動力の両方が必要。", ["D.Va", "シグマ", "ウィンストン", "ラマットラ", "ドミナ"], ["ソジョーン", "アッシュ", "トレーサー", "エコー", "エムレ", "キャスディ", "シエラ"], ["イラリー", "アナ", "キリコ", "ジュノ", "ブリギッテ"], ["ラインハルト固定", "リーパー固定", "ジャンクラット固定", "マーシー単独"], "開けた射線で削りながら、ルート切替で相手の裏や高台に触れる構成が強い。"],
  ["Flashpoint", "Aatlis", "高機動ダイブ/ラッシュ", "広いFlashpointマップ。移動距離が長く、次拠点への先入り・機動力・自己完結力が重要。", ["D.Va", "ウィンストン", "ハザード", "レッキング・ボール", "ザリア"], ["トレーサー", "ソジョーン", "エムレ", "エコー", "ゲンジ", "ファラ", "リーパー"], ["キリコ", "ルシオ", "ジュノ", "ブリギッテ", "イラリー"], ["シグマ固定", "ラインハルト鈍足運用", "ウィドウメイカー固定", "ゼニヤッタ単独"], "広いマップでは遅い構成だと先入りで負けやすい。移動速度と自衛力があるヒーローを優先したい。"],
  ["Flashpoint", "New Junk City", "高機動ダイブ/乱戦構成", "広大で遮蔽・高低差・裏取りが多い。乱戦、孤立狩り、先入りが強い。", ["D.Va", "ウィンストン", "レッキング・ボール", "ハザード", "ジャンカー・クイーン"], ["トレーサー", "ソジョーン", "エムレ", "ゲンジ", "エコー", "リーパー", "ソンブラ"], ["キリコ", "ルシオ", "ブリギッテ", "ジュノ", "モイラ"], ["シグマ固定", "ウィドウメイカー固定", "バスティオン", "ライフウィーバー"], "拠点間移動が長く、孤立が起きやすい。機動力と近距離の決定力で素早く人数差を作る構成が向いている。"],
  ["Flashpoint", "Suravasa", "高機動ミッドレンジ/ブロウル", "広い通路と建物内の拠点が混在。拠点ごとに射線・狭所・高台の比重が変わる。", ["D.Va", "ウィンストン", "ザリア", "ラマットラ", "ハザード"], ["トレーサー", "ソジョーン", "エムレ", "エコー", "メイ", "リーパー", "アッシュ"], ["キリコ", "ルシオ", "イラリー", "アナ", "ブリギッテ"], ["ウィドウメイカー固定", "シグマ固定", "トールビョーン固定", "ゼニヤッタ単独"], "拠点ごとの変化が大きく、移動が遅い構成は不利。先入りして拠点周辺を固められるヒーローが強い。"],
  ["Clash", "Hanaoka", "ラッシュ/高機動ブロウル", "左右対称で、連続するポイントを素早く取り合う。短い集団戦と再当たりの速さが重要。", ["D.Va", "ザリア", "ラマットラ", "ウィンストン", "ハザード"], ["トレーサー", "ソジョーン", "エムレ", "リーパー", "メイ", "ゲンジ", "シンメトラ"], ["ルシオ", "キリコ", "イラリー", "ブリギッテ", "モイラ"], ["ウィドウメイカー", "シグマ固定", "アナ単独後衛", "ライフウィーバー"], "Clashはポイント移動が速く、集団でテンポよく当たる力が重要。スピードと近距離制圧力が高い構成が合う。"],
  ["Clash", "Throne of Anubis", "ラッシュ/ダイブハイブリッド", "連続ポイントを取り合うClash系。中近距離の当たり合いとリグループ速度が重要。", ["D.Va", "ラマットラ", "ザリア", "ウィンストン", "ドミナ"], ["トレーサー", "ソジョーン", "エムレ", "メイ", "リーパー", "エコー", "キャスディ"], ["ルシオ", "キリコ", "イラリー", "ブリギッテ", "アナ"], ["ウィドウメイカー固定", "ロードホッグ", "バスティオン固定", "ゼニヤッタ単独"], "短いサイクルでポイントが移るため、遅いポーク固定よりも、前線を動かしながら当たれる構成が扱いやすい。"]
].map(([mode, name, comp, tendency, tanks, damage, supports, avoid, reason], index) => ({
  id: `${mode}-${name}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
  mode,
  name,
  comp,
  tendency,
  tanks,
  damage,
  supports,
  avoid,
  reason,
  image: MAP_IMAGES[name] || ""
}));

const MODE_ORDER = ["Control", "Escort", "Hybrid", "Push", "Flashpoint", "Clash"];
const MODE_LABELS = {
  Control: "Control",
  Escort: "Escort",
  Hybrid: "Hybrid",
  Push: "Push",
  Flashpoint: "Flashpoint",
  Clash: "Clash"
};

const mapGroups = document.getElementById("mapGroups");
const mapModal = document.getElementById("mapModal");
const mapModalContent = document.getElementById("mapModalContent");
const mapModalWindow = mapModal.querySelector(".map-modal-window");
const closeModalControls = mapModal.querySelectorAll("[data-close-map-modal]");
let heroLookup = new Map();
let lastFocusedElement = null;

const HERO_NAMES = {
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
  genji: "ゲンジ",
  hanzo: "ハンゾー",
  hazard: "ハザード",
  illari: "イラリー",
  "junker-queen": "ジャンカー・クイーン",
  junkrat: "ジャンクラット",
  juno: "ジュノ",
  kiriko: "キリコ",
  lifeweaver: "ライフウィーバー",
  lucio: "ルシオ",
  mauga: "マウガ",
  mei: "メイ",
  mercy: "マーシー",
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
  sombra: "ソンブラ",
  symmetra: "シンメトラ",
  torbjorn: "トールビョーン",
  tracer: "トレーサー",
  venture: "ベンチャー",
  widowmaker: "ウィドウメイカー",
  winston: "ウィンストン",
  "wrecking-ball": "レッキング・ボール",
  zarya: "ザリア",
  zenyatta: "ゼニヤッタ"
};

const HERO_NAME_TO_KEY = Object.entries(HERO_NAMES).reduce((acc, [key, name]) => {
  acc[normalizeHeroName(name)] = key;
  acc[normalizeHeroName(key)] = key;
  return acc;
}, {
  [normalizeHeroName("D.Va")]: "dva",
  [normalizeHeroName("Junker Queen")]: "junker-queen",
  [normalizeHeroName("Roadhog")]: "roadhog",
  [normalizeHeroName("Sojourn")]: "sojourn",
  [normalizeHeroName("Tracer")]: "tracer",
  [normalizeHeroName("Echo")]: "echo",
  [normalizeHeroName("Winston")]: "winston",
  [normalizeHeroName("Soldier: 76")]: "soldier-76",
  [normalizeHeroName("ソルジャー76")]: "soldier-76"
});

const HERO_MATCHERS = Object.entries(HERO_NAME_TO_KEY)
  .filter(([name]) => name.length > 1)
  .sort((a, b) => b[0].length - a[0].length);

function roleBlock(title, items) {
  return `
    <section class="map-role-card">
      <h4>${title}</h4>
      <div class="map-hero-list">
        ${items.map((item) => heroToken(item)).join("")}
      </div>
    </section>
  `;
}

function imageMarkup(map) {
  if (map.image) {
    return `<img src="${map.image}" alt="${map.name}のマップ画像" loading="lazy">`;
  }

  return `<div class="map-image-fallback" aria-hidden="true">${map.name}</div>`;
}

function heroToken(label) {
  const key = findHeroKey(label);
  if (!key) {
    return `<span class="map-hero-token unavailable"><span class="map-hero-initial">${escapeHtml(label.slice(0, 1))}</span><strong>${escapeHtml(label)}</strong></span>`;
  }

  const hero = heroLookup.get(key) || {};
  const displayName = escapeHtml(label);
  const icon = hero.portrait || hero.icon || "";
  const iconMarkup = icon
    ? `<img src="${icon}" alt="" loading="lazy">`
    : `<span class="map-hero-initial">${escapeHtml((HERO_NAMES[key] || label).slice(0, 1))}</span>`;

  return `
    <a class="map-hero-token" href="index.html?hero=${encodeURIComponent(key)}" aria-label="${displayName}の詳細を見る">
      ${iconMarkup}
      <strong>${displayName}</strong>
    </a>
  `;
}

function normalizeHeroName(value) {
  return String(value)
    .toLowerCase()
    .replace(/[.\s:・ー－'’]/g, "")
    .replace(/固定|単独運用|単独|初手|鈍足運用|のみでの突撃/g, "")
    .trim();
}

function findHeroKey(label) {
  if (label.includes("以外")) return "";
  const normalized = normalizeHeroName(label);
  if (HERO_NAME_TO_KEY[normalized]) return HERO_NAME_TO_KEY[normalized];
  const match = HERO_MATCHERS.find(([name]) => normalized.includes(name));
  return match ? match[1] : "";
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[char]);
}

function renderGroups() {
  mapGroups.innerHTML = MODE_ORDER.map((mode) => {
    const maps = MAP_DATA.filter((map) => map.mode === mode);
    if (!maps.length) return "";

    return `
      <section class="map-mode-section">
        <div class="map-mode-heading">
          <p class="eyebrow">${MODE_LABELS[mode]}</p>
          <h3>${MODE_LABELS[mode]} マップ</h3>
        </div>
        <div class="map-card-grid">
          ${maps.map((map) => `
            <button class="map-card" type="button" data-map-id="${map.id}">
              <span class="map-card-image">${imageMarkup(map)}</span>
              <span class="map-card-body">
                <strong>${map.name}</strong>
              </span>
            </button>
          `).join("")}
        </div>
      </section>
    `;
  }).join("");

  mapGroups.querySelectorAll(".map-card").forEach((button) => {
    button.addEventListener("click", () => openMapModal(button.dataset.mapId, button));
  });
}

function openMapModal(id, trigger = null) {
  const map = MAP_DATA.find((item) => item.id === id);
  if (!map) return;

  lastFocusedElement = trigger || document.activeElement;
  mapGroups.querySelectorAll(".map-card").forEach((button) => {
    button.classList.toggle("active", button.dataset.mapId === id);
  });

  mapModalContent.innerHTML = `
    <div class="map-detail-hero">
      <div class="map-detail-image">${imageMarkup(map)}</div>
      <div>
        <p class="eyebrow">${MODE_LABELS[map.mode]}</p>
        <h2 id="mapModalTitle">${map.name}</h2>
        <p class="map-comp">${map.comp}</p>
      </div>
    </div>

    <div class="map-summary-grid">
      <section>
        <h3>マップ傾向</h3>
        <p>${map.tendency}</p>
      </section>
      <section>
        <h3>理由</h3>
        <p>${map.reason}</p>
      </section>
    </div>

    <div class="map-role-grid">
      ${roleBlock("タンクおすすめ", map.tanks)}
      ${roleBlock("ダメージおすすめ", map.damage)}
      ${roleBlock("サポートおすすめ", map.supports)}
      ${roleBlock("避けたい/難しいヒーロー", map.avoid)}
    </div>
  `;

  mapModal.classList.add("open");
  mapModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  mapModalWindow.focus();
}

function closeMapModal() {
  mapModal.classList.remove("open");
  mapModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

async function loadHeroes() {
  try {
    const response = await fetch(`${API_BASE}/heroes`);
    if (!response.ok) throw new Error("API failed");
    const heroes = await response.json();
    return new Map(heroes.map((hero) => [hero.key, hero]));
  } catch (error) {
    for (const url of FALLBACK_URLS) {
      try {
        const response = await fetch(url);
        if (!response.ok) continue;
        const data = await response.json();
        return new Map((data.heroes || []).map((hero) => [hero.key, hero]));
      } catch (_) {
        continue;
      }
    }
  }

  return new Map();
}

closeModalControls.forEach((control) => {
  control.addEventListener("click", closeMapModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mapModal.classList.contains("open")) {
    closeMapModal();
  }
});

loadHeroes().then((heroes) => {
  heroLookup = heroes;
  renderGroups();
});

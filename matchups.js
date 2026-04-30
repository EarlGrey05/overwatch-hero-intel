const API_BASE = "https://overfast-api.tekrop.fr";
const FALLBACK_URLS = ["data/fallback-heroes.json", "fallback-heroes.json"];

const roleLabels = { tank: "タンク", damage: "ダメージ", support: "サポート", hero: "ヒーロー" };
const roleOrder = { tank: 0, damage: 1, support: 2 };

const heroNameJa = {
  ana: "アナ", anran: "アンラン", ashe: "アッシュ", baptiste: "バティスト", bastion: "バスティオン",
  brigitte: "ブリギッテ", cassidy: "キャスディ", domina: "ドミナ", doomfist: "ドゥームフィスト",
  dva: "D.Va", echo: "エコー", emre: "エムレ", freja: "フレイヤ", genji: "ゲンジ", hanzo: "ハンゾー",
  hazard: "ハザード", illari: "イラリー", "jetpack-cat": "ジェットパック・キャット",
  "junker-queen": "ジャンカー・クイーン", junkrat: "ジャンクラット", juno: "ジュノ", kiriko: "キリコ",
  lifeweaver: "ライフウィーバー", lucio: "ルシオ", mauga: "マウガ", mei: "メイ", mercy: "マーシー",
  mizuki: "ミズキ", moira: "モイラ", orisa: "オリーサ", pharah: "ファラ", ramattra: "ラマットラ",
  reaper: "リーパー", reinhardt: "ラインハルト", roadhog: "ロードホッグ", sigma: "シグマ", sierra: "シエラ",
  sojourn: "ソジョーン", "soldier-76": "ソルジャー76", sombra: "ソンブラ", symmetra: "シンメトラ",
  torbjorn: "トールビョーン", tracer: "トレーサー", vendetta: "ヴェンデッタ", venture: "ベンチャー",
  widowmaker: "ウィドウメイカー", winston: "ウィンストン", "wrecking-ball": "レッキング・ボール",
  wuyang: "ウーヤン", zarya: "ザリア", zenyatta: "ゼニヤッタ"
};

const heroAliases = {
  dva: ["ディーバ", "でぃーば"],
  genji: ["げんじ"],
  pharah: ["ふぁら"],
  reinhardt: ["ライン", "らいん"],
  "soldier-76": ["ソルジャー", "そるじゃー"],
  torbjorn: ["トールビョーン", "とーるびょーん"],
  widowmaker: ["ウィドウ", "うぃどう"],
  "junker-queen": ["ジャンカークイーン"],
  "wrecking-ball": ["レッキングボール"],
  zenyatta: ["ゼニ"]
};

const rolePools = {
  tank: ["dva", "doomfist", "hazard", "junker-queen", "mauga", "orisa", "ramattra", "reinhardt", "roadhog", "sigma", "winston", "wrecking-ball", "zarya", "domina"],
  damage: ["anran", "ashe", "bastion", "cassidy", "echo", "emre", "freja", "genji", "hanzo", "junkrat", "mei", "pharah", "reaper", "sierra", "sojourn", "soldier-76", "sombra", "symmetra", "torbjorn", "tracer", "vendetta", "venture", "widowmaker"],
  support: ["ana", "baptiste", "brigitte", "illari", "jetpack-cat", "juno", "kiriko", "lifeweaver", "lucio", "mercy", "mizuki", "moira", "wuyang", "zenyatta"]
};

const matchupData = {
  ana: { allies: ["wrecking-ball", "soldier-76", "doomfist", "sojourn", "winston", "genji"], counters: ["ramattra", "winston", "kiriko", "pharah", "tracer", "echo"], allyNote: "ダイブタンク（Winston / Doomfist / Wrecking Ball）、Genji / Soldier:76 / Sojourn", threatNote: "機動力の高いフランカー・空中ヒーローに詰められると弱い" },
  anran: { allies: ["ramattra", "kiriko", "reaper", "zarya", "mei"], counters: ["jetpack-cat", "kiriko", "pharah", "reaper", "zarya", "mei"], allyNote: "Zarya / Ramattra、Mei / Reaper、Kiriko", threatNote: "近距離で押し込まれる、または耐久・クレンズで受けられる展開" },
  ashe: { allies: ["baptiste", "mercy", "orisa", "sigma", "juno"], counters: ["widowmaker", "reinhardt", "kiriko", "tracer", "genji", "zarya", "ana"], allyNote: "Mercy / Juno / Baptiste、Sigma / Orisa、Dynamiteに合わせる味方", threatNote: "ダイブ・フランカー・スナイパー同士の射線勝負" },
  baptiste: { allies: ["soldier-76", "bastion", "cassidy", "orisa", "sigma"], counters: ["cassidy", "winston", "lucio", "ashe", "dva", "mei"], allyNote: "Sigma / Orisa / Bastion、Cassidy / Soldier:76、固まって戦う構成", threatNote: "高台に飛び込まれる、または不死フィールドを崩される展開" },
  bastion: { allies: ["reinhardt", "baptiste", "mercy", "orisa", "sigma"], counters: ["junkrat", "pharah", "tracer", "genji", "orisa", "zarya", "ana"], allyNote: "Sigma / Reinhardt / Orisa、Baptiste / Mercy、盾割り構成", threatNote: "機動力のある敵、射線を切られるマップ、被フォーカス" },
  brigitte: { allies: ["reinhardt", "zenyatta", "juno", "ana"], counters: ["reinhardt", "junkrat", "roadhog", "pharah", "echo"], allyNote: "Ana / Juno / Zenyatta、対ダイブ構成、Reinhardt系ラッシュ", threatNote: "遠距離・空中・爆風で削られる展開" },
  cassidy: { allies: ["baptiste", "kiriko", "mercy", "sigma"], counters: ["reinhardt", "winston", "genji", "ana"], allyNote: "Mercy / Baptiste / Kiriko、対フランカー構成、Sigma", threatNote: "射程外から撃たれる、盾で射線を切られる、ダイブされる" },
  dva: { allies: ["winston", "tracer", "genji", "lucio", "juno"], counters: ["symmetra", "bastion", "sojourn", "winston", "moira", "zarya"], allyNote: "Winston / Genji / Tracer、Juno / Lucio、ダイブ構成", threatNote: "ビーム系・高火力バースト・メックを溶かす構成" },
  domina: { allies: ["bastion", "sojourn", "lucio", "moira"], counters: ["ramattra", "bastion", "sojourn", "winston", "reaper", "lucio", "mauga", "moira"], allyNote: "Bastion / Sojourn、Lucio / Moira、バリアで前線を作る構成", threatNote: "機動力でバリアを無視される、正面火力で壊される" },
  doomfist: { allies: ["kiriko", "sombra", "tracer", "genji", "juno", "ana"], counters: ["brigitte", "bastion", "sombra", "tracer", "genji", "orisa", "ana"], allyNote: "Tracer / Genji / Sombra、Ana / Kiriko / Juno、ダイブ構成", threatNote: "CC・ハック・スリープ・対ダイブサポートに止められる" },
  echo: { allies: ["winston", "pharah", "mercy", "dva", "juno"], counters: ["soldier-76", "widowmaker", "cassidy", "winston", "zarya", "ashe"], allyNote: "Mercy / Juno、Winston / D.Va、Pharah系空中圧力", threatNote: "ヒットスキャン、D.Va/Winstonの空中圧力、バブルで火力を吸われる" },
  emre: { allies: ["baptiste", "mercy", "orisa", "sigma", "juno"], counters: ["vendetta", "venture", "winston", "sombra", "genji", "dva"], allyNote: "Baptiste / Mercy / Juno、Sigma / Orisa、ミッドレンジ構成", threatNote: "近距離に詰めるダイブ・フランカー、Defense Matrix" },
  freja: { allies: ["kiriko", "mercy", "dva", "juno"], counters: ["soldier-76", "widowmaker", "reaper", "tracer", "genji", "dva", "ana"], allyNote: "Mercy / Juno / Kiriko、D.Vaで圧を作る構成", threatNote: "高機動ヒーローとヒットスキャン勝負、D.Vaの吸収" },
  genji: { allies: ["doomfist", "winston", "kiriko", "zarya", "ana"], counters: ["symmetra", "winston", "moira", "zarya", "ana", "mei"], allyNote: "Ana（ナノブレード）/ Kiriko / Zarya、Winston / Doomfist", threatNote: "ビーム・範囲攻撃・CC・自動追尾気味の攻撃" },
  hanzo: { allies: ["kiriko", "mercy", "sigma", "zarya"], counters: ["wrecking-ball", "widowmaker", "genji", "lucio", "dva"], allyNote: "Zarya（グラビトン）/ Sigma、Mercy / Kiriko、ポーク構成", threatNote: "ダイブ、Defense Matrix、機動力の高い敵" },
  hazard: { allies: ["kiriko", "reaper", "lucio", "mei"], counters: ["soldier-76", "widowmaker", "reinhardt", "zenyatta", "sombra", "hanzo", "zarya", "ana"], allyNote: "Mei / Reaper / Lucio、Kiriko、近距離ラッシュ", threatNote: "遠距離から削られる、ハックや阻害で止められる" },
  illari: { allies: ["cassidy", "sojourn", "orisa", "sigma", "ashe"], counters: ["lifeweaver", "widowmaker", "baptiste", "cassidy", "lucio", "orisa", "zarya", "ashe", "dva"], allyNote: "Sigma / Orisa、Ashe / Cassidy / Sojourn、ポーク構成", threatNote: "パイロン破壊、ダイブ、長射程ヒットスキャン" },
  "jetpack-cat": { allies: ["pharah", "mercy", "dva", "echo"], counters: ["soldier-76", "baptiste", "cassidy", "domina", "mauga", "ashe", "emre", "juno"], allyNote: "Pharah / Echo / Mercy、空中圧力構成、D.Va", threatNote: "ヒットスキャン、継続射撃、空中で撃ち落とされる展開" },
  "junker-queen": { allies: ["kiriko", "reaper", "lucio"], counters: ["wrecking-ball", "soldier-76", "widowmaker", "kiriko", "hanzo", "lucio", "ana"], allyNote: "Lucio / Kiriko / Reaper、乱戦・ラッシュ構成", threatNote: "遠距離ポーク、阻害・クレンズ、機動力で距離を取られる" },
  junkrat: { allies: ["orisa", "zarya", "mei"], counters: ["wrecking-ball", "lifeweaver", "soldier-76", "brigitte", "cassidy", "lucio", "zarya"], allyNote: "Zarya / Orisa、Mei、狭所で戦う構成", threatNote: "空中ヒーロー、長射程ヒットスキャン、高機動" },
  juno: { allies: ["winston", "tracer", "genji", "dva"], counters: ["soldier-76", "widowmaker", "reinhardt", "winston", "sombra", "lucio", "dva", "ana"], allyNote: "Winston / D.Va、Tracer / Genji、機動力重視構成", threatNote: "ハック、ダイブ、長射程からの射線管理" },
  kiriko: { allies: ["junker-queen", "ramattra", "tracer", "genji", "ana"], counters: ["roadhog", "winston", "sombra", "tracer", "genji", "mei"], allyNote: "Ana / Junker Queen / Ramattra、Genji / Tracer、状態異常対策", threatNote: "高機動フランカー、引っかけ・スタン、テレポート先を潰される展開" },
  lifeweaver: { allies: ["reinhardt", "mauga", "orisa"], counters: ["soldier-76", "roadhog", "sombra", "lucio", "dva"], allyNote: "Mauga / Orisa / Reinhardt、ポジション救出が活きる構成", threatNote: "ダイブ、ハック、花びらやグリップ後の追撃" },
  lucio: { allies: ["junker-queen", "reinhardt", "ramattra"], counters: ["soldier-76", "symmetra", "cassidy", "roadhog", "winston", "moira", "mei"], allyNote: "Reinhardt / Ramattra / Junker Queen、ラッシュ構成", threatNote: "ビーム・CC・引っかけ、機動力を追える相手" },
  mauga: { allies: ["baptiste", "bastion", "kiriko", "reaper", "lucio"], counters: ["wrecking-ball", "widowmaker", "doomfist", "zenyatta", "kiriko", "reaper", "sombra"], allyNote: "Baptiste / Kiriko / Lucio、Bastion / Reaper、正面火力構成", threatNote: "機動力で回避される、ハック・不和・クレンズで崩される" },
  mei: { allies: ["reinhardt", "ramattra", "lucio"], counters: ["kiriko", "pharah", "sombra", "dva", "echo"], allyNote: "Reinhardt / Ramattra、Lucio、分断ラッシュ構成", threatNote: "空中ヒーロー、ハック、クレンズ、機動力で壁を越えられる" },
  mercy: { allies: ["sojourn", "pharah", "ashe", "echo"], counters: ["widowmaker", "cassidy", "roadhog", "winston", "tracer", "genji", "echo"], allyNote: "Ashe / Sojourn / Pharah / Echo、ポーク・空中構成", threatNote: "ヒットスキャン、ダイブ、フランカーに狙われる展開" },
  mizuki: { allies: ["junker-queen", "ramattra"], counters: ["jetpack-cat", "pharah", "echo", "juno"], allyNote: "ラッシュ・継続戦闘構成、Junker Queen / Ramattra、機動力のある味方", threatNote: "空中ヒーロー、射程外からの攻撃、機動力で外される展開" },
  moira: { allies: ["reinhardt", "ramattra", "winston"], counters: ["widowmaker", "junkrat", "roadhog", "pharah", "zarya", "ashe", "echo", "ana", "mei"], allyNote: "Reinhardt / Ramattra / Winston、ラッシュ・ダイブ補助", threatNote: "長射程、阻害、バーストで先に落とされる展開" },
  orisa: { allies: ["baptiste", "torbjorn", "bastion"], counters: ["moira", "zarya", "dva", "echo", "mei"], allyNote: "Bastion / Torbjörn / Baptiste、正面維持構成", threatNote: "ビーム、機動力、低機動を突かれる展開" },
  pharah: { allies: ["jetpack-cat", "mercy", "echo"], counters: ["soldier-76", "widowmaker", "baptiste", "cassidy", "roadhog", "mauga", "ashe", "dva"], allyNote: "Mercy / Jetpack Cat / Echo、空中ポーク構成", threatNote: "ヒットスキャン、D.Vaの接近、Baptisteの射撃" },
  ramattra: { allies: ["kiriko", "reaper", "lucio", "mei"], counters: ["cassidy", "roadhog", "kiriko", "pharah", "reaper", "tracer", "genji"], allyNote: "Lucio / Kiriko、Mei / Reaper、ラッシュ構成", threatNote: "タンクバスター、機動力で背後を取る敵、クレンズ" },
  reaper: { allies: ["ramattra", "kiriko", "lucio"], counters: ["widowmaker", "junkrat", "pharah", "zarya", "echo", "ana"], allyNote: "Lucio / Kiriko / Ramattra、近距離ラッシュ・対タンク構成", threatNote: "空中・長射程・阻害・距離管理" },
  reinhardt: { allies: ["cassidy", "lucio", "mei"], counters: ["zenyatta", "cassidy", "junkrat", "pharah", "sombra", "mei"], allyNote: "Lucio / Mei / Cassidy、ラッシュ構成", threatNote: "ハック、空中・爆風、盾を無視される/割られる展開" },
  roadhog: { allies: ["kiriko", "ana", "mei"], counters: ["wrecking-ball", "junkrat", "reaper", "echo", "ana"], allyNote: "Kiriko / Ana / Mei、ピック構成", threatNote: "阻害、遠距離火力、機動力で引き撃ちされる展開" },
  sierra: { allies: ["baptiste", "mercy", "juno"], counters: ["soldier-76", "cassidy", "hazard", "kiriko", "moira", "sigma", "zarya", "ashe", "dva", "ana"], allyNote: "Juno / Mercy / Baptiste、ミッドレンジ構成", threatNote: "トラッキングショットを無効化・吸収される、同射程ヒットスキャン" },
  sigma: { allies: ["baptiste", "illari", "hanzo", "ashe"], counters: ["ramattra", "roadhog", "sombra", "tracer", "genji", "lucio"], allyNote: "Baptiste / Illari / Ashe / Hanzo、ポーク構成", threatNote: "近距離ラッシュ、ハック、バリアを無視する機動力" },
  sojourn: { allies: ["baptiste", "mercy", "sigma"], counters: ["winston", "tracer", "genji", "lucio", "mauga"], allyNote: "Mercy / Baptiste / Sigma、ポーク・ミッドレンジ構成", threatNote: "ダイブ、機動力で弾を避ける敵、近距離拘束" },
  "soldier-76": { allies: ["baptiste", "mercy", "juno"], counters: ["cassidy", "junkrat", "roadhog", "genji", "lucio", "ashe", "ana"], allyNote: "Mercy / Baptiste / Juno、安定火力構成", threatNote: "長射程スナイパー、ダイブ、Deflect、フック" },
  sombra: { allies: ["doomfist", "winston", "tracer"], counters: ["widowmaker", "junkrat", "kiriko", "pharah", "hanzo", "ana", "mei"], allyNote: "Winston / Doomfist / Tracer、ダイブ構成", threatNote: "索敵・範囲ダメージ・クレンズ・高い自衛力" },
  symmetra: { allies: ["reinhardt", "ramattra"], counters: ["junkrat", "winston", "pharah", "mauga", "echo"], allyNote: "Reinhardt / Ramattra、近距離ラッシュ、テレポート奇襲", threatNote: "空中・爆風・射程外、Winston/Maugaの圧" },
  torbjorn: { allies: ["brigitte", "illari", "orisa"], counters: ["junkrat", "ashe", "dva"], allyNote: "Brigitte / Illari / Orisa、対フランカー守り構成", threatNote: "タレット破壊、長射程、D.Vaの機動力" },
  tracer: { allies: ["winston", "sombra", "dva"], counters: ["brigitte", "symmetra", "winston", "mauga", "moira", "mei"], allyNote: "Winston / D.Va / Sombra、ダイブ構成", threatNote: "タレット、ビーム、範囲攻撃、対フランカーサポート" },
  vendetta: { allies: ["junker-queen", "ramattra", "kiriko", "lucio"], counters: ["jetpack-cat", "cassidy", "mizuki", "pharah", "orisa", "ana"], allyNote: "Lucio / Kiriko、Ramattra / Junker Queen、接近戦構成", threatNote: "接近を止められる、空中から撃たれる、CC" },
  venture: { allies: ["doomfist", "ramattra", "lucio"], counters: ["soldier-76", "reinhardt", "pharah", "sigma", "zarya", "dva", "ana", "mei"], allyNote: "Doomfist / Ramattra / Lucio、近距離乱戦構成", threatNote: "射程外、空中、ハック、分かりやすい突入の迎撃" },
  widowmaker: { allies: ["mercy", "orisa", "sigma"], counters: ["zenyatta", "winston", "sombra", "tracer", "genji", "dva"], allyNote: "Mercy / Sigma / Orisa、ポーク構成", threatNote: "ダイブ・フランカー・同キャラ対決・機動力" },
  winston: { allies: ["sombra", "tracer", "genji", "juno", "ana"], counters: ["brigitte", "bastion", "junkrat", "pharah", "zarya", "ana"], allyNote: "Tracer / Genji / Sombra、Ana / Juno、ダイブ構成", threatNote: "タンクバスター、範囲火力、阻害・対ダイブサポート" },
  "wrecking-ball": { allies: ["zenyatta", "sombra", "tracer", "genji"], counters: ["brigitte", "doomfist", "roadhog", "sombra", "ana", "mei"], allyNote: "Tracer / Sombra / Genji、Zenyatta、ダイブ・撹乱構成", threatNote: "ハック、CC、フック、阻害、行動阻害" },
  wuyang: { allies: ["tracer", "genji"], counters: ["junkrat", "winston", "reaper", "freja", "genji", "dva", "ana"], allyNote: "ダイブタンク、Genji / Tracer、機動力構成", threatNote: "ダイブ、近距離バースト、阻害で回復を崩される" },
  zarya: { allies: ["baptiste", "reaper", "genji", "hanzo", "lucio"], counters: ["widowmaker", "zenyatta", "cassidy", "tracer", "hanzo"], allyNote: "Reaper / Genji / Hanzo、Lucio / Baptiste、ラッシュ構成", threatNote: "バブル管理を待たれる、長射程・瞬間火力で落とされる" },
  zenyatta: { allies: ["ramattra", "orisa", "sigma"], counters: ["widowmaker", "cassidy", "junkrat", "kiriko", "pharah", "tracer", "hanzo", "zarya", "ashe", "dva"], allyNote: "Sigma / Orisa / Ramattra、ポーク構成、Discordを活かす味方", threatNote: "ダイブ・フランカー・機動力、自己逃げ性能の低さ" }
};

const state = {
  heroes: [],
  selectedKey: "",
  query: "",
  role: "all"
};

const searchInput = document.querySelector("#matchupSearch");
const roleSelect = document.querySelector("#matchupRole");
const heroGrid = document.querySelector("#matchupHeroGrid");
const selectedPanel = document.querySelector("#matchupSelected");
const resultsPanel = document.querySelector("#matchupResults");

init();

async function init() {
  bindEvents();
  state.heroes = await loadHeroes();
  renderHeroGrid();
}

function bindEvents() {
  searchInput.addEventListener("input", (event) => {
    state.query = normalize(event.target.value);
    renderHeroGrid();
  });
  roleSelect.addEventListener("change", (event) => {
    state.role = event.target.value;
    renderHeroGrid();
  });
}

function renderHeroGrid() {
  const filtered = state.heroes
    .filter((hero) => state.role === "all" || hero.role === state.role)
    .filter((hero) => !state.query || getSearchTerms(hero).some((term) => term.startsWith(state.query)))
    .sort((a, b) => (roleOrder[a.role] ?? 9) - (roleOrder[b.role] ?? 9) || getName(a.key, a).localeCompare(getName(b.key, b), "ja"));

  heroGrid.innerHTML = filtered.map((hero) => `
    <button class="matchup-hero-button role-${escapeHtml(hero.role)} ${hero.key === state.selectedKey ? "active" : ""}" data-key="${escapeHtml(hero.key)}">
      ${hero.portrait ? `<img src="${escapeHtml(hero.portrait)}" alt="${escapeHtml(getName(hero.key, hero))}">` : `<span class="matchup-hero-initial">${escapeHtml(getName(hero.key, hero).slice(0, 1))}</span>`}
      <span>${escapeHtml(getName(hero.key, hero))}</span>
    </button>
  `).join("");

  heroGrid.querySelectorAll(".matchup-hero-button").forEach((button) => {
    button.addEventListener("click", () => selectHero(button.dataset.key));
  });
}

function selectHero(key) {
  state.selectedKey = key;
  const hero = getHero(key);
  const name = getName(key, hero);
  renderHeroGrid();
  selectedPanel.innerHTML = `
    <div class="matchup-selected-hero role-${escapeHtml(hero.role || "hero")}">
      ${hero.portrait ? `<img src="${escapeHtml(hero.portrait)}" alt="${escapeHtml(name)}">` : `<span class="matchup-selected-initial">${escapeHtml(name.slice(0, 1))}</span>`}
      <div>
        <p class="eyebrow">${escapeHtml(roleLabels[hero.role] || "ヒーロー")}</p>
        <h2>${escapeHtml(name)}の相性表</h2>
        <p>相性が良い味方、苦手な相手や状況、アンチピック候補を確認できます。マップや編成によって変わるため、ピック変更の目安として使ってください。</p>
      </div>
    </div>
  `;
  resultsPanel.innerHTML = renderMatchupSections(key);
}

function renderMatchupSections(key) {
  const hero = getHero(key);
  const data = matchupData[key] || { allies: [], counters: [], allyNote: "登録データを確認中です。", threatNote: "登録データを確認中です。" };
  const allyGroups = groupByRole(data.allies, hero.role);
  const counterGroups = groupByRole(data.counters);

  return `
    <section class="matchup-category">
      <div class="matchup-category-heading">
        <h3>相性が良い味方</h3>
        <p>${escapeHtml(buildAllySummary(key, data.allies))}</p>
      </div>
      <div class="matchup-role-columns">
        ${renderNonEmptyRoleColumns(allyGroups)}
      </div>
    </section>
    <section class="matchup-category">
      <div class="matchup-category-heading">
        <h3>苦手な相手 / 状況</h3>
      </div>
      <div class="matchup-note-card">
        <p>${escapeHtml(data.threatNote)}</p>
      </div>
    </section>
    <section class="matchup-category">
      <div class="matchup-category-heading">
        <h3>アンチピック候補</h3>
        <p>相手に${escapeHtml(getName(key, hero))}がいるとき、対策として出しやすい候補です。</p>
      </div>
      <div class="matchup-role-columns">
        ${renderNonEmptyRoleColumns(counterGroups)}
      </div>
    </section>
  `;
}

function buildAllySummary(selectedKey, allyKeys) {
  const selectedRole = getHero(selectedKey).role || findRoleFromPool(selectedKey);
  const grouped = groupByRole(allyKeys, selectedRole);
  const parts = ["tank", "damage", "support"]
    .filter((role) => grouped[role]?.length)
    .map((role) => `${roleLabels[role]}: ${grouped[role].map((key) => getName(key, getHero(key))).join(" / ")}`);

  if (!parts.length) {
    return "他ロールの味方候補は登録されていません。";
  }
  return parts.join("、");
}

function renderNonEmptyRoleColumns(grouped) {
  return ["tank", "damage", "support"]
    .filter((role) => grouped[role]?.length)
    .map((role) => renderRoleColumn(role, grouped[role]))
    .join("");
}

function renderRoleColumn(role, keys) {
  return `
    <div class="matchup-role-column role-${escapeHtml(role)}">
      <h4>${escapeHtml(roleLabels[role])}</h4>
      <div class="matchup-mini-list">
        ${keys.map(renderMiniHero).join("")}
      </div>
    </div>
  `;
}

function renderMiniHero(key) {
  const hero = getHero(key);
  const name = getName(key, hero);
  return `
    <article class="matchup-mini-card">
      ${hero.portrait ? `<img src="${escapeHtml(hero.portrait)}" alt="${escapeHtml(name)}">` : `<span>${escapeHtml(name.slice(0, 1))}</span>`}
      <strong>${escapeHtml(name)}</strong>
    </article>
  `;
}

function groupByRole(keys, excludedRole = "") {
  const grouped = { tank: [], damage: [], support: [] };
  keys.filter((key, index, array) => key && array.indexOf(key) === index)
    .forEach((key) => {
      const role = getHero(key).role || findRoleFromPool(key);
      if (role === excludedRole) return;
      if (grouped[role]) grouped[role].push(key);
    });
  return grouped;
}

function getHero(key) {
  return state.heroes.find((hero) => hero.key === key) || { key, role: findRoleFromPool(key), name: heroNameJa[key] || key, portrait: "" };
}

function findRoleFromPool(key) {
  return Object.entries(rolePools).find(([, keys]) => keys.includes(key))?.[0] || "hero";
}

async function loadHeroes() {
  const apiHeroes = await loadApiHeroes();
  const heroMap = new Map(apiHeroes.map((hero) => [hero.key, hero]));
  Object.entries(rolePools).forEach(([role, keys]) => {
    keys.forEach((key) => {
      if (!heroMap.has(key)) {
        heroMap.set(key, { key, role, name: heroNameJa[key] || key, portrait: "" });
      }
    });
  });
  Object.keys(matchupData).forEach((key) => {
    if (!heroMap.has(key)) {
      heroMap.set(key, { key, role: findRoleFromPool(key), name: heroNameJa[key] || key, portrait: "" });
    }
  });
  return [...heroMap.values()].filter((hero) => matchupData[hero.key] || findRoleFromPool(hero.key) !== "hero");
}

async function loadApiHeroes() {
  try {
    return await fetchJson(`${API_BASE}/heroes`, 7000);
  } catch (error) {
    for (const url of FALLBACK_URLS) {
      try {
        const data = await fetchJson(url, 3000);
        return data.heroes || [];
      } catch (fallbackError) {
        // Try the next fallback URL.
      }
    }
  }
  return [];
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

function getSearchTerms(hero) {
  return [hero.key, hero.name, getName(hero.key, hero), ...(heroAliases[hero.key] || [])].map(normalize).filter(Boolean);
}

function getName(key, hero = {}) {
  return heroNameJa[key] || hero.name || key;
}

function normalize(value = "") {
  return String(value)
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\u30a1-\u30f6]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0x60))
    .replace(/[\s・:._-]/g, "");
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  }[char]));
}

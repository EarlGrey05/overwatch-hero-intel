const API_BASE = "https://overfast-api.tekrop.fr";
const FALLBACK_URL = "data/fallback-heroes.json";
const ROLE_ORDER = { tank: 0, damage: 1, support: 2 };
const ROLE_LABELS = { tank: "タンク", damage: "ダメージ", support: "サポート", hero: "ヒーロー" };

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
  ana: { weapon: "Biotic Rifle", damage: "70", fire: "単発 / スコープ可", note: "味方には同量の回復。" },
  ashe: { weapon: "The Viper", damage: "40 / 75", fire: "腰撃ち / ADS", note: "ヘッドショット可。" },
  baptiste: { weapon: "Biotic Launcher", damage: "25 x 3", fire: "3点バースト", note: "サブ射撃は回復弾。" },
  bastion: { weapon: "Configuration: Recon", damage: "25", fire: "自動射撃", note: "形態で武器性能が変化。" },
  brigitte: { weapon: "Rocket Flail", damage: "45", fire: "近接", note: "命中でインスパイアが発動。" },
  cassidy: { weapon: "Peacekeeper", damage: "70", fire: "単発", note: "距離減衰あり。" },
  doomfist: { weapon: "Hand Cannon", damage: "16.5 x 11", fire: "ショットガン", note: "自動で弾が再装填される。" },
  dva: { weapon: "Fusion Cannons", damage: "0.6 - 2 x 11", fire: "散弾", note: "射撃中もリロード不要。" },
  echo: { weapon: "Tri-Shot", damage: "17 x 3", fire: "三角形の弾を発射", note: "中距離で扱いやすい。" },
  freja: { weapon: "Revdraw Crossbow", damage: "30 / 130", fire: "連射 / チャージ", note: "チャージ射撃が主なバースト源。" },
  genji: { weapon: "Shuriken", damage: "27 x 3", fire: "直線 / 扇状", note: "ヘッドショット可。" },
  hanzo: { weapon: "Storm Bow", damage: "27.2 - 125", fire: "チャージ弓", note: "チャージ量で威力変化。" },
  hazard: { weapon: "Bonespur", damage: "6.75 x 10", fire: "散弾", note: "近距離で最大火力。" },
  illari: { weapon: "Solar Rifle", damage: "25 - 75", fire: "チャージ単発", note: "時間経過で威力が戻る。" },
  "junker-queen": { weapon: "Scattergun", damage: "8 x 10", fire: "ショットガン", note: "近距離向け。" },
  junkrat: { weapon: "Frag Launcher", damage: "125", fire: "バウンド弾", note: "直撃と爆風でダメージ。" },
  juno: { weapon: "Mediblaster", damage: "8 x 12", fire: "バースト", note: "味方には回復。" },
  kiriko: { weapon: "Kunai", damage: "45", fire: "投射物", note: "クリティカル倍率が高い。" },
  lifeweaver: { weapon: "Thorn Volley", damage: "6", fire: "連射", note: "サブ武器として使用。" },
  lucio: { weapon: "Sonic Amplifier", damage: "22 x 4", fire: "4点バースト", note: "弾速あり。" },
  mauga: { weapon: "Incendiary / Volatile Chaingun", damage: "4", fire: "連射", note: "燃焼とクリティカル補助が重要。" },
  mei: { weapon: "Endothermic Blaster", damage: "100 / 秒", fire: "ビーム", note: "サブ射撃はつらら。" },
  mercy: { weapon: "Caduceus Blaster", damage: "20", fire: "投射物", note: "通常は味方支援が主役。" },
  moira: { weapon: "Biotic Grasp", damage: "65 / 秒", fire: "ビーム", note: "与ダメージで回復リソースを補充。" },
  orisa: { weapon: "Augmented Fusion Driver", damage: "13", fire: "熱管理式の連射", note: "リロード不要、過熱あり。" },
  pharah: { weapon: "Rocket Launcher", damage: "120", fire: "ロケット", note: "直撃と爆風。" },
  ramattra: { weapon: "Void Accelerator", damage: "5", fire: "高速投射物", note: "ネメシス形態では近接攻撃。" },
  reaper: { weapon: "Hellfire Shotguns", damage: "5.4 x 20", fire: "二丁ショットガン", note: "近距離で高火力。" },
  reinhardt: { weapon: "Rocket Hammer", damage: "100", fire: "近接スイング", note: "範囲内の複数敵に命中。" },
  roadhog: { weapon: "Scrap Gun", damage: "6.25 x 25", fire: "ショットガン", note: "フック後の追撃が強力。" },
  sigma: { weapon: "Hyperspheres", damage: "55 x 2", fire: "反射する球体", note: "爆発込みで最大110。" },
  sojourn: { weapon: "Railgun", damage: "9", fire: "連射", note: "ヒットでサブ射撃のエネルギーを獲得。" },
  "soldier-76": { weapon: "Heavy Pulse Rifle", damage: "19", fire: "自動小銃", note: "安定した中距離火力。" },
  sombra: { weapon: "Machine Pistol", damage: "8", fire: "連射", note: "ハックや奇襲と合わせる。" },
  symmetra: { weapon: "Photon Projector", damage: "60 - 180 / 秒", fire: "ビーム", note: "照射継続で段階上昇。" },
  torbjorn: { weapon: "Rivet Gun", damage: "70", fire: "単発", note: "サブ射撃は散弾。" },
  tracer: { weapon: "Pulse Pistols", damage: "6 x 2", fire: "二丁連射", note: "近距離で全弾を当てるほど強い。" },
  venture: { weapon: "Smart Excavator", damage: "80", fire: "短射程の衝撃弾", note: "爆風あり。" },
  widowmaker: { weapon: "Widow's Kiss", damage: "12 - 120", fire: "スナイパー", note: "チャージ量で威力変化。" },
  winston: { weapon: "Tesla Cannon", damage: "75 / 秒", fire: "範囲ビーム", note: "複数敵に連鎖。" },
  "wrecking-ball": { weapon: "Quad Cannons", damage: "5", fire: "連射", note: "機動力で射線を作る。" },
  wuyang: { weapon: "Xuanwu Staff", damage: "80", fire: "操作できる水弾", note: "味方支援と両立。" },
  zarya: { weapon: "Particle Cannon", damage: "95 - 190 / 秒", fire: "ビーム", note: "エネルギー量で変化。" },
  zenyatta: { weapon: "Orb of Destruction", damage: "50", fire: "投射物", note: "チャージ一斉射撃も可能。" }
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
  try {
    const heroes = await fetchJson(`${API_BASE}/heroes`);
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

function bindEvents() {
  searchInput.addEventListener("input", (event) => {
    state.query = event.target.value.trim().toLowerCase();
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
    const matchesQuery = hero.name.toLowerCase().includes(state.query);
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
  const detail = await fetchJson(`${API_BASE}/heroes/${key}`);
  state.details.set(key, detail);
  return detail;
}

function renderDetail(key, hero) {
  const stats = weaponStats[key];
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
        <h3>アビリティ</h3>
        <div class="ability-list">
          ${abilities.map(renderAbility).join("") || "<p>アビリティ情報がありません。</p>"}
        </div>
      </div>
      <aside class="section">
        <h3>パーク / 追加情報</h3>
        <div class="perk-list">
          ${perks.slice(0, 8).map(renderPerk).join("") || "<p class='small-note'>このヒーローのパーク情報はAPIにありません。</p>"}
        </div>
        <p class="small-note">ヒーロー一覧・説明・アイコンはOverFast APIの公開エンドポイントから取得しています。ダメージ欄はプレイ確認用のローカル早見表です。</p>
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
        <dt>射撃方式</dt><dd>${escapeHtml(stats.fire)}</dd>
        <dt>メモ</dt><dd>${escapeHtml(stats.note)}</dd>
      </dl>
    </div>
  `;
}

function renderAbility(ability) {
  return `
    <article class="ability-card">
      <img src="${ability.icon || ""}" alt="">
      <div>
        <h3>${escapeHtml(ability.name)}</h3>
        <p>${escapeHtml(getAbilityDescription(state.selectedKey, ability))}</p>
      </div>
    </article>
  `;
}

function renderPerk(perk) {
  return `
    <article class="perk-card">
      <img src="${perk.icon || ""}" alt="">
      <div>
        <h3>${escapeHtml(perk.name)}</h3>
        <p>${escapeHtml(getPerkDescription(perk))}</p>
      </div>
    </article>
  `;
}

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  return response.json();
}

async function loadFallbackData() {
  try {
    return await fetchJson(FALLBACK_URL);
  } catch (error) {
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

function getHeroDescription(key, hero) {
  return heroDescriptionsJa[key] || `${hero.name}は${formatRole(hero.role)}ロールのヒーローです。アビリティや体力、メイン攻撃の情報を確認できます。`;
}

function getAbilityDescription(heroKey, ability = {}) {
  const translated = abilityDescriptionsJa[`${heroKey}:${ability.name}`];
  if (translated) {
    return translated;
  }
  return "このアビリティの効果を確認できます。詳細な数値や効果はパッチで変わる場合があります。";
}

function getPerkDescription(perk = {}) {
  if (!perk.name) {
    return "このパークの効果を確認できます。";
  }
  return "このパークを選ぶと、ヒーローの性能やアビリティに追加効果が加わります。";
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

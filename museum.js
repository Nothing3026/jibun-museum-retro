/** レトロPC版の保存。作品を足すときは works に1件足す。 */

const works = [
  {
    id: "JM-001",
    title: "Shape & Depiction",
    subtitle: "形状と描写",
    image: "assets/art1.jpg",
    alt: "二段組のポスター風画面に、虹色の瞳を持つ猫の顔が描かれた作品。周囲に意味不明の擬似文字が並ぶ。",
    width: 1024,
    height: 1024,
    year: "制作年不詳",
    technique: "デジタル",
    size: "1024 × 1024 px",
    category: "猫／ポスター風",
    caption:
      "上部に英語らしき文字、下部に二匹目。ただし書かれている内容は読めない。読めないのに「解説が書いてある」という顔をしているのが本作の要で、要するに中身より佇まいで押し切るタイプの作品である。虹色の瞳だけが妙に真剣。",
  },
  {
    id: "JM-002",
    title: "無題（王冠の猫）",
    subtitle: "Untitled (Crowned Cat)",
    image: "assets/art2.jpg",
    alt: "クレヨンとコラージュで描かれた猫の顔。三日月と金の王冠、渦巻く片目、貼り付けられた星とハート。",
    width: 1200,
    height: 1200,
    year: "制作年不詳",
    technique: "クレヨン・コラージュ",
    size: "1200 × 1200 px",
    category: "猫／王族",
    caption:
      "左目は縦長の瞳孔、右目は渦。同じ顔の左右で世界の見え方が違う、という不穏な設定が特に説明なく置かれている。王冠は金色、月は三日月、貼られた星はひとつだけ立体。描き込みの勢いで鑑賞者を黙らせる、当館自慢の一点。",
  },
  {
    id: "JM-003",
    title: "ジャンク品",
    subtitle: "Junk",
    image: "assets/art3.jpg",
    alt: "ピンクと青緑の同心円を背景に、白髪の少年の身体がスピーカーや機械部品へ崩れて溶けていく作品。",
    width: 832,
    height: 1216,
    year: "制作年不詳",
    technique: "デジタル",
    size: "832 × 1216 px",
    category: "サイケデリック／機械",
    caption:
      "白髪の少年の身体が、スピーカーと機械部品に崩れて溶けていく。ピンクと青緑の同心円が、見ている側の目まで回しにくる。タイトルは『ジャンク品』だが、付けた本人がめちゃくちゃ好きな一点で、SNSに放流するのを躊躇した末に当館へ収蔵された。ジャンクとは、誰が決めたのか。",
  },
  {
    id: "JM-004",
    title: "侵食と漏洩",
    subtitle: "Erosion & Leakage",
    image: "assets/art4.jpg",
    alt: "虹色の渦を背景に、溶ける虹色のコートを羽織った白髪の少年が立つ作品。足元の地面も虹色に溶けて広がる。",
    width: 832,
    height: 1216,
    year: "制作年不詳",
    technique: "デジタル",
    size: "832 × 1216 px",
    category: "サイケデリック／溶解",
    caption:
      "虹色の渦がコートを、足元を、世界そのものを侵食し、溶けた色がだらだらと漏れ出していく。画面全体がこれだけ派手なのに、少年の表情だけが静かで、その落差が少し怖い。こちらもSNS行きを躊躇して当館に来た一点。漏洩先が博物館でよかったのかは、知らんけど。",
  },
];

const emptyFrames = [
  { id: "JM-005", label: "未収蔵" },
  { id: "JM-006", label: "未収蔵" },
];

const deskRooms = [
  { id: "gallery", winTitle: "Gallery - 作品展示室", blurb: "イラスト・絵・ビジュアル作品の展示", preview: "quad" },
  { id: "music", winTitle: "Music - 音楽室", blurb: "楽曲・歌詞・MV・音の実験", preview: "wave" },
  { id: "text", winTitle: "Text - 言葉の標本室", blurb: "詩・文章・メモ・妄想の断片", preview: "paper" },
  { id: "lab", winTitle: "Lab - 実験室", blurb: "Webアプリ・ツール・創作の実験", preview: "lab" },
  { id: "play", winTitle: "Play - あそび場", blurb: "ミニゲーム・ツール・ちいさな遊び", preview: "play" },
  { id: "archive", winTitle: "Archive - 収蔵庫", blurb: "企画・アイデア・制作ログ・記録", preview: "books" },
  { id: "secret", winTitle: "Secret - 秘密の部屋", blurb: "ここは、ちょっと特別な展示室。", preview: "lock" },
];

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "gallery", label: "Gallery" },
  { id: "music", label: "Music" },
  { id: "text", label: "Text" },
  { id: "lab", label: "Lab" },
  { id: "archive", label: "Archive" },
];

const railItems = [
  { id: "home", label: "自分博物館", icon: "cat" },
  { id: "gallery", label: "作品庫", icon: "folder" },
  { id: "music", label: "音楽室", icon: "note" },
  { id: "text", label: "言葉の標本", icon: "doc" },
  { id: "lab", label: "実験室", icon: "flask" },
  { id: "play", label: "あそび場", icon: "game" },
  { id: "secret", label: "秘密の部屋", icon: "star" },
  { id: "trash", label: "ごみばこ", icon: "trash" },
];

const roomTitle = {
  about: "About - この館について",
  gallery: "Gallery - 作品展示室",
  music: "Music - 音楽室",
  text: "Text - 言葉の標本室",
  lab: "Lab - 実験室",
  play: "Play - あそび場",
  archive: "Archive - 収蔵庫",
  secret: "Secret - 秘密の部屋",
  trash: "ごみばこ",
  help: "Help - 館内の歩き方",
};

const state = {
  room: null,
  minimized: false,
  hidden: [],
  collapsed: false,
  filling: false,
  playing: false,
  volume: 70,
  audioError: false,
  lb: null,
  tool: null,
  drag: { x: 0, y: 0 },
};

function esc(value) {
  const names = { "&": "amp", "<": "lt", ">": "gt", '"': "quot", "'": "#39" };
  return String(value).replace(/[&<>"']/g, (ch) => "&" + names[ch] + ";");
}

function icon(name) {
  const cut = 'class="px-cut"';
  const parts = {
    cat: `<rect x="2" y="2" width="3" height="3"/><rect x="11" y="2" width="3" height="3"/><rect x="3" y="5" width="10" height="8"/><rect ${cut} x="5" y="7" width="2" height="2"/><rect ${cut} x="9" y="7" width="2" height="2"/><rect ${cut} x="7" y="10" width="2" height="1"/>`,
    folder: `<rect x="1" y="3" width="7" height="2"/><rect x="1" y="5" width="14" height="8"/>`,
    note: `<rect x="6" y="1" width="2" height="9"/><rect x="8" y="1" width="5" height="2"/><rect x="3" y="9" width="5" height="4"/><rect x="11" y="3" width="2" height="6"/><rect x="9" y="8" width="5" height="4"/>`,
    doc: `<rect x="3" y="1" width="7" height="14"/><rect x="10" y="1" width="3" height="3"/><rect ${cut} x="5" y="7" width="5" height="1"/><rect ${cut} x="5" y="9" width="5" height="1"/><rect ${cut} x="5" y="11" width="3" height="1"/>`,
    flask: `<rect x="6" y="1" width="4" height="2"/><rect x="7" y="3" width="2" height="3"/><rect x="4" y="7" width="8" height="2"/><rect x="3" y="9" width="10" height="5"/>`,
    game: `<rect x="1" y="5" width="14" height="7"/><rect ${cut} x="3" y="7" width="1" height="3"/><rect ${cut} x="2" y="8" width="3" height="1"/><rect ${cut} x="10" y="7" width="2" height="1"/><rect ${cut} x="10" y="9" width="2" height="1"/>`,
    star: `<rect x="7" y="1" width="2" height="5"/><rect x="2" y="6" width="12" height="2"/><rect x="4" y="8" width="2" height="4"/><rect x="10" y="8" width="2" height="4"/><rect x="7" y="8" width="2" height="6"/>`,
    trash: `<rect x="5" y="1" width="6" height="2"/><rect x="2" y="3" width="12" height="2"/><rect x="3" y="6" width="10" height="8"/><rect ${cut} x="6" y="8" width="1" height="4"/><rect ${cut} x="9" y="8" width="1" height="4"/>`,
    help: `<rect x="6" y="1" width="4" height="4"/><rect x="6" y="7" width="4" height="8"/>`,
  };
  return `<svg class="px" viewBox="0 0 16 16" aria-hidden="true">${parts[name] || ""}</svg>`;
}

function bars(count) {
  return Array.from({ length: count }, () => "<i></i>").join("");
}

function preview(kind) {
  if (kind === "quad") {
    return `<span class="quad">${works.map((work) => `<img src="${esc(work.image)}" alt="" width="${work.width}" height="${work.height}">`).join("")}</span>`;
  }
  if (kind === "wave") return `<span class="mini-wave" aria-hidden="true">${bars(16)}<span class="cans"></span></span>`;
  if (kind === "paper") return `<span class="paper-preview" aria-hidden="true"><span></span><span></span><span></span></span>`;
  if (kind === "lab") return `<span class="lab-preview" aria-hidden="true"><i></i><i></i><i></i></span>`;
  if (kind === "play") return `<span class="play-preview" aria-hidden="true">${icon("game")}</span>`;
  if (kind === "books") return `<span class="books" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>`;
  return `<span class="lock" aria-hidden="true"><i></i></span>`;
}

function roomBody(id) {
  if (id === "gallery") {
    const frames = works
      .map(
        (work) => `<button type="button" class="frame" data-act="lb" data-id="${esc(work.id)}">
          <img src="${esc(work.image)}" alt="${esc(work.alt)}" width="${work.width}" height="${work.height}">
          <span class="plate"><span>${esc(work.id)}</span><strong>${esc(work.title)}</strong></span>
        </button>`,
      )
      .join("");
    const empty = emptyFrames
      .map(
        (frame) => `<div class="frame frame-empty"><span class="plate"><span>${esc(frame.id)}</span><strong>${esc(frame.label)}</strong></span></div>`,
      )
      .join("");
    return `<p class="room-lead">いま壁にかかっているのは、この4点。額はまだ空いています。</p><div class="wall">${frames}${empty}</div>${lightbox()}`;
  }
  if (id === "music") {
    return emptyRoom("音楽室は、まだ静かです", "楽曲・歌詞・MVは収蔵されていません。右端のプレイヤーは館内用の仮ループで、作品ではありません。", ["空の棚 01", "空の棚 02", "空の棚 03"]);
  }
  if (id === "text") {
    return emptyRoom("言葉の標本は、まだピンで留めていません", "詩・文章・メモは、あとからこの部屋に足せます。いま読める文章は、館のあいさつだけです。", ["空の標本 01", "空の標本 02"]);
  }
  if (id === "about") {
    return `<div class="prose"><p class="room-kicker">About</p><h3>好きでできた博物館</h3>
      <p>好き、変、実験、妄想、よくわからないものたち。とにかく、わたしの好きでできた博物館です。きれいに整えたポートフォリオではなく、置き場所がほしかったものを置く部屋です。</p>
      <p>作品庫にあるのは JM-001 から JM-004。音楽室と言葉の標本室と収蔵庫は、額だけ先に置いてあります。実験室には方言ジェネレーター、あそび場には煤眼。どちらも、この館がもともと持っていた道具です。</p>
      <p>良い悪いの札は付けません。見る人が、見て、なんか言う。それで充分です。</p></div>`;
  }
  if (id === "lab") {
    return toolRoom("既存の道具", "方言ジェネレーター", "標準語で書いた文章を、大阪・京都・神戸・名古屋・博多の口調に変換する装置です。収蔵作品ではなく、同じ建物に入っている研究所です。", "annex/dialect.html", "研究所をひらく", "方言ジェネレーター");
  }
  if (id === "play") {
    return toolRoom("既存の遊び", "煤眼 ―眼が、航路を焼く―", "真っ黒な煤に宿る大きな目で、悪も善もただ静かに見ている。指で煤を動かすだけ。わるいものに触れられたら、眼が閉じます。入館料は、あなたの時間少々。", "annex/game.html", "あそび場をひらく", "煤眼");
  }
  if (id === "archive") {
    return emptyRoom("収蔵庫のログは、まだ綴じていません", "企画・アイデア・制作記録を置く棚です。作品そのものは作品庫にあります。ここには、まだ紙を足していません。", ["空のファイル 01", "空のファイル 02", "空のファイル 03"]);
  }
  if (id === "secret") {
    return `<div class="prose secret-copy"><div class="keyhole" aria-hidden="true"></div><h3>鍵は、かかったまま</h3><p>ここは、ちょっと特別な展示室。いまは中身を置いていません。名前も付けていません。</p></div>`;
  }
  if (id === "trash") {
    return `<div class="prose"><h3>ごみばこは空です</h3><p>捨てた作品はありません。気に入らなくても、額のほうに残してあります。</p></div>`;
  }
  return `<div class="prose"><h3>館内の歩き方</h3><ul>
    <li>上のメニューか、左（スマホでは下）のアイコンで部屋をひらく</li>
    <li>展示室の窓をクリックしても、同じ部屋がひらきます</li>
    <li>× で閉じる。タイトルバーをつかむと、机の上で動かせます</li>
    <li>BGMは再生と音量だけ。曲そのものは、まだ収蔵していません</li>
  </ul><p>作品を増やすときは、museum.js の works に1件足すと作品庫に並びます。</p></div>`;
}

function emptyRoom(title, body, slots) {
  return `<div class="prose"><h3>${esc(title)}</h3><p>${esc(body)}</p><div class="slot-row">${slots.map((slot) => `<div class="slot">${esc(slot)}</div>`).join("")}</div></div>`;
}

function toolRoom(kicker, title, body, src, openLabel, frameTitle) {
  if (state.tool !== src) {
    return `<div class="prose"><p class="room-kicker">${esc(kicker)}</p><h3>${esc(title)}</h3><p>${esc(body)}</p>
      <button type="button" class="enter enter-small" data-act="tool" data-src="${esc(src)}">${esc(openLabel)}</button></div>`;
  }
  return `<div class="tool-open"><div class="tool-bar"><strong>${esc(title)}</strong>
    <button type="button" class="text-btn" data-act="tool-back">説明にもどる</button></div>
    <iframe class="tool-frame" src="${esc(src)}" title="${esc(frameTitle)}"></iframe></div>`;
}

function lightbox() {
  const work = works.find((item) => item.id === state.lb);
  if (!work) return "";
  const index = works.findIndex((item) => item.id === work.id);
  const prev = works[index - 1];
  const next = works[index + 1];
  return `<div class="lb" data-act="lb-close" role="dialog" aria-modal="true" aria-label="${esc(work.title)}">
    <div class="lb-card">
      <img src="${esc(work.image)}" alt="${esc(work.alt)}" width="${work.width}" height="${work.height}">
      <div class="lb-copy">
        <p class="room-kicker">${esc(work.id)}</p>
        <h3>${esc(work.title)}</h3>
        <p class="sub">${esc(work.subtitle)}</p>
        <dl>
          <div><dt>制作年</dt><dd>${esc(work.year)}</dd></div>
          <div><dt>技法</dt><dd>${esc(work.technique)}</dd></div>
          <div><dt>寸法</dt><dd>${esc(work.size)}</dd></div>
          <div><dt>分類</dt><dd>${esc(work.category)}</dd></div>
        </dl>
        <p>${esc(work.caption)}</p>
        <div class="lb-nav">
          <button type="button" data-act="lb-prev" ${prev ? "" : "disabled"}>前の作品</button>
          <button type="button" class="win-x" data-act="lb-x">閉じる</button>
          <button type="button" data-act="lb-next" ${next ? "" : "disabled"}>次の作品</button>
        </div>
      </div>
    </div>
  </div>`;
}

function windowCard(item) {
  return `<article class="win preview-${item.preview}">
    <header class="win-bar">${icon("cat")}<h2>${esc(item.winTitle)}</h2>
      <div class="win-controls">
        <button type="button" class="win-ctrl" data-act="hide" data-id="${item.id}" aria-label="${esc(item.winTitle)}を隠す">_</button>
        <button type="button" class="win-ctrl" data-act="open" data-id="${item.id}" aria-label="${esc(item.winTitle)}をひらく">□</button>
        <button type="button" class="win-ctrl win-x" data-act="hide" data-id="${item.id}" aria-label="${esc(item.winTitle)}を閉じる">×</button>
      </div>
    </header>
    <button type="button" class="win-body" data-act="open" data-id="${item.id}">
      ${preview(item.preview)}
      <span class="win-blurb">${esc(item.blurb)}</span>
      <span class="win-go" aria-hidden="true">▶</span>
    </button>
  </article>`;
}

function floatWindow() {
  if (!state.room || state.minimized || state.collapsed) return "";
  const title = roomTitle[state.room];
  return `<div class="shade" data-act="close-room">
    <section class="float" role="dialog" aria-modal="true" aria-label="${esc(title)}" style="transform: translate(${state.drag.x}px, ${state.drag.y}px)">
      <header class="float-bar">${icon("cat")}<h2>${esc(title)}</h2>
        <div class="win-controls">
          <button type="button" class="win-ctrl" data-act="min-room" aria-label="最小化">_</button>
          <button type="button" class="win-ctrl" data-act="close-room" aria-label="もどす">□</button>
          <button type="button" id="room-close" class="win-ctrl win-x" data-act="close-room" aria-label="閉じる">×</button>
        </div>
      </header>
      <div class="float-body">${roomBody(state.room)}</div>
    </section>
  </div>`;
}

function markup() {
  const visible = deskRooms.filter((item) => !state.hidden.includes(item.id));
  const nav = navItems
    .map((item) =>
      item.id === "home"
        ? `<button type="button" class="menu-home" data-act="home"><span aria-hidden="true">▶</span> Home</button>`
        : `<button type="button" class="${state.room === item.id ? "menu-link on" : "menu-link"}" data-act="open" data-id="${item.id}">${esc(item.label)}</button>`,
    )
    .join("");
  const rail = railItems
    .map((item) => {
      const on = item.id !== "home" && state.room === item.id ? " on" : "";
      const act = item.id === "home" ? "home" : "open";
      return `<button type="button" class="rail-btn tone-${item.id}${on}" data-act="${act}" data-id="${item.id}">${icon(item.icon)}<span>${esc(item.label)}</span></button>`;
    })
    .join("");
  const hiddenTray = state.hidden.length
    ? `<div class="tray"><span>隠した窓</span>${state.hidden.map((id) => `<button type="button" data-act="show" data-id="${id}">${esc(roomTitle[id])} を戻す</button>`).join("")}</div>`
    : "";
  const minTray = state.minimized && state.room ? `<div class="tray"><button type="button" data-act="restore-room">${esc(roomTitle[state.room])} をひらく</button></div>` : "";
  const desk = state.collapsed
    ? `<div class="collapsed"><p>自分博物館は、たたんであります。</p><button type="button" class="enter enter-small" data-act="expand">もう一度ひらく</button></div>`
    : `<div class="desktop">
        <aside class="rail" aria-label="デスクトップ">${rail}</aside>
        <div class="main">
          <section class="hero">
            <div class="scrap">
              <p class="scrap-mark" aria-hidden="true">★</p>
              <h1 class="hero-name">自分博物館</h1>
              <p class="badge">JIBUN MUSEUM</p>
              <p class="hero-en">Personal Creative Museum</p>
              <p class="hero-copy">好き、変、実験、妄想。<br>よくわからないものたち。<br>──とにかく、わたしの好きでできた博物館。</p>
              <button type="button" class="enter" data-act="open" data-id="gallery">ENTER <span aria-hidden="true">▶</span></button>
              <span class="fake-cursor" aria-hidden="true"></span>
            </div>
            <div class="hero-art">
              <img class="hero-cat" src="assets/art2.jpg" alt="王冠をかぶった猫。左の瞳は金色で、右の瞳は渦。星とハートが貼ってある。" width="1200" height="1200">
              <img class="sticker sticker-a" src="assets/art1.jpg" alt="" width="1024" height="1024">
              <div class="crt" aria-hidden="true"><div class="crt-screen">${icon("cat")}</div><div class="crt-neck"></div><div class="crt-base"></div></div>
              <p class="welcome">WELCOME!<br>自分博物館へ<br>ようこそ ♡</p>
            </div>
          </section>
          <div class="lower">
            <div class="rooms">${visible.map(windowCard).join("")}</div>
            <aside class="side">
              <section class="win cassette" aria-label="BGMプレイヤー">
                <header class="win-bar">${icon("note")}<h2>BGM : Self Museum Loop</h2></header>
                <div class="tape">
                  <p class="tape-note">館内用の仮ループ。収蔵曲ではない。</p>
                  <div class="${state.playing ? "wave on" : "wave"}" aria-hidden="true">${bars(12)}</div>
                  <div class="transport">
                    <button type="button" disabled aria-label="前の曲はありません">⏮</button>
                    <button type="button" class="play-main" data-act="play" aria-pressed="${state.playing ? "true" : "false"}">${state.playing ? "停止" : "再生"}</button>
                    <button type="button" disabled aria-label="次の曲はありません">⏭</button>
                  </div>
                  <label class="vol">音量<input type="range" min="0" max="100" value="${state.volume}" data-act="volume"></label>
                  ${state.audioError ? `<p class="tape-note">この環境では音が出せませんでした。</p>` : ""}
                </div>
              </section>
              <section class="win news">
                <header class="win-bar">${icon("doc")}<h2>News - 館内のひとこと</h2></header>
                <ul>
                  <li><button type="button" data-act="open" data-id="gallery">作品庫に JM-001〜004</button></li>
                  <li><button type="button" data-act="open" data-id="lab">実験室に、方言ジェネレーター</button></li>
                  <li>ほかの部屋は、まだ空です</li>
                </ul>
                <img class="news-cat" src="assets/art2.jpg" alt="" width="1200" height="1200">
              </section>
            </aside>
          </div>
          ${hiddenTray}${minTray}
          <footer class="plaque">
            <p class="plaque-name">◆ 自分博物館 ◆</p>
            <p>── これは、私の好きだけでできた、個人的な創作の博物館です。 ──</p>
            <span class="barcode" aria-hidden="true"></span>
          </footer>
        </div>
      </div>`;

  return `<div class="${state.filling ? "os os-fill" : "os"}"><div class="bezel">
    <header class="titlebar">
      <span class="tb-glyph" aria-hidden="true">${icon("cat")}</span>
      <p class="tb-title">自分博物館 - JIBUN MUSEUM [ Personal Creative Museum ]</p>
      <div class="tb-btns">
        <button type="button" class="tb-btn" data-act="collapse" aria-label="最小化">_</button>
        <button type="button" class="tb-btn" data-act="fill" aria-label="${state.filling ? "元の大きさ" : "最大化"}">□</button>
        <button type="button" class="tb-btn tb-x" data-act="collapse" aria-label="閉じる">×</button>
      </div>
    </header>
    <nav class="menubar" aria-label="館内メニュー">${nav}<button type="button" class="menu-help" data-act="open" data-id="help" aria-label="ヘルプ">?</button></nav>
    ${desk}
  </div>${floatWindow()}</div>`;
}

let engine = null;
const MELODY = [0, 3, 7, 10, 7, 3, 5, 7, 12, 7, 3, 0, 5, 8, 3, -2];
function freq(semi) {
  return 196 * 2 ** (semi / 12);
}
function ensureAudio(volume) {
  if (engine) return engine;
  const ctx = new AudioContext();
  const master = ctx.createGain();
  master.gain.value = volume * 0.2;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 1600;
  master.connect(filter);
  filter.connect(ctx.destination);
  engine = { ctx, master, timer: null, step: 0, alive: false };
  return engine;
}
function blip(semi, when, dur, type, peak) {
  const osc = engine.ctx.createOscillator();
  const gain = engine.ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq(semi);
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(peak, when + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + dur);
  osc.connect(gain);
  gain.connect(engine.master);
  osc.start(when);
  osc.stop(when + dur + 0.02);
}
function tick() {
  if (!engine || !engine.alive) return;
  const now = engine.ctx.currentTime + 0.05;
  const semi = MELODY[engine.step % MELODY.length];
  blip(semi, now, 0.38, "triangle", 0.45);
  if (engine.step % 4 === 0) blip(semi - 12, now, 0.62, "sine", 0.32);
  if (engine.step % 8 === 4) blip(semi + 12, now, 0.2, "square", 0.08);
  engine.step += 1;
  engine.timer = window.setTimeout(tick, 300);
}
function setVolume(volume) {
  if (!engine) return;
  engine.master.gain.setTargetAtTime(Math.min(1, Math.max(0, volume)) * 0.2, engine.ctx.currentTime, 0.04);
}
async function startLoop() {
  const current = ensureAudio(state.volume / 100);
  setVolume(state.volume / 100);
  if (current.ctx.state === "suspended") await current.ctx.resume();
  if (current.alive) return;
  current.alive = true;
  tick();
}
function stopLoop() {
  if (!engine) return;
  engine.alive = false;
  if (engine.timer != null) window.clearTimeout(engine.timer);
  engine.timer = null;
}

function openRoom(id) {
  state.collapsed = false;
  state.room = id;
  state.minimized = false;
  state.lb = null;
  state.tool = null;
  state.drag = { x: 0, y: 0 };
  render();
}

function render() {
  const app = document.getElementById("app");
  app.innerHTML = markup();
  const closeBtn = document.getElementById("room-close");
  if (closeBtn) closeBtn.focus();
}

const app = document.getElementById("app");
app.addEventListener("click", (event) => {
  const el = event.target.closest("[data-act]");
  if (!el || !app.contains(el)) return;
  const act = el.dataset.act;
  if ((act === "close-room" || act === "lb-close") && event.target !== el) return;
  if (act === "home") {
    state.room = null;
    state.minimized = false;
    state.lb = null;
    state.tool = null;
  } else if (act === "open") openRoom(el.dataset.id);
  else if (act === "hide") state.hidden = state.hidden.concat(el.dataset.id);
  else if (act === "show") state.hidden = state.hidden.filter((id) => id !== el.dataset.id);
  else if (act === "collapse") state.collapsed = true;
  else if (act === "expand") state.collapsed = false;
  else if (act === "fill") {
    state.collapsed = false;
    state.filling = !state.filling;
  } else if (act === "close-room") {
    state.room = null;
    state.lb = null;
    state.tool = null;
  } else if (act === "min-room") state.minimized = true;
  else if (act === "restore-room") state.minimized = false;
  else if (act === "lb") state.lb = el.dataset.id;
  else if (act === "lb-x" || act === "lb-close") state.lb = null;
  else if (act === "lb-prev" || act === "lb-next") {
    const index = works.findIndex((item) => item.id === state.lb);
    const next = works[index + (act === "lb-next" ? 1 : -1)];
    if (next) state.lb = next.id;
  } else if (act === "tool") state.tool = el.dataset.src;
  else if (act === "tool-back") state.tool = null;
  else if (act === "play") {
    if (state.playing) {
      stopLoop();
      state.playing = false;
    } else {
      startLoop()
        .then(() => {
          state.playing = true;
          state.audioError = false;
          render();
        })
        .catch(() => {
          state.audioError = true;
          state.playing = false;
          render();
        });
      return;
    }
  } else return;
  if (act !== "open") render();
});

app.addEventListener("input", (event) => {
  if (event.target.dataset.act !== "volume") return;
  state.volume = Number(event.target.value);
  setVolume(state.volume / 100);
});

app.addEventListener("pointerdown", (event) => {
  const bar = event.target.closest(".float-bar");
  if (!bar || event.target.closest("button")) return;
  if (window.matchMedia("(max-width: 860px)").matches) return;
  const float = bar.closest(".float");
  const startX = event.clientX;
  const startY = event.clientY;
  const baseX = state.drag.x;
  const baseY = state.drag.y;
  function move(ev) {
    state.drag.x = baseX + ev.clientX - startX;
    state.drag.y = baseY + ev.clientY - startY;
    float.style.transform = `translate(${state.drag.x}px, ${state.drag.y}px)`;
  }
  function up() {
    bar.removeEventListener("pointermove", move);
    bar.removeEventListener("pointerup", up);
  }
  bar.setPointerCapture(event.pointerId);
  bar.addEventListener("pointermove", move);
  bar.addEventListener("pointerup", up);
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !state.room) return;
  if (state.lb) state.lb = null;
  else {
    state.room = null;
    state.tool = null;
  }
  render();
});

render();

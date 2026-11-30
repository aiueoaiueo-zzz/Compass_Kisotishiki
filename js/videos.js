/*
 * YouTube動画リスト
 * 動画を追加するときは、下の配列に1件ずつ追加するだけでOKです。
 *   id    : YouTubeの動画ID（https://www.youtube.com/watch?v=XXXX の XXXX 部分）
 *   title : 表示タイトル
 *   desc  : ひとこと説明
 *   tag   : 分類（"基本" "ロール" "カード" "立ち回り" など自由）
 *   home  : true にするとトップページにも表示
 */
const VIDEOS = [
  // { id: "XXXXXXXXXXX", title: "はじめての#コンパス 基本ルール解説", desc: "ポータルキーと勝利条件を3分で解説", tag: "基本", home: true },
];

function renderVideos(container, list) {
  if (!container) return;
  if (!list.length) {
    container.innerHTML = '<p class="empty">動画は準備中です。公開までしばらくお待ちください。</p>';
    return;
  }
  container.innerHTML = "";
  for (const v of list) {
    const el = document.createElement("article");
    el.className = "video";
    el.innerHTML = `
      <div class="player" role="button" tabindex="0" aria-label="${v.title} を再生">
        <img loading="lazy" src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="">
        <span class="play" aria-hidden="true"></span>
      </div>
      <div class="meta">
        ${v.tag ? `<span class="tag">${v.tag}</span>` : ""}
        <h3>${v.title}</h3>
        ${v.desc ? `<p>${v.desc}</p>` : ""}
      </div>`;
    const player = el.querySelector(".player");
    const play = () => {
      player.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1" title="${v.title}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    };
    player.addEventListener("click", play, { once: true });
    player.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); play(); } });
    container.appendChild(el);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const home = document.getElementById("home-videos");
  if (home) renderVideos(home, VIDEOS.filter(v => v.home).slice(0, 3));

  const all = document.getElementById("all-videos");
  if (all) {
    const filters = document.getElementById("filters");
    const tags = ["すべて", ...new Set(VIDEOS.map(v => v.tag).filter(Boolean))];
    if (filters && tags.length > 2) {
      for (const t of tags) {
        const b = document.createElement("button");
        b.textContent = t;
        b.setAttribute("aria-pressed", t === "すべて");
        b.onclick = () => {
          filters.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
          renderVideos(all, t === "すべて" ? VIDEOS : VIDEOS.filter(v => v.tag === t));
        };
        filters.appendChild(b);
      }
    }
    renderVideos(all, VIDEOS);
  }
});

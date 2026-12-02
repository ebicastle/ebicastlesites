"use strict";
const byId = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
let lang = Number(params.get("lang") === "en");
let mode = Number(params.get("view") === "research");
let filter = "all";
let selectedLord = 0;
const pick = pair => pair[lang];
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
const safeUrl = value => {
  try {
    const url = new URL(value, location.href);
    if (["https:","http:"].includes(url.protocol)) return escapeHtml(url.href);
  } catch {}
  return "";
};
const sourceKeys = Object.keys(archive.sources);
const sourceLink = (id, label) => `<a href="${safeUrl(archive.sources[id][2])}">${escapeHtml(label ?? pick(archive.sources[id]))}</a>`;
const refs = keys => keys?.length ? `<div class="refs">${keys.map(id => {
  const label = escapeHtml(pick(archive.sources[id]));
  return `<a href="#ref-${id}" aria-label="${label}" title="${label}">[${sourceKeys.indexOf(id)+1}]</a>`;
}).join("")}</div>` : "";
const status = {
  fact:["確認された事実","Recorded finding"],
  theory:["解釈・諸説","Interpretation"],
  tradition:["伝承・年代に異説","Tradition / disputed date"]
};
const badge = key => key ? `<span class="badge ${key}">${pick(status[key])}</span>` : "";
const card = (entry, extra = "") => `<article class="card ${entry.status || ""}">${badge(entry.status)}<h3>${escapeHtml(pick(entry.title))}</h3><p>${escapeHtml(pick(entry.text))}</p>${refs(entry.refs)}${extra}</article>`;
const links = ids => ids.map(id => `<a href="#${id}">${escapeHtml(pick(archive.sections[id]))}</a>`).join("");
function controls(id, options, value, change) {
  const group = byId(id);
  group.replaceChildren(...options.map(([key, label]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = pick(label);
    button.setAttribute("aria-pressed", String(value === key));
    button.addEventListener("click", () => change(key));
    return button;
  }));
}
function remember() {
  const url = new URL(location.href);
  if (lang) url.searchParams.set("lang","en"); else url.searchParams.delete("lang");
  if (mode) url.searchParams.set("view","research"); else url.searchParams.delete("view");
  history.replaceState(null,"",url);
}
function renderTimeline() {
  byId("time-head").innerHTML = `<tr>${(lang ? ["Gregorian year","Japanese era","Event"] : ["西暦","和暦","できごと"]).map(label => `<th scope="col">${label}</th>`).join("")}</tr>`;
  byId("timeline").innerHTML = archive.timeline.filter(row => filter === "all" || filter === row.group).map(row => {
    const e = archive.entries[row.id];
    return `<tr><td>${escapeHtml(row.date)}</td><td>${escapeHtml(pick(row.era))}</td><td><strong>${escapeHtml(pick(e.title))}</strong> ${badge(e.status)}<p>${escapeHtml(pick(e.text))}</p>${refs(e.refs)}</td></tr>`;
  }).join("");
}
function renderLord() {
  const entry = archive.lords[selectedLord];
  byId("lord-note").innerHTML = `<h3>${escapeHtml(pick(entry.title))}</h3><p>${escapeHtml(pick(entry.text))}</p>${refs(entry.refs)}`;
  [...byId("tree").children].forEach((button,i) => button.setAttribute("aria-pressed",String(i===selectedLord)));
}
function renderQuestions() {
  byId("questions").innerHTML = archive.questions.map((item,i) => {
    const detail = item.details.map(id => archive.entries[id]);
    return `<details ${mode || i === 0 ? "open" : ""}><summary>${escapeHtml(pick(item.q))}</summary><p>${escapeHtml(pick(item.a))}</p>${mode ? `<div class="cards">${detail.map(e => card(e)).join("")}</div>` : refs([...new Set(detail.flatMap(e=>e.refs))])}</details>`;
  }).join("");
}
function render() {
  document.documentElement.lang = lang ? "en" : "ja";
  document.title = pick(["江美城アーカイブ | Ebi Castle","Ebi Castle Archive"]);
  const labels = {
    location:["鳥取県 日野郡 江府町","KOFU, TOTTORI · JAPAN"],
    "hero-title":["江美城","Ebi Castle"],
    "hero-en":["Ebi Castle","江美城"],
    intro:["日野川を見下ろす城跡に、蜂塚氏の伝承と金箔瓦の発見が重なります。年表、発掘記録、展示解説から江美城をたどります。","Overlooking the Hino River, Ebi Castle brings together the story of the Hachitsuka clan and the discovery of gold-leaf tiles. Explore its timeline, archaeology and museum exhibits."],
    explore:["歴史年表を見る","Explore the timeline"],
    "visit-link":["見学案内","Plan your visit"],
    "guide-title":["江美城を知る","Explore Ebi Castle"],
    "guide-history":["城の歴史","Castle history"],
    "guide-history-text":["西暦と和暦の年表で城の歩みをたどり、系図で蜂塚氏四代の継承を確認できます。","Follow the castle’s history in Gregorian and Japanese era dates and explore four generations of Hachitsuka succession."],
    "guide-tiles":["出土した金箔瓦","Gold-leaf tile finds"],
    "guide-tiles-text":["金箔が残る鯱瓦や鬼瓦について、発掘で確認された事実と年代をめぐる説を紹介します。","See what excavations revealed about the gilded roof ornaments and how researchers interpret their date."],
    "guide-visit":["城跡・資料館を訪ねる","Visit the ruins and museum"],
    "guide-visit-text":["江美城跡の見どころと、金箔瓦を展示する江府町歴史民俗資料館の開館案内です。","Explore the castle site and check opening days for the Kofu Town Museum of History and Folklore, where the tiles are displayed."],
    "photo-credit":["写真　江府町「上空からの江美城」","Photo: Kofu Town · Ebi Castle from above"],
    "index-title":["目次","CONTENTS"],
    "back-top":["ページの先頭へ","Back to top"]
  };
  Object.entries(labels).forEach(([id, pair]) => byId(id).textContent = pick(pair));
  byId("language").textContent = lang ? "日本語" : "EN";
  byId("language").setAttribute("aria-label", lang ? "日本語に切り替える" : "Switch to English");
  byId("nav").innerHTML = links(["history","lords","excavation","tiles","exhibit","visit"]);
  byId("index").innerHTML = links(Object.keys(archive.sections));
  Object.entries(archive.sections).forEach(([id, data]) => {
    const head = byId(id).querySelector(".section-head");
    head.querySelector("h2").textContent = data[lang];
    head.lastElementChild.textContent = data[2+lang];
  });
  controls("filters",[["all",["すべて","All"]],["history",["城の歴史","Castle history"]],["excavation",["発掘・調査","Archaeology"]]],filter,key => {
    filter=key;
    [...byId("filters").children].forEach((button,i)=>button.setAttribute("aria-pressed",String(["all","history","excavation"][i]===key)));
    renderTimeline();
  });
  renderTimeline();
  byId("tree").replaceChildren(...archive.lords.map((entry,i) => {
    const button = document.createElement("button");
    button.type="button";
    button.setAttribute("aria-controls","lord-note");
    button.innerHTML = `<span>${lang ? "Generation "+(i+1) : "第"+(i+1)+"代"}</span>${escapeHtml(pick(entry.title))}`;
    button.onclick = () => { selectedLord=i; renderLord(); };
    return button;
  }));
  renderLord();
  byId("later").innerHTML = `<p class="muted">${pick(["破線は伝承上の継承順を示します。各代の親子関係と在城期間は資料で確認できる範囲に限り記載しています。","Dashed lines show the traditional sequence of succession. Family relationships and dates are included where the sources substantiate them."])}</p>${card(archive.later)}`;
  byId("digs").innerHTML = ["west","walls","gold","report"].map(id => card(archive.entries[id], id==="report" ? `<p>${sourceLink("report",pick(["報告書の書誌・所蔵館を見る","View the report catalogue and holdings"]))}</p>` : "")).join("");
  byId("tile-cards").innerHTML = ["gold","traces","coverage","dating"].map(id=>card(archive.entries[id])).join("");
  controls("mode",[[0,["常設展示 Q&A","Exhibition Q&A"]],[1,["研究詳細","Research details"]]],mode,key => {
    mode=key;
    [...byId("mode").children].forEach((button,i)=>button.setAttribute("aria-pressed",String(i===key)));
    remember();
    renderQuestions();
  });
  renderQuestions();
  byId("visit-cards").innerHTML = card(archive.entries.site) + card(archive.entries.guide,`<p>${sourceLink("hours",pick(["最新の開館日を確認する","Check the latest opening dates"]))}</p>`);
  byId("references").innerHTML = sourceKeys.map(id=>`<li id="ref-${id}">${sourceLink(id)}</li>`).join("");
}
byId("language").onclick = () => { lang=1-lang; remember(); render(); };
render();

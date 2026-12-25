"use strict";
// 列の番号は cards.js の先頭のコメントを参照
const D = window.CARDS, PAGE = 100, $ = id => document.getElementById(id);
const S = { attrs: new Set(), k: 12, dir: -1, n: PAGE };
// 並べ替え用に、秒数(14)・弾数(15)・HP回復量(16)・ユニオンのHP回復量(17)を文字の列から取り出す
for (const r of D) for (const [k, col, u] of [[14, 8, "秒"], [15, 8, "発"], [16, 8, "回復"], [17, 10, "回復"]]) {
  const m = r[col].match("([\\d.]+)" + u);
  r[k] = m ? parseFloat(m[1]) : null;
}
// バレットガードは秒数の代わりに「特大・大・中・小」で書かれている
const GUARD = ["小", "中", "大", "特大"].map(s => "効果時間" + s);
for (const r of D) r[18] = GUARD.includes(r[8]) ? GUARD.indexOf(r[8]) : null;
// 並べ替えの列に値がない使い魔どうしは、代わりの列で並べる(倍率→HP回復量、秒数→効果時間の大小)
const ALT = { 6: 16, 9: 17, 14: 18 };
// 同じ値のときに、大きい順で比べる列
const TIE = { 6: [14], 9: [], 14: [6, 16], 15: [6], 16: [14, 17], 17: [] };
// 全角・半角、大文字・小文字、ひらがな・カタカナの違いを無視して検索する
const norm = s => s.normalize("NFKC").toLowerCase().replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 96));
const KEY = D.map(r => norm(r[0] + " " + r[4]));

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}
function cell(cls, label, main, sub) {
  const td = el("td", cls);
  td.append(el("span", "lab", label), main);
  if (sub) td.append(el("span", "sub", sub));
  return td;
}
function row(r) {
  const tr = el("tr");
  const a = el("a", "", r[0]);
  a.href = "https://gomaotsu.jp/info/detail?info_id=" + r[13];
  a.rel = "noopener"; a.target = "_blank"; a.title = "元のお知らせを開く";
  const name = el("td", "name"); name.append(a);
  const at = el("td", "at"), b = el("span", "attr", r[1]); b.dataset.a = r[1]; at.append(b);
  const pct = v => v === null ? "—" : v + "%";
  tr.append(name, at,
    cell("n", "魔力", String(r[2])), cell("n", "HP", String(r[3])),
    cell("", "ショット", r[4]), cell("", "スキル", r[5], r[8]),
    cell("n", "スキル倍率", pct(r[6]), [r[7] ? "固定" : "", r[11] ? "★6転生で" + r[11] + "%" : ""].filter(Boolean).join("・")),
    cell("n", "ユニオン倍率", pct(r[9]), r[10] === r[9] + "%" ? "" : r[10]),
    cell("n", "お知らせ日", r[12].replaceAll("-", "/")));
  return tr;
}
function render() {
  const words = norm($("q").value).split(/\s+/).filter(Boolean), ty = $("type").value, sh = $("shot").value, uni = $("uni").checked;
  const list = D.map((r, i) => i).filter(i => {
    const r = D[i];
    return (!S.attrs.size || S.attrs.has(r[1])) && (!ty || r[5] === ty) && (!sh || r[4] === sh) && (!uni || r[10]) && words.every(w => KEY[i].includes(w));
  });
  // 値のない使い魔は、昇順でも降順でも最後に置く
  const cmp = (x, y, k, dir) => {
    const a = D[x][k], b = D[y][k];
    if (a === null || b === null) return (a === null) - (b === null);
    return (a < b ? -1 : a > b ? 1 : 0) * dir;
  };
  list.sort((x, y) => {
    let c = cmp(x, y, S.k, S.dir);
    if (!c && S.k in ALT && D[x][S.k] === null) c = cmp(x, y, ALT[S.k], S.dir);
    for (const k of TIE[S.k] || []) c = c || cmp(x, y, k, -1);
    return c || y - x;
  });
  $("rows").replaceChildren(...list.slice(0, S.n).map(i => row(D[i])));
  $("hit").textContent = list.length.toLocaleString();
  $("shown").textContent = Math.min(S.n, list.length).toLocaleString();
  $("empty").hidden = list.length > 0;
  $("more").hidden = list.length <= S.n;
  $("sort").value = S.k + (S.dir < 0 ? "d" : "a");
  for (const th of document.querySelectorAll("th[data-k]")) {
    const on = +th.dataset.k === S.k, bt = th.firstElementChild;
    if (on) th.setAttribute("aria-sort", S.dir < 0 ? "descending" : "ascending"); else th.removeAttribute("aria-sort");
    bt.textContent = bt.textContent.replace(/ [▼▲]$/, "") + (on ? (S.dir < 0 ? " ▼" : " ▲") : "");
  }
}
const reset = () => { S.n = PAGE; render(); };

function options(id, col) {
  const c = new Map();
  for (const r of D) c.set(r[col], (c.get(r[col]) || 0) + 1);
  for (const [v, n] of [...c].sort((a, b) => a[0].localeCompare(b[0], "ja"))) {
    const o = el("option", "", v + "（" + n + "）"); o.value = v; $(id).append(o);
  }
}
options("type", 5); options("shot", 4);
for (const a of "火水風光闇") {
  const b = el("button", "chip", a);
  b.type = "button"; b.dataset.a = a; b.setAttribute("aria-pressed", "false");
  b.onclick = () => { S.attrs.has(a) ? S.attrs.delete(a) : S.attrs.add(a); b.setAttribute("aria-pressed", S.attrs.has(a)); reset(); };
  $("attrs").append(b);
}
$("q").oninput = $("type").onchange = $("shot").onchange = $("uni").onchange = reset;
$("sort").onchange = e => { S.k = parseInt(e.target.value); S.dir = e.target.value.endsWith("d") ? -1 : 1; reset(); };
for (const th of document.querySelectorAll("th[data-k]")) th.firstElementChild.onclick = () => {
  const k = +th.dataset.k; S.dir = S.k === k ? -S.dir : -1; S.k = k; reset();
};
$("more").onclick = () => { S.n += PAGE; render(); };
$("clear").onclick = () => {
  $("q").value = $("type").value = $("shot").value = ""; $("uni").checked = false; S.attrs.clear(); S.k = 12; S.dir = -1;
  for (const b of $("attrs").children) b.setAttribute("aria-pressed", "false");
  reset();
};
$("total").textContent = D.length.toLocaleString();
$("asof").textContent = window.CARDS_ASOF.replaceAll("-", "/");
render();

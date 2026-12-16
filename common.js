/* World Knowledge Atlas: shared helpers, header, footer, cards and the detail window */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
  const hue = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  // kind -> [short name, icon, colour, group]
  const KINDS = {
    theorem: ["Theorems", "📐", "#6bb6ff", "Mathematics"], problem: ["Open problems", "❓", "#8fa8ff", "Mathematics"], mathconcept: ["Maths ideas", "∞", "#5ee0d0", "Mathematics"], algorithm: ["Algorithms", "⚙️", "#7fd1ff", "Mathematics"],
    law: ["Laws and equations", "⚛️", "#46e08a", "Science"], element: ["Elements", "🧪", "#7cf0a0", "Science"], theory: ["Theories", "🔬", "#5fd68c", "Science"], experiment: ["Experiments", "🧫", "#9be36b", "Science"],
    invention: ["Inventions", "💡", "#ffd166", "Science"], unit: ["Units", "📏", "#b6e36b", "Science"], disease: ["Diseases", "🩺", "#ff8f8f", "Science"], discipline: ["Subjects", "🎓", "#6be3c4", "Science"],
    school: ["Schools of thought", "🏛️", "#c9a7ff", "Philosophy"], concept: ["Ideas and paradoxes", "💭", "#b28bff", "Philosophy"], ideology: ["Ideologies", "🚩", "#e48bff", "Philosophy"], religion: ["Religions", "🕊️", "#d9c4ff", "Philosophy"],
    war: ["Wars", "⚔️", "#ff7a59", "History"], battle: ["Battles", "🛡️", "#ff9466", "History"], revolution: ["Revolutions", "✊", "#ff5d73", "History"], empire: ["Empires", "👑", "#ffb36b", "History"],
    dynasty: ["Dynasties", "🏯", "#ffc46b", "History"], civilization: ["Civilizations", "🏺", "#e8a76b", "History"], period: ["Periods and eras", "⏳", "#f0c27a", "History"], treaty: ["Treaties", "📜", "#e6d3a3", "History"],
    language: ["Languages", "🗣️", "#ff6fae", "Languages"], family: ["Language families", "🌳", "#ff8fc0", "Languages"], script: ["Writing systems", "✍️", "#ffa3d0", "Languages"],
    mathematician: ["Mathematicians", "🧮", "#6bb6ff", "Thinkers"], scientist: ["Scientists", "🧑‍🔬", "#46e08a", "Thinkers"], philosopher: ["Philosophers", "🤔", "#c9a7ff", "Thinkers"],
    historian: ["Historians", "📚", "#ffb36b", "Thinkers"], inventor: ["Inventors", "🛠️", "#ffd166", "Thinkers"], linguist: ["Linguists", "🔤", "#ff6fae", "Thinkers"],
    tool: ["Tools", "🔨", "#ffb36b", "Machines"], machine: ["Machines and engines", "⚙️", "#ff9466", "Machines"], instrument: ["Scientific instruments", "🔭", "#ffd166", "Machines"], musicinstrument: ["Musical instruments", "🎻", "#ff9fd8", "Machines"],
    resource: ["Learning websites", "🌐", "#5ee0d0", "Learning"], university: ["Universities", "🏫", "#6bb6ff", "Learning"], museum: ["Museums", "🏛️", "#c9a7ff", "Learning"], library: ["Libraries", "📚", "#ffd166", "Learning"], journal: ["Academic journals", "📰", "#9be3a0", "Learning"],
    country: ["Countries", "🏳️", "#5ee0d0", "Geography"], city: ["Cities", "🏙️", "#6bb6ff", "Geography"], mountain: ["Mountains", "🏔️", "#9fb7d9", "Geography"], volcano: ["Volcanoes", "🌋", "#ff7a59", "Geography"],
    river: ["Rivers", "🏞️", "#4fb6ff", "Geography"], lake: ["Lakes", "💧", "#5ec8ff", "Geography"], island: ["Islands", "🏝️", "#46e0b0", "Geography"], desert: ["Deserts", "🏜️", "#ffc46b", "Geography"],
    sea: ["Seas and oceans", "🌊", "#3f8cff", "Geography"], natural: ["Waterfalls, glaciers and caves", "🧊", "#8fe3ff", "Geography"], park: ["National parks", "🌲", "#46e08a", "Geography"],
    species: ["Animals and plants", "🦁", "#9be36b", "Nature"], mineral: ["Minerals and rocks", "💎", "#c9a7ff", "Nature"], anatomy: ["The human body", "🫀", "#ff8f8f", "Nature"],
    planet: ["Planets and moons", "🪐", "#ffb36b", "Space"], star: ["Stars", "⭐", "#ffd166", "Space"], galaxy: ["Galaxies and nebulae", "🌌", "#b28bff", "Space"], constellation: ["Constellations", "✨", "#8fa8ff", "Space"], smallbody: ["Asteroids and comets", "☄️", "#9fb7d9", "Space"],
    sport: ["Sports", "⚽", "#46e08a", "Culture"], dish: ["Dishes and foods", "🍜", "#ffb36b", "Culture"], drink: ["Drinks", "🍵", "#c9a77f", "Culture"],
    artmovement: ["Art movements", "🎨", "#ff9fd8", "Culture"], holiday: ["Holidays and festivals", "🎉", "#ffcf5c", "Culture"]
  };
  const GROUPS = ["Mathematics", "Science", "Machines", "Nature", "Space", "Geography", "History", "Philosophy", "Languages", "Thinkers", "Learning", "Culture"];
  const GICON = { Mathematics: "📐", Science: "🔬", Philosophy: "🏛️", History: "📜", Languages: "🗣️", Thinkers: "🧠", Culture: "🎨", Machines: "⚙️", Learning: "🎓", Nature: "🌿", Space: "🪐", Geography: "🌍" };
  // what the number on an entry means, per kind: [label, unit before/after]
  const NUM = { language: ["Speakers", " speakers"], country: ["Population", " people"], city: ["Population", " people"], mountain: ["Height", " m"], volcano: ["Height", " m"], river: ["Length", " km"], lake: ["Area", " km²"], island: ["Area", " km²"], desert: ["Area", " km²"], sea: ["Area", " km²"], park: ["Area", " km²"] };
  const numTxt = (k, v) => NUM[k] ? (NUM[k][1].includes("people") || NUM[k][1].includes("speakers") ? fmtN(v) : Math.round(v).toLocaleString("en")) + NUM[k][1] : "";
  const flag = cc => /^[A-Z]{2}$/.test(cc || "") ? String.fromCodePoint(...[...cc].map(ch => 127397 + ch.charCodeAt(0))) : "";
  const commons = (f, w) => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(String(f).replace(/^~/, "")) + "?width=" + (w || 360);
  const fmtN = n => n >= 1e9 ? (n / 1e9).toFixed(1).replace(/\.0$/, "") + " billion" : n >= 1e6 ? (n / 1e6).toFixed(1).replace(/\.0$/, "") + " million" : n >= 1e3 ? Math.round(n / 1e3) + " thousand" : String(n);
  const yearTxt = y => y < 0 ? -y + " BC" : String(y);
  // "list of ..." values (from "part of") are Wikipedia lists, not real fields: hide them
  const clean = s => (s || "").split("|").filter(v => v && !/^list of /i.test(v)).join("|");
  const first = s => clean(s).split("|")[0];
  // item: [name, qid, year, picture, enwiki, languages, extra (formula / atomic number / code), number (speakers), country or region, field, field1, field2, ...]
  const isMath = s => typeof s === "string" && s.startsWith("<math");
  // formulas are already cleaned to maths tags when the data is built; this makes sure nothing else gets in
  function mathHtml(s, block) {
    if (!isMath(s)) return "";
    const ok = /^(math|mrow|mi|mn|mo|msup|msub|msubsup|mfrac|msqrt|mroot|mstyle|mtext|mspace|mover|munder|munderover|mtable|mtr|mtd|mpadded|mphantom|menclose|mfenced)$/i;
    const clean = s.replace(/<(\/?)([a-zA-Z]+)([^>]*?)(\/?)>/g, (m, c, n, a, sc) => ok.test(n) ? `<${c}${n.toLowerCase()}${!c && /mathvariant="[a-z-]+"/.test(a) ? " " + a.match(/mathvariant="[a-z-]+"/)[0] : ""}${sc}>` : "");
    return block ? clean.replace(/^<math/, '<math display="block"') : clean;
  }
  const wikiUrl = x => x[4] ? "https://en.wikipedia.org/wiki/" + encodeURIComponent(x[4].replace(/ /g, "_")) : "https://www.wikidata.org/wiki/Q" + x[1];
  function links(k, x) {
    const g = (KINDS[k] || [])[3], q = encodeURIComponent(x[0]);
    const L = [[wikiUrl(x), x[4] ? "📖 Wikipedia" : "🗂️ Wikidata"]]; if (x[4]) L.push(["https://www.wikidata.org/wiki/Q" + x[1], "🗂️ Wikidata"]);
    if (g === "Mathematics" || k === "law" || k === "mathematician") { L.push(["https://mathworld.wolfram.com/search/?query=" + q, "∑ MathWorld"]); L.push(["https://www.khanacademy.org/search?page_search_query=" + q, "🎓 Khan Academy"]); }
    if (k === "theorem" || k === "problem") L.push(["https://proofwiki.org/w/index.php?search=" + q, "✔️ ProofWiki"]);
    if (k === "mathematician") L.push(["https://mathshistory.st-andrews.ac.uk/Search/?query=" + q, "📜 MacTutor"]);
    if (g === "Philosophy" || k === "philosopher") { L.push(["https://plato.stanford.edu/search/searcher.py?query=" + q, "🏛️ Stanford Encyclopedia"]); L.push(["https://iep.utm.edu/?s=" + q, "📘 Internet Encyclopedia"]); }
    if (g === "History" || k === "historian" || k === "inventor" || k === "scientist" || k === "invention" || k === "artmovement" || k === "religion") L.push(["https://www.britannica.com/search?query=" + q, "🅱️ Britannica"]);
    if (k === "element" && x[6]) { L.push(["https://pubchem.ncbi.nlm.nih.gov/element/" + encodeURIComponent(x[6]), "🧪 PubChem"]); L.push(["https://www.rsc.org/periodic-table/element/" + encodeURIComponent(x[6]) + "/" + encodeURIComponent(x[0].toLowerCase()), "⚗️ Royal Society of Chemistry"]); }
    if (k === "language" && x[6]) { L.push(["https://www.ethnologue.com/language/" + encodeURIComponent(x[6]) + "/", "🌐 Ethnologue"]); L.push(["https://glottolog.org/glottolog?iso=" + encodeURIComponent(x[6]), "🌳 Glottolog"]); }
    if (/^https?:\/\//.test(x[6] || "")) L.unshift([x[6], "🌐 Official website"]);
    if (KINDS[k] && KINDS[k][3] === "Machines") L.push(["https://www.britannica.com/search?query=" + q, "🅱️ Britannica"]);
    if (k === "language" || k === "script" || k === "family") L.push(["https://www.omniglot.com/search.php?q=" + q, "✍️ Omniglot"]);
    if (g === "Science" && k !== "element") L.push(["https://www.khanacademy.org/search?page_search_query=" + q, "🎓 Khan Academy"]);
    return [...new Map(L.map(l => [l[1], l])).values()].map(([u, t]) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("");
  }
  const T = () => (typeof EDU_TYPES !== "undefined" ? EDU_TYPES : {});
  function cover(k, x, big) {
    const K = KINDS[k];
    if (k === "element" && x[6]) return `<span class="cover elem" style="--h:${hue(x[9] || x[0])}"><small class="an">${esc(x[6])}</small><b class="sym">${esc(first(x[10]) || x[0].slice(0, 2))}</b><span class="en">${esc(x[0])}</span></span>`;
    if (k === "country" && flag(x[6])) return `<span class="cover elem" style="--h:${hue(x[0])}"><b class="sym flagc">${flag(x[6])}</b><span class="en">${esc(x[0])}</span></span>`;
    if (isMath(x[6])) return `<span class="cover fcover" style="--h:${hue(x[0])}"><span class="fm">${mathHtml(x[6], true)}</span><b>${esc(x[0])}</b></span>`;
    return `<span class="cover" style="--h:${hue(x[0])}"><span>${K[1]}</span><b>${esc(x[0])}</b><small>${esc(first(x[9]) || K[0])}</small></span>`;
  }
  function card(k, x, rank) {
    const K = KINDS[k], info = T()[k] || {}, person = info.person;
    const showPic = x[3] && !(k === "element");
    const pic = showPic ? `<img src="${commons(x[3])}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">` : "";
    const meta = [first(x[10]), first(x[9]), first(x[8]), NUM[k] && x[7] ? numTxt(k, x[7]) : ""].filter((v, i, a) => v && a.indexOf(v) === i).slice(0, 2).map(esc).join(" · ");
    return `<article class="card k-${k}${person ? " person" : ""}${isMath(x[6]) ? " hasf" : ""}" data-k="${k}" data-q="${x[1]}" tabindex="0" role="button" aria-label="${esc(x[0])}: more details">
      <div class="pic">${cover(k, x)}${pic}${isMath(x[6]) && pic ? `<span class="fbadge">${mathHtml(x[6])}</span>` : ""}
        ${rank ? `<span class="rank">#${rank}</span>` : ""}${x[2] ? `<span class="yr">${yearTxt(x[2])}</span>` : ""}</div>
      <div class="body"><h3>${esc(x[0])}</h3><p class="meta">${meta || "&nbsp;"}</p></div></article>`;
  }
  // a short explanation from Wikipedia, loaded when the window opens
  const sumCache = {};
  function summary(title) {
    if (!title) return Promise.resolve(null);
    return sumCache[title] || (sumCache[title] = fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(title.replace(/ /g, "_")), { headers: { Accept: "application/json" } })
      .then(r => r.ok ? r.json() : null).catch(() => null));
  }
  function detail(k, x) {
    const info = T()[k] || { f: [] }, K = KINDS[k];
    const chips = (label, val, field) => clean(val) ? `<div class="drow"><span>${esc(label)}</span><div>${clean(val).split("|").map(v => `<a class="dchip" href="browse.html?kind=${k}&by=${encodeURIComponent(field)}&v=${encodeURIComponent(v)}">${esc(v)}</a>`).join("")}</div></div>` : "";
    const rows = (info.f || []).map((f, i) => chips(f, x[10 + i], f)).join("") + ((info.f || []).includes("Field") ? "" : chips(k === "language" || k === "family" ? "Family" : "Field", x[9], "Field")) + chips(info.person ? "Country" : "Place", x[8], "Place") +
      (x[2] ? `<div class="drow"><span>${info.person ? "Born" : "Year"}</span><div><a class="dchip" href="browse.html?kind=${k}&by=Century&v=${Math.floor(x[2] / 100) * 100}">${yearTxt(x[2])}</a></div></div>` : "") +
      (k === "element" && x[6] ? `<div class="drow"><span>Atomic number</span><div><b>${esc(x[6])}</b></div></div>` : "") +
      (NUM[k] && x[7] ? `<div class="drow"><span>${NUM[k][0]}</span><div><b>${numTxt(k, x[7])}</b></div></div>` : "") +
      ((k === "language" || k === "script") && x[6] ? `<div class="drow"><span>${k === "language" ? "ISO 639-3" : "ISO 15924"}</span><div><code>${esc(x[6])}</code></div></div>` : "") +
      `<div class="drow"><span>Fame</span><div>Wikipedia articles in <b>${x[5]}</b> languages</div></div>`;
    let m = document.getElementById("dmodal");
    if (!m) { document.body.insertAdjacentHTML("beforeend", `<div id="dmodal" class="dmodal" hidden role="dialog" aria-modal="true"><div class="dpanel"><button type="button" class="dclose" aria-label="Close">×</button><div id="dbody"></div></div></div>`); m = document.getElementById("dmodal");
      m.addEventListener("click", e => { if (e.target === m || e.target.closest(".dclose")) close(); }); document.addEventListener("keydown", e => { if (e.key === "Escape" && !m.hidden) close(); }); }
    const pic = x[3] && k !== "element" ? `<img src="${commons(x[3], 640)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">` : "";
    document.getElementById("dbody").innerHTML = `<div class="dgrid${info.person ? " dperson" : ""}"><div class="dpic">${cover(k, x, 1)}${pic}</div>
      <div><p class="kicker">${K[1]} ${esc(info.n || K[0])}</p><h2>${esc(x[0])}</h2>
      ${isMath(x[6]) ? `<div class="dformula">${mathHtml(x[6], true)}</div>` : ""}
      <div class="dabout" id="dabout">${x[4] ? `<p class="muted">Loading a short explanation…</p>` : ""}</div>
      ${rows}<div class="links">${links(k, x)}</div>
      ${x[3] ? `<p class="muted" style="font-size:11.5px;margin-top:10px">Picture: <a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(x[3].replace(/^~/, ""))}" target="_blank" rel="noopener">${esc(x[3].replace(/^~/, ""))}</a> (Wikimedia Commons, free licence)</p>` : ""}
      <p class="muted" style="font-size:11.5px">Facts from <a href="https://www.wikidata.org/wiki/Q${x[1]}" target="_blank" rel="noopener">Wikidata Q${x[1]}</a>${x[4] ? ` and the explanation from <a href="${wikiUrl(x)}" target="_blank" rel="noopener">Wikipedia</a> (CC BY-SA)` : ""}; check the sources for anything important.</p></div></div>`;
    m.hidden = false; document.body.classList.add("modal-open"); window.dispatchEvent(new CustomEvent("atlas:detail", { detail: { k, x } }));
    if (window.WIKITEXT && x[4]) WIKITEXT.render(document.getElementById("dabout"), k, x[1], wikiUrl(x), x[4], () => document.querySelector("#dbody h2").textContent === nm(x)); else summary(x[4]).then(s => { const d = document.getElementById("dabout"); if (!d || document.querySelector("#dbody h2").textContent !== x[0]) return;
      d.innerHTML = s && s.extract ? `<p>${esc(s.extract)}</p><a class="more" href="${wikiUrl(x)}" target="_blank" rel="noopener">Read the full article →</a>` : ""; });
    function close() { m.hidden = true; document.body.classList.remove("modal-open"); }
  }
  // load a kind's full list once (data-<kind>.js), then open any of its entries
  const loading = {};
  const loadKind = k => loading[k] || (loading[k] = new Promise(ok => { const full = (window.EDU || {})[k]; if (full && full.length > 14) return ok();
    const s = document.createElement("script"); s.src = "data-" + k + ".js"; s.onload = ok; s.onerror = ok; document.head.appendChild(s); }));
  async function open(k, q) {
    let x = ((window.EDU || {})[k] || []).find(i => String(i[1]) === String(q));
    if (!x) { document.body.style.cursor = "progress"; await loadKind(k); document.body.style.cursor = ""; x = ((window.EDU || {})[k] || []).find(i => String(i[1]) === String(q)); }
    if (x) detail(k, x); else window.open("https://www.wikidata.org/wiki/Q" + q, "_blank", "noopener");
  }
  async function surprise() {
    const T0 = T(), ks = Object.keys(KINDS).filter(k => T0[k]); const k = ks[Math.floor(Math.random() * ks.length)];
    await loadKind(k); const L = (window.EDU || {})[k] || []; if (L.length) detail(k, L[Math.floor(Math.random() * Math.min(L.length, 1500))]);
  }
  document.addEventListener("click", e => { const s = e.target.closest("[data-surprise]"); if (s) { e.preventDefault(); surprise(); return; }
    const c = e.target.closest("[data-q][data-k]"); if (!c || e.target.closest("a")) return; open(c.dataset.k, c.dataset.q); });
  document.addEventListener("keydown", e => { if (e.key !== "Enter") return; const c = e.target.closest && e.target.closest("[data-q][data-k]"); if (c) c.click(); });
  window.MA = { NUM, numTxt, flag, clean, esc, hue, KINDS, GROUPS, GICON, card, detail, commons, fmtN, first, yearTxt, open, loadKind, surprise, mathHtml, isMath };

  const page = document.body.dataset.page;
  const EXTRA = [["onthisday.html", "📆 On this day", "onthisday"], ["compare.html", "⚖️ Compare", "compare"], ["flashcards.html", "🃏 Flashcards", "flashcards"], ["countries.html", "🌍 By country", "countries"], ["globe.html", "🌍 World explorer", "globe"], ["learn-online.html", "🌐 Learn online", "online"], ["formulas.html", "∑ Formula sheet", "formulas"], ["elements.html", "🧪 Periodic table", "elements"], ["metric.html", "📏 Metric system", "metric"], ["timeline.html", "⏳ History timeline", "timeline"], ["quiz.html", "❓ Quizzes", "quiz"]];
  document.body.insertAdjacentHTML("afterbegin", `<header class="site"><a class="logo" href="index.html"><img src="logo.svg" alt="" width="40" height="40"> WORLD KNOWLEDGE <b>ATLAS</b></a>
    <nav><a class="nav-link${page === "home" ? " on" : ""}" href="index.html">Home</a>
      <span class="nav-g"><a class="nav-link${KINDS[page] ? " on" : ""}" href="index.html#groups">📚 Subjects</a><span class="nav-menu mega">${GROUPS.map(g => `<div><a class="mg" href="index.html#g-${g}">${GICON[g]} ${g}</a>${Object.entries(KINDS).filter(([, v]) => v[3] === g).map(([k, v]) => `<a href="browse.html?kind=${k}">${v[0]}</a>`).join("")}</div>`).join("")}</span></span>
      <span class="nav-g"><a class="nav-link nav-disc${EXTRA.some(e => e[2] === page) ? " on" : ""}" href="formulas.html">✨ Learn</a><span class="nav-menu">${EXTRA.map(e => `<a href="${e[0]}">${e[1]}</a>`).join("")}<a href="#" data-surprise>🎲 Surprise me</a></span></span>
      <a class="nav-link${page === "about" ? " on" : ""}" href="about.html">About</a></nav>
    <button type="button" class="surprise" data-surprise title="Open a random entry">🎲 <span>Surprise me</span></button></header>`);
  document.body.insertAdjacentHTML("beforeend", `<button type="button" class="totop" id="totop" aria-label="Back to top" hidden>↑</button>`);
  const tt = document.getElementById("totop"); tt.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" }); window.addEventListener("scroll", () => { tt.hidden = window.scrollY < 900; }, { passive: true });
  document.body.insertAdjacentHTML("beforeend", `<footer class="site"><div class="fgrid">
    <div><a class="logo" href="index.html"><img src="logo.svg" alt="" width="40" height="40"> WORLD KNOWLEDGE <b>ATLAS</b></a><p>A free guide to the world's theorems, laws, elements, ideas, languages, history and the people behind them.</p></div>
    ${["Mathematics", "Science", "Machines", "History"].map(g => `<div><h4>${g}</h4>${Object.entries(KINDS).filter(([, v]) => v[3] === g).map(([k, v]) => `<a href="browse.html?kind=${k}">${v[0]}</a>`).join("")}</div>`).join("")}
    <div><h4>Ideas, languages, people and learning</h4>${Object.entries(KINDS).filter(([, v]) => ["Philosophy", "Languages", "Thinkers", "Learning", "Culture"].includes(v[3])).map(([k, v]) => `<a href="browse.html?kind=${k}">${v[0]}</a>`).join("")}</div>
    <div><h4>Learn</h4>${EXTRA.map(e => `<a href="${e[0]}">${e[1].replace(/^\S+ /, "")}</a>`).join("")}<a href="about.html">About</a><a href="contact.html">Contact</a><a href="privacy.html">Privacy Policy</a><a href="https://world-media-atlas.vercel.app" target="_blank" rel="noopener">World Media Atlas</a><a href="https://world-car-atlas.vercel.app" target="_blank" rel="noopener">World Car Atlas</a><a href="https://www.worldmoneyatlas.com" target="_blank" rel="noopener">World Money Atlas</a></div></div>
    <p class="legal">Facts from Wikidata (CC0); short explanations from Wikipedia (CC BY-SA). Pictures from Wikimedia Commons under their authors' free licences. This site may contain mistakes: check anything important in the linked sources.</p></footer>`);
})();

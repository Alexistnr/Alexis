/* Moteur d'affichage du portfolio : aucune modification nécessaire ici.
   Chaque page HTML indique son nom dans <body data-page="...">.
   Les contenus se trouvent dans js/data.js. */
(function () {
  "use strict";

  const D = PORTFOLIO;
  const PAGE = document.body.dataset.page || "accueil";

  /* ---------- Utilitaires ---------- */
  const esc = (s) => String(s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const isEmpty = (x) => x == null || (typeof x === "string" && x.trim() === "") || (Array.isArray(x) && x.length === 0);
  const TODO = '<span class="todo">À compléter</span>';
  const val = (x) => (isEmpty(x) ? TODO : esc(x));
  const para = (x) => (isEmpty(x) ? `<p>${TODO}</p>` : esc(x).split(/\n+/).map((p) => `<p>${p}</p>`).join(""));
  const list = (arr) => (isEmpty(arr) ? `<p>${TODO}</p>` : `<ul class="list">${arr.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`);
  const inline = (arr) => (isEmpty(arr) ? TODO : arr.map(esc).join(", "));
  const link = (url, label) => (isEmpty(url) ? TODO : `<a href="${esc(url)}"${/^https?:|\.pdf$/i.test(url) ? ` target="_blank" rel="noopener"` : ""}>${esc(label || url)}</a>`);
  const plural = (n, w) => `${n} ${w}${n > 1 ? "s" : ""}`;

  /* ---------- Données dérivées ---------- */
  const blocs = D.blocs.filter((b) => b.afficher !== false);
  const allComp = () => blocs.flatMap((b) => b.competences.map((c) => ({ ...c, bloc: b })));
  const comp = (code) => allComp().find((c) => c.code === code);
  const anchor = (code) => code.toLowerCase().replace(/\./g, "-");          // B1.2 -> b1-2
  const compHref = (code) => `competences.html#${anchor(code)}`;
  const projetName = (p, i) => (isEmpty(p.titre) ? `Atelier AP ${i + 1}` : p.titre);
  const tutoName = (t, i) => (isEmpty(t.titre) ? `Tuto ${i + 1}` : t.titre);
  const missionName = (m, j) => (isEmpty(m.titre) ? `Mission ${j + 1}` : m.titre);
  const missionId = (s, j) => `${s.id}-m${j + 1}`;
  const stageCodes = (s) => [...new Set(s.missions.flatMap((m) => m.competences || []))];

  const tags = (codes) => {
    const shown = (codes || []).filter((c) => comp(c));
    if (isEmpty(shown)) return `<p>${TODO}</p>`;
    return `<div class="tags">${shown.map((code) => {
      const c = comp(code);
      return `<a class="tag ${c.bloc.id}" href="${compHref(code)}" title="${esc(c.titre)}">${esc(code)}</a>`;
    }).join("")}</div>`;
  };

  /* Toutes les preuves : réalisations, missions de stage, tutos et veille */
  function sources() {
    const out = [];
    D.projets.forEach((p, i) => out.push({ type: "AP", k: `AP ${i + 1}`, label: projetName(p, i), sub: p.periode, href: `realisations.html#${p.id}`, codes: p.competences || [], preuves: p.preuves || {}, did: p.realisations }));
    D.stages.forEach((s) => s.missions.forEach((m, j) => out.push({ type: "Stage", k: s.titre, label: missionName(m, j), sub: isEmpty(s.entreprise.nom) ? s.titre : `${s.titre} · ${s.entreprise.nom}`, href: `stages.html#${missionId(s, j)}`, codes: m.competences || [], preuves: m.preuves || {}, did: m.realisations })));
    D.tutos.forEach((t, i) => out.push({ type: "Tuto", k: "Tuto", label: tutoName(t, i), sub: "production personnelle", href: `tuto.html?id=${encodeURIComponent(t.id)}`, codes: t.competences || [], preuves: t.preuves || {}, did: [] }));
    const v = D.veille;
    if (!isEmpty(v.sujet)) out.push({ type: "Veille", k: "Veille", label: v.sujet, sub: "veille technologique", href: "veille.html", codes: v.competences || [], preuves: v.preuves || {}, did: [] });
    return out;
  }
  const evidence = (code) => sources().filter((e) => e.codes.includes(code)).map((e) => ({ ...e, why: e.preuves[code] }));

  const sec = (title, body, id) => `<section class="sec"${id ? ` id="${id}"` : ""}><h2>${title}</h2>${body}</section>`;
  const pageHead = (title, sub) => `<header class="page-head"><h1>${title}</h1>${sub ? `<p class="lede">${sub}</p>` : ""}</header>`;

  /* ---------- En-tête, navigation et pied de page communs ---------- */
  const NAV = [
    ["accueil", "index.html", "Accueil"],
    ["competences", "competences.html", "Compétences"],
    ["realisations", "realisations.html", "Réalisations"],
    ["stages", "stages.html", "Stages"],
    ["tutos", "tutos.html", "Tutos"],
    ["veille", "veille.html", "Veille"]
  ];

  function chrome() {
    const current = PAGE === "tuto" ? "tutos" : PAGE;
    const name = isEmpty(D.profil.nom) ? "Portfolio BTS SIO" : D.profil.nom;
    document.getElementById("top").innerHTML = `
      <a href="index.html" class="brand">${esc(name)}<small>Portfolio BTS SIO · option SISR</small></a>
      <button class="menu-btn" id="menu-btn" aria-expanded="false" aria-controls="site-nav">Menu</button>
      <nav class="site-nav" id="site-nav" aria-label="Navigation principale"><ul>
        ${NAV.map(([k, h, l]) => `<li><a href="${h}"${k === current ? ' aria-current="page"' : ""}>${l}</a></li>`).join("")}
      </ul></nav>`;
    document.getElementById("foot").innerHTML = `${esc(name)} · Portfolio BTS SIO option SISR · en construction`;
    const btn = document.getElementById("menu-btn"), nav = document.getElementById("site-nav");
    btn.addEventListener("click", () => btn.setAttribute("aria-expanded", String(nav.classList.toggle("open"))));
  }

  /* Sommaire « Sur cette page » dans la colonne de gauche */
  function onThisPage(items) {
    const el = document.getElementById("toc");
    if (!el) return;
    if (isEmpty(items)) { el.remove(); document.querySelector(".layout").classList.add("single"); return; }
    el.innerHTML = `<p class="toc-title">Sur cette page</p><ol>${items.map(([id, label, sub]) =>
      `<li${sub ? ' class="sub"' : ""}><a href="#${id}">${esc(label)}</a></li>`).join("")}</ol>`;
  }

  /* ---------- Accueil ---------- */
  function progress() {
    const comps = allComp();
    const v = D.veille;
    const vf = [v.sujet, v.pourquoi, v.outils, v.methode, v.decouvertes, v.synthese];
    return [
      ["Compétences expliquées", "competences.html", comps.filter((c) => !isEmpty(c.explication)).length, comps.length],
      ["Compétences démontrées", "competences.html#synthese", comps.filter((c) => evidence(c.code).length).length, comps.length],
      ["Réalisations rédigées", "realisations.html", D.projets.filter((p) => !isEmpty(p.titre)).length, D.projets.length],
      ["Stages rédigés", "stages.html", D.stages.filter((s) => !isEmpty(s.entreprise.nom)).length, D.stages.length],
      ["Tutos publiés", "tutos.html", D.tutos.filter((t) => !isEmpty(t.titre)).length, D.tutos.length],
      ["Rubriques de veille remplies", "veille.html", vf.filter((f) => !isEmpty(f)).length, vf.length]
    ];
  }

  function pageAccueil() {
    const p = D.profil;
    const meta = [p.annee, p.session, p.etablissement].filter((x) => !isEmpty(x)).map(esc).join(" · ");
    const sections = [
      ["competences.html", "Compétences", "Les compétences expliquées avec mes mots, les réalisations et stages qui les démontrent, et le tableau de synthèse."],
      ["realisations.html", "Réalisations", "Les ateliers de professionnalisation : ce que j'y ai fait, les outils et les livrables."],
      ["stages.html", "Stages", "L'entreprise, son service informatique et mes missions."],
      ["tutos.html", "Tutos", "Des procédures que j'ai écrites et testées moi-même."],
      ["veille.html", "Veille", "Mon sujet, pourquoi je l'ai choisi, mes outils, ma méthode et ce que j'ai trouvé."]
    ];
    return `
      <header class="intro page-head${isEmpty(p.photo) ? "" : " has-photo"}">
        ${isEmpty(p.photo) ? "" : `<img class="avatar" src="${esc(p.photo)}" alt="Photo de ${esc(p.nom)}" width="200" height="299">`}
        <div class="intro-text">
        <h1>${isEmpty(p.nom) ? "Portfolio BTS SIO" : esc(p.nom)}</h1>
        <p class="meta">${meta || `BTS SIO option SISR · ${TODO}`}</p>
        <p class="lede">${isEmpty(p.presentation) ? TODO : esc(p.presentation)}</p>
        <p class="actions">
          <a class="btn primary" href="competences.html">Voir mes compétences</a>
          ${isEmpty(p.cv) ? `<span class="btn ghost" aria-disabled="true">CV ${TODO}</span>` : `<a class="btn ghost" href="${esc(p.cv)}" target="_blank" rel="noopener">Télécharger mon CV</a>`}
        </p>
        </div>
      </header>

      <section class="patch" aria-labelledby="patch-title">
        <div class="patch-head">
          <h2 id="patch-title">Mes compétences, port par port</h2>
          <p>Un port plein = compétence démontrée par au moins une réalisation.</p>
        </div>
        ${blocs.map((b, i) => `
          <div class="row">
            <div class="lbl">Bloc ${i + 1}<small>${esc(b.titre.replace(/^Bloc \d – /, ""))}</small></div>
            <div class="ports">${b.competences.map((c) => {
              const n = evidence(c.code).length;
              return `<a class="port ${b.id}${n ? " on" : ""}" href="${compHref(c.code)}" title="${esc(c.code)} : ${esc(c.titre)} (${plural(n, "preuve")})" aria-label="${esc(c.code)} ${esc(c.titre)}, ${plural(n, "preuve")}">${esc(c.code)}</a>`;
            }).join("")}</div>
          </div>`).join("")}
        <div class="legend"><span><i class="f"></i>démontrée</span><span><i></i>pas encore reliée à une réalisation</span></div>
      </section>

      ${sec("Où en est ce portfolio", `
        <ul class="progress">${progress().map(([l, h, d, t]) => `
          <li><a href="${h}">${l}</a><span class="count">${d} / ${t}</span><span class="bar" role="img" aria-label="${d} sur ${t}"><span style="width:${t ? (d / t) * 100 : 0}%"></span></span></li>`).join("")}
        </ul>`)}

      ${sec("Ce que vous trouverez ici", `<ul class="go">${sections.map(([h, t, d]) => `<li><a href="${h}">${t}</a><p>${d}</p></li>`).join("")}</ul>`)}

      ${sec("Projet professionnel", para(p.projetPro))}

      ${sec("Contact", `
        <dl class="kv">
          <dt>E-mail</dt><dd>${isEmpty(p.email) ? TODO : `<a href="mailto:${esc(p.email)}">${esc(p.email)}</a>`}</dd>
          <dt>LinkedIn</dt><dd>${link(p.linkedin)}</dd>
          <dt>GitHub</dt><dd>${link(p.github)}</dd>
        </dl>`, "contact")}`;
  }

  /* ---------- Compétences (toutes sur une page) ---------- */
  function pageCompetences() {
    onThisPage([...allComp().map((c) => [anchor(c.code), `${c.code} ${c.titre}`]), ["synthese", "Tableau de synthèse"]]);
    return `
      ${pageHead("Compétences", "Les compétences du BTS SIO, expliquées avec mes mots, et les réalisations, stages et tutos où je les ai mises en œuvre.")}
      ${blocs.map((b) => `
        ${blocs.length > 1 ? `<p class="bloc-title">${esc(b.titre)}</p>` : ""}
        ${b.competences.map((c) => {
          const ev = evidence(c.code);
          return `<section class="sec comp" id="${anchor(c.code)}">
            <p class="comp-code"><span class="tag ${b.id}">${esc(c.code)}</span></p>
            <h2>${esc(c.titre)}</h2>
            <h3>Avec mes mots</h3>${para(c.explication)}
            ${isEmpty(c.sousCompetences) ? "" : `<details class="ref"><summary>Ce que le référentiel attend (${plural(c.sousCompetences.length, "critère")})</summary>${list(c.sousCompetences)}</details>`}
            <h3>Où je l'ai mise en œuvre</h3>
            ${ev.length === 0 ? `<p class="empty">Aucune réalisation, mission de stage ou tuto n'est encore reliée à cette compétence.</p>`
              : `<p class="ev-count">${plural(ev.length, "preuve")} : ${["AP", "Stage", "Tuto", "Veille"].map((t) => [t, ev.filter((e) => e.type === t).length]).filter(([, n]) => n).map(([t, n]) => `${n} ${t === "AP" ? "AP" : t.toLowerCase() + (n > 1 ? "s" : "")}`).join(", ")}</p>
                <ul class="evidence">${ev.map((e) => `<li><span class="kind ${e.type.toLowerCase()}">${esc(e.type)}</span><span class="ev-body"><a href="${e.href}">${esc(e.label)}</a>${isEmpty(e.sub) ? "" : `<span class="sub">${esc(e.sub)}</span>`}${!isEmpty(e.why) ? `<span class="did">${esc(e.why)}</span>` : isEmpty(e.did) ? "" : `<span class="did">${e.did.slice(0, 2).map(esc).join(" · ")}${e.did.length > 2 ? " …" : ""}</span>`}</span></li>`).join("")}</ul>`}
          </section>`;
        }).join("")}`).join("")}

      <section class="sec" id="synthese"><h2>Tableau de synthèse</h2>
        <p>Chaque ligne est une réalisation. Un point indique une compétence démontrée ; le détail est sur la page de la réalisation.</p>
        <div class="table-wrap"><table class="synth">
          <thead><tr><th scope="col">Réalisation</th>${allComp().map((c) => `<th scope="col" class="c"><a class="tag ${c.bloc.id}" href="#${anchor(c.code)}" title="${esc(c.titre)}">${esc(c.code)}</a></th>`).join("")}</tr></thead>
          <tbody>${["AP", "Stage", "Tuto", "Veille"].map((type) => {
            const rows = sources().filter((r) => r.type === type);
            if (!rows.length) return "";
            return `<tr class="grp"><td colspan="${allComp().length + 1}">${{ AP: "Ateliers de professionnalisation", Stage: "Missions de stage", Tuto: "Tutos", Veille: "Veille technologique" }[type]}</td></tr>
            ${rows.map((r) => `<tr>
              <th scope="row"><a href="${r.href}">${esc(r.label)}</a>${isEmpty(r.sub) ? "" : `<span class="sub">${esc(r.sub)}</span>`}</th>
              ${allComp().map((c) => (r.codes.includes(c.code)
                ? `<td class="c"><span class="dot on" role="img" aria-label="${esc(c.code)} démontrée"></span></td>`
                : `<td class="c"><span class="dot off" role="img" aria-label="${esc(c.code)} non reliée"></span></td>`)).join("")}
            </tr>`).join("")}`;
          }).join("")}
          </tbody>
          <tfoot><tr><th scope="row">Total</th>${allComp().map((c) => `<td class="c">${evidence(c.code).length}</td>`).join("")}</tr></tfoot>
        </table></div>
        <div class="legend"><span><span class="dot on"></span>la réalisation démontre la compétence</span><span><span class="dot off"></span>pas encore reliée</span></div>
      </section>`;
  }

  /* ---------- Réalisations (AP) ---------- */
  function pageRealisations() {
    onThisPage(D.projets.map((p, i) => [p.id, projetName(p, i)]));
    return `
      ${pageHead("Réalisations", "Les ateliers de professionnalisation (AP) réalisés en formation : le contexte, ce que j'y ai fait, les outils et les livrables.")}
      ${D.projets.map((p, i) => `
        <section class="sec item" id="${esc(p.id)}">
          <p class="k">AP ${i + 1}${isEmpty(p.periode) ? "" : " · " + esc(p.periode)}</p>
          <h2>${isEmpty(p.titre) ? `${projetName(p, i)} ${TODO}` : esc(p.titre)}</h2>
          <h3>Contexte</h3>${para(p.contexte)}
          <h3>Objectifs</h3>${list(p.objectifs)}
          <h3>Ce que j'ai réalisé</h3>${list(p.realisations)}
          <h3>Outils et technologies</h3><p>${inline(p.outils)}</p>
          <h3>Compétences démontrées</h3>${tags(p.competences)}
          <h3>Livrables</h3>${isEmpty(p.livrables) ? `<p>${TODO}</p>` : `<ul class="list">${p.livrables.map((l) => `<li>${link(l.url, l.label)}</li>`).join("")}</ul>`}
          ${isEmpty(p.captures) ? "" : `<h3>Captures</h3>${p.captures.map((img) => `<figure class="shot"><a href="${esc(img.src)}" target="_blank" rel="noopener"><img src="${esc(img.src)}" alt="${esc(img.alt)}" loading="lazy"></a><figcaption>${esc(img.legende || img.alt)} · cliquer pour agrandir</figcaption></figure>`).join("")}`}
          ${p.schema ? `<h3>Schéma du réseau</h3>${p.schema.src
            ? `<figure class="shot"><a href="${esc(p.schema.src)}" target="_blank" rel="noopener"><img src="${esc(p.schema.src)}" alt="${esc(p.schema.alt)}" loading="lazy"></a><figcaption>${esc(p.schema.legende || "Schéma du réseau")} · cliquer pour agrandir</figcaption></figure>`
            : `<pre class="schema" aria-label="${esc(p.schema.alt)}"><code>${esc(p.schema.texte)}</code></pre>`}` : ""}
        </section>`).join("")}`;
  }

  /* ---------- Stages ---------- */
  function pageStages() {
    onThisPage(D.stages.flatMap((s) => [[s.id, s.titre], ...s.missions.map((m, j) => [missionId(s, j), missionName(m, j), true])]));
    return `
      ${pageHead("Stages", "Mes périodes de formation en entreprise : l'entreprise, son service informatique, les missions que j'y ai réalisées et mon bilan.")}
      ${D.stages.map((s) => {
        const e = s.entreprise, si = s.serviceInfo;
        return `
        <section class="sec item" id="${esc(s.id)}">
          <p class="k">${isEmpty(s.periode) ? "Période à préciser" : esc(s.periode)}${isEmpty(s.duree) ? "" : " · " + esc(s.duree)}</p>
          <h2>${esc(s.titre)} · ${isEmpty(e.nom) ? "Entreprise à renseigner" : esc(e.nom)}</h2>
          <h3>L'entreprise</h3>
          <dl class="kv">
            <dt>Nom</dt><dd>${val(e.nom)}</dd>
            <dt>Secteur d'activité</dt><dd>${val(e.secteur)}</dd>
            <dt>Localisation</dt><dd>${val(e.localisation)}</dd>
            <dt>Taille</dt><dd>${val(e.taille)}</dd>
            <dt>Site web</dt><dd>${link(e.site)}</dd>
          </dl>
          ${para(e.presentation)}
          <h3>Le service informatique</h3>
          <dl class="kv">
            <dt>Organisation et rôle</dt><dd>${val(si.organisation)}</dd>
            <dt>Équipe</dt><dd>${val(si.equipe)}</dd>
            <dt>Infrastructure</dt><dd>${val(si.infrastructure)}</dd>
            <dt>Outils utilisés</dt><dd>${inline(si.outils)}</dd>
          </dl>
          <h3>Missions réalisées</h3>
          ${s.missions.map((m, j) => `
            <div class="entry" id="${missionId(s, j)}">
              <p class="k">Mission ${j + 1}</p>
              <h4>${isEmpty(m.titre) ? TODO : esc(m.titre)}</h4>
              ${para(m.description)}
              <span class="label">Ce que j'ai fait</span>${list(m.realisations)}
              <span class="label">Outils</span><p>${inline(m.outils)}</p>
              <span class="label">Compétences démontrées</span>${tags(m.competences)}
            </div>`).join("")}
          <h3>Bilan</h3>${para(s.bilan)}
          ${isEmpty(s.rapport) ? "" : `<p>${link(s.rapport, "Lire le rapport de stage (PDF)")}</p>`}
        </section>`;
      }).join("")}`;
  }

  /* ---------- Tutos ---------- */
  function pageTutos() {
    return `
      ${pageHead("Tutos", "Des procédures que j'ai écrites et testées moi-même, pas à pas.")}
      <ul class="items">${D.tutos.map((t, i) => `
        <li><span class="empty">Tuto ${i + 1}</span><span><a href="tuto.html?id=${encodeURIComponent(t.id)}">${esc(tutoName(t, i))}</a>${isEmpty(t.titre) ? ` ${TODO}` : ""}<span class="sub">${isEmpty(t.objectif) ? "Objectif à préciser" : esc(t.objectif)}</span></span><span class="right">${isEmpty(t.niveau) ? "" : esc(t.niveau)}</span></li>`).join("")}
      </ul>`;
  }

  function pageTuto() {
    const id = new URLSearchParams(location.search).get("id");
    const i = D.tutos.findIndex((t) => t.id === id);
    if (i < 0) return `${pageHead("Tuto introuvable", "")}<p><a href="tutos.html">Voir la liste des tutos</a></p>`;
    const t = D.tutos[i];
    document.title = `${tutoName(t, i)} · Tutos · Portfolio BTS SIO SISR`;
    onThisPage([["objectif", "Objectif"], ["prerequis", "Prérequis"], ...t.etapes.map((s, j) => [`etape-${j + 1}`, `${j + 1}. ${isEmpty(s.titre) ? "Étape" : s.titre}`, true]), ["verification", "Vérification"]]);
    return `
      <p class="crumb"><a href="tutos.html">← Tous les tutos</a></p>
      ${pageHead(esc(tutoName(t, i)), `Niveau : ${val(t.niveau)} · Date : ${val(t.date)}${isEmpty(t.fichier) ? "" : ` · ${link(t.fichier, "version PDF")}`}`)}
      ${sec("Objectif", para(t.objectif), "objectif")}
      ${sec("Prérequis et environnement", `${list(t.prerequis)}<dl class="kv"><dt>Environnement</dt><dd>${val(t.environnement)}</dd></dl>`, "prerequis")}
      ${sec("Étapes", t.etapes.map((s, j) => `
        <h3 id="etape-${j + 1}"><span class="num">${j + 1}.</span>${isEmpty(s.titre) ? TODO : esc(s.titre)}</h3>
        ${para(s.contenu)}
        ${isEmpty(s.commande) ? "" : `<pre><code>${esc(s.commande)}</code></pre>`}
        ${(s.images || []).map((img) => `<figure class="shot"><a href="${esc(img.src)}" target="_blank" rel="noopener"><img src="${esc(img.src)}" alt="${esc(img.alt)}" loading="lazy"></a><figcaption>${esc(img.alt)} · cliquer pour agrandir</figcaption></figure>`).join("")}`).join(""))}
      ${sec("Vérifier que ça fonctionne", para(t.verification), "verification")}
      ${sec("Compétences mobilisées", tags(t.competences))}`;
  }

  /* ---------- Veille ---------- */
  function pageVeille() {
    const v = D.veille;
    const items = (v.decouvertes || []).slice().sort((a, b) => String(a.iso).localeCompare(String(b.iso)));
    onThisPage([["simple", "En une minute"], ["pourquoi", "Pourquoi ce sujet"], ["outils", "Outils"], ["methode", "Méthode"], ["frise", "Frise chronologique"], ["synthese-veille", "Synthèse"]]);
    return `
      ${pageHead(isEmpty(v.titre) ? "Veille technologique" : esc(v.titre), `Sujet : <strong>${val(v.sujet)}</strong>`)}
      ${isEmpty(v.simple) ? "" : sec("Le sujet en une minute", `<p class="simple">${esc(v.simple)}</p>`, "simple")}
      ${sec("Pourquoi ce sujet", Array.isArray(v.pourquoi) ? list(v.pourquoi) : para(v.pourquoi), "pourquoi")}
      ${sec("Outils", isEmpty(v.outils) ? `<p>${TODO}</p>` : `<dl class="kv">${v.outils.map((o) => `<dt>${val(o.nom)}</dt><dd>${val(o.usage)}</dd>`).join("")}</dl>`, "outils")}
      ${sec("Méthode", Array.isArray(v.methode) && !isEmpty(v.methode) ? `<ol class="steps">${v.methode.map((m) => `<li><strong>${esc(m.titre)}</strong><p>${esc(m.texte)}</p></li>`).join("")}</ol>` : para(v.methode), "methode")}
      ${sec("Frise chronologique des articles", isEmpty(items) ? `<p>${TODO}</p>` : `
        <p>${plural(items.length, "article")} retenu${items.length > 1 ? "s" : ""} entre ${esc(items[0].date)} et ${esc(items[items.length - 1].date)}, du plus ancien au plus récent.</p>
        <ol class="axis" aria-hidden="true" style="--n:${items.length}">${items.map((d, i) => `
          <li><a class="axis-dot" href="#art-${i + 1}" title="${esc(d.titre)}" tabindex="-1">${i + 1}</a><span class="axis-date">${esc(String(d.date).replace(/^\d+\s+/, ""))}</span></li>`).join("")}
        </ol>
        <ol class="timeline">${items.map((d, i) => {
          const y = String(d.iso).slice(0, 4);
          const first = i === 0 || String(items[i - 1].iso).slice(0, 4) !== y;
          return `${first ? `<li class="tl-year">${y}</li>` : ""}
          <li class="tl-item" id="art-${i + 1}">
            <span class="tl-num">${i + 1}</span>
            <p class="k"><time datetime="${esc(d.iso)}">${val(d.date)}</time> · ${isEmpty(d.url) ? val(d.source) : link(d.url, d.source || d.url)}</p>
            <h3>${val(d.titre)}</h3>
            ${para(d.resume)}
          </li>`;
        }).join("")}</ol>`, "frise")}
      ${sec("Synthèse", para(v.synthese), "synthese-veille")}
      ${isEmpty(v.competences) ? "" : sec("Compétence mobilisée", tags(v.competences))}`;
  }

  /* ---------- Lancement ---------- */
  const PAGES = {
    accueil: pageAccueil, competences: pageCompetences, realisations: pageRealisations,
    stages: pageStages, tutos: pageTutos, tuto: pageTuto, veille: pageVeille
  };
  chrome();
  document.getElementById("app").innerHTML = (PAGES[PAGE] || pageAccueil)();
  if (!document.getElementById("toc") || !document.getElementById("toc").innerHTML) onThisPage([]);
  if (location.hash) {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) target.scrollIntoView();
  }
})();

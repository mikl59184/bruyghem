// Moteur du jeu : écrans, énigmes, sons, sauvegarde.
{
const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const stage = $('#s'), CLE = EP.cle, IDS = Object.keys(ENIGMES);
const neuf = () => ({ v: 1, commence: false, lieu: 0, vus: {}, res: {}, ind: {}, err: {}, pieces: 5, pris: {}, chap: 0, son: true });
let S = neuf(), fit = null;
const save = () => { try { localStorage.setItem(CLE, JSON.stringify(S)); } catch (e) {} };
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const im = n => `img/${n}.webp`;
const score = () => Object.values(S.res).reduce((a, b) => a + b, 0), total = IDS.reduce((a, i) => a + ENIGMES[i].pts, 0);
const faites = () => IDS.filter(i => i in S.res).length;
const duLieu = n => IDS.filter(i => ENIGMES[i].lieu === n);
const lieuFini = n => duLieu(n).every(i => i in S.res);
const NL = LIEUX.length, NB = IDS.length, kl = n => LIEUX[n].cle || LIEUX[n].id;
const ouvert = n => n === 0 || (ouvert(n - 1) && lieuFini(n - 1) && !EP.chap.some((c, i) => i >= S.chap && c.dernier < n));

/* ---- sons (voir musique.js) ---- */
const tic = Son.tic, faux = Son.faux, bravo = Son.bravo;
const HP = () => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/>${S.son ? '<path d="M16.5 9q2 3 0 6M19 6.5q4 5.5 0 11"/>' : '<path d="M16.5 9.5l5 5M21.5 9.5l-5 5"/>'}</svg>`;
const hp = () => `<button class="hp" aria-label="${S.son ? 'Couper' : 'Activer'} le son">${HP()}</button>`;
const bascule = () => { S.son = !S.son; save(); Son.regle(S.son); if (S.son) tic(); };
stage.addEventListener('click', e => { const b = e.target.closest('.hp'); if (b) { e.stopPropagation(); bascule(); b.innerHTML = HP(); b.setAttribute('aria-label', (S.son ? 'Couper' : 'Activer') + ' le son'); } });

/* ---- outils d'affichage ---- */
const voir = (html, cls = '') => { fit = null; stage.innerHTML = `<div class="v ap ${cls}">${html}</div>`; };
// Flocons : un petit canvas posé sur les scènes d'extérieur, arrêté dès qu'on quitte l'écran.
const neige = (hote, id) => {
  const vieux = $('canvas', hote); if (vieux) vieux.remove();
  if (!EP.neige.includes(id) || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const c = document.createElement('canvas'), x = c.getContext('2d'); c.className = 'nei'; hote.append(c);
  const W = c.width = hote.clientWidth, H = c.height = hote.clientHeight, F = [...Array(46)].map(() => ({ x: Math.random() * W, y: Math.random() * H, r: .8 + Math.random() * 2, v: 14 + Math.random() * 26, p: Math.random() * 6 })); let d = 0;
  const pas = t => { if (!c.isConnected) return; const k = Math.min(.05, (t - d) / 1000 || 0); d = t; x.clearRect(0, 0, W, H); x.fillStyle = '#eef2ff'; for (const f of F) { f.y += f.v * k; f.x += Math.sin(t / 1400 + f.p) * 9 * k; if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; } x.globalAlpha = .35 + f.r * .18; x.beginPath(); x.arc(f.x, f.y, f.r, 0, 7); x.fill(); } requestAnimationFrame(pas); };
  requestAnimationFrame(pas);
};
// Cale une image 756x1344 : le bas utile (y = 1230) touche le panneau.
const caler = () => {
  const p = $('.pic'), n = $('.in'); if (!p || !n) return;
  const W = p.clientWidth, A = p.clientHeight, w = Math.max(W, A * 756 / 1230), h = w * 1344 / 756;
  n.style.cssText = `width:${w}px;height:${h}px;left:${(W - w) / 2}px;bottom:${-h * 114 / 1344}px`;
};
const px = (x, y, w, h) => `left:${x / 7.56}%;top:${y / 13.44}%;` + (w ? `width:${w / 7.56}%;height:${h / 13.44}%` : '');
addEventListener('resize', () => fit && fit());

/* ---- titre ---- */
const titre = () => {
  voir(`<img src="${im('titre')}" alt="${EP.alt}">
  <div class="h"><h1>Le Carillon<br>de Bruyghem</h1><p>${EP.sous}</p></div>
  <div class="f">${S.commence ? '<button class="b or" id="rep">Reprendre l’enquête</button>' : ''}
  
  <div class="row"><button class="b ${S.commence ? 'li' : 'or'}" id="nou">${S.commence ? 'Recommencer' : 'Commencer'}</button><button class="b li" id="son">${S.son ? 'Couper le son' : 'Activer le son'}</button></div>${/\/bruyghem\//.test(location.pathname) ? '<a class="lien" href="../">Jouer à l’épisode 1</a>' : ''}</div>`, 'ti'); Son.theme('titre'); neige($('.ti'), 'titre');
  const debut = () => { const son = S.son; S = neuf(); S.son = son; S.commence = true; save(); dialogue(INTRO.map(l => [EP.debut, ...l]), () => scene(0)); };
  if (S.commence) $('#rep').onclick = () => { tic(); scene(S.lieu); };
  $('#nou').onclick = () => {
    if (!S.commence) return debut();
    const v = document.createElement('div'); v.className = 'voile';
    v.innerHTML = '<div><p>Recommencer efface ta partie en cours. Tu veux vraiment repartir de zéro ?</p><button class="b or">Tout recommencer</button><button class="b li">Garder ma partie</button></div>';
    stage.append(v); const [a, b] = $$('button', v); a.onclick = debut; b.onclick = () => v.remove();
  };
  $('#son').onclick = e => { bascule(); e.target.textContent = S.son ? 'Couper le son' : 'Activer le son'; };
};

/* ---- dialogue : lignes [décor, qui, expression, texte] ---- */
const dialogue = (L, suite) => {
  let i = 0, droite = null, dec = '';
  const expr = { A: 's', B: 'j' };
  voir(`<div class="pic"><img class="bg" alt=""><div id="pg"></div><div id="pd"></div></div><button class="bul"><span class="pla"></span><p aria-live="polite"></p><small>Suite</small></button>
  <div class="top">${hp()}<button class="cpt" id="pas" style="min-height:44px">Passer</button></div>`, 'dlg');
  const portrait = (q, cote, on) => { const p = QUI[q], e = q in expr ? expr[q] : ''; return `<div class="per ${cote} ${q} ${p.flip ? 'flip' : ''} ${on ? 'on' : 'off'}"><img src="${im(p.img[e])}" alt="${p.nom}"></div>`; };
  const montre = () => {
    const [d, q, e, t] = L[i];
    if (d !== dec) { dec = d; const jour = d.replace('-nuit', ''); Son.theme(jour); neige($('.pic'), jour); droite = null; $('.bg').src = im(d + '-flou'); }
    if (q in expr) expr[q] = e;
    if (q !== 'A' && q !== 'N') droite = q;
    else if (!droite) { const n = L.slice(i).find(l => l[0] === d && l[1] !== 'A' && l[1] !== 'N'); droite = n ? n[1] : null; if (droite === 'B' && n[2]) expr.B = n[2]; }
    $('#pg').innerHTML = portrait('A', 'g', q === 'A'); $('#pd').innerHTML = droite ? portrait(droite, 'd', q === droite) : '';
    const b = $('.bul'), n = $('.pla'); b.className = 'bul ' + q; n.style.display = q === 'N' ? 'none' : ''; n.textContent = QUI[q] ? QUI[q].nom : ''; n.classList.toggle('d', q !== 'A');
    $('.bul p').textContent = t;
    if (/minuit sonne/.test(t)) Son.minuit();
  };
  $('.bul').onclick = $('.pic').onclick = () => { tic(); ++i < L.length ? montre() : suite(); };
  $('#pas').onclick = () => suite();
  montre();
};

/* ---- exploration ---- */
const entete = n => `<div class="top"><div class="nom">${n}</div><span style="flex:1"></span><div class="cpt">Énigmes ${faites()}/${NB} &nbsp; Pièces ${S.pieces}</div></div>`;
const scene = (n, texte) => {
  const ch = EP.chap[S.chap]; if (ch && lieuFini(ch.dernier)) return fin(ch);
  if (ch && ch.intro && n === ch.premier && !(n in S.vus)) { S.vus[n] = 1; S.lieu = n; save(); return dialogue(ch.intro, () => scene(n)); }
  if (LIEUX[n].entree && !(n in S.vus)) { S.vus[n] = 1; S.lieu = n; save(); return dialogue(LIEUX[n].entree, () => scene(n)); }
  S.lieu = n; save();
  const L = LIEUX[n], pret = n < NL - 1 && lieuFini(n) && ouvert(n + 1);
  const badge = (o, x, y) => o.e && !(o.e in S.res) && (!o.apres || o.apres in S.res) ? `<span class="bad" style="${px(x, y)}">!</span>` : '';
  voir(`<div class="pic"><div class="in"><img class="bg" src="${im(L.img || L.id)}" alt="${L.nom}">
  ${L.persos.map(p => `<div class="p" style="${px(p.x, 1244 - p.w * 4 / 3, p.w, p.w * 1135 / 864)}"><img src="${im(Object.values(QUI[p.q].img)[0])}" alt="" style="width:100%"></div>`).join('')}
  ${L.objets.map((o, i) => `<button class="z" data-o="${i}" aria-label="${o.n}" style="${px(...o.zone)}"></button>`).join('')}
  ${L.persos.map((o, i) => `<button class="z" data-p="${i}" aria-label="Parler à ${QUI[o.q].nom}" style="${px(...o.zone)}"></button>`).join('')}
  ${L.pieces.map((c, i) => S.pris[kl(n) + i] ? '' : `<button class="c" data-c="${i}" aria-label="Ramasser une pièce" style="${px(...c)}"></button>`).join('')}
  ${L.objets.map(o => badge(o, o.zone[0] + o.zone[2] / 2, o.zone[1] + 20)).join('')}${L.persos.map(o => badge(o, o.zone[0] + o.zone[2] * .88, o.zone[1] + 30)).join('')}
  </div></div>${entete(L.court || L.nom)}
  <div class="pan"><p aria-live="polite">${esc(texte || (pret ? 'Plus rien à apprendre ici pour l’instant. Un nouveau lieu t’attend sur la carte.' : L.texte))}</p>
  <div class="row"><button class="b ${pret && !(n + 1 in S.vus) ? 'or' : 'li'}" id="map">Carte</button><button class="b li" id="car">Carnet</button><button class="b li" id="men">Menu</button>${hp()}</div></div>`);
  S.vus[n] = 1; save(); Son.theme(L.id); fit = caler; caler(); neige($('.pic'), L.id);
  const dire = t => { tic(); $('.pan p').textContent = t; };
  const joue = o => dialogue(ENIGMES[o.e].avant.map(l => [L.img || L.id, ...l]), () => enigme(o.e));
  $$('[data-o]').forEach(b => b.onclick = () => { const o = L.objets[b.dataset.o]; if (!o.e || o.e in S.res) return dire(o.t); if (o.apres && !(o.apres in S.res)) return dire(o.avant); tic(); joue(o); });
  $$('[data-p]').forEach(b => b.onclick = () => { const o = L.persos[b.dataset.p]; if (!o.e || o.e in S.res) return dire(o.idle); if (o.apres && !(o.apres in S.res)) return dire(o.avant); tic(); joue(o); });
  $$('[data-c]').forEach(b => b.onclick = () => { S.pris[kl(n) + b.dataset.c] = 1; S.pieces++; save(); b.remove(); Son.piece(); $('.cpt').innerHTML = `Énigmes ${faites()}/${NB} &nbsp; Pièces ${S.pieces}`; $('.pan p').textContent = 'Une pièce ! De quoi payer un indice.'; });
  $('#map').onclick = () => { tic(); carte(); }; $('#car').onclick = () => { tic(); carnet(); }; $('#men').onclick = () => { tic(); titre(); };
};

/* ---- carte ---- */
const carte = () => {
  voir(`<div class="pic"><div class="in"><img class="bg" src="${im('carte')}" alt="Bruyghem vue du ciel">${LIEUX.map((l, i) => LIEUX.some((m, j) => j !== i && m.id === l.id && (j > i ? ouvert(j) : !ouvert(i))) ? '' : `<button class="pin ${ouvert(i) && !(i in S.vus) ? 'new' : ''}" data-i="${i}" style="${px(...l.pin)}" ${ouvert(i) ? '' : 'disabled'}>${l.court || l.nom}</button>`).join('')}</div></div>${entete('Bruyghem')}
  <div class="pan"><p style="min-height:0">${S.chap >= EP.chap.length ? 'L’affaire est close. Tu peux flâner où tu veux.' : 'Où veux-tu aller ? Les lieux s’ouvrent quand les énigmes du précédent sont résolues.'}</p><button class="b li">Retour</button></div>`);
  Son.theme('titre'); fit = caler; caler();
  $$('.pin').forEach(b => b.onclick = () => { tic(); scene(+b.dataset.i); });
  $('.pan .b').onclick = () => { tic(); scene(S.lieu); };
};

/* ---- carnet ---- */
const carnet = () => {
  const r = IDS.filter(i => i in S.res);
  voir(`<header><h1>Carnet</h1><button class="b li">Fermer</button></header><div class="cor">
  <h2>Ce que nous savons</h2>${r.length ? `<ul><li>${esc(EP.base)}</li>${r.map(i => `<li>${esc(ENIGMES[i].note)}</li>`).join('')}</ul>` : `<p>${esc(EP.base)} C’est un début.</p>`}
  <h2>Énigmes résolues, ${score()} points</h2>${r.length ? r.map(i => `<button class="bt" data-e="${i}"><span>${ENIGMES[i].nom}</span><span>${S.res[i]}/${ENIGMES[i].pts}</span></button>`).join('') + '<p>Touche une énigme pour la rejouer, sans changer tes points.</p>' : '<p>Aucune pour l’instant.</p>'}</div>`, 'ca');
  $('header .b').onclick = () => { tic(); scene(S.lieu); };
  $$('[data-e]').forEach(b => b.onclick = () => { tic(); enigme(b.dataset.e, true); });
};

/* ---- énigmes ---- */
const enigme = (id, rejoue = false) => {
  const E = ENIGMES[id], auto = ['cruches', 'glisse', 'tringles', 'picross', 'anneaux', 'traversee', 'vannes', 'dalles', 'fleau', 'hanoi', 'nim'].includes(E.type);
  const vaut = () => Math.round(E.pts * Math.max(.5, 1 - .1 * (S.err[id] || 0)));
  const quitte = () => rejoue ? carnet() : scene(E.lieu);
  voir(`<header><div><span>Énigme ${IDS.indexOf(id) + 1}, <span id="val">${vaut()}</span> points</span><span style="display:flex;gap:10px;align-items:center">${hp()}<button id="q">Quitter</button></span></div><h1>${E.nom}</h1></header>
  <div class="cor"><p>${esc(E.enonce)}</p>${E.faits ? `<ul>${E.faits.map(f => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}${E.affiche ? `<div class="chi">${E.affiche}</div>` : ''}<div id="z" style="display:flex;flex-direction:column;gap:12px"></div>
  ${E.memo ? `<details class="mem"><summary>Pense-bête d’Augustine (gratuit)</summary><b>${E.memo[0]}</b><br>${E.memo[1]}</details>` : ''}
  ${E.type === 'phrase' ? `<details class="mem"><summary>Relire le carnet</summary><ul>${IDS.filter(i => i in S.res && i !== id).map(i => `<li>${esc(ENIGMES[i].note)}</li>`).join('')}</ul></details>` : ''}
  <div class="msg"><i></i><p aria-live="polite">Prenons notre temps. Un indice coûte une pièce.</p></div></div>
  <footer><div class="row ind">${[0, 1, 2].map(k => `<button class="b li" data-h="${k}">Indice ${k + 1}</button>`).join('')}</div>
  <div class="row">${auto ? '<button class="b or" id="raz">Recommencer</button>' : '<button class="b or" id="val2">Valider</button>'}<span class="cpt" id="pc" style="flex:none;align-self:center">Pièces ${S.pieces}</span></div></footer>`, 'en');
  const msg = (t, h = 'joyeux') => { $('.msg p').textContent = t; $('.msg i').style.backgroundImage = `url(${im('bas-' + h)})`; $('.msg').scrollIntoView({ block: 'nearest' }); };
  const maj = () => $$('[data-h]').forEach((b, k) => b.classList.toggle('vu', k < (S.ind[id] || 0)));
  Son.theme('enigme'); maj(); $('#q').onclick = quitte;
  $$('[data-h]').forEach((b, k) => b.onclick = () => {
    const n = S.ind[id] || 0;
    if (k < n) { tic(); return msg(E.indices[k], 'concentre'); }
    if (k > n) return msg(`Ouvre d’abord l’indice ${n + 1}.`, 'concentre');
    if (S.pieces < 1) return msg('Plus de pièces ! Il doit en rester dans les décors, ouvre l’œil.', 'inquiet');
    S.pieces--; S.ind[id] = n + 1; save(); Son.piece(); $('#pc').textContent = 'Pièces ' + S.pieces; maj(); msg(E.indices[k], 'concentre');
  });
  const gagne = () => {
    bravo(); const pts = vaut();
    if (!rejoue) { S.res[id] = pts; save(); }
    const bas = IDS.indexOf(id) % 2;
    voir(`<img src="${im(bas ? 'bas-joyeux' : 'aug-sourire')}" alt=""><h1>${bas ? 'Bien joué !' : 'Élémentaire !'}</h1><p>${esc(E.expl)}</p>${rejoue ? '' : `<strong>${pts} points</strong>`}<button class="b or">Continuer</button>`, 'ok');
    $('.ok .b').onclick = () => { tic(); rejoue ? carnet() : E.apres.length ? dialogue(E.apres.map(l => [LIEUX[E.lieu].img || LIEUX[E.lieu].id, ...l]), () => scene(E.lieu)) : scene(E.lieu); };
  };
  const rate = t => { faux(); if (!rejoue) { S.err[id] = (S.err[id] || 0) + 1; save(); $('#val').textContent = vaut(); } msg(t || 'Pas tout à fait. On relit l’énoncé ensemble ?', 'inquiet'); };
  const payer = () => {
    if (rejoue) return 'C’est gratuit quand on rejoue.';
    if (S.pieces > 0) { S.pieces--; save(); $('#pc').textContent = 'Pièces ' + S.pieces; return 'Ça coûte une pièce.'; }
    S.err[id] = (S.err[id] || 0) + 1; save(); $('#val').textContent = vaut(); return 'Plus de pièces : ça coûte quelques points.';
  };
  const verif = JEUX[E.type]($('#z'), E, { msg, gagne, payer });
  if (!auto) $('#val2').onclick = () => { const r = verif(); if (r === true) gagne(); else if (r === null) msg('Il manque encore une réponse.', 'concentre'); else rate(typeof r === 'string' ? r : ''); };
  else $('#raz').onclick = () => { tic(); verif(); };
};

const caisse = (p, i) => {
  const L = p[3] * 50, g = i ? `<rect x="2" y="2" width="${L - 4}" height="46" rx="3" fill="#a5733f" stroke="#4a2f1c" stroke-width="3"/><path d="M5 17H${L - 5}M5 33H${L - 5}" stroke="#6f4826" stroke-width="2"/><path d="M12 4V46M${L - 12} 4V46" stroke="#7d5330" stroke-width="7"/><path d="M16 44L${L - 16} 6" stroke="#7d5330" stroke-width="5"/>`
    : `<rect x="2" y="5" width="${L - 4}" height="40" rx="5" fill="#b5403a" stroke="#4a1a1c" stroke-width="3"/><rect x="10" y="12" width="${L - 20}" height="26" rx="3" fill="#7c2b2a"/><circle cx="${L / 2}" cy="25" r="16" fill="#e0a94a" stroke="#6b4318" stroke-width="3"/><circle cx="${L / 2}" cy="25" r="8" fill="#b57a2a"/><path d="M${L - 30} 17l10 8-10 8" stroke="#ffd58a" stroke-width="4" fill="none"/>`;
  return p[2] ? `<svg viewBox="0 0 50 ${L}" preserveAspectRatio="none"><g transform="translate(50 0) rotate(90)">${g}</g></svg>` : `<svg viewBox="0 0 ${L} 50" preserveAspectRatio="none">${g}</svg>`;
};

const cadran = (h, m, flou) => { const a = (h % 12 + m / 60) * 30, b = m * 6; return `<svg viewBox="-60 -60 120 120" style="width:min(56%,190px);align-self:center" role="img" aria-label="Horloge vue dans un miroir, sans chiffres"><rect x="-58" y="-58" width="116" height="116" rx="10" fill="#8fa9b5"/><path d="M-50 20L20-50M-50 44L44-50" stroke="#dcecf0" stroke-width="5" opacity=".55"/><circle r="47" fill="#fff6e0" stroke="#8a5a22" stroke-width="5"/>${[...Array(12)].map((_, i) => `<path d="M0-41V${i % 3 ? -37 : -33}" transform="rotate(${i * 30})" stroke="#3a2340" stroke-width="${i % 3 ? 2 : 4}"/>`).join('')}<path d="M0 6V-22" transform="rotate(${a})" stroke="#3a2340" stroke-width="6" stroke-linecap="round"/><path d="M0 8V-35" transform="rotate(${b})" stroke="#3a2340" stroke-width="3.5" stroke-linecap="round"/><circle r="4" fill="#a9443d"/></svg>`; };
const FL = d => `<svg viewBox="0 0 22 14" width="22" height="14"><path d="${d}" fill="none" stroke="#ffd58a" stroke-width="3.5" stroke-linecap="round"/></svg>`, HAUT = 'M3 11L11 3L19 11', BAS = 'M3 3L11 11L19 3';

const JEUX = {
  fleau(z, E, { msg, gagne, payer }) {
    const X = E.croc, [hf, pf] = E.fixe, LI = X.map((_, i) => i).filter(i => i !== hf); let c, sel, fini = false;
    const perm = a => a.length < 2 ? [a] : a.flatMap((x, i) => perm([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p]));
    const bons = perm(E.poids).filter(p => p.reduce((t, w, k) => t + w * X[LI[k]], 0) + pf * X[hf] === 0);
    const tot = () => c.reduce((t, w, i) => t + (w || 0) * X[i], 0);
    const m = () => {
      const t = tot(), an = Math.max(-9, Math.min(9, t * .45)), px = i => 150 + X[i] * 40;
      z.innerHTML = `<svg class="fle" viewBox="0 -16 300 158" role="img" aria-label="Balancier, ${t ? 'penché à ' + (t < 0 ? 'gauche' : 'droite') : 'droit'}"><path d="M150 134L134 36H166z" fill="#5a3a24"/><g class="bra" style="transform:rotate(${an}deg);transform-origin:150px 34px"><path d="M18 34H282" stroke="#8a5a30" stroke-width="10" stroke-linecap="round"/>${X.map((d, i) => `<g data-h="${i}" class="cro" role="button" tabindex="0" aria-label="Crochet ${Math.abs(d)} à ${d < 0 ? 'gauche' : 'droite'}${c[i] ? ', poids ' + c[i] : ', vide'}"><rect x="${px(i) - 19}" y="8" width="38" height="104" fill="#0000"/><text x="${px(i)}" y="20" text-anchor="middle" font-size="14" fill="#6b4a3c">${Math.abs(d)}</text><path d="M${px(i)} 38V54" stroke="#4a3a34" stroke-width="3"/>${c[i] ? `<rect x="${px(i) - 16}" y="54" width="32" height="${24 + c[i] * 2.5}" rx="5" fill="${i === hf ? '#8b5a4a' : '#d9a04e'}" stroke="#4a2f1c" stroke-width="2"/><text x="${px(i)}" y="74" text-anchor="middle" font-size="19" font-weight="600" fill="${i === hf ? '#fff3df' : '#2a1a35'}">${c[i]}</text>` : `<circle cx="${px(i)}" cy="60" r="6" fill="none" stroke="#4a3a34" stroke-width="3"/>`}</g>`).join('')}</g><circle cx="150" cy="34" r="8" fill="#ffd58a" stroke="#4a2f1c" stroke-width="3"/></svg>
      <div class="lin" style="grid-template-columns:repeat(${E.poids.length},minmax(0,1fr))">${E.poids.map(w => `<button class="${sel === w ? 'moi' : c.includes(w) && c[hf] !== w || c.indexOf(w, hf + 1) > 0 ? 'pris' : ''}" data-w="${w}" aria-label="Poids ${w}">${w}</button>`).join('')}</div><button class="bt" id="pou">Coup de pouce</button>`;
      $$('[data-w]', z).forEach(b => b.onclick = () => { if (fini) return; tic(); const w = +b.dataset.w; sel = sel === w ? null : w; m(); });
      $$('.cro', z).forEach(g => { const i = +g.dataset.h, va = () => { if (fini) return; if (i === hf) return msg('Celui-là est rouillé, il ne bougera pas.', 'concentre'); if (sel === null) { if (!c[i]) return msg('Choisis d’abord un poids.', 'concentre'); tic(); sel = c[i]; c[i] = 0; return m(); } const o = c.findIndex((w, k) => w === sel && k !== hf); if (o >= 0) c[o] = c[i]; c[i] = sel; sel = null; Son.verse(); m(); teste(); }; g.onclick = va; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); va(); } }; });
      $('#pou').onclick = () => { if (fini) return; const b = bons.map(p => [p, p.filter((w, k) => c[LI[k]] === w).length]).sort((a, d) => d[1] - a[1])[0][0], k = b.findIndex((w, q) => c[LI[q]] !== w); if (k < 0) return; const prix = payer(), i = LI[k], w = b[k], o = c.findIndex((x, q) => x === w && q !== hf); if (o >= 0) c[o] = c[i]; c[i] = w; sel = null; m(); msg(`Le ${w} va là. ${prix}`, 'concentre'); teste(); };
    };
    const teste = () => { if (LI.every(i => c[i])) { if (!tot()) { fini = true; msg('Parfaitement droit !'); setTimeout(gagne, 900); } else msg(`Tout est accroché, mais ça penche encore à ${tot() < 0 ? 'gauche' : 'droite'}. Pose un poids sur un autre pour les échanger.`, 'concentre'); } };
    const raz = () => { if (fini) return; c = X.map((_, i) => i === hf ? pf : 0); sel = null; m(); }; raz(); return raz;
  },
  hanoi(z, E, { msg, gagne, payer }) {
    const D = [...Array(E.n).keys()]; let p, sel, n, his, fini = false;
    const haut = a => D.find(d => p[d] === a);
    const suivant = () => { const cle = q => q.join(''), file = [[p.slice(), null]], vu = new Set([cle(p)]); for (let h = 0; h < file.length; h++) { const [q, pr] = file[h]; if (q.every(x => x === 2)) return pr; for (let a = 0; a < 3; a++) { const d = D.find(k => q[k] === a); if (d === undefined) continue; for (let b = 0; b < 3; b++) { const e = D.find(k => q[k] === b); if (a === b || (e !== undefined && e < d)) continue; const r = q.slice(); r[d] = b; if (!vu.has(cle(r))) { vu.add(cle(r)); file.push([r, pr || [a, b]]); } } } } return null; };
    const roue = (d, y) => { const r = 15 + d * 9, k = ['#f0c878', '#dca552', '#c48a3c', '#a9443d'][d]; return `<g transform="translate(50 ${y})"><rect x="${-r}" y="-10" width="${2 * r}" height="20" rx="4" fill="${k}" stroke="#3a2340" stroke-width="2"/>${[...Array(Math.floor(r / 4))].map((_, i) => `<path d="M${-r + 6 + i * 8}-10V10" stroke="#3a2340" stroke-opacity=".35" stroke-width="2"/>`).join('')}</g>`; };
    const m = () => { z.innerHTML = `<div class="g3">${[0, 1, 2].map(a => { const l = D.filter(d => p[d] === a).reverse(); return `<button class="axe ${sel === a ? 'on' : ''}" data-a="${a}" aria-label="Axe ${a + 1}, ${l.length} roue${l.length > 1 ? 's' : ''}"><svg viewBox="0 0 100 124"><path d="M50 14V112M6 114H94" stroke="#6b4a3c" stroke-width="7" stroke-linecap="round"/>${l.map((d, i) => roue(d, 100 - i * 22 - (sel === a && i === l.length - 1 ? 9 : 0))).join('')}</svg></button>`; }).join('')}</div><p style="text-align:center">Déplacements : <span id="dh">${n}</span></p><div class="row"><button class="bt" id="ann">Annuler</button><button class="bt" id="pou">Coup de pouce</button></div>`;
      $$('[data-a]', z).forEach(b => b.onclick = () => { if (fini) return; const a = +b.dataset.a; if (sel === null) { if (haut(a) === undefined) return msg('Cet axe est vide.', 'concentre'); tic(); sel = a; return m(); } const s = sel; sel = null; if (s === a) { tic(); return m(); } if (haut(a) !== undefined && haut(a) < haut(s)) { m(); return msg('Trop lourde ! Elle casserait les dents de la petite.', 'inquiet'); } va(s, a); });
      $('#ann').onclick = () => { if (fini) return; const h = his.pop(); if (!h) return msg('Rien à annuler.', 'concentre'); p = h; n--; sel = null; tic(); m(); };
      $('#pou').onclick = () => { if (fini) return; const s = suivant(); if (!s) return; const prix = payer(); sel = null; va(...s); if (!fini) msg(`De l’axe ${s[0] + 1} à l’axe ${s[1] + 1}. ${prix}`, 'concentre'); }; };
    const va = (a, b) => { his.push(p.slice()); p[haut(a)] = b; n++; Son.verse(); m(); if (/^(Trop|Cet|Rien)/.test($('.msg p').textContent)) msg('Voilà, tout doucement.'); if (p.every(x => x === 2)) { fini = true; msg('La grande roue est sortie !'); setTimeout(gagne, 900); } };
    const raz = () => { if (fini) return; p = D.map(() => 0); sel = null; n = 0; his = []; m(); }; raz(); return raz;
  },
  nim(z, E, { msg, gagne, payer }) {
    let f, tour, fini = false, tm = 0, perdus = 0; const QC = ['', 'moi', 'lui'];
    const m = () => { z.innerHTML = `<div class="coups">${[...Array(E.n)].map((_, i) => `<i class="${i < f.length ? QC[f[i]] : ''} ${(perdus > 1 && i === E.n - 5) || (perdus > 2 && i === E.n - 9) ? 'but' : ''}">${i + 1}</i>`).join('')}</div><p style="text-align:center">${f.length < E.n ? `Il reste ${E.n - f.length} coup${E.n - f.length > 1 ? 's' : ''}. ${tour === 1 ? 'À toi, Basile.' : 'Octave tire sa corde…'}` : ''}</p><div class="g3">${[1, 2, 3].map(k => `<button class="bt" data-k="${k}" ${tour === 1 && k <= E.n - f.length ? '' : 'disabled'}>${k} coup${k > 1 ? 's' : ''}</button>`).join('')}</div><button class="bt" id="pou" ${tour === 1 && f.length < E.n ? '' : 'disabled'}>Coup de pouce</button>`;
      $$('[data-k]', z).forEach(b => b.onclick = () => joue(+b.dataset.k));
      $('#pou').onclick = () => { const r = (E.n - f.length) % 4; if (!r) return msg('De là, Octave peut toujours gagner s’il ne se trompe pas. Recommence, c’est gratuit.', 'inquiet'); const prix = payer(); joue(r); msg(`${r} coup${r > 1 ? 's' : ''}, pour lui en laisser ${E.n - f.length}. ${prix}`, 'concentre'); }; };
    const sonne = (k, qui) => { for (let i = 0; i < k; i++) f.push(qui); Son.cloche(qui === 1 ? 50 : 45); };
    const joue = k => { if (fini || tour !== 1) return; sonne(k, 1); if (f.length === E.n) { fini = true; m(); msg('Le dernier coup, c’est Basile !'); return setTimeout(gagne, 1100); } tour = 2; m();
      tm = setTimeout(() => { if (!z.isConnected || tour !== 2) return; const r = E.n - f.length, j = Math.min(r, r % 4 || 1 + Math.floor(Math.random() * 3)); sonne(j, 2); tour = f.length === E.n ? 0 : 1; if (!tour) perdus++; m(); msg(tour ? `Octave sonne ${j} coup${j > 1 ? 's' : ''}.` : ['Octave a sonné le dernier… Pense à l’envers : combien faut-il lui laisser de coups, à la fin, pour le coincer ?', 'Encore lui ! Essaie de t’arrêter sur la 17e cloche : il lui en restera 4, et quoi qu’il joue, tu finis.', 'Vise d’abord la 13e cloche, puis la 17e. De 13, quoi qu’il joue, tu peux atteindre 17. Et avant 13 ?'][Math.min(perdus, 3) - 1], tour ? 'concentre' : 'inquiet'); }, 800); };
    const raz = () => { if (fini) return; clearTimeout(tm); f = []; tour = 1; m(); }; raz(); return raz;
  },
  heure(z, E) {
    const v = [12, 0];
    z.innerHTML = `${cadran(...E.miroir)}<div class="cad heu"><div><button data-i="0" data-d="1" aria-label="Heure suivante">${FL(HAUT)}</button><b>12</b><button data-i="0" data-d="11" aria-label="Heure précédente">${FL(BAS)}</button></div><span>h</span><div><button data-i="1" data-d="5" aria-label="Plus cinq minutes">${FL(HAUT)}</button><b>00</b><button data-i="1" data-d="55" aria-label="Moins cinq minutes">${FL(BAS)}</button></div></div>`;
    $$('button', z).forEach(b => b.onclick = () => { tic(); const i = +b.dataset.i, d = +b.dataset.d; v[i] = i ? (v[1] + d) % 60 : (v[0] + d - 1) % 12 + 1; $$('b', z)[i].textContent = i ? String(v[1]).padStart(2, '0') : v[0]; });
    return () => v[0] === E.sol[0] && v[1] === E.sol[1] || (v[0] === E.miroir[0] && v[1] === E.miroir[1] ? 'Ça, c’est ce qu’on croit lire. Mais c’est un miroir !' : v[1] === E.sol[1] ? 'Les minutes sont bonnes. Regarde mieux la petite aiguille.' : 'La serrure ne bouge pas.');
  },
  traversee(z, E, { msg, gagne, payer }) {
    const G = E.gens; let loin, lamp, t, ch, his, fini = false;
    const temps = a => Math.max(...a.map(i => G[i][1]));
    // Meilleur départ possible depuis l'état actuel, ou null si 17 minutes ne suffisent plus.
    const mieux = (l, c, u) => { if (l.every(Boolean)) return [u, null]; let b = null; const q = G.map((_, i) => i).filter(i => l[i] === c); for (const a of q) for (const e of q) { if (e < a || (c && e !== a)) continue; const gr = a === e ? [a] : [a, e]; if (!c && gr.length < 2) continue; const m = l.slice(); gr.forEach(i => m[i] = !c); const s = mieux(m, !c, u + temps(gr)); if (s && (!b || s[0] < b[0])) b = [s[0], gr]; } return b; };
    const m = () => {
      const r = k => `<div class="riv"><b>${k ? 'Devant la grille' : 'Sur le quai'}</b><div>${G.map((p, i) => loin[i] === !!k ? `<button class="bt ${ch.includes(i) ? 'on' : ''}" data-p="${i}" ${lamp === !!k ? '' : 'disabled'}>${p[0]}<br>${p[1]} min</button>` : '').join('')}${lamp === !!k ? '<svg viewBox="0 0 24 34" width="26" height="36" role="img" aria-label="Lanterne"><path d="M7 8Q12-3 17 8" fill="none" stroke="#2a1a35" stroke-width="2"/><path d="M5 9H19V29H5z" fill="#ffd058" stroke="#2a1a35" stroke-width="2.5"/><path d="M3 30H21" stroke="#2a1a35" stroke-width="3"/></svg>' : ''}</div></div>`;
      z.innerHTML = `${r(1)}<div class="gla">${t} min sur ${E.max}</div>${r(0)}<button class="bt" id="pas2">${lamp ? 'Revenir sur le quai' : 'Traverser'}</button><div class="row"><button class="bt" id="ann">Annuler</button><button class="bt" id="pou">Coup de pouce</button></div>`;
      $$('[data-p]', z).forEach(b => b.onclick = () => { tic(); const i = +b.dataset.p; if (ch.includes(i)) ch = ch.filter(x => x !== i); else if (ch.length < 2) ch.push(i); else msg('La glace ne porte que deux personnes.', 'inquiet'); m(); });
      $('#pas2').onclick = () => { if (fini) return; if (!ch.length) return msg('Il faut quelqu’un pour tenir la lanterne.', 'concentre'); part(ch); };
      $('#ann').onclick = () => { if (fini) return; const h = his.pop(); if (!h) return msg('Rien à annuler.', 'concentre'); [loin, lamp, t] = h; ch = []; tic(); m(); };
      $('#pou').onclick = () => { if (fini) return; const b = mieux(loin, lamp, t); if (!b || b[0] > E.max) return msg('D’ici, ce n’est plus possible en 17 minutes. Annule un ou deux trajets, c’est gratuit.', 'inquiet'); const prix = payer(); part(b[1]); if (!fini) msg(`${b[1].map(i => G[i][0]).join(' et ')}, comme ça. ${prix}`, 'concentre'); };
    };
    const part = q => { his.push([loin.slice(), lamp, t]); q.forEach(i => loin[i] = !lamp); t += temps(q); lamp = !lamp; ch = []; Son.verse(); m();
      if (loin.every(Boolean)) { if (t <= E.max) { fini = true; msg('Tout le monde est passé !'); setTimeout(gagne, 900); } else msg(`${t} minutes… La glace a cédé avant. Annule ou recommence.`, 'inquiet'); } else if (t >= E.max) msg('Il ne reste plus de temps. Annule ou recommence.', 'inquiet'); };
    const raz = () => { if (fini) return; loin = G.map(() => false); lamp = false; t = 0; ch = []; his = []; m(); }; raz(); return raz;
  },
  vannes(z, E, { msg, gagne, payer }) {
    let g, n, fini = false; const V = i => [i, i % 3 && i - 1, i % 3 < 2 && i + 1, i > 2 && i - 3, i < 6 && i + 3].filter((v, k) => !k || (v !== false && (v !== 0 || i === 1 || i === 3)));
    z.innerHTML = `<div class="van">${[...Array(9)].map((_, i) => `<button data-i="${i}"><svg viewBox="-30 -30 60 60"><g class="ro"><circle r="21" fill="none" stroke="currentColor" stroke-width="6"/><path d="M-21 0H21M0-21V21" stroke="currentColor" stroke-width="5"/></g><circle r="6" fill="currentColor"/></svg><span></span></button>`).join('')}</div><p style="text-align:center">Tours : <span id="to">0</span></p><button class="bt" id="pou">Coup de pouce</button>`;
    const B = $$('.van button', z), m = () => { B.forEach((b, i) => { b.classList.toggle('ouv', !!g[i]); $('span', b).textContent = g[i] ? 'ouverte' : 'fermée'; b.setAttribute('aria-label', `Vanne ${i + 1}, ${g[i] ? 'ouverte' : 'fermée'}`); }); $('#to').textContent = n; };
    const tourne = i => { V(i).forEach(j => g[j] ^= 1); n++; Son.verse(); m(); if (!g.includes(1)) { fini = true; msg('Le courant s’arrête !'); setTimeout(gagne, 900); } };
    B.forEach((b, i) => b.onclick = () => { if (!fini) tourne(i); });
    $('#pou').onclick = () => { if (fini) return; for (let k = 0; k < 512; k++) { const h = g.slice(); for (let i = 0; i < 9; i++) if (k >> i & 1) V(i).forEach(j => h[j] ^= 1); if (!h.includes(1)) { const i = [...Array(9).keys()].find(i => k >> i & 1), prix = payer(), nb = k.toString(2).split('1').length - 2; tourne(i); if (!fini) msg(`La vanne ${i + 1}. Il en reste ${nb} à tourner. ${prix}`, 'concentre'); return; } } };
    const raz = () => { if (fini) return; g = E.depart.slice(); n = 0; m(); }; raz(); return raz;
  },
  dalles(z, E, { msg, gagne, payer }) {
    const { w, h } = E, T = w * h, D = [...Array(T).keys()].filter(i => !E.trous.includes(i)); let c, fini = false;
    const vois = (a, b) => Math.abs(a % w - b % w) + Math.abs((a / w | 0) - (b / w | 0)) === 1;
    z.innerHTML = `<div class="dal" style="grid-template-columns:repeat(${w},minmax(0,1fr))">${[...Array(T).keys()].map(i => E.trous.includes(i) ? '<span></span>' : `<button data-i="${i}">${i === E.fin ? '<svg viewBox="0 0 40 40"><path d="M9 36V16Q20 2 31 16V36z" fill="#3b2a4a" stroke="#ffd58a" stroke-width="3"/><circle cx="25" cy="25" r="2.5" fill="#ffd58a"/></svg>' : ''}</button>`).join('')}<svg class="fil" viewBox="0 0 ${w * 10} ${h * 10}"><path fill="none" stroke="#ffd058" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><circle r="2.6" fill="#ffd058" stroke="#7a4a12" stroke-width=".6"/></svg></div><p style="text-align:center"><span id="nd"></span> dalles sur ${D.length}</p><div class="row"><button class="bt" id="ann">Reculer</button><button class="bt" id="pou">Coup de pouce</button></div>`;
    const P = $('.dal', z), B = $$('.dal button', z), xy = i => [i % w * 10 + 5, (i / w | 0) * 10 + 5];
    const m = () => { B.forEach(b => b.classList.toggle('vu', c.includes(+b.dataset.i))); $('.fil path', z).setAttribute('d', 'M' + c.map(i => xy(i).join(' ')).join('L')); const q = xy(c[c.length - 1]), r = $('.fil circle', z); r.setAttribute('cx', q[0]); r.setAttribute('cy', q[1]); $('#nd').textContent = c.length; };
    const va = i => {
      if (fini || Number.isNaN(i)) return; const k = c.indexOf(i), d = c[c.length - 1];
      if (k >= 0) { if (k < c.length - 1) { c.length = k + 1; tic(); m(); } return; }
      if (!vois(i, d)) return; if (i === E.fin && c.length < D.length - 1) return msg('La porte ne s’ouvrira pas : il reste des dalles à fouler.', 'inquiet');
      c.push(i); tic(); m(); if (c.length === D.length) { fini = true; msg('La porte s’ouvre !'); setTimeout(gagne, 800); }
    };
    const sous = e => { const b = document.elementFromPoint(e.clientX, e.clientY), q = b && b.closest('[data-i]'); return q && P.contains(q) ? +q.dataset.i : NaN; }; let tr = false, der = NaN;
    P.onpointerdown = e => { e.preventDefault(); tr = true; der = sous(e); va(der); }; P.onpointermove = e => { if (!tr) return; const i = sous(e); if (i !== der) { der = i; va(i); } }; P.onpointerup = P.onpointercancel = P.onpointerleave = () => tr = false;
    B.forEach(b => b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); va(+b.dataset.i); } });
    const reste = a => { if (a.length === D.length) return []; const d = a[a.length - 1]; for (const i of D) if (vois(i, d) && !a.includes(i) && (i !== E.fin || a.length === D.length - 1)) { const q = reste([...a, i]); if (q) return [i, ...q]; } return null; };
    $('#ann').onclick = () => { if (!fini && c.length > 1) { c.pop(); tic(); m(); } };
    $('#pou').onclick = () => { if (fini) return; const a = c.length; while (!reste(c)) c.length--; const rec = a - c.length, prix = payer(), q = reste(c).slice(0, 2); q.forEach(va); m(); if (!fini) msg(`${rec ? `J’ai reculé de ${rec}, c’était sans issue. ` : ''}Par ici. ${prix}`, 'concentre'); };
    const raz = () => { if (fini) return; c = [E.debut]; m(); }; raz(); return raz;
  },
  ordre(z, E) {
    const n = E.sol.length, v = Array(n).fill(''), P = E.sol.slice().sort();
    z.innerHTML = `<div class="ordre" style="grid-template-columns:repeat(${n},minmax(0,1fr))">${v.map((_, i) => `<span>${i ? i + 1 + 'e' : '1er'}</span>`).join('')}${v.map((_, i) => `<button class="bt" aria-label="Numéro ${i + 1}">${E.vide || 'Qui ?'}</button>`).join('')}</div>`;
    $$('button', z).forEach((b, i) => b.onclick = () => { tic(); v[i] = P[(P.indexOf(v[i]) + 1) % n]; b.textContent = v[i]; b.classList.add('on'); });
    return () => v.includes('') ? null : new Set(v).size < n ? E.double || 'Il y a deux fois la même personne.' : v.every((x, i) => x === E.sol[i]) || E.non || 'Avec cet ordre, quelqu’un dit deux vérités, ou deux mensonges.';
  },
  balance(z, E, { msg }) {
    // Le lingot creux n'est fixé qu'au dernier moment : la balance donne toujours la réponse la moins favorable.
    let ou, outil, sus, log, desi;
    const raz = () => { ou = Array(9).fill(0); outil = 1; sus = [...Array(9).keys()]; log = []; desi = -1; m(0); };
    const m = pen => {
      const c = k => ou.map((o, i) => o === k ? i + 1 : 0).filter(Boolean), pl = (x, l) => `<g transform="translate(${x} ${pen * (x < 110 ? 1 : -1) * 9})"><path d="M0 24L-30 66H30z" fill="none" stroke="#6b4318" stroke-width="2"/><path d="M-36 66H36Q28 82 0 82T-36 66z" fill="#c98b3f"/><text y="60" text-anchor="middle" font-size="15" font-weight="600" fill="#2a1a35">${l.join(' ')}</text></g>`;
      z.innerHTML = `<svg viewBox="0 0 220 104" style="width:min(100%,280px);align-self:center" role="img" aria-label="Balance"><path d="M110 16V96M84 98H136" stroke="#6b4318" stroke-width="6" stroke-linecap="round"/><path d="M50 ${24 + pen * 9}L170 ${24 - pen * 9}" stroke="#6b4318" stroke-width="6" stroke-linecap="round"/>${pl(50, c(1))}${pl(170, c(2))}</svg>
      <div class="g3">${[['1', 'Gauche'], ['2', 'Droite'], ['3', 'C’est lui']].map(o => `<button class="bt ${outil == o[0] ? 'on' : ''}" data-u="${o[0]}">${o[1]}</button>`).join('')}</div>
      <div class="lin">${ou.map((o, i) => `<button class="${desi === i ? 'moi' : o ? 'pris' : ''}" data-l="${i}" aria-label="Lingot ${i + 1}">${i + 1}</button>`).join('')}</div>
      <div class="row"><button class="bt" id="pes" ${log.length > 1 ? 'disabled' : ''}>${log.length > 1 ? 'Balance cassée' : `Peser (reste ${2 - log.length})`}</button><button class="bt" id="rec">Tout refaire</button></div>${log.length ? `<ul>${log.map(l => `<li>${l}</li>`).join('')}</ul>` : ''}`;
      $$('[data-u]', z).forEach(b => b.onclick = () => { tic(); outil = +b.dataset.u; m(0); });
      $$('[data-l]', z).forEach(b => b.onclick = () => { tic(); const i = +b.dataset.l; if (outil === 3) desi = desi === i ? -1 : i; else ou[i] = ou[i] === outil ? 0 : outil; m(0); });
      $('#rec').onclick = () => { tic(); raz(); };
      $('#pes').onclick = () => {
        const g = ou.flatMap((o, i) => o === 1 ? [i] : []), d = ou.flatMap((o, i) => o === 2 ? [i] : []);
        if (!g.length || g.length !== d.length) return msg('Il faut le même nombre de lingots de chaque côté, sinon ça ne prouve rien.', 'concentre');
        Son.verse(); const cas = [[1, 'la gauche est plus légère', sus.filter(i => g.includes(i))], [-1, 'la droite est plus légère', sus.filter(i => d.includes(i))], [0, 'parfaitement droite', sus.filter(i => !g.includes(i) && !d.includes(i))]].filter(c => c[2].length);
        const mx = Math.max(...cas.map(c => c[2].length)), ch = cas.filter(c => c[2].length === mx), c = ch[Math.floor(Math.random() * ch.length)];
        sus = c[2]; log.push(`${g.map(i => i + 1).join(' ')} contre ${d.map(i => i + 1).join(' ')} : ${c[1]}.`); ou = Array(9).fill(0);
        const p = -c[0]; m(p); msg(log.length > 1 ? 'La balance a rendu l’âme. Touche « C’est lui », puis le lingot creux.' : 'Encore une pesée, pas plus.', 'concentre');
      };
    };
    raz();
    return () => { if (desi < 0) return null; if (sus.length === 1) return sus[0] === desi || 'Regarde encore tes deux pesées. Ce n’est pas celui-là.'; raz(); return 'C’était au hasard, et la chance n’était pas là. On recommence les pesées.'; };
  },
  picross(z, E, { msg, gagne }) {
    const N0 = E.lig.length; let g, mode = 1, fini = false;
    const gr = l => { const o = []; let n = 0; for (const v of [...l, 0]) if (v === 1) n++; else if (n) { o.push(n); n = 0; } return o.length ? o : [0]; };
    const bon = (l, c) => String(gr(l)) === String(c);
    z.innerHTML = `<div class="pic9" style="--n:${N0}"><span></span>${E.col.map(c => `<i class="cc">${c.join('<br>')}</i>`).join('')}${E.lig.map((l, y) => `<i class="ll">${l.join(' ')}</i>${E.col.map((_, x) => `<button data-k="${y * N0 + x}" aria-label="Ligne ${y + 1}, colonne ${x + 1}"></button>`).join('')}`).join('')}</div><div class="row"><button class="bt on" data-m="1">Noircir</button><button class="bt" data-m="2">Marquer vide</button></div>`;
    const B = $$('[data-k]', z), C = $$('.cc', z), L = $$('.ll', z), P = $('.pic9', z);
    const m = () => { B.forEach((b, i) => b.className = ['', 'n', 'x'][g[i]] + ((i % N0 + 1) % (N0 > 9 ? 5 : 3) || i % N0 === N0 - 1 ? '' : ' bd') + (((i / N0 | 0) + 1) % (N0 > 9 ? 5 : 3) || i >= N0 * (N0 - 1) ? '' : ' bb')); L.forEach((e, y) => e.classList.toggle('ok9', bon(g.slice(y * N0, y * N0 + N0), E.lig[y]))); C.forEach((e, x) => e.classList.toggle('ok9', bon(E.lig.map((_, y) => g[y * N0 + x]), E.col[x]))); };
    const teste = () => { if (!fini && L.concat(C).every(e => e.classList.contains('ok9'))) { fini = true; msg('Ça y est, on voit le dessin !'); setTimeout(gagne, 900); } };
    $$('[data-m]', z).forEach(b => b.onclick = () => { tic(); mode = +b.dataset.m; $$('[data-m]', z).forEach(c => c.classList.toggle('on', c === b)); });
    let pin = null;
    const case_ = e => { const b = document.elementFromPoint(e.clientX, e.clientY); return b && b.dataset && b.dataset.k !== undefined ? +b.dataset.k : -1; };
    P.onpointerdown = e => { const k = case_(e); if (k < 0 || fini) return; e.preventDefault(); pin = g[k] === mode ? 0 : mode; g[k] = pin; tic(); m(); };
    P.onpointermove = e => { if (pin === null) return; const k = case_(e); if (k >= 0 && g[k] !== pin) { g[k] = pin; m(); } };
    const lache = () => { if (pin !== null) { pin = null; teste(); } }; P.onpointerup = P.onpointercancel = P.onpointerleave = lache;
    B.forEach((b, k) => b.onkeydown = e => { if (e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); g[k] = g[k] === mode ? 0 : mode; m(); teste(); });
    const raz = () => { if (fini) return; g = Array(N0 * N0).fill(0); m(); }; raz(); return raz;
  },
  anneaux(z, E, { msg, gagne, payer }) {
    const SY = ['<path d="M-7 6Q-5 3-5-2Q-5-8 0-8T5-2Q5 3 7 6z"/><circle cy="8" r="2"/>', '<path d="M3-8A8 8 0 1 0 3 8A6.5 6.5 0 1 1 3-8z"/>', '<path d="M0-9L2.5-3L9-2L4 2L5.5 9L0 5.5L-5.5 9L-4 2L-9-2L-2.5-3z"/>', '<path d="M-2-9H2V-2H9V2H2V9H-2V2H-9V-2H-2z"/>', '<circle cy="-4" r="5"/><path d="M-2 0H2V9H-2zM2 4H6V7H2z"/>', '<path d="M0-9Q9-2 7 4Q5 9 0 9T-7 4Q-9-2 0-9z"/>'];
    let v, n, fini = false; const f = E.leviers.map(() => 0);
    z.innerHTML = `<div class="g3">${v = [0, 1, 2].map(i => `<svg viewBox="-50 -56 100 106" role="img" aria-label="Anneau ${i + 1}"><path d="M-7-55H7L0-45z" fill="#a9443d"/><circle r="43" fill="#8d8a92"/><circle r="43" fill="none" stroke="#4b4656" stroke-width="3"/><g class="an">${SY.map((s, k) => `<g transform="rotate(${k * 60}) translate(0 -29)" fill="${k ? '#3b3550' : '#ffd58a'}" ${k ? '' : 'stroke="#4a2f22" stroke-width="1"'}>${s}</g>`).join('')}</g><circle r="15" fill="#3b3550"/></svg>`).join('')}</div><div class="g3">${['Premier', 'Deuxième', 'Troisième'].map((t, i) => `<button class="bt" data-i="${i}">${t}<br>levier</button>`).join('')}</div><p style="text-align:center">Tirages : <span id="ti">0</span></p><button class="bt" id="pou">Coup de pouce</button>`;
    const A = $$('.an', z), m = () => { A.forEach((a, i) => a.style.transform = `rotate(${v[i] * 60}deg)`); $('#ti').textContent = n; };
    $('#pou').onclick = () => { if (fini) return; for (let a = 0; a < 216; a++) { const q = [a % 6, (a / 6 | 0) % 6, a / 36 | 0]; if (v.every((x, i) => (x + q.reduce((t, k, j) => t + k * E.leviers[j][i], 0)) % 6 === 0)) { const j = q.findIndex(Boolean), prix = payer(); $$('[data-i]', z)[j].onclick(); if (!fini) msg(`Le ${['premier', 'deuxième', 'troisième'][j]} levier. ${prix}`, 'concentre'); return; } } };
    $$('[data-i]', z).forEach(b => b.onclick = () => { if (fini) return; E.leviers[b.dataset.i].forEach((d, i) => v[i] += d); n++; Son.verse(); m(); if (v.every(x => x % 6 === 0)) { fini = true; msg('La grille bouge !'); setTimeout(gagne, 900); } });
    const raz = () => { if (fini) return; v = E.depart.slice(); n = 0; m(); }; raz(); return raz;
  },
  nombre(z, E) {
    let v = ''; z.innerHTML = `<div class="ecr" aria-live="polite"></div><div class="pad">${[1, 2, 3, 4, 5, '←', 6, 7, 8, 9, 0, 'C'].map(k => `<button class="bt" aria-label="${k === '←' ? 'Effacer un chiffre' : k === 'C' ? 'Tout effacer' : k}">${k}</button>`).join('')}</div>`;
    const m = () => $('.ecr', z).innerHTML = (v || '…') + ` <small>${E.unite}</small>`; m();
    $$('button', z).forEach(b => b.onclick = () => { const k = b.textContent; tic(); v = k === 'C' ? '' : k === '←' ? v.slice(0, -1) : (v + k).slice(0, 4); m(); });
    return () => v === '' ? null : String(+v) === E.sol;
  },
  boites(z, E) {
    let s = null; const B = [['Rouge', '#a83c3c', 'La clé est ici.'], ['Bleue', '#35708a', 'La clé n’est pas ici.'], ['Verte', '#56783f', 'La clé n’est pas dans la rouge.']];
    z.innerHTML = `<div class="g3">${B.map(b => `<button class="bt box"><svg viewBox="0 0 100 92" width="100%" aria-hidden="true"><path d="M8 38H92V84H8z" fill="${b[1]}"/><path d="M74 38H92V84H74z" opacity=".25"/><path d="M8 38Q8 10 50 10T92 38z" fill="${b[1]}"/><path d="M8 38Q8 10 50 10T92 38z" fill="#fff" opacity=".16"/><path d="M6 36H94V43H6z" fill="#d9a04e"/><path d="M20 16V84M80 16V84" stroke="#d9a04e" stroke-width="5"/><rect x="40" y="34" width="20" height="24" rx="3" fill="#ffd58a" stroke="#8c5a22" stroke-width="2"/><circle cx="50" cy="44" r="3.5"/><path d="M50 44v8" stroke="#000" stroke-width="3"/></svg><b>${b[0]}</b><span>${b[2]}</span></button>`).join('')}</div>`;
    $$('button', z).forEach((b, i) => b.onclick = () => { tic(); s = i; $$('button', z).forEach((c, j) => c.classList.toggle('on', j === i)); });
    return () => s === null ? null : s === E.sol || 'Avec ce choix, combien d’étiquettes diraient vrai ?';
  },
  mot(z, E) {
    z.innerHTML = `<input id="mot" maxlength="${E.max}" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Ta réponse" placeholder="${E.aide}">`;
    $('#mot').onkeydown = e => { if (e.key === 'Enter') { e.target.blur(); $('#val2').click(); } };
    return () => { const v = $('#mot').value.normalize('NFD').replace(/[^a-z]/gi, '').toUpperCase(); return v ? E.sol.includes(v) || 'Hmm, ça ne colle pas avec toutes les phrases. On les relit ?' : null; };
  },
  visites(z, E) {
    const P = ['Cornil', 'Bourgmestre', 'Tijl'], D = ['plan', 'registre', 'carte'], v = Array(6).fill(''); const nom = { plan: 'Plan du beffroi', registre: 'Registre', carte: 'Carte du canal' };
    z.innerHTML = `<div class="vis">${[14, 15, 16].map((h, i) => `<b>${h} h</b><button class="bt" data-k="${i * 2}">Qui ?</button><button class="bt" data-k="${i * 2 + 1}">Quoi ?</button>`).join('')}</div>`;
    $$('button', z).forEach(b => b.onclick = () => { tic(); const k = +b.dataset.k, l = k % 2 ? D : P; v[k] = l[(l.indexOf(v[k]) + 1) % 3]; b.textContent = nom[v[k]] || v[k]; b.classList.add('on'); });
    return () => v.includes('') ? null : v.every((x, i) => x === E.sol[i]) || 'Un des souvenirs de Rosalie ne colle pas. On les relit un par un ?';
  },
  cruches(z, E, { msg, gagne }) {
    const C = [8, 5, 3]; let q, s, n, fini = false;
    const m = () => { z.innerHTML = `<div class="cr">${C.map((c, i) => `<button class="${s === i ? 'on' : ''}" aria-label="${c} litres, contient ${q[i]}"><i style="height:${c * 16}px"><u style="height:${q[i] / c * 100}%"></u></i><b>${q[i]} L</b><span>sur ${c}</span></button>`).join('')}</div><p style="text-align:center">Versements : ${n}</p>`;
      $$('.cr button', z).forEach((b, i) => b.onclick = () => { if (fini) return; tic();
        if (s === null) { if (q[i]) { s = i; msg('Et on le verse où ?'); } else msg('Celui-là est vide.', 'concentre'); return m(); }
        if (s !== i) { const d = Math.min(q[s], C[i] - q[i]); if (d) { q[s] -= d; q[i] += d; n++; Son.verse(); } else msg('Il est déjà plein.', 'concentre'); }
        s = null; m(); if (q.includes(4)) { fini = true; msg('Quatre litres pile !'); setTimeout(gagne, 700); } }); };
    const raz = () => { if (fini) return; q = [8, 0, 0]; s = null; n = 0; m(); }; raz(); return raz;
  },
  glisse(z, E, { msg, gagne, payer }) {
    let ps, n, passe = [], fini = false; z.innerHTML = `<div class="eau"></div><p style="text-align:center">Coups : <span id="cp">0</span></p>${E.aide ? '<div class="row"><button class="bt" id="ann">Annuler</button><button class="bt" id="pou">Coup de pouce</button></div>' : ''}`; const eau = $('.eau', z);
    const pose = (b, p) => b.style.cssText = `left:${p[0] / .06}%;top:${p[1] / .06}%;width:${(p[2] ? 1 : p[3]) / .06}%;height:${(p[2] ? p[3] : 1) / .06}%`;
    const libre = (i, x, y) => ps.every((p, j) => j === i || ![...Array(p[3])].some((_, k) => p[0] + (p[2] ? 0 : k) === x && p[1] + (p[2] ? k : 0) === y));
    const rail = E.decor === 'rail'; if (rail) { eau.style.background = '#6b5a52'; eau.style.setProperty('--sortie', '#6b5a52'); }
    const coque = (p, i) => { if (rail) return caisse(p, i); const L = p[3] * 50, r = i ? '#8a5a38' : '#b5403a', d = i ? '#6b4329' : '#8a2c2b', g = `<path d="M4 8H${L - 20}Q${L - 4} 14 ${L - 3} 25Q${L - 4} 36 ${L - 20} 42H4z" fill="${d}"/><path d="M8 12H${L - 22}Q${L - 10} 17 ${L - 9} 25Q${L - 10} 33 ${L - 22} 38H8z" fill="${r}"/>` + (i ? `<path d="M${L * .35} 12V38M${L * .62} 12V38" stroke="${d}" stroke-width="5"/>` : `<rect x="16" y="15" width="${L - 62}" height="20" rx="3" fill="#f2ead9"/><g fill="#f6a24e"><circle cx="32" cy="25" r="5"/><circle cx="54" cy="25" r="5"/><circle cx="76" cy="25" r="5"/></g>`);
      return p[2] ? `<svg viewBox="0 0 50 ${L}" preserveAspectRatio="none"><g transform="translate(50 0) rotate(90)">${g}</g></svg>` : `<svg viewBox="0 0 ${L} 50" preserveAspectRatio="none">${g}</svg>`; };
    // Prochain coup d'une solution la plus courte, depuis la position actuelle.
    const suivant = () => {
      const cle = a => a.join(''), d0 = ps.map(p => p[2] ? p[1] : p[0]), file = [[d0, null]], vu = new Set([cle(d0)]);
      for (let h = 0; h < file.length; h++) {
        const [a, pr] = file[h]; if (a[0] === 3) return pr;
        const g = new Uint8Array(36); ps.forEach((p, i) => { for (let k = 0; k < p[3]; k++) g[p[2] ? (a[i] + k) * 6 + p[0] : p[1] * 6 + a[i] + k] = 1; });
        ps.forEach((p, i) => { for (const s of [1, -1]) for (let k = 1; ; k++) { const l = s > 0 ? a[i] + p[3] - 1 + k : a[i] - k; if (l < 0 || l > 5 || g[p[2] ? l * 6 + p[0] : p[1] * 6 + l]) break; const b = a.slice(); b[i] += s * k; if (!vu.has(cle(b))) { vu.add(cle(b)); file.push([b, pr || [i, s * k]]); } } });
      }
      return null;
    };
    const bouge = (i, k) => { ps[i][ps[i][2] ? 1 : 0] += k; const b = $$('.bat', eau)[i]; pose(b, ps[i]); $('#cp').textContent = n; tic(); };
    if (E.aide) {
      $('#ann').onclick = () => { if (fini) return; const d = passe.pop(); if (!d) return msg('Rien à annuler.', 'concentre'); n--; bouge(d[0], -d[1]); };
      $('#pou').onclick = () => { if (fini) return; const c = suivant(); if (!c) return; const prix = payer(); passe.push(c); n++; bouge(c[0], c[1]); msg(`${c[0] ? 'Cette caisse-là' : 'Le chariot'}, comme ça. ${prix}`, 'concentre'); if (ps[0][0] === 3) { fini = true; setTimeout(gagne, 600); } };
    }
    const raz = () => { if (fini) return; ps = E.plan.map(p => p.slice()); passe = []; n = 0; $('#cp').textContent = 0;
      eau.innerHTML = ps.map((p, i) => `<div class="bat" role="button" tabindex="0" aria-label="${i ? 'Barque' : 'Péniche'}">${coque(p, i)}</div>`).join('');
      $$('.bat', eau).forEach((b, i) => { pose(b, ps[i]); let d = null;
        const bornes = () => { const p = ps[i], a = p[2] ? 1 : 0; let lo = 0, hi = 0; while (p[a] + lo - 1 >= 0 && libre(i, p[2] ? p[0] : p[0] + lo - 1, p[2] ? p[1] + lo - 1 : p[1])) lo--; while (p[a] + p[3] + hi < 6 && libre(i, p[2] ? p[0] : p[0] + p[3] + hi, p[2] ? p[1] + p[3] + hi : p[1])) hi++; return [lo, hi]; };
        const fin = k => { if (k) { passe.push([i, k]); ps[i][ps[i][2] ? 1 : 0] += k; n++; $('#cp').textContent = n; tic(); } pose(b, ps[i]); b.style.transition = 'none'; if (ps[0][0] === 3 && !fini) { fini = true; msg('Elle passe !'); setTimeout(gagne, 600); } };
        b.onpointerdown = e => { if (fini) return; try { b.setPointerCapture(e.pointerId); } catch (x) {} d = { o: ps[i][2] ? e.clientY : e.clientX, b: bornes(), v: 0 }; };
        b.onpointermove = e => { if (!d) return; const u = eau.clientWidth / 6; d.v = Math.max(d.b[0], Math.min(d.b[1], ((ps[i][2] ? e.clientY : e.clientX) - d.o) / u)); b.style.transform = ps[i][2] ? `translateY(${d.v * u}px)` : `translateX(${d.v * u}px)`; };
        b.onpointerup = b.onpointercancel = () => { if (!d) return; const k = Math.round(d.v); d = null; b.style.transform = ''; fin(k); };
        b.onkeydown = e => { const s = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key]; if (!s || fini || (ps[i][2] === 1) !== /Up|Down/.test(e.key)) return; e.preventDefault(); const [lo, hi] = bornes(); if (s < 0 ? lo : hi) fin(s); };
      }); };
    raz(); return raz;
  },
  cadenas(z, E) {
    const v = [0, 0, 0], f = d => `<svg viewBox="0 0 22 14"><path d="${d}" fill="none" stroke="#ffd58a" stroke-width="3.5" stroke-linecap="round"/></svg>`;
    z.innerHTML = `<div class="cad">${v.map((_, i) => `<div><button aria-label="Augmenter le chiffre ${i + 1}" data-i="${i}" data-d="1">${f('M3 11L11 3L19 11')}</button><b>0</b><button aria-label="Diminuer le chiffre ${i + 1}" data-i="${i}" data-d="9">${f('M3 3L11 11L19 3')}</button></div>`).join('')}</div>`;
    $$('button', z).forEach(b => b.onclick = () => { tic(); const i = +b.dataset.i; v[i] = (v[i] + +b.dataset.d) % 10; $$('b', z)[i].textContent = v[i]; });
    return () => v.join('') === E.sol || 'Clac ! Non. Ce code contredit un des essais de Cornil.';
  },
  tringles(z, E, { msg, gagne }) {
    // bits : haut 1, droite 2, bas 4, gauche 8
    let g, r, fini = false; const D = [[1, 0, -1, 4], [2, 1, 0, 8], [4, 0, 1, 1], [8, -1, 0, 2]], CL = [0, 2, 3];
    const tourne = (v, n) => { for (let i = 0; i < n % 4; i++) v = (v << 1 & 15) | v >> 3; return v; };
    const clo = `<svg viewBox="0 0 50 50"><path d="M25 8V4M10 38Q15 32 15 22Q15 9 25 9T35 22Q35 32 40 38z" fill="currentColor" stroke="currentColor" stroke-width="3"/><circle cx="25" cy="43" r="4" fill="currentColor"/></svg>`;
    const etat = () => { const val = g.map((v, i) => tourne(v, r[i])), on = new Set(); if (val[16] & 4) { const f = [16]; on.add(16); while (f.length) { const c = f.pop(), x = c % 4, y = c / 4 | 0; for (const [b, a, e, o] of D) { const X = x + a, Y = y + e, k = X + Y * 4; if (val[c] & b && X >= 0 && X < 4 && Y >= 0 && Y < 5 && val[k] & o && !on.has(k)) { on.add(k); f.push(k); } } } } return [on, CL.filter(c => on.has(c) && val[c] & 1)]; };
    const peint = () => { const [on, ok] = etat(); $$('.tri button', z).forEach((b, i) => { b.style.color = on.has(i) ? '#ffd58a' : '#b08a6c'; b.firstChild.style.transform = `rotate(${r[i] * 90}deg)`; }); $$('[data-cl]', z).forEach(s => s.style.color = ok.includes(+s.dataset.cl) ? '#ffd58a' : '#8b6a55'); return ok; };
    const raz = () => { if (fini) return; g = E.grille.slice(); r = Array(20).fill(0);
      z.innerHTML = `<div class="tri">${[0, 1, 2, 3].map(i => CL.includes(i) ? `<span data-cl="${i}">${clo}</span>` : '<span></span>').join('')}${g.map((v, i) => `<button aria-label="Tringle ${i + 1}"><svg viewBox="0 0 50 50"><path d="${[[1, 'M25 25V0'], [2, 'M25 25H50'], [4, 'M25 25V50'], [8, 'M25 25H0']].filter(a => v & a[0]).map(a => a[1]).join('')}" stroke="currentColor" stroke-width="9" fill="none"/><circle cx="25" cy="25" r="8" fill="currentColor"/></svg></button>`).join('')}<span style="color:#ffd58a"><svg viewBox="0 0 50 50"><path d="M25 0V16" stroke="currentColor" stroke-width="9"/><rect x="5" y="16" width="40" height="24" rx="3" fill="currentColor"/><path d="M15 18V38M25 18V38M35 18V38" stroke="#4a2f24" stroke-width="3"/></svg></span></div>`;
      let avant = peint().length;
      $$('.tri button', z).forEach((b, i) => b.onclick = () => { if (fini) return; r[i]++; tic(); const k = peint().length; if (k > avant) Son.cloche([79, 83, 86][k - 1]); avant = k; if (k === 3) { fini = true; msg('Écoutez ! Elles répondent !'); setTimeout(gagne, 900); } }); };
    raz(); return raz;
  },
  phrase(z, E) {
    const v = E.lignes.map(() => -1);
    z.innerHTML = E.lignes.map((l, i) => `<div class="lig"><span>${l[0]}</span><button class="bt" data-i="${i}">Touche pour choisir</button></div>`).join('');
    $$('button', z).forEach((b, i) => b.onclick = () => { tic(); v[i] = (v[i] + 1) % E.lignes[i][1].length; b.textContent = E.lignes[i][1][v[i]]; b.classList.add('on'); });
    return () => { if (v.includes(-1)) return null; const n = v.filter((x, i) => x === E.sol[i]).length; return n === 3 || (n ? `On approche. ${n === 1 ? 'Une seule réponse est juste' : 'Deux réponses sont justes'} sur trois.` : 'Rien ne colle. On relit le carnet ?'); };
  }
};

/* ---- fin ---- */
const fin = ch => dialogue(ch.fin, () => {
  S.chap++; save(); Son.minuit();
  const suite = EP.chap[S.chap], ids = IDS.filter(i => ENIGMES[i].lieu <= ch.dernier), sur = ids.reduce((a, i) => a + ENIGMES[i].pts, 0);
  voir(`<h1 style="margin-top:auto">${ch.titre}</h1><img src="${im(ch.img)}" alt="" style="margin:0"><p>${esc(ch.texte)}</p><strong>${ids.reduce((a, i) => a + (S.res[i] || 0), 0)} points sur ${sur}</strong><button class="b or">${suite ? 'Chapitre suivant' : 'Retour au titre'}</button>`, 'ok');
  $('.ok .b').onclick = () => { tic(); suite ? scene(suite.premier) : titre(); };
});

/* ---- démarrage ---- */
const start = d => {
  let lu = d && d.S; if (!lu) { try { lu = JSON.parse(localStorage.getItem(CLE)); } catch (e) {} }
  if (lu && lu.v === 1) { S = { ...neuf(), ...lu }; if (lu.fini && !lu.chap) S.chap = 1; }
  Son.regle(S.son);
  titre();
  setTimeout(() => [...LIEUX.map(l => l.img || l.id), ...EP.flous.map(f => f + '-flou'), ...Object.values(QUI).flatMap(q => Object.values(q.img)), 'carte'].forEach(n => { new Image().src = im(n); }), 300);
};
const hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(() => ({ S }));
if (hot && hot.ready) hot.ready(start); else start((hot && hot.data) || {});
}

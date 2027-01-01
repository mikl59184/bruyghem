// Moteur du jeu : écrans, énigmes, sons, sauvegarde.
{
const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const stage = $('#s'), CLE = 'bruyghem-1', IDS = Object.keys(ENIGMES);
const neuf = () => ({ v: 1, commence: false, lieu: 0, vus: {}, res: {}, ind: {}, err: {}, pieces: 5, pris: {}, fini: false, son: true });
let S = neuf(), fit = null;
const save = () => { try { localStorage.setItem(CLE, JSON.stringify(S)); } catch (e) {} };
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const im = n => `img/${n}.webp`;
const score = () => Object.values(S.res).reduce((a, b) => a + b, 0), total = IDS.reduce((a, i) => a + ENIGMES[i].pts, 0);
const faites = () => IDS.filter(i => i in S.res).length;
const duLieu = n => IDS.filter(i => ENIGMES[i].lieu === n);
const lieuFini = n => duLieu(n).every(i => i in S.res);
const ouvert = n => n === 0 || (ouvert(n - 1) && lieuFini(n - 1));

/* ---- sons (voir musique.js) ---- */
const tic = Son.tic, faux = Son.faux, bravo = Son.bravo;
const HP = () => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/>${S.son ? '<path d="M16.5 9q2 3 0 6M19 6.5q4 5.5 0 11"/>' : '<path d="M16.5 9.5l5 5M21.5 9.5l-5 5"/>'}</svg>`;
const hp = () => `<button class="hp" aria-label="${S.son ? 'Couper' : 'Activer'} le son">${HP()}</button>`;
const bascule = () => { S.son = !S.son; save(); Son.regle(S.son); if (S.son) tic(); };
stage.addEventListener('click', e => { const b = e.target.closest('.hp'); if (b) { e.stopPropagation(); bascule(); b.innerHTML = HP(); b.setAttribute('aria-label', (S.son ? 'Couper' : 'Activer') + ' le son'); } });

/* ---- outils d'affichage ---- */
const voir = (html, cls = '') => { fit = null; stage.innerHTML = `<div class="v ap ${cls}">${html}</div>`; };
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
  voir(`<img src="${im('titre')}" alt="Augustine et Basile, de dos, devant le beffroi éclairé">
  <div class="h"><h1>Le Carillon<br>de Bruyghem</h1><p>Épisode 1, la cloche disparue</p></div>
  <div class="f">${S.commence ? '<button class="b or" id="rep">Reprendre l’enquête</button>' : ''}
  ${Installer.possible() ? `<button class="b li ins" id="ins"><img src="icones/icone-192.png" alt="">Installer sur l’écran d’accueil</button>` : ''}
  <div class="row"><button class="b ${S.commence ? 'li' : 'or'}" id="nou">${S.commence ? 'Recommencer' : 'Commencer'}</button><button class="b li" id="son">${S.son ? 'Couper le son' : 'Activer le son'}</button></div>${S.fini ? '<a class="lien" href="episode2/">Jouer à l’épisode 2</a>' : ''}</div>`, 'ti'); Son.theme('titre');
  const debut = () => { const son = S.son; S = neuf(); S.son = son; S.commence = true; save(); dialogue(INTRO.map(l => ['place', ...l]), () => scene(0)); };
  if (S.commence) $('#rep').onclick = () => { tic(); scene(S.lieu); };
  $('#nou').onclick = () => {
    if (!S.commence) return debut();
    const v = document.createElement('div'); v.className = 'voile';
    v.innerHTML = '<div><p>Recommencer efface ta partie en cours. Tu veux vraiment repartir de zéro ?</p><button class="b or">Tout recommencer</button><button class="b li">Garder ma partie</button></div>';
    stage.append(v); const [a, b] = $$('button', v); a.onclick = debut; b.onclick = () => v.remove();
  };
  if ($('#ins')) $('#ins').onclick = () => { tic(); Installer.lancer(stage, titre); };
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
    if (d !== dec) { dec = d; Son.theme(d); droite = null; $('.bg').src = im(d + '-flou'); }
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
const entete = n => `<div class="top"><div class="nom">${n}</div><span style="flex:1"></span><div class="cpt">Énigmes ${faites()}/10 &nbsp; Pièces ${S.pieces}</div></div>`;
const scene = (n, texte) => {
  if (lieuFini(4) && !S.fini) return fin();
  S.lieu = n; save();
  const L = LIEUX[n], pret = n < 4 && lieuFini(n);
  const badge = (o, x, y) => o.e && !(o.e in S.res) && (!o.apres || o.apres in S.res) ? `<span class="bad" style="${px(x, y)}">!</span>` : '';
  voir(`<div class="pic"><div class="in"><img class="bg" src="${im(L.id)}" alt="${L.nom}">
  ${L.persos.map(p => `<div class="p" style="${px(p.x, 1244 - p.w * 4 / 3, p.w, p.w * 1135 / 864)}"><img src="${im(Object.values(QUI[p.q].img)[0])}" alt="" style="width:100%"></div>`).join('')}
  ${L.objets.map((o, i) => `<button class="z" data-o="${i}" aria-label="${o.n}" style="${px(...o.zone)}"></button>`).join('')}
  ${L.persos.map((o, i) => `<button class="z" data-p="${i}" aria-label="Parler à ${QUI[o.q].nom}" style="${px(...o.zone)}"></button>`).join('')}
  ${L.pieces.map((c, i) => S.pris[L.id + i] ? '' : `<button class="c" data-c="${i}" aria-label="Ramasser une pièce" style="${px(...c)}"></button>`).join('')}
  ${L.objets.map(o => badge(o, o.zone[0] + o.zone[2] / 2, o.zone[1] + 20)).join('')}${L.persos.map(o => badge(o, o.zone[0] + o.zone[2] * .88, o.zone[1] + 30)).join('')}
  </div></div>${entete(L.court || L.nom)}
  <div class="pan"><p aria-live="polite">${esc(texte || (pret ? 'Plus rien à apprendre ici pour l’instant. Un nouveau lieu t’attend sur la carte.' : L.texte))}</p>
  <div class="row"><button class="b ${pret && !(n + 1 in S.vus) ? 'or' : 'li'}" id="map">Carte</button><button class="b li" id="car">Carnet</button><button class="b li" id="men">Menu</button>${hp()}</div></div>`);
  S.vus[n] = 1; save(); Son.theme(L.id); fit = caler; caler();
  const dire = t => { tic(); $('.pan p').textContent = t; };
  const joue = o => dialogue(ENIGMES[o.e].avant.map(l => [L.id, ...l]), () => enigme(o.e));
  $$('[data-o]').forEach(b => b.onclick = () => { const o = L.objets[b.dataset.o]; if (!o.e || o.e in S.res) return dire(o.t); if (o.apres && !(o.apres in S.res)) return dire(o.avant); tic(); joue(o); });
  $$('[data-p]').forEach(b => b.onclick = () => { const o = L.persos[b.dataset.p]; if (o.e in S.res) return dire(o.idle); tic(); joue(o); });
  $$('[data-c]').forEach(b => b.onclick = () => { S.pris[L.id + b.dataset.c] = 1; S.pieces++; save(); b.remove(); Son.piece(); $('.cpt').innerHTML = `Énigmes ${faites()}/10 &nbsp; Pièces ${S.pieces}`; $('.pan p').textContent = 'Une pièce ! De quoi payer un indice.'; });
  $('#map').onclick = () => { tic(); carte(); }; $('#car').onclick = () => { tic(); carnet(); }; $('#men').onclick = () => { tic(); titre(); };
};

/* ---- carte ---- */
const carte = () => {
  voir(`<div class="pic"><div class="in"><img class="bg" src="${im('carte')}" alt="Bruyghem vue du ciel">${LIEUX.map((l, i) => `<button class="pin ${ouvert(i) && !(i in S.vus) ? 'new' : ''}" data-i="${i}" style="${px(...l.pin)}" ${ouvert(i) ? '' : 'disabled'}>${l.court || l.nom}</button>`).join('')}</div></div>${entete('Bruyghem')}
  <div class="pan"><p style="min-height:0">${S.fini ? 'L’affaire est close. Tu peux flâner où tu veux.' : 'Où veux-tu aller ? Les lieux s’ouvrent quand les énigmes du précédent sont résolues.'}</p><button class="b li">Retour</button></div>`);
  Son.theme('titre'); fit = caler; caler();
  $$('.pin').forEach(b => b.onclick = () => { tic(); scene(+b.dataset.i); });
  $('.pan .b').onclick = () => { tic(); scene(S.lieu); };
};

/* ---- carnet ---- */
const carnet = () => {
  const r = IDS.filter(i => i in S.res);
  voir(`<header><h1>Carnet</h1><button class="b li">Fermer</button></header><div class="cor">
  <h2>Ce que nous savons</h2>${r.length ? `<ul><li>La cloche Mathilde, huit cents kilos, a disparu. Basile surveillait la porte.</li>${r.map(i => `<li>${esc(ENIGMES[i].note)}</li>`).join('')}</ul>` : '<p>Une cloche de huit cents kilos a disparu, et Basile surveillait la porte. C’est un début.</p>'}
  <h2>Énigmes résolues, ${score()} points</h2>${r.length ? r.map(i => `<button class="bt" data-e="${i}"><span>${ENIGMES[i].nom}</span><span>${S.res[i]}/${ENIGMES[i].pts}</span></button>`).join('') + '<p>Touche une énigme pour la rejouer, sans changer tes points.</p>' : '<p>Aucune pour l’instant.</p>'}</div>`, 'ca');
  $('header .b').onclick = () => { tic(); scene(S.lieu); };
  $$('[data-e]').forEach(b => b.onclick = () => { tic(); enigme(b.dataset.e, true); });
};

/* ---- énigmes ---- */
const enigme = (id, rejoue = false) => {
  const E = ENIGMES[id], auto = ['cruches', 'glisse', 'tringles'].includes(E.type);
  const vaut = () => Math.round(E.pts * Math.max(.5, 1 - .1 * (S.err[id] || 0)));
  const quitte = () => rejoue ? carnet() : scene(E.lieu);
  voir(`<header><div><span>Énigme ${IDS.indexOf(id) + 1}, <span id="val">${vaut()}</span> points</span><span style="display:flex;gap:10px;align-items:center">${hp()}<button id="q">Quitter</button></span></div><h1>${E.nom}</h1></header>
  <div class="cor"><p>${esc(E.enonce)}</p>${E.faits ? `<ul>${E.faits.map(f => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}<div id="z" style="display:flex;flex-direction:column;gap:12px"></div>
  ${E.type === 'phrase' ? `<details class="mem"><summary>Relire le carnet</summary><ul>${IDS.filter(i => i in S.res && i !== id).map(i => `<li>${esc(ENIGMES[i].note)}</li>`).join('')}</ul></details>` : ''}<div class="msg"><i></i><p aria-live="polite">Prenons notre temps. Un indice coûte une pièce.</p></div></div>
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
    $('.ok .b').onclick = () => { tic(); rejoue ? carnet() : E.apres.length ? dialogue(E.apres.map(l => [LIEUX[E.lieu].id, ...l]), () => scene(E.lieu)) : scene(E.lieu); };
  };
  const rate = t => { faux(); if (!rejoue) { S.err[id] = (S.err[id] || 0) + 1; save(); $('#val').textContent = vaut(); } msg(t || 'Pas tout à fait. On relit l’énoncé ensemble ?', 'inquiet'); };
  const verif = JEUX[E.type]($('#z'), E, { msg, gagne });
  if (!auto) $('#val2').onclick = () => { const r = verif(); if (r === true) gagne(); else if (r === null) msg('Il manque encore une réponse.', 'concentre'); else rate(typeof r === 'string' ? r : ''); };
  else $('#raz').onclick = () => { tic(); verif(); };
};

const JEUX = {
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
    z.innerHTML = '<div class="chi"><span>CLOCHE devient</span>DMPDIF<span>et ce papier dit</span>USBQQF</div><input id="mot" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Ta réponse" placeholder="6 lettres">';
    $('#mot').onkeydown = e => { if (e.key === 'Enter') { e.target.blur(); $('#val2').click(); } };
    return () => { const v = $('#mot').value.trim().toUpperCase(); return v ? v === E.sol || 'Hmm, ça ne veut rien dire. On compare encore CLOCHE et DMPDIF ?' : null; };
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
  glisse(z, E, { msg, gagne }) {
    let ps, n, fini = false; z.innerHTML = '<div class="eau"></div><p style="text-align:center">Coups : <span id="cp">0</span></p>'; const eau = $('.eau', z);
    const pose = (b, p) => b.style.cssText = `left:${p[0] / .06}%;top:${p[1] / .06}%;width:${(p[2] ? 1 : p[3]) / .06}%;height:${(p[2] ? p[3] : 1) / .06}%`;
    const libre = (i, x, y) => ps.every((p, j) => j === i || ![...Array(p[3])].some((_, k) => p[0] + (p[2] ? 0 : k) === x && p[1] + (p[2] ? k : 0) === y));
    const coque = (p, i) => { const L = p[3] * 50, r = i ? '#8a5a38' : '#b5403a', d = i ? '#6b4329' : '#8a2c2b', g = `<path d="M4 8H${L - 20}Q${L - 4} 14 ${L - 3} 25Q${L - 4} 36 ${L - 20} 42H4z" fill="${d}"/><path d="M8 12H${L - 22}Q${L - 10} 17 ${L - 9} 25Q${L - 10} 33 ${L - 22} 38H8z" fill="${r}"/>` + (i ? `<path d="M${L * .35} 12V38M${L * .62} 12V38" stroke="${d}" stroke-width="5"/>` : `<rect x="16" y="15" width="${L - 62}" height="20" rx="3" fill="#f2ead9"/><g fill="#f6a24e"><circle cx="32" cy="25" r="5"/><circle cx="54" cy="25" r="5"/><circle cx="76" cy="25" r="5"/></g>`);
      return p[2] ? `<svg viewBox="0 0 50 ${L}" preserveAspectRatio="none"><g transform="translate(50 0) rotate(90)">${g}</g></svg>` : `<svg viewBox="0 0 ${L} 50" preserveAspectRatio="none">${g}</svg>`; };
    const raz = () => { if (fini) return; ps = E.plan.map(p => p.slice()); n = 0; $('#cp').textContent = 0;
      eau.innerHTML = ps.map((p, i) => `<div class="bat" role="button" tabindex="0" aria-label="${i ? 'Barque' : 'Péniche'}">${coque(p, i)}</div>`).join('');
      $$('.bat', eau).forEach((b, i) => { pose(b, ps[i]); let d = null;
        const bornes = () => { const p = ps[i], a = p[2] ? 1 : 0; let lo = 0, hi = 0; while (p[a] + lo - 1 >= 0 && libre(i, p[2] ? p[0] : p[0] + lo - 1, p[2] ? p[1] + lo - 1 : p[1])) lo--; while (p[a] + p[3] + hi < 6 && libre(i, p[2] ? p[0] : p[0] + p[3] + hi, p[2] ? p[1] + p[3] + hi : p[1])) hi++; return [lo, hi]; };
        const fin = k => { if (k) { ps[i][ps[i][2] ? 1 : 0] += k; n++; $('#cp').textContent = n; tic(); } pose(b, ps[i]); if (ps[0][0] === 3 && !fini) { fini = true; msg('Elle passe !'); setTimeout(gagne, 600); } };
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
const fin = () => dialogue(FIN, () => {
  S.fini = true; save(); Son.minuit();
  const p = score();
  voir(`<h1 style="margin-top:auto">À suivre…</h1><img src="${im('aug-surprise')}" alt="Augustine, surprise" style="margin:0"><p>Fin de l’épisode 1. La cloche disparue est retrouvée. Mais qui a sonné minuit ?</p><strong>${p} points sur ${total}</strong><p>${p === total ? 'Sans une seule erreur. Augustine te confierait sa loupe.' : p > total * .85 ? 'Augustine hoche la tête. Venant d’elle, c’est énorme.' : 'L’enquête est bouclée. Basile veut déjà recommencer.'}</p><a class="lien" href="episode2/">Jouer à l’épisode 2</a><button class="b or">Retour au titre</button>`, 'ok');
  $('.ok .b').onclick = () => { tic(); titre(); };
});

/* ---- démarrage ---- */
const start = d => {
  let lu = d && d.S; if (!lu) { try { lu = JSON.parse(localStorage.getItem(CLE)); } catch (e) {} }
  if (lu && lu.v === 1) S = { ...neuf(), ...lu };
  Son.regle(S.son);
  titre();
  setTimeout(() => [...LIEUX.flatMap(l => [l.id, l.id + '-flou']), ...Object.values(QUI).flatMap(q => Object.values(q.img)), 'carte'].forEach(n => { new Image().src = im(n); }), 300);
};
const hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(() => ({ S }));
if (hot && hot.ready) hot.ready(start); else start((hot && hot.data) || {});
}

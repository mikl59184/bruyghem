// Musique et sons : tout est synthétisé, rien à télécharger.
// Thème : t = durée d'une croche, n = croches par mesure, acc = accords [basse, notes...], mel = une mesure par accord (0 = silence).
const THEMES = {
  crypte: { t: .48, n: 6, chant: 'cloche', pad: 1.3, arp: '',
    acc: [[26, 50, 53, 57], [26, 50, 53, 57], [22, 50, 53, 58], [21, 49, 52, 57], [26, 50, 53, 57], [29, 48, 53, 57], [31, 50, 55, 58], [21, 49, 52, 57]],
    mel: [[69, 0, 0, 0, 0, 0], [0, 0, 0, 65, 0, 64], [62, 0, 0, 0, 0, 0], [0, 0, 0, 61, 0, 0], [69, 0, 0, 0, 74, 0], [72, 0, 0, 0, 0, 0], [70, 0, 0, 67, 0, 0], [69, 0, 0, 0, 0, 0]] },
  moulin: { t: .27, n: 6, chant: 'souffle', pad: .7, arp: 'corde',
    acc: [[45, 60, 64, 69], [43, 59, 62, 67], [41, 60, 65, 69], [40, 59, 64, 68], [45, 60, 64, 69], [43, 59, 62, 67], [38, 57, 62, 65], [40, 59, 64, 68]],
    mel: [[76, 0, 0, 72, 0, 74], [74, 0, 0, 0, 0, 0], [72, 0, 0, 69, 0, 72], [71, 0, 0, 0, 0, 0], [76, 0, 0, 79, 0, 76], [74, 0, 0, 71, 0, 0], [69, 0, 71, 72, 0, 74], [71, 0, 0, 0, 0, 0]] },
  souterrains: { t: .44, n: 8, chant: 'boite', pad: 1.2, arp: '',
    acc: [[29, 53, 56, 60], [29, 53, 56, 60], [25, 53, 56, 61], [24, 52, 55, 60]],
    mel: [[0, 0, 84, 0, 0, 0, 0, 80], [0, 0, 0, 0, 77, 0, 0, 0], [0, 0, 80, 0, 0, 0, 0, 77], [0, 0, 0, 0, 76, 0, 0, 0]] },
  fonderie: { t: .29, n: 8, chant: 'souffle', pad: .6, arp: 'corde',
    acc: [[38, 57, 62, 65], [38, 57, 62, 65], [36, 55, 60, 64], [34, 58, 62, 65], [38, 57, 62, 65], [41, 57, 60, 65], [43, 58, 62, 67], [45, 57, 61, 64]],
    mel: [[69, 0, 0, 0, 65, 0, 67, 0], [69, 0, 0, 0, 0, 0, 0, 0], [67, 0, 0, 0, 64, 0, 65, 0], [62, 0, 0, 0, 0, 0, 0, 0], [69, 0, 0, 0, 74, 0, 72, 0], [69, 0, 0, 0, 65, 0, 0, 0], [70, 0, 69, 0, 67, 0, 65, 0], [64, 0, 0, 0, 0, 0, 0, 0]] },
  beguinage: { t: .4, n: 6, chant: 'boite', pad: .9, arp: '',
    acc: [[40, 59, 64, 67], [36, 60, 64, 67], [43, 59, 62, 67], [47, 59, 63, 66], [40, 59, 64, 67], [45, 60, 64, 69], [36, 60, 64, 67], [47, 59, 63, 66]],
    mel: [[83, 0, 0, 0, 79, 0], [76, 0, 0, 0, 0, 0], [74, 0, 0, 79, 0, 0], [78, 0, 0, 0, 0, 0], [83, 0, 0, 0, 88, 0], [84, 0, 0, 81, 0, 0], [79, 0, 78, 76, 0, 0], [75, 0, 0, 0, 0, 0]] },
  pont: { t: .46, n: 6, chant: 'cloche', pad: 1.3, arp: '',
    acc: [[33, 57, 60, 64], [33, 57, 60, 63], [29, 57, 60, 65], [28, 56, 59, 64]],
    mel: [[0, 0, 0, 76, 0, 0], [75, 0, 0, 0, 0, 0], [0, 0, 0, 72, 0, 0], [71, 0, 0, 0, 68, 0]] },
  titre: { t: .3, n: 6, chant: 'cloche', pad: .5, arp: 'boite',
    acc: [[38, 62, 65, 69], [46, 62, 65, 70], [43, 62, 67, 70], [45, 61, 64, 69], [38, 62, 65, 69], [41, 60, 65, 69], [45, 61, 64, 67], [38, 62, 65, 69]],
    mel: [[74, 0, 0, 77, 0, 76], [74, 0, 0, 70, 0, 0], [70, 0, 72, 74, 0, 70], [69, 0, 0, 0, 0, 0], [74, 0, 0, 77, 0, 79], [81, 0, 0, 77, 0, 0], [76, 0, 77, 76, 0, 73], [74, 0, 0, 0, 0, 0]] },
  place: { t: .25, n: 6, chant: 'boite', pad: .7, arp: 'corde',
    acc: [[43, 62, 67, 70], [43, 62, 67, 70], [48, 63, 67, 72], [50, 62, 66, 69], [43, 62, 67, 70], [46, 62, 65, 70], [50, 60, 66, 69], [43, 62, 67, 70]],
    mel: [[79, 0, 78, 79, 0, 82], [81, 0, 79, 74, 0, 0], [75, 0, 74, 75, 0, 79], [78, 0, 0, 74, 0, 0], [79, 0, 78, 79, 0, 82], [86, 0, 84, 82, 0, 0], [81, 0, 82, 81, 0, 78], [79, 0, 0, 0, 0, 0]] },
  archives: { t: .36, n: 6, chant: 'boite', pad: .9, arp: '',
    acc: [[45, 60, 64, 69], [41, 60, 65, 69], [38, 62, 65, 69], [40, 59, 64, 68], [45, 60, 64, 69], [48, 60, 64, 67], [41, 60, 65, 69], [40, 59, 64, 68]],
    mel: [[76, 0, 0, 0, 72, 0], [77, 0, 0, 76, 0, 0], [74, 0, 0, 0, 69, 0], [71, 0, 0, 68, 0, 0], [76, 0, 0, 0, 81, 0], [79, 0, 0, 76, 0, 0], [77, 0, 76, 74, 0, 72], [71, 0, 0, 0, 0, 0]] },
  ruelle: { t: .24, n: 8, chant: 'corde', pad: .35, arp: 'corde',
    acc: [[40, 59, 64, 67], [40, 59, 64, 67], [45, 60, 64, 69], [47, 59, 63, 66], [40, 59, 64, 67], [48, 60, 64, 67], [45, 60, 64, 69], [47, 59, 63, 66]],
    mel: [[76, 0, 0, 79, 0, 0, 78, 0], [76, 0, 75, 0, 76, 0, 0, 0], [72, 0, 0, 76, 0, 0, 74, 0], [71, 0, 0, 0, 0, 0, 0, 0], [76, 0, 0, 79, 0, 0, 83, 0], [84, 0, 83, 0, 79, 0, 0, 0], [81, 0, 79, 0, 76, 0, 72, 0], [75, 0, 0, 0, 71, 0, 0, 0]] },
  quai: { t: .31, n: 6, chant: 'souffle', pad: .8, arp: 'corde',
    acc: [[36, 60, 63, 67], [44, 60, 63, 68], [41, 60, 65, 68], [43, 59, 62, 67], [36, 60, 63, 67], [39, 58, 63, 67], [43, 59, 65, 67], [36, 60, 63, 67]],
    mel: [[75, 0, 0, 0, 74, 72], [72, 0, 0, 0, 0, 0], [72, 0, 0, 0, 74, 75], [74, 0, 0, 0, 0, 0], [79, 0, 0, 0, 77, 75], [75, 0, 0, 0, 0, 0], [74, 0, 0, 75, 0, 71], [72, 0, 0, 0, 0, 0]] },
  beffroi: { t: .42, n: 6, chant: 'cloche', pad: 1, arp: '',
    acc: [[38, 57, 62, 65], [34, 58, 62, 65], [41, 57, 60, 65], [45, 57, 61, 64]],
    mel: [[81, 0, 0, 0, 77, 0], [74, 0, 0, 0, 0, 0], [72, 0, 0, 77, 0, 0], [76, 0, 0, 0, 73, 0]] },
  enigme: { t: .27, n: 8, chant: 'boite', pad: .25, arp: 'corde',
    acc: [[41, 60, 65, 69], [41, 60, 65, 69], [46, 58, 62, 65], [48, 60, 64, 67], [38, 57, 62, 65], [43, 58, 62, 67], [48, 58, 64, 67], [41, 60, 65, 69]],
    mel: [[0, 0, 81, 0, 0, 0, 79, 0], [77, 0, 0, 0, 0, 0, 0, 0], [0, 0, 77, 0, 0, 0, 74, 0], [76, 0, 0, 0, 0, 0, 0, 0], [0, 0, 77, 0, 0, 0, 81, 0], [79, 0, 0, 0, 74, 0, 0, 0], [0, 0, 76, 0, 0, 0, 79, 0], [77, 0, 0, 0, 0, 0, 0, 0]] }
};

const Son = (() => {
  let ac = null, sortie, salle, actif = true, voulu = 'titre', joue = null;
  const F = n => 440 * 2 ** ((n - 69) / 12);
  const init = () => {
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
    ac = new (window.AudioContext || window.webkitAudioContext)();
    const k = ac.createDynamicsCompressor(); k.threshold.value = -16; k.ratio.value = 4; k.connect(ac.destination);
    sortie = ac.createGain(); sortie.gain.value = 1.8; sortie.connect(k);
    const L = Math.floor(ac.sampleRate * 2.2), b = ac.createBuffer(2, L, ac.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < L; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / L) ** 3; }
    salle = ac.createConvolver(); salle.buffer = b; const g = ac.createGain(); g.gain.value = .35; salle.connect(g); g.connect(sortie);
    setInterval(boucle, 250);
  };
  const note = (dest, type, f, t, g, att, d) => {
    const o = ac.createOscillator(), v = ac.createGain(); o.type = type; o.frequency.value = f;
    v.gain.setValueAtTime(.0001, t); v.gain.linearRampToValueAtTime(g, t + att); v.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(v); v.connect(dest); o.start(t); o.stop(t + d + .05);
  };
  const I = {
    cloche: (d, n, t, g, l = 2.8) => [[.5, .3, 1.2], [1, 1, 1], [1.2, .35, .7], [2, .5, .6], [3.01, .18, .35], [4.2, .08, .2]].forEach(([m, a, k]) => note(d, 'sine', F(n) * m, t, g * a, .005, l * k)),
    boite: (d, n, t, g) => { note(d, 'sine', F(n), t, g, .003, 1.5); note(d, 'sine', F(n) * 3, t, g * .22, .002, .4); note(d, 'sine', F(n) * 5.4, t, g * .07, .002, .15); },
    corde: (d, n, t, g) => { note(d, 'triangle', F(n), t, g, .004, .5); note(d, 'sine', F(n) * 2, t, g * .25, .003, .22); },
    souffle: (d, n, t, g, l = 1.4) => { note(d, 'triangle', F(n), t, g, .09, l); note(d, 'triangle', F(n) * 1.004, t, g * .7, .12, l); note(d, 'sine', F(n) * 2, t, g * .2, .1, l * .8); }
  };
  const nappe = (d, ns, t, l, g) => {
    const f = ac.createBiquadFilter(), v = ac.createGain(); f.type = 'lowpass'; f.frequency.value = 900;
    v.gain.setValueAtTime(.0001, t); v.gain.linearRampToValueAtTime(g, t + l * .35); v.gain.linearRampToValueAtTime(.0001, t + l * 1.25); f.connect(v); v.connect(d);
    ns.forEach(n => [-4, 4].forEach(c => { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = F(n); o.detune.value = c; o.connect(f); o.start(t); o.stop(t + l * 1.3); }));
  };
  const mesure = (j, t) => {
    const T = j.T, k = j.m % T.acc.length, a = T.acc[k], l = T.t * T.n, tour = Math.floor(j.m / T.acc.length), d = j.g;
    nappe(d, a.slice(1), t, l, .022 * T.pad);
    I.corde(d, a[0] + 12, t, .13); note(d, 'triangle', F(a[0]), t, .12, .01, l * .8);
    if (T.arp) for (let i = 1; i < T.n; i++) if (T.n === 6 || i % 2 === 0 || i === 3) I[T.arp](d, a[1 + i % 3] + (T.arp === 'boite' ? 12 : 0), t + i * T.t, .045);
    // une reprise sur trois laisse respirer l'accompagnement
    if (tour % 3 !== 2) T.mel[k].forEach((n, i) => n && I[T.chant](d, n, t + i * T.t + Math.random() * .012, T.chant === 'cloche' ? .085 : .12));
  };
  const boucle = () => {
    if (!ac || ac.state !== 'running' || !actif || document.hidden) return;
    const now = ac.currentTime;
    if (!joue || joue.nom !== voulu) {
      if (joue) { const g = joue.g; g.gain.cancelScheduledValues(now); g.gain.setTargetAtTime(0, now, .3); setTimeout(() => g.disconnect(), 2500); }
      const g = ac.createGain(); g.gain.value = 1; g.connect(sortie); g.connect(salle);
      joue = { nom: voulu, T: THEMES[voulu], m: 0, g, p: now + .35 };
    }
    if (joue.p < now) joue.p = now + .1;
    while (joue.p < now + 1.2) { mesure(joue, joue.p); joue.p += joue.T.t * joue.T.n; joue.m++; }
  };
  const reveille = () => { if (!actif) return; try { if (!ac) init(); if (ac.state !== 'running') ac.resume().then(boucle, () => {}); } catch (e) { ac = null; } };
  // Les téléphones n'autorisent le son qu'à la fin d'un toucher : on écoute tous ces gestes.
  for (const e of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) document.addEventListener(e, reveille, true);
  document.addEventListener('visibilitychange', () => { if (!ac) return; document.hidden ? ac.suspend() : actif && ac.resume(); });
  const fx = f => { if (ac && actif && ac.state === 'running') f(ac.currentTime + .01); };
  return {
    theme: n => { if (THEMES[n]) { voulu = n; boucle(); } },
    regle: v => { actif = v; if (v) { if (ac) sortie.gain.setTargetAtTime(1.8, ac.currentTime, .05); reveille(); } else if (ac) { sortie.gain.setTargetAtTime(0, ac.currentTime, .05); } },
    tic: () => fx(t => I.boite(sortie, 91, t, .05)),
    verse: () => fx(t => I.corde(sortie, 79, t, .14)),
    piece: () => fx(t => { I.boite(sortie, 93, t, .2); I.boite(sortie, 98, t + .08, .2); }),
    faux: () => fx(t => { I.corde(sortie, 55, t, .22); I.corde(sortie, 54, t + .16, .22); }),
    bravo: () => fx(t => [74, 78, 81, 86].forEach((n, i) => I.cloche(sortie, n, t + i * .15, .16))),
    cloche: n => fx(t => I.cloche(sortie, n, t, .2)),
    minuit: () => fx(t => { for (let k = 0; k < 4; k++) I.cloche(sortie, 50, t + k * 1.6, .38, 6); })
  };
})();

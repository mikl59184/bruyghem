// Installation sur l'écran d'accueil. Possible seulement sur un vrai site (pas dans le cadre de Claude).
const Installer = (() => {
  const ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), android = /Android/.test(ua);
  const interne = /FBAN|FBAV|Instagram|musical_ly|TikTok|Bytedance|Messenger|Snapchat/i.test(ua);
  let cadre = true; try { cadre = window.self !== window.top; } catch (e) {}
  const installe = () => matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches || navigator.standalone === true;
  let invite = null, fait = false;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); invite = e; });
  addEventListener('appinstalled', () => { fait = true; const b = document.getElementById('ins'); if (b) b.remove(); });
  if (!cadre && 'serviceWorker' in navigator && location.protocol !== 'file:') addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  const ic = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const PARTAGE = ic('<path d="M12 15V3M8 6.5L12 3l4 3.5M8 10H5v11h14V10h-3"/>'), PLUS = ic('<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/>'), OK = ic('<path d="M4 13l5 5L20 6"/>'), POINTS = ic('<path d="M12 5h.01M12 12h.01M12 19h.01" stroke-width="4"/>'), GLOBE = ic('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3q-5 9 0 18q5-9 0-18"/>');
  const fiche = racine => {
    const pas = interne ? [[POINTS, 'Ouvre le menu de cette page (trois points ou icône de partage).'], [GLOBE, `Choisis « Ouvrir dans ${ios ? 'Safari' : 'Chrome'} » ou « dans le navigateur ».`], [PLUS, 'Reviens sur ce bouton pour installer le jeu.']]
      : ios ? [[PARTAGE, 'Touche le bouton Partager. S’il n’est pas visible, il est derrière les trois points.'], [PLUS, 'Fais défiler, puis choisis « Sur l’écran d’accueil ».'], [OK, 'Touche « Ajouter », en haut à droite.']]
      : [[POINTS, 'Ouvre le menu du navigateur, avec les trois points.'], [PLUS, 'Choisis « Installer l’application » ou « Ajouter à l’écran d’accueil ».'], [OK, 'Confirme : l’icône apparaît sur ton écran.']];
    const v = document.createElement('div'); v.className = 'voile ap';
    v.innerHTML = `<div role="dialog" aria-label="Installer le jeu"><div class="tet"><img src="icones/icone-192.png" alt=""><h2>Installer le jeu</h2></div><ol>${pas.map(p => `<li>${p[0]}<span>${p[1]}</span></li>`).join('')}</ol>${ios && !interne ? '<small>Sur iPhone, le jeu installé démarre une nouvelle partie. Mieux vaut l’installer avant de commencer.</small>' : ''}<button class="b or">J’ai compris</button></div>`;
    racine.append(v); v.querySelector('button').onclick = () => v.remove();
  };
  return {
    possible: () => !cadre && !installe() && !fait && (ios || android || !!invite),
    lancer: async (racine, apres) => { if (!invite) return fiche(racine); const p = invite; invite = null; p.prompt(); const r = await p.userChoice.catch(() => null); if (r && r.outcome === 'accepted') fait = true; apres(); }
  };
})();

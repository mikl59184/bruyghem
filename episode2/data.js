// Le Carillon de Bruyghem, épisode 2 : La première cloche. Chapitre 1.
// Coordonnées en pixels de l'image d'origine (756 x 1344). Réplique : [qui, expression, texte].
const EP = {
  cle: 'bruyghem-2', sous: 'Épisode 2, la première cloche', debut: 'place', decorFin: 'pont',
  alt: 'Augustine et Basile sur un pont enneigé, face à une silhouette grise',
  base: 'Chaque nuit, à minuit, douze coups sonnent. Pourtant, la tour est vide.',
  neige: ['place', 'beguinage', 'pont', 'titre', 'moulin', 'quai'],
  flous: ['place', 'fonderie', 'archives', 'beguinage', 'pont', 'moulin', 'quai', 'souterrains'],
};

const QUI = {
  A: { nom: 'Augustine', img: { s: 'aug-sourire', p: 'aug-pensive', u: 'aug-surprise', i: 'aug-inquiete' } },
  B: { nom: 'Basile', img: { j: 'bas-joyeux', i: 'bas-inquiet', c: 'bas-concentre' } },
  G: { nom: 'Godelieve', img: { '': 'boulangere' }, flip: 1 },
  V: { nom: 'Le bourgmestre', img: { '': 'bourgmestre' } },
  R: { nom: 'Rosalie', img: { '': 'archiviste' }, flip: 1 },
  F: { nom: 'Barend', img: { '': 'fondeur' }, flip: 1 },
  P: { nom: 'Sœur Bega', img: { '': 'beguine' }, flip: 1 },
  C: { nom: 'Cornil', img: { '': 'batelier' } },
  T: { nom: 'Tijl', img: { '': 'porteur' }, flip: 1 },
  O: { nom: 'Octave', img: { '': 'rival' }, flip: 1 },
  S: { nom: '???', img: { '': 'silhouette' }, flip: 1 }
};

const INTRO = [
  ['N', '', 'Trois semaines ont passé. Mathilde est à la fonderie, la tour est vide, et l’hiver est tombé d’un coup.'],
  ['N', '', 'Chaque nuit, à minuit, douze coups sonnent sur la ville. Si graves que les vitres en tremblent.'],
  ['B', 'i', 'Il n’y a pas de cloche là-haut, madame Augustine. J’ai vérifié deux fois. La deuxième, je suis redescendu en courant.'],
  ['A', 's', 'Une cloche qui sonne sans exister. Honoré aurait adoré.'],
  ['B', 'i', 'Les gens disent que c’est Mathilde qui revient…'],
  ['A', 'p', 'Mathilde est couchée à la fonderie, avec une fissure longue comme ton bras.'],
  ['A', 'p', 'Mais sous sa robe, il y a un deux. Et un deux, Basile, ça ne vient jamais tout seul.']
];

const LIEUX = [
  {
    id: 'place', nom: 'Grand-Place', pin: [410, 655], texte: 'Les volets sont clos plus tôt que d’habitude. Personne ne veut être dehors à minuit.',
    persos: [
      { q: 'G', x: -16, w: 357, zone: [20, 850, 290, 380], e: 'e1', idle: 'Godelieve : « J’ai mis des torchons entre les casseroles. Au moins, elles ne claquent plus des dents. »' },
      { q: 'V', x: 399, w: 395, zone: [480, 760, 250, 470], e: 'e2', idle: 'Le bourgmestre : « Le gel. C’est le gel, vous dis-je. »' }
    ],
    objets: [
      { n: 'L’horloge', zone: [570, 305, 186, 200], t: 'L’horloge est à l’heure. Elle ne sonne pas : elle n’a plus rien pour le faire.' },
      { n: 'La vitrine', zone: [20, 700, 180, 150], t: 'Tous les pains penchent du même côté. L’étagère a bougé cette nuit.' },
      { n: 'Le réverbère', zone: [385, 620, 70, 200], t: 'Un glaçon est tombé du réverbère, tout droit, sans qu’il y ait de vent.' },
      { n: 'La porte de la tour', zone: [600, 660, 156, 110], t: 'La neige est tassée devant la porte de la tour. Quelqu’un entre et sort, souvent.' }
    ],
    pieces: [[385, 1150], [345, 775], [245, 560]]
  },
  {
    id: 'fonderie', nom: 'Fonderie', pin: [125, 800], texte: 'Il fait chaud d’un côté et il gèle de l’autre. Mathilde attend au milieu.',
    persos: [{ q: 'F', x: -60, w: 365, zone: [0, 790, 235, 440], e: 'e3', idle: 'Barend : « Faut que je la refonde avant le printemps. Ça se bouscule pas, une cloche. »' }],
    objets: [
      { n: 'Mathilde', zone: [245, 620, 300, 340], e: 'e4', t: 'Mathilde, 1721. Et sous sa robe, la phrase qui cache 1672.' },
      { n: 'La grande porte', zone: [400, 480, 165, 135], e: 'e5', t: 'La voie est dégagée. Derrière les caisses, les traces de pas ont déjà gelé.' },
      { n: 'Le four', zone: [85, 520, 195, 255], t: 'Le four ronfle. Barend dit qu’il ne l’a pas laissé s’éteindre depuis onze ans.' },
      { n: 'L’établi', zone: [560, 690, 196, 200], t: 'Des limes, une lampe, et un croquis : une cloche deux fois plus grande que Mathilde, avec un point d’interrogation.' }
    ],
    pieces: [[655, 1060], [715, 640], [400, 1120]]
  },
  {
    id: 'archives', nom: 'Archives', pin: [655, 655], texte: 'Une seule lampe allumée. Et un registre auquel il manque une page.',
    persos: [{ q: 'R', x: 120, w: 388, zone: [205, 790, 250, 440], e: 'e6', idle: 'Rosalie : « Arracher une page… Il y a des gens qu’on devrait ranger sous clé. »' }],
    objets: [
      { n: 'Le globe', zone: [40, 545, 110, 135], t: 'Le petit point à l’encre est toujours là. Quelqu’un en a ajouté un second, juste en dessous.' },
      { n: 'Le bureau', zone: [460, 720, 296, 180], t: 'Le registre est ouvert sur une déchirure bien nette. Un travail soigné, presque chirurgical.' },
      { n: 'Les tiroirs', zone: [0, 680, 155, 270], t: 'Tous fermés à clé, désormais. Rosalie a compris la leçon.' },
      { n: 'La fenêtre', zone: [465, 300, 165, 400], t: 'Dans la vitre, la tour, noire et muette. Il reste quelques heures avant minuit.' }
    ],
    pieces: [[640, 1150], [95, 655], [255, 790]]
  },
  {
    id: 'beguinage', nom: 'Béguinage', pin: [630, 850], texte: 'Une seule fenêtre est éclairée. Ici, même la neige tombe sans bruit.',
    persos: [{ q: 'P', x: 415, w: 385, zone: [480, 790, 260, 440], e: 'e7', idle: 'Sœur Bega montre le sol du doigt, puis le pose sur ses lèvres.' }],
    objets: [
      { n: 'Le puits', zone: [290, 655, 180, 310], e: 'e8', t: 'Le puits est ouvert. Tout au fond, l’eau court. Vite, et pas dans le bon sens.' },
      { n: 'La fenêtre éclairée', zone: [240, 685, 55, 115], t: 'Une table, deux bols. Sœur Bega vit pourtant seule.' },
      { n: 'La chapelle', zone: [480, 290, 110, 370], t: 'La petite cloche de la chapelle est entourée d’un chiffon. On l’a fait taire, elle aussi.' },
      { n: 'Les traces', zone: [290, 1000, 170, 200], t: 'Vos traces, et d’autres juste à côté. Elles s’arrêtent quand vous vous arrêtez.' }
    ],
    pieces: [[90, 1060], [205, 850], [400, 560]]
  },
  {
    id: 'place', cle: 'nuit', nom: 'Grand-Place', pin: [410, 655], texte: 'La nuit est tombée. Un homme attend près du réverbère, comme s’il avait rendez-vous.',
    persos: [{ q: 'O', x: 330, w: 400, zone: [405, 770, 260, 460], e: 'e9', idle: 'Octave : « Bonne nuit, Augustine. Et fermez bien vos volets. »' }],
    objets: [
      { n: 'L’horloge', zone: [570, 305, 186, 200], t: 'Les aiguilles avancent. Basile les surveille du coin de l’œil.' },
      { n: 'La vitrine', zone: [20, 700, 180, 210], t: 'Godelieve a fermé boutique. Derrière le rideau, on la devine quand même.' }
    ],
    pieces: [[250, 1120], [716, 640], [120, 1010]]
  },
  {
    id: 'moulin', nom: 'Vieux moulin', court: 'Moulin', pin: [640, 415], texte: 'Les ailes sont prises dans la glace. Pourtant, une lampe brûle à l’intérieur.',
    persos: [{ q: 'T', x: -40, w: 385, zone: [0, 790, 250, 440], idle: 'Tijl : « J’ai apporté le chariot du géant, au cas où. On ne sait jamais ce qu’on va trouver à porter, avec vous. »' }],
    objets: [
      { n: 'La porte', zone: [365, 595, 100, 120], e: 'e10', t: 'La serrure à cadran est restée ouverte. Octave n’est pas rentré de la journée.' },
      { n: 'La petite fenêtre', zone: [360, 425, 75, 65], e: 'e11', apres: 'e10', avant: 'On devine de grandes roues dentées derrière la vitre. Il faudrait entrer.', t: 'Il manque toujours une roue. Sans elle, les ailes pourraient tourner cent ans pour rien.' },
      { n: 'Le beffroi au loin', zone: [590, 555, 80, 120], t: 'D’ici, on voit la tour. Et de la tour, on doit très bien voir si le moulin tourne.' },
      { n: 'Le fossé', zone: [290, 940, 200, 130], t: 'Le fossé du moulin est à sec. D’habitude, l’eau pompée y coule toute l’année.' },
      { n: 'Les ronds dans la neige', zone: [460, 720, 170, 170], t: 'Des petits ronds bien réguliers, tous les deux pas : la canne d’Octave. À côté, de grandes bottes pressées.' }
    ],
    pieces: [[680, 1120], [385, 1165], [225, 660]]
  },
  {
    id: 'quai', nom: 'Quai du canal', court: 'Quai', pin: [255, 1085], texte: 'Le canal est gelé, sauf autour du pont. Là, l’eau fume.',
    persos: [{ q: 'C', x: 364, w: 399, zone: [405, 790, 340, 440], e: 'e12', apres: 'e13', avant: 'Cornil : « Regardez d’abord la vitre de ma péniche, avant que ça fonde. Après, on causera. »', idle: 'Cornil : « Dix minutes pour traverser, à mon âge, c’est pas de la lenteur. C’est de la prudence. »' }],
    objets: [
      { n: 'La vitre de la péniche', zone: [355, 645, 145, 70], e: 'e13', t: 'Le dessin a fondu. Mais Basile l’a recopié : une clé, avec ses trois dents.' },
      { n: 'La grue', zone: [130, 440, 215, 275], t: 'La grue est couverte de givre, sauf la manivelle. Quelqu’un s’en est servi récemment.' },
      { n: 'Les caisses', zone: [0, 795, 170, 245], t: 'Des sacs de sable, cachés sous les caisses. De quoi boucher une brèche, pas de quoi faire de la bière.' },
      { n: 'Le pont', zone: [350, 565, 250, 80], t: 'Sous la deuxième arche, une grille. L’eau qui en sort est tiède et trouble.' }
    ],
    pieces: [[120, 1150], [372, 985], [235, 640]]
  },
  {
    id: 'souterrains', nom: 'Souterrains', pin: [560, 1000], texte: 'L’eau court vers le fond de la galerie. Et elle monte.',
    persos: [],
    objets: [
      { n: 'La grille', zone: [75, 440, 130, 430], e: 'e14', t: 'Les neuf vannes sont fermées. Le courant a faibli, mais l’eau continue de monter, lentement.' },
      { n: 'Le passage', zone: [505, 800, 240, 300], e: 'e15', apres: 'e14', avant: 'Le courant est trop fort pour traverser. Ces vannes, derrière la grille, doivent servir à quelque chose.', t: 'Les dalles ont sombré derrière vous. Il faudra trouver un autre chemin pour rentrer.' },
      { n: 'Les trois tunnels', zone: [470, 640, 170, 115], e: 'e16', apres: 'e15', avant: 'Trois tunnels, de l’autre côté de l’eau. Impossible de les atteindre d’ici.', t: 'Le tunnel du milieu respire. Un souffle froid, régulier, comme si la ville dormait là.' },
      { n: 'La lanterne', zone: [260, 530, 80, 130], t: 'Elle est allumée, et presque pleine. Quelqu’un vient la remplir chaque soir.' },
      { n: 'L’eau', zone: [230, 1010, 230, 190], t: 'Des marches descendent sous l’eau. On en compte treize sous la surface.' }
    ],
    pieces: [[620, 1160], [330, 810], [60, 960]]
  }
];

const ENIGMES = {
  e1: {
    nom: 'Douze coups', pts: 30, lieu: 0, type: 'nombre', sol: '66', unite: 'secondes',
    avant: [
      ['G', '', 'Je ne dors plus, Augustine. Alors je compte.'],
      ['A', 's', 'Tu comptes les moutons ?'],
      ['G', '', 'Les coups ! La nuit dernière, avec la montre de mon père. Mais je me suis rendormie au sixième. Aide-moi à finir, petit.']
    ],
    enonce: 'Les coups sont parfaitement réguliers. Entre le premier coup et le sixième, il s’est écoulé 30 secondes. Combien de secondes s’écoulent entre le premier coup et le douzième ?',
    indices: ['Si tu as répondu 60, dessine les coups sur une ligne. Qu’est-ce qui dure : les coups, ou ce qu’il y a entre eux ?', 'Entre le premier et le sixième coup, il n’y a que cinq intervalles.', 'Cinq intervalles font 30 secondes, donc un intervalle en fait 6. Et pour douze coups, combien d’intervalles ?'],
    expl: 'Six coups, c’est cinq intervalles de 6 secondes. Douze coups, c’est onze intervalles : 66 secondes.',
    apres: [
      ['G', '', 'Soixante-six secondes. C’est long, quand on est sous sa couverture.'],
      ['A', 'p', 'Et d’où vient le bruit, à ton avis ? De la tour ?'],
      ['G', '', 'C’est bien ça qui me glace. Les assiettes du haut ne bougent pas. Ce sont les casseroles du bas qui tremblent.']
    ],
    note: 'Chez Godelieve, ce sont les casseroles du bas qui tremblent, pas les assiettes du haut.'
  },
  e2: {
    nom: 'Quatre témoins', pts: 60, lieu: 0, type: 'ordre', sol: ['Tijl', 'Rosalie', 'Cornil', 'Godelieve'],
    avant: [
      ['V', '', 'Un effet du gel dans la charpente, madame Verhaeghe. Rien d’autre.'],
      ['A', 's', 'Vous avez mauvaise mine, monsieur le bourgmestre.'],
      ['V', '', 'Je dors mal. Comme tout le monde. J’ai fait interroger les quatre premiers réveillés, et ils se contredisent tous. Tenez, amusez-vous.']
    ],
    enonce: 'La nuit dernière, quatre habitants ont été réveillés l’un après l’autre. Chacun dit une chose vraie et une chose fausse. Dans quel ordre se sont-ils réveillés ?',
    faits: ['Godelieve : « J’ai été la deuxième. Rosalie s’est réveillée avant Cornil. »', 'Tijl : « Rosalie a été la troisième. Moi, j’ai été le premier. »', 'Rosalie : « Tijl a été le dernier. Non, c’est Godelieve, la dernière. »', 'Cornil : « Godelieve a été la troisième. Tijl s’est réveillé avant elle. »'],
    indices: ['Commence par Rosalie : d’après elle, le dernier est Tijl ou Godelieve. Essaie les deux.', 'Si Tijl était le dernier, il mentirait en se disant premier, donc Rosalie serait troisième. Regarde alors ce que dit Cornil : ça coince.', 'Godelieve est donc la dernière. Elle n’est pas la deuxième, donc elle dit vrai sur Rosalie et Cornil.'],
    expl: 'Tijl, puis Rosalie, puis Cornil, puis Godelieve. C’est le seul ordre où chacun dit exactement une vérité et un mensonge.',
    apres: [
      ['V', '', 'Tijl en premier, donc. Il loge contre la tour. Ça prouve bien que c’est la charpente.'],
      ['B', 'c', 'Et vous, monsieur, vous l’avez entendue d’où ?'],
      ['V', '', 'Moi ? De… de mon lit. Évidemment. Si vous voulez voir une cloche, allez à la fonderie, et laissez-moi travailler.'],
      ['A', 'p', 'Il a répondu bien vite.']
    ],
    note: 'Le bourgmestre parle du gel. Il dit avoir tout entendu depuis son lit.'
  },
  e3: {
    nom: 'Le lingot creux', pts: 50, lieu: 1, type: 'balance',
    avant: [
      ['F', '', 'Pas le temps. On m’a livré neuf lingots de bronze, et y en a un de creux. Un escroc de la ville.'],
      ['B', 'j', 'Il est plus léger, alors. On n’a qu’à les peser !'],
      ['F', '', 'Bien malin. Ma balance a le fléau fendu. Elle tiendra deux pesées. Pas trois.']
    ],
    enonce: 'Neuf lingots identiques, sauf un, plus léger. Tu n’as droit qu’à deux pesées. Choisis un plateau, touche les lingots à y mettre, puis pèse. Désigne ensuite le creux.',
    indices: ['Inutile de comparer les lingots un par un. Combien peux-tu en écarter d’un seul coup ?', 'Mets trois lingots de chaque côté et laisse les trois autres sur la table.', 'Le creux est dans le trio le plus léger, ou sur la table si la balance est droite. Refais pareil avec ces trois-là, un contre un.'],
    expl: 'Trois contre trois : il ne reste que trois suspects. Un contre un : il n’en reste qu’un. Deux pesées suffisent toujours.',
    apres: [
      ['F', '', 'Celui-là ? Sacrebleu. Creux comme une promesse.'],
      ['A', 's', 'Dites-moi, Barend. Mathilde porte un deux. Savez-vous quelque chose de la première ?'],
      ['F', '', 'Tiens, vous aussi ? La semaine dernière, un monsieur est venu me demander en quelle année on l’avait fondue.'],
      ['F', '', 'Bien habillé. Une canne, avec un cadran d’horloge en guise de pommeau.'],
      ['A', 'u', 'Un cadran d’horloge…']
    ],
    note: 'La semaine dernière, un homme à la canne en forme de cadran est venu à la fonderie. Il cherchait l’année de la première cloche.'
  },
  e4: {
    nom: 'Sous la robe de Mathilde', pts: 60, lieu: 1, type: 'nombre', sol: '1672', unite: '',
    memo: ['Chiffres romains', 'I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000'],
    affiche: '<span>Gravé à l’intérieur de la cloche</span><div class="gra"><b>M</b>a <b>V</b>o<b>IX</b> <b>D</b>ort<br>sous <b>L</b>a <b>VILL</b>e</div>',
    avant: [
      ['B', 'c', 'Je me glisse dessous. Voilà le deux romain… et une phrase, tout autour. Il y a des lettres plus grandes que les autres.'],
      ['A', 's', 'Les vieux fondeurs étaient des cachottiers. Ils signaient rarement leurs œuvres, mais ils les dataient toujours.']
    ],
    enonce: 'Les fondeurs cachaient une année dans leurs phrases. Quelle année se cache dans celle-ci ?',
    indices: ['Regarde seulement les grandes lettres : M, V, I, X, D, L. Où as-tu déjà vu ces lettres-là ensemble ?', 'Ce sont des chiffres romains. Ne cherche pas à lire un nombre dans l’ordre : additionne-les simplement un par un.', 'M vaut 1000, D vaut 500, L vaut 50, X vaut 10, V vaut 5 et I vaut 1. Il y a trois L dans la phrase.'],
    expl: 'M, V, I, X, D, L, V, I, L, L : 1000 + 5 + 1 + 10 + 500 + 50 + 5 + 1 + 50 + 50 = 1672.',
    apres: [
      ['B', 'j', '1672 ! Mais Mathilde a été fondue en 1721 !'],
      ['A', 'u', 'Alors ce n’est pas sa date. C’est celle de sa grande sœur.'],
      ['B', 'i', '« Ma voix dort sous la ville »… Sous la ville ?'],
      ['A', 'p', 'Elle ne dort plus beaucoup, on dirait.']
    ],
    note: 'La première cloche date de 1672. Et Mathilde porte cette phrase : « Ma voix dort sous la ville. »'
  },
  e5: {
    nom: 'Le chariot de coulée', pts: 60, lieu: 1, type: 'glisse', aide: 1, decor: 'rail',
    plan: [[0, 2, 0, 3], [3, 4, 0, 2], [2, 3, 0, 2], [3, 0, 1, 3], [0, 3, 1, 3], [5, 0, 1, 3], [1, 4, 1, 2]],
    avant: [
      ['F', '', 'Le chariot est coincé. Mes apprentis ont empilé les caisses n’importe comment avant de filer.'],
      ['B', 'j', 'Comme avec la péniche ! Facile !'],
      ['A', 's', 'Ne parle pas trop vite, mon garçon.']
    ],
    enonce: 'Fais glisser les caisses pour amener le chariot rouge jusqu’à la porte, à droite. Chaque caisse avance et recule dans sa longueur, sans jamais tourner.',
    indices: ['Les deux longues caisses debout, à droite du chariot, doivent finir tout en bas. Il faut donc vider le coin en bas à droite.', 'Les deux caisses couchées doivent pour ça partir vers la gauche. Mais une petite caisse debout les bloque : elle doit monter tout en haut.', 'Pousse les deux caisses couchées à fond à droite, descends la longue du milieu, avance le chariot de deux cases. La petite caisse peut monter. Recule alors le chariot, et vide le bas vers la gauche.'],
    expl: 'Il fallait au moins 12 déplacements. Barend, lui, comptait démolir le mur.',
    apres: [
      ['F', '', 'Ben ça. Si vous cherchez une place d’apprenti…'],
      ['B', 'i', 'Madame Augustine, venez voir. Derrière les caisses, il y a des traces de pas. Toutes fraîches.'],
      ['A', 'i', 'Quelqu’un était là. Il nous écoutait.'],
      ['B', 'c', 'Et elles sont mouillées. Dehors, pourtant, tout est gelé.']
    ],
    note: 'Quelqu’un écoutait derrière les caisses de la fonderie. Ses traces étaient mouillées, alors que tout est gelé dehors.'
  },
  e6: {
    nom: 'La page arrachée', pts: 80, lieu: 2, type: 'picross',
    lig: [[1, 1], [2, 2], [2, 1, 2], [5], [3], [5], [7], [2, 3, 2], [1, 2, 2, 1]], col: [[2, 2], [2, 2], [2, 2, 1], [6], [6], [6], [2, 2, 1], [2, 2], [2, 2]],
    avant: [
      ['R', '', 'Madame Augustine ! La page de 1672 a été arrachée. Mardi dernier, pendant que je cherchais une échelle.'],
      ['B', 'i', 'Alors on ne saura jamais ce qu’il y avait dessus…'],
      ['A', 's', 'Celui qui a dessiné appuyait fort. Regarde la page suivante, à contre-jour. Prête-moi ton crayon.']
    ],
    enonce: 'Noircis les bonnes cases. Les nombres donnent la longueur des groupes noirs, dans l’ordre. Il y a toujours au moins une case vide entre deux groupes.',
    indices: ['Commence par les grands nombres : la ligne de 7 et les colonnes de 6. Quelles cases sont noires à coup sûr, où qu’on place le groupe ?', 'La ligne « 2 3 2 » occupe exactement les neuf cases : 2 noires, 1 vide, 3 noires, 1 vide, 2 noires. Même calcul pour « 1 2 2 1 ».', 'Le dessin est symétrique. Tout ce que tu trouves à gauche, tu peux le recopier à droite.'],
    expl: 'Les ailes en croix, le corps de bois, la butte : c’est un moulin.',
    apres: [
      ['B', 'j', 'Un moulin !'],
      ['R', '', 'Le vieux moulin, sur la butte. Il ne tourne plus depuis l’automne. Quelqu’un l’a racheté, paraît-il.'],
      ['A', 'p', 'Que vient faire un moulin sur la page d’une cloche ?'],
      ['R', '', 'Demandez à sœur Bega, au béguinage. Elle a bien connu votre mari. Seulement… elle n’a pas dit un mot depuis onze ans.']
    ],
    note: 'La page arrachée, celle de 1672, montrait le vieux moulin. Il ne tourne plus depuis l’automne.'
  },
  e7: {
    nom: 'L’ardoise de sœur Bega', pts: 40, lieu: 3, type: 'mot', sol: ['ECHO', 'UNECHO', 'LECHO'], max: 8, aide: '4 lettres',
    affiche: '<span>Je parle toutes les langues<br>sans en avoir appris une.<br>Je réponds toujours,<br>mais jamais la première.<br>Plus la voûte est grande,<br>plus ma voix est longue.</span>',
    avant: [
      ['A', 'p', 'Ma sœur. Vous savez d’où vient la cloche de minuit, n’est-ce pas ?'],
      ['P', '', '…'],
      ['N', '', 'Sœur Bega sort une ardoise de sous sa cape. Elle écrit longtemps, puis la tend à Basile.']
    ],
    enonce: 'Que décrit sœur Bega ?',
    indices: ['Ce n’est pas une personne. Et tu l’as sûrement déjà fait parler, en montagne ou sous un pont.', 'Crie quelque chose dans une grande église vide. Qui te répond ?', 'Quatre lettres, et un accent sur la première.'],
    expl: 'L’écho : il répète toutes les langues, répond toujours en second, et dure plus longtemps sous une grande voûte.',
    apres: [
      ['N', '', 'Sœur Bega efface l’ardoise d’un coup de manche. Puis elle montre le sol.'],
      ['A', 'u', 'L’écho… La tour ne sonne pas. Elle répond !'],
      ['B', 'c', 'Alors la vraie cloche est…'],
      ['A', 'i', 'En dessous. Et pour que toute la ville l’entende, il faut que la voûte soit immense.']
    ],
    note: 'La tour ne fait que renvoyer l’écho. La vraie cloche est en dessous, sous une très grande voûte.'
  },
  e8: {
    nom: 'Le puits aux trois anneaux', pts: 70, lieu: 3, type: 'anneaux', depart: [4, 1, 4], leviers: [[1, 2, 0], [0, 1, 1], [2, 0, 1]],
    avant: [
      ['B', 'c', 'Il y a une grille sous la neige, au fond du puits. Et trois anneaux gravés, avec des leviers.'],
      ['A', 's', 'Un puits qui se ferme à clé. Voilà qui donne soif.']
    ],
    enonce: 'Chaque levier fait tourner deux anneaux à la fois, toujours dans le même sens. Amène la cloche en haut des trois anneaux.',
    indices: ['Avant de chercher, observe. Tire chaque levier une seule fois et note de combien de crans chaque anneau avance.', 'Le premier levier avance l’anneau de gauche de 1 et celui du milieu de 2. Le deuxième avance le milieu et la droite de 1. Le troisième avance la gauche de 2 et la droite de 1.', 'L’ordre ne compte pas, seul le nombre de tirages compte. Remets tout au départ, puis tire le premier levier 4 fois. À toi de trouver les deux autres.'],
    expl: 'Quatre tirages du premier levier, trois du deuxième et cinq du troisième, dans l’ordre que tu veux.',
    apres: [
      ['N', '', 'La grille pivote. Un seau remonte tout seul, avec une boîte en fer. Dedans, un bout de papier plié en quatre.'],
      ['A', 'u', 'Honoré. Encore lui.'],
      ['N', '', '« Minuit n’est pas une heure. C’est un avertissement. »'],
      ['B', 'i', 'Un avertissement pour quoi ?'],
      ['A', 'i', 'Écoute, au fond. L’eau ne devrait pas courir aussi vite, en plein gel.']
    ],
    note: 'Un mot d’Honoré, caché dans le puits : « Minuit n’est pas une heure. C’est un avertissement. » Et l’eau court vite, là-dessous.'
  },
  e9: {
    nom: 'L’homme à la canne', pts: 50, lieu: 4, type: 'phrase', sol: [2, 1, 1],
    lignes: [
      ['Quel est son mensonge ?', ['Il est horloger', 'Il connaît Augustine depuis longtemps', 'Il est arrivé ce matin', 'Il est venu à cause de la cloche']],
      ['Qu’est-ce qui le prouve ?', ['Les casseroles de Godelieve', 'Le récit de Barend', 'L’ardoise de sœur Bega', 'Les témoins du bourgmestre']],
      ['Que cherchait-il déjà ?', ['Une pièce de Mathilde', 'L’année de la première cloche', 'La clé de la tour', 'Le mot caché par Honoré']]
    ],
    avant: [
      ['O', '', 'Augustine Verhaeghe. Vous n’avez pas changé. Octave Delvaux, horloger à la capitale. Vous vous souvenez ?'],
      ['A', 'p', 'Octave. Trente ans, au moins. Vous étiez le meilleur élève d’Honoré. Et le plus pressé.'],
      ['O', '', 'Une cloche fantôme, à Bruyghem ! Je n’ai pas résisté. Je suis arrivé ce matin, par le premier train. Je n’ai encore parlé à personne.'],
      ['B', 'c', 'Madame Augustine… Il y a quelque chose qui ne va pas.'],
      ['A', 's', 'Je t’écoute, Basile.']
    ],
    enonce: 'Octave ment sur un point. Touche chaque réponse pour la changer, puis valide. Le carnet est juste en dessous.',
    indices: ['Regarde bien ce qu’il tient à la main. Quelqu’un t’en a déjà parlé.', 'Un habitant a reçu un visiteur avec une canne très particulière. Quand était-ce ?', 'La semaine dernière, ce n’est pas ce matin. Et Barend t’a dit ce que l’homme voulait savoir.'],
    expl: 'Sa canne l’a trahi : Barend l’a vu la semaine dernière. Octave cherchait déjà l’année de la première cloche.',
    apres: [
      ['O', '', 'Touché. Disons que je suis en avance. Un horloger l’est toujours.'],
      ['A', 'i', 'C’est vous qui avez arraché la page.'],
      ['O', '', 'Laissez cette affaire, Augustine. Certaines voix sont faites pour dormir. Et le moulin est une propriété privée, désormais.'],
      ['B', 'c', 'On ne lui a jamais parlé du moulin !'],
      ['A', 's', 'Non, Basile. Jamais.']
    ],
    note: 'Octave Delvaux, horloger et ancien élève d’Honoré, a menti sur son arrivée. Il a la page, et il a racheté le moulin.'
  },
  e10: {
    nom: 'La serrure d’Octave', pts: 50, lieu: 5, type: 'heure', sol: [3, 40], miroir: [8, 20],
    avant: [
      ['T', '', 'C’est fermé, madame Augustine. Et pas avec un cadenas. Avec un cadran d’horloge !'],
      ['A', 's', 'Octave ne peut pas s’empêcher de signer. Il y a un mot sur la porte ?'],
      ['B', 'c', 'Il y a un petit miroir accroché en face. Et dedans, on voit une horloge. Sauf que l’horloge, moi, je ne la trouve nulle part.']
    ],
    enonce: 'Voici l’horloge, telle qu’on la voit dans le miroir. La porte s’ouvre à l’heure qu’elle indique vraiment. Quelle heure est-il ?',
    indices: ['Un miroir échange la gauche et la droite, mais pas le haut et le bas.', 'La grande aiguille semble être sur le 4. De l’autre côté du cadran, à la même hauteur, quel chiffre y a-t-il ?', 'La grande aiguille est en réalité sur le 8 : il est moins vingt. La petite, elle, est entre le 3 et le 4.'],
    expl: 'Dans le miroir, on croit lire 8 h 20. En échangeant la gauche et la droite, on obtient 3 h 40.',
    apres: [
      ['B', 'j', 'Clac ! Ça s’ouvre !'],
      ['A', 'u', 'Regardez-moi ça… Il n’y a pas de meule. Pas un grain de farine.'],
      ['T', '', 'Un moulin qui ne moud rien ? Il sert à quoi, alors ?']
    ],
    note: 'Dans le moulin d’Octave, il n’y a ni meule ni farine.'
  },
  e11: {
    nom: 'La roue manquante', pts: 50, lieu: 5, type: 'nombre', sol: '5', unite: 'tours',
    affiche: '<svg viewBox="0 0 300 120" style="width:100%;max-width:300px" role="img" aria-label="Trois roues dentées en ligne : 60 dents, 35 dents en pointillés, 12 dents"><g fill="none" stroke="#ffd58a" stroke-width="3"><circle cx="70" cy="60" r="52" stroke-dasharray="4 1.45" stroke-width="7"/><circle cx="70" cy="60" r="46"/><circle cx="158" cy="60" r="32" stroke-dasharray="6 6" stroke="#e9dcf0"/><circle cx="204" cy="60" r="11" stroke-dasharray="4 1.76" stroke-width="6"/></g><g fill="#fff3df" font-size="19" text-anchor="middle"><text x="70" y="58">Ailes</text><text x="70" y="78">60</text><text x="158" y="58">?</text><text x="158" y="78">35</text><text x="250" y="58">Pompe</text><text x="250" y="78">12</text></g></svg>',
    avant: [
      ['A', 'p', 'Voilà la grande roue des ailes. Et tout au bout, une petite roue, avec un tuyau qui plonge dans le sol.'],
      ['B', 'c', 'Entre les deux, il y a un trou. L’axe est encore gras. On a enlevé une roue !'],
      ['A', 's', 'Les dents ont laissé leur marque. Elle en avait trente-cinq.']
    ],
    enonce: 'La roue des ailes a 60 dents. Elle entraîne la roue manquante, qui en a 35, et celle-ci entraîne la roue de la pompe, qui en a 12. Quand les ailes font un tour, combien de tours fait la pompe ?',
    indices: ['Compte les dents qui passent, pas les tours. Quand les ailes font un tour, combien de dents défilent ?', 'Soixante dents passent des ailes à la roue du milieu. Et combien la roue du milieu en passe-t-elle à la pompe ?', 'Exactement soixante aussi. La taille de la roue du milieu ne change rien ! Il reste à diviser 60 par 12.'],
    expl: 'Soixante dents passent d’une roue à l’autre, quoi qu’il y ait au milieu. 60 divisé par 12 : la pompe fait 5 tours.',
    apres: [
      ['B', 'j', 'Une pompe ! Ce moulin, c’est une pompe !'],
      ['A', 'u', 'Il vide l’eau de sous la ville. Depuis 1672, peut-être. Et depuis l’automne, il est arrêté.'],
      ['T', '', 'Qui serait assez fou pour enlever cette roue ?'],
      ['A', 'i', 'Un horloger pressé, à qui il manquait une belle pièce. Et quelqu’un a dû lui vendre le moulin sans rien demander.']
    ],
    note: 'Le moulin est une pompe qui vide l’eau de sous la ville. Octave en a retiré une roue, et plus rien ne tourne depuis l’automne.'
  },
  e13: {
    nom: 'Le dessin dans le givre', pts: 80, lieu: 6, type: 'picross',
    lig: [[4], [2, 2], [2, 2], [2, 2], [2, 2], [4], [2], [5], [2, 1], [6]], col: [[2], [4], [2, 2], [1, 5], [1, 5], [2, 2, 1, 1], [4, 3], [2, 1, 1], [1], [0]],
    avant: [
      ['B', 'c', 'Il y a un dessin dans le givre, sur la vitre de la péniche. Mais il est à moitié effacé.'],
      ['C', '', 'Ah, ça. C’est moi. J’ai dessiné ce que le type tenait à la main, l’autre nuit. Pour pas oublier. Et puis j’ai oublié.']
    ],
    enonce: 'Noircis les bonnes cases pour retrouver le dessin. Cette fois, il n’est pas symétrique.',
    indices: ['La dernière colonne est vide, et la ligne de 6 est la plus longue. Regarde aussi la colonne « 2 2 1 1 » : avec les vides, elle occupe neuf cases sur dix.', 'Les colonnes « 1 5 » se ressemblent. Leurs groupes de 5 se chevauchent forcément au milieu : noircis ce qui est sûr.', 'Les six premières lignes forment un anneau. En dessous, une tige descend tout droit, avec des dents vers la droite.'],
    expl: 'Un anneau, une longue tige et trois dents : c’est une grande clé.',
    apres: [
      ['B', 'j', 'La clé de la silhouette !'],
      ['C', '', 'Celle-là, je la connais. C’est la clé des eaux. Elle ouvre tout ce qu’il y a là-dessous. Y en a qu’une, et elle dort à la mairie, dans une vitrine.'],
      ['B', 'i', 'Alors quelqu’un l’a volée au bourgmestre !'],
      ['A', 'p', 'Volée… Il ne s’en est pas plaint, pourtant.']
    ],
    note: 'La silhouette possède la clé des eaux. Il n’en existe qu’une, gardée à la mairie. Le bourgmestre n’a jamais signalé de vol.'
  },
  e12: {
    nom: 'Une seule lanterne', pts: 70, lieu: 6, type: 'traversee', max: 17, gens: [['Basile', 1], ['Tijl', 2], ['Augustine', 5], ['Cornil', 10]],
    avant: [
      ['C', '', 'La grille sous le pont ? J’y vais, des fois. Enfin, jamais. Mais la glace tiendra pas plus de dix-sept minutes, avec l’eau tiède qui arrive.'],
      ['T', '', 'Alors on y va tous les quatre, et vite !'],
      ['C', '', 'Doucement, le costaud. La glace porte deux personnes, pas trois. Et on n’a qu’une lanterne.']
    ],
    enonce: 'La glace porte deux personnes au maximum, et personne ne marche sans la lanterne. À deux, on avance au pas du plus lent. Fais passer tout le monde en 17 minutes.',
    indices: ['Faire raccompagner chacun par Basile, c’est tentant, mais ça donne 19 minutes. Où perd-on du temps ?', 'Augustine et Cornil sont les deux plus lents. Il faut les faire passer ensemble, et qu’aucun des deux n’ait à revenir.', 'Il faut donc que quelqu’un de rapide attende déjà en face pour rapporter la lanterne. Commence par Basile et Tijl.'],
    expl: 'Basile et Tijl passent (2), l’un revient, Augustine et Cornil passent (10), l’autre revient, et les deux rapides repassent (2). Total : 17 minutes.',
    apres: [
      ['C', '', 'Dix-sept minutes, pile. J’en ai les moustaches gelées.'],
      ['B', 'i', 'La glace craque derrière nous…'],
      ['C', '', 'Vous voilà devant la grille. Il y a des gens qui l’ouvrent, la nuit. Moi, j’ai rien vu. Mais ça marche d’un bon pas, et ça éternue.'],
      ['A', 's', 'Merci, Cornil. Vous ne voyez décidément jamais rien avec beaucoup de précision.']
    ],
    note: 'Chaque nuit, quelqu’un ouvre la grille sous le pont. Cornil l’a entendu éternuer.'
  },
  e14: {
    nom: 'Les neuf vannes', pts: 80, lieu: 7, type: 'vannes', depart: [1, 1, 0, 0, 1, 1, 1, 0, 0],
    avant: [
      ['B', 'i', 'Ça fait un bruit de baignoire, là-dedans. Une énorme baignoire.'],
      ['A', 'p', 'Neuf vannes, reliées entre elles. Si on les ferme toutes, on aura moins de courant. Et on pourra passer.']
    ],
    enonce: 'Tourner une vanne change son état et celui de ses voisines : en haut, en bas, à gauche et à droite. Ferme les neuf vannes.',
    indices: ['L’ordre ne compte pas, et tourner deux fois la même vanne ne sert à rien. Chaque vanne est donc soit à tourner une fois, soit à laisser.', 'Décide de la rangée du haut, puis descends : chaque vanne encore ouverte se ferme en tournant celle juste en dessous. Si la dernière rangée ne se ferme pas, change ton choix en haut.', 'En haut, tourne les deux vannes des coins, et pas celle du milieu. Le reste se déduit en descendant.'],
    expl: 'Cinq vannes à tourner, pas une de plus. Le courant tombe, et des dalles apparaissent sous l’eau.',
    apres: [
      ['B', 'j', 'On voit des dalles ! On peut traverser !'],
      ['A', 'u', 'Attends. Regarde la première. Elle s’enfonce dès que la goutte tombe dessus.']
    ],
    note: 'Sous le pont, neuf vannes retiennent l’eau. Quelqu’un les fermait à la main, une par une, chaque nuit.'
  },
  e15: {
    nom: 'Les dalles qui sombrent', pts: 70, lieu: 7, type: 'dalles', w: 6, h: 5, trous: [8, 9, 10, 14, 15, 16], debut: 25, fin: 2,
    avant: [
      ['A', 'p', 'Chaque dalle ne porte qu’une fois. Et le mécanisme les relie toutes : si on en oublie une seule, la porte d’en face reste fermée.'],
      ['B', 'c', 'Donc il faut marcher sur toutes, sans jamais revenir en arrière.'],
      ['A', 's', 'Tu parles comme un horloger.']
    ],
    enonce: 'Pars de la lanterne et rejoins la porte en passant une fois, et une seule, sur chaque dalle. Touche ou glisse vers une dalle voisine. Pour reculer, touche une dalle déjà parcourue.',
    indices: ['Repère les dalles qui n’ont que deux voisines, comme dans les coins : ton chemin doit forcément passer par ces deux-là.', 'Le coin en bas à gauche doit être visité tout de suite, sinon tu ne pourras plus y revenir. Commence donc par la gauche.', 'Après la gauche, remonte par le bord jusqu’en haut, redescends par la deuxième colonne, puis visite tout le bas avant de finir par la droite.'],
    expl: 'Vingt-quatre dalles, un seul chemin possible. Derrière vous, il n’y a plus que de l’eau noire.',
    apres: [
      ['B', 'i', 'On ne pourra pas rentrer par là…'],
      ['A', 'p', 'Non. Alors avançons.'],
      ['N', '', 'Au mur, une échelle de pierre plonge dans l’eau. Douze marches portent un trait de craie. La treizième vient d’être ajoutée.']
    ],
    note: 'Une échelle de pierre mesure l’eau sous la ville. Douze marches étaient marquées à la craie. Une treizième vient d’être ajoutée.'
  },
  e16: {
    nom: 'Pourquoi minuit', pts: 60, lieu: 7, type: 'phrase', sol: [1, 2, 3],
    lignes: [
      ['À quoi servait le moulin ?', ['À moudre le grain de la ville', 'À vider l’eau de sous la ville', 'À remonter l’horloge de la tour', 'À chauffer la fonderie']],
      ['Qui fait sonner la cloche ?', ['La silhouette, avec sa clé', 'Octave, pour faire peur', 'L’eau, quand elle monte', 'Le gel dans la charpente']],
      ['Pourquoi treize coups, la nuit dernière ?', ['Quelqu’un s’est trompé en comptant', 'L’écho a ajouté un coup', 'L’horloge de la tour avance', 'L’eau a gagné une marche de plus']]
    ],
    avant: [
      ['B', 'c', 'Douze marches, douze coups. Treize marches, treize coups…'],
      ['A', 'u', 'Basile. « Minuit n’est pas une heure. »'],
      ['B', 'i', '« C’est un avertissement »… Mais un avertissement de quoi ?'],
      ['A', 'i', 'Dis-le à voix haute. J’ai peur d’avoir compris, et je préférerais l’entendre de toi.']
    ],
    enonce: 'Mets bout à bout ce que tu as découvert. Touche chaque réponse pour la changer, puis valide. Le carnet est juste en dessous.',
    indices: ['Il n’y avait ni meule ni farine. Mais il y avait un tuyau qui plongeait dans le sol.', 'La silhouette ferme les vannes, elle ne sonne pas. Qu’est-ce qui change toutes les nuits, là-dessous, sans que personne n’y touche ?', 'Une marche noyée, un coup de cloche. Regarde combien de traits de craie il y a au mur.'],
    expl: 'Le moulin vidait l’eau. Depuis qu’il est arrêté, elle monte, et c’est elle qui actionne la cloche : un coup par marche noyée.',
    apres: [
      ['B', 'i', 'C’est une alarme. Une alarme pour toute la ville, et personne ne l’a comprise.'],
      ['A', 'i', 'Si. Quelqu’un. Quelqu’un qui descend ici chaque nuit, tout seul, et qui n’ose le dire à personne.']
    ],
    note: 'La première cloche est une alarme : l’eau la fait sonner, un coup par marche noyée. Et l’eau monte toujours.'
  }
};

const FIN1 = [
  ['pont', 'N', '', 'Il est presque minuit. Augustine et Basile rentrent par le pont. Il n’y a plus que le bruit de leurs pas dans la neige.'],
  ['pont', 'B', 'i', 'Madame Augustine. Là-bas, au bout.'],
  ['pont', 'S', '', '…'],
  ['pont', 'A', 'p', 'Bonsoir. Vous nous suivez depuis la fonderie, il me semble.'],
  ['pont', 'N', '', 'La silhouette lève une grande clé, lentement, comme pour montrer qu’elle ne cache rien. Puis elle fait non de la tête.'],
  ['pont', 'B', 'c', 'Regardez son manteau. Il est trempé jusqu’à la taille !'],
  ['pont', 'A', 'u', 'Et le canal est gelé.'],
  ['pont', 'N', '', 'Minuit sonne. La silhouette sursaute, se retourne, et court vers la tour.'],
  ['pont', 'B', 'c', 'Elle a laissé un fil, accroché à la pierre. Il est rouge. Avec un peu d’or dedans.'],
  ['pont', 'A', 'p', 'Garde-le. Et compte avec moi.'],
  ['pont', 'N', '', 'Un. Deux. Trois. Quatre. Cinq. Six. Sept. Huit. Neuf. Dix. Onze. Douze.'],
  ['pont', 'N', '', 'Treize.'],
  ['pont', 'B', 'i', 'Treize ?'],
  ['pont', 'A', 'i', 'Viens, Basile. Là-dessous, quelque chose vient de changer.']
];

const INTRO2 = [
  ['moulin', 'N', '', 'Chapitre 2. L’eau qui monte.'],
  ['moulin', 'N', '', 'Le lendemain matin, sur la butte. Le vent souffle fort, mais les ailes du moulin ne bougent pas.'],
  ['moulin', 'B', 'c', 'Un moulin sur la page d’une cloche. Un moulin racheté par un horloger. Et treize coups au lieu de douze.'],
  ['moulin', 'A', 's', 'Tu as oublié le fil rouge.'],
  ['moulin', 'B', 'j', 'Je l’ai dans ma poche ! J’ai cherché toute la matinée qui porte du rouge, à Bruyghem. Il y a la ceinture de Tijl, déjà.'],
  ['moulin', 'T', '', 'Ma ceinture ? Elle est en toile, et y a pas une miette d’or dedans. J’aurais pas les moyens.'],
  ['moulin', 'A', 'p', 'Non. L’or, c’est pour les cérémonies. Entrons.']
];

const FIN2 = [
  ['souterrains', 'N', '', 'Un grondement, quelque part derrière les murs. Puis l’eau arrive, d’un coup, jusqu’aux genoux.'],
  ['souterrains', 'B', 'i', 'Madame Augustine ! Je ne touche plus le fond !'],
  ['souterrains', 'A', 'i', 'Basile ! Ta main ! Donne-moi ta main !'],
  ['souterrains', 'N', '', 'Un bras gris surgit de l’ombre. Il attrape Basile par l’écharpe et le hisse sur la passerelle, comme un sac de farine.'],
  ['souterrains', 'S', '', 'Par ici. Vite. Le tunnel du milieu.'],
  ['souterrains', 'B', 'c', 'Il parle !'],
  ['souterrains', 'A', 'p', 'Et je connais cette voix.'],
  ['souterrains', 'N', '', 'Ils courent. Derrière eux, une porte de fer se referme. La clé tourne trois fois. Le silence revient, avec un peu d’eau qui goutte.'],
  ['souterrains', 'S', '', 'Vous n’auriez pas dû venir. Je voulais… Je voulais régler ça moi-même.'],
  ['souterrains', 'A', 'i', 'Vous tremblez de froid. Baissez cette capuche, nous sommes entre nous.'],
  ['souterrains', 'N', '', 'La silhouette hésite. Une main gantée se lève, et fait glisser l’écharpe.'],
  ['souterrains', 'B', 'i', 'Ça alors… Vous ?!']
];

// Fins de chapitre : « dernier » et « premier » sont des rangs dans LIEUX.
EP.chap = [
  { premier: 0, dernier: 4, fin: FIN1, titre: 'Fin du chapitre 1', img: 'silhouette', texte: 'Treize coups, un moulin arrêté et de l’eau sous la ville.' },
  { premier: 5, dernier: 7, intro: INTRO2, fin: FIN2, titre: 'Fin du chapitre 2', img: 'silhouette', texte: 'L’eau monte toujours, et la silhouette vient d’enlever son écharpe. La réponse au chapitre 3, bientôt.' }
];

if (typeof module !== 'undefined') module.exports = { EP, QUI, INTRO, LIEUX, ENIGMES };

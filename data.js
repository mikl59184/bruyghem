// Le Carillon de Bruyghem, épisode 1 : textes, lieux et énigmes.
// Coordonnées en pixels de l'image d'origine (756 x 1344).
// Réplique : [qui, expression, texte]. Qui : A Augustine, B Basile, G boulangère, V bourgmestre, R archiviste, C batelier, T porteur, N narration.

const QUI = {
  A: { nom: 'Augustine', img: { s: 'aug-sourire', p: 'aug-pensive', u: 'aug-surprise', i: 'aug-inquiete' } },
  B: { nom: 'Basile', img: { j: 'bas-joyeux', i: 'bas-inquiet', c: 'bas-concentre' } },
  G: { nom: 'Godelieve', img: { '': 'boulangere' }, flip: 1 },
  V: { nom: 'Le bourgmestre', img: { '': 'bourgmestre' } },
  R: { nom: 'Rosalie', img: { '': 'archiviste' }, flip: 1 },
  C: { nom: 'Cornil', img: { '': 'batelier' } },
  T: { nom: 'Tijl', img: { '': 'porteur' }, flip: 1 }
};

const INTRO = [
  ['N', '', 'Bruyghem, la veille de la ducasse. Chaque soir, à vingt heures, la grosse cloche du beffroi sonne le couvre-feu.'],
  ['N', '', 'Ce soir, rien.'],
  ['B', 'i', 'Madame Augustine ! Mathilde a disparu ! La grosse cloche ! Là-haut, il ne reste que la poutre !'],
  ['A', 'p', 'Mathilde pèse huit cents kilos, Basile. Elle ne s’est pas envolée.'],
  ['B', 'c', 'J’étais devant la porte de la tour tout l’après-midi, à accrocher les fanions. Personne n’a sorti de cloche, je vous le jure !'],
  ['A', 's', 'Je te crois. Et c’est justement ce qui rend l’affaire intéressante.'],
  ['B', 'i', 'Le bourgmestre a fait fermer le beffroi. On ne peut même plus monter.'],
  ['A', 's', 'Alors commençons par en bas. Une ville entend tout, même quand elle prétend le contraire.']
];

const LIEUX = [
  {
    id: 'place', nom: 'Grand-Place', pin: [410, 655], texte: 'Vingt heures passées. Les fanions sont prêts, la ville se tait.',
    persos: [
      { q: 'G', x: -16, w: 357, zone: [20, 850, 290, 380], e: 'e1', idle: 'Godelieve : « Dépêchez-vous de la retrouver. Sans elle, je ne sais plus quand sortir mon pain. »' },
      { q: 'V', x: 399, w: 395, zone: [480, 760, 250, 470], e: 'e2', idle: 'Le bourgmestre : « La ducasse aura lieu. Avec ou sans cloche. Surtout avec. »' }
    ],
    objets: [
      { n: 'L’horloge', zone: [570, 305, 186, 200], t: 'L’horloge tourne encore. Seule la grosse cloche s’est tue.' },
      { n: 'La vitrine', zone: [20, 700, 180, 150], t: 'Des miches dorées. Tout au fond, une fournée entière est noire comme du charbon.' },
      { n: 'Le réverbère', zone: [385, 620, 70, 200], t: 'Le réverbère porte une éraflure toute fraîche, à trois mètres de haut. Qui donc est si grand ?' },
      { n: 'Les fanions', zone: [235, 330, 270, 120], t: 'Basile les a accrochés cet après-midi, sans quitter la porte des yeux. Ou presque.' }
    ],
    pieces: [[385, 1150], [345, 775], [716, 640]]
  },
  {
    id: 'archives', nom: 'Archives', pin: [655, 655], texte: 'Trois siècles de secrets, rangés par ordre alphabétique.',
    persos: [
      { q: 'R', x: 120, w: 388, zone: [205, 790, 250, 440], e: 'e4', idle: 'Rosalie : « Remettez tout à sa place en partant. Surtout les secrets. »' }
    ],
    objets: [
      { n: 'Les tiroirs', zone: [0, 680, 155, 270], e: 'e3', t: 'Le tiroir de la lettre C est ouvert. Le papier chiffré est à sa place.' },
      { n: 'Le globe', zone: [40, 545, 110, 135], t: 'Bruyghem n’y figure pas. Quelqu’un a réparé cet oubli d’un petit point à l’encre.' },
      { n: 'Le bureau', zone: [460, 720, 296, 180], t: 'Un registre ouvert à la page « Mathilde, fondue en 1721 ». La marge est couverte de mesures, année après année.' },
      { n: 'L’échelle', zone: [285, 430, 115, 350], t: 'L’échelle est arrêtée devant le rayon des cloches. La poussière a été essuyée récemment.' }
    ],
    pieces: [[640, 1150], [95, 655], [560, 905]]
  },
  {
    id: 'ruelle', nom: 'Ruelle des Brasseurs', court: 'Ruelle', pin: [135, 835], texte: 'Personne ne passe ici la nuit. Et pourtant, quelqu’un est passé.',
    persos: [
      { q: 'T', x: -16, w: 399, zone: [10, 770, 265, 460], e: 'e6', idle: 'Tijl : « Le géant est prêt pour demain. Enfin… sa tête, surtout. »' }
    ],
    objets: [
      { n: 'Les tonneaux', zone: [275, 765, 130, 150], e: 'e5', t: 'Les tonneaux des porteurs. Entre deux douves, un brin d’osier et une tache de suif.' },
      { n: 'La charrette', zone: [405, 755, 135, 180], t: 'Une charrette à bras, bien trop étroite pour une cloche. Et ses roues sont sèches.' },
      { n: 'La porte de la brasserie', zone: [565, 620, 175, 330], t: 'C’est ici que dort le corps du géant. Quatre mètres d’osier, creux comme un tambour, monté sur un chariot.' },
      { n: 'Les traces de roues', zone: [370, 960, 330, 160], t: 'Des traces profondes, qui filent vers le canal. Pour de l’osier, c’est beaucoup appuyer.' },
      { n: 'Le linge', zone: [150, 310, 240, 130], t: 'Du linge oublié dehors. Le bruit de la répétition a dû vider la ruelle.' }
    ],
    pieces: [[590, 1165], [467, 600], [500, 1020]]
  },
  {
    id: 'quai', nom: 'Quai du canal', court: 'Quai', pin: [330, 1075], texte: 'L’eau ne garde aucune trace. Le quai, si.',
    persos: [
      { q: 'C', x: 364, w: 399, zone: [405, 790, 340, 440], e: 'e8', idle: 'Cornil : « Moi, j’ai rien vu. Mais j’ai très bien entendu. »' }
    ],
    objets: [
      { n: 'La péniche', zone: [285, 645, 390, 145], e: 'e7', t: 'La péniche est libre de partir. Elle est bien basse sur l’eau, pour un bateau vide.' },
      { n: 'La grue', zone: [130, 440, 215, 275], t: 'Une vieille grue à manivelle. Sur la plaque : une tonne, pas davantage. Le câble est encore gras.' },
      { n: 'Les caisses', zone: [0, 795, 170, 245], t: 'Du houblon. Aucune caisse n’est assez grande pour cacher une cloche.' },
      { n: 'Le beffroi au loin', zone: [475, 285, 80, 180], t: 'D’ici, on voit toute la tour. Personne n’a pu descendre une cloche par la fenêtre sans être vu.' }
    ],
    pieces: [[235, 1150], [372, 985], [130, 1085]]
  },
  {
    id: 'beffroi', nom: 'Beffroi', pin: [375, 415], texte: '199 marches plus haut, le silence pèse huit cents kilos.',
    persos: [],
    objets: [
      { n: 'Le mécanisme', zone: [435, 680, 270, 230], e: 'e9', t: 'Les tringles sont reliées. Les petites cloches n’attendent plus qu’un carillonneur.' },
      { n: 'La trappe', zone: [300, 925, 270, 120], e: 'e10', apres: 'e9', t: 'La trappe descend tout droit jusqu’à la remise du rez-de-chaussée. Celle où l’on garde le géant.', avant: 'Une trappe, sous la poutre vide. Augustine voudrait d’abord comprendre ce mécanisme.' },
      { n: 'La poutre', zone: [220, 245, 460, 240], t: 'Les ferrures ont été dévissées, avec soin. Ce n’est pas le travail d’un voleur pressé.' },
      { n: 'Les petites cloches', zone: [450, 500, 245, 105], t: 'Cinq petites cloches de bronze. Trois d’entre elles ne sont plus reliées à rien.' },
      { n: 'L’escalier', zone: [75, 755, 215, 220], t: 'Un colimaçon large comme les épaules de Basile. Jamais Mathilde ne serait passée par là.' }
    ],
    pieces: [[130, 1130], [650, 900], [240, 590]]
  }
];

const ENIGMES = {
  e1: {
    nom: 'La fournée du soir', pts: 20, lieu: 0, type: 'nombre', sol: '40', unite: 'minutes',
    avant: [
      ['A', 's', 'Bonsoir, Godelieve. Ça sent le charbon, chez toi.'],
      ['G', '', 'Ne m’en parle pas ! Je sors ma dernière fournée quand Mathilde sonne. Pas de cloche, pas de pain !'],
      ['B', 'j', 'Il en reste un peu, du pas trop brûlé ?'],
      ['G', '', 'Réponds d’abord à ça, petit. Après, on causera.']
    ],
    enonce: 'Dans mon four, un pain cuit en 40 minutes. Ce soir, j’y ai mis 12 pains, tous en même temps. Combien de minutes faut-il pour cuire les 12 pains ?',
    indices: ['Relis bien : les pains sont-ils cuits l’un après l’autre ?', 'Le four se moque de savoir combien de pains il contient.', 'Ils entrent ensemble et ils sortent ensemble, au bout du temps d’un seul pain.'],
    expl: 'Les douze pains cuisent ensemble : 40 minutes, comme pour un seul. Il ne fallait surtout rien multiplier.',
    apres: [
      ['G', '', 'Pas bête, le petit ! Tiens, un quignon. Le milieu est mangeable.'],
      ['A', 'p', 'Dis-moi, tu n’as rien entendu d’étrange, cet après-midi ?'],
      ['G', '', 'Entendu ? À cinq heures, c’était la répétition du géant. Tambours, pétards, fanfare ! On aurait pu démolir l’église sans que je lève le nez.']
    ],
    note: 'À cinq heures, la répétition du géant a couvert tous les bruits de la ville.'
  },
  e2: {
    nom: 'Les trois boîtes', pts: 30, lieu: 0, type: 'boites', sol: 1,
    avant: [
      ['V', '', 'Madame Verhaeghe. La situation est parfaitement maîtrisée. Circulez.'],
      ['A', 's', 'Une cloche de huit cents kilos s’est évaporée, monsieur le bourgmestre. C’est une drôle de maîtrise.'],
      ['V', '', 'La tour reste fermée ! Mais si vous tenez à fouiller de vieux papiers, la clé des archives est là. Dans l’une de ces boîtes. Enfin, je crois.']
    ],
    enonce: 'La clé des archives est dans l’une de ces trois boîtes. Chacune porte une étiquette, mais une seule étiquette dit vrai. Où est la clé ?',
    indices: ['Suppose que la clé est dans la rouge, puis compte les étiquettes vraies.', 'Recommence avec la bleue, puis avec la verte. Un seul cas donne une seule vérité.', 'L’étiquette de la boîte verte est la seule qui dit vrai.'],
    expl: 'La clé est dans la bleue. L’étiquette rouge ment, la bleue aussi, et seule la verte dit vrai. Dans les deux autres cas, deux étiquettes seraient vraies.',
    apres: [
      ['V', '', 'Hum. Oui. C’est bien là que je l’avais mise.'],
      ['B', 'c', 'Pourquoi avoir fermé la tour, monsieur ?'],
      ['V', '', 'Par prudence. On m’a rebattu les oreilles avec cette cloche toute l’année. Des sornettes ! Cherchez dans vos papiers et laissez-moi sauver cette ducasse.'],
      ['A', 'p', 'Toute l’année ? Tiens donc.']
    ],
    note: 'Quelqu’un a alerté le bourgmestre au sujet de la cloche, bien avant ce soir. Il n’a rien voulu entendre.'
  },
  e3: {
    nom: 'Le tiroir de la lettre C', pts: 40, lieu: 1, type: 'mot', sol: 'TRAPPE',
    avant: [
      ['B', 'j', 'C comme cloche ! Oh… il y a un papier, mais c’est du charabia.'],
      ['A', 'u', 'Cette écriture…'],
      ['B', 'i', 'Madame Augustine ? Ça va ?'],
      ['A', 'p', 'Très bien, mon garçon. Lisons plutôt ce qu’il y a dessus.']
    ],
    enonce: 'L’auteur de cette note remplaçait toujours ses lettres selon la même règle. Chez lui, CLOCHE s’écrivait DMPDIF. Que veut dire le mot de ce papier : USBQQF ?',
    indices: ['Compare C et D, puis L et M, puis O et P. Que se passe-t-il à chaque fois ?', 'Chaque lettre a été remplacée par la suivante de l’alphabet. Il faut donc reculer d’un cran.', 'U devient T, S devient R, B devient A. Il ne reste que trois lettres à trouver.'],
    expl: 'Chaque lettre a été avancée d’un cran. En reculant, USBQQF devient TRAPPE.',
    apres: [
      ['B', 'c', 'TRAPPE… Il y a une trappe dans le beffroi ?'],
      ['A', 'i', 'Sous la grosse cloche, oui. Peu de gens le savent encore.'],
      ['B', 'i', 'Et l’écriture, vous la connaissez ?'],
      ['A', 'p', 'C’est celle d’Honoré, mon mari. Le dernier maître carillonneur de Bruyghem. Il y a onze ans qu’il est parti.']
    ],
    note: 'Honoré, le mari d’Augustine, a laissé une note chiffrée : il y a une trappe sous la grosse cloche.'
  },
  e4: {
    nom: 'Le cahier des visites', pts: 50, lieu: 1, type: 'visites', sol: ['Cornil', 'carte', 'Bourgmestre', 'registre', 'Tijl', 'plan'],
    avant: [
      ['R', '', 'Ce registre ne sort pas d’ici. Même pour vous, madame Verhaeghe.'],
      ['A', 's', 'Je ne demande qu’une chose, Rosalie. Qui est venu hier ?'],
      ['R', '', 'Trois personnes. J’ai renversé mon encrier sur le cahier des visites… Mais je me souviens de quelques détails.']
    ],
    enonce: 'Hier, trois visiteurs sont venus, à 14 h, 15 h et 16 h. Chacun a consulté un seul document. Touche les cases pour reconstituer la journée.',
    faits: ['La carte du canal a été rendue avant l’arrivée du bourgmestre.', 'Tijl, le porteur, n’est pas venu en premier. Il n’a pas touché au registre.', 'Le plan du beffroi a été consulté en dernier.', 'Le bourgmestre n’a pas demandé le plan du beffroi.'],
    indices: ['Le premier visiteur n’est ni Tijl, ni le bourgmestre, puisque la carte a été rendue avant lui.', 'Cornil est donc venu à 14 h. Le plan, lui, est pour 16 h : qui reste possible ?', 'Le bourgmestre ne veut pas du plan, donc il est venu à 15 h. Tijl n’a pas touché au registre.'],
    expl: 'Cornil à 14 h avec la carte du canal, le bourgmestre à 15 h avec le registre, et Tijl à 16 h avec le plan du beffroi.',
    apres: [
      ['R', '', 'C’est exactement ça. Tijl voulait savoir si son géant passerait sous le porche de la tour.'],
      ['B', 'c', 'Le géant ? Il est rangé au rez-de-chaussée du beffroi, toute l’année !'],
      ['A', 'u', 'Et tu surveillais la porte, Basile. Tu n’as vraiment vu sortir personne ?'],
      ['B', 'i', 'Personne ! Enfin… le géant, à cinq heures, pour la répétition. Mais il ne compte pas, c’est le géant.'],
      ['R', '', 'Madame Augustine… Quand vous saurez, ne soyez pas trop sévère.']
    ],
    note: 'Tijl a consulté le plan du beffroi hier. Aujourd’hui, à 17 h, le géant est sorti de la tour, sous les yeux de Basile.'
  },
  e5: {
    nom: 'Quatre litres pile', pts: 40, lieu: 2, type: 'cruches',
    avant: [
      ['T', '', 'Madame Augustine, vous pouvez m’aider ? Je dois servir quatre litres de bière aux porteurs. Quatre, pas un de plus.'],
      ['B', 'j', 'Et tu n’as pas de mesure ?'],
      ['T', '', 'J’ai un tonnelet de huit, une cruche de cinq et une de trois. Et de grosses mains.']
    ],
    enonce: 'Le tonnelet de 8 litres est plein. Touche un récipient, puis celui où tu veux le verser. Obtiens exactement 4 litres dans l’un d’eux.',
    indices: ['Commence par remplir la cruche de 5 litres.', 'Verse ensuite la cruche de 5 dans celle de 3 : il t’en reste 2. Vide la petite dans le tonnelet.', 'Mets ces 2 litres dans la petite, remplis encore la cruche de 5, puis complète la petite. Il reste 4.'],
    expl: 'Avec des mesures de 5 et de 3, on finit toujours par trouver 4. Six versements suffisent.',
    apres: [
      ['T', '', 'Quatre litres pile ! Les gars vont être contents.'],
      ['B', 'c', 'Madame Augustine, regardez. Entre les tonneaux, un brin d’osier. Et du gras.'],
      ['A', 'p', 'Du suif. On en met sur les cordes et les poulies, pour descendre une charge en silence.']
    ],
    note: 'Dans la ruelle : un brin d’osier, et du suif pour graisser des poulies.'
  },
  e6: {
    nom: 'La couronne du géant', pts: 30, lieu: 2, type: 'nombre', sol: '5', unite: 'kilos',
    avant: [
      ['B', 'j', 'Oh ! La tête du géant ! Pourquoi tu l’as enlevée ?'],
      ['T', '', 'Pour… pour la repeindre. Et puis c’est plus léger à pousser. Enfin, il est léger, hein. Un enfant le pousserait.'],
      ['A', 's', 'Léger comment, Tijl ?'],
      ['T', '', 'Euh… comptez vous-même.']
    ],
    enonce: 'Le géant et sa couronne pèsent ensemble 110 kilos. Le géant pèse 100 kilos de plus que sa couronne. Combien pèse la couronne ?',
    indices: ['Si tu as répondu 10, vérifie : le géant pèserait alors 100. Est-ce 100 de plus que 10 ?', 'Enlève d’abord les 100 kilos de différence. Que reste-t-il à partager ?', 'Il reste 10 kilos, à partager en deux parts égales.'],
    expl: 'La couronne pèse 5 kilos et le géant 105. La différence est bien de 100, et le total de 110.',
    apres: [
      ['A', 'p', 'Cent dix kilos en tout. Alors explique-moi ces traces, Tijl. Les pavés en gémissent encore.'],
      ['T', '', 'Les pavés sont… mous. À cause de la pluie.'],
      ['B', 'c', 'Des pavés mous ?'],
      ['A', 's', 'Curieux. Ces pavés mous mènent tout droit au canal. Il faudra que nous allions y jeter un œil.']
    ],
    note: 'Le géant d’osier pèse 110 kilos. Les traces de son chariot, elles, sont celles d’une charge énorme.'
  },
  e7: {
    nom: 'La péniche coincée', pts: 50, lieu: 3, type: 'glisse',
    plan: [[0, 2, 0, 3], [2, 0, 0, 2], [3, 5, 0, 3], [4, 4, 0, 2], [1, 3, 0, 2], [3, 2, 1, 3], [1, 4, 1, 2], [3, 1, 0, 2]],
    avant: [
      ['B', 'j', 'C’est la péniche de Cornil ! Elle ne peut plus bouger, les barques lui bouchent le passage.'],
      ['A', 's', 'Aidons-la un peu. On apprend beaucoup d’un bateau qui bouge.']
    ],
    enonce: 'Fais glisser les barques pour libérer la péniche rouge et l’amener à la sortie, à droite. Chaque bateau avance et recule dans sa longueur, sans jamais tourner.',
    indices: ['La grande barque verticale bloque la sortie. Elle doit descendre tout en bas, ou presque.', 'Il faut donc lui faire de la place : pousse vers la gauche la longue barque du bas.', 'Pour tout débloquer, décale vers la droite les deux petites barques du haut, puis monte la grande verticale tout en haut. La voie du milieu se libère.'],
    expl: 'La péniche est libre. Et en manœuvrant, on a bien vu sa ligne de flottaison.',
    apres: [
      ['B', 'c', 'Elle est drôlement enfoncée dans l’eau. Pourtant, je ne vois aucune marchandise à bord !'],
      ['A', 's', 'Aucune qui se montre. Moi, je dirais qu’il y en a pour huit cents kilos.']
    ],
    note: 'La péniche de Cornil est bien trop basse sur l’eau pour un bateau vide. Et la grue peut lever une tonne.'
  },
  e8: {
    nom: 'Le cadenas de Cornil', pts: 50, lieu: 3, type: 'cadenas', sol: '417',
    avant: [
      ['C', '', 'Bonsoir, la compagnie. Moi, j’ai rien vu.'],
      ['A', 's', 'Je ne t’ai encore rien demandé, Cornil.'],
      ['C', '', 'Ah. Bon. On m’a confié quelque chose pour vous. C’est dans mon coffre. Seulement, j’ai oublié le code. Enfin… je m’en souviens à peu près.']
    ],
    enonce: 'Trois chiffres, tous différents. Cornil a fait quatre essais. Retrouve le bon code.',
    faits: ['281 : un seul bon chiffre, mais mal placé.', '628 : aucun bon chiffre.', '971 : deux bons chiffres, tous les deux mal placés.', '746 : deux bons chiffres, tous les deux mal placés.'],
    indices: ['Le 6, le 2 et le 8 sont éliminés. Le premier essai te donne alors un chiffre sûr.', 'Le chiffre sûr est le 1. Et dans le dernier essai, sans le 6, il reste le 7 et le 4. Tu as tes trois chiffres.', 'Cornil a déjà essayé le 7 en premier et au milieu, et c’était mal placé. Il est donc en dernier.'],
    expl: 'Les chiffres sont 1, 4 et 7. Le 7 est forcément en dernier, et le 4 ne peut pas être au milieu : le code est 417.',
    apres: [
      ['B', 'j', 'Une clé ! C’est la clé du beffroi !'],
      ['A', 'p', 'Qui te l’a confiée, Cornil ?'],
      ['C', '', 'Quelqu’un de bien. Il a dit : « Quand elle viendra, donne-la-lui. Elle comprendra là-haut. »'],
      ['A', 'i', 'Alors c’est là-haut que tout se jouera.']
    ],
    note: 'Quelqu’un a laissé la clé du beffroi pour Augustine. Ce quelqu’un voulait qu’elle comprenne.'
  },
  e9: {
    nom: 'Les tringles du carillon', pts: 60, lieu: 4, type: 'tringles',
    grille: [10, 4, 15, 7, 10, 1, 5, 8, 10, 10, 6, 3, 13, 7, 2, 10, 11, 10, 10, 12],
    avant: [
      ['B', 'i', 'Cent quatre-vingt-dix-neuf marches… Oh. Ça fait drôle, cette poutre toute nue.'],
      ['A', 'p', 'Le mécanisme a été démonté. Non : il a été rangé. Comme une énigme qu’on laisse à quelqu’un.'],
      ['B', 'c', 'Trois cloches ne sont plus reliées au clavier. On les rebranche ?']
    ],
    enonce: 'Touche une tringle pour la faire tourner. Relie le clavier, en bas à gauche, aux trois cloches du haut.',
    indices: ['Pars du clavier et avance pièce par pièce : les tringles reliées s’allument.', 'La première tringle à gauche, en bas, doit ouvrir vers le clavier et vers le haut ou la droite. Les bouts de tringle ne servent que dans les impasses.', 'Les trois colonnes des cloches sont la première, la troisième et la quatrième. Termine par la rangée du haut.'],
    expl: 'Les trois cloches répondent. Et derrière le clavier, un petit panneau vient de s’ouvrir.',
    apres: [
      ['B', 'j', 'Elles sonnent ! Et là, derrière… une lettre ! Il y a votre nom dessus !'],
      ['A', 'u', 'L’écriture d’Honoré.'],
      ['N', '', '« Augustine, si tu lis ceci, c’est que Mathilde chante faux. Elle est fêlée. La fissure gagne un doigt chaque année. »'],
      ['N', '', '« Un jour de fête, elle tombera. Avant ce jour-là, il faudra la descendre par la trappe, comme je l’ai dessiné. »'],
      ['N', '', '« Demande au petit qui porte le géant. Il a les bras, et il a le cœur. »'],
      ['A', 'i', '…'],
      ['B', 'i', 'Madame Augustine ?'],
      ['A', 'p', 'Ça va, Basile. Viens. Regardons cette trappe, et finissons ce qu’il a commencé.']
    ],
    note: 'La lettre d’Honoré : Mathilde est fêlée et menaçait de tomber un jour de fête. Il fallait la descendre par la trappe.'
  },
  e10: {
    nom: 'Comment vole une cloche', pts: 80, lieu: 4, type: 'phrase',
    sol: [4, 2, 1],
    lignes: [
      ['Qui l’a descendue ?', ['Godelieve', 'Le bourgmestre', 'Rosalie', 'Cornil', 'Tijl']],
      ['Par où est-elle sortie ?', ['Par l’escalier, de nuit', 'Par la fenêtre, avec la grue', 'Par la trappe, puis cachée dans le géant', 'En morceaux, dans la charrette']],
      ['Où est-elle maintenant ?', ['Dans la cave de la brasserie', 'Dans la péniche de Cornil', 'Au fond des archives', 'Toujours dans la tour']]
    ],
    avant: [
      ['A', 'p', 'Tout est là, Basile. Personne n’est descendu par l’escalier. Personne n’a rien vu. Et pourtant, elle est partie.'],
      ['B', 'c', 'Alors on reprend depuis le début. Qui, par où, et pour aller où.'],
      ['A', 's', 'À toi l’honneur, maître carillonneur.']
    ],
    enonce: 'Reconstitue l’affaire. Touche chaque réponse pour la changer, puis valide. Ton carnet peut t’aider.',
    indices: ['L’escalier est trop étroit et la fenêtre se voit depuis le quai. Qu’y avait-il d’autre sous la poutre ?', 'Une seule chose, grande et creuse, est sortie de la tour devant Basile. Qui la pousse ?', 'Les traces vont de la ruelle au canal, et un bateau « vide » est bien bas sur l’eau.'],
    expl: 'Tijl a descendu Mathilde par la trappe, droit dans le corps creux du géant. Il l’a sortie devant tout le monde, en pleine répétition, et la grue l’a posée dans la péniche.',
    apres: [],
    note: 'Mathilde est sortie par la grande porte, devant toute la ville, dans le ventre du géant.'
  }
};

const FIN = [
  ['beffroi', 'B', 'i', 'Dans le géant… Il est passé devant moi. Je lui ai même fait un signe de la main !'],
  ['beffroi', 'T', '', 'Il t’a salué aussi, Basile. Enfin, moi. J’étais dessous.'],
  ['beffroi', 'A', 'p', 'Bonsoir, Tijl. Tu as monté les marches bien doucement.'],
  ['beffroi', 'T', '', 'Honoré m’avait montré la fissure. J’avais dix-sept ans. J’ai prévenu le bourgmestre, trois fois cette année. Il m’a ri au nez.'],
  ['beffroi', 'T', '', 'Demain, il y aura trois cents gosses sous cette tour. Je ne pouvais pas la laisser sonner.'],
  ['beffroi', 'A', 'i', 'Et tu m’as laissé la clé. Et les tringles à remettre.'],
  ['beffroi', 'T', '', 'La lettre était pour vous, madame Augustine. Je n’avais pas le droit de la lire. Mais je voulais que vous la trouviez.'],
  ['quai', 'N', '', 'Une heure plus tard, sur le quai. Cornil soulève la bâche. Mathilde est là, intacte, avec sa longue fissure qui brille sous la lanterne.'],
  ['quai', 'V', '', 'Seigneur… Elle court jusqu’à l’épaule. Si elle avait sonné demain…'],
  ['quai', 'R', '', 'C’est ce que disent les registres depuis onze ans, monsieur le bourgmestre. Il suffisait de les lire.'],
  ['quai', 'V', '', 'Tijl. Je vous dois des excuses. Et la ville vous doit une cloche neuve. Cornil la portera à la fonderie, sitôt la fête finie.'],
  ['quai', 'B', 'i', 'Mais alors, demain, qui va ouvrir la ducasse ?'],
  ['quai', 'A', 's', 'Il reste cinq petites cloches et un carillonneur. Honoré disait qu’il n’en faut pas plus.'],
  ['quai', 'B', 'j', 'Moi ?!'],
  ['place', 'N', '', 'Le lendemain, Basile joue. Il se trompe deux fois. Personne ne le remarque, sauf Augustine, qui sourit.'],
  ['place', 'G', '', 'Et mon pain est parfait ! Le petit joue pile à l’heure.'],
  ['place', 'N', '', 'Le soir venu, Augustine range la lettre d’Honoré. Au dos, une seule ligne, qu’elle n’avait pas vue.'],
  ['place', 'N', '', '« Regarde le chiffre gravé sous la robe de Mathilde. »'],
  ['quai', 'B', 'c', 'Là, sous le bord… c’est un deux. Un deux romain. Pourquoi graver un deux sur une cloche ?'],
  ['quai', 'A', 'u', 'Parce qu’il y en avait une première.'],
  ['quai', 'N', '', 'À cet instant, minuit sonne au beffroi. Douze coups, lents et graves, bien trop graves pour les petites cloches.'],
  ['quai', 'N', '', 'Là-haut, pourtant, la poutre est vide.']
];

if (typeof module !== 'undefined') module.exports = { QUI, INTRO, LIEUX, ENIGMES, FIN };

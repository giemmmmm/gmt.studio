/*
 * Dati dei progetti, presi dal file Figma (Wireframe - 1 e Desktop 3–8).
 * Tutte le misure sono in px di Figma (frame largo 1440).
 *
 * HOME (card):  gap = distanza dalla card precedente
 *               x   = posizione orizzontale dell'immagine
 *               mx / mgap = posizione della riga "GMT.studio · titolo · anno"
 *
 * PANNELLO:     titleX / textX / brandX = spostamento dal centro (720)
 *               ogni blocco ha gap = distanza dal blocco sopra
 *   { type: 'img',   src, video?, w, h, crop?, frame?, fill?, inset?, cx? }
 *   { type: 'pair',  items: [img, img], w }
 *   { type: 'text',  lines: [...], w }      un elemento = un paragrafo di Figma
 *   { type: 'label', text, fs? }
 *   footer = distanza del blocco "GMT. studio" finale
 *
 * crop = { w, h, l, t } in percentuale, identico a Figma.
 */
window.PROJECTS = [
  {
    id: 'controcanto',
    title: 'CONTROcanto',
    year: '2026',
    card: { gap: 0, x: 77, mx: 109, mgap: 33, media: { src: 'assets/img/controcanto.jpg', frame: true } },
    titleX: 0, textX: 22.5, brandX: 0,
    blocks: [
      { type: 'img', gap: 113, w: 1277, h: 851, src: 'assets/img/controcanto.jpg', frame: true, cx: 0.5 },
      { type: 'text', gap: 131, w: 1321, lines: [
        "CONTROCANTO Documenta cinque voci dell'Università degli Studi della Repubblica di San Marino, chiamate a riflettere su cosa significhi studiare design dentro i ",
        "confini del più piccolo Stato d'Europa.",
        "Le domande sono dirette: Come si diventa un grande designer? ",
        "Ha importanza il luogo in cui si studia?...",
        "Nel mentre, fuori dalle mura dell'ex monastero, ",
        "la Città Vecchia di San Marino vive la sua quotidianità turistica.",
        "Comitive da tutta Europa sciamano tra le torri medievali, i negozi di souvenir,",
        " i ristoranti affacciati sulla Rupe.",
        "Due realtà distinte e parallele, separate da una porta, da un muro, da una scelta.",
        "Le due realtà non si parlano mai direttamente.",
        "Per la registrazione del cortometraggio ci siamo ispirati al film Futura ",
        "di Alice Rohrwacher, Francesco Munzi e Pietro Marcello."
      ]}
    ],
    footer: 149
  },
  {
    id: 'www',
    title: 'W.W.W.',
    year: '2026',
    card: { gap: 128, x: 77, mx: 112, mgap: 31, media: { src: 'assets/img/www-1.jpg' } },
    titleX: 0.5, textX: 0.5, brandX: 1,
    blocks: [
      { type: 'img', gap: 121, w: 1277, h: 851, src: 'assets/img/www-1.jpg', cx: 0.5 },
      { type: 'text', gap: 111, w: 1277, lines: [
        'Water Washing Wax è un progetto sviluppo per il corso di Design del Prodotto 1.',
        'Il prodotto finale è una boa a forma semisferica in cera creata per assorbire le sostanze inquinante presenti nel mare e sensibilizzare le persone attraverso il colore che assume la boa a contatto con le microplastiche e i gas di scarico.'
      ]},
      { type: 'img', gap: 111, w: 1277, h: 851, src: 'assets/img/www-2.jpg', cx: 0.5, crop: { w: 122.96, h: 138.39, l: -23, t: -23.39 } },
      { type: 'img', gap: 75, w: 1277, h: 851, src: 'assets/img/www-3.jpg', cx: 0.5, crop: { w: 131.37, h: 147.85, l: -11.27, t: -47.83 } }
    ],
    footer: 147
  },
  {
    id: 'double',
    title: 'DOuble',
    year: '2026',
    card: { gap: 128, x: 82, mx: 117, mgap: 31, media: { src: 'assets/img/double-1.jpg' } },
    titleX: 0, textX: 23.5, brandX: 0,
    blocks: [
      { type: 'text', gap: 65, w: 1277, lines: [
        'DOuble è una raccolta di esperimenti creati attraverso programmi Adobe che raccontano di me e delle esperienze che vivo .',
        'Mi piace giocare su doppie opacità, contrasti di colori e sulla molteplicità degli elementi.',
        'Tutto ciò che produco mette in prima piano la natura .'
      ]},
      { type: 'img', gap: 136, w: 1277, h: 851, src: 'assets/img/double-1.jpg', cx: 0.5 },
      { type: 'img', gap: 82, w: 1277, h: 851, src: 'assets/img/double-2.jpg', cx: 0.5, inset: { w: 697 / 1277 * 100, crop: { w: 172.8, h: 99.99, l: -36.4, t: 0.01 } } }
    ],
    footer: 149
  },
  {
    id: 'kumaway',
    title: 'Kumaway',
    year: '2023',
    card: { gap: 128, x: 82, mx: 117, mgap: 31, media: { src: 'assets/img/kumaway-1.jpg' } },
    titleX: 1.5, textX: 1.5, brandX: 0,
    blocks: [
      { type: 'img', gap: 113, w: 1277, h: 851, src: 'assets/img/kumaway-1.jpg', cx: 0.5 },
      { type: 'text', gap: 111, w: 1277, lines: [
        'Il brand Kumaway nasce nel 2023 come brand basato sulla qualità dei prodotti e dei ricami.',
        'Tutti gli indumenti prodotti sono stati frutto di un profondo studio sulle materie prime e sulla durabilità, difatti ogni capo e stato controllato nei minimi dettagli prima della vendita.',
        '​'
      ]},
      { type: 'img', gap: 55, w: 1280, h: 452, src: 'assets/img/kumaway-2.jpg', cx: 2 },
      { type: 'img', gap: 128, w: 1278, h: 903, src: 'assets/img/kumaway-3.jpg', cx: 0, crop: { w: 100, h: 212.44, l: 0.02, t: -88.31 } }
    ],
    footer: 149
  },
  {
    id: 'ercole',
    title: 'Ercole II',
    year: '2026',
    card: { gap: 128, x: 82, mx: 114, mgap: 45, media: { src: 'assets/img/ercole-1.jpg', fill: true } },
    titleX: 0, textX: -0.5, brandX: 0,
    blocks: [
      { type: 'img', gap: 113, w: 1277, h: 851, src: 'assets/img/ercole-1.jpg', fill: true, cx: -0.5 },
      { type: 'text', gap: 144, w: 1277, lines: [
        'Dante Canto XXVI è frutto del lavoro a coppie per il corso di Comunicazione 2.',
        'Il lavoro consisteva nella creazione di un leporello strutturato secondo un determinato testo scelto dai professori.',
        'Ercole II nasce da ciò, l’illustrazione creata tramite Photoshop con l’aggiunta di grafiche vettoriali.'
      ]},
      { type: 'img', gap: 113, w: 1290, h: 718, src: 'assets/img/ercole-2.jpg', cx: -7 },
      { type: 'img', gap: 52, w: 1290, h: 718, src: 'assets/img/ercole-3.jpg', cx: -7 }
    ],
    footer: 147
  },
  {
    id: 'hearth',
    title: 'HEARTH',
    year: '2026',
    card: { gap: 92, mx: 111, mgap: 31, pair: [
      { src: 'assets/img/home-fuoco.jpg', video: 'assets/video/home-fuoco.mp4', x: 29, w: 648 },
      { src: 'assets/img/home-cartina.jpg', video: 'assets/video/hearth-cartina.mp4', x: 732, w: 681 }
    ]},
    titleX: 0.5, textX: 29.5, brandX: 1,
    blocks: [
      { type: 'img', gap: 113, w: 1080, h: 1350, src: 'assets/img/hearth-1.jpg', video: 'assets/video/hearth-main.mp4' },
      { type: 'text', gap: 113, w: 1277, lines: [
        'HEARTH è un progetto realizzato per un Workshop all’Università di San Marino.',
        'Si tratta di un’animazione montata attraverso After Effects e creata da materiali come cartoncini, carta carbone, scotch carta e fogli gommati bruciati pitturati.',
        'Il risultato avviene sovrapponendo i frame del video del foglio che brucia ',
        '(poi dando tinta a questi ultimi in post-produzione) ',
        'e a delle foto fatte in sequenza per dare movimento alle lettere.'
      ]},
      { type: 'label', gap: 123, text: 'Materiali singoli', fs: 45 },
      { type: 'pair', gap: 34, w: 1354, items: [
        { src: 'assets/img/hearth-lettere.jpg', video: 'assets/video/hearth-lettere.mp4' },
        { src: 'assets/img/hearth-fuoco.jpg', video: 'assets/video/hearth-fuoco.mp4' }
      ]},
      { type: 'label', gap: 196, text: '“Cartina”', fs: 45 },
      { type: 'img', gap: 34, w: 1354, h: 1692, src: 'assets/img/hearth-cartina.jpg', video: 'assets/video/hearth-cartina.mp4' },
      { type: 'label', gap: 196, text: '“Fuoco marino”', fs: 37 },
      { type: 'img', gap: 34, w: 1354, h: 1693, src: 'assets/img/hearth-marino.jpg', video: 'assets/video/hearth-marino.mp4' }
    ],
    footer: 149
  }
];

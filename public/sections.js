/* Baukasten-Definition: welche Abschnitte es gibt, welche Felder sie haben,
   Schriften, Farbvorlagen und Umwandlung alter Inhalte. Wird von Website und Editor genutzt. */
(function () {
  var K = {};

  // ---------- Schriften (alle von Google Fonts) ----------
  K.FONTS = {
    display: [
      { name: 'Archivo', spec: 'Archivo:wdth,wght@62..125,300..900', fb: '"Arial Narrow",Arial,sans-serif', stretch: true },
      { name: 'Anton', spec: 'Anton', fb: 'Impact,sans-serif' },
      { name: 'Bebas Neue', spec: 'Bebas+Neue', fb: 'Impact,sans-serif' },
      { name: 'Oswald', spec: 'Oswald:wght@300..700', fb: '"Arial Narrow",sans-serif' },
      { name: 'Big Shoulders Display', spec: 'Big+Shoulders+Display:wght@300..900', fb: '"Arial Narrow",sans-serif' },
      { name: 'Space Grotesk', spec: 'Space+Grotesk:wght@300..700', fb: 'system-ui,sans-serif' },
      { name: 'Syne', spec: 'Syne:wght@400..800', fb: 'system-ui,sans-serif' },
      { name: 'Unbounded', spec: 'Unbounded:wght@300..900', fb: 'system-ui,sans-serif' },
      { name: 'Inter Tight', spec: 'Inter+Tight:wght@300..900', fb: 'system-ui,sans-serif' },
      { name: 'Playfair Display', spec: 'Playfair+Display:wght@400..900', fb: 'Georgia,serif' },
      { name: 'DM Serif Display', spec: 'DM+Serif+Display', fb: 'Georgia,serif' },
      { name: 'Fraunces', spec: 'Fraunces:wght@300..900', fb: 'Georgia,serif' }
    ],
    body: [
      { name: 'IBM Plex Sans', spec: 'IBM+Plex+Sans:wght@400;500;600', fb: 'system-ui,sans-serif' },
      { name: 'Inter', spec: 'Inter:wght@400;500;600', fb: 'system-ui,sans-serif' },
      { name: 'DM Sans', spec: 'DM+Sans:wght@400;500;600', fb: 'system-ui,sans-serif' },
      { name: 'Manrope', spec: 'Manrope:wght@400;500;600', fb: 'system-ui,sans-serif' },
      { name: 'Work Sans', spec: 'Work+Sans:wght@400;500;600', fb: 'system-ui,sans-serif' },
      { name: 'Lora', spec: 'Lora:wght@400;500;600', fb: 'Georgia,serif' },
      { name: 'Source Serif 4', spec: 'Source+Serif+4:wght@400;500;600', fb: 'Georgia,serif' }
    ],
    mono: [
      { name: 'IBM Plex Mono', spec: 'IBM+Plex+Mono:wght@400;500', fb: 'ui-monospace,Menlo,monospace' },
      { name: 'JetBrains Mono', spec: 'JetBrains+Mono:wght@400;500', fb: 'ui-monospace,Menlo,monospace' },
      { name: 'Space Mono', spec: 'Space+Mono:wght@400;700', fb: 'ui-monospace,Menlo,monospace' },
      { name: 'DM Mono', spec: 'DM+Mono:wght@400;500', fb: 'ui-monospace,Menlo,monospace' }
    ]
  };
  K.font = function (role, name) {
    var list = K.FONTS[role];
    for (var i = 0; i < list.length; i++) if (list[i].name === name) return list[i];
    return list[0];
  };
  // Schriften liegen lokal im Ordner fonts/ (keine Verbindung zu Google)
  K.fontSlug = function (name) { return String(name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); };
  K.fontCss = function (role, name) { return 'fonts/' + K.fontSlug(K.font(role, name).name) + '.css'; };

  // ---------- Farbvorlagen ----------
  K.PRESETS = {
    'Signature Rot': { bg: '#0e1113', panel: '#151a1d', line: '#283034', fg: '#ebe7e0', muted: '#8f999d', accent: '#d6363d' },
    'Tungsten':      { bg: '#0f1214', panel: '#171c1f', line: '#2a3236', fg: '#e9e6df', muted: '#8e989c', accent: '#f2a33a' },
    'Teal & Orange': { bg: '#0b1416', panel: '#122023', line: '#1f3337', fg: '#e8f0ef', muted: '#86a3a3', accent: '#ff7a3d' },
    'Nachtblau':     { bg: '#0b0f1a', panel: '#121829', line: '#222b42', fg: '#e6e9f2', muted: '#8b93ab', accent: '#5b8cff' },
    'Papier':        { bg: '#f4f2ee', panel: '#ebe8e2', line: '#d6d1c8', fg: '#151515', muted: '#6c6a66', accent: '#c8262d' },
    'Weiß & Schwarz':{ bg: '#ffffff', panel: '#f3f3f3', line: '#e2e2e2', fg: '#0b0b0b', muted: '#6b6b6b', accent: '#0b0b0b' }
  };

  K.DEFAULT_THEME = {
    bg: '#0e1113', panel: '#151a1d', line: '#283034', fg: '#ebe7e0', muted: '#8f999d', accent: '#d6363d',
    fontDisplay: 'Archivo', fontBody: 'IBM Plex Sans', fontMono: 'IBM Plex Mono',
    headingUpper: true, headingWeight: 800, headingStretch: 68, headingScale: 100,
    baseSize: 16, radius: 0, maxWidth: 1240, grain: true, motion: true,
    anim: 'up', animSpeed: 'm', photoHover: 'zoom', collapsible: true
  };

  // ---------- Gemeinsame Felder: Aussehen, Animation, Menü ----------
  K.ANIMS = [['none', 'Keine'], ['fade', 'Einblenden'], ['up', 'Von unten'], ['down', 'Von oben'], ['left', 'Von links'], ['right', 'Von rechts'], ['zoom', 'Heranzoomen'], ['blur', 'Aus der Unschärfe'], ['reveal', 'Vorhang (wie ein Wipe)']];
  K.LOOK = [
    { k: 'background', t: 'choice', l: 'Hintergrund', o: [['default', 'Standard'], ['panel', 'Fläche'], ['accent', 'Akzent-Ton'], ['inverted', 'Umgekehrt']] },
    { k: 'spacing', t: 'choice', l: 'Abstand oben/unten', o: [['s', 'Klein'], ['m', 'Mittel'], ['l', 'Groß']] },
    { k: 'align', t: 'choice', l: 'Ausrichtung', o: [['left', 'Links'], ['center', 'Mitte']] },
    { k: 'divider', t: 'toggle', l: 'Trennlinie oben' },
    { k: 'collapsible', t: 'choice', l: 'Einklappbar (Pfeil an der Überschrift)', o: [['auto', 'Wie im Design'], ['yes', 'Ja'], ['no', 'Nein']], help: 'Gilt für Abschnitte mit großer Überschrift. Beim Laden ist immer alles ausgeklappt.' }
  ];
  K.ANIM = [
    { k: 'anim', t: 'select', l: 'Wie erscheint der Abschnitt beim Scrollen?', o: [['auto', 'Wie im Design eingestellt']].concat(K.ANIMS) },
    { k: 'animStagger', t: 'toggle', l: 'Elemente nacheinander einblenden (z. B. Fotos einzeln)' },
    { k: 'animSpeed', t: 'choice', l: 'Tempo', o: [['auto', 'Standard'], ['s', 'Schnell'], ['m', 'Normal'], ['l', 'Langsam']] }
  ];
  K.MENU = [
    { k: 'navLabel', t: 'text', l: 'Name im Menü', ph: 'leer = nicht im Menü', help: 'Steht oben in der Navigation und springt zu diesem Abschnitt.' }
  ];
  K.LAYOUT = K.LOOK.concat(K.MENU);

  var FILM_FIELDS = [
    { k: 'youtube', t: 'youtube', l: 'YouTube-Link' },
    { k: 'title', t: 'text', l: 'Titel' },
    { k: 'subtitle', t: 'text', l: 'Untertitel / Künstler' },
    { k: 'kind', t: 'text', l: 'Art', ph: 'z. B. Kurzfilm', adv: true },
    { k: 'date', t: 'text', l: 'Datum', ph: 'z. B. Mai 2026' },
    { k: 'badge', t: 'text', l: 'Etikett auf dem Bild', adv: true },
    { k: 'roles', t: 'tags', l: 'Meine Rolle (mit Komma trennen)' },
    { k: 'text', t: 'textarea', l: 'Beschreibung' },
    { k: 'crew', t: 'text', l: 'Team', adv: true },
    { k: 'image', t: 'image', l: 'Standbild', help: 'Ohne Standbild wird das YouTube-Vorschaubild genutzt.' },
    { k: 'video', t: 'video', l: 'Oder eigene Videodatei', adv: true },
    { k: '_vis', t: 'vis' }
  ];

  // ---------- Abschnittstypen ----------
  K.TYPES = {
    hero: {
      label: 'Startbereich', desc: 'Großer Kasten oben mit Showreel, Überschrift und Buttons',
      fields: [
        { k: 'image', t: 'image', l: 'Hintergrundbild' },
        { k: 'youtube', t: 'youtube', l: 'Showreel (YouTube-Link)' },
        { k: 'video', t: 'video', l: 'Oder Showreel als Videodatei', adv: true },
        { k: 'playLabel', t: 'text', l: 'Text auf dem Play-Button', adv: true },
        { k: 'ratio', t: 'choice', l: 'Format des Kastens', o: [['2.39/1', 'Kino'], ['21/9', '21:9'], ['16/9', '16:9'], ['3/2', '3:2']], adv: true },
        { k: 'viewfinder', t: 'toggle', l: 'Kamera-Sucher (REC, Timecode)', adv: true },
        { k: 'title', t: 'text', l: 'Überschrift' },
        { k: 'highlight', t: 'text', l: 'Hervorgehobenes Wort (in Akzentfarbe)' },
        { k: 'text', t: 'textarea', l: 'Text' },
        { k: 'button1', t: 'button', l: 'Button 1' },
        { k: 'button2', t: 'button', l: 'Button 2' },
        { k: 'facts', t: 'tags', l: 'Info-Zeile (mit Komma trennen)', adv: true }
      ],
      defaults: { image: '', youtube: '', video: '', playLabel: 'Showreel ansehen', ratio: '2.39/1', viewfinder: true, title: 'Bilder, die', highlight: 'bleiben.', text: '', button1: { label: 'Projekt anfragen', link: '#kontakt' }, button2: { label: 'Filme ansehen', link: '#filme' }, facts: [], spacing: 's', divider: false }
    },
    films: {
      label: 'Filme', desc: 'Liste von Filmen mit YouTube-Player oder eigenem Video',
      fields: [
        { k: 'title', t: 'text', l: 'Überschrift' },
        { k: 'intro', t: 'textarea', l: 'Einleitung' },
        { k: 'layout', t: 'choice', l: 'Anordnung', o: [['alternating', 'Abwechselnd'], ['grid', '2 Spalten'], ['grid3', '3 Spalten'], ['stack', 'Untereinander']] },
        { k: 'items', t: 'items', l: 'Filme', item: 'Film', titleKey: 'title', fields: FILM_FIELDS, newItem: { title: 'Neuer Film', subtitle: '', kind: '', date: '', badge: '', text: '', roles: [], crew: '', youtube: '', video: '', image: '' } }
      ],
      defaults: { title: 'Filme', intro: '', layout: 'alternating', items: [], navLabel: 'Filme' }
    },
    video: {
      label: 'Einzelnes Video', desc: 'Ein großes Video, z. B. ein Showreel oder Trailer',
      fields: [
        { k: 'title', t: 'text', l: 'Überschrift' },
        { k: 'text', t: 'textarea', l: 'Text' },
        { k: 'youtube', t: 'youtube', l: 'YouTube-Link' },
        { k: 'video', t: 'video', l: 'Oder Videodatei' },
        { k: 'image', t: 'image', l: 'Standbild (optional)' },
        { k: 'ratio', t: 'choice', l: 'Format', o: [['16/9', '16:9'], ['2.39/1', 'Kino'], ['9/16', '9:16'], ['1/1', '1:1']] }
      ],
      defaults: { title: 'Showreel', text: '', youtube: '', video: '', image: '', ratio: '16/9' }
    },
    photos: {
      label: 'Fotografie', desc: 'Fotoserien als Raster, mit Großansicht',
      fields: [
        { k: 'title', t: 'text', l: 'Überschrift' },
        { k: 'intro', t: 'textarea', l: 'Einleitung' },
        { k: 'columns', t: 'range', l: 'Spalten', min: 2, max: 5 },
        { k: 'ratio', t: 'choice', l: 'Bildformat', o: [['4/5', '4:5'], ['1/1', '1:1'], ['3/2', '3:2'], ['auto', 'Mauerwerk']] },
        { k: 'gap', t: 'range', l: 'Abstand zwischen Bildern', min: 0, max: 32, unit: 'px', adv: true },
        { k: 'limit', t: 'range', l: 'Fotos pro Serie, danach Button „Alle ansehen“ (0 = alle zeigen)', min: 0, max: 24 },
        { k: 'items', t: 'items', l: 'Serien', item: 'Serie', titleKey: 'title', fields: [
          { k: 'title', t: 'text', l: 'Titel der Serie' },
          { k: 'text', t: 'textarea', l: 'Text' },
          { k: 'photos', t: 'photos', l: 'Fotos' },
          { k: '_vis', t: 'vis' }
        ], newItem: { title: 'Neue Serie', text: '', photos: [] } }
      ],
      defaults: { title: 'Fotografie', intro: '', columns: 4, ratio: '4/5', gap: 10, limit: 8, items: [], navLabel: 'Fotografie' }
    },
    text: {
      label: 'Text', desc: 'Überschrift und Fließtext',
      fields: [
        { k: 'eyebrow', t: 'text', l: 'Kleine Zeile darüber' },
        { k: 'title', t: 'text', l: 'Überschrift' },
        { k: 'body', t: 'textarea', l: 'Text', help: 'Leerzeile = neuer Absatz' },
        { k: 'size', t: 'choice', l: 'Textgröße', o: [['m', 'Normal'], ['l', 'Groß'], ['xl', 'Sehr groß']] },
        { k: 'button1', t: 'button', l: 'Button' }
      ],
      defaults: { eyebrow: '', title: 'Neue Überschrift', body: 'Dein Text.', size: 'm', button1: { label: '', link: '' } }
    },
    textImage: {
      label: 'Text mit Bild', desc: 'Bild neben Text, Seite wählbar',
      fields: [
        { k: 'image', t: 'image', l: 'Bild' },
        { k: 'imageSide', t: 'choice', l: 'Bild-Seite', o: [['left', 'Links'], ['right', 'Rechts']] },
        { k: 'imageRatio', t: 'choice', l: 'Bildformat', o: [['4/5', '4:5'], ['1/1', '1:1'], ['16/9', '16:9'], ['auto', 'Original']], adv: true },
        { k: 'caption', t: 'text', l: 'Bildunterschrift', adv: true },
        { k: 'eyebrow', t: 'text', l: 'Kleine Zeile darüber', adv: true },
        { k: 'title', t: 'text', l: 'Überschrift' },
        { k: 'body', t: 'textarea', l: 'Text', help: 'Leerzeile = neuer Absatz' },
        { k: 'facts', t: 'items', l: 'Fakten-Liste', item: 'Fakt', titleKey: 'label', fields: [{ k: 'label', t: 'text', l: 'Bezeichnung' }, { k: 'value', t: 'text', l: 'Wert' }], newItem: { label: 'Neu', value: '' }, adv: true },
        { k: 'button1', t: 'button', l: 'Button', adv: true }
      ],
      defaults: { image: '', imageSide: 'left', imageRatio: '4/5', caption: '', eyebrow: '', title: 'Überschrift', body: 'Dein Text.', facts: [], button1: { label: '', link: '' } }
    },
    services: {
      label: 'Leistungen', desc: 'Kacheln mit Titel, Text und Schlagworten',
      fields: [
        { k: 'title', t: 'text', l: 'Überschrift' },
        { k: 'intro', t: 'text', l: 'Kleine Zeile rechts' },
        { k: 'columns', t: 'range', l: 'Spalten', min: 1, max: 4 },
        { k: 'items', t: 'items', l: 'Leistungen', item: 'Leistung', titleKey: 'title', fields: [
          { k: 'label', t: 'text', l: 'Kleine Zeile' }, { k: 'title', t: 'text', l: 'Titel' },
          { k: 'text', t: 'textarea', l: 'Text' }, { k: 'tags', t: 'tags', l: 'Schlagworte (mit Komma trennen)' }
        ], newItem: { label: '', title: 'Neue Leistung', text: '', tags: [] } }
      ],
      defaults: { title: 'Leistungen', intro: '', columns: 3, items: [], navLabel: 'Leistungen' }
    },
    steps: {
      label: 'Ablauf / Schritte', desc: 'Nummerierte Schritte nebeneinander',
      fields: [
        { k: 'title', t: 'text', l: 'Überschrift' },
        { k: 'intro', t: 'text', l: 'Kleine Zeile rechts' },
        { k: 'items', t: 'items', l: 'Schritte', item: 'Schritt', titleKey: 'title', fields: [
          { k: 'label', t: 'text', l: 'Kleine Zeile' }, { k: 'title', t: 'text', l: 'Titel' }, { k: 'text', t: 'textarea', l: 'Text' }
        ], newItem: { label: '', title: 'Neuer Schritt', text: '' } }
      ],
      defaults: { title: 'So arbeiten wir zusammen', intro: '', items: [] }
    },
    quote: {
      label: 'Zitat', desc: 'Großes Zitat, z. B. Kundenstimme',
      fields: [{ k: 'text', t: 'textarea', l: 'Zitat' }, { k: 'author', t: 'text', l: 'Von wem' }],
      defaults: { text: 'Ein Satz, der hängen bleibt.', author: '', align: 'center' }
    },
    cta: {
      label: 'Aufruf-Banner', desc: 'Auffälliges Banner mit Button',
      fields: [{ k: 'title', t: 'text', l: 'Überschrift' }, { k: 'text', t: 'textarea', l: 'Text' }, { k: 'button1', t: 'button', l: 'Button' }],
      defaults: { title: 'Lust auf ein Projekt?', text: '', button1: { label: 'Jetzt anfragen', link: '#kontakt' }, background: 'accent', align: 'center' }
    },
    logos: {
      label: 'Kunden / Partner', desc: 'Reihe mit Namen oder Logos',
      fields: [
        { k: 'title', t: 'text', l: 'Überschrift' },
        { k: 'items', t: 'items', l: 'Einträge', item: 'Eintrag', titleKey: 'name', fields: [
          { k: 'name', t: 'text', l: 'Name' }, { k: 'image', t: 'image', l: 'Logo (optional)' }, { k: 'link', t: 'text', l: 'Link (optional)' }
        ], newItem: { name: 'Neuer Name', image: '', link: '' } }
      ],
      defaults: { title: 'Gearbeitet mit', items: [], align: 'center' }
    },
    contact: {
      label: 'Kontakt', desc: 'E-Mail mit Kopieren-Button, Social Links, Hinweise',
      fields: [
        { k: 'eyebrow', t: 'text', l: 'Kleine Zeile darüber' },
        { k: 'title', t: 'text', l: 'Überschrift' },
        { k: 'highlight', t: 'text', l: 'Hervorgehobenes Wort' },
        { k: 'email', t: 'text', l: 'E-Mail-Adresse' },
        { k: 'phone', t: 'text', l: 'Telefon (optional)', adv: true },
        { k: 'links', t: 'items', l: 'Links', item: 'Link', titleKey: 'label', fields: [{ k: 'label', t: 'text', l: 'Beschriftung', plain: true }, { k: 'url', t: 'text', l: 'Adresse' }, { k: 'style', t: 'choice', l: 'Stil', o: [['outline', 'Umrandet'], ['primary', 'Gefüllt'], ['text', 'Nur Text →']] }, { k: 'color', t: 'color', l: 'Farbe' }], newItem: { label: 'Neuer Link', url: 'https://', style: 'outline', color: '' } },
        { k: 'form', t: 'toggle', l: 'Kontaktformular anzeigen', defTrue: true, refresh: true },
        { k: 'formTitle', t: 'text', l: 'Überschrift über dem Formular', plain: true, when: { form: true } },
        { k: 'formTypes', t: 'lines', l: 'Auswahl „Was für ein Projekt?“ (eine Zeile pro Option)', adv: true },
        { k: 'formBudgets', t: 'lines', l: 'Auswahl „Budget“ (eine Zeile pro Option, leer = Feld ausblenden)', adv: true },
        { k: 'formSuccess', t: 'text', l: 'Text nach dem Absenden', plain: true, adv: true },
        { k: 'listTitle', t: 'text', l: 'Überschrift der Liste', adv: true },
        { k: 'list', t: 'lines', l: 'Liste (eine Zeile pro Punkt)', adv: true }
      ],
      defaults: { eyebrow: '', title: 'Lass uns', highlight: 'drehen.', email: '', phone: '', links: [], listTitle: '', list: [], navLabel: 'Kontakt', form: true, formTitle: 'Erzähl mir von deinem Projekt', formTypes: ['Musikvideo', 'Kurzfilm', 'Imagefilm / Werbung', 'Event', 'Social Content', 'Fotografie', 'Etwas anderes'], formBudgets: ['unter 1.000 €', '1.000 – 3.000 €', '3.000 – 7.000 €', 'über 7.000 €', 'Weiß ich noch nicht'], formSuccess: 'Danke! Deine Anfrage ist angekommen. Ich melde mich in der Regel innerhalb von 1–2 Tagen.' }
    },
    spacer: {
      label: 'Abstand / Linie', desc: 'Leerraum oder Trennlinie',
      fields: [{ k: 'height', t: 'range', l: 'Höhe', min: 0, max: 200 }, { k: 'line', t: 'toggle', l: 'Linie anzeigen' }],
      defaults: { height: 48, line: true, spacing: 's' }
    },
    free: {
      label: 'Freier Bereich', desc: 'Eigene Kombination aus Überschriften, Text, Buttons, Bildern, Videos …',
      fields: [
        { k: 'elements', t: 'elements', l: 'Elemente' },
        { k: 'valign', t: 'choice', l: 'Elemente nebeneinander ausrichten', o: [['start', 'Oben'], ['center', 'Mittig'], ['end', 'Unten']] }
      ],
      defaults: { elements: [], valign: 'start' }
    }
  };


  // ---------- Elemente für den freien Bereich ----------
  var W = { k: 'width', t: 'choice', l: 'Breite', o: [['full', 'Ganz'], ['twothird', '2/3'], ['half', '1/2'], ['third', '1/3']] };
  var AL = { k: 'align', t: 'choice', l: 'Ausrichtung', o: [['left', 'Links'], ['center', 'Mitte'], ['right', 'Rechts']] };
  K.ELEMENTS = {
    heading: { label: 'Überschrift', icon: 'H', fields: [{ k: 'text', t: 'text', l: 'Text' }, { k: 'highlight', t: 'text', l: 'Hervorgehoben (Akzentfarbe)', ph: 'optional' }, { k: 'size', t: 'choice', l: 'Größe', o: [['s', 'S'], ['m', 'M'], ['l', 'L'], ['xl', 'XL']] }, AL, W], d: { text: 'Neue Überschrift', highlight: '', size: 'l' } },
    eyebrow: { label: 'Kleine Zeile', icon: '—', fields: [{ k: 'text', t: 'text', l: 'Text' }, { k: 'accent', t: 'toggle', l: 'In Akzentfarbe' }, AL, W], d: { text: 'Kleine Zeile', accent: true } },
    text: { label: 'Text', icon: '¶', fields: [{ k: 'title', t: 'text', l: 'Überschrift (optional)' }, { k: 'text', t: 'textarea', l: 'Text', help: 'Leerzeile = neuer Absatz' }, { k: 'size', t: 'choice', l: 'Größe', o: [['s', 'Klein'], ['m', 'Normal'], ['l', 'Groß'], ['xl', 'Sehr groß']] }, { k: 'muted', t: 'toggle', l: 'Gedämpfte Farbe' }, AL, W], d: { text: 'Dein Text.', size: 'm' } },
    buttons: { label: 'Buttons', icon: '▭', fields: [{ k: 'items', t: 'items', l: 'Buttons', item: 'Button', titleKey: 'label', fields: [
      { k: 'label', t: 'text', l: 'Beschriftung', plain: true }, { k: '_act', t: 'btnaction', l: 'Was passiert beim Klick?' },
      { k: 'style', t: 'choice', l: 'Stil', o: [['primary', 'Gefüllt'], ['outline', 'Umrandet'], ['text', 'Nur Text →']] },
      { k: 'size', t: 'choice', l: 'Größe', o: [['s', 'Klein'], ['m', 'Normal'], ['l', 'Groß']] },
      { k: 'color', t: 'color', l: 'Farbe' }
    ], newItem: { label: 'Neuer Button', action: 'section', value: 'kontakt', style: 'outline', size: 'm', color: '' } }, AL, W], d: { items: [{ label: 'Projekt anfragen', action: 'section', value: 'kontakt', style: 'primary', size: 'm' }] } },
    image: { label: 'Bild', icon: '◧', fields: [{ k: 'src', t: 'image', l: 'Bild' }, { k: 'ratio', t: 'choice', l: 'Format', o: [['auto', 'Original'], ['16/9', '16:9'], ['4/5', '4:5'], ['1/1', '1:1']] }, { k: 'caption', t: 'text', l: 'Bildunterschrift' }, { k: 'link', t: 'link', l: 'Beim Klick öffnen (optional)', adv: true }, { k: 'zoom', t: 'toggle', l: 'Beim Klick groß anzeigen', adv: true }, W], d: { src: '', ratio: 'auto', caption: '', link: '', zoom: true } },
    video: { label: 'Video', icon: '▶', fields: [{ k: 'youtube', t: 'youtube', l: 'YouTube-Link' }, { k: 'video', t: 'video', l: 'Oder Videodatei', adv: true }, { k: 'image', t: 'image', l: 'Standbild (optional)', adv: true }, { k: 'ratio', t: 'choice', l: 'Format', o: [['16/9', '16:9'], ['2.39/1', 'Kino'], ['9/16', '9:16'], ['1/1', '1:1']] }, { k: 'caption', t: 'text', l: 'Bildunterschrift' }, W], d: { youtube: '', video: '', image: '', ratio: '16/9', caption: '' } },
    gallery: { label: 'Bildergalerie', icon: '▦', fields: [{ k: 'photos', t: 'photos', l: 'Fotos' }, { k: 'columns', t: 'range', l: 'Spalten', min: 1, max: 6 }, { k: 'ratio', t: 'choice', l: 'Format', o: [['4/5', '4:5'], ['1/1', '1:1'], ['3/2', '3:2'], ['auto', 'Mauerwerk']] }, { k: 'limit', t: 'range', l: 'Danach „Alle ansehen“ (0 = alle zeigen)', min: 0, max: 24 }, W], d: { photos: [], columns: 3, ratio: '1/1', limit: 9 } },
    stats: { label: 'Zahlen', icon: '#', fields: [{ k: 'items', t: 'items', l: 'Zahlen', item: 'Zahl', titleKey: 'value', fields: [{ k: 'value', t: 'text', l: 'Zahl', ph: 'z. B. 40+' }, { k: 'label', t: 'text', l: 'Beschriftung' }], newItem: { value: '10+', label: 'Beschriftung' } }, { k: 'count', t: 'toggle', l: 'Hochzählen beim Einblenden' }, AL, W], d: { items: [{ value: '20+', label: 'Projekte' }, { value: '4', label: 'Kurzfilme' }, { value: '3', label: 'Jahre Erfahrung' }], count: true } },
    list: { label: 'Liste', icon: '•', fields: [{ k: 'items', t: 'lines', l: 'Punkte (eine Zeile pro Punkt)' }, { k: 'style', t: 'choice', l: 'Stil', o: [['dot', '●'], ['check', '✓'], ['num', '1.'], ['dash', '—']] }, W], d: { items: ['Erster Punkt', 'Zweiter Punkt'], style: 'check' } },
    quote: { label: 'Zitat', icon: '„', fields: [{ k: 'text', t: 'textarea', l: 'Zitat' }, { k: 'author', t: 'text', l: 'Von wem' }, AL, W], d: { text: 'Ein Satz, der hängen bleibt.', author: '' } },
    spacer: { label: 'Abstand', icon: '↕', fields: [{ k: 'height', t: 'range', l: 'Höhe', min: 8, max: 200, unit: 'px' }], d: { height: 48 } },
    project: { label: 'Projekt-Steckbrief', icon: '▤', fields: [
      { k: 'status', t: 'choice', l: 'Stand', o: [['nda', 'Unter NDA'], ['post', 'In Postproduktion'], ['prod', 'In Produktion'], ['soon', 'Release folgt']] },
      { k: 'title', t: 'text', l: 'Titel', ph: 'z. B. Musikvideo für ein Major-Label' },
      { k: 'client', t: 'text', l: 'Kunde (darf auch allgemein sein)', ph: 'z. B. Internationales Sportlabel', plain: true },
      { k: 'kind', t: 'text', l: 'Art' },
      { k: 'date', t: 'text', l: 'Zeitraum', ph: 'z. B. 2026' },
      { k: 'text', t: 'textarea', l: 'Worum ging es?' },
      { k: 'roles', t: 'tags', l: 'Meine Rolle (mit Komma trennen)' },
      { k: 'tasks', t: 'lines', l: 'Was ich gemacht habe (eine Zeile pro Punkt)' },
      { k: 'stats', t: 'items', l: 'Zahlen', item: 'Zahl', titleKey: 'value', fields: [{ k: 'value', t: 'text', l: 'Zahl', ph: 'z. B. 3' }, { k: 'label', t: 'text', l: 'Beschriftung', ph: 'z. B. Drehtage' }], newItem: { value: '1', label: 'Beschriftung' } },
      { k: 'tools', t: 'tags', l: 'Technik & Software (mit Komma trennen)' },
      { k: 'visual', t: 'choice', l: 'Bild', o: [['none', 'Kein Bild'], ['image', 'Erlaubtes Foto'], ['tile', 'Platzhalter-Kachel']], refresh: true, adv: true },
      { k: 'image', t: 'image', l: 'Foto (z. B. erlaubtes Setfoto)', when: { visual: 'image' }, adv: true },
      { k: 'note', t: 'text', l: 'Text auf der Kachel', ph: 'z. B. Vertraulich', when: { visual: 'tile' }, plain: true, adv: true },
      { k: 'button', t: 'button', l: 'Button (optional)', adv: true },
      W
    ], d: { status: 'nda', title: 'Musikvideo für ein Major-Label', client: 'Internationales Musiklabel', kind: 'Musikvideo', date: '2026', text: 'Kurze Beschreibung des Projekts, ohne vertrauliche Details.', roles: ['Regie', 'Kamera', 'Schnitt'], tasks: ['Konzept und Shotlist', 'Dreh mit 2 Kameras', 'Schnitt und Color Grading'], stats: [{ value: '2', label: 'Drehtage' }, { value: '8', label: 'Personen im Team' }], tools: ['Sony FX6', 'DaVinci Resolve'], visual: 'none', image: '', note: '', button: { label: '', link: '' } } },
    divider: { label: 'Linie', icon: '―', fields: [{ k: 'accent', t: 'toggle', l: 'In Akzentfarbe' }], d: { accent: false } }
  };
  K.newElement = function (type) {
    var e = JSON.parse(JSON.stringify(K.ELEMENTS[type].d));
    e.type = type; e.eid = K.uid();
    if (!e.width) e.width = 'full';
    if (!e.align) e.align = 'left';
    return e;
  };

  // ---------- Schnell einfügen: fertige Kombinationen ----------
  K.QUICK = [
    { label: 'Überschrift + Text', icon: 'H¶', els: [['heading', { text: 'Überschrift', size: 'l' }], ['text', { text: 'Hier steht dein Text.' }]] },
    { label: 'Buttons', icon: '▭▭', els: [['buttons', { items: [{ label: 'Projekt anfragen', link: '#kontakt', style: 'primary', size: 'm' }, { label: 'Showreel ansehen', link: '#', style: 'outline', size: 'm' }] }]] },
    { label: 'Bild', icon: '◧', els: [['image', {}]] },
    { label: 'Bildergalerie', icon: '▦', els: [['gallery', {}]] },
    { label: 'Video', icon: '▶', els: [['video', {}]] },
    { label: 'Zahlen', icon: '#', els: [['stats', {}]] },
    { label: 'Bild + Text nebeneinander', icon: '◧¶', valign: 'center', els: [['image', { width: 'half', ratio: '4/5' }], ['text', { title: 'Überschrift', text: 'Text neben dem Bild.', width: 'half', size: 'l' }]] },
    { label: 'Projekt ohne Video (NDA)', icon: '▤', els: [['project', {}]] },
    { label: 'Leerer Bereich', icon: '+', els: [] }
  ];
  K.quickSection = function (q) {
    var s = K.newSection('free');
    if (q.valign) s.valign = q.valign;
    s.elements = q.els.map(function (x) { var e = K.newElement(x[0]); for (var k in x[1]) e[k] = x[1][k]; return e; });
    return s;
  };

  // Felder, die formatiert werden können (Farbe, Größe, fett …)
  K.RICH = { title: 1, text: 1, body: 1, intro: 1, highlight: 1, subtitle: 1, eyebrow: 1, caption: 1, author: 1, crew: 1, kind: 1, label: 1, listTitle: 1 };
  K.isRich = function (f) { return (f.t === 'text' || f.t === 'textarea') && K.RICH[f.k] && !f.plain; };


  // ---------- Sichtbarkeit (gleiche Logik wie auf dem Server in lib/visibility.js) ----------
  K.today = function () { try { return new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Berlin' }); } catch (e) { return new Date().toISOString().slice(0, 10); } };
  K.publicView = function (data, codes) {
    codes = codes || [];
    var t = K.today(), out = JSON.parse(JSON.stringify(data || {})), locked = false, unlocked = 0;
    function ok(code) { var c = String(code || '').trim().toLowerCase(); return !!c && codes.some(function (x) { return String(x || '').trim().toLowerCase() === c; }); }
    function item(it) {
      if (!it || typeof it !== 'object') return it;
      if (it.publishAt && it.publishAt > t) return null;
      if (it.visibility === 'code') {
        locked = true;
        if (ok(it.code)) { delete it.code; it.unlocked = true; unlocked++; return it; }
        if (it.teaser === false) return null;
        return { locked: true, title: it.title || '', subtitle: it.subtitle || '', kind: it.kind || '', date: it.date || '', badge: it.badge || '' };
      }
      if (it.visibility === 'nda') { delete it.youtube; delete it.video; delete it.image; delete it.photos; it.nda = true; }
      delete it.code;
      return it;
    }
    if (Array.isArray(out.sections)) out.sections = out.sections.filter(function (s) {
      if (s.publishAt && s.publishAt > t) return false;
      if (s.visibility === 'code') { locked = true; if (!ok(s.code)) return false; unlocked++; s.unlocked = true; }
      delete s.code;
      if (Array.isArray(s.items)) s.items = s.items.map(item).filter(Boolean);
      return true;
    });
    out.hasLocked = locked;
    return { view: out, unlocked: unlocked };
  };
  K.VIS_ITEM = [
    { k: 'visibility', t: 'choice', l: 'Wer sieht das?', o: [['public', 'Alle'], ['nda', 'NDA-Kachel'], ['code', 'Nur mit Code']], refresh: true },
    { k: 'ndaNote', t: 'text', l: 'Text auf der NDA-Kachel', ph: 'Vertraulich · Release folgt', when: { visibility: 'nda' }, plain: true, help: 'Bilder und Videos werden Besuchern nicht geschickt, nur Titel und Text.' },
    { k: 'code', t: 'code', l: 'Zugangscode', when: { visibility: 'code' } },
    { k: 'teaser', t: 'toggle', l: 'Gesperrte Kachel mit Titel zeigen (sonst ganz unsichtbar)', when: { visibility: 'code' }, defTrue: true },
    { k: 'publishAt', t: 'date', l: 'Erst sichtbar ab (optional)', help: 'Bis zu diesem Tag sehen Besucher den Eintrag nicht. Du siehst ihn im Editor.' }
  ];
  K.VIS_SEC = [
    { k: 'visibility', t: 'choice', l: 'Wer sieht diesen Abschnitt?', o: [['public', 'Alle'], ['code', 'Nur mit Code']], refresh: true },
    { k: 'code', t: 'code', l: 'Zugangscode', when: { visibility: 'code' } },
    { k: 'publishAt', t: 'date', l: 'Erst sichtbar ab (optional)' }
  ];


  // ---------- Was ein Button tut ----------
  K.BTN_ACTIONS = [['section', 'Zu einem Abschnitt springen'], ['url', 'Webseite öffnen'], ['mail', 'E-Mail schreiben'], ['phone', 'Anrufen'], ['copy', 'Text kopieren (z. B. E-Mail-Adresse)'], ['showreel', 'Showreel abspielen'], ['file', 'Datei herunterladen (PDF, Bild)'], ['code', 'Kundenzugang öffnen']];
  K.btnAction = function (b) {
    b = b || {};
    if (b.action) return { a: b.action, v: b.value || '' };
    var l = String(b.link != null ? b.link : (b.url || '')).trim();
    if (!l || l === '#') return { a: 'none', v: '' };
    if (l[0] === '#') return { a: 'section', v: l.slice(1) };
    if (/^mailto:/i.test(l)) return { a: 'mail', v: l.slice(7) };
    if (/^tel:/i.test(l)) return { a: 'phone', v: l.slice(4) };
    return { a: 'url', v: l };
  };
  K.btnSummary = function (b, data) {
    var x = K.btnAction(b), v = x.v;
    function secName(id) { var s = ((data || {}).sections || []).filter(function (s) { return K.anchor(s) === id; })[0]; if (!s) return null; var n = s.navLabel || ((s.title || '') + (s.highlight ? ' ' + s.highlight : '')) || K.TYPES[s.type].label; return window.RT ? RT.plain(n) : n; }
    switch (x.a) {
      case 'section': var n = secName(v); return n ? 'Springt zu „' + n + '“' : 'Springt zu einem Abschnitt, der nicht mehr existiert. Bitte neu wählen.';
      case 'url': return v ? 'Öffnet ' + v.replace(/^https?:\/\//, '') + ' in einem neuen Tab' : 'Öffnet eine Webseite (Adresse fehlt noch)';
      case 'mail': return v ? 'Öffnet das E-Mail-Programm an ' + v : 'E-Mail (Adresse fehlt noch)';
      case 'phone': return v ? 'Ruft ' + v + ' an (auf dem Handy)' : 'Anrufen (Nummer fehlt noch)';
      case 'copy': return v ? 'Kopiert „' + v + '“, der Button zeigt kurz „Kopiert ✓“' : 'Kopieren (Text fehlt noch)';
      case 'showreel': return 'Spielt das Showreel aus dem Startbereich ab';
      case 'file': return v ? 'Lädt die Datei herunter' : 'Datei herunterladen (Datei fehlt noch)';
      case 'code': return 'Öffnet das Fenster „Kundenzugang“ für Zugangscodes';
      default: return 'Macht noch nichts. Wähle eine Aktion.';
    }
  };

  K.uid = function () { return 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); };
  K.slug = function (s) {
    return String(s || '').toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  };
  // ---------- Logo (Intro + optional oben links) ----------
  var SPIKE = ["M88.4 16.1 L86.9 19.4 L85.6 23.6 L84.3 28.5 L83.0 34.0 L81.7 40.0 L80.4 46.2 L79.1 52.5 L78.0 58.8 L76.9 64.9 L76.1 70.7 L75.3 76.3 L74.7 82.1 L74.2 88.0 L73.8 93.8 L73.4 99.5 L73.1 105.1 L72.7 110.4 L72.2 115.3 L71.7 119.8 L71.0 123.9 L70.2 127.7 L69.4 131.2 L68.6 134.4 L67.8 137.2 L66.9 139.8 L65.9 142.1 L64.8 144.3 L63.6 146.3 L62.2 148.3 L60.6 150.2 L58.7 152.0 L56.2 154.0 L53.0 156.0 L49.5 158.0 L45.8 160.0 L42.0 161.9 L38.5 163.8 L35.3 165.5 L32.6 167.1 L30.7 168.8 L31.3 171.2 L33.6 171.1 L36.4 170.6 L39.8 169.9 L43.6 168.9 L47.7 167.7 L51.9 166.3 L56.2 164.7 L60.3 162.7 L64.3 160.4 L67.8 157.8 L70.7 155.0 L73.2 152.2 L75.4 149.3 L77.3 146.2 L79.1 142.9 L80.6 139.6 L81.9 136.0 L83.2 132.3 L84.3 128.4 L85.4 124.1 L86.4 119.3 L87.2 114.2 L87.8 108.8 L88.3 103.2 L88.7 97.5 L89.0 91.7 L89.2 85.9 L89.4 80.2 L89.6 74.7 L89.9 69.3 L90.3 63.8 L90.7 57.8 L91.1 51.7 L91.4 45.4 L91.7 39.3 L91.9 33.4 L92.1 28.0 L92.1 23.1 L91.9 19.0 L91.2 15.9Z", "M92.5 -5.3 L96.1 28.2 L89.4 18.8 L80.2 29.3Z", "M9.8 179.1 L41.8 157.4 L33.8 168.8 L45.6 171.6Z", "M134.2 17.9 L131.7 22.5 L129.4 28.3 L126.9 35.2 L124.3 43.0 L121.6 51.4 L118.9 60.2 L116.2 69.2 L113.6 78.3 L111.2 87.1 L108.9 95.6 L106.6 104.2 L104.3 113.6 L101.8 123.5 L99.5 133.5 L97.3 143.5 L95.3 153.0 L93.6 161.9 L92.3 169.9 L91.4 176.7 L91.4 181.9 L93.8 182.1 L96.6 177.0 L99.4 170.4 L102.3 162.6 L105.4 153.8 L108.6 144.3 L111.8 134.4 L114.9 124.4 L117.8 114.5 L120.4 105.1 L122.7 96.4 L124.8 87.9 L126.9 79.0 L128.9 69.9 L130.8 60.8 L132.5 51.9 L134.0 43.4 L135.2 35.6 L136.2 28.6 L136.8 22.7 L136.6 18.1Z", "M140.4 -1.9 L139.6 30.3 L134.7 20.7 L125.2 29.6Z", "M87.2 201.9 L88.6 169.5 L93.3 179.3 L103.0 170.6Z", "M130.3 32.7 L132.5 33.4 L135.7 33.7 L139.4 34.1 L143.4 34.4 L147.7 34.8 L152.0 35.2 L156.1 35.8 L159.8 36.6 L162.9 37.5 L165.1 38.5 L167.1 39.9 L169.0 41.6 L170.8 43.4 L172.4 45.5 L173.7 47.7 L174.8 49.9 L175.6 52.1 L176.0 54.2 L176.1 56.2 L175.9 58.0 L175.3 60.0 L174.3 62.5 L172.8 65.3 L170.9 68.2 L168.7 71.2 L166.2 74.2 L163.6 77.0 L160.9 79.6 L158.1 81.9 L155.5 83.7 L152.7 85.1 L149.0 86.5 L144.8 87.7 L140.2 88.7 L135.4 89.6 L130.7 90.4 L126.2 91.1 L122.1 91.7 L118.6 92.4 L115.9 93.3 L115.7 98.7 L118.1 98.8 L121.4 98.8 L125.4 98.7 L129.9 98.5 L134.8 98.2 L139.9 97.6 L145.0 96.9 L150.0 95.8 L154.9 94.3 L159.3 92.3 L163.2 89.8 L167.0 87.0 L170.5 83.8 L173.9 80.4 L177.0 76.8 L179.8 73.0 L182.2 69.2 L184.3 65.5 L185.9 61.7 L186.9 58.0 L187.3 54.3 L187.1 50.8 L186.3 47.4 L185.1 44.1 L183.5 41.1 L181.6 38.3 L179.4 35.6 L176.9 33.3 L174.2 31.2 L171.3 29.5 L167.7 28.1 L163.6 27.1 L159.1 26.6 L154.5 26.3 L149.8 26.2 L145.3 26.3 L141.0 26.5 L137.2 26.7 L134.1 26.9 L131.7 27.3Z", "M126.7 96.7 L126.6 99.4 L127.2 102.4 L128.0 105.9 L129.1 109.6 L130.4 113.7 L131.8 118.0 L133.4 122.4 L135.0 126.8 L136.7 131.2 L138.5 135.5 L140.4 140.0 L142.6 145.0 L145.1 150.4 L147.8 155.8 L150.6 161.2 L153.4 166.3 L156.2 171.0 L158.9 175.1 L161.3 178.4 L163.9 180.6 L166.1 179.4 L166.2 175.7 L165.5 171.5 L164.3 166.5 L162.9 161.1 L161.1 155.3 L159.2 149.5 L157.1 143.7 L154.9 138.2 L152.8 133.0 L150.7 128.5 L148.6 124.3 L146.5 120.1 L144.2 116.0 L141.8 112.0 L139.5 108.3 L137.2 104.8 L135.0 101.7 L132.9 99.0 L131.0 96.8 L128.9 95.3Z", "M171.6 195.7 L154.5 174.2 L164.1 177.9 L167.5 167.0Z", "M9.7 117.3 L104.0 107.2 L200.9 91.3 L201.1 88.7 L104.4 100.8 L9.9 114.7Z", "M0.4 117.2 L15.7 111.9 L11.1 115.8 L15.2 118.6Z", "M210.4 88.6 L195.2 94.2 L199.7 90.2 L195.5 87.5Z", "M53.3 59.1 L114.5 53.1 L114.7 50.9 L53.5 56.9Z", "M45.4 58.8 L58.5 54.7 L54.5 57.9 L57.9 60.4Z"];
  function svgSpike() {
    var g = SPIKE.map(function (d) { return '<path d="' + d + '"/>'; }).join('');
    return '<svg class="lg-svg lg-spike-svg" viewBox="-14 -14 228 228" aria-hidden="true"><defs><linearGradient id="jrChrome" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#c9d0d4"/><stop offset=".5" stop-color="#5b656a"/><stop offset=".56" stop-color="#e7ecee"/><stop offset="1" stop-color="#9aa3a7"/></linearGradient></defs><g fill="#1c2023" transform="translate(1.6 2.6)">' + g + '</g><g fill="url(#jrChrome)">' + g + '</g></svg>';
  }
  function svgEmblem() {
    return '<svg class="lg-svg lg-emblem-svg" viewBox="14 10 176 96" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"><path d=\"M30 26H160A17 17 0 0 1 160 60H122\"/><path d=\"M76 26V66A24 24 0 0 1 52 90H48A20 20 0 0 1 28 70\"/><path d=\"M122 26V92M148 60L174 92\"/></g><circle class="lg-rec" cx="99" cy="80" r="9"/></svg>';
  }
  var SKI_D = 'M547 657 528 676 526 683 512 696 507 709 510 712 511 717 514 720 515 725 518 728 519 733 522 736 523 741 526 744 527 749 530 752 531 757 534 760 552 799 558 804 559 809 562 812 563 817 566 820 567 825 570 828 571 833 574 836 575 841 578 844 579 849 582 852 583 857 586 860 587 865 590 868 591 873 594 876 595 881 598 884 599 889 602 892 603 897 606 900 607 905 623 934 622 939 618 943 609 944 606 947 583 957 576 964 575 973 582 980 585 987 612 987 615 990 630 996 635 1002 642 1004 647 1010 654 1012 663 1022 670 1024 726 1080 728 1087 746 1104 748 1111 758 1120 760 1127 765 1127 766 1114 758 1101 758 1094 750 1081 750 1074 746 1069 746 1062 742 1057 742 1050 738 1045 738 1034 734 1029 734 1014 730 1009 730 998 726 993 726 922 729 919 738 898 722 881 719 881 716 884 695 893 690 899 685 900 680 904 675 903 674 898 671 895 670 890 667 887 666 882 663 879 662 874 659 871 658 866 655 863 654 858 651 855 650 850 647 847 646 842 643 839 642 834 639 831 638 826 635 823 634 818 631 815 630 810 627 807 626 802 623 799 622 794 619 791 618 786 615 783 614 778 611 775 593 736 587 731 586 726 583 723 582 718 579 715 578 710 575 707 574 702 571 699 553 660 550 657ZM1107 633 1107 637 1111 642 1111 653 1115 658 1115 669 1119 674 1120 687 1125 691 1141 691 1143 693 1143 697 1139 702 1139 717 1143 722 1143 738 1160 739 1165 743 1172 743 1175 740 1180 739 1182 737 1183 728 1191 720 1198 718 1203 712 1210 710 1215 704 1220 703 1241 691 1248 691 1261 683 1268 683 1273 679 1284 679 1289 675 1296 675 1301 671 1312 671 1317 667 1332 667 1337 663 1356 663 1361 659 1374 658 1373 652 1353 652 1348 648 1325 648 1320 644 1305 644 1300 640 1285 640 1280 636 1273 636 1268 632 1257 632 1252 628 1245 628 1240 624 1233 624 1230 621 1191 603 1182 593 1177 592 1174 589 1173 584 1164 576 1149 576 1144 580 1132 580 1131 613 1135 618 1135 630 1133 632ZM1029 568 1024 572 1022 579 1015 586 1015 601 1019 606 1019 617 1023 622 1023 633 1027 638 1027 645 1031 650 1031 657 1035 662 1035 669 1039 674 1039 681 1043 686 1043 693 1047 698 1047 709 1051 714 1051 721 1055 726 1055 733 1059 738 1059 745 1063 750 1063 757 1067 762 1067 769 1071 774 1071 781 1074 784 1084 807 1089 807 1089 804 1086 801 1086 793 1090 792 1094 796 1108 827 1114 832 1116 839 1122 844 1124 851 1130 856 1136 871 1141 871 1141 868 1138 865 1138 842 1134 837 1134 822 1130 817 1130 806 1126 801 1126 778 1122 773 1122 762 1118 757 1118 746 1114 741 1114 730 1110 725 1110 710 1106 705 1106 694 1102 689 1102 678 1098 673 1098 662 1094 657 1094 642 1090 637 1090 626 1086 621 1086 614 1082 609 1082 598 1078 593 1078 582 1075 579 1073 572 1068 568 1065 568 1060 572 1049 572 1044 568ZM0 516 0 519 6 524 9 531 32 531 37 535 56 535 61 539 76 539 81 543 92 543 97 547 108 547 113 551 120 551 133 559 140 559 143 562 166 572 179 586 186 588 201 603 206 602 210 597 210 569 201 568 196 564 173 564 170 561 163 559 151 547 149 536 131 519 129 512 123 507 122 498 125 495 127 488 133 483 134 477 138 474 137 472 133 476 129 476 116 484 109 484 104 488 97 488 92 492 81 492 76 496 65 496 60 500 53 500 48 504 33 504 28 508 17 508 12 512 5 512ZM991 437 991 441 987 446 987 449 991 454 991 465 987 470 987 489 991 494 991 557 987 562 987 573 995 582 1001 583 1003 544 1009 539 1012 539 1017 543 1045 543 1046 534 1042 529 1042 522 1038 517 1039 512 1047 504 1052 503 1057 499 1064 499 1067 496 1072 495 1077 487 1077 484 1065 484 1052 476 1045 476 1042 473 1027 467 1022 461 1015 459 994 437ZM374 389 371 389 362 399 355 401 351 406 356 419 361 423 366 422 366 410 370 405 370 398 374 394ZM368 432 368 435 371 438 371 446 375 448 375 453 378 456 384 471 389 475 464 475 469 479 512 479 517 483 538 482 537 476 527 467 525 460 519 455 517 448 507 439 505 432 499 427 497 420 487 411 485 404 479 399 477 392 471 387 469 380 463 381 463 389 455 402 455 409 447 422 447 429 438 439 409 440 396 448 376 448 374 446 374 442 378 437 378 425 375 425ZM478 205 475 205 474 215 469 216 464 220 457 220 454 223 447 225 434 239 427 241 410 259 403 261 394 271 387 273 374 287 367 289 350 307 343 309 330 323 323 325 306 343 299 345 282 363 275 365 262 379 255 381 234 403 227 405 214 419 207 421 194 435 187 437 176 448 174 455 168 460 166 467 156 476 154 483 143 494 143 501 146 504 152 519 162 528 164 535 175 546 188 547 193 551 204 551 209 555 224 555 229 559 244 559 247 562 254 564 254 567 248 572 220 572 220 575 227 586 232 587 245 595 252 595 257 599 264 599 269 603 280 603 285 607 296 607 301 611 316 611 321 615 340 615 345 619 364 619 369 623 378 620 381 623 396 623 401 627 412 627 415 630 418 630 421 627 423 620 429 615 440 615 445 611 452 611 455 614 458 614 493 579 497 568 441 568 438 565 435 565 435 570 438 572 439 577 446 588 445 592 437 592 424 584 417 584 396 572 385 572 380 568 373 568 368 564 349 564 344 560 309 560 304 556 273 556 268 552 256 552 255 548 428 547 433 551 508 551 513 555 525 555 527 557 526 563 496 592 494 599 472 620 470 627 436 660 434 667 404 696 402 703 376 728 374 735 344 764 342 771 310 803 306 802 306 794 310 789 310 774 314 769 314 754 318 749 318 734 322 729 322 718 326 713 326 698 330 693 330 674 333 671 333 668 327 669 318 679 311 681 294 699 290 698 290 690 286 685 286 673 279 673 271 686 271 693 268 696 266 703 208 760 208 763 213 763 217 759 228 759 233 755 254 756 254 759 251 762 251 777 247 782 247 797 243 802 243 817 239 822 239 833 235 838 235 849 231 854 231 865 227 870 227 877 223 882 223 889 219 894 219 905 215 910 215 917 211 922 211 929 203 942 203 949 199 954 199 961 187 982 187 989 171 1018 171 1026 174 1026 203 996 210 994 219 984 226 982 235 972 242 970 247 964 270 954 275 948 280 947 285 943 287 936 301 923 303 916 325 895 327 888 357 859 359 852 385 827 387 820 409 799 411 792 429 775 431 768 449 751 451 744 469 727 471 720 489 703 491 696 505 683 507 676 521 663 523 656 541 639 543 632 557 619 559 612 569 603 571 596 585 583 587 576 597 567 599 560 605 555 607 548 613 543 609 532 582 505 577 504 572 500 537 500 532 496 497 496 492 492 373 492 368 488 273 488 268 484 235 483 235 480 247 468 254 466 279 440 286 438 303 420 310 418 327 400 334 398 347 384 354 382 367 368 374 366 387 352 394 350 403 340 407 341 407 349 399 362 399 369 395 374 395 381 391 386 391 393 387 398 387 405 384 408 384 411 391 413 392 423 428 423 433 419 434 414 442 401 442 394 446 389 446 382 454 369 454 362 466 341 466 334 482 305 482 298 498 269 498 262 510 241 509 236 494 221 489 220 486 217 485 212ZM309 891 311 894 292 912 290 909ZM389 799 391 802 372 820 370 827 344 852 342 859 312 888 310 885 333 863 335 856 357 835 359 828ZM405 779 407 782 392 796 390 793ZM365 759 367 762 340 788 338 785ZM338 332 338 335 334 339 327 341 302 367 295 369 278 387 271 389 254 407 247 409 233 424 227 425 217 436 214 434 228 419 234 418 255 396 262 394 279 376 286 374 307 352 314 350 332 331ZM539 341 528 352 527 357 523 362 523 381 527 386 527 393 531 398 531 405 535 410 535 417 539 422 539 429 543 434 543 441 547 446 547 453 551 458 551 465 555 470 555 477 559 482 559 486 566 484 569 487 586 488 619 522 626 524 630 528 631 537 634 540 634 543 628 548 626 555 616 564 614 571 608 576 606 583 600 588 598 595 584 608 582 615 571 626 571 633 578 640 580 647 590 656 592 663 598 668 600 675 610 684 612 691 618 696 620 703 626 708 626 711 622 715 617 716 612 720 608 720 608 723 612 723 617 727 624 727 629 731 636 731 639 734 646 736 651 742 658 744 690 776 692 783 727 818 733 819 734 814 730 809 730 798 726 793 726 786 722 781 722 770 718 765 718 754 714 749 714 734 710 729 710 689 714 688 718 692 719 697 723 702 723 709 727 714 727 721 731 726 731 733 739 746 739 753 743 758 743 765 747 770 747 777 751 782 751 789 755 794 755 801 759 806 759 813 763 818 763 825 766 828 768 835 783 850 788 851 793 855 816 855 819 858 822 858 829 851 830 846 838 833 838 822 834 817 834 810 830 805 830 798 826 793 826 786 822 781 822 774 818 769 818 762 814 757 814 750 810 745 810 738 806 733 806 725 810 724 811 729 826 744 828 751 838 760 840 767 850 776 852 783 862 792 864 799 870 804 872 811 882 820 884 827 890 832 892 839 898 844 897 848 893 848 890 851 883 853 883 858 888 859 893 863 904 863 907 866 930 876 970 916 972 923 991 942 998 944 1007 954 1018 958 1018 953 1015 951 1014 946 1010 941 1010 930 1006 925 1006 918 1002 913 1002 906 998 901 998 894 994 889 994 874 990 869 990 853 994 852 995 857 998 860 999 865 1002 868 1003 873 1006 876 1007 881 1010 884 1011 889 1014 892 1032 931 1038 936 1039 941 1042 944 1043 949 1046 952 1064 991 1070 996 1071 1001 1083 1022 1083 1030 1081 1032 1073 1032 1070 1035 1063 1037 1058 1043 1051 1045 1046 1051 1040 1052 1040 1055 1050 1064 1051 1069 1055 1074 1068 1075 1073 1079 1088 1079 1093 1083 1100 1083 1103 1086 1110 1088 1115 1094 1122 1096 1174 1148 1176 1155 1198 1176 1200 1183 1228 1211 1229 1208 1226 1206 1226 1201 1230 1200 1234 1204 1235 1209 1243 1218 1249 1219 1249 1216 1246 1213 1246 1206 1238 1193 1238 1186 1234 1181 1234 1174 1230 1169 1230 1162 1226 1157 1226 1150 1222 1145 1222 1138 1218 1133 1218 1126 1214 1121 1214 1110 1210 1105 1210 1094 1206 1089 1206 1062 1202 1057 1202 1018 1206 1013 1207 1004 1217 995 1217 992 1214 989 1199 983 1188 972 1181 972 1176 976 1169 976 1156 984 1149 984 1146 981 1146 978 1143 975 1142 970 1139 967 1138 962 1135 959 1134 954 1131 951 1130 946 1127 943 1109 904 1103 899 1102 894 1099 891 1098 886 1095 883 1094 878 1091 875 1090 870 1087 867 1069 828 1062 821 1061 812 1055 807 1054 802 1051 799 1050 794 1047 791 1046 786 1043 783 1042 778 1039 775 1021 736 1015 731 1014 726 998 697 998 693 1000 691 1022 690 1022 682 1018 677 1018 670 1014 665 1014 658 1010 653 1010 642 1007 639 1006 634 1004 632 969 632 959 623 958 618 955 615 954 610 951 607 950 602 947 599 946 594 943 591 942 586 939 583 921 544 915 539 914 534 902 513 899 513 896 516 894 523 888 528 886 535 880 540 878 547 872 552 866 567 860 572 858 579 852 584 850 591 844 596 842 603 836 608 835 613 828 624 828 627 831 630 831 633 834 636 844 659 850 664 852 671 858 676 860 683 866 688 867 693 879 714 879 718 883 721 882 727 878 726 878 721 871 715 870 710 859 699 857 692 839 675 837 668 815 647 813 640 806 633 806 626 809 623 811 616 817 611 819 604 825 599 827 592 833 587 835 580 841 575 843 568 849 563 855 548 861 543 863 536 869 531 871 524 877 519 879 512 885 507 887 500 893 495 895 488 901 483 903 476 909 471 911 464 917 459 919 452 925 447 927 440 933 435 935 428 941 423 943 416 949 411 951 404 957 399 959 392 965 387 967 380 973 375 975 368 982 368 987 374 994 376 999 382 1006 384 1011 390 1016 391 1021 395 1026 394 1033 387 1037 376 1030 365 1030 350 1026 345 1026 322 1030 317 1030 290 1034 285 1034 274 1038 269 1038 258 1042 253 1042 246 1046 241 1046 234 1050 229 1050 222 1054 217 1054 210 1058 205 1058 198 1061 195 1062 190 1078 161 1078 157 1069 156 1066 163 1052 176 1050 183 1010 223 1003 225 986 243 979 245 970 255 963 257 958 263 953 264 924 280 913 280 908 284 887 285 887 293 884 296 880 307 887 314 902 320 907 326 922 332 923 337 916 344 914 351 908 356 902 371 892 380 886 395 880 400 878 407 872 412 870 419 864 424 862 431 856 436 850 451 844 456 842 463 836 468 834 475 828 480 826 487 820 492 814 507 808 512 806 519 800 524 798 531 792 536 790 543 784 548 782 555 774 563 770 562 770 558 767 555 765 548 759 543 757 536 747 527 745 520 739 515 737 508 727 499 725 492 718 485 713 484 708 480 697 480 694 483 671 493 660 504 659 509 663 514 663 521 667 526 667 537 671 542 671 549 675 554 675 561 679 566 679 573 683 578 683 585 687 590 687 601 691 606 691 613 695 618 695 625 699 630 699 637 703 642 703 649 707 654 707 666 705 668 693 668 686 657 686 650 682 645 682 638 678 633 678 626 674 621 674 614 670 609 670 602 666 597 666 590 662 585 662 578 658 573 658 562 654 557 654 550 650 545 650 538 646 533 646 526 642 521 642 514 638 509 638 502 634 497 634 490 630 485 630 478 626 473 626 466 622 461 622 454 618 449 618 442 614 437 614 430 610 425 610 418 606 413 606 406 598 393 598 386 594 381 594 374 590 369 589 356 564 332 557 332 554 335ZM641 100 636 104 634 111 628 116 627 121 631 126 631 137 635 142 635 149 643 162 643 169 647 174 647 181 651 186 651 193 655 198 655 209 659 214 659 229 663 234 663 309 659 314 659 321 656 324 656 327 659 330 664 331 671 324 686 318 691 312 696 311 699 308 703 309 703 313 707 318 707 325 723 354 723 361 727 366 727 373 735 386 735 393 739 398 739 405 747 418 747 425 755 438 755 445 763 458 763 465 767 470 767 477 771 482 771 489 779 502 779 509 783 514 783 518 786 518 789 515 791 508 797 503 799 496 805 491 807 484 813 479 815 472 821 467 823 460 829 455 831 448 837 443 839 436 845 431 846 426 850 421 850 410 847 407 846 402 843 399 842 394 839 391 838 386 835 383 834 378 831 375 830 370 827 367 809 328 803 323 802 318 799 315 798 310 795 307 794 302 778 273 779 268 794 262 813 243 813 240 808 236 801 236 796 232 789 232 786 229 755 215 750 209 743 207 734 197 727 195 679 147 677 140 663 127 661 120 651 111 649 104 646 101ZM172 0 171 13 183 34 183 41 187 46 187 53 191 58 191 65 195 70 195 81 199 86 199 97 203 102 203 121 207 126 207 189 203 194 203 201 199 206 199 213 196 216 195 221 202 228 204 235 207 238 212 239 215 236 220 235 249 219 254 220 258 224 264 239 270 244 271 249 274 252 275 257 278 260 279 265 282 268 300 307 306 312 307 318 310 318 313 315 318 314 339 292 346 290 363 272 370 270 377 263 373 252 363 243 361 236 355 231 353 224 347 219 345 212 335 203 333 196 326 189 327 184 331 180 346 174 357 163 358 158 348 140 333 140 328 136 321 136 318 133 295 123 290 117 283 115 270 101 263 99 215 51 213 44 195 27 193 20 179 7 177 0Z', SKI_VB = '-60 -60 1495 1340';
  // Das SKI-Zeichen: Pfad einmal im Dokument, Ebenen für 3D-Tiefe verweisen darauf
  function skiDefs() {
    if (typeof document === 'undefined' || document.getElementById('jrSkiP')) return;
    var d = document.createElement('div'); d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    d.innerHTML = '<svg aria-hidden="true"><defs><path id="jrSkiP" fill-rule="evenodd" d="' + SKI_D + '"/><linearGradient id="jrSkiC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".44" stop-color="#cfd6da"/><stop offset=".5" stop-color="#58626a"/><stop offset=".57" stop-color="#eef2f3"/><stop offset="1" stop-color="#9aa3a7"/></linearGradient></defs></svg>';
    (document.body || document.documentElement).appendChild(d);
  }
  K.SKI_D = SKI_D; K.SKI_VB = SKI_VB;
  var SKI_STYLE = { ski: { face: '#f4f1ec', side: '#4a5157' }, skiblock: { face: '#f4f1ec', side: '#d6363d', outline: '#111' }, skichrome: { face: 'url(#jrSkiC)', side: '#4a5258' }, skired: { face: '#d6363d', side: '#6d1418' } };
  function svgSki(v, depth) {
    skiDefs(); var st = SKI_STYLE[v] || SKI_STYLE.ski, n = depth == null ? 22 : depth, out = '';
    var layer = function (fill, z, extra) { return '<svg class="sk" viewBox="' + SKI_VB + '" style="transform:translateZ(' + z + 'px)">' + (extra || '') + '<use href="#jrSkiP" fill="' + fill + '"/></svg>'; };
    for (var i = n; i >= 1; i--) out += layer(st.side, -i * 1.6);
    if (st.outline) out += layer(st.outline, -.5, '');
    return out + layer(st.face, 0);
  }
  K.LOGOS = [['ski', 'SKI Weiß'], ['skiblock', 'SKI Block'], ['skichrome', 'SKI Chrome'], ['skired', 'SKI Rot'], ['img', 'Eigenes Bild']];
  K.logoHTML = function (intro, site) {
    intro = intro || {}; var v = intro.logo || 'ski', e = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var I = '<span class="lg-i">ı<i class="lg-dot"></i></span>';
    var star = '<svg class="lg-star" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 0C10.6 6.5 13.5 9.4 20 10 13.5 10.6 10.6 13.5 10 20 9.4 13.5 6.5 10.6 0 10 6.5 9.4 9.4 6.5 10 0Z"/></svg>';
    if (v === 'img' && intro.logoImg) return '<span class="lg lg-img"><img src="' + e(intro.logoImg) + '" alt="' + e((site && site.name) || 'Logo') + '"></span>';
    if (v === 'jr') return '<span class="lg lg-jr" aria-label="JR">JR<i class="lg-dot"></i></span>';
    if (v === 'name') {
      var n = String((site && site.name) || 'Janosch Rajewski').trim().split(/\s+/), last = n.pop() || '', first = n.join(' ');
      var m = last.match(/^(.*?)(ski)$/i), lastH = m ? e(m[1]) + '<em>' + e(m[2]) + '</em>' : e(last);
      return '<span class="lg lg-name" aria-label="' + e((site && site.name) || '') + '"><span>' + e(first) + '</span><span>' + lastH + '<i class="lg-dot"></i></span></span>';
    }
    var cap = intro.caption !== false && site && site.name ? '<span class="lg-cap">' + e(String(site.name).replace(/ski$/i, function (m) { return m; })) + '</span>' : '';
    if (SKI_STYLE[v]) return '<span class="lg lg-ski" aria-label="SKI" data-l3d="' + v + '" data-motion="' + e(intro.logoMotion || 'spin') + '" data-speed="' + (+intro.logoSpeed || 5) + '" data-depth="' + (+intro.logoDepth || 1) + '">' + svgSki(v) + '</span>';
    if (v === 'spike') return '<span class="lg lg-mark lg-spike" aria-label="JR">' + svgSpike() + cap + '</span>';
    if (v === 'emblem') return '<span class="lg lg-mark lg-emblem" aria-label="JR">' + svgEmblem() + cap + '</span>';
    if (v === 'chrome') return '<span class="lg lg-chrome" aria-label="jrski"><span class="lg-t">jrsk' + I + '</span>' + star + star + '</span>';
    if (v === 'gothic') return '<span class="lg lg-gothic" aria-label="jrski"><span class="lg-t">jrsk' + I + '</span></span>';
    if (v === 'stretch') return '<span class="lg lg-stretch" aria-label="JRSKI"><span class="lg-t" data-t="JRSKI">JRSKI</span><i class="lg-dot"></i></span>';
    return '<span class="lg lg-jrski" aria-label="jrski">jrsk' + I + '</span>';
  };
  // Logo-Einstellungen je Ort: Fernseher (Standard), oben im Intro, Leiste der Website
  K.logoFor = function (I, place) {
    var o = Object.assign({}, I || {});
    if (place === 'top') { if (I.topLogo && I.topLogo !== 'same') o.logo = I.topLogo; o.logoMotion = I.topMotion || 'still'; o.logoSpeed = I.topSpeed || I.logoSpeed; }
    if (place === 'hdr') { if (I.hdrLogo && I.hdrLogo !== 'same') o.logo = I.hdrLogo; o.logoMotion = I.hdrMotion || 'spin'; o.logoSpeed = I.hdrSpeed || I.logoSpeed; }
    return o;
  };
  // Bilder, die das Intro ohne eigene Timeline automatisch zeigt (aus Filmen und Fotos)
  K.introAuto = function (d, ytThumb, ytId) {
    var out = [];
    (d.sections || []).forEach(function (s) {
      if (s.visible === false || s.locked) return;
      if (s.type === 'hero' && s.image) out.push({ src: s.image, t: 'Startbereich' });
      if (s.type === 'films') (s.items || []).forEach(function (f) {
        if (!f || f.locked || f.nda || f.visible === false) return;
        var id = f.youtube && ytId && ytId(f.youtube), src = f.image || (id ? ytThumb(id) : '');
        if (src) out.push({ src: src, t: f.title || 'Film' });
      });
      if (s.type === 'photos') (s.items || []).forEach(function (x) {
        if (!x || x.locked) return;
        (x.photos || []).slice(0, 3).forEach(function (p) { out.push({ src: p.src, t: x.title || 'Foto' }); });
      });
    });
    var seen = {}; return out.filter(function (x) { if (seen[x.src]) return false; seen[x.src] = 1; return true; }).slice(0, 24);
  };
  K.INTRO_DEFAULT = { enabled: true, screen: 'montage', logoFloat: false, logo: 'ski', tvColor: 'cream', caption: true, logoImg: '', video: '', images: [], button: 'Eintreten', once: true, headerLogo: true, items: [], exclude: [], topShow: true, topLogo: 'same', topMotion: 'still', hdrLogo: 'same', hdrMotion: 'spin', logoX: 0, logoY: 0, logoSize: 100, logoSpeed: 5, logoMotion: 'spin', logoDepth: 1 };

  K.anchor = function (s) { return K.slug(s.navLabel) || s.id; };
  K.newSection = function (type) {
    var d = JSON.parse(JSON.stringify(K.TYPES[type].defaults));
    var base = { id: K.uid(), type: type, visible: true, navLabel: '', background: 'default', spacing: 'm', align: 'left', divider: true, anim: 'auto', animStagger: true, animSpeed: 'auto', elements: [] };
    for (var k in d) base[k] = d[k];
    return base;
  };

  // ---------- Inhalte vereinheitlichen (alte Version 1 → Baukasten) ----------
  K.normalize = function (d) {
    d = d || {};
    if (!Array.isArray(d.sections)) d = K.migrateV1(d);
    d.version = 2;
    d.theme = Object.assign({}, K.DEFAULT_THEME, d.theme || {});
    d.site = Object.assign({ name: 'Janosch Rajewski', title: '', city: '', shareImage: '', description: '', footer: '', ctaLabel: 'Anfragen', ctaTarget: 'kontakt' }, d.site || {});
    d.intro = Object.assign({}, K.INTRO_DEFAULT, d.intro || {});
    if (!K.LOGOS.some(function (x) { return x[0] === d.intro.logo; })) d.intro.logo = 'ski';
    d.sections.forEach(function (s) {
      var t = K.TYPES[s.type];
      if (!t) return;
      var fresh = K.newSection(s.type);
      for (var k in fresh) if (s[k] === undefined) s[k] = fresh[k];
      if (!s.id) s.id = K.uid();
    });
    d.sections = d.sections.filter(function (s) { return K.TYPES[s.type]; });
    return d;
  };

  K.migrateV1 = function (v) {
    var sr = v.showreel || {}, ab = v.about || {};
    function sec(type, props) { var s = K.newSection(type); for (var k in props) s[k] = props[k]; return s; }
    return {
      version: 2,
      sections: [
        sec('hero', { image: sr.heroImage || '', youtube: sr.youtube || '', video: sr.video || '' }),
        sec('films', { items: v.films || [] }),
        sec('photos', { items: v.series || [] }),
        sec('textImage', { image: ab.image || '', caption: ab.caption || '', title: 'Hinter der Kamera', navLabel: 'Über mich' }),
        sec('contact', { email: 'janosch.rajewski@gmail.com' })
      ]
    };
  };

  window.Kit = K;
})();

/* Alle Inhalte der Seite. Texte und Links werden nur hier geändert.
   Alle Musikeinträge sind gleich aufgebaut: links Rolle und Veröffentlichungen mit einem Spotify-Player, rechts die Videos, falls es welche gibt.
   platten = [Spotify-Kennung, Name, Zusatz], neueste zuerst · videos = [YouTube-Kennung, Name, Zusatz, Bild]
   mail = Adresse für den Knopf „Contact“, leer oder weggelassen = kein Knopf
   start = [Knopf, Adresse] für eigene Seiten · hoch = eigenes Bild für hochkant · hell = wie hell das Bild hinter dem Text steht (0 bis 1) */
const SPOTIFY = 'https://open.spotify.com/', INSTA = 'https://www.instagram.com/', KAFFEE = 'https://buymeacoffee.com/bh2qkqcjtf';   // KAFFEE: Link zu Buy Me a Coffee, leer = wird nicht angezeigt
const DINGE = [
  { id: 'arixbumaye', name: 'ariXbumaye', rolle: 'Solo project,', satz: 'started in 2021. Features with Bartok37 and Mindfall.', mail: 'hello@arixbumaye.com', bild: 'maske', lage: [.5, .3], hell: .85,
    platten: [['album/4XiElmIzGdW39HtOmHcU8k', 'X-OFF', '2025'], ['track/28ooB7PqSSNJUg3oJBKfk1', 'Cost Cut', '2024, with Bartok37'], ['track/01mI89KOtzGgJOr8l6RvzK', "Don't Waste Your Youth", '2024, with Mindfall'], ['album/2taKfToWbeaW0BposEeS0S', 'Inside • Outside', '2023'],
      ['album/1elrf6ZBMbXYlJJjs1nd4Y', "Plato's Cave", '2022'], ['album/2RUa6JlROavbr4YnH4kxsu', 'Forgiveness', '2022'], ['album/4blobyih7pg2oMZJpwZv8u', 'Truth', '2021'], ['album/1BKPoUt5sKp5lK7sA5TGGj', 'Best Day Ever', '2021']],
    videos: [['bnNqozha6uc', 'Cost Cut', 'with Bartok37', 'v-cost-cut'], ['t3QWZ7QW8nw', "Don't Waste Your Youth", 'with Mindfall', 'v-youth'], ['sLcAMG3FEo4', 'Hannya', 'Lyric video', 'v-hannya']],
    links: [['Spotify', SPOTIFY + 'artist/0PepSBYuDcFzZQ4OMaQ5ii'], ['Instagram', INSTA + 'arixbumaye/']] },
  { id: 'concrete-veil', name: 'Concrete Veil', logo: true, rolle: 'Slamming Hardcore', satz: 'straight outta Leipzig West.', mail: '', hell: .17,
    platten: [['album/10GfJmIvYjCwWzK3ih5m9u', 'Foundation', '2025']],
    links: [['Spotify', SPOTIFY + 'artist/14isV4YLbTsOjgMLkHps73'], ['Instagram', INSTA + 'concrete_veil/']] },
  { id: 'thornspikes', name: 'Thornspikes', logo: true, rolle: 'Experimental Metal', satz: 'from Berlin.', bild: 'sinking', lage: [.5, .4], hell: .8,
    platten: [['album/7lkqMjcZDpF10rf54jQvFL', 'Bloodlines And Fragments', '2023'], ['album/2jiTXrze64Wh2yYTJskZM5', 'Thornspikes', '2021']],
    videos: [['TXmeyte9ojk', 'Live', 'Kirche von Unten, 6 May 2023', 'v-live'], ['3jWxVZastSI', 'Sinking', 'Music video', 'v-sinking'], ['k3mvaGzi-_4', 'Mantra', 'Sage Sessions', 'v-mantra']],
    links: [['Spotify', SPOTIFY + 'artist/521wurQ3RuJS3vyHVgSCkZ'], ['Instagram', INSTA + 'thornspikes_hxc/'], ['Bandcamp', 'https://thornspikes.bandcamp.com/']] },
  { id: 'under-the-sunrise', name: 'Under The Sunrise', logo: true, rolle: 'Euro Hardcore', satz: 'from Berlin.', hell: .2,
    platten: [['album/56LV50I2Xlub7Z4QTJx0ji', 'Progress Means Action', '2021'], ['track/6hkEULeRvf4cOphclTGSbU', 'Make or Break', '2017']],
    links: [['Spotify', SPOTIFY + 'artist/7a7lmGZAwfJzPMCD9cgPpF'], ['Bandcamp', 'https://underthesunrise.bandcamp.com/']] },
  { id: 'eviscerated', name: 'Eviscerated', logo: true, rolle: 'Beatdown Hardcore', satz: 'from Leipzig. Disbanded.', bild: 'mandala', lage: [.5, .5], hell: .7,
    platten: [['album/1sBIxSVIBR1nrqwsFgPflJ', 'The Declaration', '2018'], ['album/6u1SYBsQWLPMSpIf2gGpIl', 'Vertigo', '2015']],
    links: [['Spotify', SPOTIFY + 'artist/6QpNjnCb4hfz6nXuUrnnqL'], ['Instagram', INSTA + 'evisceratedhc/']] },
  { id: 'photos', name: 'Photos', rolle: 'Live shows.', satz: 'Latest album: RATS, Obhausen, 28 June 2024.', bild: 'foto1', lage: [.6, .35], hell: .5,
    fotos: [['foto1', 'RATS, Obhausen', '28 June 2024'], ['foto2', 'Blendwerk, Halle', '21 May 2024'], ['foto3', 'Blendwerk, Halle', '30 March 2024'], ['foto4', 'RATS, Obhausen', '24 March 2024'], ['foto5', 'Club Puschkin, Dresden', '31 March 2023'], ['foto6', 'Marie Antoinette, Berlin', '30 March 2023']],
    links: [['All photos on arixbumaye.de', 'https://arixbumaye.de/']] },
  { id: 'klickguesser', name: 'Klickguesser', rolle: 'Browser game.', satz: 'Five YouTube videos, guess the views. In English and German, for phone and desktop.', bild: 'klickguesser', hoch: 'klickguesser-hoch', lage: [.5, .1], hell: .85, start: ['Play', 'https://klickguesser.arixbumaye.com/'], links: [] },
  { id: 'tunebox', name: 'Tunebox', rolle: 'Music video station.', satz: 'Send a YouTube link and everybody watches along. In English and German, for phone and desktop.', bild: 'tunebox', hoch: 'tunebox-hoch', lage: [.5, .1], hell: .75, start: ['Tune in', 'https://tunebox.arixbumaye.com/'], links: [] },
  { id: 'pre-snap', name: 'Pre-Snap', rolle: 'Football learning game.', satz: 'Read the defense, then throw. In English and German, for desktop.', bild: 'pre-snap', lage: [.7, .6], hell: .9, start: ['Play', 'https://pre-snap.arixbumaye.com/'], links: [] },
  { id: 'down-the-line', name: 'Down The Line', rolle: 'Mountain bike race.', satz: '350 riders, one start. Alone or with friends. In English and German, for desktop.', bild: 'down-the-line', hoch: 'down-the-line-hoch', lage: [.75, .6], hell: .85, start: ['Play', 'https://down-the-line.arixbumaye.com/'], links: [] },
];

const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)];
const RUHIG = matchMedia('(prefers-reduced-motion: reduce)').matches;
const el = (tag, attr = {}, ...kinder) => { const e = document.createElement(tag); for (const k in attr) k.startsWith('on') ? e.addEventListener(k.slice(2), attr[k]) : attr[k] != null && e.setAttribute(k, attr[k]); e.append(...kinder.filter(k => k != null)); return e; };
const pfad = n => `bilder/${n}.jpg`, motiv = (n, alt = '') => el('div', { class: 'motiv' }, el('img', { src: pfad(n), alt, draggable: 'false' }));

/* Spotify und YouTube laden erst nach dem Klick, vorher geht nichts dorthin */
const rahmen = (src, title, klasse) => el('iframe', { src, title, class: klasse, allow: 'autoplay; encrypted-media; fullscreen; picture-in-picture', allowfullscreen: '' });
function hoeren(d) {
  const platz = el('div', { class: 'spieler' });
  const spiele = k => { $$('.platten button', kasten).forEach((x, j) => x.setAttribute('aria-pressed', j === k)); const [was, name] = d.platten[k]; platz.replaceChildren(rahmen(`${SPOTIFY}embed/${was}?theme=0`, `Spotify: ${name}`, 'spotify')); };
  const zeile = ([, name, zusatz], k) => el('li', {}, el('button', { type: 'button', 'aria-label': `Listen on Spotify: ${name}, ${zusatz}`, onclick: () => spiele(k) }, el('b', {}, name), ' ' + zusatz));
  const kasten = el('div', { class: 'musik' }, el('ol', { class: 'platten' }, ...d.platten.map(zeile)), platz);
  platz.append(el('button', { class: 'hoeren', type: 'button', onclick: () => spiele(0) }, 'Listen on Spotify')); return kasten;
}
function videos(d) {
  return el('div', { class: 'rechts videos' }, ...d.videos.map(([id, name, zusatz, bild]) => {
    const b = el('button', { type: 'button', 'aria-label': `Play video: ${name}, ${zusatz}` }, motiv(bild), el('span', {}, el('b', {}, name), zusatz));
    b.onclick = () => { $$('.film-gross', b.parentNode).forEach(f => f.remove()); $$('button', b.parentNode).forEach(k => k.setAttribute('aria-pressed', k === b)); b.parentNode.prepend(rahmen(`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`, name, 'film-gross')); }; return b;
  }));
}
function film(d) {
  const f = el('ul', { class: 'film' }, ...d.fotos.map(([n, ort, tag]) => el('li', {}, motiv(n, `Concert photo, ${ort}`), el('span', {}, `${ort}, ${tag}`)))); let x = null;
  f.onpointerdown = e => { if (e.pointerType === 'mouse') { x = e.clientX; f.setPointerCapture(e.pointerId); f.classList.add('zieht'); } };
  f.onpointermove = e => { if (x !== null) { f.scrollLeft -= e.clientX - x; x = e.clientX; } };
  f.onpointerup = f.onpointercancel = () => { x = null; f.classList.remove('zieht'); };
  f.addEventListener('wheel', e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { f.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false }); return f;
}
function inhalt(d) {
  const k = el('article', { class: d.fotos ? 'inhalt mit-film' : 'inhalt' });
  k.append(el('h2', {}, d.logo ? el('img', { src: `bilder/${d.id}.svg`, alt: d.name, onload: e => e.target.classList.toggle('hoch', e.target.naturalHeight > e.target.naturalWidth) }) : d.name));
  if (d.fotos) k.append(film(d));
  k.append(el('p', { class: 'rolle' }, el('b', {}, d.rolle), ' ' + d.satz));
  if (d.platten) k.append(hoeren(d));
  if (d.start) k.append(el('a', { class: 'hoeren haupt', href: d.start[1], target: '_blank', rel: 'noopener' }, d.start[0]));
  if (d.videos) k.append(videos(d));
  if (d.mail) k.append(el('a', { class: 'hoeren haupt kontakt', href: 'mailto:' + d.mail }, el('b', {}, 'Contact'), ' ' + d.mail));
  if (d.links.length) k.append(el('p', { class: 'links' }, ...d.links.map(([n, u]) => el('a', { href: u, target: '_blank', rel: 'noopener' }, n))));
  if (d.platten) k.append(el('p', { class: 'hinweis' }, `${d.videos ? 'Spotify and YouTube load' : 'Spotify loads'} only when you click, see `, el('a', { href: 'privacy.html' }, 'Privacy')));
  return k;
}
/* In der Fußzeile steht der Kaffee-Link als Tasse, dieselbe Zeichnung wie in allen Projekten */
const TASSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.4 10H16.6V15C16.6 18.7 14.4 21 10.9 21H9.1C5.6 21 3.4 18.7 3.4 15Z"/><path d="M16.7 11.6H17.9C19.9 11.6 21.1 12.7 21.1 14.3C21.1 16.1 19.6 17.3 16.6 17.3"/><path d="M7.2 6.9C6.2 5.7 6.5 5 7.2 4.3C7.9 3.6 8.1 2.9 7.2 1.8M12.3 6.9C11.3 5.7 11.6 5 12.3 4.3C13 3.6 13.2 2.9 12.3 1.8"/></svg>';
if (KAFFEE) $$('.kaffee').forEach(k => { if (k.closest('.fuss')) { k.title = k.textContent; k.setAttribute('aria-label', k.textContent); k.innerHTML = TASSE; } k.href = KAFFEE; k.hidden = false; });

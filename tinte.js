/* Die Tinte: jeder Name ist ein Abstandsfeld, zwischen zweien fließt der Shader.
   Ein Eintrag öffnet sich schwarz-weiß (flut), danach läuft die Farbe vom selben Punkt aus ein (welle).
   Von Eintrag zu Eintrag fließt eine zweite Tinte darüber (flut2) */
const N = DINGE.length, WEG = -99999, cv = $('canvas'), gl = cv.getContext('webgl2', { antialias: false }), main = $('main'), weg = $('.weg');
if (!gl) { document.body.classList.add('ohne', 'da'); main.append(...DINGE.map(inhalt)); main.classList.add('da'); throw new Error('No WebGL2: projects are shown as a plain list'); }
cv.addEventListener('webglcontextlost', e => e.preventDefault()); cv.addEventListener('webglcontextrestored', () => location.reload());
const eng = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), misch = (a, b, t) => a + (b - a) * t;
const FS = `#version 300 es
precision highp float; precision highp sampler2DArray;
uniform sampler2DArray wort, foto; uniform vec2 gr; uniform vec4 maus; uniform vec3 flut, flut2, welle; uniform vec2 hell; uniform float a, b, t, zeit, dpr, saat; out vec4 aus;
float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
float f3(vec2 p){ return n(p)*.55+n(p*2.1+7.)*.28+n(p*4.3+3.)*.17; }
float smin(float x,float y,float k){ float q=max(k-abs(x-y),0.)/k; return min(x,y)-q*q*k*.25; }
float front(vec2 px, vec3 f, float s){ vec2 r=px-f.xy; float l=length(r), wk=atan(r.y,r.x); return l+(f3(vec2(wk*3.+s,l*.004))-.5)*min(l,f.z+80.)*.55+(f3(px*.02+s)-.5)*70.-f.z; }   // ausgefranster Rand einer Tintenwelle
vec3 motiv(vec2 uv, float e, float bunt){
  vec3 q=texture(foto,vec3(uv,e)).rgb; float g=clamp((dot(q,vec3(.299,.587,.114))-.45)*1.18+.45,0.,1.);
  return mix(vec3(g),q,bunt);
}
float licht(vec2 uv, float hl){ float s=gr.x>gr.y*.9 ? smoothstep(1.,.12,uv.x)*smoothstep(.12,.8,uv.y) : smoothstep(.2,.62,uv.y); s=max(s,smoothstep(.62,.95,uv.y)*.85); return hl*mix(1.,.27,s); }   // dunkler, wo Text steht
void main(){
  vec2 px=vec2(gl_FragCoord.x,gr.y*dpr-gl_FragCoord.y)/dpr, uv=px/gr; float w=sin(3.14159*t), T=t*t*(3.-2.*t);
  float d;
  if(w<.0001) d=texture(wort,vec3(uv,t<.5?a:b)).r;
  else {                                                                                                             // Fließen und Fäden nach unten
    vec2 wo=vec2(f3(px*.006+saat),f3(px*.006+saat+40.))-.5; float faden=pow(n(vec2(px.x*.02+saat*3.,1.)),2.)*w;
    vec2 pa=px+wo*w*90.*T-vec2(0.,faden*230.*T), pb=px+wo*w*90.*(1.-T)-vec2(0.,faden*230.*(T-1.)*.6);
    d=mix(texture(wort,vec3(pa/gr,a)).r,texture(wort,vec3(pb/gr,b)).r,T)-w*9.; d+=(f3(px*.03+saat)-.5)*w*46.;
  }
  float m=length(px-maus.xy); if(maus.z>.5) d=smin(d,m-maus.w+(f3(px*.05+zeit*.25)-.5)*maus.w*.5,64.);
  if(flut.z>-1.) d=smin(d,front(px,flut,saat),90.);
  float faser=(n(px*.1)*.7+n(px*.22+7.)*.3-.5)*1.5+(n(px*.035+9.)-.5)*1.3; d+=faser;                                 // Tinte zieht in die Fasern
  float rand=clamp(fwidth(d),.7/dpr,2.5/dpr)*.75, tinte=smoothstep(rand,-rand,d);                                    // Kante: ein Bildpunkt weich, egal wie fein der Bildschirm ist
  float bunt=0.; if(welle.z>-1.) bunt=smoothstep(70.,-190.,front(px,welle,saat+11.)+(n(px*.11)-.5)*60.);
  bool vorn=t*t*(3.-2.*t)<.5; vec3 bild=motiv(uv,vorn?a:b,bunt);
  float sicht=0.; if(maus.z>.5) sicht=smoothstep(330.,60.,m); if(flut.z>-1.) sicht=max(sicht,smoothstep(0.,-240.,length(px-flut.xy)-flut.z)*licht(uv,vorn?hell.x:hell.y));
  vec3 innen=bild*sicht;
  if(flut2.z>-1.){ float f=front(px,flut2,saat+23.); vec3 neu=motiv(uv,b,0.)*licht(uv,hell.y)*smoothstep(-40.,-330.,f); innen=mix(innen,neu,smoothstep(rand,-rand,f+faser)); sicht=max(sicht,.3); }
  innen+=(h(px*dpr)-.5)*.03*sicht;
  aus=vec4(mix(vec3(1.),innen,tinte),1.);
}`;
const sh = (typ, s) => { const o = gl.createShader(typ); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; };
const P = gl.createProgram(); gl.attachShader(P, sh(gl.VERTEX_SHADER, '#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}')); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(P); gl.useProgram(P);
const U = {}; for (const u of ['wort', 'foto', 'gr', 'maus', 'flut', 'flut2', 'welle', 'hell', 'a', 'b', 't', 'zeit', 'dpr', 'saat']) U[u] = gl.getUniformLocation(P, u); gl.uniform1i(U.wort, 0); gl.uniform1i(U.foto, 1);

/* Abstandsfeld (Felzenszwalb): je Punkt der Abstand zur Buchstabenkante, innen negativ.
   Halb gedeckte Randpunkte zählen anteilig, dadurch liegt die Kante genau und wird nicht zur Treppe. Läuft in einem eigenen Thread */
function abstand(alpha, w, h, m) {
  const INF = 1e12, g = Math.max(w, h), f = new Float64Array(g), v = new Int32Array(g), z = new Float64Array(g + 1), n = w * h, aussen = new Float32Array(n), drin = new Float32Array(n);
  for (let i = 0; i < n; i++) { const q = .5 - alpha[i] / 255; aussen[i] = q === .5 ? INF : q > 0 ? q * q : 0; drin[i] = q === -.5 ? INF : q < 0 ? q * q : 0; }
  const zeile = (a, o, s, n) => {
    for (let q = 0; q < n; q++) f[q] = a[o + q * s]; let k = 0; v[0] = 0; z[0] = -INF; z[1] = INF;
    for (let q = 1; q < n; q++) { let s2; do { const r = v[k]; s2 = (f[q] - f[r] + q * q - r * r) / (q - r) / 2; } while (s2 <= z[k] && --k > -1); k++; v[k] = q; z[k] = s2; z[k + 1] = INF; }
    for (let q = 0, k2 = 0; q < n; q++) { while (z[k2 + 1] < q) k2++; const r = v[k2]; a[o + q * s] = f[r] + (q - r) * (q - r); }
  };
  for (const a of [aussen, drin]) { for (let x = 0; x < w; x++) zeile(a, x, w, h); for (let y = 0; y < h; y++) zeile(a, y * w, 1, w); }
  for (let i = 0; i < n; i++) aussen[i] = (Math.sqrt(aussen[i]) - Math.sqrt(drin[i])) / m; return aussen;
}
const rechner = new Worker(URL.createObjectURL(new Blob([abstand + 'onmessage = ({ data: { alpha, w, h, m, i, lauf } }) => { const feld = abstand(alpha, w, h, m); postMessage({ feld, w, h, i, lauf }, [feld.buffer]); };'], { type: 'text/javascript' })));

/* Name so groß wie möglich, lange Namen untereinander */
const LOGO = {}, lade = q => new Promise(ok => { const b = new Image(); b.onload = () => ok(b); b.onerror = () => ok(null); b.src = q; });
function setz(c, d, w, h) {
  const bw = w * .91, bh = h * .8, L = LOGO[d.id]; if (L) { const s = Math.min(bw / L.width, bh / L.height); c.drawImage(L, (w - L.width * s) / 2, (h - L.height * s) / 2 - h * .02, L.width * s, L.height * s); return; }
  const z = w <= h && d.id === 'arixbumaye' ? ['ariX', 'bumaye'] : [d.name], F = g => `${g}px "Pirata One"`;
  c.fillStyle = '#000'; c.font = F(100); let g = Math.min(bh / z.length / .86, ...z.map(q => bw / c.measureText(q).width * 100)); c.font = F(g);
  const zh = g * .82, auf = c.measureText(z[0]).actualBoundingBoxAscent, hoehe = (z.length - 1) * zh + auf; c.textAlign = 'center'; z.forEach((q, i) => c.fillText(q, w / 2, (h - hoehe) / 2 - h * .02 + auf + i * zh));
}
const deckend = (c, b, w, h, [fx, fy] = [.5, .5]) => { const s = Math.max(w / b.width, h / b.height), bw = b.width * s, bh = b.height * s; c.drawImage(b, (w - bw) * fx, (h - bh) * fy, bw, bh); };

let W, H, dpr, da = false, TEX = [], BILD = null, lauf = 0, fertig = [], danach = null, grob = 2, hochkant = false;
async function laden() {
  await Promise.all([...['100px "Pirata One"', '500 100px "Grenze Gotisch"', '700 100px "Grenze Gotisch"'].map(f => document.fonts.load(f, 'ariXbumaye')), ...DINGE.filter(d => d.logo).map(async d => LOGO[d.id] = await lade(`bilder/${d.id}.svg`))]).catch(() => {});
  hochkant = innerWidth < innerHeight; BILD = await Promise.all(DINGE.map(d => d.bild ? lade(pfad(hochkant && d.hoch || d.bild)) : null));
}
function einrichten() {
  W = innerWidth; H = innerHeight; document.body.style.setProperty('--menue', $('.liste').offsetHeight + 'px'); flaeche(); fertig = []; lauf++; const frisch = [];
  const m = Math.min(dpr, 2048 / Math.max(W, H)), w = Math.round(W * m), h = Math.round(H * m), k = document.createElement('canvas'); k.width = w; k.height = h; const x = k.getContext('2d', { willReadFrequently: true });
  const tex = (fmt, bw, bh, n) => { const o = gl.createTexture(); frisch.push(o); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D_ARRAY, o); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 1, fmt, bw, bh, n); for (const [q, r] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D_ARRAY, q, r); };
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); tex(gl.R16F, w, h, N);
  const dran = lauf, schick = i => { x.clearRect(0, 0, w, h); setz(x, DINGE[i], w, h); const p = x.getImageData(0, 0, w, h).data, alpha = new Uint8Array(w * h); for (let q = 0; q < alpha.length; q++) alpha[q] = p[q * 4 + 3]; rechner.postMessage({ alpha, w, h, m, i, lauf: dran }, [alpha.buffer]); };
  const reihe = [...new Set([a, b, ...DINGE.keys()])]; schick(reihe.shift());                                            // der sichtbare Name zuerst, die anderen einzeln hinterher
  rechner.onmessage = ({ data: r }) => {
    if (r.lauf !== lauf) return; gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D_ARRAY, frisch[0]); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, r.i, r.w, r.h, 1, gl.RED, gl.FLOAT, r.feld); fertig[r.i] = true;
    if (TEX !== frisch && fertig[a] && fertig[b]) { TEX.forEach(x => gl.deleteTexture(x)); TEX = frisch; TEX.forEach((x, e) => { gl.activeTexture(gl.TEXTURE0 + e); gl.bindTexture(gl.TEXTURE_2D_ARRAY, x); }); da = true; stand = ''; } if (reihe.length) schick(reihe.shift()); if (danach !== null && fertig[danach]) { const i = danach; danach = null; geh(i); }
  };
  const s = Math.min(1.25, 1600 / Math.max(W, H)), fw = Math.round(W * s), fh = Math.round(H * s), k2 = document.createElement('canvas'); k2.width = fw; k2.height = fh; const y = k2.getContext('2d'); tex(gl.RGBA8, fw, fh, N);
  BILD.forEach((b, i) => { const d = DINGE[i]; y.fillStyle = '#000'; y.fillRect(0, 0, fw, fh); if (b) deckend(y, b, fw, fh, d.lage); else if (LOGO[d.id]) { const L = LOGO[d.id], hoch = L.height > L.width, lw = hoch ? Math.max(fw * .7, fh * .62) : Math.max(fw * 1.35, fh * 2.6), lh = lw * L.height / L.width; y.drawImage(L, hoch && fw > fh ? fw * .3 : (fw - lw) / 2, hoch ? -lh * .03 : (fh - lh) * .42, lw, lh); } gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, fw, fh, 1, gl.RGBA, gl.UNSIGNED_BYTE, k2); });
}
function flaeche() { dpr = Math.min(devicePixelRatio, grob); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); gl.viewport(0, 0, cv.width, cv.height); stand = ''; }

/* Zustand */
let a = 0, b = 0, t = 0, saat = 1, offen = false, morph = null; const maus = { x: -999, y: -999, r: 0, an: 0, v: 0 };
const flut = { x: 0, y: 0, r: WEG, lauf: null }, flut2 = { x: 0, y: 0, r: WEG, lauf: null }, welle = { x: 0, y: 0, r: WEG, lauf: null };
const weit = (x, y) => Math.hypot(Math.max(x, W - x), Math.max(y, H - y)) * 1.9 + 300;
const starte = (f, von, bis, dauer, kurve, fertig, warten = 0) => { f.r = von; f.lauf = { ab: performance.now() + (RUHIG ? 0 : warten), von, bis, dauer: RUHIG ? 1 : dauer, kurve, fertig }; };
const rein = p => p * p * (2 - p), raus = p => 1 - Math.pow(1 - p, 2.2);
const laufe = (f, z) => { const l = f.lauf; if (!l || z < l.ab) return; const p = eng((z - l.ab) / l.dauer); f.r = misch(l.von, l.bis, l.kurve(p)); if (p === 1) { f.lauf = null; l.fertig?.(); } };
let stand = '', vorhin = 0, zaeh = 0;                                                                                   // zaeh: ruckelt es länger, rechnet die Seite gröber
function bild(z) {
  if (morph) { t = eng((z - morph.ab) / (RUHIG ? 1 : 1250)); if (t === 1) { a = b; t = 0; const f = morph.fertig; morph = null; f?.(); } }
  [flut, flut2, welle].forEach(f => laufe(f, z));
  maus.v *= .9; maus.r += ((maus.an && !offen ? 20 + eng(maus.v * 1.1, 0, 46) : 0) - maus.r) * .12; maus.sx += (maus.x - maus.sx) * .22; maus.sy += (maus.y - maus.sy) * .22;
  const neu = [a, b, t, flut.r, flut2.r, welle.r, maus.r > 1 ? z : 0].join();                                            // steht alles still, wird nichts gerechnet
  if (da && neu !== stand) { zeichne(z); if (stand && z - vorhin > 42 && z - vorhin < 400) { if (++zaeh > 14 && grob > 1) { grob -= .5; zaeh = 0; flaeche(); zeichne(z); } } else zaeh = Math.max(0, zaeh - 1); stand = neu; vorhin = z; }
  requestAnimationFrame(bild);
}
function zeichne(z) {
  gl.uniform2f(U.gr, W, H); gl.uniform4f(U.maus, maus.sx || 0, maus.sy || 0, maus.r > 1 ? 1 : 0, maus.r); for (const [u, f] of [[U.flut, flut], [U.flut2, flut2], [U.welle, welle]]) gl.uniform3f(u, f.x, f.y, f.r);
  gl.uniform2f(U.hell, DINGE[a].hell, DINGE[b].hell);
  gl.uniform1f(U.a, a); gl.uniform1f(U.b, b); gl.uniform1f(U.t, t); gl.uniform1f(U.zeit, z / 1000); gl.uniform1f(U.dpr, dpr); gl.uniform1f(U.saat, saat); gl.drawArrays(gl.TRIANGLES, 0, 3);
}

/* Bewegung zwischen den Einträgen */
const marke = i => $$('.liste button').forEach((k, j) => j === i ? k.setAttribute('aria-current', 'true') : k.removeAttribute('aria-current'));
const beschaeftigt = () => morph || flut.lauf || flut2.lauf;
const farbeEin = (x, y, warten) => { welle.x = x; welle.y = y; starte(welle, -40, weit(x, y), 2600, p => p * (1.6 - .6 * p), null, warten); };
function zeige(i) { main.replaceChildren(inhalt(DINGE[i])); main.scrollTop = 0; main.classList.add('da'); document.title = i ? `${DINGE[i].name} – ariXbumaye` : 'ariXbumaye'; }
function geh(i) { i = (i + N) % N; if (offen) return wechsel(i, W / 2, H); if (beschaeftigt() || i === a) return; if (!fertig[i]) { danach = i; return; } b = i; saat = Math.random() * 50; morph = { ab: performance.now() }; marke(i); }
function auf(x, y, stumm) {
  if (offen || beschaeftigt()) return; offen = true; document.body.classList.add('offen'); flut.x = x; flut.y = y; saat = Math.random() * 50; weg.hidden = false; if (!stumm) history.pushState(1, '', '#' + DINGE[a].id);
  starte(flut, -40, weit(x, y), 1150, rein, () => { if (offen) { document.body.classList.add('da'); zeige(a); farbeEin(x, y, 250); } });
}
function wechsel(i, x, y) { // von Eintrag zu Eintrag, ohne Umweg über die Startseite
  if (i === a || beschaeftigt()) return; b = i; marke(i); main.classList.remove('da'); flut2.x = x; flut2.y = y; history.replaceState(history.state, '', '#' + DINGE[i].id);
  starte(flut2, -40, weit(x, y) + 200, 1250, rein, () => { a = b; flut2.r = WEG; welle.r = WEG; welle.lauf = null; zeige(a); farbeEin(x, y, 150); });
}
function schliess() {
  if (!offen || beschaeftigt()) return false; offen = false; main.classList.remove('da'); document.body.classList.remove('offen', 'da'); weg.hidden = true; document.title = 'ariXbumaye'; setTimeout(() => offen || main.replaceChildren(), 320);
  starte(flut, Math.hypot(W, H) * 1.25, -120, 900, raus, () => { flut.r = WEG; welle.r = WEG; welle.lauf = null; }); return true;
}
const zu = () => { if (beschaeftigt()) return; if (history.state) history.back(); else if (schliess()) history.replaceState(null, '', location.pathname + location.search); };
addEventListener('popstate', () => { const i = DINGE.findIndex(d => '#' + d.id === location.hash); if (i < 0) schliess(); else if (offen) wechsel(i, W / 2, H); else if (!beschaeftigt()) { a = b = i; marke(i); auf(W / 2, H / 2, true); } });

/* Bedienung */
$('.liste').append(...DINGE.map((d, i) => el('button', { type: 'button', onclick: e => { const r = e.currentTarget.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y; if (offen) wechsel(i, x, y); else if (i === a) auf(x, y); else geh(i); } }, d.name))); marke(0); weg.onclick = zu;
let start = null; addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; if (maus.sx === undefined || !maus.an) { maus.sx = e.clientX; maus.sy = e.clientY; } maus.v += Math.hypot(e.clientX - maus.x, e.clientY - maus.y) * .12; maus.x = e.clientX; maus.y = e.clientY; maus.an = e.target === cv ? 1 : 0; }); document.addEventListener('pointerleave', () => maus.an = 0);
cv.addEventListener('pointerdown', e => start = { x: e.clientX, y: e.clientY });
cv.addEventListener('pointerup', e => { if (!start) return; const dx = e.clientX - start.x, dy = e.clientY - start.y; start = null; if (Math.hypot(dx, dy) > 50) return geh(a - Math.sign(Math.abs(dx) > Math.abs(dy) ? dx : dy)); offen ? zu() : auf(e.clientX, e.clientY); });
let rad = 0; addEventListener('wheel', e => { if (offen || performance.now() < rad) return; const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX; if (Math.abs(d) < 8) return; rad = performance.now() + 1400; geh(a + Math.sign(d)); }, { passive: true });
addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey || e.altKey) return; const n = +e.key; if (n >= 1 && n <= N) geh(n - 1); if (e.key === 'Escape') zu(); if (/Arrow(Right|Down)/.test(e.key)) geh(a + 1); if (/Arrow(Left|Up)/.test(e.key)) geh(a - 1); if (e.key === 'Enter' && document.activeElement === document.body) auf(W / 2, H / 2); });
let w8; addEventListener('resize', () => { clearTimeout(w8); w8 = setTimeout(() => hochkant === innerWidth < innerHeight ? einrichten() : laden().then(einrichten), 250); });

laden().then(() => { const i = DINGE.findIndex(d => '#' + d.id === location.hash); if (i >= 0) a = b = i; einrichten(); requestAnimationFrame(bild); if (i >= 0) { marke(i); auf(W / 2, H / 2, true); } });

/* ===== FRANCOTIRADOR 3D · «PILLA AL TURISTA» (7-12-2026, Wolf) =====
   «Un mini juego divertido en 3D hiperrealista y natural… eres un francotirador con su típica mira, disparos, etc.,
   y debes disparar a un personaje divertido en 3D, en movimiento real y natural, que se esconde detrás de objetos».
   - Se carga solo al elegir la pestaña (import dinámico desde minijuegos.js), con Three.js 0.160.0 desde esm.sh.
   - Toni, el turista: persona 3D de Microsoft Rocketbox (MIT) con movimientos grabados de verdad (andar, correr,
     agacharse, asomarse, hacer fotos, bailar, reírse…), camisa de flamencos, gorro, gafas de sol y flotador de flamenco.
   - Plantas, jardinera y mesas de Poly Haven (CC0); cielo HDRI CC0 de Poly Haven. Palmeras, setos, cajas, piscina,
     edificios y rifle hechos aquí con código. Sonidos generados con WebAudio (sin archivos de audio).
   - Munición de pintura: nada de sangre. Al acertar, Toni cae de culo con estrellitas y sale volando el flotador.
   Ficha: notas/Minijuegos - Francotirador 3D (ficha).md */
import * as THREE from 'https://esm.sh/three@0.160.0';
import {GLTFLoader} from 'https://esm.sh/three@0.160.0/examples/jsm/loaders/GLTFLoader.js';
import {FBXLoader} from 'https://esm.sh/three@0.160.0/examples/jsm/loaders/FBXLoader.js';
import {RGBELoader} from 'https://esm.sh/three@0.160.0/examples/jsm/loaders/RGBELoader.js';

const RUTA = 'img/minijuegos/franco/';
const NIV = [
  {t: 'Ronda 1 · Paseo por la terraza', vel: 1.00, tiempo: 60, balas: 6, viento: 0,   sway: 1.00, pac: 3.2, exp: [2.6, 4.0], cub: 1},
  {t: 'Ronda 2 · Toni se espabila',     vel: 1.15, tiempo: 55, balas: 5, viento: 0,   sway: 1.10, pac: 2.6, exp: [2.0, 3.2], cub: 2},
  {t: 'Ronda 3 · Se levanta brisa',     vel: 1.30, tiempo: 50, balas: 5, viento: 2.5, sway: 1.20, pac: 2.0, exp: [1.6, 2.6], cub: 3},
  {t: 'Ronda 4 · Viento de levante',    vel: 1.45, tiempo: 45, balas: 5, viento: 4,   sway: 1.30, pac: 1.6, exp: [1.3, 2.1], cub: 4},
  {t: 'Ronda 5 · Turista ninja',        vel: 1.60, tiempo: 40, balas: 4, viento: 5.5, sway: 1.45, pac: 1.2, exp: [1.0, 1.7], cub: 5}];
const FRASES = {
  burla: ['¡No me ves, no me ves!', '¡Estoy de vacaciones!', '¿Eso es todo, colega?', '¡Aquí solo hay una planta!', '¡Que me pongo moreno!', '¡Olé, olé y olé!', '¡Sonríe, que te hago una foto!', '¡Más lento que el wifi del hotel!'],
  susto: ['¡Ay, ay, ay!', '¡Que me han visto!', '¡Corre, Toni, corre!', '¡Mi flotador no!', '¡Socorrooo!'],
  casi: ['¡Uy, por los pelos!', '¡Casi me despeinas!', '¡Ni de lejos!', '¡Fallaste!'],
  pillado: ['¡Vale, vale, me pillaste!', '¡Mi flotadooor!', '¡Me has puesto perdido!', '¡Esto no sale en la postal!']};
const elige = a => a[Math.floor(Math.random() * a.length)];
const azar = (a, b) => a + Math.random() * (b - a);
const lee = (c, d) => { try { return localStorage.getItem(c) ?? d; } catch(e){ return d; } };
const guarda = (c, v) => { try { localStorage.setItem(c, v); } catch(e){} };

function estilos() {
  const s = document.getElementById('fr-css') || document.createElement('style'); s.id = 'fr-css';
  s.textContent = `
  .fr-marco{display:grid;grid-template-columns:200px minmax(0,1fr);gap:12px;align-items:start;max-width:100%;min-width:0}
  .fr-lado{background:rgba(12,6,28,.78);border:1px solid rgba(255,79,163,.45);border-radius:16px;padding:14px 12px;color:#fff;backdrop-filter:blur(6px);box-shadow:0 0 24px rgba(255,79,163,.18)}
  .fr-lado .fr-nom{font:30px/1 'Mr Dafoe',cursive;background:linear-gradient(90deg,#ffb347,#ff4fa3,#b47cff);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 6px rgba(255,79,163,.5))}
  .fr-lado small{display:block;opacity:.8;font-size:.78rem;margin:4px 0 10px}
  .fr-datos{display:grid;grid-template-columns:1fr 1fr;gap:6px}
  .fr-datos span{background:rgba(255,255,255,.06);border-radius:10px;padding:6px 8px;font-size:.72rem;text-transform:uppercase;letter-spacing:.06em;opacity:.95}
  .fr-datos b{display:block;font:22px/1.1 'Bebas Neue',Impact,sans-serif;letter-spacing:.04em;color:#ffd166}
  .fr-al{height:8px;border-radius:6px;background:rgba(255,255,255,.12);margin-top:10px;overflow:hidden}
  .fr-al i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#00f0ff,#7cfc9a);transition:width .1s}
  .fr-campo{position:relative;aspect-ratio:16/9;border-radius:16px;overflow:hidden;background:#0b1a2a;touch-action:none;user-select:none;-webkit-user-select:none;min-width:0;cursor:crosshair}
  .fr-campo canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
  .fr-bocas{position:absolute;inset:0;pointer-events:none;overflow:hidden}
  .fr-boca{position:absolute;transform:translate(-50%,-100%);background:#fff;color:#1a1030;font:600 13px/1.2 system-ui,sans-serif;padding:6px 10px;border-radius:12px;white-space:nowrap;box-shadow:0 4px 14px rgba(0,0,0,.35);transition:opacity .3s}
  .fr-boca:after{content:"";position:absolute;left:50%;bottom:-6px;margin-left:-6px;border:6px solid transparent;border-top-color:#fff;border-bottom:0}
  .fr-aviso{position:absolute;left:0;right:0;top:12%;text-align:center;font:clamp(28px,6vw,64px)/1 'Bebas Neue',Impact,sans-serif;letter-spacing:.05em;pointer-events:none;opacity:0;transition:opacity .25s;
    background:linear-gradient(90deg,#ffb347,#ff4fa3,#b47cff);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 3px 0 rgba(0,0,0,.55)) drop-shadow(0 0 14px rgba(255,79,163,.6))}
  .fr-aviso.on{opacity:1}
  .fr-aviso small{display:block;font-size:.42em;letter-spacing:.08em;margin-top:6px}
  .fr-capa{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;padding:18px;color:#fff;
    background:radial-gradient(ellipse at center,rgba(20,8,40,.72),rgba(5,2,12,.92));z-index:5}
  .fr-capa h3{margin:0;font:clamp(30px,6vw,58px)/1 'Bebas Neue',Impact,sans-serif;letter-spacing:.06em}
  .fr-capa h3 em{font:1.15em 'Mr Dafoe',cursive;font-style:normal;background:linear-gradient(90deg,#ffb347,#ff4fa3,#b47cff);-webkit-background-clip:text;background-clip:text;color:transparent;padding:0 .15em}
  .fr-capa p{margin:0;max-width:560px;font-size:.92rem;opacity:.92}
  .fr-capa .fr-teclas{font-size:.8rem;opacity:.8}
  .fr-capa .btn{pointer-events:auto}
  .fr-tactil{position:absolute;right:10px;bottom:10px;display:none;flex-direction:column;gap:10px;z-index:3}
  .fr-tactil.izq{left:10px;right:auto}
  .fr-tactil button{width:60px;height:60px;border-radius:50%;border:2px solid rgba(255,255,255,.7);background:rgba(10,5,25,.55);color:#fff;font-size:24px;touch-action:none;backdrop-filter:blur(4px)}
  .fr-tactil button.on{background:rgba(255,79,163,.6);border-color:#ff4fa3}
  .fr-campo.tactil .fr-tactil{display:flex}
  @media (max-width:700px){.fr-marco{grid-template-columns:minmax(0,1fr)}.fr-lado{order:2;padding:10px}.fr-datos{grid-template-columns:repeat(3,1fr)}.fr-campo{aspect-ratio:4/5}.fr-lado .fr-nom{font-size:24px}.fr-capa{gap:6px;padding:10px}.fr-capa p{font-size:.76rem}.fr-capa .fr-largo{display:none}.fr-capa .fr-teclas{font-size:.7rem}}
  @media (min-width:701px){.fr-capa .fr-corto{display:none}}`;
  document.head.appendChild(s);
}

/* ---------- texturas hechas con código (lienzos) ---------- */
function lienzo(w, h, pinta) { const c = document.createElement('canvas'); c.width = w; c.height = h; pinta(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
const ruido = (x, w, h, n, col, tam = 2) => { for (let i = 0; i < n; i++) { x.fillStyle = col(); x.fillRect(Math.random() * w, Math.random() * h, tam * Math.random() + .5, tam * Math.random() + .5); } };
const TEX = {
  suelo: () => { const t = lienzo(512, 512, (x, w, h) => {          // losas de piedra travertino con junta
      x.fillStyle = '#d8cbb3'; x.fillRect(0, 0, w, h);
      for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const v = 200 + Math.random() * 30; x.fillStyle = `rgb(${v + 18},${v + 8},${v - 14})`; x.fillRect(i * 128 + 2, j * 128 + 2, 124, 124);
        for (let k = 0; k < 14; k++) { x.strokeStyle = `rgba(150,125,90,${Math.random() * .18})`; x.lineWidth = Math.random() * 2; x.beginPath(); const yy = j * 128 + Math.random() * 128; x.moveTo(i * 128, yy); x.bezierCurveTo(i * 128 + 40, yy + 6, i * 128 + 80, yy - 6, i * 128 + 128, yy + 3); x.stroke(); } }
      ruido(x, w, h, 5000, () => `rgba(${Math.random() < .5 ? '255,250,235' : '120,95,60'},${Math.random() * .25})`, 2);
      x.fillStyle = '#a99c86'; for (let i = 0; i <= 4; i++) { x.fillRect(i * 128 - 2, 0, 4, h); x.fillRect(0, i * 128 - 2, w, 4); } });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(12, 7); return t; },
  hormigon: () => { const t = lienzo(256, 256, (x, w, h) => { x.fillStyle = '#b9b3aa'; x.fillRect(0, 0, w, h); ruido(x, w, h, 6000, () => `rgba(${Math.random() < .5 ? '255,255,255' : '60,55,50'},${Math.random() * .22})`, 3); });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; },
  madera: () => lienzo(256, 256, (x, w, h) => {                     // caja de madera de tablones
      x.fillStyle = '#a7774a'; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 4; i++) { const v = Math.random() * 30; x.fillStyle = `rgb(${160 + v},${112 + v * .8},${68 + v * .5})`; x.fillRect(6, 6 + i * 62, w - 12, 56);
        for (let k = 0; k < 18; k++) { x.strokeStyle = `rgba(90,55,25,${Math.random() * .35})`; x.lineWidth = 1; x.beginPath(); const yy = 8 + i * 62 + Math.random() * 52; x.moveTo(6, yy); x.bezierCurveTo(80, yy + 3, 170, yy - 3, w - 6, yy + 1); x.stroke(); } }
      x.strokeStyle = '#5b3a1c'; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10); x.beginPath(); x.moveTo(8, 8); x.lineTo(w - 8, h - 8); x.stroke();
      ruido(x, w, h, 1500, () => `rgba(40,20,5,${Math.random() * .3})`, 2); }),
  hojas: () => { const t = lienzo(256, 256, (x, w, h) => {          // seto tupido
      x.fillStyle = '#1f4a1c'; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 900; i++) { const g = 70 + Math.random() * 90; x.fillStyle = `rgb(${g * .35},${g},${g * .3})`; x.save(); x.translate(Math.random() * w, Math.random() * h); x.rotate(Math.random() * 6.3);
        x.beginPath(); x.ellipse(0, 0, 7 + Math.random() * 5, 3 + Math.random() * 2, 0, 0, 7); x.fill(); x.restore(); } });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 1.5); return t; },
  hoja: () => lienzo(128, 512, (x, w, h) => {                       // hoja de palmera con foliolos (fondo transparente)
      x.strokeStyle = '#3b5d22'; x.lineWidth = 5; x.beginPath(); x.moveTo(w / 2, h); x.lineTo(w / 2, 0); x.stroke();
      for (let y = 20; y < h - 10; y += 9) { const l = Math.sin((y / h) * Math.PI) * 60 + 8, g = 90 + Math.random() * 60;
        x.strokeStyle = `rgb(${g * .45},${g},${g * .3})`; x.lineWidth = 5;
        [-1, 1].forEach(s => { x.beginPath(); x.moveTo(w / 2, y); x.quadraticCurveTo(w / 2 + s * l * .5, y - 6, w / 2 + s * l, y - 18 + Math.random() * 6); x.stroke(); }); } }),
  tronco: () => { const t = lienzo(64, 256, (x, w, h) => { x.fillStyle = '#8a7356'; x.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 10) { x.fillStyle = `rgba(60,42,25,${.35 + Math.random() * .3})`; x.fillRect(0, y, w, 3); x.fillStyle = 'rgba(200,180,150,.25)'; x.fillRect(0, y + 4, w, 2); }
      ruido(x, w, h, 800, () => `rgba(40,25,10,${Math.random() * .3})`, 2); });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 4); return t; },
  fachada: (base, ventana, filas = 10, cols = 8) => lienzo(1024, 1024, (x, w, h) => {   // fachada art déco: estuco, forjados con sombra, cristal que refleja el cielo
      x.fillStyle = base; x.fillRect(0, 0, w, h);
      ruido(x, w, h, 14000, () => `rgba(${Math.random() < .5 ? '255,255,255' : '90,70,60'},${Math.random() * .07})`, 3);
      const fh = h / filas, cw = w / cols;
      for (let j = 0; j < filas; j++) { const y0 = j * fh;
        for (let i = 0; i < cols; i++) { const vx = i * cw + cw * .14, vy = y0 + fh * .2, vw = cw * .72, vh = fh * .62;
          x.fillStyle = 'rgba(40,30,30,.35)'; x.fillRect(vx - 3, vy - 3, vw + 6, vh + 6);                       // hueco
          const g = x.createLinearGradient(vx, vy, vx + vw * .6, vy + vh); const luz = Math.random();
          g.addColorStop(0, luz < .15 ? '#f4e3c0' : '#bcd8ec'); g.addColorStop(.45, luz < .15 ? '#c9a77a' : ventana); g.addColorStop(1, '#1f3447'); x.fillStyle = g; x.fillRect(vx, vy, vw, vh);
          if (Math.random() < .35) { x.fillStyle = `rgba(${Math.random() < .5 ? '245,240,230' : '230,190,170'},.85)`; x.fillRect(vx, vy, vw * azar(.15, .45), vh); }   // cortinas
          x.fillStyle = 'rgba(255,255,255,.18)'; x.beginPath(); x.moveTo(vx, vy + vh * .7); x.lineTo(vx + vw * .5, vy); x.lineTo(vx + vw * .62, vy); x.lineTo(vx, vy + vh * .9); x.fill();   // reflejo
          x.strokeStyle = '#f7f3ee'; x.lineWidth = 3; x.strokeRect(vx, vy, vw, vh); x.beginPath(); x.moveTo(vx + vw / 2, vy); x.lineTo(vx + vw / 2, vy + vh); x.stroke(); }
        x.fillStyle = 'rgba(255,255,255,.55)'; x.fillRect(0, y0 + fh * .9, w, fh * .06);                         // forjado (balcón corrido)
        x.fillStyle = 'rgba(40,25,20,.28)'; x.fillRect(0, y0 + fh * .96, w, fh * .05); }
      for (let i = 0; i <= cols; i += 4) { x.fillStyle = 'rgba(255,255,255,.22)'; x.fillRect(i * cw - 4, 0, 8, h); } }),
  rayas: (a, b) => lienzo(256, 64, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? a : b; x.fillRect(i * w / 8, 0, w / 8, h); } }),
  azulejo: () => { const t = lienzo(256, 256, (x, w, h) => { x.fillStyle = '#e8f6fb'; x.fillRect(0, 0, w, h);
      for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { x.fillStyle = `hsl(195,70%,${72 + Math.random() * 12}%)`; x.fillRect(i * 32 + 1, j * 32 + 1, 30, 30); } });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 1); return t; },
  agua: () => { const t = lienzo(256, 256, (x, w, h) => { x.fillStyle = '#2cb8d8'; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 160; i++) { x.strokeStyle = `rgba(255,255,255,${Math.random() * .35})`; x.lineWidth = 1 + Math.random() * 2; x.beginPath(); const xx = Math.random() * w, yy = Math.random() * h;
        x.moveTo(xx, yy); x.bezierCurveTo(xx + 10, yy - 6, xx + 20, yy + 6, xx + 34, yy); x.stroke(); } });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 1); return t; },
  mar: () => { const t = lienzo(256, 256, (x, w, h) => { x.fillStyle = '#1b7fa6'; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 400; i++) { x.strokeStyle = `rgba(${Math.random() < .5 ? '255,255,255' : '10,60,90'},${Math.random() * .25})`; x.lineWidth = 1; x.beginPath(); const xx = Math.random() * w, yy = Math.random() * h; x.moveTo(xx, yy); x.lineTo(xx + 8 + Math.random() * 14, yy); x.stroke(); } });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(40, 40); return t; },
  arena: () => { const t = lienzo(256, 256, (x, w, h) => { x.fillStyle = '#f0dfb8'; x.fillRect(0, 0, w, h); ruido(x, w, h, 7000, () => `rgba(${Math.random() < .5 ? '255,255,250' : '170,140,90'},${Math.random() * .35})`, 2); });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(30, 4); return t; },
  flotador: () => lienzo(256, 64, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#ff9ccc'); g.addColorStop(.5, '#ff5fa8'); g.addColorStop(1, '#e0378a'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 6; i++) { x.fillStyle = 'rgba(255,255,255,.85)'; x.fillRect(i * w / 6 + 10, 0, 12, h); } }),
  bandera: () => lienzo(128, 64, (x, w, h) => { const c = ['#ff4fa3', '#ffb347', '#00c2c7', '#ffffff', '#b47cff']; c.forEach((k, i) => { x.fillStyle = k; x.fillRect(0, i * h / 5, w, h / 5 + 1); }); }),
  punto: (col) => lienzo(64, 64, (x, w, h) => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }),
  estrella: () => lienzo(64, 64, (x) => { x.translate(32, 32); x.fillStyle = '#ffd84a'; x.strokeStyle = '#a86b00'; x.lineWidth = 3; x.beginPath();
      for (let i = 0; i < 10; i++) { const r = i % 2 ? 12 : 28, a = i * Math.PI / 5 - Math.PI / 2; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); x.fill(); x.stroke(); }),
  fogonazo: () => lienzo(128, 128, (x) => { x.translate(64, 64); for (let i = 0; i < 9; i++) { x.rotate(Math.PI * 2 / 9); const g = x.createLinearGradient(0, 0, 60, 0); g.addColorStop(0, 'rgba(255,250,220,1)'); g.addColorStop(.4, 'rgba(255,190,80,.8)'); g.addColorStop(1, 'rgba(255,120,20,0)');
      x.fillStyle = g; x.beginPath(); x.moveTo(0, -6); x.lineTo(60 - Math.random() * 20, 0); x.lineTo(0, 6); x.fill(); }
      const g = x.createRadialGradient(0, 0, 0, 0, 0, 30); g.addColorStop(0, '#fff'); g.addColorStop(1, 'rgba(255,200,90,0)'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 30, 0, 7); x.fill(); }),
  pintura: () => lienzo(128, 128, (x) => { x.translate(64, 64); x.fillStyle = '#ff2f8e';
      x.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283, r = 26 + Math.random() * 16; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.fill();
      for (let i = 0; i < 12; i++) { const a = Math.random() * 6.283, r = 40 + Math.random() * 20; x.beginPath(); x.arc(Math.cos(a) * r, Math.sin(a) * r, 3 + Math.random() * 5, 0, 7); x.fill(); }
      x.fillStyle = 'rgba(255,255,255,.35)'; x.beginPath(); x.ellipse(-8, -10, 10, 5, -.6, 0, 7); x.fill(); }),
};

/* ---------- sonido: todo generado con WebAudio ---------- */
function sonidos() {
  let ac = null, mudo = lee('franco_mudo', '0') === '1', amb = null, ruidoBuf = null, master = null;
  const ctx = () => { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createGain(); master.gain.value = mudo ? 0 : .9; master.connect(ac.destination);
      ruidoBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = ruidoBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } catch(e){ ac = null; } }
    if (ac && ac.state === 'suspended') ac.resume(); return ac; };
  const ruido = (dur, tipo, f, q, vol, cuando = 0, fFin) => { const a = ctx(); if (!a) return; const t = a.currentTime + cuando, s = a.createBufferSource(); s.buffer = ruidoBuf; s.loop = true;
    const fl = a.createBiquadFilter(); fl.type = tipo; fl.frequency.setValueAtTime(f, t); if (fFin) fl.frequency.exponentialRampToValueAtTime(fFin, t + dur); fl.Q.value = q;
    const g = a.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + dur); s.connect(fl); fl.connect(g); g.connect(master); s.start(t, Math.random()); s.stop(t + dur + .05); return g; };
  const tono = (f, dur, tipo, vol, cuando = 0, fFin) => { const a = ctx(); if (!a) return; const t = a.currentTime + cuando, o = a.createOscillator(), g = a.createGain(); o.type = tipo; o.frequency.setValueAtTime(f, t);
    if (fFin) o.frequency.exponentialRampToValueAtTime(fFin, t + dur); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + .05); };
  return {
    ctx, get mudo() { return mudo; },
    alternar() { mudo = !mudo; guarda('franco_mudo', mudo ? '1' : '0'); if (master) master.gain.value = mudo ? 0 : .9; return mudo; },
    disparo() { ruido(.08, 'highpass', 1200, .7, 1.0); ruido(.55, 'lowpass', 2400, .8, .9, 0, 300); tono(70, .35, 'sine', .9, 0, 38);
      ruido(.9, 'lowpass', 700, .6, .22, .32, 200); ruido(.9, 'lowpass', 500, .6, .12, .62, 150); },        // eco entre los edificios
    cerrojo() { ruido(.05, 'bandpass', 3200, 3, .35, 0); tono(1800, .04, 'square', .05, .02); ruido(.06, 'bandpass', 2400, 3, .35, .22); ruido(.05, 'bandpass', 3600, 4, .4, .42);
      tono(4200, .25, 'sine', .06, .75); tono(5600, .18, 'sine', .04, .8); tono(3900, .2, 'sine', .04, .95); },  // el casquillo tintinea en el suelo
    maceta() { tono(330, .18, 'triangle', .25, 0, 180); ruido(.25, 'bandpass', 900, 1.5, .3); },
    hojas() { ruido(.45, 'bandpass', 2600, .8, .3, 0, 1400); ruido(.3, 'highpass', 4000, .5, .12, .05); },
    madera() { tono(180, .15, 'triangle', .3, 0, 120); ruido(.18, 'bandpass', 600, 2, .3); },
    suelo() { ruido(.2, 'bandpass', 1500, 1, .25); tono(2400, .25, 'sine', .05, .02, 900); },            // rebote
    silbido() { tono(1400, .25, 'sine', .05, 0, 700); },
    pillado() { tono(220, .35, 'sine', .3, 0, 660); tono(660, .5, 'triangle', .18, .32, 180); tono(880, .12, 'square', .05, .7); tono(1175, .12, 'square', .05, .82); tono(1568, .2, 'square', .05, .94); },
    burla() { [523, 440, 523, 440].forEach((f, i) => tono(f, .14, 'square', .04, i * .16)); },
    aire(ent) { ruido(ent ? .7 : .9, 'lowpass', ent ? 900 : 600, .5, .08, 0, ent ? 1500 : 300); },
    zoom() { ruido(.08, 'bandpass', 5000, 6, .08); },
    ambiente(on) { const a = ctx(); if (!a) return; if (on && !amb) { const s = a.createBufferSource(); s.buffer = ruidoBuf; s.loop = true; const f = a.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 380;
        const g = a.createGain(); g.gain.value = .05; s.connect(f); f.connect(g); g.connect(master); s.start(); amb = {s, g}; }
      if (!on && amb) { try { amb.s.stop(); } catch(e){} amb = null; } },
    gaviota() { const f = 1300 + Math.random() * 400; tono(f, .22, 'sine', .035, 0, f * 1.4); tono(f * 1.3, .3, 'sine', .03, .25, f * .8); },
    cerrar() { this.ambiente(false); try { ac && ac.close(); } catch(e){} ac = null; }};
}

/* ================= EL JUEGO ================= */
export default async function francotirador(caja) {
  estilos();
  const record = () => +lee('franco_record', 0) || 0;
  caja.innerHTML = `<div class="mj-barra"><span class="mj-info" id="fr-info">🎯 Francotirador · Pilla al turista</span><button class="btn sec" id="fr-mudo"></button><button class="btn sec" id="fr-otra">↺ Volver a empezar</button></div>
    <div class="fr-marco"><aside class="fr-lado"><div class="fr-nom">Toni</div><small>El turista más escurridizo de la costa. Se esconde entre plantas, setos y cajas… y se burla de ti.</small>
      <div class="fr-datos"><span>Ronda<b id="fr-d-r">1/5</b></span><span>Tiempo<b id="fr-d-t">--</b></span><span>Puntos<b id="fr-d-p">0</b></span><span>Balas<b id="fr-d-b">-</b></span><span>Viento<b id="fr-d-v">0</b></span><span>Récord<b id="fr-d-m">${record()}</b></span></div>
      <div class="fr-al" title="Aliento"><i id="fr-al"></i></div><small style="margin:4px 0 0">🫁 Aliento (aguántalo para apuntar fino)</small></aside>
    <div class="fr-campo" id="fr-campo"><canvas id="fr-c"></canvas><div class="fr-bocas" id="fr-bocas"></div><canvas id="fr-hud"></canvas><div class="fr-aviso" id="fr-aviso"></div>
      <div class="fr-tactil izq"><button id="fr-t-aire" aria-label="Aguantar la respiración">🫁</button></div>
      <div class="fr-tactil"><button id="fr-t-mira" aria-label="Mira telescópica">🔭</button><button id="fr-t-fuego" aria-label="Disparar">🎯</button></div>
      <div class="fr-capa" id="fr-capa"><h3>Franco<em>tirador</em></h3><p>Cargando la terraza, las plantas y a Toni…</p></div></div></div>
    <p class="nota">🖱️ Ordenador: mueve el ratón para apuntar (o arrastra) · <b>clic derecho</b> mantenido = mira telescópica · rueda = zoom · <b>clic</b> = disparar · <b>Mayús</b> = aguantar la respiración · Esc suelta el ratón.
      📱 Móvil: arrastra para apuntar · 🔭 mira · 🫁 aire · 🎯 disparo. La bala tarda en llegar, cae un poco y el viento la desvía: corrige con los puntos de la retícula. Munición de pintura: aquí nadie sale herido.</p>`;
  const $ = s => caja.querySelector(s);
  const campo = $('#fr-campo'), cv = $('#fr-c'), hudC = $('#fr-hud'), hud = hudC.getContext('2d'), capa = $('#fr-capa'), avisoEl = $('#fr-aviso'), bocas = $('#fr-bocas');
  const SON = sonidos(); $('#fr-mudo').textContent = SON.mudo ? '🔇' : '🔊';
  $('#fr-mudo').onclick = () => { $('#fr-mudo').textContent = SON.alternar() ? '🔇' : '🔊'; };
  const tactil = matchMedia('(pointer:coarse)').matches || 'ontouchstart' in window; if (tactil) campo.classList.add('tactil');

  /* ---------- motor ---------- */
  let renderer;
  try { renderer = new THREE.WebGLRenderer({canvas: cv, antialias: true, powerPreference: 'high-performance'}); }
  catch(e) { capa.innerHTML = '<h3>Ups</h3><p>Tu navegador no puede mostrar gráficos 3D (WebGL). Prueba con Chrome, Edge o Firefox actualizados.</p>'; return; }
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(); scene.fog = new THREE.Fog(0xcfe0ee, 160, 1100);
  const FOV = 42, CAM_Y = 11, camara = new THREE.PerspectiveCamera(FOV, 16 / 9, .03, 2500); camara.rotation.order = 'YXZ'; camara.position.set(0, CAM_Y, 2); scene.add(camara);
  const BASE_YAW = 0, BASE_PITCH = Math.atan2(.5 - CAM_Y, 66);
  let yaw = 0, pitch = 0;      // relativos a la vista base
  const tamano = () => { const w = campo.clientWidth || 640, h = campo.clientHeight || 360; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, w > 900 ? 1 : 1.5)); renderer.setSize(w, h, false);
    camara.aspect = w / h; camara.updateProjectionMatrix(); const dp = Math.min(devicePixelRatio || 1, 2); hudC.width = w * dp; hudC.height = h * dp; hud.setTransform(dp, 0, 0, dp, 0, 0); };
  tamano(); const ro = new ResizeObserver(tamano); ro.observe(campo);

  // luz: sol cálido de la tarde + cielo HDRI
  const sol = new THREE.DirectionalLight(0xfff1dc, 3.2); sol.position.set(-32, 48, -40); sol.target.position.set(0, 0, -66); scene.add(sol, sol.target);
  sol.castShadow = true; sol.shadow.mapSize.set(1024, 1024); Object.assign(sol.shadow.camera, {left: -24, right: 24, top: 18, bottom: -18, near: 10, far: 110}); sol.shadow.bias = -.0006; sol.shadow.normalBias = .03;
  const hemi = new THREE.HemisphereLight(0xcfe6ff, 0xc9b590, .5); scene.add(hemi);

  /* ---------- carga de recursos ---------- */
  const fallos = [];
  const pmrem = new THREE.PMREMGenerator(renderer);
  const cielo = new RGBELoader().loadAsync(RUTA + 'cielo_1k.hdr').then(t => { scene.environment = pmrem.fromEquirectangular(t).texture; t.dispose(); })
    .catch(e => { fallos.push('cielo'); scene.environment = null; });
  const fondo = new THREE.TextureLoader().loadAsync(RUTA + 'cielo_2k.jpg').then(t => { t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace; scene.background = t; })
    .catch(() => { scene.background = new THREE.Color(0x8cc8f0); });
  const gltfL = new GLTFLoader();
  const MODELOS = {};
  const cargaGLTF = id => gltfL.loadAsync(`${RUTA}${id}/${id}_1k.gltf`).then(g => { g.scene.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); MODELOS[id] = g.scene; })
    .catch(e => { console.warn('Francotirador: no cargó', id, e); fallos.push(id); });
  const modelos = Promise.all(['planter_box_01', 'potted_plant_04', 'calathea_orbifolia_01', 'outdoor_table_chair_set_01'].map(cargaGLTF));

  // Toni (Rocketbox, MIT) y sus movimientos
  const mgr = new THREE.LoadingManager(); mgr.addHandler(/\.tga$/i, {setPath() { return this; }, load: () => new THREE.Texture()});
  const texL = new THREE.TextureLoader();
  const ANIMS = ['walk_neutral_01', 'run_fast_01', 'idle_look_around_01', 'idle_neutral_01', 'cheer_01', 'dancing_cool', 'dancing_neutral', 'gestic_laugh_low', 'claphands_01', 'sit_chair_breathe_01', 'sit_chair_idle_look_around', 'take_picture'];
  const cargaAnim = n => fetch(`${RUTA}anim/${n}.anim`).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then(buf => {
    const hl = new DataView(buf).getUint32(0, true), cab = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl)));
    const off = 4 + hl + (4 - (4 + hl) % 4) % 4, F = cab.frames, Q = new Int16Array(buf, off, cab.q.length * F * 4), P = new Float32Array(buf, off + Q.byteLength, cab.p.length * F * 3);
    const tiempos = Float32Array.from({length: F}, (_, i) => i / cab.fps), pistas = [];
    cab.q.forEach((b, k) => { if (!/^Bip01/.test(b)) return; const v = new Float32Array(F * 4); for (let j = 0; j < F * 4; j++) v[j] = Q[k * F * 4 + j] / 32767; pistas.push(new THREE.QuaternionKeyframeTrack(b + '.quaternion', tiempos, v)); });
    cab.p.forEach((b, k) => { const v = P.slice(k * F * 3, (k + 1) * F * 3);
      if (b === 'Bip01' && F > 1) for (let c = 0; c < 3; c++) { const d = v[(F - 1) * 3 + c] - v[c]; for (let i = 0; i < F; i++) v[i * 3 + c] -= d * i / (F - 1); }   // sin deslizamiento: anda en el sitio
      pistas.push(new THREE.VectorKeyframeTrack(b + '.position', tiempos, v)); });
    return new THREE.AnimationClip(n, (F - 1) / cab.fps, pistas); });
  const toni = new FBXLoader(mgr).loadAsync(RUTA + 'turista/turista.fbx').then(async o => {
    const quitar = []; o.traverse(x => { if (x.isLight) quitar.push(x); }); quitar.forEach(x => x.removeFromParent());
    o.scale.setScalar(.0096);
    o.traverse(m => { if (!m.isMesh) return; m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false;
      m.material = [].concat(m.material).map(mt => { const t = texL.load(`${RUTA}turista/${mt.name}_color.jpg`); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
        return new THREE.MeshStandardMaterial({map: t, roughness: /head/.test(mt.name) ? .55 : .82, envMapIntensity: .6}); });
      if (m.material.length === 1) m.material = m.material[0]; });
    const clips = await Promise.all(ANIMS.map(n => cargaAnim(n).catch(() => null)));
    return {o, clips}; });

  let listo;
  try { [, , , listo] = await Promise.all([cielo, fondo, modelos, toni]); }
  catch(e) { console.warn('Francotirador: no cargó Toni', e);
    capa.innerHTML = '<h3>¡Vaya!</h3><p>No hemos podido cargar a Toni, el turista. Revisa tu conexión y vuelve a intentarlo.</p><button class="btn pri" id="fr-re">↺ Reintentar</button>';
    $('#fr-re').onclick = () => francotirador(caja); return; }
  if (!document.body.contains(cv)) { renderer.dispose(); return; }

  /* ---------- escenario: terraza de un hotel frente al mar ---------- */
  const M = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({color: c, roughness: .8}, o));
  const caja3 = (w, h, d, mat, x, y, z, sombra = true) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = sombra; m.receiveShadow = true; scene.add(m); return m; };
  const TZ = -66, TX0 = -19, TX1 = 19, TZ0 = -54, TZ1 = -79;            // la terraza de enfrente
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(TX1 - TX0, TZ0 - TZ1), M(0xd6ccbd, {map: TEX.suelo(), roughness: .85})); suelo.rotation.x = -Math.PI / 2; suelo.position.set(0, 0, (TZ0 + TZ1) / 2); suelo.receiveShadow = true; scene.add(suelo);
  const pared = M(0xf3e6d6, {map: TEX.hormigon(), roughness: .9});
  caja3(TX1 - TX0 + .6, 1.0, .35, pared, 0, .5, TZ1 - .1); caja3(.35, 1.0, TZ0 - TZ1, pared, TX0 - .1, .5, (TZ0 + TZ1) / 2); caja3(.35, 1.0, TZ0 - TZ1, pared, TX1 + .1, .5, (TZ0 + TZ1) / 2);
  // barandilla de cristal delante (deja ver a Toni)
  const cristal = new THREE.Mesh(new THREE.BoxGeometry(TX1 - TX0, 1.0, .04), new THREE.MeshPhysicalMaterial({color: 0xcfeff5, roughness: .05, transmission: 0, transparent: true, opacity: .16, envMapIntensity: 1.4}));
  cristal.position.set(0, .55, TZ0 + .1); scene.add(cristal);
  const acero = M(0xd9dde2, {metalness: .9, roughness: .25}); caja3(TX1 - TX0, .05, .07, acero, 0, 1.07, TZ0 + .1, false);
  for (let x = TX0; x <= TX1 + .01; x += 2.5) caja3(.05, 1.05, .05, acero, x, .53, TZ0 + .1, false);
  // el hotel de enfrente (fachada rosa art déco) y el mar
  const FACH = {}; const fach = (c, f, k) => FACH[c + f + k] ||= M(0xffffff, {map: TEX.fachada(c, '#5d87a6', f, k), roughness: .7, envMapIntensity: .7});
  const hm = fach('#f7c3cf', 14, 12);
  const hotel = new THREE.Mesh(new THREE.BoxGeometry(40, 46, 28), [hm, hm, M(0xf3e6d6), M(0xf3e6d6), hm, hm]);
  hotel.position.set(0, -23.05, (TZ0 + TZ1) / 2); hotel.receiveShadow = true; scene.add(hotel);
  // balcones de verdad en la fachada que miro (dan sombra y profundidad)
  const HF = (TZ0 + TZ1) / 2 + 14, losa = M(0xfbf6f0, {roughness: .6}), cornisa = M(0xffffff, {roughness: .5});
  for (let k = 1; k < 14; k++) { const y = -k * 46 / 14 + .1; caja3(40.6, .16, .7, losa, 0, y, HF + .35, true); }
  caja3(40.8, .35, .9, cornisa, 0, -.05, HF + .3, true);
  [-12, 0, 12].forEach(x => caja3(1.2, 46, .5, M(0xfbe3ea, {roughness: .7}), x, -23, HF + .25, true));   // aletas art déco
  const mar = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000), M(0x9fd4ee, {map: TEX.mar(), roughness: .28, metalness: .15, envMapIntensity: .8}));
  mar.rotation.x = -Math.PI / 2; mar.position.set(0, -46.2, -3000); scene.add(mar);
  const arena = new THREE.Mesh(new THREE.PlaneGeometry(900, 70), M(0xffffff, {map: TEX.arena(), roughness: .95})); arena.rotation.x = -Math.PI / 2; arena.position.set(0, -46, -90); scene.add(arena);
  const calle = new THREE.Mesh(new THREE.PlaneGeometry(900, 120), M(0x5b5d63, {roughness: .95})); calle.rotation.x = -Math.PI / 2; calle.position.set(0, -46.05, 0); scene.add(calle);
  // mi azotea (en primer plano) y la de los vecinos
  caja3(9, 1.0, .7, M(0xe9e1d4, {map: TEX.hormigon()}), 0, CAM_Y - 2.05, -.4); caja3(9.4, .12, .9, M(0xb9b0a3, {map: TEX.hormigon(), roughness: .9}), 0, CAM_Y - 1.5, -.4);
  // vecinos: más bajos y apartados, para que se vea el mar detrás de la terraza
  const VECINOS = [[-48, -72, 18, 26, 6, '#a9e6d4'], [50, -66, 20, 24, -4, '#fde2a7'], [-46, -128, 22, 22, 18, '#cdbdf2'], [52, -135, 24, 24, 26, '#c3e6f4'], [-95, -150, 30, 30, 12, '#f7c6a3'], [100, -170, 26, 26, 8, '#f5b6d0'],
    [-62, -30, 20, 20, 2, '#f6d1a9'], [62, -28, 22, 20, 4, '#a8d8e8']];
  VECINOS.forEach(([x, z, w, d, alto, c]) => { const mt = fach(c, Math.round((alto + 46) / 3.3), Math.round(w / 2.6));
    mt.map.repeat.set(1, 1); const b = new THREE.Mesh(new THREE.BoxGeometry(w, alto + 46, d), [mt, mt, M(0xe8e2d8), mt, mt, mt]); b.position.set(x, (alto + 46) / 2 - 46, z); b.receiveShadow = true; scene.add(b);
    caja3(w * .3, 2.4, d * .3, M(0xd8d2c8), x, alto + 1.2, z, false); caja3(w + .4, .5, d + .4, M(0xfaf7f2), x, alto + .1, z, false); });

  // palmeras hechas con código (tronco curvo + hojas con foliolos)
  const hojaMat = new THREE.MeshStandardMaterial({map: TEX.hoja(), alphaTest: .4, side: THREE.DoubleSide, roughness: .7}), troncoMat = M(0xffffff, {map: TEX.tronco(), roughness: .95});
  const hojaGeo = (() => { const g = new THREE.PlaneGeometry(1.1, 3.4, 2, 10); g.translate(0, 1.7, 0); g.rotateX(-Math.PI / 2); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const z = -p.getZ(i), x = p.getX(i); p.setY(i, -0.12 * z * z + Math.abs(x) * .35); } g.computeVertexNormals(); return g; })();
  const PALMAS = [];
  const palmera = (x, y, z, alto = 7, s = 1) => { const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s);
    const inc = azar(-.5, .5), curva = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(inc * .4, alto * .35, inc * .2), new THREE.Vector3(inc, alto * .7, inc * .5), new THREE.Vector3(inc * 1.6, alto, inc * .8)]);
    const tr = new THREE.Mesh(new THREE.TubeGeometry(curva, 10, .17, 7), troncoMat); tr.castShadow = true; g.add(tr);
    const copa = new THREE.Group(); copa.position.copy(curva.getPoint(1)); g.add(copa);
    for (let i = 0; i < 9; i++) { const h = new THREE.Mesh(hojaGeo, hojaMat); h.rotation.set(azar(-.35, .15), i / 9 * Math.PI * 2 + azar(-.2, .2), 0, 'YXZ'); h.castShadow = true; copa.add(h); }
    scene.add(g); PALMAS.push({copa, f: Math.random() * 6}); return g; };
  for (let i = 0; i < 14; i++) palmera(-120 + i * 18 + azar(-4, 4), -46, -78 - azar(0, 22), azar(9, 14), 1.2);   // en el paseo de la playa
  [[-17.4, -77.5], [17.4, -77.5], [17.6, -56], [-17.6, -56]].forEach(([x, z]) => {                              // en maceteros en las esquinas
    const m = new THREE.Mesh(new THREE.CylinderGeometry(.7, .55, .9, 16), M(0xe2d2bd, {map: TEX.hormigon()})); m.position.set(x, .45, z); m.castShadow = true; scene.add(m); palmera(x, .85, z, azar(4.5, 5.5), .9); });

  // piscina con un flamenco hinchable
  const PIS = {x0: -16.5, x1: -9.5, z0: -70.5, z1: -77.5};
  const agua = new THREE.Mesh(new THREE.PlaneGeometry(PIS.x1 - PIS.x0, PIS.z0 - PIS.z1), new THREE.MeshPhysicalMaterial({map: TEX.agua(), color: 0xbff3ff, roughness: .05, metalness: .05, clearcoat: 1, envMapIntensity: 1.3}));
  agua.rotation.x = -Math.PI / 2; agua.position.set((PIS.x0 + PIS.x1) / 2, .02, (PIS.z0 + PIS.z1) / 2); scene.add(agua);
  const borde = M(0xffffff, {map: TEX.azulejo(), roughness: .4});
  caja3(PIS.x1 - PIS.x0 + .6, .18, .3, borde, (PIS.x0 + PIS.x1) / 2, .09, PIS.z0, false); caja3(.3, .18, PIS.z0 - PIS.z1, borde, PIS.x1, .09, (PIS.z0 + PIS.z1) / 2, false);

  // flotador de flamenco (lo lleva Toni y hay otro en la piscina)
  const flotMat = new THREE.MeshStandardMaterial({map: TEX.flotador(), roughness: .25, metalness: 0, envMapIntensity: 1.1}), flotRosa = M(0xff5fa8, {roughness: .3}), negro = M(0x151515, {roughness: .3});
  const flotador = (escala = 1) => { const g = new THREE.Group(); const aro = new THREE.Mesh(new THREE.TorusGeometry(.36, .12, 12, 28), flotMat); aro.rotation.x = Math.PI / 2; aro.castShadow = true; g.add(aro);
    const cuello = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, .38), new THREE.Vector3(0, .25, .5), new THREE.Vector3(0, .5, .4), new THREE.Vector3(0, .58, .52)]), 8, .055, 8), flotRosa);
    cuello.castShadow = true; g.add(cuello); const cab = new THREE.Mesh(new THREE.SphereGeometry(.09, 12, 10), flotRosa); cab.position.set(0, .6, .55); g.add(cab);
    const pico = new THREE.Mesh(new THREE.ConeGeometry(.04, .14, 8), negro); pico.position.set(0, .57, .67); pico.rotation.x = Math.PI / 2 + .5; g.add(pico);
    g.scale.setScalar(escala); return g; };
  const flotPis = flotador(1.6); flotPis.position.set(-13, .1, -74); scene.add(flotPis);

  // banderín que marca el viento
  const banderaGeo = new THREE.PlaneGeometry(1.4, .8, 12, 4); banderaGeo.translate(.7, 0, 0);
  const banderaBase = banderaGeo.attributes.position.array.slice();
  const bandera = new THREE.Mesh(banderaGeo, new THREE.MeshStandardMaterial({map: TEX.bandera(), side: THREE.DoubleSide, roughness: .8})); bandera.castShadow = true;
  caja3(.06, 5.2, .06, acero, 12, 2.6, -78.3, true); bandera.position.set(12, 4.75, -78.3); scene.add(bandera);

  // sombrillas de rayas
  const sombrilla = (x, z, a, b) => { const g = new THREE.Group(); g.position.set(x, 0, z); const palo = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 2.4, 8), acero); palo.position.y = 1.2; g.add(palo);
    const tela = new THREE.Mesh(new THREE.ConeGeometry(1.5, .5, 16, 1, true), new THREE.MeshStandardMaterial({map: TEX.rayas(a, b), side: THREE.DoubleSide, roughness: .85})); tela.position.y = 2.35; tela.castShadow = true; g.add(tela); scene.add(g); };

  /* ---------- escondites ---------- */
  const COL = [];       // cajas de choque para las balas: {box, tipo, obj, alto}
  const CUB = [];       // escondites: {x, z, r, alto, nivel, obj}
  const coloca = (id, alto) => { const src = MODELOS[id]; if (!src) return null; const o = src.clone(true); const b = new THREE.Box3().setFromObject(o), s = alto / Math.max(.01, b.max.y - b.min.y);
    o.scale.setScalar(s); o.position.y = -b.min.y * s; const g = new THREE.Group(); g.add(o); return g; };
  const registra = (g, tipo, x, z, rot, nivel, esconde, potH = 0) => { g.position.set(x, 0, z); g.rotation.y = rot; scene.add(g); g.updateMatrixWorld(true);
    const b = new THREE.Box3().setFromObject(g); if (tipo === 'planta') { const s = b.getSize(new THREE.Vector3()); b.expandByVector(new THREE.Vector3(-s.x * .12, 0, -s.z * .12)); } const c = {box: b, tipo, obj: g, potH, wob: 0, nivel}; COL.push(c);
    if (esconde) CUB.push({x, z, r: Math.max(b.max.x - b.min.x, b.max.z - b.min.z) / 2, alto: b.max.y, nivel, obj: g, col: c});
    if (nivel > 1) g.visible = false; return c; };
  const seto = (w) => { const g = new THREE.Group(); const base = new THREE.Mesh(new THREE.BoxGeometry(w, .55, .8), M(0xffffff, {map: TEX.madera()})); base.position.y = .275; base.castShadow = base.receiveShadow = true; g.add(base);
    const geo = new THREE.SphereGeometry(1, 22, 14); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + Math.sin(x * 7 + z * 5) * .05 + Math.sin(y * 9 + x * 4) * .05; p.setXYZ(i, x * k, y * k, z * k); } geo.computeVertexNormals();
    const mt = M(0xffffff, {map: TEX.hojas(), roughness: .9}); const n = Math.max(2, Math.round(w / .9));
    for (let i = 0; i < n; i++) { const b = new THREE.Mesh(geo, mt); b.scale.set(w / n * .75, .5, .48); b.position.set(-w / 2 + (i + .5) * w / n, 1.0, 0); b.castShadow = true; b.receiveShadow = true; g.add(b); }
    return g; };
  const cajas = () => { const g = new THREE.Group(), mt = M(0xffffff, {map: TEX.madera(), roughness: .85});
    [[-.52, .5, 0, 1], [.52, .5, .05, 1], [0, 1.45, 0, .9]].forEach(([x, y, z, s]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), mt); m.position.set(x, y * (s === 1 ? 1 : 1), z); if (s < 1) m.rotation.y = .3; m.castShadow = m.receiveShadow = true; g.add(m); });
    return g; };
  const planta = (id, alto, maceta) => { const g = coloca(id, alto); if (!g) { const s = seto(1.2); return s; } return g; };
  // nivel 1
  const jardinera = () => { const j = coloca('planter_box_01', .6); if (!j) return seto(2.2); const g = new THREE.Group(); g.add(j); const b = new THREE.Box3().setFromObject(j);
    const s = seto(Math.max(1.4, b.max.x - b.min.x) * .95); s.children[0].visible = false; s.position.y = -.15; g.add(s); return g; };
  registra(jardinera(), 'planta', -8, -61, 0, 1, true, .6);
  registra(planta('calathea_orbifolia_01', 1.45), 'planta', 5.5, -62, .4, 1, true, .4);
  registra(seto(3.2), 'planta', -1.5, -70.5, 0, 1, true, .55);
  registra(cajas(), 'madera', 10.5, -68, .15, 1, true);
  registra(planta('potted_plant_04', 1.55), 'planta', -13.5, -63, 0, 1, true, .5);
  // niveles siguientes: aparecen más escondites
  registra(seto(2.6), 'planta', 13.5, -59.5, 0, 2, true, .55);
  registra(planta('calathea_orbifolia_01', 1.4), 'planta', -4.5, -76, 1.2, 2, true, .4);
  registra(cajas(), 'madera', -15.5, -58.5, -.2, 3, true);
  registra(planta('potted_plant_04', 1.5), 'planta', 7, -75.5, 2, 3, true, .5);
  registra(seto(2.4), 'planta', 15.5, -73, Math.PI / 2, 4, true, .55);
  registra(planta('calathea_orbifolia_01', 1.4), 'planta', -9, -67.5, 2.5, 4, true, .4);
  registra(cajas(), 'madera', 2.5, -65.5, .5, 5, true);
  registra(seto(2.2), 'planta', 9, -57.5, 0, 5, true, .55);
  // mesas de terraza con sombrilla (decoración; las balas también chocan)
  [[1.5, -59, .3, '#ff4fa3', '#ffffff'], [14, -66.5, -.4, '#00c2c7', '#ffffff']].forEach(([x, z, r, a, b]) => { const g = coloca('outdoor_table_chair_set_01', .8); if (g) registra(g, 'madera', x, z, r, 1, false); sombrilla(x, z, a, b); });
  const escondites = () => CUB.filter(c => c.nivel <= nivel + 1);

  /* ---------- Toni, el turista ---------- */
  const T = {g: new THREE.Group(), o: listo.o, mixer: new THREE.AnimationMixer(listo.o), acts: {}, actual: null, modo: 'espera', t: 0, ruta: [], vel: 1.3, cub: null, presion: 0, y: 0, yObj: 0, huesos: {}};
  T.g.add(T.o); scene.add(T.g);
  listo.clips.forEach((c, i) => { if (c) T.acts[ANIMS[i]] = T.mixer.clipAction(c); });
  T.o.traverse(b => { if (b.isBone) T.huesos[b.name] = b; });
  const sombra = new THREE.Mesh(new THREE.CircleGeometry(.45, 20), new THREE.MeshBasicMaterial({map: TEX.punto('rgba(0,0,0,.55)'), transparent: true, depthWrite: false})); sombra.rotation.x = -Math.PI / 2; sombra.position.y = .015; T.g.add(sombra);
  // complementos de turista: gorro de pescador, gafas de sol y flotador de flamenco
  const accesorios = {}, FRENTE = -1;   // en el hueso, la cara mira hacia -x del grupo k
  const cabeza = T.huesos['Bip01_Head'], espalda = T.huesos['Bip01_Spine1'] || T.huesos['Bip01_Spine'];
  if (cabeza) { const g = new THREE.Group(); g.scale.setScalar(1 / .0096); cabeza.add(g); const k = new THREE.Group(); k.rotation.set(0, 0, -Math.PI / 2); k.position.set(.1, 0, 0); g.add(k); accesorios.k = k;
    const tela = M(0xf4e3b2, {roughness: .9}); const gorro = new THREE.Group();
    const copa = new THREE.Mesh(new THREE.CylinderGeometry(.1, .115, .09, 18), tela); copa.position.y = .06; gorro.add(copa);
    const ala = new THREE.Mesh(new THREE.CylinderGeometry(.19, .2, .015, 22), tela); ala.position.y = .015; gorro.add(ala);
    const cinta = new THREE.Mesh(new THREE.CylinderGeometry(.117, .117, .022, 18), M(0xff4fa3)); cinta.position.y = .03; gorro.add(cinta);
    gorro.position.set(0, .07, -.01); gorro.rotation.x = -.12; gorro.traverse(m => m.castShadow = true); k.add(gorro); accesorios.gorro = gorro;
    const gafas = new THREE.Group(), lente = new THREE.MeshStandardMaterial({color: 0x1a0a20, metalness: .9, roughness: .05, envMapIntensity: 1.5});
    [-1, 1].forEach(s => { const l = new THREE.Mesh(new THREE.SphereGeometry(.03, 12, 8), lente); l.scale.set(1.25, .95, .35); l.position.set(s * .037, 0, 0); gafas.add(l); });
    const puente = new THREE.Mesh(new THREE.BoxGeometry(.03, .006, .006), M(0xff4fa3)); gafas.add(puente);
    gafas.position.set(FRENTE * .105, -.03, 0); gafas.rotation.y = FRENTE * Math.PI / 2; k.add(gafas); accesorios.gafas = gafas; }
  const flot = flotador(.95); if (espalda) { const g = new THREE.Group(); g.scale.setScalar(1 / .0096); espalda.add(g); const k = new THREE.Group(); k.rotation.set(0, 0, -Math.PI / 2); g.add(k); flot.rotation.y = FRENTE * Math.PI / 2 + .75; k.add(flot); accesorios.kf = k; }
  else { flot.position.y = .95; T.g.add(flot); }
  accesorios.flot = flot;
  window.__franco = {T, accesorios, scene, camara, THREE, CUB, COL};

  const anima = (n, fade = .3, vel = 1) => { const a = T.acts[n] || T.acts.idle_neutral_01; if (!a) return; a.setEffectiveTimeScale(vel); if (T.actual === a) return;
    a.reset(); a.setEffectiveWeight(1); a.fadeIn(fade); a.play(); if (T.actual) T.actual.fadeOut(fade); T.actual = a; };
  const cerca = (x, z) => Math.max(TX0 + .8, Math.min(TX1 - .8, x));
  const dentroZ = z => Math.max(TZ1 + .8, Math.min(TZ0 - 1.2, z));
  const enPiscina = (x, z) => x > PIS.x0 - .6 && x < PIS.x1 + .6 && z < PIS.z0 + .6 && z > PIS.z1 - .6;
  // detrás del escondite, mirando desde mi rifle
  const puntoEscondite = c => { const dx = c.x - camara.position.x, dz = c.z - camara.position.z, d = Math.hypot(dx, dz); return new THREE.Vector3(cerca(c.x + dx / d * (c.r * .55 + .55)), 0, dentroZ(c.z + dz / d * (c.r * .55 + .55))); };
  // ¿se le ve el pecho desde mi rifle si está en p?
  const despejado = p => { const o = camara.position, obj = new THREE.Vector3(p.x, 1.2, p.z), d = obj.clone().sub(o), L = d.length(); const r = new THREE.Ray(o, d.normalize()), q = new THREE.Vector3();
    return !COL.some(c => c.obj.visible && r.intersectBox(c.box, q) && q.distanceTo(o) < L - .3) && !enPiscina(p.x, p.z); };
  const puntoAsomo = c => { const dx = c.x - camara.position.x, dz = c.z - camara.position.z, d = Math.hypot(dx, dz), s0 = Math.random() < .5 ? -1 : 1;
    for (const o of [c.r + .7, c.r + 1.2, c.r + 1.8]) for (const s of [s0, -s0]) { const p = new THREE.Vector3(cerca(c.x - dz / d * s * o + dx / d * .3), 0, dentroZ(c.z + dx / d * s * o + dz / d * .3)); if (despejado(p)) return p; }
    return new THREE.Vector3(cerca(c.x - dz / d * s0 * (c.r + 1)), 0, dentroZ(c.z + dx / d * s0 * (c.r + 1))); };
  const puntoLibre = () => { for (let k = 0; k < 30; k++) { const p = new THREE.Vector3(azar(TX0 + 2, TX1 - 2), 0, azar(TZ1 + 2, TZ0 - 3));
      if (despejado(p) && escondites().every(c => Math.hypot(c.x - p.x, c.z - p.z) > c.r + 1.4) && Math.hypot(p.x - T.g.position.x, p.z - T.g.position.z) < 9) return p; }
    return new THREE.Vector3(azar(-6, 6), 0, azar(-68, -60)); };
  // ruta que rodea los obstáculos (un desvío por obstáculo como mucho)
  const rodea = (a, b) => { const obst = escondites().map(c => ({x: c.x, z: c.z, r: c.r + .6})).concat([{x: (PIS.x0 + PIS.x1) / 2, z: (PIS.z0 + PIS.z1) / 2, r: 4.4}]);
    const ruta = [b.clone()]; let desde = a;
    for (let it = 0; it < 3; it++) { const sig = ruta[0], dx = sig.x - desde.x, dz = sig.z - desde.z, L = Math.hypot(dx, dz) || 1; let peor = null, tMin = 1;
      for (const o of obst) { const t = Math.max(0, Math.min(1, ((o.x - desde.x) * dx + (o.z - desde.z) * dz) / (L * L))); const px = desde.x + dx * t, pz = desde.z + dz * t;
        if (Math.hypot(px - o.x, pz - o.z) < o.r && Math.hypot(sig.x - o.x, sig.z - o.z) > o.r * .9 && Math.hypot(desde.x - o.x, desde.z - o.z) > o.r * .9 && t < tMin) { tMin = t; peor = {o, px, pz}; } }
      if (!peor) break; const nx = peor.px - peor.o.x, nz = peor.pz - peor.o.z, n = Math.hypot(nx, nz) || 1;
      ruta.unshift(new THREE.Vector3(cerca(peor.o.x + nx / n * (peor.o.r + .5)), 0, dentroZ(peor.o.z + nz / n * (peor.o.r + .5)))); }
    return ruta; };
  const habla = (txt, seg = 2.2) => { T.boca && T.boca.remove(); const d = document.createElement('div'); d.className = 'fr-boca'; d.textContent = txt; bocas.appendChild(d); T.boca = d; T.bocaFin = reloj + seg; };
  const ir = (dest, paso, alLlegar) => { T.ruta = rodea(T.g.position, dest); T.modo = 'ir'; T.paso = paso; T.alLlegar = alLlegar; T.y = T.yObj = 0; };
  const otroEscondite = () => { const l = escondites().filter(c => c !== T.cub); return elige(l.length ? l : escondites()); };
  const aEscondite = (c, paso) => { T.cub = c; ir(puntoEscondite(c), paso, () => { T.modo = 'agachado'; T.t = azar(1.6, 3.4) / P().vel; T.mira = 'cam'; }); };
  const asomarse = () => { const c = T.cub; ir(puntoAsomo(c), 'andar', () => { T.modo = 'asomado'; T.t = azar(...P().exp); T.mira = 'cam'; T.gesto = Math.random() < .45 ? 'take_picture' : 'idle_look_around_01'; if (Math.random() < .35) habla(elige(FRASES.burla)); }); };
  const burlarse = () => { ir(puntoLibre(), Math.random() < .5 ? 'correr' : 'andar', () => { T.modo = 'burla'; T.t = azar(...P().exp) * .9; T.mira = 'cam'; T.gesto = elige(['dancing_cool', 'dancing_neutral', 'gestic_laugh_low', 'cheer_01', 'claphands_01']); habla(elige(FRASES.burla)); SON.burla(); }); };
  const huye = (frase) => { if (T.modo === 'pillado' || T.modo === 'espera') return; T.presion = 0; if (frase) habla(elige(FRASES.susto), 1.6); aEscondite(otroEscondite(), 'correr'); };
  const decide = () => { const r = Math.random();
    if (T.modo === 'agachado') { if (r < .5) asomarse(); else if (r < .75) aEscondite(otroEscondite(), 'andar'); else burlarse(); }
    else if (T.modo === 'asomado') { if (r < .5) aEscondite(T.cub, 'andar'); else aEscondite(otroEscondite(), r < .8 ? 'correr' : 'andar'); }
    else if (T.modo === 'burla') aEscondite(otroEscondite(), 'correr'); };
  const mira = (x, z, dt, k = 6) => { const obj = Math.atan2(x - T.g.position.x, z - T.g.position.z); let d = obj - T.g.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); T.g.rotation.y += d * Math.min(1, dt * k); };
  const actualizaToni = dt => {
    const p = P(); T.t -= dt;
    if (T.modo === 'ir') { const sig = T.ruta[0]; if (!sig) { T.alLlegar && T.alLlegar(); return; }
      const v = (T.paso === 'correr' ? 3.6 : 1.35) * p.vel, dx = sig.x - T.g.position.x, dz = sig.z - T.g.position.z, d = Math.hypot(dx, dz);
      anima(T.paso === 'correr' ? 'run_fast_01' : 'walk_neutral_01', .25, T.paso === 'correr' ? .95 * p.vel : 1.05 * p.vel);
      mira(sig.x, sig.z, dt, 9);
      if (d < .12) { T.ruta.shift(); if (!T.ruta.length) { const f = T.alLlegar; T.alLlegar = null; f && f(); } }
      else { const s = Math.min(d, v * dt); T.g.position.x += dx / d * s; T.g.position.z += dz / d * s; } }
    else if (T.modo === 'agachado') { anima(Math.random() < .5 ? 'sit_chair_idle_look_around' : 'sit_chair_breathe_01', .35); T.yObj = -.3; mira(camara.position.x, camara.position.z, dt, 3); if (T.t <= 0) decide(); }
    else if (T.modo === 'asomado' || T.modo === 'burla') { anima(T.gesto, .3); T.yObj = 0; mira(camara.position.x, camara.position.z, dt, 4); if (T.t <= 0) decide(); }
    else if (T.modo === 'espera') { anima('idle_neutral_01', .3); }
    else if (T.modo === 'pillado') { anima('sit_chair_breathe_01', .15); T.yObj = -.5; }
    T.y += (T.yObj - T.y) * Math.min(1, dt * (T.modo === 'pillado' ? 14 : 6)); T.g.position.y = T.y;
    if (T.actual && /sit_chair/.test(T.actual.getClip().name) && T.modo !== 'agachado' && T.modo !== 'pillado') {}
    T.mixer.update(dt); };

  /* ---------- rifle (en primer plano) ---------- */
  const rifle = new THREE.Group(); camara.add(rifle);
  const polimero = M(0x6b6248, {roughness: .62, envMapIntensity: .9}), metal = M(0x3a3c40, {metalness: .9, roughness: .3, envMapIntensity: 1.2}), mate = M(0x26282b, {metalness: .6, roughness: .45, envMapIntensity: 1});
  { const s = new THREE.Shape(); [[-.46, -.085], [-.46, .035], [-.2, .03], [-.12, .012], [.32, .012], [.32, -.03], [.03, -.035], [-.01, -.12], [-.07, -.12], [-.1, -.045], [-.22, -.055]].forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y));
    const g = new THREE.ExtrudeGeometry(s, {depth: .042, bevelEnabled: true, bevelSize: .006, bevelThickness: .006, bevelSegments: 2}); g.translate(0, 0, -.021); g.rotateY(Math.PI / 2);
    rifle.add(new THREE.Mesh(g, polimero)); }
  const cil = (r, l, mat, x, y, ri = r) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, ri, l, 18), mat); m.rotation.x = Math.PI / 2; m.position.set(0, y, -(x + l / 2)); rifle.add(m); return m; };
  cil(.019, .24, metal, -.09, .03); cil(.011, .58, metal, .15, .03); cil(.017, .05, mate, .73, .03);
  cil(.017, .27, mate, -.11, .088); cil(.027, .08, mate, .16, .088, .018); cil(.023, .06, mate, -.17, .088, .017);
  { const t1 = new THREE.Mesh(new THREE.CylinderGeometry(.011, .011, .03, 12), mate); t1.position.set(0, .115, .01); rifle.add(t1); const t2 = t1.clone(); t2.rotation.z = Math.PI / 2; t2.position.set(.03, .088, .01); rifle.add(t2);
    [-.05, .08].forEach(z => { const a = new THREE.Mesh(new THREE.BoxGeometry(.02, .05, .018), mate); a.position.set(0, .06, z); rifle.add(a); }); }
  const cerrojo = new THREE.Group(); cerrojo.position.set(.02, .03, .06); rifle.add(cerrojo);
  { const b = new THREE.Mesh(new THREE.CylinderGeometry(.005, .005, .06, 8), metal); b.rotation.z = Math.PI / 2 - .4; b.position.x = .028; cerrojo.add(b); const n = new THREE.Mesh(new THREE.SphereGeometry(.011, 10, 8), metal); n.position.set(.056, -.012, 0); cerrojo.add(n); }
  const BOCA = new THREE.Object3D(); BOCA.position.set(0, .03, -.78); rifle.add(BOCA);
  const RIFLE_POS = new THREE.Vector3(.2, -.19, -.36); rifle.position.copy(RIFLE_POS); rifle.rotation.set(.03, .06, 0); rifle.scale.setScalar(.8);
  rifle.traverse(m => { if (m.isMesh) { m.castShadow = false; m.receiveShadow = false; } });
  const fogo = new THREE.Sprite(new THREE.SpriteMaterial({map: TEX.fogonazo(), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true})); fogo.scale.setScalar(.35); fogo.visible = false; BOCA.add(fogo);
  const luzFogo = new THREE.PointLight(0xffb060, 0, 6, 2); BOCA.add(luzFogo);

  /* ---------- partículas, trazadoras, casquillos y manchas de pintura ---------- */
  const PART = [];
  const geoHoja = new THREE.PlaneGeometry(.09, .05), matHoja = new THREE.MeshStandardMaterial({color: 0x3f7a2a, side: THREE.DoubleSide, roughness: .8}), matTrozo = M(0xc9a27a), matPolvo = new THREE.SpriteMaterial({map: TEX.punto('rgba(235,225,205,.9)'), transparent: true, depthWrite: false});
  const matEstr = new THREE.SpriteMaterial({map: TEX.estrella(), transparent: true, depthWrite: false}), matPint = new THREE.SpriteMaterial({map: TEX.pintura(), transparent: true, depthWrite: false});
  const particula = (obj, pos, vel, vida, gir = 0, grav = -9.8) => { obj.position.copy(pos); scene.add(obj); PART.push({obj, vel, vida, v0: vida, gir, grav}); };
  const estallido = (pos, tipo) => {
    for (let i = 0; i < 6; i++) { const s = new THREE.Sprite(matPolvo.clone()); s.scale.setScalar(.3); particula(s, pos, new THREE.Vector3(azar(-.6, .6), azar(.2, 1.2), azar(-.6, .6)), azar(.6, 1.1), 0, .5); s.userData.crece = 1.5; }
    if (tipo === 'planta') for (let i = 0; i < 14; i++) particula(new THREE.Mesh(geoHoja, matHoja), pos, new THREE.Vector3(azar(-1.5, 1.5), azar(.5, 2.5), azar(-1.5, 1.5)), azar(1.2, 2.2), 8, -2.2);
    else for (let i = 0; i < 8; i++) particula(new THREE.Mesh(new THREE.BoxGeometry(.03, .02, .03), tipo === 'madera' ? M(0x9c6c3f) : matTrozo), pos, new THREE.Vector3(azar(-2, 2), azar(1, 3), azar(-2, 2)), 1.2, 12);
    const m = new THREE.Sprite(matPint); m.position.copy(pos); m.scale.setScalar(.28); m.renderOrder = 2; scene.add(m); MANCHAS.push(m); if (MANCHAS.length > 25) scene.remove(MANCHAS.shift()); };
  const MANCHAS = [];
  const trazadora = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, 2.6, 6), new THREE.MeshBasicMaterial({color: 0xfff0b0, transparent: true, opacity: .75, blending: THREE.AdditiveBlending, depthWrite: false}));
  trazadora.geometry.rotateX(Math.PI / 2); trazadora.visible = false; scene.add(trazadora);
  const casquillo = () => { const c = new THREE.Mesh(new THREE.CylinderGeometry(.0065, .0065, .055, 10), M(0xc9a043, {metalness: 1, roughness: .25})); c.rotation.z = Math.PI / 2;
    c.position.set(.035, .04, .05); rifle.add(c); CASQ.push({c, v: new THREE.Vector3(azar(.9, 1.3), azar(.9, 1.4), azar(.1, .3)), t: 0}); };
  const CASQ = [];

  /* ---------- estado de la partida ---------- */
  let nivel = 0, puntos = 0, balas = 0, tiempo = 0, viento = 0, fase = 'portada', faseT = 0, reloj = 0;
  let enMira = 0, quiereMira = false, zoom = 6, aliento = 1, aguanta = false, jadeo = 0, retro = 0, cerrojoT = 0, bala = null, golpe = 0, ultimaGaviota = 0, visible = true, aciertos = [];
  const P = () => NIV[nivel];
  const pon = (id, v) => { const e = $(id); if (e) e.textContent = v; };
  const datos = () => { pon('#fr-d-r', `${nivel + 1}/5`); pon('#fr-d-t', fase === 'juego' ? Math.ceil(tiempo) : '--'); pon('#fr-d-p', puntos); pon('#fr-d-b', balas);
    pon('#fr-d-v', viento ? `${viento > 0 ? '→' : '←'} ${Math.abs(viento)}` : '0'); pon('#fr-d-m', record());
    pon('#fr-info', `🎯 Ronda ${nivel + 1}/5 · ${P().t.split('·')[1] || ''} · Puntos ${puntos}`); $('#fr-al').style.width = Math.round(aliento * 100) + '%'; };
  let avisoFin = 0; const aviso = (txt, seg = 1.8, sub = '') => { avisoEl.innerHTML = txt + (sub ? `<small>${sub}</small>` : ''); avisoEl.classList.add('on'); avisoFin = reloj + seg; };
  const activaEscondites = () => COL.forEach(c => { c.obj.visible = c.nivel <= nivel + 1; });
  const empiezaRonda = () => { const p = P(); balas = p.balas; tiempo = p.tiempo; viento = p.viento ? p.viento * (Math.random() < .5 ? -1 : 1) : 0; activaEscondites();
    // Toni sale de un sitio al azar y va a esconderse
    T.boca && T.boca.remove(); T.boca = null; accesorios.flot.visible = true; accesorios.gorro && (accesorios.gorro.visible = true); ESTR.forEach(s => s.visible = false);
    const c0 = elige(escondites()); const p0 = puntoAsomo(c0); T.g.position.set(p0.x, 0, p0.z); T.y = T.yObj = 0; T.presion = 0; T.cub = c0;
    T.modo = 'asomado'; T.t = 2.2; T.gesto = 'claphands_01'; T.mira = 'cam';
    fase = 'cuenta'; faseT = 2.4; aviso(p.t.split('·')[0], 2.3, p.t.split('·')[1] || ''); habla(nivel ? '¡Esta vez no me pillas!' : '¡A que no me pillas!', 2.3); datos(); };
  const nueva = () => { nivel = 0; puntos = 0; aciertos = []; capa.style.display = 'none'; SON.ctx(); SON.ambiente(true); empiezaRonda(); };
  const finRonda = (pillado, extra = {}) => { fase = 'pausa'; faseT = pillado ? 3.4 : 2.8; quiereMira = false;
    if (pillado) { const pts = 500 + nivel * 150 + Math.round(tiempo * 10) + balas * 60 + (extra.cabeza ? 300 : 0); puntos += pts; aciertos.push(pts);
      aviso('¡PILLADO!', 3, `+${pts} puntos${extra.cabeza ? ' · ¡Sombrero fuera! +300' : ''}`); }
    else { aciertos.push(0); aviso(extra.motivo || '¡SE TE HA ESCAPADO!', 2.6, 'Toni se ríe desde su escondite'); habla('¡Hasta luego, Lucas!', 2.4); T.modo = 'burla'; T.gesto = 'dancing_cool'; T.t = 9; }
    datos(); };
  const terminar = () => { fase = 'fin'; SON.ambiente(false); const r = record(), nuevoR = puntos > r; if (nuevoR) guarda('franco_record', puntos);
    const est = puntos >= 6000 ? 3 : puntos >= 3500 ? 2 : puntos >= 1200 ? 1 : 0;
    capa.style.display = 'flex'; document.exitPointerLock && document.pointerLockElement === cv && document.exitPointerLock();
    capa.innerHTML = `<h3>Fin de la <em>cacería</em></h3><p style="font:clamp(24px,4vw,40px)/1 'Bebas Neue',Impact,sans-serif;letter-spacing:.05em">${puntos} puntos ${'⭐'.repeat(est)}${'☆'.repeat(3 - est)}</p>
      <p>${aciertos.map((a, i) => `Ronda ${i + 1}: ${a ? a + ' pts' : '❌'}`).join(' · ')}</p><p>${nuevoR ? '🏆 ¡NUEVO RÉCORD!' : `🏆 Récord: ${Math.max(r, puntos)}`}</p>
      <div><button class="btn pri" id="fr-otra2">↺ Volver a jugar</button> <a class="btn sec" target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text=${encodeURIComponent(`He pillado al turista con ${puntos} puntos en el francotirador de WolfStreet97 🎯🐺 ¿Me superas?`)}&url=${encodeURIComponent('https://wolfstreet97-gta.pages.dev/#minijuegos')}">Compartir</a></div>`;
    $('#fr-otra2').onclick = nueva; datos(); };
  const portada = () => { fase = 'portada'; capa.style.display = 'flex';
    capa.innerHTML = `<h3>Franco<em>tirador</em></h3><p class="fr-corto">Pilla a Toni, el turista, antes de que se esconda. 5 rondas, cada vez más difíciles.</p><p class="fr-largo">Toni, el turista más escurridizo de la costa, se esconde entre plantas, setos y cajas en la terraza del hotel de enfrente. Apunta con la mira, aguanta la respiración y píllale antes de que acabe el tiempo. 5 rondas, cada vez más difíciles: más rápido, más escondites y viento.</p>
      <p class="fr-teclas">${tactil ? '📱 Arrastra para apuntar · 🔭 mira · 🫁 aguantar el aire · 🎯 disparar' : '🖱️ Ratón para apuntar · clic derecho mantenido = mira · rueda = zoom · clic = disparar · Mayús = aguantar el aire'}</p>
      <div><button class="btn pri" id="fr-empezar">🎯 Empezar</button></div><p class="fr-teclas">🏆 Tu récord: ${record()} puntos</p>${fallos.length ? `<p class="fr-teclas">⚠️ Algunos adornos no han cargado (${fallos.length}), pero se puede jugar.</p>` : ''}`;
    $('#fr-empezar').onclick = () => { nueva(); if (!tactil) bloquea(); }; T.modo = 'burla'; T.gesto = 'take_picture'; T.t = 999; T.g.position.set(1, 0, -64); };
  $('#fr-otra').onclick = () => { if (fase === 'portada') return; nueva(); };

  /* ---------- disparo y balística ---------- */
  const VEL_BALA = 330, dir = new THREE.Vector3(), tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3(), rayo = new THREE.Ray();
  const ESFERAS = [['Bip01_Head', .17, 'cabeza'], ['Bip01_Neck', .12, 'cuerpo'], ['Bip01_Spine2', .27, 'cuerpo'], ['Bip01_Spine', .25, 'cuerpo'], ['Bip01_Pelvis', .24, 'cuerpo'],
    ['Bip01_L_Thigh', .14, 'cuerpo'], ['Bip01_R_Thigh', .14, 'cuerpo'], ['Bip01_L_Calf', .12, 'cuerpo'], ['Bip01_R_Calf', .12, 'cuerpo'], ['Bip01_L_UpperArm', .1, 'cuerpo'], ['Bip01_R_UpperArm', .1, 'cuerpo']];
  const disparar = () => {
    if (fase !== 'juego' || cerrojoT > 0 || bala) return; if (balas <= 0) { SON.zoom(); aviso('SIN BALAS', 1); return; }
    SON.ctx(); balas--; SON.disparo(); retro = 1; golpe = .09;
    camara.updateMatrixWorld(); camara.getWorldDirection(dir);
    if (enMira < .6) { dir.x += azar(-.025, .025); dir.y += azar(-.02, .02); dir.normalize(); }     // sin mira, la bala se abre
    bala = {p: camara.position.clone().addScaledVector(dir, .5), v: dir.clone().multiplyScalar(VEL_BALA), t: 0, minD: 99};
    fogo.visible = true; fogo.material.rotation = Math.random() * 6; luzFogo.intensity = 30; setTimeout(() => { fogo.visible = false; luzFogo.intensity = 0; }, 60);
    cerrojoT = 1.15; datos(); };
  const impacto = (punto, col) => { estallido(punto, col.tipo); col.wob = 1; ({planta: SON.hojas, madera: SON.madera}[col.tipo] || SON.maceta)(); };
  const pasoBala = dt => { if (!bala) return;
    const n = 4; for (let k = 0; k < n; k++) { const h = dt / n, p0 = bala.p.clone();
      bala.v.y -= 9.8 * h; bala.v.x += viento * 2.2 * h; bala.p.addScaledVector(bala.v, h); bala.t += h;
      const seg = tmp.subVectors(bala.p, p0), L = seg.length(); rayo.set(p0, seg.clone().normalize());
      // ¿Toni?
      if (T.modo !== 'pillado') for (const [nb, r, zona] of ESFERAS) { const b = T.huesos[nb]; if (!b) continue; b.getWorldPosition(tmp2);
        const t = Math.max(0, Math.min(L, tmp2.clone().sub(p0).dot(rayo.direction))), d = p0.clone().addScaledVector(rayo.direction, t).distanceTo(tmp2);
        bala.minD = Math.min(bala.minD, d);
        // ¿algo delante tapa a Toni?
        if (d < r) { let tapa = false; for (const c of COL) { if (!c.obj.visible) continue; const q = rayo.intersectBox(c.box, tmp.clone()); if (q && q.distanceTo(p0) < t) { tapa = c; break; } }
          if (!tapa) { pillado(p0.clone().addScaledVector(rayo.direction, t), zona === 'cabeza'); bala = null; trazadora.visible = false; return; } } }
      for (const c of COL) { if (!c.obj.visible) continue; const q = rayo.intersectBox(c.box, new THREE.Vector3()); if (q && q.distanceTo(p0) <= L) {
          const tipo = c.tipo === 'planta' && q.y < c.potH ? (c.obj.userData.maceta || 'maceta') : c.tipo; impacto(q, {...c, tipo}); c.wob = 1; fallo('choca ' + tipo); return; } }
      if (bala.p.y < 0 && bala.p.z < TZ0 && bala.p.z > TZ1 && bala.p.x > TX0 && bala.p.x < TX1) { const q = bala.p.clone(); q.y = .02; estallido(q, 'suelo'); SON.suelo(); fallo('suelo'); return; }
      if (bala.t > 1.5 || bala.p.y < -46) { fallo('lejos'); return; } }
    trazadora.visible = enMira > .5 || true; trazadora.position.copy(bala.p).addScaledVector(bala.v, -.004); trazadora.lookAt(tmp.copy(bala.p).add(bala.v)); };
  const fallo = causa => { const d = bala ? bala.minD : 99; if (window.__franco) window.__franco.ultimo = {causa, d}; bala = null; trazadora.visible = false;
    if (d < 1.4 && T.modo !== 'pillado') { habla(elige(FRASES.casi), 1.6); huye(true); SON.silbido(); }
    else if (Math.random() < .5 && T.modo !== 'ir') { habla(elige(FRASES.burla), 1.8); }
    if (balas <= 0 && fase === 'juego') setTimeout(() => { if (fase === 'juego' && !bala) finRonda(false, {motivo: '¡SIN BALAS!'}); }, 700); };
  const pillado = (punto, cabeza) => { T.modo = 'pillado'; T.ruta = []; SON.pillado(); habla(elige(FRASES.pillado), 3); estallido(punto, 'toni');
    // sale volando el flotador (y el gorro si le das en la cabeza)
    const suelta = (obj, v) => { if (!obj || !obj.visible) return; const m = obj.clone(true); obj.getWorldPosition(m.position); obj.getWorldQuaternion(m.quaternion); m.scale.setScalar(obj === accesorios.flot ? .95 : 1);
      m.traverse(x => x.castShadow = true); obj.visible = false; scene.add(m); VUELAN.push({m, v, w: new THREE.Vector3(azar(-6, 6), azar(-6, 6), azar(-6, 6))}); };
    suelta(accesorios.flot, new THREE.Vector3(azar(-2, 2), azar(5, 7), azar(1, 3)));
    if (cabeza) suelta(accesorios.gorro, new THREE.Vector3(azar(-1, 1), azar(4, 6), azar(-1, 1)));
    ESTR.forEach(s => s.visible = true); finRonda(true, {cabeza}); };
  const VUELAN = [];
  const ESTR = Array.from({length: 5}, () => { const s = new THREE.Sprite(matEstr); s.scale.setScalar(.16); s.visible = false; scene.add(s); return s; });

  /* ---------- controles ---------- */
  const SENS = .0022;
  const mueve = (dx, dy) => { const k = SENS * (camara.fov / FOV); yaw = Math.max(-.5, Math.min(.5, yaw - dx * k)); pitch = Math.max(-.32, Math.min(.16, pitch - dy * k)); };
  const bloquea = () => { try { const r = cv.requestPointerLock && cv.requestPointerLock(); r && r.catch && r.catch(() => {}); } catch(e){} };
  let arrastre = null;
  const onMove = e => { if (fase === 'portada' || fase === 'fin') return;
    if (document.pointerLockElement === cv) mueve(e.movementX || 0, e.movementY || 0);
    else if (arrastre) { mueve(e.clientX - arrastre.x, e.clientY - arrastre.y); arrastre.m += Math.abs(e.clientX - arrastre.x) + Math.abs(e.clientY - arrastre.y); arrastre.x = e.clientX; arrastre.y = e.clientY; } };
  cv.addEventListener('contextmenu', e => e.preventDefault()); hudC.addEventListener('contextmenu', e => e.preventDefault());
  const objetivo = campo;
  objetivo.addEventListener('mousedown', e => { if (e.target.closest('button') || fase === 'portada' || fase === 'fin') return; SON.ctx(); e.preventDefault();
    if (e.button === 2) { quiereMira = true; if (!enMira) SON.zoom(); return; }
    if (e.button !== 0) return;
    if (document.pointerLockElement === cv) disparar(); else { arrastre = {x: e.clientX, y: e.clientY, m: 0, t: performance.now()}; if (!tactil) bloquea(); } });
  const onUp = e => { if (e.button === 2) quiereMira = false;
    if (e.button === 0 && arrastre) { if (arrastre.m < 6 && performance.now() - arrastre.t < 350) disparar(); arrastre = null; } };
  addEventListener('mousemove', onMove); addEventListener('mouseup', onUp);
  objetivo.addEventListener('wheel', e => { if (enMira > .5) { e.preventDefault(); zoom = Math.max(3, Math.min(10, zoom - Math.sign(e.deltaY))); SON.zoom(); } }, {passive: false});
  const onKey = (e, abajo) => { if (fase !== 'juego' && fase !== 'cuenta' && fase !== 'pausa') return;
    if (e.key === 'Shift') { if (abajo && !aguanta && enMira > .5 && jadeo <= 0 && aliento > .1) { aguanta = true; SON.aire(true); } if (!abajo && aguanta) { aguanta = false; SON.aire(false); } }
    if (document.pointerLockElement === cv && (e.code === 'Space') ) { e.preventDefault(); if (abajo) disparar(); } };
  const kd = e => onKey(e, true), ku = e => onKey(e, false); addEventListener('keydown', kd); addEventListener('keyup', ku);
  // táctil: arrastrar para apuntar
  let toque = null;
  cv.addEventListener('touchstart', e => { SON.ctx(); const t = e.changedTouches[0]; toque = {id: t.identifier, x: t.clientX, y: t.clientY}; e.preventDefault(); }, {passive: false});
  cv.addEventListener('touchmove', e => { for (const t of e.changedTouches) if (toque && t.identifier === toque.id) { mueve((t.clientX - toque.x) * 1.4, (t.clientY - toque.y) * 1.4); toque.x = t.clientX; toque.y = t.clientY; } e.preventDefault(); }, {passive: false});
  cv.addEventListener('touchend', e => { toque = null; }, {passive: true});
  const boton = (id, abajo, arriba) => { const b = $(id); b.addEventListener('touchstart', e => { e.preventDefault(); e.stopPropagation(); SON.ctx(); abajo(b); }, {passive: false});
    b.addEventListener('touchend', e => { e.preventDefault(); arriba && arriba(b); }, {passive: false}); b.addEventListener('mousedown', e => { e.stopPropagation(); e.preventDefault(); SON.ctx(); abajo(b); });
    b.addEventListener('mouseup', e => { e.stopPropagation(); arriba && arriba(b); }); };
  boton('#fr-t-mira', b => { quiereMira = !quiereMira; b.classList.toggle('on', quiereMira); if (quiereMira) SON.zoom(); });
  boton('#fr-t-fuego', () => disparar());
  boton('#fr-t-aire', b => { if (enMira > .5 && jadeo <= 0 && aliento > .1) { aguanta = true; b.classList.add('on'); SON.aire(true); } }, b => { if (aguanta) SON.aire(false); aguanta = false; b.classList.remove('on'); });
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; }, {threshold: .05}); io.observe(campo);

  /* ---------- HUD: mira telescópica, retícula, viento ---------- */
  const pintaHUD = () => { const w = campo.clientWidth, h = campo.clientHeight; hud.clearRect(0, 0, w, h); const cx = w / 2, cy = h / 2;
    if (enMira > .02) { const R = Math.min(w, h) * (.36 + .1 * enMira), a = Math.min(1, enMira * 1.4);
      hud.save(); hud.globalAlpha = a; hud.fillStyle = '#000'; hud.beginPath(); hud.rect(0, 0, w, h); hud.arc(cx, cy, R, 0, Math.PI * 2, true); hud.fill();
      const v = hud.createRadialGradient(cx, cy, R * .72, cx, cy, R); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(.85, 'rgba(0,0,0,.45)'); v.addColorStop(1, 'rgba(0,0,0,.95)'); hud.fillStyle = v; hud.beginPath(); hud.arc(cx, cy, R + 1, 0, 7); hud.fill();
      const tinte = hud.createRadialGradient(cx - R * .3, cy - R * .35, 0, cx, cy, R); tinte.addColorStop(0, 'rgba(180,230,255,.07)'); tinte.addColorStop(1, 'rgba(40,80,140,.10)'); hud.fillStyle = tinte; hud.beginPath(); hud.arc(cx, cy, R, 0, 7); hud.fill();
      hud.strokeStyle = 'rgba(255,255,255,.08)'; hud.lineWidth = 3; hud.beginPath(); hud.arc(cx, cy, R * .93, Math.PI * 1.1, Math.PI * 1.45); hud.stroke();
      // retícula de puntos (mil-dot)
      hud.strokeStyle = '#050505'; hud.fillStyle = '#050505'; hud.lineWidth = 1.2; hud.beginPath(); hud.moveTo(cx - R, cy); hud.lineTo(cx + R, cy); hud.moveTo(cx, cy - R); hud.lineTo(cx, cy + R); hud.stroke();
      hud.lineWidth = 5; hud.beginPath(); [[-1, 0], [1, 0], [0, 1], [0, -1]].forEach(([x, y]) => { hud.moveTo(cx + x * R, cy + y * R); hud.lineTo(cx + x * R * .42, cy + y * R * .42); }); hud.stroke();
      const paso = R * .07; for (let i = -5; i <= 5; i++) { if (!i) continue; hud.beginPath(); hud.arc(cx + i * paso, cy, 2.1, 0, 7); hud.fill(); hud.beginPath(); hud.arc(cx, cy + i * paso, 2.1, 0, 7); hud.fill(); }
      hud.fillStyle = '#ff2a4a'; hud.beginPath(); hud.arc(cx, cy, 1.8, 0, 7); hud.fill();
      hud.font = "15px 'Bebas Neue', Impact, sans-serif"; hud.fillStyle = 'rgba(255,255,255,.85)'; hud.textAlign = 'center';
      hud.fillText(`${zoom}X`, cx + R * .72, cy + R * .72); if (viento) hud.fillText(`VIENTO ${viento > 0 ? '→' : '←'} ${Math.abs(viento)}`, cx, cy - R * .78);
      hud.restore(); }
    else { hud.strokeStyle = 'rgba(0,0,0,.55)'; hud.lineWidth = 4; const g = 6, l = 9; hud.beginPath(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([x, y]) => { hud.moveTo(cx + x * g, cy + y * g); hud.lineTo(cx + x * (g + l), cy + y * (g + l)); }); hud.stroke();
      hud.strokeStyle = '#fff'; hud.lineWidth = 2; hud.stroke(); hud.fillStyle = '#fff'; hud.beginPath(); hud.arc(cx, cy, 1.5, 0, 7); hud.fill(); }
    if (golpe > 0) { hud.fillStyle = `rgba(255,230,180,${golpe * 2.5})`; hud.fillRect(0, 0, w, h); }
    // tiempo y balas dentro del campo (para el móvil)
    if (fase === 'juego' || fase === 'pausa') { hud.font = "20px 'Bebas Neue', Impact, sans-serif"; hud.textAlign = 'left'; hud.fillStyle = tiempo < 10 ? '#ff6b8a' : '#fff'; hud.shadowColor = '#000'; hud.shadowBlur = 4;
      hud.fillText(`⏱ ${Math.ceil(tiempo)}   •   ${'▮'.repeat(balas)}${'▯'.repeat(Math.max(0, P().balas - balas))}   •   ${puntos} PTS`, 12, 24);
      if (enMira > .5 && !tactil) { hud.textAlign = 'right'; hud.fillText(aguanta ? 'AGUANTANDO EL AIRE…' : jadeo > 0 ? '¡SIN AIRE!' : 'MAYÚS: AGUANTA EL AIRE', w - 12, h - 14); }
      hud.shadowBlur = 0; } };

  /* ---------- bucle ---------- */
  const reloj3 = new THREE.Clock(); let raf = 0;
  const v3 = new THREE.Vector3(), fwd = new THREE.Vector3();
  const bucle = () => {
    if (!document.body.contains(cv)) return limpia();
    raf = requestAnimationFrame(bucle);
    const dt = Math.min(.05, reloj3.getDelta()); reloj += dt;
    if (!visible) return;
    // fases
    if (fase === 'cuenta') { faseT -= dt; if (faseT <= 0) { fase = 'juego'; aviso('¡YA!', .8); } }
    else if (fase === 'juego') { tiempo -= dt; if (tiempo <= 0) { tiempo = 0; finRonda(false); } }
    else if (fase === 'pausa') { faseT -= dt; if (faseT <= 0) { if (nivel < NIV.length - 1) { nivel++; empiezaRonda(); } else terminar(); } }
    if (reloj > avisoFin) avisoEl.classList.remove('on');
    // mira, aliento y balanceo
    const ciclando = cerrojoT > 0 && cerrojoT < .95;
    const objMira = quiereMira && !ciclando && fase !== 'portada' && fase !== 'fin' ? 1 : 0; enMira += (objMira - enMira) * Math.min(1, dt * 11);
    if (Math.abs(enMira - objMira) < .01) enMira = objMira;
    if (aguanta) { aliento -= dt / 4.5; if (aliento <= 0 || enMira < .5) { aliento = Math.max(0, aliento); if (aliento <= 0) { jadeo = 2.6; SON.aire(false); } aguanta = false; $('#fr-t-aire').classList.remove('on'); } }
    else { aliento = Math.min(1, aliento + dt / 3.2); } jadeo -= dt;
    const fovObj = FOV / (1 + (zoom - 1) * enMira); if (Math.abs(camara.fov - fovObj) > .01) { camara.fov = fovObj; camara.updateProjectionMatrix(); }
    const sw = (enMira > .5 ? .0042 : .0016) * (P() ? P().sway : 1) * (aguanta ? .12 : jadeo > 0 ? 2.3 : 1);
    const sy = sw * (Math.sin(reloj * .8) * .6 + Math.sin(reloj * 1.9 + 1.3) * .25 + Math.sin(reloj * 3.7) * .08), sp = sw * (Math.sin(reloj * 1.1 + .5) * .5 + Math.sin(reloj * .45) * .35 + Math.sin(reloj * 2.9) * .08);
    retro = Math.max(0, retro - dt * 3.2); const kick = Math.sin(Math.min(1, retro) * Math.PI) * .03 * (retro > .5 ? 1 : retro * 2);
    camara.rotation.y = BASE_YAW + yaw + sy; camara.rotation.x = BASE_PITCH + pitch + sp + kick; camara.rotation.z = Math.sin(retro * 9) * .004 * retro;
    golpe = Math.max(0, golpe - dt);
    // cerrojo: el rifle se inclina, el cerrojo va atrás y sale el casquillo
    rifle.visible = enMira < .35;
    if (cerrojoT > 0) { const prev = cerrojoT; cerrojoT -= dt; const t = 1.15 - cerrojoT;
      if (prev > .85 && cerrojoT <= .85) SON.cerrojo(); if (prev > .6 && cerrojoT <= .6) casquillo();
      const fase2 = Math.max(0, Math.min(1, (t - .25) / .7)), ang = Math.sin(fase2 * Math.PI);
      rifle.rotation.z = ang * .35; cerrojo.position.z = .06 + Math.sin(Math.min(1, fase2 * 1.2) * Math.PI) * .07; cerrojo.rotation.z = ang * .9; }
    else { rifle.rotation.z *= .8; cerrojo.position.z = .06; cerrojo.rotation.z = 0; }
    rifle.position.set(RIFLE_POS.x + sy * 3, RIFLE_POS.y + sp * 3 - kick * .6 + Math.sin(reloj * 1.6) * .002, RIFLE_POS.z + kick * 2.2);
    CASQ.forEach(o => { o.t += dt; o.v.y -= 6 * dt; o.c.position.addScaledVector(o.v, dt * .6); o.c.rotation.x += dt * 25; o.c.rotation.y += dt * 17; if (o.t > 1) { rifle.remove(o.c); o.dead = 1; } });
    for (let i = CASQ.length - 1; i >= 0; i--) if (CASQ[i].dead) CASQ.splice(i, 1);
    // Toni: ¿le estás apuntando? (si le miras mucho rato, se asusta y cambia de escondite)
    if (fase === 'juego') { const b = T.huesos['Bip01_Spine2'] || T.huesos['Bip01_Pelvis']; if (b) { b.getWorldPosition(v3); camara.getWorldDirection(fwd);
        const ang = fwd.angleTo(v3.sub(camara.position)); if (enMira > .5 && ang < .03 && T.modo !== 'ir' && T.modo !== 'pillado') { T.presion += dt; if (T.presion > P().pac) huye(true); } else T.presion = Math.max(0, T.presion - dt * .5); } }
    if (fase === 'juego' || fase === 'cuenta' || fase === 'pausa' || fase === 'portada') actualizaToni(dt); else T.mixer.update(dt);
    pasoBala(dt);
    // partículas y objetos que vuelan
    for (let i = PART.length - 1; i >= 0; i--) { const p = PART[i]; p.vida -= dt; p.vel.y += p.grav * dt; p.obj.position.addScaledVector(p.vel, dt); if (p.gir) { p.obj.rotation.x += p.gir * dt; p.obj.rotation.y += p.gir * .7 * dt; p.vel.multiplyScalar(.985); }
      if (p.obj.userData.crece) { p.obj.scale.multiplyScalar(1 + dt * p.obj.userData.crece); p.obj.material.opacity = Math.max(0, p.vida / p.v0) * .8; }
      if (p.obj.position.y < .01 && p.grav < 0) { p.obj.position.y = .01; p.vel.set(0, 0, 0); p.gir = 0; }
      if (p.vida <= 0) { scene.remove(p.obj); PART.splice(i, 1); } }
    VUELAN.forEach(o => { if (o.quieto) return; o.v.y -= 9.8 * dt; o.m.position.addScaledVector(o.v, dt); o.m.rotation.x += o.w.x * dt; o.m.rotation.y += o.w.y * dt; o.m.rotation.z += o.w.z * dt;
      if (o.m.position.y < .15) { o.m.position.y = .15; if (Math.abs(o.v.y) > 1.5) { o.v.y *= -.45; o.v.x *= .6; o.v.z *= .6; o.w.multiplyScalar(.5); } else o.quieto = 1; } });
    if (VUELAN.length && fase === 'cuenta') { VUELAN.forEach(o => scene.remove(o.m)); VUELAN.length = 0; }
    // estrellitas alrededor de la cabeza
    if (T.modo === 'pillado' && cabeza) { cabeza.getWorldPosition(v3); ESTR.forEach((s, i) => { const a = reloj * 4 + i / 5 * Math.PI * 2; s.position.set(v3.x + Math.cos(a) * .32, v3.y + .28 + Math.sin(reloj * 6 + i) * .04, v3.z + Math.sin(a) * .32); }); }
    // los escondites tiemblan con los impactos, las palmeras y la bandera se mueven con el viento
    COL.forEach(c => { if (c.wob > .001) { c.wob *= Math.pow(.02, dt); c.obj.rotation.z = Math.sin(reloj * 26) * .06 * c.wob; c.obj.rotation.x = Math.cos(reloj * 21) * .04 * c.wob; } else if (c.wob) { c.wob = 0; c.obj.rotation.z = c.obj.rotation.x = 0; } });
    const vv = Math.abs(viento);
    PALMAS.forEach(p => { p.copa.rotation.z = Math.sin(reloj * (1 + vv * .15) + p.f) * (.03 + vv * .012); p.copa.rotation.x = Math.cos(reloj * .8 + p.f) * .02; });
    { const pa = bandera.geometry.attributes.position, s = viento >= 0 ? 1 : -1; for (let i = 0; i < pa.count; i++) { const x = banderaBase[i * 3], y = banderaBase[i * 3 + 1], k = x / 1.4;
        const caida = vv < .5 ? 1 : Math.max(0, 1 - vv / 4);
        pa.setXYZ(i, s * x * (1 - caida * .75), y - caida * k * .9, Math.sin(reloj * (3 + vv) - x * 4) * .12 * k * (vv ? 1 : .3)); } pa.needsUpdate = true; }
    flotPis.position.y = .08 + Math.sin(reloj * 1.3) * .03; flotPis.rotation.y += dt * .08;
    // bocadillo de Toni
    if (T.boca) { if (reloj > T.bocaFin) { T.boca.remove(); T.boca = null; } else { (cabeza || T.g).getWorldPosition(v3); v3.y += .45; v3.project(camara);
        const vis = v3.z < 1 && Math.abs(v3.x) < 1.1 && Math.abs(v3.y) < 1.1; T.boca.style.opacity = vis ? 1 : 0; T.boca.style.left = (v3.x * .5 + .5) * campo.clientWidth + 'px'; T.boca.style.top = (-v3.y * .5 + .5) * campo.clientHeight + 'px'; } }
    if (reloj - ultimaGaviota > 9 && fase === 'juego') { ultimaGaviota = reloj + Math.random() * 8; SON.gaviota(); }
    if (fase === 'juego') { $('#fr-al').style.width = Math.round(aliento * 100) + '%'; pon('#fr-d-t', Math.ceil(tiempo)); }
    renderer.render(scene, camara); pintaHUD(); };

  const limpia = () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); removeEventListener('mousemove', onMove); removeEventListener('mouseup', onUp); removeEventListener('keydown', kd); removeEventListener('keyup', ku);
    if (document.pointerLockElement === cv) document.exitPointerLock(); SON.cerrar();
    scene.traverse(o => { if (o.geometry) o.geometry.dispose(); [].concat(o.material || []).forEach(m => { m.map && m.map.dispose(); m.dispose(); }); });
    renderer.dispose(); try { renderer.forceContextLoss(); } catch(e){} delete window.__franco; };
  Object.assign(window.__franco, {nueva, disparar, mueve, estado: () => ({fase, nivel, puntos, balas, tiempo, modo: T.modo, enMira, aliento, viento}), set: o => { if ('mira' in o) quiereMira = o.mira; if ('yaw' in o) yaw = o.yaw; if ('pitch' in o) pitch = o.pitch; if ('zoom' in o) zoom = o.zoom; if ('aguanta' in o) aguanta = o.aguanta; if ('tiempo' in o) tiempo = o.tiempo; }, apuntaA: (x, y, z) => {
    const d = new THREE.Vector3(x, y, z).sub(camara.position); yaw = Math.atan2(-d.x, -d.z) - BASE_YAW; pitch = Math.atan2(d.y, Math.hypot(d.x, d.z)) - BASE_PITCH; }, renderer});
  portada(); datos(); bucle();
}

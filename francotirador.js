/* ===== FRANCOTIRADOR 3D · «PILLA A TREVOR» · versión 2 (9-12-2026) =====
   Wolf, 7-12: «un minijuego divertido en 3D hiperrealista… eres un francotirador con su típica mira… y debes disparar
   a un personaje divertido que se esconde detrás de objetos».
   Versión 2 (la 1 le bloqueó el portátil):
   - NADA de capturar el ratón (requestPointerLock): se apunta con el ratón normal dentro del lienzo.
   - «✕ Salir» siempre visible y Esc para salir en cualquier momento (también mientras carga). Al salir se para todo:
     el bucle, el sonido, la voz y el 3D (se libera la memoria de la tarjeta gráfica).
   - No se descarga nada pesado hasta pulsar «Empezar». Calidad automática: empieza en baja en gráficas integradas,
     mide los fps y baja sola si van por debajo de 40. Tope de 60 fps y pausa total con la pestaña oculta.
   - Escenario: un puerto deportivo de una ciudad tropical al atardecer (contenedores, yates, grúas, almacenes, palmeras),
     casi todo hecho con código; plantas de Poly Haven (CC0); cielo CC0 de Poly Haven retocado con los colores de Vice City.
   - Trevor: persona 3D de Microsoft Rocketbox (MIT) con movimientos grabados de verdad; las burlas (lengua, orejas,
     calzoncillos de corazones) se hacen con código sobre sus huesos. Siempre con ropa: nada de desnudos.
   - Munición de pintura: nada de sangre. Sonidos hechos con WebAudio; la voz de Trevor, con la voz del navegador.
   Ficha: notas/Minijuegos - Francotirador 3D (ficha).md */

const RUTA = 'img/minijuegos/franco/';
const CDN = 'https://esm.sh/three@0.160.0';
let THREE = null, GLTFLoader, FBXLoader, mergeGeometries;
const cargaMotor = async () => { if (THREE) return;
  const [t, g, f, u] = await Promise.all([import(CDN), import(CDN + '/examples/jsm/loaders/GLTFLoader.js'), import(CDN + '/examples/jsm/loaders/FBXLoader.js'), import(CDN + '/examples/jsm/utils/BufferGeometryUtils.js')]);
  THREE = t; GLTFLoader = g.GLTFLoader; FBXLoader = f.FBXLoader; mergeGeometries = u.mergeGeometries; };

const NIV = [
  {t: 'Ronda 1 · Atardecer en el muelle', vel: 1.00, tiempo: 60, reserva: 30, viento: 0,   sway: 1.00, pac: 3.2, exp: [2.6, 4.0]},
  {t: 'Ronda 2 · Trevor se espabila',       vel: 1.15, tiempo: 55, reserva: 30, viento: 0,   sway: 1.10, pac: 2.6, exp: [2.0, 3.2]},
  {t: 'Ronda 3 · Brisa del mar',          vel: 1.30, tiempo: 50, reserva: 25, viento: 2.5, sway: 1.20, pac: 2.0, exp: [1.6, 2.6]},
  {t: 'Ronda 4 · Viento de levante',      vel: 1.45, tiempo: 45, reserva: 25, viento: 4,   sway: 1.30, pac: 1.6, exp: [1.3, 2.1]},
  {t: 'Ronda 5 · Turista ninja',          vel: 1.60, tiempo: 40, reserva: 20, viento: 5.5, sway: 1.45, pac: 1.2, exp: [1.0, 1.7]}];
const CARGADOR = 5;
/* Frases de Trevor por situación: gamberras y vaciladoras, pero siempre de risa.
   Sin tacos fuertes, sin nada de odio (raza, sexo, orientación, discapacidad) y sin nada sexual. */
const FRASES = {
  lejos: ['¡Manco!', '¡Pringao!', '¡Paquete!', '¡Ni con GPS me das!', '¡Mi abuela con gafas te da mil vueltas!', '¿Eso es una mira o un colador?', '¡Apuntas peor que un pato mareado!',
    '¡Has dado a las gaviotas, enhorabuena!', '¡Que estoy aquí, despistado!', '¡Frío, frío, congelado!', '¡Ese tiro iba para Cuba!', '¡Le has dado al mar, que no se mueve!',
    '¿Tú has visto una mira alguna vez?', '¡Dispara al aire, a ver si aciertas!', '¡Eh, campeón, que es por aquí!', '¡Ni de broma, chaval!', '¡Eres más malo que el wifi del puerto!', '¡Pídele las gafas a tu abuela!'],
  casi: ['¡Uy, casi… NO!', '¡Por los pelos, manco!', '¡Casi me despeinas, paquete!', '¡Me ha pasado rozando el flotador!', '¡Uy, uy, uy… pero no!', '¡Caliente, caliente… y fuera!',
    '¡Has rozado el sombrero, crack, solo te falta acertar!', '¡Casi, casi, como tu abuela!', '¡Me has peinado, gracias, majo!', '¡Uf! ¡Qué miedo… de risa!'],
  seguidas: ['¡Llevas una racha de campeonato… de fallos!', '¿Lo estás haciendo a propósito?', '¡Tres fallos seguidos, eso es un récord!', '¡Vas a gastar las balas del puerto entero!',
    '¡Deja el rifle y coge un tirachinas!', '¡A este paso me jubilo aquí!', '¡Llama a tu abuela, que venga a ayudarte!', '¡Más fallos que una escopeta de feria!', '¡Te regalo un mapa para encontrarme!'],
  recarga: ['¡Recarga, recarga, que me da tiempo a tomarme un mojito!', '¡Tranqui, que te espero sentadito!', '¡Más balas, más fallos!', '¿Otra vez recargando? ¡Qué ritmo!',
    '¡Mientras recargas, me echo la siesta!', '¡Cuenta bien las balas, que se te van a acabar!', '¡Cinco balas más para el mar!'],
  tarda: ['¡Dispara ya, que me aburro!', '¡Que se te enfría el café, tortuga!', '¿Te has dormido o qué?', '¡Hola, hola! ¿Hay alguien ahí?', '¡Me estoy poniendo moreno de esperarte!',
    '¡Venga, que no tengo todo el día!', '¡Tic, tac, tic, tac, tortuga!', '¡Que me salen raíces, hombre!'],
  esconde: ['¡A que no me encuentras!', '¡Me escondo, me escondo!', '¡Aquí no me ves, cegato!', '¡Escondido como un profesional!', '¡Calladito, calladito… je, je!', '¡Busca, busca, sabueso!'],
  asoma: ['¡Cucú! ¡Aquí estoy!', '¡Aquí te espero, paquete!', '¡Toma ya, aquí te espero, paquete!', '¡Hola, guapo! ¿Me buscabas?', '¡Mírame, mírame!', '¿Me ves ahora, pringao?', '¡Sorpresa!'],
  tiempo: ['¡Hasta luego, Lucas!', '¡Se acabó el tiempo, tortuga!', '¡Me voy a por un mojito, adiós!', '¡Otra vez será, pringao!', '¡Nos vemos en la próxima, paquete!', '¡Ni en un siglo me pillas!'],
  sinBalas: ['¡Sin balas y sin puntería!', '¡Te has quedado seco, campeón!', '¡A tirar piedras ahora, manco!', '¡Se acabaron las balas y yo aquí, tan pancho!'],
  lengua: ['¡Bleee!', '¡Nananana, no me das!', '¡Bleee, manco!', '¡Prrrrr, paquete!'],
  orejas: ['¡Nananananaaa!', '¡No te oigo, no te oigo!', '¡Uuuh, qué miedo!', '¡Lalalá, no me das!'],
  baile: ['¡Mira cómo bailo, paquete!', '¡A bailar, que no me das!', '¡Olé, olé y olé!', '¡Toma ya, qué arte tengo!'],
  culo: ['¡Apunta aquí, si puedes!', '¡Mira qué calzoncillos más bonitos!', '¡De corazones, como los de mi abuela!', '¡Toma ya, aquí te espero, paquete!'],
  susto: ['¡Ay, ay, ay!', '¡Que me han visto!', '¡Corre, Trevor, corre!', '¡Mi flotador no!', '¡Pies, para qué os quiero!'],
  pillado: ['¡Mi flotadooor!', '¡Esto es trampa!', '¡Vale, vale, me pillaste!', '¡Me has puesto perdido!', '¡Esto no sale en la postal!', '¡Mi camisa nueva, noooo!',
    '¡Has tenido suerte, la próxima no!', '¡Quiero la revancha!', '¡Pintura no, que es de seda!', '¡Ha sido el viento, que conste!']};
FRASES.insulto = FRASES.lejos;
FRASES.palmera = ['¡Has dado a la palmera, enhorabuena!', '¡Bien hecho, la palmera ya no se escapa!', '¡Le has dado a una planta, campeón!', '¡Has pintado un contenedor, qué artista!',
  '¡El palé te da las gracias por la pintura!', '¡Ese bidón no se iba a ningún sitio, crack!'];
// más frases sueltas para que nunca se repita
FRASES.lejos.push('¡Esa bala la está buscando todavía la guardia costera!', '¡Le has dado a una nube, qué puntería!', '¡Ni los pájaros se han asustado!', '¡Por ahí no paso ni de vacaciones!',
  '¿Disparas con los ojos cerrados?', '¡Así no pillas ni un resfriado!', '¡Fallas más que una escopeta de feria!', '¡Le has dado al horizonte, campeón!', '¡Has hecho una ola, como en el fútbol!', '¡Sigue así, que me lo estoy pasando pipa!');
FRASES.casi.push('¡Me has hecho cosquillas!', '¡Uy, qué cerca… del mar!', '¡Ese ha olido mi colonia!', '¡Casi, pero casi no cuenta!');
FRASES.seguidas.push('¡Ya van unas cuantas, eh!', '¡Estás batiendo el récord de fallos del puerto!', '¡Te pido un taxi para que te lleve a casa!', '¡Así no ganas ni al parchís!');
FRASES.recarga.push('¡Tómate tu tiempo, que yo tengo todo el día!', '¡Mete balas, que las vas a necesitar todas!', '¡Recargando otra vez! ¡Qué emoción!');
FRASES.tarda.push('¿Estás viendo una serie o qué?', '¡Me crece la barba esperándote!', '¡Dispara, que pareces una estatua!', '¡Que ya ha salido la luna, hombre!');
FRASES.esconde.push('¡Aquí detrás se está de lujo!', '¡A ver si me encuentras, Sherlock!', '¡Shhh, que no estoy!', '¡Me escondo mejor que tus calcetines!');
FRASES.asoma.push('¡Cucú, tras!', '¡Aquí me tienes, pruébalo!', '¡Me asomo porque sé que no me das!', '¡Saludos desde el puerto!');
FRASES.tiempo.push('¡Tiempo, tiempo! ¡Gana Trevor!', '¡Te ha pillado el reloj, no yo!', '¡Me voy a la playa, que aquí me aburro!');
FRASES.pillado.push('¡Pido tiempo muerto!', '¡Me has dado sin querer, seguro!', '¡Vale, me rindo… por ahora!');

/* Combinaciones: saludo + mote cariñoso + remate + risa → miles de frases distintas */
const COMBI = {
  saludo: ['¡Eh, ', '¡Oye, ', '¡Venga, ', '¡Ay, ', '¡Uy, ', '¡Mira, ', '¡Vamos, ', '¡Hola, ', '¡Ánimo, ', '¡Tranqui, '],
  mote: ['cegato', 'pringao', 'paquete', 'patoso', 'manazas', 'chapucero', 'tuercebotas', 'zoquete', 'merluzo', 'besugo', 'melón', 'cenutrio', 'pazguato', 'papanatas', 'mendrugo',
    'garrulo', 'manco', 'tortuga', 'piltrafilla', 'pardillo', 'novato', 'campeón', 'figura', 'crack', 'artista'],
  remate: {
    lejos: ['apuntas peor que un pato mareado', 'ni con GPS me das', 'mi abuela con gafas te da mil vueltas', '¿eso es una mira o un colador?', 'le has dado al mar, que está quieto',
      'esa bala va camino de Cuba', 'has asustado a una gaviota', 'así no das ni a un contenedor', 'la próxima apunta con los ojos abiertos', 'que estoy aquí, no en la luna'],
    seguidas: ['vas a acabar con las balas del puerto', 'esto ya es un récord', 'cámbiate al tirachinas', 'te pido un taxi para casa', 'dale el rifle a tu abuela', 'me estoy partiendo de risa'],
    tarda: ['que se te enfría el café', 'dispara ya, que me aburro', 'me estoy poniendo moreno', 'que me salen raíces', 'tic, tac, tic, tac', 'que no tengo todo el día'],
    asoma: ['aquí te espero', 'aquí me tienes', '¿me ves ahora?', 'prueba suerte', 'mírame bien', 'que no me das ni queriendo']},
  risa: ['', ' ¡Jejeje!', ' ¡Ja, ja, ja!', ' ¡Chúpate esa!', ' ¡Jijiji!', ' ¡Toma ya!', ' ¡Muahaha!']};
const motes = [];   // los 5 últimos motes usados: no se repiten
const combina = sit => { const r = COMBI.remate[sit] || COMBI.remate.lejos;
  let m; do { m = COMBI.mote[Math.floor(Math.random() * COMBI.mote.length)]; } while (motes.includes(m)); motes.push(m); if (motes.length > 5) motes.shift();
  const s = saca(COMBI.saludo), rem = saca(r); return `${s}${m}, ${rem.replace(/^¿/, '¿')}${/[?]$/.test(rem) ? '' : '!'}${saca(COMBI.risa)}`; };
const nFrases = () => Object.entries(FRASES).filter(([k]) => k !== 'insulto').reduce((s, [, v]) => s + v.length, 0);
const nCombis = () => COMBI.saludo.length * COMBI.mote.length * Object.values(COMBI.remate).reduce((s, v) => s + v.length, 0) * COMBI.risa.length;

// sacar de una bolsa barajada: no se repite ninguna hasta haberlas usado todas (y nunca la misma dos veces seguidas)
let ultimaFrase = '';
function saca(a) { if (a.length < 2) return a[0]; if (!a.bolsa || !a.bolsa.length) { a.bolsa = a.slice().sort(() => Math.random() - .5); if (a.bolsa[a.bolsa.length - 1] === a.ultima) a.bolsa.unshift(a.bolsa.pop()); }
  const x = a.bolsa.pop(); a.ultima = x; return x; }
const elige = a => { let x = saca(a); if (x === ultimaFrase && a.length > 1) x = saca(a); if (typeof x === 'string' && /[¡¿]/.test(x)) ultimaFrase = x; return x; };
// en las situaciones con mote, la mitad de las veces sale una frase combinada
const frase = sit => (COMBI.remate[sit] && Math.random() < .5) ? combina(sit) : elige(FRASES[sit] || FRASES.lejos);
const azar = (a, b) => a + Math.random() * (b - a);
const lee = (c, d) => { try { const v = localStorage.getItem(c); return v === null ? d : v; } catch(e){ return d; } };
const guarda = (c, v) => { try { localStorage.setItem(c, v); } catch(e){} };
const espera = ms => new Promise(r => setTimeout(r, ms));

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
  .fr-campo{position:relative;aspect-ratio:16/9;border-radius:16px;overflow:hidden;background:#1a1030 linear-gradient(180deg,#3b2a78,#e0609a 55%,#ffad5c 62%,#2a2c58 63%,#141633);touch-action:none;user-select:none;-webkit-user-select:none;min-width:0;cursor:crosshair}
  .fr-campo.jugando{cursor:none}
  .fr-campo canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
  .fr-cine{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 48%,transparent 58%,rgba(12,2,24,.42) 100%)}
  .fr-cine i{position:absolute;inset:-60px;display:none;opacity:.06;mix-blend-mode:overlay;animation:fr-grano .6s steps(5) infinite}.fr-cine.grano i{display:block}
  @keyframes fr-grano{0%{transform:translate(0,0)}20%{transform:translate(-23px,11px)}40%{transform:translate(17px,-29px)}60%{transform:translate(-9px,31px)}80%{transform:translate(29px,7px)}100%{transform:translate(0,0)}}
  .fr-ojo{position:absolute;inset:0;pointer-events:none;opacity:0;display:none;--r:200px;
    -webkit-backdrop-filter:blur(5px) brightness(.8);backdrop-filter:blur(5px) brightness(.8);
    -webkit-mask-image:radial-gradient(circle var(--r) at 50% 50%,transparent 84%,#000 100%);mask-image:radial-gradient(circle var(--r) at 50% 50%,transparent 84%,#000 100%)}
  .fr-bocas{position:absolute;inset:0;pointer-events:none;overflow:hidden}
  .fr-boca{position:absolute;transform:translate(-50%,-100%);background:#fff;color:#1a1030;font:700 14px/1.2 system-ui,sans-serif;padding:6px 11px;border-radius:12px;white-space:normal;width:max-content;max-width:min(78vw,340px);text-align:center;box-shadow:0 4px 14px rgba(0,0,0,.35);transition:opacity .3s}
  .fr-boca:after{content:"";position:absolute;left:50%;bottom:-6px;margin-left:-6px;border:6px solid transparent;border-top-color:#fff;border-bottom:0}
  .fr-aviso{position:absolute;left:0;right:0;top:12%;text-align:center;font:clamp(28px,6vw,64px)/1 'Bebas Neue',Impact,sans-serif;letter-spacing:.05em;pointer-events:none;opacity:0;transition:opacity .25s;z-index:4;
    background:linear-gradient(90deg,#ffb347,#ff4fa3,#b47cff);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 3px 0 rgba(0,0,0,.55)) drop-shadow(0 0 14px rgba(255,79,163,.6))}
  .fr-aviso.on{opacity:1}
  .fr-aviso small{display:block;font-size:.42em;letter-spacing:.08em;margin-top:6px}
  .fr-capa{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;padding:18px 18px 18px;color:#fff;
    background:radial-gradient(ellipse at center,rgba(20,8,40,.6),rgba(5,2,12,.9));z-index:6}
  .fr-capa.portada{background:radial-gradient(ellipse at center,rgba(20,8,40,.35),rgba(5,2,12,.85)),url(${RUTA}portada.jpg) center/cover,linear-gradient(180deg,#3b2a78,#e0609a 55%,#ffad5c 62%,#2a2c58 63%,#141633)}
  .fr-capa h3{margin:0;font:clamp(30px,6vw,58px)/1 'Bebas Neue',Impact,sans-serif;letter-spacing:.06em}
  .fr-capa h3 em{font:1.15em 'Mr Dafoe',cursive;font-style:normal;background:linear-gradient(90deg,#ffb347,#ff4fa3,#b47cff);-webkit-background-clip:text;background-clip:text;color:transparent;padding:0 .15em}
  .fr-capa p{margin:0;max-width:580px;font-size:.92rem;opacity:.95;text-shadow:0 1px 3px #000}
  .fr-capa .fr-teclas{font-size:.8rem;opacity:.85}
  .fr-capa .btn{pointer-events:auto}
  .fr-carga{width:min(360px,80%);height:10px;border-radius:6px;background:rgba(255,255,255,.15);overflow:hidden}
  .fr-carga i{display:block;height:100%;width:3%;background:linear-gradient(90deg,#ffb347,#ff4fa3,#b47cff);transition:width .2s}
  .fr-arriba{position:absolute;top:8px;right:8px;z-index:30;display:flex;flex-direction:row-reverse;flex-wrap:wrap;gap:6px;align-items:center;max-width:calc(100% - 108px)}   /* deja libre el reloj de la izquierda; si no cabe, los botones pequeños bajan a otra fila */
  .fr-mini{width:44px;height:44px;border-radius:50%;border:2px solid rgba(255,255,255,.8);background:rgba(10,5,25,.72);color:#fff;font-size:19px;padding:0;cursor:pointer;backdrop-filter:blur(4px)}
  .fr-mini.off{opacity:.75;border-style:dashed}
  .fr-marco:fullscreen{display:block;background:#000}.fr-marco:fullscreen .fr-lado{display:none}.fr-marco:fullscreen .fr-campo{height:100vh;height:100dvh;max-height:none;aspect-ratio:auto;border-radius:0}
  .fr-salir{position:relative;font:800 17px/1 system-ui,sans-serif;color:#fff;background:rgba(10,5,25,.72);border:2px solid rgba(255,255,255,.8);border-radius:999px;padding:11px 18px;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.5);backdrop-filter:blur(4px)}
  .fr-salir:hover,.fr-salir:focus-visible{background:#ff4fa3;border-color:#ff4fa3;outline:none}
  .fr-tactil{position:absolute;right:10px;bottom:10px;display:none;flex-direction:column;gap:10px;z-index:3}
  .fr-tactil.izq{left:10px;right:auto}
  .fr-tactil button{width:58px;height:58px;border-radius:50%;border:2px solid rgba(255,255,255,.7);background:rgba(10,5,25,.55);color:#fff;font-size:23px;touch-action:none;backdrop-filter:blur(4px);padding:0}
  .fr-tactil button#fr-t-fuego{width:70px;height:70px;font-size:28px;border-color:#ff4fa3}
  .fr-zoom{display:flex;gap:8px}.fr-tactil .fr-zoom button{width:56px;height:56px;font:800 26px/1 system-ui,sans-serif}
  .fr-gira{position:absolute;left:50%;top:52px;transform:translateX(-50%);z-index:5;background:rgba(10,5,25,.8);color:#fff;font:700 13px/1.25 system-ui,sans-serif;padding:7px 12px;border-radius:12px;pointer-events:none;text-align:center;display:none;max-width:80%}
  .fr-gira.on{display:block}
  .fr-campo.bajo .fr-tactil:not(.izq){flex-direction:row;align-items:flex-end}.fr-campo.bajo .fr-tactil button[style]{align-self:auto!important}.fr-campo.bajo .fr-tactil.izq{flex-direction:row}
  .fr-campo button,.mj-barra button{touch-action:manipulation}
  .fr-tactil button.on{background:rgba(255,79,163,.6);border-color:#ff4fa3}
  .fr-campo.tactil.jugando .fr-tactil{display:flex}
  @media (max-width:700px){.fr-marco{grid-template-columns:minmax(0,1fr)}.fr-lado{order:2;padding:10px}.fr-datos{grid-template-columns:repeat(3,1fr)}.fr-campo{aspect-ratio:4/5}.fr-lado .fr-nom{font-size:24px}
    .fr-capa{gap:7px;padding:62px 10px 10px}.fr-campo:not(.jugando) .fr-mini{display:none}.fr-marco:not(:fullscreen) #fr-voz2,.fr-marco:not(:fullscreen) #fr-mudo2{display:none}.fr-campo.jugando .fr-salir{font-size:13px;padding:8px 11px;min-height:44px}.fr-tactil .fr-zoom button{width:46px;height:46px}.fr-tactil:not(:has(#fr-t-mira.on)) .fr-zoom{display:none}.fr-capa p{font-size:.78rem}.fr-capa .fr-largo{display:none}.fr-capa .fr-teclas{font-size:.7rem}.fr-salir{font-size:16px;padding:12px 16px;min-height:48px}.fr-boca{font-size:13px;max-width:62vw}.mj-barra #fr-mudo,.mj-barra #fr-voz,.mj-barra #fr-cal,.mj-barra #fr-otra{min-height:48px;font-size:15px}}
  @media (min-width:701px){.fr-capa .fr-corto{display:none}}
  /* móvil en horizontal: el juego ocupa toda la pantalla, sin el panel lateral */
  @media (orientation:landscape) and (max-height:500px){.fr-marco{grid-template-columns:minmax(0,1fr)}.fr-lado{order:2}.fr-campo{aspect-ratio:auto;height:calc(100vh - 12px);height:calc(100dvh - 12px);max-height:460px}
    .fr-capa{gap:6px;padding:44px 10px 8px}.fr-capa p{font-size:.78rem}.fr-capa .fr-largo{display:none}.fr-capa .fr-corto{display:block}.fr-tactil{gap:7px}.fr-zoom{gap:6px}}
  /* pantallas táctiles: botones de silencio, voz y salir grandes */
  @media (pointer:coarse){.fr-salir{font-size:16px;padding:12px 16px;min-height:48px}.mj-barra #fr-mudo,.mj-barra #fr-voz,.mj-barra #fr-cal,.mj-barra #fr-otra{min-height:48px;font-size:15px}}`;
  document.head.appendChild(s);
}

/* ---------- texturas hechas con código (lienzos) ---------- */
function lienzo(w, h, pinta, srgb = true) { const c = document.createElement('canvas'); c.width = w; c.height = h; pinta(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
const repite = (t, x, y) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(x, y); return t; };
const ruido = (x, w, h, n, col, tam = 2) => { for (let i = 0; i < n; i++) { x.fillStyle = col(); x.fillRect(Math.random() * w, Math.random() * h, tam * Math.random() + .5, tam * Math.random() + .5); } };
const TEX = {
  muelle: () => repite(lienzo(512, 512, (x, w, h) => {              // hormigón del muelle con juntas, manchas y marcas
      x.fillStyle = '#9a948e'; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 26; i++) { const g = x.createRadialGradient(0, 0, 0, 0, 0, 1); x.save(); x.translate(Math.random() * w, Math.random() * h); x.scale(20 + Math.random() * 70, 12 + Math.random() * 40);
        g.addColorStop(0, `rgba(${Math.random() < .5 ? '60,55,52' : '170,160,150'},${.12 + Math.random() * .15})`); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 1, 0, 7); x.fill(); x.restore(); }
      ruido(x, w, h, 9000, () => `rgba(${Math.random() < .5 ? '255,250,240' : '50,45,40'},${Math.random() * .2})`, 2);
      x.fillStyle = 'rgba(40,36,34,.5)'; for (let i = 0; i <= 2; i++) { x.fillRect(i * 256 - 1, 0, 3, h); x.fillRect(0, i * 256 - 1, w, 3); } }), 30, 18),
  madera: (claro) => lienzo(256, 256, (x, w, h) => {
      x.fillStyle = claro ? '#c9a678' : '#a7774a'; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 4; i++) { const v = Math.random() * 30; x.fillStyle = claro ? `rgb(${190 + v},${158 + v * .8},${110 + v * .5})` : `rgb(${160 + v},${112 + v * .8},${68 + v * .5})`; x.fillRect(6, 6 + i * 62, w - 12, 56);
        for (let k = 0; k < 18; k++) { x.strokeStyle = `rgba(90,55,25,${Math.random() * .3})`; x.lineWidth = 1; x.beginPath(); const yy = 8 + i * 62 + Math.random() * 52; x.moveTo(6, yy); x.bezierCurveTo(80, yy + 3, 170, yy - 3, w - 6, yy + 1); x.stroke(); } }
      if (!claro) { x.strokeStyle = '#5b3a1c'; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10); x.beginPath(); x.moveTo(8, 8); x.lineTo(w - 8, h - 8); x.stroke(); }
      ruido(x, w, h, 1500, () => `rgba(40,20,5,${Math.random() * .3})`, 2); }),
  hojas: () => repite(lienzo(256, 256, (x, w, h) => { x.fillStyle = '#1f4a1c'; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 900; i++) { const g = 70 + Math.random() * 90; x.fillStyle = `rgb(${g * .35},${g},${g * .3})`; x.save(); x.translate(Math.random() * w, Math.random() * h); x.rotate(Math.random() * 6.3);
        x.beginPath(); x.ellipse(0, 0, 7 + Math.random() * 5, 3 + Math.random() * 2, 0, 0, 7); x.fill(); x.restore(); } }), 3, 1.5),
  hoja: () => lienzo(128, 512, (x, w, h) => {
      x.strokeStyle = '#3b5d22'; x.lineWidth = 5; x.beginPath(); x.moveTo(w / 2, h); x.lineTo(w / 2, 0); x.stroke();
      for (let y = 20; y < h - 10; y += 9) { const l = Math.sin((y / h) * Math.PI) * 60 + 8, g = 90 + Math.random() * 60;
        x.strokeStyle = `rgb(${g * .45},${g},${g * .3})`; x.lineWidth = 5;
        [-1, 1].forEach(s => { x.beginPath(); x.moveTo(w / 2, y); x.quadraticCurveTo(w / 2 + s * l * .5, y - 6, w / 2 + s * l, y - 18 + Math.random() * 6); x.stroke(); }); } }),
  tronco: () => repite(lienzo(64, 256, (x, w, h) => { x.fillStyle = '#8a7356'; x.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 10) { x.fillStyle = `rgba(60,42,25,${.35 + Math.random() * .3})`; x.fillRect(0, y, w, 3); x.fillStyle = 'rgba(200,180,150,.25)'; x.fillRect(0, y + 4, w, 2); }
      ruido(x, w, h, 800, () => `rgba(40,25,10,${Math.random() * .3})`, 2); }), 2, 4),
  ondulado: () => lienzo(256, 128, (x, w, h) => {                   // chapa ondulada (gris claro: el color lo pone cada pieza)
      for (let i = 0; i < 32; i++) { const g = x.createLinearGradient(i * 8, 0, i * 8 + 8, 0); g.addColorStop(0, '#9a9a9a'); g.addColorStop(.35, '#f4f4f4'); g.addColorStop(.7, '#d0d0d0'); g.addColorStop(1, '#8a8a8a'); x.fillStyle = g; x.fillRect(i * 8, 0, 8, h); }
      x.fillStyle = 'rgba(60,60,60,.5)'; x.fillRect(0, 0, w, 5); x.fillRect(0, h - 5, w, 5);
      ruido(x, w, h, 900, () => `rgba(${Math.random() < .6 ? '120,70,40' : '255,255,255'},${Math.random() * .25})`, 3); }),
  lona: () => lienzo(256, 128, (x, w, h) => { x.fillStyle = '#1f7f78'; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 40; i++) { x.strokeStyle = `rgba(${Math.random() < .5 ? '255,255,255' : '0,30,30'},${Math.random() * .12})`; x.lineWidth = 2 + Math.random() * 5; x.beginPath(); const xx = Math.random() * w; x.moveTo(xx, 0); x.bezierCurveTo(xx + 10, h * .3, xx - 10, h * .6, xx + 5, h); x.stroke(); }
      x.fillStyle = '#e8e8e8'; for (let i = 8; i < w; i += 30) { x.beginPath(); x.arc(i, 6, 3, 0, 7); x.fill(); x.beginPath(); x.arc(i, h - 6, 3, 0, 7); x.fill(); } }),
  aguaN: () => { const t = lienzo(256, 256, (x, w, h) => {          // mapa de normales de las olas (se repite sin cortes)
      const im = x.createImageData(w, h), d = im.data, F = [[3, 1, .9, 0], [1, 4, .7, 1.3], [5, -2, .45, 2.1], [-2, 6, .35, .7], [7, 3, .25, 4.2], [9, -5, .18, 3.3]];
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let dx = 0, dy = 0;
        for (const [a, b, am, f] of F) { const k = 2 * Math.PI / w, c = Math.cos((a * i + b * j) * k + f) * am; dx += c * a; dy += c * b; }
        const nx = -dx * .07, ny = -dy * .07, L = Math.hypot(nx, ny, 1), o = (j * w + i) * 4; d[o] = (nx / L * .5 + .5) * 255; d[o + 1] = (ny / L * .5 + .5) * 255; d[o + 2] = (1 / L * .5 + .5) * 255; d[o + 3] = 255; }
      x.putImageData(im, 0, 0); }, false); return t; },
  ventanas: () => { const est = Array.from({length: 16 * 24}, () => Math.random());   // rascacielos de la otra orilla al atardecer
    const pinta = luz => lienzo(128, 192, (x, w, h) => { x.fillStyle = luz ? '#000' : '#76739f'; x.fillRect(0, 0, w, h);   // marco claro: menos contraste, sin «ruido» a lo lejos
      for (let j = 0; j < 24; j++) for (let i = 0; i < 16; i++) { const r = est[j * 16 + i]; if (luz) { if (r < .16) { x.fillStyle = r < .06 ? '#fff4d8' : '#ffc77a'; x.fillRect(i * 8 + 1, j * 8 + 2, 6, 5); } }
        else { x.fillStyle = r < .16 ? '#f6cfa0' : r < .6 ? '#a3aed3' : '#949fc8'; x.fillRect(i * 8 + 1, j * 8 + 2, 6, 5); } } });
    return [repite(pinta(false), 1, 1), repite(pinta(true), 1, 1)]; },
  corazones: () => lienzo(256, 128, (x, w, h) => { x.fillStyle = '#fff3f7'; x.fillRect(0, 0, w, h);
      const corazon = (cx, cy, s, c) => { x.fillStyle = c; x.beginPath(); x.moveTo(cx, cy + s * .35); x.bezierCurveTo(cx - s, cy - s * .35, cx - s * .45, cy - s, cx, cy - s * .45); x.bezierCurveTo(cx + s * .45, cy - s, cx + s, cy - s * .35, cx, cy + s * .35); x.fill(); };
      for (let j = 0; j < 5; j++) for (let i = 0; i < 10; i++) corazon(i * 26 + (j % 2) * 13 + 6, 30 + j * 22, 8, j % 2 ? '#ff2f6e' : '#ff7fb0');
      x.fillStyle = '#e0287a'; x.fillRect(0, 0, w, 18); x.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < w; i += 6) x.fillRect(i, 3, 2, 12); }),
  flotador: () => lienzo(256, 64, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#ff9ccc'); g.addColorStop(.5, '#ff5fa8'); g.addColorStop(1, '#e0378a'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 6; i++) { x.fillStyle = 'rgba(255,255,255,.85)'; x.fillRect(i * w / 6 + 10, 0, 12, h); } }),
  bandera: () => lienzo(128, 64, (x, w, h) => { ['#ff4fa3', '#ffb347', '#00c2c7', '#ffffff', '#b47cff'].forEach((k, i) => { x.fillStyle = k; x.fillRect(0, i * h / 5, w, h / 5 + 1); }); }),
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
  let ac = null, mudo = lee('franco_mudo', '0') === '1', amb = null, ruidoBuf = null, master = null, cerrado = false;
  const ctx = () => { if (cerrado) return null; if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createGain(); master.gain.value = mudo ? 0 : .9; master.connect(ac.destination);
      ruidoBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = ruidoBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } catch(e){ ac = null; } }
    if (mudo) return null;   // en silencio no suena nada y el AudioContext se queda parado
    if (ac && ac.state === 'suspended') ac.resume().catch(() => {}); return ac; };
  const ruido = (dur, tipo, f, q, vol, cuando = 0, fFin) => { const a = ctx(); if (!a) return; const t = a.currentTime + cuando, s = a.createBufferSource(); s.buffer = ruidoBuf; s.loop = true;
    const fl = a.createBiquadFilter(); fl.type = tipo; fl.frequency.setValueAtTime(f, t); if (fFin) fl.frequency.exponentialRampToValueAtTime(fFin, t + dur); fl.Q.value = q;
    const g = a.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + dur); s.connect(fl); fl.connect(g); g.connect(master); s.start(t, Math.random()); s.stop(t + dur + .05); };
  const tono = (f, dur, tipo, vol, cuando = 0, fFin) => { const a = ctx(); if (!a) return; const t = a.currentTime + cuando, o = a.createOscillator(), g = a.createGain(); o.type = tipo; o.frequency.setValueAtTime(f, t);
    if (fFin) o.frequency.exponentialRampToValueAtTime(fFin, t + dur); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + .05); };
  return {
    ctx, get mudo() { return mudo; }, estadoAudio() { return ac ? ac.state : 'sin crear'; },
    alternar() { mudo = !mudo; guarda('franco_mudo', mudo ? '1' : '0'); if (master) master.gain.value = mudo ? 0 : .9; try { if (ac) mudo ? ac.suspend() : ac.resume(); } catch(e){} return mudo; },
    disparo() { ruido(.08, 'highpass', 1200, .7, 1.0); ruido(.55, 'lowpass', 2400, .8, .9, 0, 300); tono(70, .35, 'sine', .9, 0, 38);
      ruido(1.1, 'lowpass', 600, .6, .2, .35, 160); ruido(1.2, 'lowpass', 420, .6, .1, .8, 120); },     // eco sobre el agua
    cerrojo() { ruido(.05, 'bandpass', 3200, 3, .35, 0); tono(1800, .04, 'square', .05, .02); ruido(.06, 'bandpass', 2400, 3, .35, .22); ruido(.05, 'bandpass', 3600, 4, .4, .42);
      tono(4200, .25, 'sine', .06, .75); tono(5600, .18, 'sine', .04, .8); tono(3900, .2, 'sine', .04, .95); },
    sacar() { ruido(.06, 'bandpass', 1800, 4, .4); tono(900, .05, 'square', .05, .01); ruido(.12, 'bandpass', 700, 2, .25, .25); },
    meter() { ruido(.05, 'bandpass', 2600, 5, .45); tono(1400, .04, 'square', .07, .01); ruido(.04, 'bandpass', 4000, 6, .3, .06); },
    vacio() { tono(2200, .03, 'square', .06); ruido(.03, 'bandpass', 3000, 6, .2); },
    metal() { tono(820, .5, 'triangle', .12, 0, 760); tono(1310, .4, 'sine', .07, 0); ruido(.2, 'bandpass', 3200, 3, .3); },
    madera() { tono(180, .15, 'triangle', .3, 0, 120); ruido(.18, 'bandpass', 600, 2, .3); },
    hojas() { ruido(.45, 'bandpass', 2600, .8, .3, 0, 1400); ruido(.3, 'highpass', 4000, .5, .12, .05); },
    lona() { ruido(.25, 'lowpass', 500, 1, .4); tono(110, .2, 'sine', .2, 0, 70); },
    plastico() { tono(420, .12, 'square', .06, 0, 300); ruido(.15, 'bandpass', 1500, 2, .3); },
    maceta() { tono(330, .18, 'triangle', .25, 0, 180); ruido(.25, 'bandpass', 900, 1.5, .3); },
    suelo() { ruido(.2, 'bandpass', 1500, 1, .25); tono(2400, .25, 'sine', .05, .02, 900); },
    agua() { ruido(.5, 'bandpass', 1200, .7, .35, 0, 400); ruido(.3, 'highpass', 3000, .5, .15, .05); },
    silbido() { tono(1400, .25, 'sine', .05, 0, 700); },
    pillado() { tono(220, .35, 'sine', .3, 0, 660); tono(660, .5, 'triangle', .18, .32, 180); tono(880, .12, 'square', .05, .7); tono(1175, .12, 'square', .05, .82); tono(1568, .2, 'square', .05, .94); },
    burla() { [523, 440, 523, 440].forEach((f, i) => tono(f, .14, 'square', .04, i * .16)); },
    pedorreta() { const a = ctx(); if (!a) return; const t = a.currentTime, o = a.createOscillator(), lfo = a.createOscillator(), lg = a.createGain(), fl = a.createBiquadFilter(), g = a.createGain();   // ¡prrrr! de burla
      o.type = 'sawtooth'; o.frequency.setValueAtTime(105, t); o.frequency.linearRampToValueAtTime(72, t + .7); lfo.type = 'square'; lfo.frequency.value = 26; lg.gain.value = 40; lfo.connect(lg); lg.connect(o.frequency);
      fl.type = 'lowpass'; fl.frequency.value = 850; fl.Q.value = 5; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.25, t + .03); g.gain.setValueAtTime(.22, t + .5); g.gain.exponentialRampToValueAtTime(.0001, t + .75);
      o.connect(fl); fl.connect(g); g.connect(master); o.start(t); lfo.start(t); o.stop(t + .8); lfo.stop(t + .8); ruido(.7, 'bandpass', 320, 1.5, .1); },
    aire(ent) { ruido(ent ? .7 : .9, 'lowpass', ent ? 900 : 600, .5, .08, 0, ent ? 1500 : 300); },
    zoom() { ruido(.08, 'bandpass', 5000, 6, .06); },
    bocina() { tono(98, 1.6, 'sawtooth', .025, 0); tono(147, 1.6, 'sawtooth', .015, 0); },
    gaviota() { const f = 1300 + Math.random() * 400; tono(f, .22, 'sine', .035, 0, f * 1.4); tono(f * 1.3, .3, 'sine', .03, .25, f * .8); },
    ambiente(on) { const a = ctx(); if (!a) return;
      if (on && !amb) { const s = a.createBufferSource(); s.buffer = ruidoBuf; s.loop = true; const f = a.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 420;
        const g = a.createGain(); g.gain.value = .045; const lfo = a.createOscillator(), lg = a.createGain(); lfo.frequency.value = .22; lg.gain.value = .025; lfo.connect(lg); lg.connect(g.gain);   // olas contra el muelle
        s.connect(f); f.connect(g); g.connect(master); s.start(); lfo.start(); amb = {s, lfo}; }
      if (!on && amb) { try { amb.s.stop(); amb.lfo.stop(); } catch(e){} amb = null; } },
    pausa() { try { ac && ac.state === 'running' && ac.suspend(); } catch(e){} },
    sigue() { try { !mudo && ac && ac.state === 'suspended' && ac.resume(); } catch(e){} },
    get abierto() { return !!ac; },
    cerrar() { this.ambiente(false); cerrado = true; try { ac && ac.close(); } catch(e){} ac = null; }};
}

/* ---------- voz de Trevor: la del navegador, en español, grave y chulesca; si no hay voz en español, solo sale el bocadillo ---------- */
let ultimaVoz = 0, vozMuda = lee('franco_voz_muda', '0') === '1';
try { 'speechSynthesis' in window && speechSynthesis.getVoices(); } catch(e){}    // Chrome carga las voces poco a poco
const VOCAL = /[aeiouáéíóú]/i;
// «¡Manco!» → «¡Maaancooo!»: alarga la primera y la última vocal de la última palabra (para las chulerías)
const alarga = txt => txt.replace(/([A-Za-zÁÉÍÓÚáéíóúñÑ]+)([^A-Za-zÁÉÍÓÚáéíóúñÑ]*)$/, (m, pal, fin) => {
  if (pal.length < 3) return m; const a = pal.search(VOCAL); let b = -1; for (let i = pal.length - 1; i >= 0; i--) if (VOCAL.test(pal[i])) { b = i; break; }
  if (a < 0) return m; let s = pal; if (b > a) s = s.slice(0, b) + s[b].repeat(3) + s.slice(b + 1); s = s.slice(0, a) + s[a].repeat(3) + s.slice(a + 1); return s + fin; });
// la voz de Trevor es SIEMPRE la misma: se elige una vez (masculina y grave) y se guarda su nombre; nunca cambia de voz ni de idioma
// en el móvil, la voz solo funciona si se activa dentro de un toque: se «despierta» con el primer toque o con «Empezar»
let vozLista = false; const desbloqueaVoz = () => { if (vozLista) return; vozLista = true; try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } catch(e){} };
const vozEs = () => { try { const vs = speechSynthesis.getVoices().filter(v => /^es/i.test(v.lang)); if (!vs.length) return null;
  const guardada = lee('franco_voz_nombre', ''); const g = guardada && vs.find(v => v.name === guardada); if (g) return g;
  const hombre = /pablo|ra[uú]l|jorge|[aá]lvaro|enrique|carlos|diego|juan|antonio|male|hombre|masculin/i;
  const v = vs.find(v => /es-ES/i.test(v.lang) && hombre.test(v.name)) || vs.find(v => hombre.test(v.name)) || vs.find(v => /es-ES/i.test(v.lang)) || vs[0];
  if (v && speechSynthesis.getVoices().length) guarda('franco_voz_nombre', v.name); return v; } catch(e){ return null; } };
// lo que varía en cada frase es la entonación, en un margen pequeño alrededor de su tono: burla rápida, chulería lenta o queja aguda
const ENTONA = {rapido: [.74, .82, 1.1, 1.25], arrastra: [.72, .78, .9, 1.0], malo: [.72, .75, .92, 1.02], queja: [.8, .85, 1.08, 1.2]};
const vozTrevor = (txt, mudo, lento) => { try { if (mudo || vozMuda || lee('franco_mudo', '0') === '1' || !('speechSynthesis' in window)) return; const voz = vozEs(); if (!voz) return;
  const ahora = performance.now(); if (ahora - ultimaVoz < 1500) return; ultimaVoz = ahora;
  const di = (t, pitch, rate) => { const u = new SpeechSynthesisUtterance(t); u.voice = voz; u.lang = voz.lang; u.pitch = pitch; u.rate = rate; u.volume = .95; speechSynthesis.speak(u); };
  speechSynthesis.cancel();
  const estilo = lento === 'queja' ? 'queja' : lento ? 'arrastra' : Math.random() < .25 ? 'malo' : 'rapido', e = ENTONA[estilo];
  txt.replace(/[¡¿…]/g, ' ').split(/(?<=[,!?])\s+/).filter(s => s.trim()).forEach((parte, i) => di(parte, azar(e[0], e[1]) + (i % 2 ? .02 : 0), azar(e[2], e[3])));
  if (estilo !== 'queja' && !/je|ja|ji|muaha/i.test(txt) && Math.random() < .65) di(elige(['je, je, je', 'ja, ja, ja', 'jejejeje', 'ji, ji, ji', 'muajajá']), .72, 1.15); } catch(e){} };
/* ================= EL JUEGO ================= */
export default function francotirador(caja) {
  estilos();
  const record = () => +lee('franco_record', 0) || 0;
  const tactil = lee('franco_tactil', '') === '1' || matchMedia('(pointer:coarse)').matches || 'ontouchstart' in window;   // franco_tactil: solo para probar los controles táctiles en el ordenador
  caja.innerHTML = `<div class="mj-barra"><span class="mj-info" id="fr-info">🎯 Francotirador · Pilla a Trevor</span><button class="btn sec" id="fr-mudo" title="Silenciar todo: voz, efectos y disparos (tecla M)"></button><button class="btn sec" id="fr-voz" title="Voz de Trevor sí o no (los bocadillos siguen saliendo)"></button><button class="btn sec" id="fr-cal" title="Calidad de imagen (pulsa para cambiarla)">⚙️ Calidad</button><button class="btn sec" id="fr-otra">↺ Empezar de nuevo</button></div>
    <div class="fr-marco"><aside class="fr-lado"><div class="fr-nom">Trevor</div><small>El turista más chulo del puerto. Se esconde entre contenedores, palés, barcas y bidones… y se burla de ti.</small>
      <div class="fr-datos"><span>Ronda<b id="fr-d-r">1/5</b></span><span>Tiempo<b id="fr-d-t">--</b></span><span>Puntos<b id="fr-d-p">0</b></span><span>Balas<b id="fr-d-b">-</b></span><span>Viento<b id="fr-d-v">0</b></span><span>Récord<b id="fr-d-m">${record()}</b></span></div>
      <div class="fr-al" title="Aliento"><i id="fr-al"></i></div><small style="margin:4px 0 0">🫁 Aliento (aguántalo para apuntar fino)</small></aside>
    <div class="fr-campo${tactil ? ' tactil' : ''}" id="fr-campo"><canvas id="fr-c"></canvas><div class="fr-cine" id="fr-cine"><i></i></div><div class="fr-ojo" id="fr-ojo"></div><canvas id="fr-hud"></canvas><div class="fr-bocas" id="fr-bocas"></div><div class="fr-aviso" id="fr-aviso"></div>
      <div class="fr-tactil izq"><button id="fr-t-aire" aria-label="Aguantar la respiración">🫁</button><button id="fr-t-rec" aria-label="Recargar">🔄</button></div>
      <div class="fr-tactil"><div class="fr-zoom"><button id="fr-t-menos" aria-label="Menos zoom">−</button><button id="fr-t-mas" aria-label="Más zoom">+</button></div><button id="fr-t-mira" aria-label="Mira telescópica" style="align-self:flex-end">🔭</button><button id="fr-t-fuego" aria-label="Disparar" style="align-self:flex-end">🎯</button></div><div class="fr-gira" id="fr-gira">📱↻ Gira el móvil para jugar mejor<br><small>(también se puede jugar así)</small></div>
      <div class="fr-capa portada" id="fr-capa"></div>
      <div class="fr-arriba" id="fr-arriba"><button class="fr-salir" id="fr-salir" title="Salir del juego (tecla Esc)">✕ Salir del juego</button><button class="fr-mini" id="fr-voz2" title="Voz de Trevor sí o no"></button><button class="fr-mini" id="fr-mudo2" title="Silenciar todo (tecla M)"></button><button class="fr-mini" id="fr-pant" title="Pantalla completa" aria-label="Pantalla completa">⛶</button></div></div></div>
    <p class="nota">🖱️ Ordenador: mueve el ratón para apuntar · <b>clic derecho</b> o <b>rueda</b> = mira telescópica (la rueda también hace zoom) · <b>clic</b> = disparar · <b>R</b> = recargar · <b>Mayús</b> = aguantar la respiración · <b>Esc</b> o «✕ Salir» = salir cuando quieras.
      📱 Móvil: arrastra para apuntar · 🔭 mira · 🫁 aire · 🔄 recargar · 🎯 disparo. La bala tarda en llegar, cae un poco y el viento la desvía: usa las marcas de la retícula. Munición de pintura: aquí nadie sale herido.</p>`;
  const $ = s => caja.querySelector(s);
  const campo = $('#fr-campo'), cv = $('#fr-c'), hudC = $('#fr-hud'), hud = hudC.getContext('2d'), capa = $('#fr-capa'), avisoEl = $('#fr-aviso'), bocas = $('#fr-bocas'), ojo = $('#fr-ojo');
  const pon = (id, v) => { const e = $(id); if (e) e.textContent = v; };
  { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), d = x.createImageData(128, 128); for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255 | 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } x.putImageData(d, 0, 0);
    $('#fr-cine i').style.backgroundImage = `url(${c.toDataURL()})`; }   // grano de película muy ligero
  const SON = sonidos(); const pintaMudo = () => { $('#fr-mudo').textContent = SON.mudo ? '🔊 Activar sonido' : '🔇 Silenciar todo'; $('#fr-mudo').setAttribute('aria-pressed', SON.mudo); const m2 = $('#fr-mudo2'); m2.textContent = SON.mudo ? '🔇' : '🔊'; m2.classList.toggle('off', SON.mudo); m2.setAttribute('aria-label', SON.mudo ? 'Activar sonido' : 'Silenciar todo'); }; pintaMudo();
  const pintaVoz = () => { $('#fr-voz').textContent = vozMuda ? '🗣️ Voz de Trevor: no' : '🗣️ Voz de Trevor: sí'; $('#fr-voz').setAttribute('aria-pressed', !vozMuda); const v2 = $('#fr-voz2'); v2.textContent = vozMuda ? '🤐' : '🗣️'; v2.classList.toggle('off', vozMuda); v2.setAttribute('aria-label', vozMuda ? 'Activar la voz de Trevor' : 'Quitar la voz de Trevor'); }; pintaVoz();
  $('#fr-voz').onclick = () => { vozMuda = !vozMuda; guarda('franco_voz_muda', vozMuda ? '1' : '0'); pintaVoz(); if (vozMuda) try { speechSynthesis.cancel(); } catch(e){} };
  // móvil en horizontal: el campo ocupa la altura que deja libre la cabecera fija de la web, y se coloca justo debajo
  const cabecera = () => { let h = 0; try { for (const el of document.elementsFromPoint(innerWidth / 2, 3)) { if (caja.contains(el)) continue; const p = getComputedStyle(el).position; if (p === 'fixed' || p === 'sticky') { h = Math.max(h, el.getBoundingClientRect().bottom); } } } catch(e){} return Math.max(0, Math.min(160, h)); };
  let yMuni = 76; const mideArriba = () => { const a = caja.querySelector('#fr-arriba'); if (a) yMuni = a.offsetTop + a.offsetHeight + 26; };   // la munición va debajo de los botones de arriba
  const ajustaMovil = (colocar) => { const c = caja.querySelector('#fr-campo'); if (!c) return; const horiz = tactil && innerWidth > innerHeight && innerHeight <= 500 && !document.fullscreenElement;
    if (!horiz) { c.style.height = ''; c.classList.toggle('bajo', tactil && c.clientHeight < 300); mideArriba(); return; } const hdr = cabecera(); c.style.height = Math.max(200, innerHeight - hdr - 8) + 'px'; c.classList.toggle('bajo', c.clientHeight < 300);   // si queda bajito, los botones van en fila
    mideArriba();
    if (colocar) window.scrollBy(0, c.getBoundingClientRect().top - hdr - 4); };
  const pant = caja.querySelector('#fr-pant'); const marco = caja.querySelector('.fr-marco');
  if (!(document.fullscreenEnabled && marco.requestFullscreen)) pant.style.display = 'none';
  pant.onclick = e => { e.stopPropagation(); try { if (document.fullscreenElement) document.exitFullscreen(); else marco.requestFullscreen({navigationUI: 'hide'}).then(() => { try { screen.orientation.lock('landscape').catch(() => {}); } catch(e){} }).catch(() => {}); } catch(e){} };
  const silenciar = () => { const m = SON.alternar(); pintaMudo(); if (m) try { speechSynthesis.cancel(); } catch(e){} };
  $('#fr-mudo').onclick = silenciar; $('#fr-mudo2').onclick = e => { e.stopPropagation(); silenciar(); }; $('#fr-voz2').onclick = e => { e.stopPropagation(); $('#fr-voz').onclick(); };

  /* ---------- salir y limpiar (en cualquier momento) ---------- */
  let cerrado = false, motor = null, raf = 0, corriendo = false, pasoFn = null, empezado = false;
  const limpiezas = [];
  const escucha = (obj, ev, fn, op) => { obj.addEventListener(ev, fn, op); limpiezas.push(() => obj.removeEventListener(ev, fn, op)); };
  const paraBucle = () => { corriendo = false; if (raf) cancelAnimationFrame(raf); raf = 0; };
  const cerrar = () => { if (cerrado) return; cerrado = true; paraBucle(); try { if (document.fullscreenElement && caja.contains(document.fullscreenElement)) document.exitFullscreen(); } catch(e){} limpiezas.forEach(f => { try { f(); } catch(e){} }); limpiezas.length = 0;
    try { speechSynthesis.cancel(); } catch(e){} SON.cerrar(); if (motor) { try { motor.destruye(); } catch(e){ console.warn('Francotirador: al liberar', e); } } motor = null; pasoFn = null;
    if (window.__franco) window.__franco.cerrado = true; };
  const salir = () => { cerrar(); caja.innerHTML = `<div class="mj-final"><b>🎯 Has salido del francotirador</b><br><span>Volviendo a los minijuegos…</span></div>`;
    const tabs = [...document.querySelectorAll('#mj-tabs button')], t = tabs.find(b => b.classList.contains('on') && b.dataset.j !== 'franco') || tabs.find(b => b.dataset.j !== 'franco');
    if (t) setTimeout(() => t.click(), 30); };
  $('#fr-salir').onclick = e => { e.stopPropagation(); salir(); };
  escucha(window, 'resize', () => ajustaMovil(false)); escucha(document, 'fullscreenchange', () => ajustaMovil(false)); ajustaMovil(false);
  escucha(window, 'keydown', e => { if (!document.body.contains(cv)) return cerrar(); if (e.key === 'Escape') { e.preventDefault(); salir(); } else if ((e.key === 'm' || e.key === 'M') && !e.ctrlKey && !e.metaKey && !e.altKey && !/INPUT|TEXTAREA|SELECT/.test((e.target && e.target.tagName) || '')) silenciar(); });
  { const vig = setInterval(() => { if (!document.body.contains(cv)) cerrar(); }, 1000); limpiezas.push(() => clearInterval(vig)); }   // si se cambia de pestaña de juego, se apaga todo

  const error = txt => { paraBucle(); capa.style.display = 'flex'; capa.classList.remove('portada');
    capa.innerHTML = `<h3>¡Vaya!</h3><p>${txt}</p><div><button class="btn pri" id="fr-re">↺ Reintentar</button> <button class="btn sec" id="fr-sal2">✕ Salir</button></div>`;
    $('#fr-re').onclick = () => { cerrar(); francotirador(caja); }; $('#fr-sal2').onclick = salir; };

  /* ---------- portada (todavía no se ha descargado nada pesado) ---------- */
  capa.innerHTML = `<h3>Franco<em>tirador</em></h3><p class="fr-corto">Pilla a Trevor, el turista, en el puerto al atardecer. 5 rondas, cada vez más difíciles.</p>
    <p class="fr-largo">Atardecer en el puerto deportivo. Trevor, el turista más chulo de la costa, se esconde entre contenedores, palés, barcas y bidones… y cuando fallas se burla de ti. Apunta con la mira, aguanta la respiración, vigila el viento y píllale con tu munición de pintura antes de que acabe el tiempo.</p>
    <p class="fr-teclas">${tactil ? '📱 Arrastra para apuntar · 🔭 mira · 🫁 aire · 🔄 recargar · 🎯 disparar' : '🖱️ Ratón para apuntar (con la mira, lleva el ratón al borde para girar) · flechas o WASD = girar · clic derecho o rueda = mira · clic = disparar · R = recargar · Mayús = aire · Esc = salir'}</p>
    <div><button class="btn pri" id="fr-empezar">🎯 Empezar</button></div><p class="fr-teclas">🏆 Tu récord: ${record()} puntos · El 3D se descarga al pulsar «Empezar» (unos 3 MB).</p>`;
  $('#fr-empezar').onclick = () => { if (empezado) return; empezado = true; SON.ctx(); desbloqueaVoz(); ajustaMovil(true); juego().catch(e => { console.warn('Francotirador:', e); if (!cerrado) error('Algo ha fallado al preparar el juego. Puedes reintentarlo o salir.'); }); };
  $('#fr-cal').onclick = () => { if (!motor) { $('#fr-cal').textContent = '⚙️ Pulsa Empezar'; return; } motor.cambiaCalidad(); };

  /* ================= carga y juego ================= */
  const juego = async () => {
    const T0 = performance.now();
    capa.classList.remove('portada');
    capa.innerHTML = `<h3>Cargando el <em>puerto</em>…</h3><div class="fr-carga"><i id="fr-prog"></i></div><p id="fr-pt">Descargando el motor 3D…</p><p class="fr-teclas">Puedes salir cuando quieras con «✕ Salir» o la tecla Esc.</p>`;
    const prog = (k, txt) => { const b = $('#fr-prog'); if (b) b.style.width = Math.round(Math.max(.03, k) * 100) + '%'; if (txt) pon('#fr-pt', txt); };
    try { await cargaMotor(); } catch(e) { if (!cerrado) error('No se ha podido descargar el motor 3D. Revisa tu conexión a internet y vuelve a intentarlo.'); return; }
    if (cerrado) return; prog(.15, 'Preparando el muelle, los yates y a Trevor…');

    /* ---------- motor 3D, con la calidad justa para el equipo ---------- */
    let renderer;
    try { renderer = new THREE.WebGLRenderer({canvas: cv, antialias: false, powerPreference: 'default', stencil: false}); }
    catch(e) { error('Tu navegador no puede mostrar gráficos 3D (WebGL). Prueba con Chrome, Edge o Firefox actualizados.'); return; }
    const scene = new THREE.Scene();
    let ro = null, io = null;
    motor = { destruye() { ro && ro.disconnect(); io && io.disconnect();
      const vistas = new Set(); scene.traverse(o => { if (o.geometry) o.geometry.dispose(); [].concat(o.material || []).forEach(m => { if (vistas.has(m)) return; vistas.add(m); for (const k in m) { const v = m[k]; if (v && v.isTexture) v.dispose(); } m.dispose(); }); });
      if (scene.background && scene.background.isTexture) scene.background.dispose(); if (scene.environment) scene.environment.dispose();
      renderer.renderLists.dispose(); renderer.dispose(); try { renderer.forceContextLoss(); } catch(e){} renderer.domElement.width = renderer.domElement.height = 1; } };
    escucha(cv, 'webglcontextlost', e => { e.preventDefault(); error('La tarjeta gráfica ha cerrado el 3D (suele pasar si el equipo va muy justo). Puedes reintentarlo en calidad mínima o salir.'); guarda('franco_cal', '0'); });
    renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
    renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
    const gpu = (() => { try { const gl = renderer.getContext(), x = gl.getExtension('WEBGL_debug_renderer_info'); return x ? String(gl.getParameter(x.UNMASKED_RENDERER_WEBGL)) : ''; } catch(e){ return ''; } })();
    const dedicada = /nvidia|geforce|rtx|gtx|quadro|radeon rx|radeon pro|arc\(tm\) a\d|arc a\d/i.test(gpu);
    const CAL = [{n: 'Mínima', pr: .7, sombra: false}, {n: 'Baja', pr: 1, sombra: false}, {n: 'Media', pr: 1, sombra: true}];
    const elegida = lee('franco_cal', 'auto');
    let calAuto = !/^[012]$/.test(elegida);
    let cal = calAuto ? Math.min(dedicada && !tactil ? 2 : 1, +lee('franco_cal_ini', 2)) : +elegida;
    if (navigator.deviceMemory && navigator.deviceMemory < 4 && calAuto) cal = Math.min(cal, 0);

    const FOV = 42, CAM_Y = 11, camara = new THREE.PerspectiveCamera(FOV, 16 / 9, .05, 3000); camara.rotation.order = 'YXZ'; camara.position.set(0, CAM_Y, 2); scene.add(camara);
    const BASE_PITCH = Math.atan2(.5 - CAM_Y, 66);
    const tamano = () => { const w = campo.clientWidth || 640, h = campo.clientHeight || 360; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, cal >= 2 ? 1.5 : 1) * CAL[cal].pr); renderer.setSize(w, h, false);
      camara.aspect = w / h; camara.updateProjectionMatrix(); const dp = Math.min(devicePixelRatio || 1, 2); hudC.width = w * dp; hudC.height = h * dp; hud.setTransform(dp, 0, 0, dp, 0, 0); };
    tamano(); ro = new ResizeObserver(() => { tamano(); if (!corriendo && pasoFn) pasoFn(0); }); ro.observe(campo);

    // luz del atardecer: sol bajo y anaranjado por la izquierda, cielo violeta
    const SOL_DIR = new THREE.Vector3(-.73, .32, -.6).normalize();
    const sol = new THREE.DirectionalLight(0xffc28e, 2.9); sol.position.copy(SOL_DIR).multiplyScalar(90).add(new THREE.Vector3(0, 0, -66)); sol.target.position.set(0, 0, -66); scene.add(sol, sol.target);
    sol.shadow.mapSize.set(1024, 1024); Object.assign(sol.shadow.camera, {left: -26, right: 26, top: 20, bottom: -20, near: 20, far: 170}); sol.shadow.bias = -.0008; sol.shadow.normalBias = .04;
    scene.add(new THREE.HemisphereLight(0xcfd6ff, 0x6b5e52, .6));
    scene.fog = new THREE.Fog(0xe9a48c, 260, 1900);

    /* ---------- descargas (con barra de progreso) ---------- */
    const fallos = []; let hechas = 0, total = 0;
    const tarea = p => { total++; return p.finally(() => { hechas++; prog(.15 + .65 * hechas / total); }); };
    const texL = new THREE.TextureLoader();
    const cielo = tarea(texL.loadAsync(RUTA + (cal ? 'atardecer_2k.jpg' : 'atardecer_1k.jpg')).then(t => { t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace; scene.background = t; })
      .catch(() => { scene.background = new THREE.Color(0xe7859e); fallos.push('cielo'); }));
    const reflejos = tarea(texL.loadAsync(RUTA + 'atardecer_1k.jpg').then(t => { t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace;
      const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromEquirectangular(t).texture; pm.dispose(); t.dispose(); }).catch(() => fallos.push('reflejos')));
    const gltfL = new GLTFLoader(), MODELOS = {};
    const modelos = ['planter_box_01', 'potted_plant_04', 'calathea_orbifolia_01'].map(id => tarea(gltfL.loadAsync(`${RUTA}${id}/${id}_1k.gltf`).then(g => { g.scene.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); MODELOS[id] = g.scene; })
      .catch(e => { console.warn('Francotirador: no cargó', id, e); fallos.push(id); })));
    const mgr = new THREE.LoadingManager(); mgr.addHandler(/\.tga$/i, {setPath() { return this; }, load: () => new THREE.Texture()});
    const ANIMS = ['walk_neutral_01', 'run_fast_01', 'idle_look_around_01', 'idle_neutral_01', 'cheer_01', 'dancing_cool', 'dancing_neutral', 'gestic_laugh_low', 'claphands_01', 'sit_chair_breathe_01', 'sit_chair_idle_look_around', 'take_picture'];
    const cargaAnim = n => fetch(`${RUTA}anim/${n}.anim`).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then(buf => {
      const hl = new DataView(buf).getUint32(0, true), cab = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl)));
      const off = 4 + hl + (4 - (4 + hl) % 4) % 4, F = cab.frames, Q = new Int16Array(buf, off, cab.q.length * F * 4), P = new Float32Array(buf, off + Q.byteLength, cab.p.length * F * 3);
      const tiempos = Float32Array.from({length: F}, (_, i) => i / cab.fps), pistas = [];
      cab.q.forEach((b, k) => { if (!/^Bip01/.test(b)) return; const v = new Float32Array(F * 4); for (let j = 0; j < F * 4; j++) v[j] = Q[k * F * 4 + j] / 32767; pistas.push(new THREE.QuaternionKeyframeTrack(b + '.quaternion', tiempos, v)); });
      cab.p.forEach((b, k) => { const v = P.slice(k * F * 3, (k + 1) * F * 3);
        if (b === 'Bip01' && F > 1) for (let c = 0; c < 3; c++) { const d = v[(F - 1) * 3 + c] - v[c]; for (let i = 0; i < F; i++) v[i * 3 + c] -= d * i / (F - 1); }   // anda en el sitio
        pistas.push(new THREE.VectorKeyframeTrack(b + '.position', tiempos, v)); });
      return new THREE.AnimationClip(n, (F - 1) / cab.fps, pistas); });
    const toni = tarea(new FBXLoader(mgr).loadAsync(RUTA + 'turista/turista.fbx').then(async o => {
      const quitar = []; o.traverse(x => { if (x.isLight) quitar.push(x); }); quitar.forEach(x => x.removeFromParent());
      o.scale.setScalar(.0096);
      o.traverse(m => { if (!m.isMesh) return; m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false;
        m.material = [].concat(m.material).map(mt => { const t = texL.load(`${RUTA}turista/${mt.name}_color.jpg`); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
          return new THREE.MeshStandardMaterial({map: t, roughness: /head/.test(mt.name) ? .55 : .82, envMapIntensity: .7}); });
        if (m.material.length === 1) m.material = m.material[0]; });
      const clips = await Promise.all(ANIMS.map(n => tarea(cargaAnim(n)).catch(() => null)));
      return {o, clips}; }));
    let listo;
    try { [, , listo] = await Promise.all([cielo, reflejos, toni, ...modelos]); }
    catch(e) { console.warn('Francotirador: no cargó Trevor', e); if (!cerrado) error('No hemos podido cargar a Trevor, el turista. Revisa tu conexión y vuelve a intentarlo.'); return; }
    if (cerrado) return; prog(.82, 'Montando el puerto…'); await espera(0); if (cerrado) return;

    /* ---------- piezas: se juntan por material para dibujar mucho con pocas llamadas ---------- */
    const M = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({color: c, roughness: .8}, o));
    const _m4 = new THREE.Matrix4(), _e = new THREE.Euler(), _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _c = new THREE.Color();
    const fija = (dest, geo, mat, x, y, z, ry = 0, color = null, rx = 0, rz = 0) => {
      _m4.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz, 'YXZ')), _s.set(1, 1, 1)); const g = geo.index ? geo.toNonIndexed() : geo.clone(); g.applyMatrix4(_m4);
      for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
      if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
      if (mat.vertexColors) { _c.set(color ?? 0xffffff); const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = _c.r; a[i * 3 + 1] = _c.g; a[i * 3 + 2] = _c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); }
      if (!dest.has(mat)) dest.set(mat, []); dest.get(mat).push(g); };
    const fusiona = (dest, padre, sombra = true) => { for (const [mat, gs] of dest) { const m = new THREE.Mesh(mergeGeometries(gs, false), mat); m.castShadow = sombra && !mat.userData.sinSombra; m.receiveShadow = !mat.userData.sinSombra; padre.add(m); gs.forEach(g => g.dispose()); } dest.clear(); return padre; };
    const BOX = (w, h, d) => new THREE.BoxGeometry(w, h, d), CIL = (r1, r2, h, n = 12) => new THREE.CylinderGeometry(r1, r2, h, n);
    const ESTAT = new Map(), LEJOS = new THREE.Group(); scene.add(LEJOS);
    // polvo y motas de luz flotando en el aire (solo si el equipo puede)
    const POLVO = new THREE.Group(); scene.add(POLVO); {
      const n = 220, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const lejos = i < 150; pos[i * 3] = azar(lejos ? -22 : -6, lejos ? 22 : 6); pos[i * 3 + 1] = azar(.3, lejos ? 9 : 4); pos[i * 3 + 2] = lejos ? azar(-82, -48) : azar(-14, -3); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      POLVO.add(new THREE.Points(g, new THREE.PointsMaterial({map: TEX.punto('rgba(255,220,170,.9)'), size: .05, sizeAttenuation: true, transparent: true, opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending, fog: false}))); }
    // bruma de calor en el horizonte: una capa cálida que tiembla un poco
    const BRUMA = (() => { const c = document.createElement('canvas'); c.width = 4; c.height = 128; const x = c.getContext('2d'), gr = x.createLinearGradient(0, 0, 0, 128);
      gr.addColorStop(0, 'rgba(255,190,140,0)'); gr.addColorStop(.55, 'rgba(255,175,135,.55)'); gr.addColorStop(.7, 'rgba(255,170,130,.35)'); gr.addColorStop(1, 'rgba(255,170,130,0)'); x.fillStyle = gr; x.fillRect(0, 0, 4, 128);
      const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(3400, 70), new THREE.MeshBasicMaterial({map: tx, transparent: true, depthWrite: false, fog: false, opacity: .5})); m.position.set(0, 18, -1250); LEJOS.add(m); return m; })();

    const TX0 = -19, TX1 = 19, TZ0 = -54, TZ1 = -79, MUELLE = -80.5, AGUA_Y = -1.3;
    const mOnd = M(0xffffff, {map: TEX.ondulado(), vertexColors: true, roughness: .6, metalness: .2, envMapIntensity: .45});
    const mOscuro = M(0x2b2d33, {roughness: .6, metalness: .5}), mBlanco = M(0xf2f2ef, {roughness: .35, envMapIntensity: 1}), mCristal = M(0x1b2235, {roughness: .05, metalness: .8, envMapIntensity: 1.6});
    const mTeca = M(0xffffff, {map: TEX.madera(true), roughness: .75}), mHorm = M(0xc9c2b8, {roughness: .9}), mNegro = M(0x18181a, {roughness: .85}), mColor = M(0xffffff, {vertexColors: true, roughness: .5, metalness: .2});

    // suelo del muelle, borde, norays y neumáticos
    const suelo = new THREE.Mesh(new THREE.PlaneGeometry(160, 92), M(0xe6e2dc, {map: TEX.muelle(), roughness: .92, envMapIntensity: .25})); suelo.rotation.x = -Math.PI / 2; suelo.position.set(0, 0, MUELLE + 46); suelo.receiveShadow = true; scene.add(suelo);
    const mLinea = M(0xf2c230, {roughness: .7}); mLinea.userData.sinSombra = true;
    for (let x = -60; x <= 60; x += 4) fija(ESTAT, BOX(2.2, .01, .14), mLinea, x, .006, MUELLE + 1.6);
    [[-22, -30, 92], [22, -30, 92]].forEach(([x, z, l]) => fija(ESTAT, BOX(.14, .01, l * .55), mLinea, x, .006, z));
    fija(ESTAT, BOX(160, .3, .7), mHorm, 0, .15, MUELLE + .35); fija(ESTAT, BOX(160, 2.2, .6), M(0x6d6862, {roughness: .95}), 0, -1.1, MUELLE - .05);
    const neum = new THREE.TorusGeometry(.42, .16, 8, 16);
    for (let x = -66; x <= 66; x += 5.5) { fija(ESTAT, neum, mNegro, x, -.55, MUELLE - .45, 0); fija(ESTAT, CIL(.17, .22, .55, 10), mOscuro, x + 2.6, .42, MUELLE + .6); fija(ESTAT, CIL(.26, .26, .08, 10), mOscuro, x + 2.6, .72, MUELLE + .6); }
    // mi azotea en primer plano
    fija(ESTAT, BOX(10, 1, .7), M(0xe4dbd0, {roughness: .9}), 0, CAM_Y - 2.05, -.4); fija(ESTAT, BOX(10.4, .12, .9), M(0xb9b0a3, {roughness: .9}), 0, CAM_Y - 1.5, -.4);
    fija(ESTAT, BOX(30, .2, 12), M(0x8e8a86, {roughness: .95}), 0, CAM_Y - 2.6, 5.6);
    // el agua (olas con mapa de normales que se mueve)
    const aguaN = repite(TEX.aguaN(), 90, 90);
    const agua = new THREE.Mesh(new THREE.PlaneGeometry(5000, 5000), new THREE.MeshStandardMaterial({color: 0x1a2147, roughness: .16, metalness: .3, normalMap: aguaN, normalScale: new THREE.Vector2(.22, .22), envMapIntensity: .85}));
    agua.rotation.x = -Math.PI / 2; agua.position.set(0, AGUA_Y, MUELLE - 2500); scene.add(agua);
    // pantalanes de madera del puerto deportivo
    fija(ESTAT, BOX(84, .25, 2.4), mTeca, 6, AGUA_Y + .35, -89);
    for (let x = -30; x <= 42; x += 12) fija(ESTAT, BOX(1.4, .25, 14), mTeca, x, AGUA_Y + .35, -97);
    for (let x = -34; x <= 46; x += 4) fija(ESTAT, CIL(.12, .12, 2.6, 8), mOscuro, x, AGUA_Y + .2, -87.6);

    // contenedores: los del patio (decorado) y los que sirven de escondite
    const COLORES_CONT = [0xc0392b, 0x1f6fb5, 0x2e8b57, 0xe39b2f, 0x8a3b8f, 0x3d4f63, 0xd75a7a, 0x18a3a0, 0xb54a28, 0xf0e6d2];
    const contenedor = (dest, x, y, z, ry, color, largo = 12.2) => { fija(dest, BOX(largo, 2.59, 2.44), mOnd, x, y + 1.295, z, ry, color);
      const c = Math.cos(ry), s = Math.sin(ry), ex = x + c * largo / 2, ez = z - s * largo / 2;
      for (let i = -1; i <= 1; i += 2) fija(dest, BOX(.04, 2.4, .06), mOscuro, ex + c * .03 + s * i * .45, y + 1.3, ez - s * .03 + c * i * .45, ry); };
    for (let fila = 0; fila < 3; fila++) for (let i = 0; i < 6; i++) { const alto = 1 + Math.floor(Math.random() * 3); for (let k = 0; k < alto; k++) contenedor(ESTAT, -27 - fila * 2.6, k * 2.6, -12 - i * 12.8, Math.PI / 2, elige(COLORES_CONT)); }
    for (let i = 0; i < 5; i++) for (let k = 0; k < 1 + (i % 3); k++) contenedor(ESTAT, -40 - k * 0, k * 2.6, -14 - i * 13, Math.PI / 2, elige(COLORES_CONT));
    // almacenes a la derecha
    [[38, -26, 26, 12, 34, 0xcfd8dc], [38, -62, 26, 14, 30, 0x9ed2d0]].forEach(([x, z, w, h, d, col]) => { fija(ESTAT, BOX(w, h, d), mOnd, x, h / 2, z, 0, col); fija(ESTAT, BOX(w + .6, .5, d + .6), mHorm, x, h + .25, z);
      for (let k = -1; k <= 1; k += 2) fija(ESTAT, BOX(.15, 5.5, 5), mOnd, x - w / 2 - .05, 2.75, z + k * d / 4, 0, 0x6c7378); });
    // grúas del puerto (pórticos) y un buque portacontenedores al fondo
    const mGrua = M(0xd8553a, {roughness: .55, metalness: .4});
    [[-46, -84], [-64, -84]].forEach(([x, z]) => { const L = [];
      for (const dx of [-5, 5]) for (const dz of [5, -9]) fija(ESTAT, BOX(.9, 30, .9), mGrua, x + dx, 15, z + dz);
      for (const dz of [5, -9]) fija(ESTAT, BOX(11, 1.2, 1), mGrua, x, 30, z + dz); for (const dx of [-5, 5]) fija(ESTAT, BOX(1, 1.2, 14), mGrua, x + dx, 30, z - 2);
      fija(ESTAT, BOX(3, 2, 62), mGrua, x, 33, z - 14); fija(ESTAT, BOX(4.5, 3.5, 6), mBlanco, x, 29.5, z - 2); fija(ESTAT, BOX(.3, 12, .3), mGrua, x, 39, z + 2);
      for (let k = 0; k < 6; k++) fija(ESTAT, BOX(.15, .15, 12.4), mGrua, x, 37.5 - k * .7, z + 2 - 6 - k * 4, 0, null, -.6 + k * .02); });
    { const B = new Map(); fija(B, BOX(150, 9, 26), M(0x2a3550, {roughness: .5, metalness: .3}), -110, AGUA_Y + 3.5, -112); fija(B, BOX(150.4, 2.2, 26.4), M(0x9b2b2b, {roughness: .6}), -110, AGUA_Y + .4, -112);
      fija(B, BOX(14, 18, 24), mBlanco, -178, AGUA_Y + 16, -112);
      for (let i = 0; i < 9; i++) for (let k = 0; k < 2 + (i % 3); k++) for (let r = 0; r < 3; r++) contenedor(B, -165 + i * 13.5, AGUA_Y + 8 + k * 2.6, -120 + r * 8, 0, elige(COLORES_CONT), 12.2);
      fusiona(B, LEJOS); }
    // rascacielos de la otra orilla, con ventanas encendidas al anochecer
    { const [vm, ve] = TEX.ventanas(), B = new Map(); const mTorre = M(0x8d88b0, {map: vm, emissiveMap: ve, emissive: 0xffd2a0, emissiveIntensity: 1.0, roughness: .3, metalness: .45, envMapIntensity: .8});   // cristal que refleja el atardecer
      const mNeon = new THREE.MeshBasicMaterial({vertexColors: true}); mNeon.userData.sinSombra = true;
      for (let i = 0; i < 46; i++) { const x = -1000 + i * 44 + azar(-12, 12), z = -720 - Math.random() * 260, w = azar(18, 46), h = Math.random() < .25 ? azar(110, 210) : azar(30, 100), d = azar(18, 40);
        const g = BOX(w, h, d), uv = g.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * w / 44, uv.getY(k) * h / 52); fija(B, g, mTorre, x, h / 2 - 2, z);
        if (Math.random() < .35) fija(B, BOX(w + .4, .8, d + .4), mNeon, x, h - .4, z, 0, elige([0xff4fa3, 0x00e5ff, 0xb47cff, 0xffb347])); }
      fusiona(B, LEJOS, false); }

    // yates del puerto deportivo (cada uno se mece en el agua)
    const BARCOS = [];
    const yate = (x, z, ry, L, color, vela) => { const B = new Map(), w = L * .32;
      const forma = new THREE.Shape(); forma.moveTo(-w / 2, -L / 2); forma.lineTo(w / 2, -L / 2); forma.lineTo(w / 2, L * .12); forma.quadraticCurveTo(w / 2, L * .38, 0, L / 2); forma.quadraticCurveTo(-w / 2, L * .38, -w / 2, L * .12); forma.closePath();
      const casco = (h, s) => { const g = new THREE.ExtrudeGeometry(forma, {depth: h, bevelEnabled: false, curveSegments: 8}); g.rotateX(-Math.PI / 2); g.scale(s, 1, s); return g; };
      fija(B, casco(1.5, 1), mBlanco, 0, -.6, 0); fija(B, casco(.18, 1.012), mColor, 0, .35, 0, 0, color); fija(B, casco(.06, .9), mTeca, 0, .9, 0);
      fija(B, BOX(w * .62, .95, L * .34), mBlanco, 0, 1.4, L * .12); fija(B, BOX(w * .64, .38, L * .3), mCristal, 0, 1.45, L * .1);
      if (vela) { fija(B, CIL(.07, .09, L * 1.3, 8), mBlanco, 0, .9 + L * .65, -L * .05); fija(B, CIL(.05, .05, L * .45, 8), mBlanco, 0, 2.2, L * .18, 0, null, Math.PI / 2); }
      else { fija(B, BOX(w * .5, .7, L * .2), mBlanco, 0, 2.2, L * .16); fija(B, BOX(w * .52, .25, L * .18), mCristal, 0, 2.3, L * .15); }
      const g = fusiona(B, new THREE.Group()); g.position.set(x, AGUA_Y, z); g.rotation.y = ry; scene.add(g); BARCOS.push({g, f: Math.random() * 6, y: AGUA_Y}); g.updateMatrixWorld(true); return g; };
    [[-24, -95, 0, 11, 0xff4fa3, 0], [-12, -94, .05, 13, 0x18a3a0, 0], [0, -95.5, -.04, 10, 0x1f2f6b, 1], [12, -94, 0, 14, 0xb47cff, 0], [24, -95, .03, 9, 0xffb347, 1], [36, -94.5, 0, 12, 0x222222, 0],
      [-6, -104, 0, 12, 0x2e8b57, 1], [18, -104, 0, 15, 0xd75a7a, 0]].forEach(a => yate(...a));

    // palmeras (tronco y copa en solo dos piezas cada una)
    const hojaMat = new THREE.MeshStandardMaterial({map: TEX.hoja(), alphaTest: .4, side: THREE.DoubleSide, roughness: .7}), troncoMat = M(0xffffff, {map: TEX.tronco(), roughness: .95});
    const hojaGeo = (() => { const g = new THREE.PlaneGeometry(1.1, 3.4, 2, 10); g.translate(0, 1.7, 0); g.rotateX(-Math.PI / 2); const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) { const z = -p.getZ(i), x = p.getX(i); p.setY(i, -0.12 * z * z + Math.abs(x) * .35); } g.computeVertexNormals(); return g; })();
    const PALMAS = [];
    const palmera = (x, y, z, alto = 7, s = 1, padre = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s);
      const inc = azar(-.5, .5), curva = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(inc * .4, alto * .35, inc * .2), new THREE.Vector3(inc, alto * .7, inc * .5), new THREE.Vector3(inc * 1.6, alto, inc * .8)]);
      const tr = new THREE.Mesh(new THREE.TubeGeometry(curva, 8, .17, 6), troncoMat); tr.castShadow = true; g.add(tr);
      const L = new Map(); for (let i = 0; i < 9; i++) fija(L, hojaGeo, hojaMat, 0, 0, 0, i / 9 * Math.PI * 2 + azar(-.2, .2), null, azar(-.35, .15));
      const copa = fusiona(L, new THREE.Group()); copa.position.copy(curva.getPoint(1)); g.add(copa);
      padre.add(g); PALMAS.push({copa, f: Math.random() * 6}); return g; };
    for (let i = 0; i < 6; i++) palmera(24 + i * 6.5 + azar(-1, 1), 0, MUELLE + 3 + azar(0, 1.5), azar(8, 11));
    for (let i = 0; i < 3; i++) palmera(-24 - i * 7, 0, MUELLE + 4, azar(8, 10));
    // farolas (las luces, en un solo dibujo)
    const brillos = [];
    for (let x = -20; x <= 60; x += 16) { fija(ESTAT, CIL(.07, .1, 6, 8), mOscuro, x, 3, MUELLE + 2.2); fija(ESTAT, BOX(.8, .12, .25), mOscuro, x + .3, 6, MUELLE + 2.2); brillos.push(x + .6, 5.85, MUELLE + 2.2); }
    { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(brillos, 3));
      scene.add(new THREE.Points(g, new THREE.PointsMaterial({map: TEX.punto('rgba(255,214,150,1)'), size: 1.6, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending}))); }
    // banderín que marca el viento (en el borde del muelle)
    const banderaGeo = new THREE.PlaneGeometry(1.4, .8, 12, 4); banderaGeo.translate(.7, 0, 0);
    const banderaBase = banderaGeo.attributes.position.array.slice();
    const bandera = new THREE.Mesh(banderaGeo, new THREE.MeshStandardMaterial({map: TEX.bandera(), side: THREE.DoubleSide, roughness: .8})); bandera.castShadow = true;
    fija(ESTAT, CIL(.04, .05, 6, 8), mBlanco, 13, 3, MUELLE + 1.1); bandera.position.set(13, 5.6, MUELLE + 1.1); scene.add(bandera);
    // gaviotas que planean
    const GAVIOTAS = []; { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, .2, -.9, .15, -.1, 0, 0, -.25, 0, 0, .2, .9, .15, -.1, 0, 0, -.25], 3)); g.computeVertexNormals();
      const mt = new THREE.MeshBasicMaterial({color: 0x2a2236, side: THREE.DoubleSide});
      for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(g, mt); scene.add(m); GAVIOTAS.push({m, r: azar(30, 70), c: new THREE.Vector3(azar(-40, 40), azar(18, 30), azar(-120, -90)), v: azar(.15, .3) * (Math.random() < .5 ? -1 : 1), f: Math.random() * 6}); } }

    /* ---------- escondites (aparecen más en cada ronda) ---------- */
    const COL = [], CUB = [];
    const coloca = (id, alto) => { const src = MODELOS[id]; if (!src) return null; const o = src.clone(true); const b = new THREE.Box3().setFromObject(o), s = alto / Math.max(.01, b.max.y - b.min.y);
      o.scale.setScalar(s); o.position.y = -b.min.y * s; const g = new THREE.Group(); g.add(o); return g; };
    const registra = (g, tipo, x, z, rot, nivel, esconde, potH = 0) => { g.position.set(x, 0, z); g.rotation.y = rot; scene.add(g); g.updateMatrixWorld(true);
      const b = new THREE.Box3().setFromObject(g); if (tipo === 'planta') { const s = b.getSize(new THREE.Vector3()); b.expandByVector(new THREE.Vector3(-s.x * .12, 0, -s.z * .12)); }
      const c = {box: b, tipo, obj: g, potH, wob: 0, nivel}; COL.push(c);
      if (esconde) CUB.push({x, z, r: Math.max(b.max.x - b.min.x, b.max.z - b.min.z) / 2, alto: b.max.y, nivel, obj: g, col: c});
      if (nivel > 1) g.visible = false; return c; };
    const pieza = hacer => { const L = new Map(); hacer(L); return fusiona(L, new THREE.Group()); };
    const mMadera = M(0xffffff, {map: TEX.madera(), roughness: .85}), mPale = M(0xffffff, {map: TEX.madera(true), roughness: .85}), mLona = M(0xffffff, {map: TEX.lona(), roughness: .9, side: THREE.DoubleSide});
    const esContenedor = (color) => pieza(L => contenedor(L, 0, 0, 0, Math.PI / 2, color, 6.06));
    const pales = (n1, n2) => pieza(L => { const p = (x, y, z) => { fija(L, BOX(1.2, .022, 1), mPale, x, y + .13, z); for (const dz of [-.42, 0, .42]) fija(L, BOX(1.2, .1, .1), mPale, x, y + .06, z + dz); };
      for (let i = 0; i < n1; i++) p(-.65, i * .145, 0); for (let i = 0; i < n2; i++) p(.65, i * .145, .05);
      fija(L, BOX(1.05, .55, .9), mColor, -.65, n1 * .145 + .28, 0, .1, 0xd9c9a3); });
    const barca = () => pieza(L => { const len = 4.4, w = 1.5, f = new THREE.Shape(); f.moveTo(-w / 2, -len / 2); f.lineTo(w / 2, -len / 2); f.quadraticCurveTo(w / 2 + .1, len * .25, 0, len / 2); f.quadraticCurveTo(-w / 2 - .1, len * .25, -w / 2, -len / 2);
      const g = new THREE.ExtrudeGeometry(f, {depth: .75, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 2}); g.rotateX(-Math.PI / 2); g.rotateY(Math.PI / 2);
      fija(L, g, mColor, 0, .55, 0, 0, 0xf4f1ea); fija(L, BOX(len * .92, .12, w * .98), mColor, -.05, 1.2, 0, 0, 0x18a3a0);
      for (const x of [-1.2, 1.2]) { fija(L, BOX(.12, .6, 1.3), mPale, x, .3, 0); } fija(L, BOX(.3, .06, w * .9), mPale, .2, 1.28, 0); });
    const bidones = () => pieza(L => { const cols = [0x1f6fb5, 0xc0392b, 0xe39b2f, 0x2e8b57]; [[-.32, 0], [.32, .02], [0, .55], [.62, .6]].forEach(([x, z], i) => {
      fija(L, CIL(.29, .29, .88, 14), mColor, x, .44, z, 0, cols[i % 4]); for (const y of [.3, .6]) fija(L, new THREE.TorusGeometry(.295, .018, 6, 16), mColor, x, y, z, 0, cols[i % 4], Math.PI / 2); });
      fija(L, CIL(.29, .29, .88, 14), mColor, -.1, .88 + .44, .25, 0, 0x1f6fb5); });
    const valla = () => pieza(L => { fija(L, BOX(3.4, 1.9, .03), mLona, 0, 1.15, 0); for (const x of [-1.72, 1.72]) { fija(L, CIL(.025, .025, 2.1, 6), mOscuro, x, 1.1, 0); fija(L, BOX(.6, .14, .25), mHorm, x, .07, 0); }
      fija(L, CIL(.02, .02, 3.44, 6), mOscuro, 0, 2.12, 0, 0, null, 0, Math.PI / 2); fija(L, CIL(.02, .02, 3.44, 6), mOscuro, 0, .2, 0, 0, null, 0, Math.PI / 2); });
    const cajasPlastico = () => pieza(L => { for (let k = 0; k < 4; k++) for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) fija(L, BOX(.6, .32, .42), mColor, i * .62 - .31, .16 + k * .33, j * .44 - .22, 0, (k + i + j) % 3 ? 0x1f6fb5 : 0xe74c3c);
      fija(L, BOX(.6, .32, .42), mColor, .31, .16 + 4 * .33, 0, .3, 0x1f6fb5); });
    const cajas = () => pieza(L => { [[-.52, .5, 0, 1], [.52, .5, .05, 1], [0, 1.45, 0, .9]].forEach(([x, y, z, s]) => fija(L, BOX(s, s, s), mMadera, x, y, z, s < 1 ? .3 : 0)); });
    const seto = (w) => { const g = new THREE.Group(); const geo = new THREE.SphereGeometry(1, 18, 12); const p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + Math.sin(x * 7 + z * 5) * .05 + Math.sin(y * 9 + x * 4) * .05; p.setXYZ(i, x * k, y * k, z * k); } geo.computeVertexNormals();
      const mt = M(0xffffff, {map: TEX.hojas(), roughness: .9}), n = Math.max(2, Math.round(w / .9)), L = new Map();
      for (let i = 0; i < n; i++) { const gg = geo.clone(); gg.scale(w / n * .75, .5, .48); fija(L, gg, mt, -w / 2 + (i + .5) * w / n, 1.0, 0); }
      return fusiona(L, g); };
    const planta = (id, alto) => coloca(id, alto) || seto(1.2);
    const jardinera = () => { const j = coloca('planter_box_01', .6); const g = new THREE.Group(); if (j) g.add(j); const s = seto(1.9); s.position.y = -.15; g.add(s); return g; };
    // ronda 1
    registra(esContenedor(0xc0392b), 'metal', -12.5, -66, 0, 1, true);
    registra(pales(6, 4), 'madera', 5.5, -60.5, .1, 1, true);
    registra(barca(), 'madera', -2, -71.5, .08, 1, true);
    registra(bidones(), 'metal', 11.5, -68, .3, 1, true);
    registra(planta('potted_plant_04', 1.55), 'planta', -5.5, -58.5, 0, 1, true, .5);
    // rondas siguientes
    registra(valla(), 'lona', 14.5, -59.5, -.15, 2, true);
    registra(cajas(), 'madera', -16, -75.5, -.2, 2, true);
    registra(cajasPlastico(), 'plastico', -7, -76.5, .2, 3, true);
    registra(planta('calathea_orbifolia_01', 1.4), 'planta', 7.5, -76, 2, 3, true, .4);
    { const c = registra(jardinera(), 'planta', 16, -74.5, Math.PI / 2, 4, true, .6); palmera(0, .45, 0, 4.5, .85, c.obj); }   // la palmera, después: su copa no para balas
    registra(pales(5, 6), 'madera', -8.5, -64.5, -.25, 4, true);
    registra(bidones(), 'metal', 2.5, -64.5, .9, 5, true);
    registra(cajas(), 'madera', 9.5, -56.8, 0, 5, true);
    BARCOS.forEach(b => { const bx = new THREE.Box3().setFromObject(b.g); COL.push({box: bx, tipo: 'barco', obj: b.g, wob: 0, nivel: 0, fijo: true}); });
    fusiona(ESTAT, scene);
    const escondites = () => CUB.filter(c => c.nivel <= nivel + 1);
    prog(.88, 'Despertando a Trevor…'); await espera(0); if (cerrado) return;

    /* ---------- Trevor, el turista ---------- */
    const T = {g: new THREE.Group(), o: listo.o, mixer: new THREE.AnimationMixer(listo.o), acts: {}, actual: null, modo: 'espera', t: 0, ruta: [], cub: null, presion: 0, y: 0, yObj: 0, huesos: {}, pw: 0, lw: 0, lenguaT: 0, burla: null};
    T.g.add(T.o); scene.add(T.g);
    listo.clips.forEach((c, i) => { if (c) T.acts[ANIMS[i]] = T.mixer.clipAction(c); });
    T.o.traverse(b => { if (b.isBone) T.huesos[b.name] = b; });
    const H = n => T.huesos['Bip01_' + n];
    const sombraTrevor = new THREE.Mesh(new THREE.CircleGeometry(.45, 20), new THREE.MeshBasicMaterial({map: TEX.punto('rgba(0,0,0,.55)'), transparent: true, depthWrite: false})); sombraTrevor.rotation.x = -Math.PI / 2; sombraTrevor.position.y = .015; T.g.add(sombraTrevor);
    // pegar algo a un hueso, con los ejes del personaje (arriba +y, delante +z) y en metros
    const pegar = hueso => { const g = new THREE.Group(); T.g.updateMatrixWorld(true); const qB = hueso.getWorldQuaternion(new THREE.Quaternion()), qG = T.g.getWorldQuaternion(new THREE.Quaternion()), sB = hueso.getWorldScale(new THREE.Vector3());
      g.quaternion.copy(qB.invert().multiply(qG)); g.scale.set(1 / sB.x, 1 / sB.y, 1 / sB.z); hueso.add(g); return g; };
    const accesorios = {}, FRENTE = -1, cabeza = H('Head'), espalda = H('Spine1') || H('Spine');
    if (cabeza) { const g = new THREE.Group(); g.scale.setScalar(1 / .0096); cabeza.add(g); const k = new THREE.Group(); k.rotation.set(0, 0, -Math.PI / 2); k.position.set(.1, 0, 0); g.add(k); accesorios.k = k;
      const tela = M(0xf4e3b2, {roughness: .9}); const gorro = new THREE.Group();
      const copa = new THREE.Mesh(new THREE.CylinderGeometry(.1, .115, .09, 18), tela); copa.position.y = .06; gorro.add(copa);
      const ala = new THREE.Mesh(new THREE.CylinderGeometry(.19, .2, .015, 22), tela); ala.position.y = .015; gorro.add(ala);
      const cinta = new THREE.Mesh(new THREE.CylinderGeometry(.117, .117, .022, 18), M(0xff4fa3)); cinta.position.y = .03; gorro.add(cinta);
      gorro.position.set(0, .07, -.01); gorro.rotation.x = -.12; gorro.traverse(m => m.castShadow = true); k.add(gorro); accesorios.gorro = gorro;
      const gafas = new THREE.Group(), lente = new THREE.MeshStandardMaterial({color: 0x1a0a20, metalness: .9, roughness: .05, envMapIntensity: 1.5});
      [-1, 1].forEach(s => { const l = new THREE.Mesh(new THREE.SphereGeometry(.03, 12, 8), lente); l.scale.set(1.25, .95, .35); l.position.set(s * .037, 0, 0); gafas.add(l); });
      gafas.add(new THREE.Mesh(new THREE.BoxGeometry(.03, .006, .006), M(0xff4fa3)));
      gafas.position.set(FRENTE * .105, -.03, 0); gafas.rotation.y = FRENTE * Math.PI / 2; k.add(gafas); accesorios.gafas = gafas; }
    // la lengua (sale cuando se burla)
    const lengua = new THREE.Group(); { const gl = new THREE.SphereGeometry(.03, 12, 8); gl.translate(.03, 0, 0); const m = new THREE.Mesh(gl, M(0xd9506e, {roughness: .35})); m.scale.set(1.8, .38, 1); lengua.add(m); }
    lengua.visible = false; accesorios.lengua = lengua;
    if (cabeza) { const g = pegar(cabeza); g.add(lengua); lengua.position.set(0, -.05, .115); lengua.rotation.y = -Math.PI / 2; lengua.rotation.z = -.2; accesorios.gLengua = g; }
    // flotador de flamenco
    const flotMat = new THREE.MeshStandardMaterial({map: TEX.flotador(), roughness: .25, envMapIntensity: 1.1}), flotRosa = M(0xff5fa8, {roughness: .3});
    const flotador = (escala = 1) => { const g = new THREE.Group(); const aro = new THREE.Mesh(new THREE.TorusGeometry(.36, .12, 12, 24), flotMat); aro.rotation.x = Math.PI / 2; aro.castShadow = true; g.add(aro);
      const cuello = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, .38), new THREE.Vector3(0, .25, .5), new THREE.Vector3(0, .5, .4), new THREE.Vector3(0, .58, .52)]), 8, .055, 8), flotRosa);
      cuello.castShadow = true; g.add(cuello); const cab = new THREE.Mesh(new THREE.SphereGeometry(.09, 12, 10), flotRosa); cab.position.set(0, .6, .55); g.add(cab);
      const pico = new THREE.Mesh(new THREE.ConeGeometry(.04, .14, 8), mNegro); pico.position.set(0, .57, .67); pico.rotation.x = Math.PI / 2 + .5; g.add(pico);
      g.scale.setScalar(escala); return g; };
    const flot = flotador(.95); if (espalda) { const g = new THREE.Group(); g.scale.setScalar(1 / .0096); espalda.add(g); const k = new THREE.Group(); k.rotation.set(0, 0, -Math.PI / 2); g.add(k); flot.rotation.y = FRENTE * Math.PI / 2 + .75; k.add(flot); }
    else { flot.position.y = .95; T.g.add(flot); }
    accesorios.flot = flot;
    // calzoncillos de corazones y el pantalón un poco bajado (solo en la burla del culo; siempre con ropa)
    const calz = new THREE.Group(), panta = [];
    if (H('Pelvis')) { const perfil = [[.13, -.19], [.165, -.16], [.182, -.1], [.188, -.04], [.183, .02], [.172, .07], [.168, .1]].map(([r, y]) => new THREE.Vector2(r, y));
      const gc = new THREE.LatheGeometry(perfil, 24); const m = new THREE.Mesh(gc, M(0xffffff, {map: TEX.corazones(), roughness: .7, side: THREE.DoubleSide})); m.scale.set(1.04, 1, .8); m.position.z = -.025; m.castShadow = true; calz.add(m);
      const g = pegar(H('Pelvis')); g.add(calz); calz.visible = false; accesorios.calz = calz; accesorios.gCalz = g; }
    for (const lado of ['L', 'R']) { const mu = H(lado + '_Thigh'); if (!mu) continue; const r = new THREE.Mesh(new THREE.TorusGeometry(.105, .05, 8, 16), M(0xb8a27c, {roughness: .9})); r.rotation.x = Math.PI / 2; r.scale.set(1, 1, .7);
      const g = pegar(mu); g.add(r); r.position.set(0, -.3, 0); r.visible = false; panta.push(r); }
    accesorios.panta = panta;

    // mezcla suave entre animaciones (0,3–0,5 s): la nueva entra mientras la anterior sale, sin saltos
    const anima = (n, fade = .4, vel = 1) => { const a = T.acts[n] || T.acts.idle_neutral_01; if (!a) return; a.setEffectiveTimeScale(vel); if (T.actual === a) return;
      a.reset(); a.setEffectiveWeight(1); a.play(); if (T.actual) T.actual.crossFadeTo(a, fade, false); else a.fadeIn(fade); T.actual = a; };
    const cerca = x => Math.max(TX0 + .8, Math.min(TX1 - .8, x));
    const dentroZ = z => Math.max(TZ1 + .8, Math.min(TZ0 - 1.2, z));
    const puntoEscondite = c => { const dx = c.x - camara.position.x, dz = c.z - camara.position.z, d = Math.hypot(dx, dz); return new THREE.Vector3(cerca(c.x + dx / d * (c.r * .55 + .55)), 0, dentroZ(c.z + dz / d * (c.r * .55 + .55))); };
    const despejado = p => { const o = camara.position, obj = new THREE.Vector3(p.x, 1.2, p.z), d = obj.clone().sub(o), L = d.length(); const r = new THREE.Ray(o, d.normalize()), q = new THREE.Vector3();
      return !COL.some(c => c.obj.visible && !c.fijo && r.intersectBox(c.box, q) && q.distanceTo(o) < L - .3); };
    const puntoAsomo = c => { const dx = c.x - camara.position.x, dz = c.z - camara.position.z, d = Math.hypot(dx, dz), s0 = Math.random() < .5 ? -1 : 1;
      for (const o of [c.r + .7, c.r + 1.2, c.r + 1.8]) for (const s of [s0, -s0]) { const p = new THREE.Vector3(cerca(c.x - dz / d * s * o + dx / d * .3), 0, dentroZ(c.z + dx / d * s * o + dz / d * .3)); if (despejado(p)) return p; }
      return new THREE.Vector3(cerca(c.x - dz / d * s0 * (c.r + 1)), 0, dentroZ(c.z + dx / d * s0 * (c.r + 1))); };
    const puntoLibre = () => { for (let k = 0; k < 30; k++) { const p = new THREE.Vector3(azar(TX0 + 2, TX1 - 2), 0, azar(TZ1 + 2, TZ0 - 3));
        if (despejado(p) && escondites().every(c => Math.hypot(c.x - p.x, c.z - p.z) > c.r + 1.4) && Math.hypot(p.x - T.g.position.x, p.z - T.g.position.z) < 9) return p; }
      return new THREE.Vector3(azar(-4, 4), 0, azar(-62, -58)); };
    const rodea = (a, b) => { const obst = escondites().map(c => ({x: c.x, z: c.z, r: c.r + .6}));
      const ruta = [b.clone()]; let desde = a;
      for (let it = 0; it < 3; it++) { const sig = ruta[0], dx = sig.x - desde.x, dz = sig.z - desde.z, L = Math.hypot(dx, dz) || 1; let peor = null, tMin = 1;
        for (const o of obst) { const t = Math.max(0, Math.min(1, ((o.x - desde.x) * dx + (o.z - desde.z) * dz) / (L * L))); const px = desde.x + dx * t, pz = desde.z + dz * t;
          if (Math.hypot(px - o.x, pz - o.z) < o.r && Math.hypot(sig.x - o.x, sig.z - o.z) > o.r * .9 && Math.hypot(desde.x - o.x, desde.z - o.z) > o.r * .9 && t < tMin) { tMin = t; peor = {o, px, pz}; } }
        if (!peor) break; const nx = peor.px - peor.o.x, nz = peor.pz - peor.o.z, n = Math.hypot(nx, nz) || 1;
        ruta.unshift(new THREE.Vector3(cerca(peor.o.x + nx / n * (peor.o.r + .5)), 0, dentroZ(peor.o.z + nz / n * (peor.o.r + .5)))); }
      return ruta; };
    const habla = (txt, seg = 2.2) => { T.boca && T.boca.remove(); const d = document.createElement('div'); d.className = 'fr-boca'; d.textContent = txt; bocas.appendChild(d); T.boca = d; T.bocaFin = reloj + seg; };
    const dice = (txt, seg, lento) => { if (lento === undefined) lento = Math.random() < .5; const t2 = lento === true ? alarga(txt) : txt; habla(t2, seg); vozTrevor(t2, SON.mudo, lento); };
    const ir = (dest, paso, alLlegar) => { T.ruta = rodea(T.g.position, dest); T.modo = 'ir'; T.paso = paso; T.alLlegar = alLlegar; T.yObj = 0; };
    const otroEscondite = () => { const l = escondites().filter(c => c !== T.cub); return elige(l.length ? l : escondites()); };
    const aEscondite = (c, paso) => { T.cub = c; ir(puntoEscondite(c), paso, () => { T.modo = 'agachado'; T.t = azar(1.6, 3.4) / P().vel; if (fase === 'juego' && Math.random() < .35) dice(elige(FRASES.esconde)); }); };
    const asomarse = () => { const c = T.cub; ir(puntoAsomo(c), 'andar', () => { T.modo = 'asomado'; T.t = azar(...P().exp); T.gesto = Math.random() < .45 ? 'take_picture' : 'idle_look_around_01'; if (Math.random() < .5) dice(frase('asoma')); }); };
    const empiezaBurla = (tipo, frase, dur) => { T.modo = 'burla'; T.burla = tipo; T.t = dur || (tipo === 'culo' ? azar(3.2, 4.4) : azar(...P().exp) * 1.15);
      T.gesto = {lengua: 'gestic_laugh_low', orejas: 'idle_neutral_01', culo: 'idle_neutral_01'}[tipo] || elige(['dancing_cool', 'dancing_neutral', 'cheer_01']);
      dice(frase || elige(FRASES[tipo] || FRASES.insulto), 2.4, tipo === 'culo' ? undefined : false); if (tipo === 'lengua' || tipo === 'culo') SON.pedorreta(); else SON.burla(); };
    const eligeBurla = () => elige(['lengua', 'orejas', 'baile', 'culo', 'baile', 'culo']);
    const burlarse = tipo => { tipo = tipo || eligeBurla(); ir(puntoLibre(), Math.random() < .5 ? 'correr' : 'andar', () => empiezaBurla(tipo)); };
    const huye = frase => { if (T.modo === 'pillado' || T.modo === 'espera') return; T.presion = 0; T.trasBurla = null; if (frase) dice(elige(FRASES.susto), 1.6); aEscondite(otroEscondite(), 'correr'); };
    const decide = () => { const r = Math.random();
      if (T.modo === 'burla' && T.trasBurla === 'huir') { T.trasBurla = null; aEscondite(otroEscondite(), 'correr'); return; }
      if (T.modo === 'agachado') { if (r < .45) asomarse(); else if (r < .7) aEscondite(otroEscondite(), 'andar'); else burlarse(); }
      else if (T.modo === 'asomado') { if (r < .5) aEscondite(T.cub, 'andar'); else aEscondite(otroEscondite(), r < .8 ? 'correr' : 'andar'); }
      else if (T.modo === 'burla') aEscondite(otroEscondite(), 'correr'); };
    const PASO = {andar: .9, correr: 4.59};   // metros por segundo que avanza cada animación a velocidad normal (medido en sus pies)
    const mira = (x, z, dt, k = 6, extra = 0) => { const obj = Math.atan2(x - T.g.position.x, z - T.g.position.z) + extra; let d = obj - T.g.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); T.g.rotation.y += d * Math.min(1, dt * k); };
    const actualizaTrevor = dt => {
      const p = P(); T.t -= dt;
      if (T.modo === 'ir') { const sig = T.ruta[0]; if (!sig) { const f = T.alLlegar; T.alLlegar = null; f && f(); }
        else { const corre = T.paso === 'correr', vMax = (corre ? 4.2 : 1.15) * p.vel, dx = sig.x - T.g.position.x, dz = sig.z - T.g.position.z, d = Math.hypot(dx, dz);
          // gira antes de avanzar: si tiene que dar media vuelta, frena y gira; no cambia de dirección de golpe
          let dif = Math.atan2(dx, dz) - T.g.rotation.y; dif = Math.atan2(Math.sin(dif), Math.cos(dif)); mira(sig.x, sig.z, dt, corre ? 7 : 5);
          const vObj = vMax * Math.max(.12, Math.cos(Math.min(Math.PI / 2, Math.abs(dif)))) * Math.min(1, .35 + d / 1.2 * (T.ruta.length > 1 ? 3 : 1));
          T.vel = (T.vel || 0) + (vObj - (T.vel || 0)) * Math.min(1, dt * 4);                            // arranca y frena con suavidad
          anima(corre ? 'run_fast_01' : 'walk_neutral_01', .4, Math.max(.35, T.vel / (corre ? PASO.correr : PASO.andar)));  // los pasos van a la misma velocidad que avanza: los pies no resbalan
          if (d < .12) { T.ruta.shift(); if (!T.ruta.length) { const f = T.alLlegar; T.alLlegar = null; f && f(); } }
          else { const s = Math.min(d, T.vel * dt); const fx = Math.sin(T.g.rotation.y), fz = Math.cos(T.g.rotation.y); T.g.position.x += (dx / d * .6 + fx * .4) * s; T.g.position.z += (dz / d * .6 + fz * .4) * s; } } }
      else if (T.modo === 'agachado') { anima(T.t % 5 < 2.5 ? 'sit_chair_idle_look_around' : 'sit_chair_breathe_01', .5); T.yObj = -.3; mira(camara.position.x, camara.position.z, dt, 3); if (T.t <= 0) decide(); }
      else if (T.modo === 'asomado') { anima(T.gesto, .45); T.yObj = 0; mira(camara.position.x, camara.position.z, dt, 4); if (T.t <= 0) decide(); }
      else if (T.modo === 'burla') { anima(T.gesto, .4); T.yObj = 0; mira(camara.position.x, camara.position.z, dt, 5, T.burla === 'culo' ? Math.PI : 0); if (T.t <= 0) decide(); }
      else if (T.modo === 'espera') anima(reloj % 9 < 6 ? 'idle_neutral_01' : 'idle_look_around_01', .5);   // varias esperas mezcladas
      else if (T.modo === 'pillado') { anima('sit_chair_breathe_01', .25); T.yObj = -.5; }
      if (T.modo !== 'ir') T.vel = 0;   // parado: la próxima vez arranca suave
      if (T.modo !== 'burla') T.burla = T.modo === 'ir' ? T.burla : null;
      T.y += (T.yObj - T.y) * Math.min(1, dt * (T.modo === 'pillado' ? 14 : 6)); T.g.position.y = T.y;
      T.mixer.update(dt); vivo(dt); posturas(dt);
      // sombra pegada a los pies: bajo la cadera y siempre en el suelo, aunque se agache
      const pel = H('Pelvis'); if (pel) { pel.getWorldPosition(_sp); T.g.worldToLocal(_sp); sombraTrevor.position.set(_sp.x, -T.y + .015, _sp.z); sombraTrevor.scale.setScalar(1 + Math.max(0, -T.y) * .6); } };
    const _sp = new THREE.Vector3();
    const suave = x => x * x * (3 - 2 * x);   // curva suave (easing) para que los gestos no sean robóticos
    // pequeños movimientos de persona real: respira siempre y gira la cabeza hacia el jugador cuando se burla o se asoma
    const vivo = dt => {
      const quiereMirar = T.modo === 'asomado' || T.modo === 'agachado' || T.modo === 'espera' || (T.modo === 'burla' && T.burla !== 'culo') ? 1 : T.modo === 'ir' ? .25 : 0;
      T.mw = (T.mw || 0) + (quiereMirar - (T.mw || 0)) * Math.min(1, dt * 3);
      const ry = T.g.rotation.y; LV.set(Math.cos(ry), 0, -Math.sin(ry));
      const respira = Math.sin(reloj * 1.7) * (T.modo === 'ir' && T.paso === 'correr' ? .02 : .035);
      giraMundo(H('Spine2'), LV, -respira); giraMundo(H('Neck'), LV, respira * .5);
      const cab = H('Head'); if (!cab || T.mw < .01) return;
      cab.getWorldPosition(_sp); const dx = camara.position.x - _sp.x, dz = camara.position.z - _sp.z, dy = camara.position.y - _sp.y;
      let yaw = Math.atan2(dx, dz) - ry; yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw)); yaw = Math.max(-1.05, Math.min(1.05, yaw));      // límites naturales del cuello
      const pit = Math.max(-.35, Math.min(.3, Math.atan2(dy, Math.hypot(dx, dz)))), w = suave(Math.min(1, T.mw));
      giraMundo(H('Neck'), ARRIBA, yaw * .4 * w); giraMundo(cab, ARRIBA, yaw * .6 * w); giraMundo(cab, LV, -pit * .8 * w); };

    /* ---------- posturas hechas con código sobre los huesos: lengua, manos en las orejas y menear el culo ---------- */
    const ARRIBA = new THREE.Vector3(0, 1, 0), FV = new THREE.Vector3(), LV = new THREE.Vector3(), _qp = new THREE.Quaternion(), _qa = new THREE.Quaternion(), _a = new THREE.Vector3(), _b = new THREE.Vector3(), _o = new THREE.Vector3(), _ej = new THREE.Vector3();
    const giraMundo = (b, eje, ang) => { if (!b || !ang) return; b.parent.getWorldQuaternion(_qp); _qa.setFromAxisAngle(eje, ang); const inv = _qp.clone().invert(); b.quaternion.premultiply(inv.multiply(_qa).multiply(_qp)); b.updateMatrixWorld(true); };
    const ik = (cadena, efector, objetivo, w) => { if (cadena.some(b => !b) || !efector) return; const antes = cadena.map(b => b.quaternion.clone());
      for (let it = 0; it < 6; it++) for (const b of cadena) { efector.getWorldPosition(_a); b.getWorldPosition(_o); _a.sub(_o).normalize(); _b.copy(objetivo).sub(_o).normalize();
        const ang = Math.acos(Math.max(-1, Math.min(1, _a.dot(_b)))); if (ang < 1e-3) continue; _ej.crossVectors(_a, _b).normalize(); giraMundo(b, _ej, ang); }
      cadena.forEach((b, i) => { const fin = b.quaternion.clone(); b.quaternion.copy(antes[i]).slerp(fin, w); }); cadena[0].updateMatrixWorld(true); };
    const posturas = dt => {
      const especial = T.modo === 'burla' && ['lengua', 'orejas', 'culo'].includes(T.burla) ? T.burla : null;
      if (especial) T.ultimaPostura = especial;
      T.pw += ((especial ? 1 : 0) - T.pw) * Math.min(1, dt * 5);
      T.lenguaT -= dt; const sacaLengua = especial === 'lengua' || especial === 'orejas' || T.lenguaT > 0;
      T.lw += ((sacaLengua ? 1 : 0) - T.lw) * Math.min(1, dt * 9);
      lengua.visible = T.lw > .04; if (lengua.visible) lengua.scale.set(.3 + T.lw * (1 + Math.sin(reloj * 16) * .25), 1, 1);
      const enCulo = T.ultimaPostura === 'culo' && T.pw > .04; calz.visible = enCulo; panta.forEach(r => r.visible = enCulo); flot.scale.setScalar(enCulo ? .001 : .95);   // se quita el flotador para enseñar los calzoncillos
      if (T.pw < .01) return;
      const w = suave(Math.min(1, T.pw)), t = reloj, ry = T.g.rotation.y; FV.set(Math.sin(ry), 0, Math.cos(ry)); LV.set(Math.cos(ry), 0, -Math.sin(ry));
      T.o.updateMatrixWorld(true);
      if (T.ultimaPostura === 'culo') {
        giraMundo(H('Pelvis'), ARRIBA, Math.sin(t * 9) * .32 * w);                    // menea el culo
        giraMundo(H('Spine1') || H('Spine'), LV, .7 * w); giraMundo(H('Spine2'), LV, .3 * w);   // se inclina hacia delante
        giraMundo(H('Head'), ARRIBA, 1.05 * w); giraMundo(H('Head'), LV, -.45 * w);           // te mira por encima del hombro
        const p = H('Pelvis').getWorldPosition(new THREE.Vector3()); const golpe = Math.max(0, Math.sin(t * 6)) * .07;
        ik([H('R_UpperArm'), H('R_Forearm')], H('R_Hand'), p.clone().addScaledVector(FV, -.24 - golpe).addScaledVector(LV, -.15).addScaledVector(ARRIBA, -.04), w);   // palmaditas
        ik([H('L_UpperArm'), H('L_Forearm')], H('L_Hand'), p.clone().addScaledVector(LV, .3).addScaledVector(ARRIBA, .18).addScaledVector(FV, .05), w * .8); }
      else if (T.ultimaPostura === 'orejas') { const c = H('Head').getWorldPosition(new THREE.Vector3());
        for (const [lado, s] of [['L', 1], ['R', -1]]) { ik([H(lado + '_UpperArm'), H(lado + '_Forearm')], H(lado + '_Hand'), c.clone().addScaledVector(LV, s * .17).addScaledVector(ARRIBA, .0).addScaledVector(FV, -.03), w);
          giraMundo(H(lado + '_Hand'), FV, Math.sin(t * 14 + s) * .5 * w); }
        giraMundo(H('Head'), LV, -.3 * w); giraMundo(H('Head'), FV, Math.sin(t * 5) * .15 * w); }
      else if (T.ultimaPostura === 'lengua') { giraMundo(H('Spine2'), LV, -.15 * w); giraMundo(H('Head'), LV, -.45 * w); giraMundo(H('Head'), FV, Math.sin(t * 7) * .2 * w); } };

    /* ---------- rifle (en primer plano) con su cargador ---------- */
    const rifle = new THREE.Group(); camara.add(rifle);
    // texturas propias del rifle (sin marcas): metal cepillado con desgaste y polímero granulado
    const texRifle = (cepillado) => { const c = document.createElement('canvas'); c.width = 256; c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#c8c8c8'; x.fillRect(0, 0, 256, 64);
      for (let i = 0; i < (cepillado ? 420 : 2600); i++) { const v = 150 + Math.random() * 105 | 0; x.fillStyle = `rgba(${v},${v},${v},${cepillado ? .5 : .7})`; cepillado ? x.fillRect(Math.random() * 256, Math.random() * 64, 20 + Math.random() * 90, 1) : x.fillRect(Math.random() * 256, Math.random() * 64, 1.5, 1.5); }
      if (cepillado) for (let i = 0; i < 30; i++) { x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(Math.random() * 256, Math.random() * 64, 2 + Math.random() * 10, 1 + Math.random() * 2); }   // desgaste en los bordes
      const tx = new THREE.CanvasTexture(c); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(cepillado ? 2 : 3, 1); return tx; };
    const tMetal = texRifle(true), tGrano = texRifle(false);
    const polimero = M(0x6b6248, {roughness: .7, roughnessMap: tGrano, bumpMap: tGrano, bumpScale: .4, envMapIntensity: .9}), metal = M(0x3a3c40, {metalness: .9, roughness: .38, roughnessMap: tMetal, map: tMetal, envMapIntensity: 1.3}), mate = M(0x26282b, {metalness: .6, roughness: .5, roughnessMap: tGrano, envMapIntensity: 1});
    { const s = new THREE.Shape(); [[-.46, -.085], [-.46, .035], [-.2, .03], [-.12, .012], [.32, .012], [.32, -.03], [.03, -.035], [-.01, -.12], [-.07, -.12], [-.1, -.045], [-.22, -.055]].forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y));
      const g = new THREE.ExtrudeGeometry(s, {depth: .042, bevelEnabled: true, bevelSize: .006, bevelThickness: .006, bevelSegments: 2}); g.translate(0, 0, -.021); g.rotateY(Math.PI / 2); rifle.add(new THREE.Mesh(g, polimero)); }
    const cil = (r, l, mat, x, y, ri = r) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, ri, l, 16), mat); m.rotation.x = Math.PI / 2; m.position.set(0, y, -(x + l / 2)); rifle.add(m); return m; };
    cil(.019, .24, metal, -.09, .03); cil(.011, .58, metal, .15, .03); cil(.017, .05, mate, .73, .03);
    cil(.017, .27, mate, -.11, .088); cil(.027, .08, mate, .16, .088, .018); cil(.023, .06, mate, -.17, .088, .017);
    { const t1 = new THREE.Mesh(new THREE.CylinderGeometry(.011, .011, .03, 12), mate); t1.position.set(0, .115, .01); rifle.add(t1); const t2 = t1.clone(); t2.rotation.z = Math.PI / 2; t2.position.set(.03, .088, .01); rifle.add(t2);
      [-.05, .08].forEach(z => { const a = new THREE.Mesh(new THREE.BoxGeometry(.02, .05, .018), mate); a.position.set(0, .06, z); rifle.add(a); }); }
    const cerrojo = new THREE.Group(); cerrojo.position.set(.02, .03, .06); rifle.add(cerrojo);
    { const b = new THREE.Mesh(new THREE.CylinderGeometry(.005, .005, .06, 8), metal); b.rotation.z = Math.PI / 2 - .4; b.position.x = .028; cerrojo.add(b); const n = new THREE.Mesh(new THREE.SphereGeometry(.011, 10, 8), metal); n.position.set(.056, -.012, 0); cerrojo.add(n); }
    const cargador = new THREE.Mesh(new THREE.BoxGeometry(.032, .075, .07), mate); const CARG_POS = new THREE.Vector3(0, -.065, -.1); cargador.position.copy(CARG_POS); rifle.add(cargador);
    const BOCA = new THREE.Object3D(); BOCA.position.set(0, .03, -.78); rifle.add(BOCA);
    const RIFLE_POS = new THREE.Vector3(.2, -.19, -.36); rifle.position.copy(RIFLE_POS); rifle.rotation.set(.03, .06, 0); rifle.scale.setScalar(.8);
    const fogo = new THREE.Sprite(new THREE.SpriteMaterial({map: TEX.fogonazo(), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true})); fogo.scale.setScalar(.35); fogo.visible = false; BOCA.add(fogo);

    /* ---------- partículas, trazadora, casquillos y manchas de pintura ---------- */
    const PART = [], MANCHAS = [], CASQ = [], VUELAN = [];
    const geoHoja = new THREE.PlaneGeometry(.09, .05), matHoja = new THREE.MeshStandardMaterial({color: 0x3f7a2a, side: THREE.DoubleSide, roughness: .8}), geoTrozo = new THREE.BoxGeometry(.03, .02, .03), matTrozo = M(0x9c6c3f);
    const matPolvo = new THREE.SpriteMaterial({map: TEX.punto('rgba(235,225,205,.9)'), transparent: true, depthWrite: false}), matGota = new THREE.SpriteMaterial({map: TEX.punto('rgba(225,240,255,.95)'), transparent: true, depthWrite: false});
    const matEstr = new THREE.SpriteMaterial({map: TEX.estrella(), transparent: true, depthWrite: false}), matPint = new THREE.SpriteMaterial({map: TEX.pintura(), transparent: true, depthWrite: false});
    const particula = (obj, pos, vel, vida, gir = 0, grav = -9.8) => { obj.position.copy(pos); scene.add(obj); PART.push({obj, vel, vida, v0: vida, gir, grav}); };
    const estallido = (pos, tipo) => {
      if (tipo === 'agua') { for (let i = 0; i < 14; i++) { const s = new THREE.Sprite(matGota); s.scale.setScalar(azar(.12, .3)); particula(s, pos, new THREE.Vector3(azar(-.8, .8), azar(2.5, 5), azar(-.8, .8)), azar(.6, 1)); } return; }
      for (let i = 0; i < 5; i++) { const s = new THREE.Sprite(matPolvo.clone()); s.scale.setScalar(.3); particula(s, pos, new THREE.Vector3(azar(-.6, .6), azar(.2, 1.2), azar(-.6, .6)), azar(.6, 1.1), 0, .5); s.userData.crece = 1.5; }
      if (tipo === 'planta') for (let i = 0; i < 12; i++) particula(new THREE.Mesh(geoHoja, matHoja), pos, new THREE.Vector3(azar(-1.5, 1.5), azar(.5, 2.5), azar(-1.5, 1.5)), azar(1.2, 2.2), 8, -2.2);
      else if (tipo === 'madera') for (let i = 0; i < 8; i++) particula(new THREE.Mesh(geoTrozo, matTrozo), pos, new THREE.Vector3(azar(-2, 2), azar(1, 3), azar(-2, 2)), 1.2, 12);
      const m = new THREE.Sprite(matPint); m.position.copy(pos); m.scale.setScalar(.28); m.renderOrder = 2; scene.add(m); MANCHAS.push(m); if (MANCHAS.length > 25) scene.remove(MANCHAS.shift()); };
    const trazadora = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, 2.6, 6), new THREE.MeshBasicMaterial({color: 0xfff0b0, transparent: true, opacity: .75, blending: THREE.AdditiveBlending, depthWrite: false}));
    trazadora.geometry.rotateX(Math.PI / 2); trazadora.visible = false; scene.add(trazadora);
    const matCasq = M(0xc9a043, {metalness: 1, roughness: .25}), geoCasq = new THREE.CylinderGeometry(.0065, .0065, .055, 10);
    const casquillo = () => { const c = new THREE.Mesh(geoCasq, matCasq); c.rotation.z = Math.PI / 2; c.position.set(.035, .04, .05); rifle.add(c); CASQ.push({c, v: new THREE.Vector3(azar(.9, 1.3), azar(.9, 1.4), azar(.1, .3)), t: 0}); };
    const ESTR = Array.from({length: 5}, () => { const s = new THREE.Sprite(matEstr); s.scale.setScalar(.16); s.visible = false; scene.add(s); return s; });

    /* ---------- estado de la partida ---------- */
    let fallosSeg = 0, sinDisparar = 0, nivel = 0, puntos = 0, carg = 0, reserva = 0, tiempo = 0, viento = 0, fase = 'carga', faseT = 0, reloj = 0, avisoFin = 0, aciertos = [];
    let enMira = 0, quiereMira = false, zoom = 6, zoomObj = 6, aliento = 1, aguanta = false, aguantaT = 0, jadeo = 0, retro = 0, cerrojoT = 0, recargaT = 0, bala = null, golpe = 0, ultimaGaviota = 0, ultimaBocina = 0;
    let yaw = 0, pitch = 0, yawObj = 0, pitchObj = 0;
    const YAWMAX = .78, PMIN = -.42, PMAX = .22;   // (Wolf, 9-12) margen de sobra para llegar a todos los rincones
    const P = () => NIV[nivel];
    const datos = () => { pon('#fr-d-r', `${nivel + 1}/5`); pon('#fr-d-t', fase === 'juego' ? Math.ceil(tiempo) : '--'); pon('#fr-d-p', puntos); pon('#fr-d-b', `${carg}/${reserva}`);
      pon('#fr-d-v', viento ? `${viento > 0 ? '→' : '←'} ${Math.abs(viento)}` : '0'); pon('#fr-d-m', record());
      pon('#fr-info', `🎯 Ronda ${nivel + 1}/5 · ${P().t.split('·')[1] || ''} · Puntos ${puntos}`); const al = $('#fr-al'); if (al) al.style.width = Math.round(aliento * 100) + '%'; };
    const aviso = (txt, seg = 1.8, sub = '') => { avisoEl.innerHTML = txt + (sub ? `<small>${sub}</small>` : ''); avisoEl.classList.add('on'); avisoFin = reloj + seg; };
    const activaEscondites = () => COL.forEach(c => { if (!c.fijo) c.obj.visible = c.nivel <= nivel + 1; });
    const empiezaRonda = () => { const p = P(); carg = CARGADOR; reserva = p.reserva; recargaT = 0; cerrojoT = 0; viento = p.viento ? p.viento * (Math.random() < .5 ? -1 : 1) : 0; tiempo = p.tiempo; activaEscondites();
      T.boca && T.boca.remove(); T.boca = null; accesorios.flot.visible = true; accesorios.gorro && (accesorios.gorro.visible = true); ESTR.forEach(s => s.visible = false); T.pw = 0; T.lw = 0;
      const c0 = elige(escondites()); const p0 = puntoAsomo(c0); T.g.position.set(p0.x, 0, p0.z); T.y = T.yObj = 0; T.presion = 0; T.cub = c0;
      T.modo = 'asomado'; T.t = 2.2; T.gesto = 'claphands_01';
      fase = 'cuenta'; faseT = 2.4; aviso(p.t.split('·')[0], 2.3, p.t.split('·')[1] || ''); dice(nivel ? '¡Esta vez tampoco me pillas!' : '¡A que no me pillas, manco!', 2.3); datos(); sombras(true); };
    const nueva = () => { nivel = 0; puntos = 0; aciertos = []; capa.style.display = 'none'; campo.classList.add('jugando'); SON.ctx(); SON.ambiente(true); empiezaRonda(); };
    const finRonda = (pillado, extra = {}) => { fase = 'pausa'; faseT = pillado ? 3.4 : 3.2; quiereMira = false;
      if (pillado) { const pts = 500 + nivel * 150 + Math.round(tiempo * 10) + (carg + reserva) * 10 + (extra.cabeza ? 300 : 0); puntos += pts; aciertos.push(pts);
        aviso('¡PILLADO!', 3, `+${pts} puntos${extra.cabeza ? ' · ¡Sombrero fuera! +300' : ''}`); }
      else { aciertos.push(0); aviso(extra.motivo || '¡SE TE HA ESCAPADO!', 2.8, 'Trevor se ríe de ti'); empiezaBurla(Math.random() < .5 ? 'culo' : 'baile', elige(extra.motivo === '¡SIN BALAS!' ? FRASES.sinBalas : FRASES.tiempo), 9); }
      datos(); };
    const terminar = () => { fase = 'fin'; SON.ambiente(false); campo.classList.remove('jugando'); const r = record(), nuevoR = puntos > r; if (nuevoR) guarda('franco_record', puntos);
      const est = puntos >= 6000 ? 3 : puntos >= 3500 ? 2 : puntos >= 1200 ? 1 : 0;
      capa.style.display = 'flex';
      capa.innerHTML = `<h3>Fin de la <em>cacería</em></h3><p style="font:clamp(24px,4vw,40px)/1 'Bebas Neue',Impact,sans-serif;letter-spacing:.05em">${puntos} puntos ${'⭐'.repeat(est)}${'☆'.repeat(3 - est)}</p>
        <p>${aciertos.map((a, i) => `Ronda ${i + 1}: ${a ? a + ' pts' : '❌'}`).join(' · ')}</p><p>${nuevoR ? '🏆 ¡NUEVO RÉCORD!' : `🏆 Récord: ${Math.max(r, puntos)}`}</p>
        <div><button class="btn pri" id="fr-otra2">↺ Volver a jugar</button> <button class="btn sec" id="fr-sal3">✕ Salir</button></div>`;
      $('#fr-otra2').onclick = nueva; $('#fr-sal3').onclick = salir; datos(); };
    $('#fr-otra').onclick = () => { if (fase === 'carga') return; nueva(); };

    /* ---------- disparo, recarga y balística ---------- */
    const VEL_BALA = 330, dir = new THREE.Vector3(), tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3(), rayo = new THREE.Ray();
    const ESFERAS = [['Head', .17, 'cabeza'], ['Neck', .12, 'cuerpo'], ['Spine2', .27, 'cuerpo'], ['Spine', .25, 'cuerpo'], ['Pelvis', .24, 'cuerpo'],
      ['L_Thigh', .14, 'cuerpo'], ['R_Thigh', .14, 'cuerpo'], ['L_Calf', .12, 'cuerpo'], ['R_Calf', .12, 'cuerpo'], ['L_UpperArm', .1, 'cuerpo'], ['R_UpperArm', .1, 'cuerpo']].map(([n, r, z]) => [H(n), r, z]).filter(e => e[0]);
    const recarga = () => { if (fase !== 'juego' && fase !== 'cuenta') return; if (recargaT > 0 || carg >= CARGADOR || reserva <= 0) { if (reserva <= 0 && carg === 0) aviso('SIN BALAS', 1); return; }
      recargaT = 1.7; if (fase === 'juego' && T.modo !== 'pillado' && Math.random() < .7) setTimeout(() => { if (!cerrado && fase === 'juego') dice(elige(FRASES.recarga), 2.2, Math.random() < .5); }, 350); };
    const disparar = () => {
      if (fase !== 'juego' || cerrojoT > 0 || recargaT > 0 || bala) return;
      if (carg <= 0) { SON.vacio(); if (reserva > 0) recarga(); else aviso('SIN BALAS', 1); return; }
      SON.ctx(); carg--; SON.disparo(); retro = 1; golpe = .22;
      camara.updateMatrixWorld(); camara.getWorldDirection(dir);
      if (enMira < .6) { dir.x += azar(-.025, .025); dir.y += azar(-.02, .02); dir.normalize(); }      // sin mira, la bala se abre
      bala = {p: camara.position.clone().addScaledVector(dir, .5), v: dir.clone().multiplyScalar(VEL_BALA), t: 0, minD: 99};
      fogo.visible = true; fogo.material.rotation = Math.random() * 6; setTimeout(() => { fogo.visible = false; }, 60);
      cerrojoT = 1.15; datos(); };
    const SONIDO_DE = {planta: 'hojas', madera: 'madera', metal: 'metal', lona: 'lona', plastico: 'plastico', barco: 'plastico', maceta: 'maceta'};
    const impacto = (punto, c, tipo) => { estallido(punto, tipo); c.wob = c.fijo ? 0 : 1; (SON[SONIDO_DE[tipo]] || SON.maceta).call(SON); };
    const pasoBala = dt => { if (!bala) return;
      const n = 4; for (let k = 0; k < n; k++) { const h = dt / n, p0 = bala.p.clone();
        bala.v.y -= 9.8 * h; bala.v.x += viento * 2.2 * h; bala.p.addScaledVector(bala.v, h); bala.t += h;
        const seg = tmp.subVectors(bala.p, p0), L = seg.length(); rayo.set(p0, seg.clone().normalize());
        if (T.modo !== 'pillado') for (const [b, r, zona] of ESFERAS) { b.getWorldPosition(tmp2);
          const t = Math.max(0, Math.min(L, tmp2.clone().sub(p0).dot(rayo.direction))), d = p0.clone().addScaledVector(rayo.direction, t).distanceTo(tmp2);
          bala.minD = Math.min(bala.minD, d);
          if (d < r) { let tapa = false; for (const c of COL) { if (!c.obj.visible) continue; const q = rayo.intersectBox(c.box, new THREE.Vector3()); if (q && q.distanceTo(p0) < t) { tapa = c; break; } }
            if (!tapa) { pillado(p0.clone().addScaledVector(rayo.direction, t), zona === 'cabeza'); bala = null; trazadora.visible = false; return; } } }
        for (const c of COL) { if (!c.obj.visible) continue; const q = rayo.intersectBox(c.box, new THREE.Vector3()); if (q && q.distanceTo(p0) <= L) {
            const tipo = c.tipo === 'planta' && q.y < c.potH ? 'maceta' : c.tipo; impacto(q, c, tipo); fallo('choca ' + tipo); return; } }
        if (bala.p.y < 0 && bala.p.z > MUELLE) { const q = bala.p.clone(); q.y = .02; estallido(q, 'suelo'); SON.suelo(); fallo('suelo'); return; }
        if (bala.p.y < AGUA_Y) { const q = bala.p.clone(); q.y = AGUA_Y; estallido(q, 'agua'); SON.agua(); fallo('agua'); return; }
        if (bala.t > 1.8) { fallo('lejos'); return; } }
      trazadora.visible = true; trazadora.position.copy(bala.p).addScaledVector(bala.v, -.004); trazadora.lookAt(tmp.copy(bala.p).add(bala.v)); };
    const fallo = causa => { const d = bala ? bala.minD : 99; if (window.__franco) window.__franco.ultimo = {causa, d}; bala = null; trazadora.visible = false;
      if (T.modo !== 'pillado' && T.modo !== 'espera' && fase === 'juego') {
        fallosSeg++; sinDisparar = 0;
        if (d < 1.4) { SON.silbido(); T.lenguaT = 1.1; T.presion = 0;        // casi: se chulea un momento y cambia de escondite
          if (T.modo === 'ir') { dice(elige(FRASES.casi), 1.8); T.paso = 'correr'; }
          else { empiezaBurla('lengua', elige(FRASES.casi), .9); T.trasBurla = 'huir'; } }
        else if (fallosSeg >= 3 && fallosSeg % 2 === 1) { dice(frase('seguidas')); T.lenguaT = .9; }   // varios fallos seguidos
        else if (/planta|maceta/.test(causa) && Math.random() < .6) dice(elige(FRASES.palmera));
        else if (T.modo !== 'ir' && T.modo !== 'burla' && Math.random() < .6) { if (Math.random() < .55) burlarse(); else { dice(frase('lejos')); T.lenguaT = .9; } }
        else if (Math.random() < .55) dice(frase('lejos')); }
      if (carg <= 0 && reserva > 0 && fase === 'juego') setTimeout(() => { if (!cerrado && fase === 'juego' && carg <= 0 && recargaT <= 0) recarga(); }, 450);
      if (carg <= 0 && reserva <= 0 && fase === 'juego') setTimeout(() => { if (!cerrado && fase === 'juego' && !bala && carg <= 0) finRonda(false, {motivo: '¡SIN BALAS!'}); }, 700); };
    const pillado = (punto, deCabeza) => { fallosSeg = 0; T.modo = 'pillado'; T.ruta = []; T.burla = null; SON.pillado(); dice(elige(FRASES.pillado), 3, 'queja'); estallido(punto, 'toni');
      const suelta = (obj, v) => { if (!obj || !obj.visible) return; const m = obj.clone(true); obj.getWorldPosition(m.position); obj.getWorldQuaternion(m.quaternion); m.scale.setScalar(obj === accesorios.flot ? .95 : 1);
        obj.visible = false; scene.add(m); VUELAN.push({m, v, w: new THREE.Vector3(azar(-6, 6), azar(-6, 6), azar(-6, 6))}); };
      suelta(accesorios.flot, new THREE.Vector3(azar(-2, 2), azar(5, 7), azar(1, 3)));
      if (deCabeza) suelta(accesorios.gorro, new THREE.Vector3(azar(-1, 1), azar(4, 6), azar(-1, 1)));
      ESTR.forEach(s => s.visible = true); finRonda(true, {cabeza: deCabeza}); };

    /* ---------- controles: ratón normal (sin capturarlo), teclado y táctil ---------- */
    let ratonU = .5, ratonV = .5, ratonDentro = false; const teclas = {};   // (Wolf, 9-12) con la mira, al acercar el ratón al borde la vista sigue girando; flechas y WASD también giran
    const enJuego = () => fase === 'juego' || fase === 'cuenta' || fase === 'pausa';
    const limita = () => { yawObj = Math.max(-YAWMAX, Math.min(YAWMAX, yawObj)); pitchObj = Math.max(PMIN, Math.min(PMAX, pitchObj)); };
    const absoluto = () => { yawObj = (.5 - ratonU) * 2 * YAWMAX; pitchObj = PMAX - ratonV * (PMAX - PMIN); limita(); };
    const ponMira = on => { if (on === quiereMira) return; if (on && (recargaT > 0)) return; quiereMira = on; SON.zoom(); if (!on && !tactil) absoluto(); const b = $('#fr-t-mira'); b && b.classList.toggle('on', on); };
    escucha(campo, 'mousemove', e => { if (tactil && e.sourceCapabilities && e.sourceCapabilities.firesTouchEvents) return;
      const r = campo.getBoundingClientRect(), u = (e.clientX - r.left) / r.width, v = (e.clientY - r.top) / r.height;
      if (enJuego()) { if (quiereMira) { const k = (camara.fov / FOV) * 1.3; yawObj -= (u - ratonU) * 2 * YAWMAX * k; pitchObj -= (v - ratonV) * (PMAX - PMIN) * k; limita(); }
        else { ratonU = u; ratonV = v; absoluto(); } }
      ratonU = u; ratonV = v; ratonDentro = true; });
    escucha(campo, 'mouseleave', () => { ratonDentro = false; });
    escucha(campo, 'contextmenu', e => e.preventDefault());
    escucha(campo, 'mousedown', e => { if (e.target.closest('button') || !enJuego()) return; SON.ctx(); e.preventDefault();
      if (e.button === 2) ponMira(!quiereMira); else if (e.button === 0) disparar(); });
    escucha(campo, 'wheel', e => { if (!enJuego()) return; e.preventDefault();
      if (e.deltaY < 0) { if (!quiereMira) ponMira(true); else { zoomObj = Math.min(12, zoomObj * 1.2); SON.zoom(); } }
      else if (e.deltaY > 0 && quiereMira) { if (zoomObj <= 3.05) ponMira(false); else { zoomObj = Math.max(3, zoomObj / 1.2); SON.zoom(); } } }, {passive: false});
    const onKey = (e, abajo) => { if (!document.body.contains(cv)) return cerrar(); if (!enJuego()) return;
      if (e.key === 'Shift') { if (abajo && !aguanta && enMira > .5 && jadeo <= 0 && aliento > .1) { aguanta = true; aguantaT = 0; SON.aire(true); } if (!abajo && aguanta) { aguanta = false; SON.aire(false); } }
      if (abajo && (e.key === 'r' || e.key === 'R')) recarga();
      const dir = {ArrowLeft: 'i', a: 'i', A: 'i', ArrowRight: 'd', d: 'd', D: 'd', ArrowUp: 's', w: 's', W: 's', ArrowDown: 'b', s: 'b', S: 'b'}[e.key];
      if (dir) { teclas[dir] = abajo; if (e.key.startsWith('Arrow')) e.preventDefault(); }
      if (e.code === 'Space' && campo.matches(':hover')) { e.preventDefault(); if (abajo && !e.repeat) disparar(); } };
    escucha(window, 'keydown', e => onKey(e, true)); escucha(window, 'keyup', e => onKey(e, false));
    let toque = null;
    // táctil en todo el campo (el HUD va encima del lienzo 3D): un dedo arrastra para apuntar (suave y sin volver al centro), dos dedos pellizcan para el zoom
    let pinza = null; const distT = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    escucha(campo, 'touchstart', e => { if (e.target.closest('button')) return; SON.ctx(); desbloqueaVoz(); e.preventDefault();
      if (e.touches.length >= 2) { toque = null; pinza = {d: distT(e.touches[0], e.touches[1]), z: zoomObj}; if (!quiereMira && enJuego()) ponMira(true); }
      else { const t = e.changedTouches[0]; toque = {id: t.identifier, x: t.clientX, y: t.clientY}; } }, {passive: false});
    escucha(campo, 'touchmove', e => { if (e.target.closest('button')) return; e.preventDefault();
      if (pinza && e.touches.length >= 2) { zoomObj = Math.max(3, Math.min(12, pinza.z * distT(e.touches[0], e.touches[1]) / pinza.d)); return; }
      for (const t of e.changedTouches) if (toque && t.identifier === toque.id) { const k = 2 * YAWMAX / Math.max(200, campo.clientWidth) * (camara.fov / FOV) * 1.05;
        yawObj -= (t.clientX - toque.x) * k; pitchObj -= (t.clientY - toque.y) * k; limita(); toque.x = t.clientX; toque.y = t.clientY; } }, {passive: false});
    escucha(campo, 'touchend', e => { if (e.touches.length < 2) pinza = null; if (!e.touches.length) toque = null; }, {passive: true});
    escucha(campo, 'touchcancel', () => { toque = null; pinza = null; }, {passive: true});
    const boton = (id, abajo, arriba) => { const b = $(id); if (!b) return;
      escucha(b, 'touchstart', e => { e.preventDefault(); e.stopPropagation(); SON.ctx(); abajo(b); }, {passive: false}); escucha(b, 'touchend', e => { e.preventDefault(); arriba && arriba(b); }, {passive: false});
      escucha(b, 'mousedown', e => { e.stopPropagation(); e.preventDefault(); SON.ctx(); abajo(b); }); escucha(b, 'mouseup', e => { e.stopPropagation(); arriba && arriba(b); }); };
    boton('#fr-t-mira', () => ponMira(!quiereMira));
    boton('#fr-t-fuego', () => disparar());
    boton('#fr-t-mas', () => { if (!quiereMira) ponMira(true); else { zoomObj = Math.min(12, zoomObj * 1.25); SON.zoom(); } });
    boton('#fr-t-menos', () => { if (quiereMira) { if (zoomObj <= 3.05) ponMira(false); else { zoomObj = Math.max(3, zoomObj / 1.25); SON.zoom(); } } });
    // aviso de girar el móvil (en vertical se puede jugar igual)
    const gira = () => { const g = $('#fr-gira'); if (g) g.classList.toggle('on', tactil && innerHeight > innerWidth && fase !== 'fin'); };
    escucha(window, 'resize', gira); escucha(window, 'orientationchange', gira); gira(); setTimeout(() => { const g = $('#fr-gira'); g && g.classList.remove('on'); }, 6000);
    boton('#fr-t-rec', () => recarga());
    boton('#fr-t-aire', b => { if (enMira > .5 && jadeo <= 0 && aliento > .1) { aguanta = true; aguantaT = 0; b.classList.add('on'); SON.aire(true); } }, b => { if (aguanta) SON.aire(false); aguanta = false; b.classList.remove('on'); });

    /* ---------- calidad automática ---------- */
    let calma = 0, largos = 0, med = {n: 0, t: 0}, fpsMedio = 0;
    const sombras = (forzar) => { if (renderer.shadowMap.enabled && (forzar || (marco % 3 === 0))) renderer.shadowMap.needsUpdate = true; };
    const aplicaCalidad = (n, porque) => { const antes = cal; cal = Math.max(0, Math.min(2, n)); const c = CAL[cal];
      if (renderer.shadowMap.enabled !== c.sombra) { renderer.shadowMap.enabled = c.sombra; sol.castShadow = c.sombra; scene.traverse(o => { if (o.material) [].concat(o.material).forEach(m => m.needsUpdate = true); }); }
      LEJOS.visible = cal > 0; POLVO.visible = cal > 0; $('#fr-cine').classList.toggle('grano', cal > 0); tamano(); sombras(true); calma = reloj + 1.5; med = {n: 0, t: 0};
      $('#fr-cal').textContent = `⚙️ ${c.n}${calAuto ? ' (auto)' : ''}`; if (porque && antes !== cal) aviso(`Calidad ${c.n.toLowerCase()}`, 2.2, porque); };
    motor.cambiaCalidad = () => { if (calAuto) { calAuto = false; aplicaCalidad(0); } else if (cal < 2) aplicaCalidad(cal + 1); else { calAuto = true; aplicaCalidad(dedicada && !tactil ? 2 : 1); }
      guarda('franco_cal', calAuto ? 'auto' : String(cal)); if (calAuto) guarda('franco_cal_ini', '2'); $('#fr-cal').textContent = `⚙️ ${CAL[cal].n}${calAuto ? ' (auto)' : ''}`; };
    const mide = ms => { if (reloj < calma) { largos = 0; return; }
      if (ms > 200) { if (++largos >= 2 && cal > 0) { calAuto && guarda('franco_cal_ini', '0'); aplicaCalidad(0, 'Tu equipo iba a tirones: he puesto la calidad al mínimo'); largos = 0; } } else largos = 0;
      med.n++; med.t += ms; if (med.t >= 2500) { fpsMedio = med.n * 1000 / med.t; if (calAuto && fpsMedio < 40 && cal > 0) { guarda('franco_cal_ini', String(cal - 1)); aplicaCalidad(cal - 1, 'Ajustada sola para que vaya fluido'); } med = {n: 0, t: 0}; } };

    /* ---------- HUD: mira telescópica con retícula, marcas de caída, viento y telémetro ---------- */
    let ultimoR = 0, ojoOn = false;
    const ponOjo = on => { if (on !== ojoOn) { ojoOn = on; ojo.style.display = on ? 'block' : 'none'; } };   // desenfoque real solo en calidad media y con la mira puesta
    const pxRad = () => (campo.clientHeight / 2) / Math.tan(THREE.MathUtils.degToRad(camara.fov) / 2);
    const distanciaCentro = () => { camara.getWorldDirection(dir); rayo.set(camara.position, dir); let best = 999; const q = new THREE.Vector3();
      for (const c of COL) { if (!c.obj.visible) continue; if (rayo.intersectBox(c.box, q)) best = Math.min(best, q.distanceTo(camara.position)); }
      if (dir.y < -1e-4) { const t0 = -camara.position.y / dir.y, pz = camara.position.z + dir.z * t0; best = Math.min(best, pz > MUELLE ? t0 : (AGUA_Y - camara.position.y) / dir.y); }
      return best; };
    const pintaHUD = () => { const w = campo.clientWidth, h = campo.clientHeight; hud.clearRect(0, 0, w, h); const cx = w / 2, cy = h / 2;
      if (enMira > .02) { const R = Math.min(w, h) * (.38 + .08 * enMira), a = Math.min(1, enMira * 1.4);
        ponOjo(cal >= 2); if (ojoOn) { if (Math.abs(R - ultimoR) > 1) { ojo.style.setProperty('--r', R.toFixed(0) + 'px'); ultimoR = R; } ojo.style.opacity = a.toFixed(2); }
        hud.save(); hud.globalAlpha = a;
        hud.fillStyle = cal >= 2 ? 'rgba(4,3,8,.8)' : 'rgba(4,3,8,.95)'; hud.beginPath(); hud.rect(0, 0, w, h); hud.arc(cx, cy, R + 10, 0, Math.PI * 2, true); hud.fill('evenodd');
        // tubo de la mira: anillo metálico con sombra interior y viñeta
        const tubo = hud.createRadialGradient(cx, cy, R * .82, cx, cy, R + 10); tubo.addColorStop(0, 'rgba(0,0,0,0)'); tubo.addColorStop(.6, 'rgba(0,0,0,.38)'); tubo.addColorStop(.86, 'rgba(0,0,0,.9)'); tubo.addColorStop(.9, '#2a2a30'); tubo.addColorStop(.95, '#4a4a54'); tubo.addColorStop(1, '#101014');
        hud.fillStyle = tubo; hud.beginPath(); hud.arc(cx, cy, R + 10, 0, 7); hud.fill();
        // aberración cromática en el borde del cristal
        hud.lineWidth = 3; hud.globalCompositeOperation = 'lighter';
        hud.strokeStyle = 'rgba(255,40,90,.22)'; hud.beginPath(); hud.arc(cx + 1.8, cy + .6, R * .93, 0, 7); hud.stroke();
        hud.strokeStyle = 'rgba(40,140,255,.22)'; hud.beginPath(); hud.arc(cx - 1.8, cy - .6, R * .93, 0, 7); hud.stroke();
        hud.globalCompositeOperation = 'source-over';
        const tinte = hud.createRadialGradient(cx - R * .35, cy - R * .4, 0, cx, cy, R); tinte.addColorStop(0, 'rgba(190,230,255,.08)'); tinte.addColorStop(1, 'rgba(40,60,140,.1)'); hud.fillStyle = tinte; hud.beginPath(); hud.arc(cx, cy, R, 0, 7); hud.fill();
        hud.strokeStyle = 'rgba(255,255,255,.1)'; hud.lineWidth = 4; hud.beginPath(); hud.arc(cx, cy, R * .9, Math.PI * 1.08, Math.PI * 1.42); hud.stroke();
        // retícula Mil-Dot
        const pr = pxRad(), mil = Math.max(6, pr * .001 * (12 / Math.max(3, zoom)));   // puntos de la retícula (segundo plano focal)
        hud.strokeStyle = '#060606'; hud.fillStyle = '#060606'; hud.lineWidth = 1.1;
        hud.beginPath(); hud.moveTo(cx - R * .62, cy); hud.lineTo(cx + R * .62, cy); hud.moveTo(cx, cy - R * .62); hud.lineTo(cx, cy + R * .62); hud.stroke();
        hud.lineWidth = 5; hud.beginPath(); [[-1, 0], [1, 0], [0, 1], [0, -1]].forEach(([x, y]) => { hud.moveTo(cx + x * R, cy + y * R); hud.lineTo(cx + x * R * .62, cy + y * R * .62); }); hud.stroke();
        for (let i = -5; i <= 5; i++) { if (!i || Math.abs(i * mil) > R * .6) continue; hud.beginPath(); hud.ellipse(cx + i * mil, cy, 1.4, 2.2, 0, 0, 7); hud.fill(); hud.beginPath(); hud.ellipse(cx, cy + i * mil, 2.2, 1.4, 0, 0, 7); hud.fill(); }
        // marcas de caída de la bala (y de deriva por el viento) a 50, 75 y 100 m: coloca la marca sobre Trevor
        hud.font = "11px 'Bebas Neue', Impact, sans-serif"; hud.textAlign = 'left';
        for (const d of [50, 75, 100]) { const tt = d / VEL_BALA, caida = .5 * 9.8 * tt * tt / d, deriva = .5 * viento * 2.2 * tt * tt / d;
          const mx = cx + Math.tan(deriva) * pr, my = cy + Math.tan(caida) * pr;
          hud.strokeStyle = '#ff2a4a'; hud.lineWidth = 1.6; hud.beginPath(); hud.moveTo(mx - 7, my); hud.lineTo(mx - 2, my); hud.moveTo(mx + 2, my); hud.lineTo(mx + 7, my); hud.stroke();
          if (viento) { hud.fillStyle = '#00e0ff'; hud.beginPath(); hud.arc(mx, my, 1.8, 0, 7); hud.fill(); }
          hud.fillStyle = 'rgba(255,60,90,.95)'; hud.fillText(String(d), cx + Math.tan(deriva) * pr + 10, my + 4); }
        hud.fillStyle = '#ff2a4a'; hud.beginPath(); hud.arc(cx, cy, 1.6, 0, 7); hud.fill();
        // viento, aumentos y telémetro dentro de la mira
        hud.textAlign = 'center'; hud.font = "15px 'Bebas Neue', Impact, sans-serif"; hud.fillStyle = 'rgba(255,255,255,.88)'; hud.shadowColor = '#000'; hud.shadowBlur = 3;
        const fv = Math.abs(viento), sv = viento > 0 ? 1 : -1, vy = cy - R * .72;
        if (viento) { hud.fillText('VIENTO', cx, vy - 8); hud.strokeStyle = '#00e0ff'; hud.fillStyle = '#00e0ff'; hud.lineWidth = 2.5; const L = 14 + fv * 6, desp = ((reloj * 18 * sv) % 8);
          hud.beginPath(); hud.moveTo(cx - sv * L, vy + 4); hud.lineTo(cx + sv * L, vy + 4); hud.stroke(); hud.beginPath(); hud.moveTo(cx + sv * (L + 6), vy + 4); hud.lineTo(cx + sv * L, vy - 1); hud.lineTo(cx + sv * L, vy + 9); hud.fill();
          for (let i = 0; i < 6; i++) { hud.globalAlpha = a * (i < Math.round(fv) ? .95 : .25); hud.fillRect(cx - 22 + i * 8 + desp * 0, vy + 12, 5, 4); } hud.globalAlpha = a; }
        else hud.fillText('SIN VIENTO', cx, vy);
        hud.fillStyle = 'rgba(255,255,255,.88)'; hud.fillText(`${zoom.toFixed(1)}X`, cx + R * .66, cy + R * .7);
        const dist = distanciaCentro(); hud.fillText(dist < 900 ? `${Math.round(dist)} M` : '--- M', cx - R * .66, cy + R * .7);
        hud.shadowBlur = 0; hud.restore(); }
      else { ponOjo(false); hud.strokeStyle = 'rgba(0,0,0,.55)'; hud.lineWidth = 4; const g = 6, l = 9; hud.beginPath(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([x, y]) => { hud.moveTo(cx + x * g, cy + y * g); hud.lineTo(cx + x * (g + l), cy + y * (g + l)); }); hud.stroke();
        hud.strokeStyle = '#fff'; hud.lineWidth = 2; hud.stroke(); hud.fillStyle = '#fff'; hud.beginPath(); hud.arc(cx, cy, 1.5, 0, 7); hud.fill(); }
      if (golpe > 0) { hud.fillStyle = `rgba(255,230,180,${Math.min(.22, golpe * 1.1)})`; hud.fillRect(0, 0, w, h); }
      if (enJuego()) { hud.font = "20px 'Bebas Neue', Impact, sans-serif"; hud.textAlign = 'left'; hud.fillStyle = tiempo < 10 ? '#ff6b8a' : '#fff'; hud.shadowColor = '#000'; hud.shadowBlur = 4;
        hud.fillText(`⏱ ${Math.ceil(tiempo)}   •   ${puntos} PTS`, 12, 26);
        // munición: cartuchos del cargador y balas de reserva
        const bx = w - (tactil ? 14 : 20), by = tactil ? yMuni : h - 22;   // en el móvil, debajo de «Salir» para no tapar la vista
        hud.textAlign = 'right'; hud.fillStyle = reserva + carg < 6 ? '#ff6b8a' : '#fff';
        hud.font = "24px 'Bebas Neue', Impact, sans-serif"; hud.fillText(recargaT > 0 ? 'RECARGANDO…' : `${carg} / ${reserva}`, bx, by);
        for (let i = 0; i < CARGADOR; i++) { const x = bx - 8 - i * 11, y = tactil ? by + 6 : by - 46; hud.globalAlpha = i < carg ? 1 : .22; hud.fillStyle = '#d9b25a'; hud.fillRect(x - 3, y + 8, 6, 14); hud.fillStyle = '#b07a3a'; hud.beginPath(); hud.moveTo(x - 3, y + 8); hud.lineTo(x, y); hud.lineTo(x + 3, y + 8); hud.fill(); }
        hud.globalAlpha = 1;
        if (!tactil) { hud.font = "15px 'Bebas Neue', Impact, sans-serif"; hud.fillStyle = 'rgba(255,255,255,.85)';
          if (carg === 0 && reserva > 0 && recargaT <= 0) hud.fillText('R: RECARGAR', bx, by - 56);
          else if (enMira > .5) hud.fillText(aguanta ? 'AGUANTANDO EL AIRE…' : jadeo > 0 ? '¡SIN AIRE!' : 'MAYÚS: AGUANTA EL AIRE', bx, by - 56);
          else if (fase === 'juego') hud.fillText('CLIC DERECHO O RUEDA: MIRA', bx, by - 56); }
        hud.shadowBlur = 0; } };

    /* ---------- un paso del juego ---------- */
    const v3 = new THREE.Vector3(), fwd = new THREE.Vector3(); let marco = 0;
    const paso = dt => { marco++; reloj += dt;
      if (fase === 'cuenta') { faseT -= dt; if (faseT <= 0) { fase = 'juego'; aviso('¡YA!', .8); } }
      else if (fase === 'juego') { tiempo -= dt; if (tiempo <= 0) { tiempo = 0; finRonda(false); }
        sinDisparar += dt; if (sinDisparar > 9 && !bala && recargaT <= 0 && T.modo !== 'pillado') { sinDisparar = 0; dice(frase('tarda'), 2.2, true); } }   // si tardas en disparar, te pica
      else if (fase === 'pausa') { faseT -= dt; if (faseT <= 0) { if (nivel < NIV.length - 1) { nivel++; empiezaRonda(); } else terminar(); } }
      if (reloj > avisoFin) avisoEl.classList.remove('on');
      if (POLVO.visible) { POLVO.position.x = ((POLVO.position.x + (viento * .35 + .15) * dt + 3) % 6) - 3; POLVO.position.y = Math.sin(reloj * .3) * .25; }   // el polvo flota con el viento
      BRUMA.material.opacity = .42 + Math.sin(reloj * 2.3) * .05 + Math.sin(reloj * 5.1) * .03;   // la bruma tiembla
      // mira, zoom suave, aliento y balanceo natural por la respiración
      const ocupado = recargaT > 0;   // (Wolf, 9-12) al disparar la mira y el zoom se quedan puestos; solo se baja para recargar
      const objMira = quiereMira && !ocupado && enJuego() ? 1 : 0; enMira += (objMira - enMira) * Math.min(1, dt * 10); if (Math.abs(enMira - objMira) < .01) enMira = objMira;
      zoom += (zoomObj - zoom) * Math.min(1, dt * 7);
      if (aguanta) { aguantaT += dt; aliento -= dt / 4.5; if (aliento <= 0 || enMira < .5) { aliento = Math.max(0, aliento); if (aliento <= 0) { jadeo = 2.6; SON.aire(false); } aguanta = false; const b = $('#fr-t-aire'); b && b.classList.remove('on'); } }
      else aliento = Math.min(1, aliento + dt / 3.2); jadeo -= dt;
      const fovObj = FOV / (1 + (zoom - 1) * enMira); if (Math.abs(camara.fov - fovObj) > .005) { camara.fov = fovObj; camara.updateProjectionMatrix(); }
      const base = (enMira > .5 ? .0038 : .0014) * (P() ? P().sway : 1), amp = base * (aguanta ? .14 + Math.max(0, aguantaT - 3) * .25 : jadeo > 0 ? 2.4 : 1);
      const resp = jadeo > 0 ? 2.4 : 1.5, ritmo = Math.sin(reloj * resp) * (aguanta ? .1 : 1);                // respirar: sube y baja
      const latido = Math.pow(Math.max(0, Math.sin(reloj * 7.3)), 12) * .35;                                     // pulso del corazón
      const sy = amp * (Math.sin(reloj * .7) * .55 + Math.sin(reloj * 1.63 + 1.3) * .28 + Math.sin(reloj * 3.1) * .07);   // deriva en ocho
      const sp = amp * (ritmo * .7 + Math.sin(reloj * 1.4 + .5) * .3 + latido) ;
      retro = Math.max(0, retro - dt * 3.2); const kick = Math.sin(Math.min(1, retro) * Math.PI) * .055 * (retro > .5 ? 1 : retro * 2);   // retroceso fuerte
      const tiembla = golpe > 0 ? golpe * golpe * 1.6 : 0, shx = (Math.random() - .5) * tiembla, shy = (Math.random() - .5) * tiembla;   // la cámara se sacude un poco
      { const f = camara.fov / FOV, borde = .14, ent = x => x < borde ? (x - borde) / borde : x > 1 - borde ? (x - (1 - borde)) / borde : 0;   // giro continuo en el borde y con teclas
        let gx = (teclas.d ? 1 : 0) - (teclas.i ? 1 : 0), gy = (teclas.b ? 1 : 0) - (teclas.s ? 1 : 0);
        if (quiereMira && ratonDentro && !tactil && enJuego()) { gx += ent(ratonU); gy += ent(ratonV); }
        if (gx || gy) { yawObj -= Math.max(-1, Math.min(1, gx)) * 1.15 * f * dt; pitchObj -= Math.max(-1, Math.min(1, gy)) * .8 * f * dt; limita(); } }
      const suav = Math.min(1, dt * (quiereMira ? 18 : 12)); yaw += (yawObj - yaw) * suav; pitch += (pitchObj - pitch) * suav;
      camara.rotation.y = yaw + sy + shx; camara.rotation.x = BASE_PITCH + pitch + sp + kick + shy; camara.rotation.z = Math.sin(retro * 9) * .012 * retro;
      golpe = Math.max(0, golpe - dt);
      // cerrojo, recarga y casquillos
      rifle.visible = enMira < .35;
      let inclina = 0, baja = 0;
      if (cerrojoT > 0) { const prev = cerrojoT; cerrojoT -= dt; const t = 1.15 - cerrojoT;
        if (prev > .85 && cerrojoT <= .85) SON.cerrojo(); if (prev > .6 && cerrojoT <= .6) casquillo();
        const f2 = Math.max(0, Math.min(1, (t - .25) / .7)), ang = Math.sin(f2 * Math.PI); inclina = ang * .35; cerrojo.position.z = .06 + Math.sin(Math.min(1, f2 * 1.2) * Math.PI) * .07; cerrojo.rotation.z = ang * .9; }
      else { cerrojo.position.z = .06; cerrojo.rotation.z = 0; }
      if (recargaT > 0) { const prev = recargaT; recargaT -= dt; const t = 1.7 - recargaT;
        inclina = Math.max(inclina, Math.sin(Math.min(1, t / 1.7) * Math.PI) * .55); baja = Math.sin(Math.min(1, t / 1.7) * Math.PI) * .06;
        if (prev > 1.4 && recargaT <= 1.4) SON.sacar(); if (prev > .75 && recargaT <= .75) { SON.meter(); const n = Math.min(CARGADOR - carg, reserva); carg += n; reserva -= n; datos(); }
        if (prev > .4 && recargaT <= .4) SON.cerrojo();
        cargador.position.y = CARG_POS.y - (t > .3 && t < .95 ? Math.min(1, (t - .3) / .25) * .25 * (t < .7 ? 1 : 1 - (t - .7) / .25) : 0); cargador.visible = !(t > .55 && t < .7);
        if (recargaT <= 0) { recargaT = 0; cargador.position.copy(CARG_POS); cargador.visible = true; } }
      rifle.rotation.z += (inclina - rifle.rotation.z) * Math.min(1, dt * 14);
      rifle.position.set(RIFLE_POS.x + sy * 3, RIFLE_POS.y + sp * 3 - kick * .6 - baja + Math.sin(reloj * 1.6) * .002, RIFLE_POS.z + kick * 2.2);
      for (let i = CASQ.length - 1; i >= 0; i--) { const o = CASQ[i]; o.t += dt; o.v.y -= 6 * dt; o.c.position.addScaledVector(o.v, dt * .6); o.c.rotation.x += dt * 25; o.c.rotation.y += dt * 17; if (o.t > 1) { rifle.remove(o.c); CASQ.splice(i, 1); } }
      // si le apuntas mucho rato, Trevor se huele algo y cambia de escondite
      if (fase === 'juego') { const b = H('Spine2') || H('Pelvis'); if (b) { b.getWorldPosition(v3); camara.getWorldDirection(fwd);
          const ang = fwd.angleTo(v3.sub(camara.position)); if (enMira > .5 && ang < .03 && T.modo !== 'ir' && T.modo !== 'pillado' && T.modo !== 'burla') { T.presion += dt; if (T.presion > P().pac) huye(true); } else T.presion = Math.max(0, T.presion - dt * .5); } }
      actualizaTrevor(dt);
      pasoBala(dt);
      for (let i = PART.length - 1; i >= 0; i--) { const p = PART[i]; p.vida -= dt; p.vel.y += p.grav * dt; p.obj.position.addScaledVector(p.vel, dt); if (p.gir) { p.obj.rotation.x += p.gir * dt; p.obj.rotation.y += p.gir * .7 * dt; p.vel.multiplyScalar(.985); }
        if (p.obj.userData.crece) { p.obj.scale.multiplyScalar(1 + dt * p.obj.userData.crece); p.obj.material.opacity = Math.max(0, p.vida / p.v0) * .8; }
        if (p.obj.position.y < .01 && p.grav < -1 && p.obj.position.z > MUELLE) { p.obj.position.y = .01; p.vel.set(0, 0, 0); p.gir = 0; }
        if (p.vida <= 0) { scene.remove(p.obj); if (p.obj.userData.crece) p.obj.material.dispose(); PART.splice(i, 1); } }
      VUELAN.forEach(o => { if (o.quieto) return; o.v.y -= 9.8 * dt; o.m.position.addScaledVector(o.v, dt); o.m.rotation.x += o.w.x * dt; o.m.rotation.y += o.w.y * dt; o.m.rotation.z += o.w.z * dt;
        if (o.m.position.y < .15) { o.m.position.y = .15; if (Math.abs(o.v.y) > 1.5) { o.v.y *= -.45; o.v.x *= .6; o.v.z *= .6; o.w.multiplyScalar(.5); } else o.quieto = 1; } });
      if (VUELAN.length && fase === 'cuenta') { VUELAN.forEach(o => scene.remove(o.m)); VUELAN.length = 0; }
      if (T.modo === 'pillado' && cabeza) { cabeza.getWorldPosition(v3); ESTR.forEach((s, i) => { const a = reloj * 4 + i / 5 * Math.PI * 2; s.position.set(v3.x + Math.cos(a) * .32, v3.y + .28 + Math.sin(reloj * 6 + i) * .04, v3.z + Math.sin(a) * .32); }); }
      // el puerto se mueve: escondites que tiemblan, palmeras y bandera con el viento, barcos que se mecen, olas y gaviotas
      COL.forEach(c => { if (c.wob > .001) { c.wob *= Math.pow(.02, dt); c.obj.rotation.z = Math.sin(reloj * 26) * .06 * c.wob; c.obj.rotation.x = Math.cos(reloj * 21) * .04 * c.wob; } else if (c.wob) { c.wob = 0; c.obj.rotation.z = c.obj.rotation.x = 0; } });
      const vv = Math.abs(viento);
      PALMAS.forEach(p => { p.copa.rotation.z = Math.sin(reloj * (1 + vv * .15) + p.f) * (.03 + vv * .012); p.copa.rotation.x = Math.cos(reloj * .8 + p.f) * .02; });
      { const pa = bandera.geometry.attributes.position, s = viento >= 0 ? 1 : -1, caida = vv < .5 ? 1 : Math.max(0, 1 - vv / 4);
        for (let i = 0; i < pa.count; i++) { const x = banderaBase[i * 3], y = banderaBase[i * 3 + 1], k = x / 1.4; pa.setXYZ(i, s * x * (1 - caida * .75), y - caida * k * .9, Math.sin(reloj * (3 + vv) - x * 4) * .12 * k * (vv ? 1 : .3)); } pa.needsUpdate = true; }
      BARCOS.forEach(b => { b.g.position.y = b.y + Math.sin(reloj * .9 + b.f) * .06; b.g.rotation.z = Math.sin(reloj * .7 + b.f) * .015; b.g.rotation.x = Math.cos(reloj * .6 + b.f) * .01; });
      aguaN.offset.set(reloj * .004, reloj * .006);
      GAVIOTAS.forEach(g => { const a = reloj * g.v + g.f; g.m.position.set(g.c.x + Math.cos(a) * g.r, g.c.y + Math.sin(reloj * .5 + g.f) * 2, g.c.z + Math.sin(a) * g.r * .4); g.m.rotation.y = -a + (g.v > 0 ? 0 : Math.PI); g.m.scale.y = 1 + Math.sin(reloj * 6 + g.f) * .6; });
      // bocadillo de Trevor
      if (T.boca) { if (reloj > T.bocaFin) { T.boca.remove(); T.boca = null; } else { (cabeza || T.g).getWorldPosition(v3); v3.y += .45; v3.project(camara);
          const vis = v3.z < 1 && Math.abs(v3.x) < 1.1 && Math.abs(v3.y) < 1.1; T.boca.style.opacity = vis ? 1 : 0; const mb = T.boca.offsetWidth / 2 + 6; T.boca.style.left = Math.max(mb, Math.min(campo.clientWidth - mb, (v3.x * .5 + .5) * campo.clientWidth)) + 'px';   /* (26-12) el bocadillo nunca se corta por los lados */ T.boca.style.top = (-v3.y * .5 + .5) * campo.clientHeight + 'px'; } }
      if (fase === 'juego' && reloj - ultimaGaviota > 9) { ultimaGaviota = reloj + Math.random() * 8; SON.gaviota(); }
      if (fase === 'juego' && reloj - ultimaBocina > 40) { ultimaBocina = reloj + Math.random() * 20; SON.bocina(); }
      if (fase === 'juego') { const al = $('#fr-al'); if (al) al.style.width = Math.round(aliento * 100) + '%'; pon('#fr-d-t', Math.ceil(tiempo)); }
      sombras(T.modo === 'ir' || PART.length > 0); renderer.render(scene, camara); pintaHUD(); };
    pasoFn = paso;

    /* ---------- bucle con tope de 60 fps y pausa total si no se ve ---------- */
    const INTERVALO = 1000 / (tactil ? 45 : 60);   // en el móvil, 45 fps: va fluido y no se calienta
    let ultimo = 0, enPantalla = true;
    const bucle = ahora => { if (!corriendo) return; if (!document.body.contains(cv)) return cerrar();
      raf = requestAnimationFrame(bucle);
      const pasado = ahora - ultimo; if (pasado < INTERVALO - 1) return;
      ultimo = ahora - (pasado % INTERVALO > INTERVALO / 2 ? 0 : pasado % INTERVALO);
      mide(pasado); paso(Math.min(.05, pasado / 1000)); };
    const arrancaBucle = () => { if (corriendo || cerrado) return; corriendo = true; ultimo = performance.now(); calma = reloj + 1; raf = requestAnimationFrame(bucle); };
    const revisaVisible = () => { if (cerrado) return; const ver = !document.hidden && enPantalla;
      if (ver) { arrancaBucle(); SON.sigue(); } else { paraBucle(); SON.pausa(); try { speechSynthesis.cancel(); } catch(e){} } };
    escucha(document, 'visibilitychange', revisaVisible);
    io = new IntersectionObserver(es => { enPantalla = es[0].isIntersecting; revisaVisible(); }, {threshold: .05}); io.observe(campo);

    /* ---------- listo: compilar antes de enseñar (evita tirones) ---------- */
    aplicaCalidad(cal); prog(.94, 'Compilando la luz del atardecer…'); await espera(0); if (cerrado) return;
    T.g.position.set(1, 0, -62); actualizaTrevor(.016);
    try { renderer.compile(scene, camara); } catch(e){}
    await espera(0); if (cerrado) return;
    prog(1, '¡Listo!');
    const kb = performance.getEntriesByType('resource').filter((r, i, a) => r.startTime >= T0 - 50 && a.findIndex(x => x.name === r.name) === i && /minijuegos\/franco\/|esm\.sh\/(v\d+\/)?three/.test(r.name)).reduce((s, r) => s + (r.transferSize || r.encodedBodySize || 0), 0) / 1024;
    const carga = {segundos: +((performance.now() - T0) / 1000).toFixed(1), mb: +(kb / 1024).toFixed(2), gpu, calidadInicial: CAL[cal].n};
    console.info('Francotirador: cargado en', carga.segundos, 's ·', carga.mb, 'MB · gráfica:', gpu || '?', '· calidad', carga.calidadInicial, fallos.length ? '· sin: ' + fallos.join(', ') : '');
    window.__franco = { PASO, get audio() { return SON.estadoAudio(); }, FRASES, combina, frase, nFrases, nCombis,T, H, accesorios, scene, camara, THREE, CUB, COL, renderer, carga, nueva, disparar, recarga, salir, cerrar, empiezaBurla, aplicaCalidad, fallos,
      estado: () => ({fase, nivel, puntos, carg, reserva, tiempo, modo: T.modo, burla: T.burla, enMira, zoom, aliento, viento, cal: CAL[cal].n, fps: +fpsMedio.toFixed(1), corriendo, yawObj, pitchObj, quiereMira, zoomObj, recargaT, aguanta}),
      avanza: s => { for (let i = 0; i < Math.round(s * 30); i++) paso(1 / 30); },   // solo para pruebas: avanza el juego aunque la ventana esté oculta
      set: o => { if ('mira' in o) quiereMira = o.mira; if ('yaw' in o) yaw = yawObj = o.yaw; if ('pitch' in o) pitch = pitchObj = o.pitch; if ('zoom' in o) zoom = zoomObj = o.zoom; if ('aguanta' in o) aguanta = o.aguanta; if ('tiempo' in o) tiempo = o.tiempo; if ('viento' in o) viento = o.viento; },
      apuntaA: (x, y, z) => { const d = new THREE.Vector3(x, y, z).sub(camara.position); yaw = yawObj = Math.atan2(-d.x, -d.z); pitch = pitchObj = Math.atan2(d.y, Math.hypot(d.x, d.z)) - BASE_PITCH; }};
    if (cerrado) return;
    nueva(); revisaVisible();
  };
}

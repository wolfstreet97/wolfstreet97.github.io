/* ===== MINIJUEGOS GTA 6 de WolfStreet97 (25-11-2026) =====
   Puzle de 10 niveles, sudoku y «¿Cuánto sabes de GTA 6?» (30 preguntas al azar de un banco de más de 200, en preguntas.js).
   Todo en el navegador, sin cookies ni servicios de terceros. Sin spoilers de la historia: solo datos públicos. */
(function(){
const $ = s => document.querySelector(s);
const caja = $("#mj-juego"); if (!caja) return;
/* (26-12) si cambias de juego o empiezas otra partida, lo que quedaba pendiente de la anterior se cancela solo (antes daba errores o jugaba el rival de la partida vieja) */
const setTimeout = (f, ms) => { const partida = caja.firstElementChild; return window.setTimeout(() => { if (caja.firstElementChild === partida) f(); }, ms); };
const baraja = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- 1) PUZLE: 10 NIVELES (25-11, Wolf) ----------
   Cada nivel es una modelo distinta de Vice City (img/minijuegos/puzle/nivelNN.jpg) y tiene más piezas que el anterior.
   Las piezas bien colocadas brillan y se quedan fijas. Cronómetro, movimientos, estrellas y progreso guardado en el navegador. */
const NIVELES = [3, 3, 4, 4, 5, 5, 6, 6, 7, 8];            // piezas por lado en cada nivel
const imgNivel = k => `img/minijuegos/puzle/nivel${String(k + 1).padStart(2, "0")}.jpg`;
const guarda = (c, v) => { try { localStorage.setItem(c, v); } catch(e){} };
const lee = (c, d) => { try { return localStorage.getItem(c) ?? d; } catch(e){ return d; } };
function puzle(nivelPedido){
  const abierto = +lee("pz_abierto", "0");                 // último nivel desbloqueado
  let nivel = Math.min(nivelPedido ?? abierto, abierto), n, orden, sel = -1, movs = 0, t0 = 0, reloj = null, fin = false;
  const estrellas = JSON.parse(lee("pz_estrellas", "{}"));
  caja.innerHTML = `<div class="mj-barra"><div class="pz-niveles" id="pz-niv">${NIVELES.map((_, k) => `<button data-k="${k}" class="${k === nivel ? "on" : ""}" ${k > abierto ? "disabled" : ""}>${k > abierto ? "🔒" : k + 1}${estrellas[k] ? `<small>${"⭐".repeat(estrellas[k])}</small>` : ""}</button>`).join("")}</div></div>
    <div class="mj-barra"><span class="mj-info" id="pz-info"></span><button class="btn sec" id="pz-ver">👁 Ver la imagen</button><button class="btn sec" id="pz-nuevo">🔀 Volver a mezclar</button></div>
    <div class="pz-tablero" id="pz-tab"></div><p class="nota">Pulsa dos piezas para cambiarlas de sitio. Las que ya están en su sitio brillan y se quedan fijas. Completa un nivel para desbloquear la siguiente modelo.</p>`;
  const tab = $("#pz-tab");
  let src = imgNivel(nivel);
  const prueba = new Image(); prueba.onerror = () => { src = imgNivel(0); dibuja(); }; prueba.src = src;
  const info = () => { const s = Math.floor((Date.now() - t0) / 1000);
    $("#pz-info").textContent = fin ? $("#pz-info").textContent : `Nivel ${nivel + 1} · ${n}×${n} · ⏱ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} · Movimientos: ${movs}`; };
  const dibuja = () => {
    tab.style.gridTemplateColumns = `repeat(${n},1fr)`;
    tab.innerHTML = orden.map((p, i) => { const x = p % n, y = Math.floor(p / n), ok = p === i;
      return `<button class="pz-p${i === sel ? " sel" : ""}${ok ? " ok" : ""}" data-i="${i}" ${ok ? "disabled" : ""} style="background-image:url('${src}');background-size:${n * 100}% ${n * 100}%;background-position:${x / (n - 1) * 100}% ${y / (n - 1) * 100}%"></button>`; }).join("");
    tab.querySelectorAll(".pz-p:not(.ok)").forEach(b => b.onclick = () => {
      const i = +b.dataset.i;
      if (sel < 0) sel = i; else { if (sel !== i) { [orden[sel], orden[i]] = [orden[i], orden[sel]]; movs++; } sel = -1; }
      dibuja(); info();
      if (orden.every((q, k) => q === k)) ganar();
    });
  };
  const ganar = () => {
    fin = true; clearInterval(reloj);
    const s = Math.floor((Date.now() - t0) / 1000), ideal = n * n;
    const est = movs <= ideal ? 3 : movs <= ideal * 1.6 ? 2 : 1;
    estrellas[nivel] = Math.max(est, estrellas[nivel] || 0); guarda("pz_estrellas", JSON.stringify(estrellas));
    if (nivel === abierto && abierto < NIVELES.length - 1) guarda("pz_abierto", String(abierto + 1));
    tab.classList.add("hecho");
    $("#pz-info").textContent = `🏆 ¡Nivel ${nivel + 1} completado! ${"⭐".repeat(est)} · ${movs} movimientos · ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
    const b = document.createElement("button"); b.className = "btn pri";
    b.textContent = nivel < NIVELES.length - 1 ? `➡ Nivel ${nivel + 2}: siguiente modelo` : "👑 ¡Has completado los 10 niveles!";
    b.onclick = () => nivel < NIVELES.length - 1 ? puzle(nivel + 1) : puzle(0);
    $("#pz-info").after(b);
  };
  const nuevo = () => {
    n = NIVELES[nivel]; movs = 0; sel = -1; fin = false; tab.classList.remove("hecho");
    do { orden = baraja([...Array(n * n).keys()]); } while (orden.filter((q, k) => q === k).length > 1);   // casi ninguna pieza en su sitio al empezar
    t0 = Date.now(); clearInterval(reloj); reloj = setInterval(() => { if (!document.body.contains(tab)) return clearInterval(reloj); info(); }, 1000);
    dibuja(); info();
  };
  $("#pz-niv").querySelectorAll("button:not([disabled])").forEach(b => b.onclick = () => puzle(+b.dataset.k));
  $("#pz-nuevo").onclick = nuevo;
  const ver = on => tab.classList.toggle("ver", on);
  ["mousedown", "touchstart"].forEach(e => $("#pz-ver").addEventListener(e, () => ver(true)));
  ["mouseup", "mouseleave", "touchend"].forEach(e => $("#pz-ver").addEventListener(e, () => ver(false)));
  tab.style.setProperty("--pz-img", `url('${src}')`);
  nuevo();
}

/* ---------- 2) SUDOKU: se genera uno nuevo cada vez (siempre con solución) ---------- */
function sudoku(){
  const base = 3, lado = 9;
  const patron = (r, c) => (base * (r % base) + Math.floor(r / base) + c) % lado;
  const mezclaGrupos = () => baraja([0, 1, 2]).flatMap(g => baraja([0, 1, 2]).map(r => g * base + r));
  const filas = mezclaGrupos(), cols = mezclaGrupos(), nums = baraja([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  const sol = filas.map(r => cols.map(c => nums[patron(r, c)]));
  const huecos = {facil: 38, medio: 47, dificil: 54};
  caja.innerHTML = `<div class="mj-barra"><label>Nivel <select id="sd-niv"><option value="facil">Fácil</option><option value="medio">Medio</option><option value="dificil">Difícil</option></select></label>
    <button class="btn sec" id="sd-nuevo">🔄 Nuevo sudoku</button><button class="btn sec" id="sd-comp">✅ Comprobar</button><span class="mj-info" id="sd-info"></span></div>
    <div class="sd-tab" id="sd-tab"></div><p class="nota">Rellena cada fila, columna y cuadro de 3×3 con los números del 1 al 9, sin repetir. Como Vice City: cada calle en su sitio.</p>`;
  const pinta = () => {
    const quitar = new Set(baraja([...Array(81).keys()]).slice(0, huecos[$("#sd-niv").value]));
    $("#sd-tab").innerHTML = sol.flat().map((v, i) => quitar.has(i)
      ? `<input class="sd-c" maxlength="1" inputmode="numeric" data-i="${i}">` : `<div class="sd-c fija">${v}</div>`).join("");
    $("#sd-tab").querySelectorAll("input").forEach(e => e.oninput = () => { e.value = e.value.replace(/[^1-9]/g, ""); e.classList.remove("mal", "bien"); });
    $("#sd-info").textContent = "";
  };
  $("#sd-comp").onclick = () => {
    let mal = 0, vacias = 0;
    $("#sd-tab").querySelectorAll("input").forEach(e => { const ok = +e.value === sol.flat()[+e.dataset.i];
      if (!e.value) vacias++; else { e.classList.toggle("mal", !ok); e.classList.toggle("bien", ok); if (!ok) mal++; } });
    $("#sd-info").textContent = mal ? `❌ ${mal} casillas mal` : vacias ? `👍 Todo bien de momento · quedan ${vacias}` : "🏆 ¡Sudoku completado! Eres de la manada.";
  };
  $("#sd-nuevo").onclick = () => sudoku(); $("#sd-niv").onchange = pinta; pinta();
}

/* ---------- 5) ¿CUÁNTO SABES DE GTA 6? 30 preguntas, 3 opciones (la primera es la correcta; se barajan) ---------- */
// (25-11, Wolf) banco de más de 200 preguntas en preguntas.js; cada partida saca 30 al azar y evita las de las últimas partidas
const PREGUNTAS = window.PREGUNTAS_GTA || [];
const eligePreguntas = () => {
  let vistas = []; try { vistas = JSON.parse(localStorage.getItem("tr_vistas") || "[]"); } catch(e){}
  let libres = PREGUNTAS.filter(q => !vistas.includes(q[0]));
  if (libres.length < 30) { vistas = []; libres = PREGUNTAS.slice(); }        // ya ha visto casi todas: se empieza de nuevo
  const elegidas = baraja(libres).slice(0, 30);
  try { localStorage.setItem("tr_vistas", JSON.stringify([...vistas, ...elegidas.map(q => q[0])].slice(-170))); } catch(e){}
  return elegidas;
};
/* ---------- «LA ESCALERA DE VICE CITY» (2-12-2026, Wolf: «que sea parecido a ¿Quién quiere ser millonario? con un presentador
   parecido a Michael De Santa»). Concurso PROPIO: no usamos el nombre, el logo ni la música de aquel programa, ni al personaje de Rockstar.
   Presentador original: Frankie «Cicatriz» Capello, cincuentón elegante, exnegociante «retirado» de Vice City, con humor seco.
   15 preguntas por escalera de premios (dinero ficticio), seguros en la 5 y la 10, comodines 50:50, Público, Llama a la manada
   y Cambiar pregunta, y plantarse cuando quieras. Voz del presentador opcional (voz del navegador, apagada por defecto). */
const PREMIOS = [100, 200, 300, 500, 1000, 2000, 4000, 8000, 16000, 32000, 64000, 125000, 250000, 500000, 1000000];
const SEGUROS = [4, 9];
const fmt$ = n => "$" + n.toLocaleString("es-ES");
const HARVEY = {
  hola: ["Buenas noches, Vice City. Soy Frankie Capello, aunque en Vice City me llaman «Cicatriz», y esto es La Escalera. Quince preguntas, un millón de dólares… y ni un abogado en el plató.",
         "Bienvenido, amigo. Siéntate, relájate… aquí solo se pierde dinero, no los dientes. ¿Empezamos?",
         "Otra noche, otro valiente. Yo antes me ganaba la vida de otra manera… ahora hago preguntas. Es más legal y pagan mejor."],
  preg: ["Vamos con la pregunta número {n}, por {p}.", "Pregunta {n}. {p} encima de la mesa. Tranquilo, respira.", "Por {p}… atento a esta.", "Pregunta {n}. Esta la sabe hasta mi terapeuta."],
  bien: ["¡Correcto! Así me gusta.", "¡Eso es! Lo sabías, ¿eh?", "Correcto. Empiezas a caerme bien.", "¡Bingo! Ni yo lo habría dicho mejor.", "Correcto. Se nota que has pasado horas en Leonida."],
  mal: ["Ay, amigo… no. Me duele más a mí que a ti. Bueno, no.", "Incorrecto. En mis tiempos, por menos de eso te mandaban a nadar a los cayos.", "No… La vida es así: un día lo tienes todo y al siguiente, te quedas sin respuesta.", "Fallo. Pero oye, por lo menos no ha venido la policía."],
  seguro: ["¡Escalón seguro! Pase lo que pase, esto ya no te lo quita nadie… ni Hacienda.", "Has llegado a un escalón seguro. Ese dinero ya es tuyo."],
  plantar: ["Te plantas. Sabia decisión… o cobarde. En esta ciudad viene a ser lo mismo.", "Coges el dinero y te vas. Yo hice lo mismo una vez… y aquí me tienes."],
  millon: ["¡UN MILLÓN DE DÓLARES! ¡Eres el rey de Vice City! Bueno… hasta mañana."],
  cincuenta: ["Cincuenta, cincuenta. Fuera una respuesta mala. Ya no hay excusas."],
  publico: ["Vamos a preguntar al público. Gente honrada, casi todos."],
  manada: ["Llamamos a la manada. Treinta segundos, y que no te cuelguen."],
  cambio: ["¿No te gusta la pregunta? Te la cambio. Aquí somos gente razonable."]
};
const azar = a => a[Math.random() * a.length | 0];
let vozOn = false; try { vozOn = localStorage.getItem("tr_voz") === "si"; } catch(e){}
const habla = t => { try { if (!vozOn || !window.speechSynthesis) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t.replace(/\$(\d[\d.]*)/g, "$1 dólares"));
  u.lang = "es-ES"; u.rate = 1.02; u.pitch = .82; const v = speechSynthesis.getVoices().filter(v => /^es/i.test(v.lang)); const h = v.find(v => /male|hombre|jorge|pablo|alvaro|raul|diego/i.test(v.name)) || v[0]; if (h) u.voice = h; speechSynthesis.speak(u); } catch(e){} };
function trivial(){
  const qs = eligePreguntas(); let i = 0, ganado = 0, extra = qs.length > 15 ? qs.slice(15) : [], comodines = {c50: 1, pub: 1, man: 1, cam: 1}, bloqueo = false, escribe = 0;
  caja.innerHTML = `<div class="es-plato">
    <div class="es-izq">
      <div class="es-host"><img src="img/minijuegos/presentador.jpg" alt="Frankie «Cicatriz» Capello, el presentador" onerror="this.style.display='none'"><span class="es-nombre">FRANKIE «CICATRIZ» CAPELLO</span></div>
      <div class="es-bocadillo" id="es-dice"></div>
      <div class="es-q" id="es-q"></div>
      <div class="es-ops" id="es-ops"></div>
      <div class="es-extra" id="es-extra"></div>
      <div class="es-coms"><button data-c="c50" title="Quita una respuesta mala">50:50</button><button data-c="pub" title="Pregunta al público">👥 Público</button><button data-c="man" title="Llama a la manada">📞 Manada</button><button data-c="cam" title="Cambia la pregunta">🔄 Cambiar</button>
        <button id="es-plantar" class="es-plantar">💼 Plantarme</button><button id="es-voz" class="es-voz" title="Voz del presentador">${vozOn ? "🔊" : "🔇"}</button></div>
    </div>
    <ol class="es-escalera" id="es-esc" reversed>${PREMIOS.map((p, k) => `<li data-k="${k}" class="${SEGUROS.includes(k) ? "seg" : ""}"><span>${k + 1}</span>${fmt$(p)}</li>`).reverse().join("")}</ol>
  </div><p class="nota">Concurso de WolfStreet97 con preguntas de toda la saga GTA. El dinero es de mentira (como el de Lester). Los escalones 5 y 10 son seguros.</p>`;
  const dice = (t, cb) => { const el = $("#es-dice"); clearInterval(escribe); el.textContent = ""; let n = 0; habla(t); $(".es-host").classList.add("habla");
    escribe = setInterval(() => { if (!document.body.contains(el)) { clearInterval(escribe); try { speechSynthesis.cancel(); } catch(e){} return; } n += 2; el.textContent = t.slice(0, n); if (n >= t.length) { clearInterval(escribe); $(".es-host") && $(".es-host").classList.remove("habla"); cb && setTimeout(() => document.body.contains(el) && cb(), 350); } }, 28); };
  const escalera = () => document.querySelectorAll("#es-esc li").forEach(li => { const k = +li.dataset.k; li.classList.toggle("ya", k < i); li.classList.toggle("ahora", k === i); });
  const comBtns = () => document.querySelectorAll(".es-coms [data-c]").forEach(b => b.disabled = !comodines[b.dataset.c] || bloqueo);
  let actual;
  const pregunta = () => {
    if (!$("#es-q")) return; if (i >= 15) return final(true);
    bloqueo = true; comBtns(); escalera(); $("#es-extra").innerHTML = ""; $("#es-ops").innerHTML = ""; $("#es-q").textContent = "";
    const [q, ok, ...mal] = qs[i]; actual = {q, ok, ops: baraja([ok, ...mal])};
    dice(azar(HARVEY.preg).replace("{n}", i + 1).replace("{p}", fmt$(PREMIOS[i])), () => {
      $("#es-q").textContent = q; habla(q);
      $("#es-ops").innerHTML = actual.ops.map((o, k) => `<button class="es-op"><b>${"ABC"[k]}</b>${o}</button>`).join("");
      bloqueo = false; comBtns();
      $("#es-ops").querySelectorAll(".es-op").forEach(b => b.onclick = () => responde(b));
    });
  };
  const responde = b => { if (bloqueo) return; bloqueo = true; comBtns(); const elegida = b.lastChild.textContent;
    $("#es-ops").querySelectorAll(".es-op").forEach(x => x.disabled = true); b.classList.add("fija"); TONO(330, .5, "sine", .05);
    setTimeout(() => { if (!$("#es-ops")) return;
      $("#es-ops").querySelectorAll(".es-op").forEach(x => { if (x.lastChild.textContent === actual.ok) x.classList.add("bien"); });
      if (elegida === actual.ok) { TONO(660, .15, "triangle", .08); TONO(880, .3, "triangle", .08, .15); ganado = PREMIOS[i]; i++;
        if (i === 15) { aplausos(); return dice(azar(HARVEY.millon), () => final(true)); }
        const seg = SEGUROS.includes(i - 1); if (seg) aplausos();
        dice(seg ? azar(HARVEY.seguro) : azar(HARVEY.bien), () => setTimeout(pregunta, 700)); }
      else { b.classList.add("mal"); TONO(180, .6, "sawtooth", .06); const segK = SEGUROS.filter(k => k < i).pop(); ganado = segK === undefined ? 0 : PREMIOS[segK];
        dice(azar(HARVEY.mal) + ` Era «${actual.ok}».`, () => setTimeout(() => final(false), 900)); }
    }, 1600); };
  const final = gano => { clearInterval(escribe); if (!$("#es-q")) return;
    const nota = ganado >= 1000000 ? "👑 ¡Rey de Vice City! Has completado La Escalera." : ganado >= 64000 ? "🐺 ¡Lobo experto de la manada!" : ganado >= 4000 ? "🌴 Conoces bien la saga" : "🚗 Te falta calle: ¡a jugar más!";
    $("#es-q").innerHTML = `<div class="tr-fin"><b>${fmt$(ganado)}</b><span>${nota}</span><button class="btn pri" id="tr-otra">🔄 Jugar otra vez</button>
      <a class="btn sec" target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text=${encodeURIComponent(`He ganado ${fmt$(ganado)} en «La Escalera de Vice City» de WolfStreet97 🐺🌴 ¿Me superas?`)}&url=${encodeURIComponent("https://wolfstreet97-gta.pages.dev/#minijuegos")}">📣 Compartir</a></div>`;
    $("#es-ops").innerHTML = ""; $("#es-extra").innerHTML = ""; bloqueo = true; comBtns(); $("#es-plantar").disabled = true; $("#tr-otra").onclick = trivial; };
  document.querySelectorAll(".es-coms [data-c]").forEach(b => b.onclick = () => { if (bloqueo || !comodines[b.dataset.c]) return; comodines[b.dataset.c] = 0; comBtns(); const c = b.dataset.c;
    const botones = [...$("#es-ops").querySelectorAll(".es-op")], malas = botones.filter(x => x.lastChild.textContent !== actual.ok);
    if (c === "c50") { dice(azar(HARVEY.cincuenta)); const fuera = azar(malas); fuera.disabled = true; fuera.classList.add("fuera"); }
    if (c === "pub") { dice(azar(HARVEY.publico)); const fiable = Math.max(.42, .9 - i * .035), vivas = botones.filter(x => !x.disabled);
      let pc = vivas.map(x => x.lastChild.textContent === actual.ok ? fiable * 100 : Math.random() * 40); if (Math.random() > fiable + .1) pc = pc.map(() => Math.random() * 60);
      const s = pc.reduce((a, b) => a + b, 0); pc = pc.map(v => Math.round(v / s * 100));
      $("#es-extra").innerHTML = `<div class="es-pub">${vivas.map((x, k) => `<div><i style="height:${pc[k]}%"></i><span>${pc[k]}%</span><b>${x.firstChild.textContent}</b></div>`).join("")}</div>`; }
    if (c === "man") { dice(azar(HARVEY.manada)); const acierta = Math.random() < Math.max(.45, .92 - i * .04), vivas = botones.filter(x => !x.disabled);
      const dicha = acierta ? botones.find(x => x.lastChild.textContent === actual.ok) : azar(vivas);
      const seg = ["Tío, segurísimo, es la", "Mmm… creo que es la", "Ni idea, pero yo diría la", "¡Esa me la sé! La"][Math.random() * 4 | 0];
      setTimeout(() => $("#es-extra") && ($("#es-extra").innerHTML =`<div class="es-tel">📞 <b>Lobo de la manada:</b> «${seg} ${dicha.firstChild.textContent}: ${dicha.lastChild.textContent}»</div>`), 1400); }
    if (c === "cam") { const nueva = extra.shift(); if (!nueva) return; dice(azar(HARVEY.cambio), () => { qs[i] = nueva; pregunta(); }); }
  });
  $("#es-plantar").onclick = () => { if (bloqueo || i === 0) { if (i === 0) dice("¿Plantarte sin haber jugado? Esto no es la tienda de ropa, amigo."); return; } bloqueo = true; ganado = PREMIOS[i - 1];
    dice(azar(HARVEY.plantar) + ` La respuesta era «${actual.ok}».`, () => final(false)); };
  $("#es-voz").onclick = () => { vozOn = !vozOn; try { localStorage.setItem("tr_voz", vozOn ? "si" : "no"); } catch(e){} $("#es-voz").textContent = vozOn ? "🔊" : "🔇"; if (!vozOn) try { speechSynthesis.cancel(); } catch(e){} };
  escalera(); comBtns(); dice(azar(HARVEY.hola), () => setTimeout(pregunta, 600));
}
function trivialViejo(){
  const qs = eligePreguntas(); let i = 0, puntos = 0;
  const pinta = () => {
    if (i >= qs.length) {
      const nota = puntos >= 27 ? "👑 ¡Eres un rey de GTA 6!" : puntos >= 21 ? "🐺 ¡Lobo experto de la manada!" : puntos >= 14 ? "🌴 Conoces bien Leonida" : "🚗 Te falta calle: ¡a jugar más!";
      caja.innerHTML = `<div class="tr-fin"><b>${puntos} / ${qs.length}</b><span>${nota}</span><button class="btn pri" id="tr-otra">🔄 Jugar otra vez</button>
        <a class="btn sec" target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text=${encodeURIComponent(`He sacado ${puntos}/30 en «¿Cuánto sabes de GTA 6?» de WolfStreet97 🐺🌴 https://wolfstreet97-gta.pages.dev/#minijuegos`)}">📣 Compartir</a></div>`;
      $("#tr-otra").onclick = trivial; return;
    }
    const [q, ok, ...mal] = qs[i], ops = baraja([ok, ...mal]);
    caja.innerHTML = `<div class="tr-cab"><span>Pregunta ${i + 1} de ${qs.length}</span><span>✅ ${puntos}</span></div>
      <div class="tr-barra"><i style="width:${i / qs.length * 100}%"></i></div><h3 class="tr-q">${q}</h3>
      <div class="tr-ops">${ops.map(o => `<button class="tr-op">${o}</button>`).join("")}</div>`;
    caja.querySelectorAll(".tr-op").forEach(b => b.onclick = () => {
      caja.querySelectorAll(".tr-op").forEach(x => { x.disabled = true; if (x.textContent === ok) x.classList.add("bien"); });
      if (b.textContent === ok) puntos++; else b.classList.add("mal");
      setTimeout(() => { i++; pinta(); }, 1100);
    });
  };
  pinta();
}


/* ---------- SONIDO REAL PARA LOS MINIJUEGOS (25-11): golpes, disparos y cristales hechos con Web Audio, sin archivos ---------- */
let AU = null;
const audioCtx = () => { try { AU = AU || new (window.AudioContext || window.webkitAudioContext)(); if (AU.state === "suspended") AU.resume(); } catch(e){} return AU; };
const RUIDO = (dur, tipo, f, q, vol, ret = 0) => { try { const a = audioCtx(); if (!a) return;
  const n = Math.max(1, a.sampleRate * dur | 0), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.5);
  const s = a.createBufferSource(); s.buffer = b; const fl = a.createBiquadFilter(); fl.type = tipo; fl.frequency.value = f; fl.Q.value = q;
  const g = a.createGain(); g.gain.value = vol; s.connect(fl); fl.connect(g); g.connect(a.destination); s.start(a.currentTime + ret); } catch(e){} };
const TONO = (f, dur, tipo = "sine", vol = .06, ret = 0, f2) => { try { const a = audioCtx(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + ret; o.type = tipo; o.frequency.setValueAtTime(f, t);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + .02); } catch(e){} };
const gauss = () => { let u = 0; while (!u) u = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
const aplausos = () => { for (let i = 0; i < 26; i++) RUIDO(.05, "bandpass", 1800 + Math.random() * 2400, 1.2, .14, Math.random() * 1.4); };

/* ---------- DARDOS v3 «EL BAR DEL LOBO» (25-11, Wolf: «más real, y que manejes tú la mira») ----------
   Diana de sisal hiperrealista dibujada en el navegador: fibras, alambre metálico con brillo, números de metal,
   sombra en la pared de madera, foco del bar y neón. Dardos de tungsteno con plumas que vibran al clavarse.
   TÚ MANEJAS LA MIRA con el ratón o el dedo. Mantén pulsado para cargar la fuerza y suelta para lanzar:
   en la zona verde el dardo va recto; flojo cae y fuerte sube. (v4, 25-11, Wolf: la mira NO se mueve sola, dardos con
   foto real de un dardo de tungsteno en img/minijuegos/dardo.png, dardo en la mano, pizarra del bar y modo 501.) Antes: el pulso
   se calma, pero a partir de 2,5 s empieza a temblar. Modos: 301 contra El Rizos (se cierra con doble, como en los
   bares de verdad, y te dice cómo cerrar), Reto 180 (9 dardos, récord guardado) y Práctica libre. ---------- */
function dardos(modo){
  modo = modo || "501"; const x01 = modo === "501" || modo === "301", INI = modo === "301" ? 301 : 501;
  caja.innerHTML = `<div class="mj-barra"><span class="mj-info" id="da-info"></span>
      <span class="da-modos">${[["501", "🎯 501 contra El Rizos"], ["301", "⚡ 301 rápida"], ["180", "🔥 Reto 180"], ["libre", "🍺 Práctica libre"]].map(([m, t]) => `<button class="btn ${m === modo ? "pri" : "sec"}" data-m="${m}">${t}</button>`).join("")}</span></div>
    <div class="da-zona"><canvas id="da-c" width="720" height="720"></canvas><div class="da-marcador" id="da-marc"></div></div>`;
  caja.querySelectorAll("[data-m]").forEach(b => b.onclick = () => dardos(b.dataset.m));
  const cv = $("#da-c"), cx = cv.getContext("2d"), S = 720, C = 360, CY = 345, R = 245;
  const ORDEN = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];
  const r = f => R * f / 170;                       // medidas reales de una diana (mm, radio 170)
  const COL = {yo: "#18c8ff", cpu: "#ffb703"};
  const FRASES = ["¿Eso es todo, lobo?", "Esta ronda la pagas tú.", "El triple 20 me tiene cariño.", "Respira… como yo.", "Vice City es mía, y la diana también.", "Uy, casi. Bueno, no.", "Tranqui, que esto es de práctica… para mí."];
  const valor = (x, y) => { const dx = x - C, dy = y - CY, d = Math.hypot(dx, dy);
    if (d <= r(6.35)) return {v: 50, t: "¡DIANA!", doble: true};
    if (d <= r(15.9)) return {v: 25, t: "25"};
    if (d > r(170)) return {v: 0, t: "Fuera"};
    let a = Math.atan2(dx, -dy) * 180 / Math.PI; a = (a + 360 + 9) % 360; const s = ORDEN[Math.floor(a / 18) % 20];
    if (d >= r(99) && d <= r(107)) return {v: s * 3, t: "Triple " + s};
    if (d >= r(162)) return {v: s * 2, t: "Doble " + s, doble: true};
    return {v: s, t: String(s)}; };

  // ---- la escena del bar (se pinta una vez en un lienzo aparte)
  const fondo = document.createElement("canvas"); fondo.width = fondo.height = S;
  const pintaFondo = () => { const f = fondo.getContext("2d"); f.clearRect(0, 0, S, S);
    for (let x = 0; x < S; x += 60) { const t = 18 + Math.random() * 10, g = f.createLinearGradient(x, 0, x + 60, 0);
      g.addColorStop(0, `rgb(${t + 14},${t},${t - 6})`); g.addColorStop(.5, `rgb(${t + 28},${t + 12},${t + 2})`); g.addColorStop(1, `rgb(${t + 6},${t - 4},${t - 8})`);
      f.fillStyle = g; f.fillRect(x, 0, 59, S); f.fillStyle = "#070302"; f.fillRect(x + 59, 0, 1, S);
      f.strokeStyle = "rgba(0,0,0,.35)"; for (let k = 0; k < 14; k++) { const xx = x + Math.random() * 60; f.lineWidth = Math.random() * 1.2; f.beginPath(); f.moveTo(xx, 0);
        f.bezierCurveTo(xx + Math.random() * 8 - 4, S / 3, xx + Math.random() * 8 - 4, 2 * S / 3, xx + Math.random() * 6 - 3, S); f.stroke(); } }
    const luz = (x, y, rad, c) => { const g = f.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, c); g.addColorStop(1, "rgba(0,0,0,0)"); f.fillStyle = g; f.fillRect(0, 0, S, S); };
    luz(70, 60, 280, "rgba(255,61,139,.30)"); luz(660, 660, 300, "rgba(61,224,255,.20)"); luz(C, 0, 380, "rgba(255,225,170,.16)");
    // protector negro de la pared con sombra
    f.save(); f.shadowColor = "rgba(0,0,0,.9)"; f.shadowBlur = 45; f.shadowOffsetX = 16; f.shadowOffsetY = 26; f.beginPath(); f.arc(C, CY, R + 62, 0, 7); f.fillStyle = "#0c0c0e"; f.fill(); f.restore();
    let g = f.createRadialGradient(C - 60, CY - 80, R * .8, C, CY, R + 62); g.addColorStop(0, "#2c2c31"); g.addColorStop(1, "#060607"); f.beginPath(); f.arc(C, CY, R + 62, 0, 7); f.fillStyle = g; f.fill();
    f.beginPath(); f.arc(C, CY, R + 40, 0, 7); f.fillStyle = "#111114"; f.fill();
    // sectores con los colores reales
    for (let k = 0; k < 20; k++) { const a0 = (k * 18 - 9 - 90) * Math.PI / 180, a1 = a0 + Math.PI / 10, par = k % 2 === 0;
      const an = (r0, r1, col) => { f.beginPath(); f.arc(C, CY, r1, a0, a1); f.arc(C, CY, r0, a1, a0, true); f.closePath(); f.fillStyle = col; f.fill(); };
      an(r(15.9), r(99), par ? "#171717" : "#e6d8b0"); an(r(99), r(107), par ? "#c3172e" : "#0d7a3e"); an(r(107), r(162), par ? "#171717" : "#e6d8b0"); an(r(162), r(170), par ? "#c3172e" : "#0d7a3e"); }
    f.beginPath(); f.arc(C, CY, r(15.9), 0, 7); f.fillStyle = "#0d7a3e"; f.fill(); f.beginPath(); f.arc(C, CY, r(6.35), 0, 7); f.fillStyle = "#c3172e"; f.fill();
    // textura de sisal: grano por píxel y fibras
    const x0 = C - R - 2 | 0, y0 = CY - R - 2 | 0, w = 2 * R + 4 | 0, img = f.getImageData(x0, y0, w, w), d = img.data;
    for (let i = 0; i < d.length; i += 4) { const px = (i / 4) % w, py = (i / 4) / w | 0, dx = px + x0 - C, dy = py + y0 - CY; if (dx * dx + dy * dy > R * R) continue;
      const n = (Math.random() - .5) * 38; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
    f.putImageData(img, x0, y0);
    f.save(); f.beginPath(); f.arc(C, CY, R, 0, 7); f.clip(); f.lineWidth = .7;
    for (let k = 0; k < 3200; k++) { const a = Math.random() * 7, d1 = Math.random() * R, l = 2 + Math.random() * 5, b = Math.random() * 7;
      f.strokeStyle = Math.random() < .5 ? "rgba(0,0,0,.14)" : "rgba(255,255,255,.08)"; f.beginPath(); f.moveTo(C + Math.cos(a) * d1, CY + Math.sin(a) * d1); f.lineTo(C + Math.cos(a) * d1 + Math.cos(b) * l, CY + Math.sin(a) * d1 + Math.sin(b) * l); f.stroke(); }
    f.restore();
    // alambre metálico (sombra, cuerpo y brillo)
    const alambre = () => { [6.35, 15.9, 99, 107, 162, 170].forEach(q => { f.beginPath(); f.arc(C, CY, r(q), 0, 7); f.stroke(); });
      for (let k = 0; k < 20; k++) { const a = (k * 18 - 9 - 90) * Math.PI / 180; f.beginPath(); f.moveTo(C + Math.cos(a) * r(15.9), CY + Math.sin(a) * r(15.9)); f.lineTo(C + Math.cos(a) * r(170), CY + Math.sin(a) * r(170)); f.stroke(); } };
    f.save(); f.translate(1.3, 1.8); f.strokeStyle = "rgba(0,0,0,.6)"; f.lineWidth = 2.6; alambre(); f.restore();
    f.strokeStyle = "#c4c8ce"; f.lineWidth = 1.5; alambre(); f.save(); f.translate(-.5, -.5); f.strokeStyle = "rgba(255,255,255,.75)"; f.lineWidth = .5; alambre(); f.restore();
    // números de metal
    f.font = "bold 30px 'Bebas Neue', Impact, sans-serif"; f.textAlign = "center"; f.textBaseline = "middle";
    ORDEN.forEach((n, k) => { const a = (k * 18 - 90) * Math.PI / 180, x = C + Math.cos(a) * (R + 21), y = CY + Math.sin(a) * (R + 21);
      const g2 = f.createLinearGradient(x, y - 14, x, y + 14); g2.addColorStop(0, "#ffffff"); g2.addColorStop(.5, "#8f959d"); g2.addColorStop(1, "#eef1f3");
      f.fillStyle = "rgba(0,0,0,.85)"; f.fillText(n, x + 1.5, y + 2); f.fillStyle = g2; f.fillText(n, x, y); });
    // foco del bar sobre la diana y viñeta
    f.globalCompositeOperation = "soft-light"; g = f.createRadialGradient(C - 90, CY - 150, 20, C, CY, R + 90); g.addColorStop(0, "rgba(255,240,210,.95)"); g.addColorStop(1, "rgba(0,0,0,.7)");
    f.fillStyle = g; f.beginPath(); f.arc(C, CY, R + 62, 0, 7); f.fill(); f.globalCompositeOperation = "source-over";
    g = f.createRadialGradient(C, CY, R * .95, C, CY, S * .78); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.78)"); f.fillStyle = g; f.fillRect(0, 0, S, S);
    // letrero de neón del bar
    f.font = "46px 'Mr Dafoe', cursive"; f.textAlign = "left"; f.shadowColor = "#ff3d8b"; f.shadowBlur = 24; f.fillStyle = "#ffd1e4"; f.fillText("Bar del Lobo", 18, S - 24);
    f.shadowColor = "#3de0ff"; f.font = "22px 'Bebas Neue', Impact, sans-serif"; f.fillStyle = "#cff6ff"; f.textAlign = "right"; f.fillText("VICE CITY · OPEN", S - 18, S - 26); f.shadowBlur = 0; };
  pintaFondo(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(pintaFondo);

  // ---- dardos hiperrealistas: foto real de un dardo de tungsteno (si no carga, se dibuja uno vectorial)
  const FOTO = new Image(); FOTO.src = "img/minijuegos/dardo.png";
  const dardo = (x, y, col, esc, wob, sombra) => {
    if (!(FOTO.complete && FOTO.naturalWidth)) return dardoVec(x, y, col, esc, wob, sombra);
    const a = (sombra ? -1.32 : -1.12) + wob, L = 165 * esc, Hh = L * FOTO.naturalHeight / FOTO.naturalWidth, Lv = L * (sombra ? .6 : 1);   // clavado: visto en perspectiva, apuntando hacia dentro
    cx.save(); cx.translate(x, y); cx.rotate(a + Math.PI);          // la punta (derecha de la foto) se queda en (x, y)
    if (sombra) { cx.save(); cx.globalAlpha = .45; cx.filter = "brightness(0) blur(3px)"; cx.drawImage(FOTO, -Lv + 4, -Hh / 2 + 16, Lv, Hh); cx.restore(); }
    if (col !== COL.yo) cx.filter = "hue-rotate(75deg) saturate(1.3)";
    cx.drawImage(FOTO, -Lv, -Hh / 2, Lv, Hh); cx.restore(); };
  const dardoVec = (x, y, col, esc, wob, sombra) => {
    const L = 84 * esc, a = -1.12 + wob, ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux, P = t => [x + ux * L * t, y + uy * L * t];
    cx.lineCap = "round";
    if (sombra) { cx.strokeStyle = "rgba(0,0,0,.42)"; cx.lineWidth = 5; cx.beginPath(); cx.moveTo(x + 1, y + 1); cx.lineTo(x + ux * L * .6 + 20, y + uy * L * .6 + 32); cx.stroke();
      cx.fillStyle = "rgba(0,0,0,.28)"; cx.beginPath(); cx.ellipse(x + ux * L * .86 + 30, y + uy * L * .86 + 48, 14, 5, a, 0, 7); cx.fill(); }
    let [x2, y2] = P(.16); cx.strokeStyle = "#d6d9de"; cx.lineWidth = 2 * esc; cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x2, y2); cx.stroke();
    let [x1, y1] = P(.16); [x2, y2] = P(.5); const mB = [(x1 + x2) / 2, (y1 + y2) / 2], w = 4 * esc;
    let g = cx.createLinearGradient(mB[0] - nx * w, mB[1] - ny * w, mB[0] + nx * w, mB[1] + ny * w); g.addColorStop(0, "#3c3f44"); g.addColorStop(.45, "#f4f6f8"); g.addColorStop(1, "#4a4d52");
    cx.strokeStyle = g; cx.lineWidth = 2 * w; cx.lineCap = "butt"; cx.beginPath(); cx.moveTo(x1, y1); cx.lineTo(x2, y2); cx.stroke();
    cx.strokeStyle = "rgba(0,0,0,.35)"; cx.lineWidth = 1; for (let t = .2; t < .48; t += .035) { const [px, py] = P(t); cx.beginPath(); cx.moveTo(px - nx * w, py - ny * w); cx.lineTo(px + nx * w, py + ny * w); cx.stroke(); }
    [x1, y1] = P(.5); [x2, y2] = P(.74); cx.strokeStyle = "#15161a"; cx.lineWidth = 3.2 * esc; cx.beginPath(); cx.moveTo(x1, y1); cx.lineTo(x2, y2); cx.stroke();
    cx.strokeStyle = col; cx.lineWidth = 1.2 * esc; cx.beginPath(); cx.moveTo(x1 + nx, y1 + ny); cx.lineTo(x2 + nx, y2 + ny); cx.stroke();
    const [b1x, b1y] = P(.7), [b2x, b2y] = P(.86), [tx, ty] = P(1), fw = 13 * esc;
    g = cx.createLinearGradient(b1x, b1y, tx, ty); g.addColorStop(0, col); g.addColorStop(1, "#ffffff");
    cx.fillStyle = g; cx.globalAlpha = .93; cx.beginPath(); cx.moveTo(b1x, b1y); cx.lineTo(b2x + nx * fw, b2y + ny * fw); cx.lineTo(tx + nx * fw * .8, ty + ny * fw * .8); cx.lineTo(tx, ty);
    cx.lineTo(tx - nx * fw * .8, ty - ny * fw * .8); cx.lineTo(b2x - nx * fw, b2y - ny * fw); cx.closePath(); cx.fill(); cx.globalAlpha = 1;
    cx.strokeStyle = "rgba(0,0,0,.5)"; cx.lineWidth = 1; cx.stroke();
    cx.strokeStyle = "#0b0b0d"; cx.lineWidth = 2 * esc; cx.beginPath(); cx.moveTo(b1x, b1y); cx.lineTo(tx, ty); cx.stroke(); cx.lineCap = "round"; };

  // ---- cómo cerrar (sugerencia de salida, como en las máquinas de los bares)
  const TRI = [], SIN = [], CIE = []; for (let n = 20; n >= 1; n--) { TRI.push(["T" + n, 3 * n]); SIN.push([String(n), n]); } SIN.unshift(["25", 25]);
  [20, 16, 18, 12, 10, 8, 19, 17, 15, 14, 13, 11, 9, 7, 6, 5, 4, 3, 2, 1].forEach(n => CIE.push(["D" + n, 2 * n])); CIE.push(["DIANA", 50]);
  const memo = {};
  const salida = (rest, n) => { const k = rest + "_" + n; if (k in memo) return memo[k]; let res = ""; const c = CIE.find(c => c[1] === rest);
    if (c) res = c[0]; else if (n > 1 && rest > 2 && rest <= 170) for (const t of (rest <= 60 ? SIN.concat(TRI) : TRI.concat(SIN)).concat(CIE)) { const q = rest - t[1]; if (q < 2) continue; const s = salida(q, n - 1); if (s) { res = t[0] + " · " + s; break; } }
    return memo[k] = res; };
  const centroDe = l => { if (l === "DIANA") return [C, CY]; if (l === "25") return [C, CY - r(11)];
    const m = l[0] === "T" ? 3 : l[0] === "D" ? 2 : 1, n = +(m > 1 ? l.slice(1) : l), a = (ORDEN.indexOf(n) * 18 - 90) * Math.PI / 180, rad = m === 3 ? r(103) : m === 2 ? r(166) : r(135);
    return [C + Math.cos(a) * rad, CY + Math.sin(a) * rad]; };

  // ---- estado de la partida
  const leeN = k => { try { return +localStorage.getItem(k) || 0; } catch(e){ return 0; } };
  const record = leeN("da_180");
  let pts = {yo: INI, cpu: INI}, turno = "yo", dardosT = modo === "180" ? 9 : 3, inicioT = INI, pizarra = {yo: [], cpu: []}, sumaT = 0, clavados = [], vuelo = null, fin = false,
      total = 0, mejor = 0, grandes = [], frase = "", ax = C, ay = CY - 80, pulsado = false, tPulsa = 0, anima = 0;
  const grande = (t, c) => grandes.push({t, c, t0: performance.now()});
  const miTurno = () => !fin && !vuelo && turno === "yo" && dardosT > 0;
  const tiza = () => { const n = Math.max(pizarra.yo.length, pizarra.cpu.length); if (!n) return "";
    let fila = "", ry = INI, rc = INI;
    for (let i = 0; i < n; i++) { const a = pizarra.yo[i], b = pizarra.cpu[i];
      if (typeof a === "number") ry -= a; if (typeof b === "number") rc -= b;
      fila += `<tr><td>${i + 1}</td><td>${a === undefined ? "" : a === "NULO" ? "✗" : a}</td><td>${a === undefined ? "" : ry}</td><td>${b === undefined ? "" : b === "NULO" ? "✗" : b}</td><td>${b === undefined ? "" : rc}</td></tr>`; }
    return `<div class="da-pizarra"><b>PIZARRA DEL BAR</b><table><tr><th>#</th><th colspan="2">🐺 Tú</th><th colspan="2">🎯 El Rizos</th></tr>${fila}</table></div>`; };
  const marcador = () => { const m = $("#da-marc"); if (!m) return;
    const ayuda = `<p class="nota">🖱️ <b>Tú manejas la mira</b> con el ratón o el dedo. <b>Mantén pulsado</b> para cargar la fuerza y <b>suelta</b> para lanzar: en la zona verde el dardo va recto; flojo cae y fuerte sube. La mira <b>no se mueve sola</b>: va exactamente donde la pongas.</p>`;
    if (x01) { const cierre = !fin && turno === "yo" ? salida(pts.yo, dardosT) : "";
      m.innerHTML = `<div class="${turno === "yo" && !fin ? "on" : ""}"><b>🐺 Tú</b><span>${pts.yo}</span></div><div class="${turno === "cpu" && !fin ? "on" : ""}"><b>🎯 El Rizos</b><span>${pts.cpu}</span></div>
        <p class="da-turno">${fin ? "Partida terminada · elige un modo para jugar otra" : turno === "yo" ? `Tu turno · te quedan ${dardosT} dardo${dardosT === 1 ? "" : "s"} · esta ronda: ${sumaT}` : "Lanza El Rizos…"}</p>
        ${cierre ? `<p class="da-cierre">✅ Puedes cerrar: <b>${cierre}</b></p>` : ""}${frase ? `<p class="da-frase">💬 El Rizos: «${frase}»</p>` : ""}${tiza()}${ayuda}
        <p class="nota">${INI} como en los bares de verdad: hay que llegar justo a 0 y <b>cerrar con un doble o con la diana</b>.</p>`; }
    else if (modo === "180") m.innerHTML = `<div><b>🎯 Dardos</b><span>${dardosT}/9</span></div><div><b>🔥 Puntos</b><span>${total}</span></div><div><b>👑 Récord</b><span>${Math.max(record, total)}</span></div>${ayuda}<p class="nota">9 dardos para sumar lo máximo. El tope es 540 (nueve triples 20).</p>`;
    else m.innerHTML = `<div><b>🍺 Esta ronda</b><span>${sumaT}</span></div><div><b>⭐ Mejor ronda</b><span>${mejor}</span></div>${ayuda}`; };

  const lanza = (x, y, quien) => { vuelo = {x, y, quien, t0: performance.now(), dur: 340}; RUIDO(.28, "bandpass", 1300, .8, .14); };
  const clava = (x, y, quien) => {
    const h = valor(x, y); clavados.push({x, y, quien, t: performance.now()}); dardosT--; sumaT += h.v;
    if (h.v) { RUIDO(.07, "bandpass", 650, 1.2, .6); TONO(120, .1, "sine", .2); } else { RUIDO(.12, "lowpass", 400, 1, .4); TONO(300, .12, "triangle", .04); }
    let msg = `${quien === "yo" ? "Tú" : "El Rizos"}: ${h.t}`;
    if (h.v === 60) grande("TRIPLE 20", "#ff3d8b"); else if (h.v === 50) grande("¡DIANA!", "#ff3d8b"); else if (h.t.startsWith("Triple")) grande(h.t.toUpperCase(), "#2ee68a"); else if (!h.v) grande("FUERA", "#9aa0a8");
    if (x01) {
      const resto = pts[quien] - h.v;
      if (resto < 0 || resto === 1 || (resto === 0 && !h.doble)) { msg += resto === 0 ? " · ¡Hay que cerrar con doble! Turno nulo" : " · ¡Te has pasado! Turno nulo"; pts[quien] = inicioT; dardosT = 0; grande(resto === 0 ? "¡CON DOBLE!" : "¡TE HAS PASADO!", "#ff5a5a"); }
      else { pts[quien] = resto; if (resto === 0) { fin = true; msg = quien === "yo" ? "🏆 ¡HAS GANADO! La manada invita a la siguiente ronda 🍻" : "😤 Gana El Rizos… ¡revancha!";
        grande(quien === "yo" ? "¡VICTORIA!" : "GANA EL RIZOS", quien === "yo" ? "#ffd166" : "#ff5a5a"); if (quien === "yo") aplausos(); } }
      if (!fin && dardosT === 0) { if (sumaT === 180) { grande("¡¡180!!", "#ffd166"); aplausos(); } setTimeout(cambia, 1300); }
      else if (!fin && quien === "cpu") setTimeout(tiroCPU, 1000);
    } else if (modo === "180") {
      total += h.v;
      if (dardosT % 3 === 0 && sumaT === 180) { grande("¡¡180!!", "#ffd166"); aplausos(); }
      if (dardosT === 0) { fin = true; const nuevo = total > record; if (nuevo) try { localStorage.setItem("da_180", total); } catch(e){}
        msg = `🔥 Reto terminado: ${total} puntos con 9 dardos${nuevo ? " · ¡NUEVO RÉCORD!" : ` · Récord: ${record}`}`; grande(total >= 300 ? "¡PROFESIONAL!" : total >= 180 ? "¡NADA MAL!" : total + " PUNTOS", "#ffd166"); }
      else if (dardosT % 3 === 0) setTimeout(() => { clavados = []; sumaT = 0; marcador(); }, 1100);
    } else if (dardosT === 0) { mejor = Math.max(mejor, sumaT); msg += ` · Ronda: ${sumaT}`; if (sumaT === 180) { grande("¡¡180!!", "#ffd166"); aplausos(); }
      setTimeout(() => { clavados = []; sumaT = 0; dardosT = 3; marcador(); }, 1300); }
    $("#da-info").textContent = msg; marcador(); };
  const cambia = () => { if (fin || !document.body.contains(cv)) return; pizarra[turno].push(pts[turno] === inicioT && sumaT > 0 ? "NULO" : sumaT); const deCPU = turno === "cpu"; turno = deCPU ? "yo" : "cpu"; dardosT = 3; sumaT = 0; inicioT = pts[turno]; clavados = [];
    if (deCPU) { frase = FRASES[Math.floor(Math.random() * FRASES.length)]; $("#da-info").textContent = "Tu turno"; } else { $("#da-info").textContent = "Lanza El Rizos…"; setTimeout(tiroCPU, 900); }
    marcador(); };
  const tiroCPU = () => { if (fin || turno !== "cpu" || dardosT === 0 || vuelo || !document.body.contains(cv)) return;
    const plan = salida(pts.cpu, dardosT), [tx, ty] = centroDe(plan ? plan.split(" · ")[0] : "T20");
    lanza(tx + gauss() * 21, ty + gauss() * 21, "cpu"); };

  // ---- la mira: la mueves tú, con el pulso de una persona de verdad
  const vaiven = () => [0, 0];        // (25-11, Wolf) la mira va exactamente donde la pones tú
  // (Wolf, 9-12: «un poquito más difícil, que no resulte tan fácil acertar la diana») la barra va más rápida, la zona verde es más estrecha
  // y el pulso tiembla un poco al lanzar. La mira sigue SIN moverse sola (norma del 25-11).
  const VEL_FUERZA = 1.55;
  const fuerza = now => { const p = ((now - tPulsa) / 1000 * VEL_FUERZA) % 2; return p < 1 ? p : 2 - p; };
  const mira = now => { const [sx, sy] = vaiven(now), x = ax + sx, y = ay + sy;
    cx.save(); cx.shadowColor = "#18c8ff"; cx.shadowBlur = 10; cx.strokeStyle = "rgba(255,255,255,.95)"; cx.lineWidth = 1.6; cx.beginPath(); cx.arc(x, y, 18, 0, 7);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { cx.moveTo(x + dx * 8, y + dy * 8); cx.lineTo(x + dx * 28, y + dy * 28); } cx.stroke();
    cx.fillStyle = "#ff2e4d"; cx.beginPath(); cx.arc(x, y, 2.6, 0, 7); cx.fill(); cx.restore();
    if (pulsado) { const p = fuerza(now), h = (now - tPulsa) / 1000, bx = x - 60, by = y + 36;
      cx.fillStyle = "rgba(0,0,0,.72)"; cx.fillRect(bx - 3, by - 3, 126, 18);
      const g = cx.createLinearGradient(bx, 0, bx + 120, 0); g.addColorStop(0, "#3da0ff"); g.addColorStop(.46, "#3da0ff"); g.addColorStop(.46, "#2ee68a"); g.addColorStop(.58, "#2ee68a"); g.addColorStop(.58, "#ff5a5a"); g.addColorStop(1, "#ff5a5a");
      void h; cx.fillStyle = g; cx.globalAlpha = .3; cx.fillRect(bx, by, 120, 12); cx.globalAlpha = 1; cx.fillRect(bx, by, 120 * p, 12); cx.fillStyle = "#fff"; cx.fillRect(bx + 120 * p - 1.5, by - 4, 3, 20);
      cx.font = "16px 'Bebas Neue', Impact, sans-serif"; cx.textAlign = "center"; cx.fillStyle = "#cfe9ff"; cx.fillText("SUELTA EN LA ZONA VERDE", x, by + 34); } };
  const pos = e => { const b = cv.getBoundingClientRect(); ax = (e.clientX - b.left) * S / b.width; ay = (e.clientY - b.top) * S / b.height - (e.pointerType === "touch" ? 90 : 0); };
  cv.onpointermove = pos;
  cv.onpointerdown = e => { pos(e); if (!miTurno()) return; audioCtx(); try { cv.setPointerCapture(e.pointerId); } catch(er){} pulsado = true; tPulsa = performance.now() - 250; };
  cv.onpointerup = e => { if (!pulsado) return; pulsado = false; if (!miTurno()) return; const now = performance.now(), p = fuerza(now), [sx, sy] = vaiven(now);
    const dd = .52 - p, fuera = Math.max(0, Math.abs(dd) - .06), err = Math.sign(dd) * fuera * 300;
    const pulso = 7 + fuera * 60;   // pulso de la mano: siempre un poco, y más si sueltas fuera de la zona verde
    lanza(ax + sx + gauss() * pulso, ay + sy + err + gauss() * pulso, "yo"); };
  cv.onpointercancel = () => pulsado = false;

  const bucle = now => { if (!document.body.contains(cv)) return; cx.drawImage(fondo, 0, 0);
    clavados.forEach(d => { const t = (now - d.t) / 1000; dardo(d.x, d.y, COL[d.quien], 1, Math.sin(t * 40) * .16 * Math.exp(-t * 5), true); });
    if (vuelo) { const t = Math.min(1, (now - vuelo.t0) / vuelo.dur), e = 1 - Math.pow(1 - t, 2), sx = vuelo.x * .35 + C * .65 + 120, sy = S + 140;
      dardo(sx + (vuelo.x - sx) * e, sy + (vuelo.y - sy) * e - Math.sin(Math.PI * t) * 110, COL[vuelo.quien], 1 + (1 - e) * 2.4, (1 - t) * .5, false);
      if (t >= 1) { const v = vuelo; vuelo = null; clava(v.x, v.y, v.quien); } }
    if (miTurno()) { if (FOTO.complete && FOTO.naturalWidth) { const p = pulsado ? fuerza(now) : 0, hx = Math.min(S - 110, ax + 160), hy = S - 175 + p * 45, an = Math.atan2(ay - hy, ax - hx);
        cx.save(); cx.translate(hx, hy); cx.rotate(an); const L = 300, Hh = L * FOTO.naturalHeight / FOTO.naturalWidth; cx.shadowColor = "rgba(0,0,0,.6)"; cx.shadowBlur = 25; cx.drawImage(FOTO, -L * .92, -Hh / 2, L, Hh); cx.restore(); }
      mira(now); }
    grandes = grandes.filter(g => now - g.t0 < 1400);
    grandes.forEach(g => { const t = (now - g.t0) / 1400, s = 1 + .25 * Math.sin(Math.min(1, t * 4) * Math.PI / 2);
      cx.save(); cx.globalAlpha = t < .75 ? 1 : (1 - t) * 4; cx.translate(C, 118); cx.scale(s, s); cx.font = "64px 'Bebas Neue', Impact, sans-serif"; cx.textAlign = "center"; cx.textBaseline = "middle";
      cx.lineWidth = 8; cx.strokeStyle = "rgba(0,0,0,.85)"; cx.strokeText(g.t, 0, 0); cx.shadowColor = g.c; cx.shadowBlur = 26; cx.fillStyle = g.c; cx.fillText(g.t, 0, 0); cx.restore(); });
    anima = requestAnimationFrame(bucle); };
  $("#da-info").textContent = x01 ? `Partida a ${INI} · Tú empiezas` : modo === "180" ? "Reto 180 · 9 dardos" : "Práctica libre · tira cuanto quieras";
  marcador(); requestAnimationFrame(bucle);
}

/* ---------- TIRO A BOTELLAS v3 «GALERÍA DEL MUELLE» (25-11, Wolf: «más original, creativo, divertido e hiperrealista») ----------
   Botellas de cristal realistas (reflejos, líquido que se mueve, etiqueta «Lobo Lager», chapa), cristales que saltan
   y rebotan en el suelo, cerveza y espuma, agujeros de bala en la madera, retroceso del arma, casquillos, fogonazo,
   temblor de cámara y sonido real hecho con Web Audio. 5 misiones DISTINTAS:
   1 La valla de la playa (quietas, contra reloj) · 2 La feria del muelle (estanterías que se mueven) · 3 ¡Al aire! (lanzadas)
   4 Duelo al atardecer (reflejos: dispara cuando aparezca, en milisegundos) · 5 La noche del lobo (todo a la vez, con viento).
   Especiales: dorada 30 · molotov (explota y rompe las de al lado) · azul cámara lenta · morada escopeta · NEGRA con calavera: ¡no! */
function botellas(){
  const W = 960, H = 540, VALLA_Y = 410;
  const MIS = [
    {t: "La valla de la playa", tipo: "valla", fondo: "img/minijuegos/fondo_trivial.jpg", meta: 12, tiempo: 35, txt: "Botellas quietas en la valla. Rompe 12 antes de que se acabe el tiempo."},
    {t: "La feria del muelle", tipo: "feria", fondo: "img/minijuegos/fondo_sopa.jpg", meta: 18, tiempo: 40, txt: "Dos estanterías que se mueven, como en la feria. ¡Ojo con las negras!"},
    {t: "¡Al aire!", tipo: "aire", fondo: "img/minijuegos/fondo_crucigrama.jpg", meta: 20, tiempo: 45, txt: "Te lanzan botellas. Si se te escapa una buena, pierdes una vida."},
    {t: "Duelo al atardecer", tipo: "duelo", fondo: "img/minijuegos/fondo_puzle.jpg", meta: 8, tiempo: 0, txt: "Espera… cuando aparezca la botella, dispara lo más rápido que puedas. Si te adelantas, pierdes una vida."},
    {t: "La noche del lobo", tipo: "noche", fondo: "img/minijuegos/fondo_sudoku.jpg", meta: 30, tiempo: 60, txt: "Todo a la vez, de noche y con viento. Solo para leyendas."}];
  const TIPOS = {
    verde: {vidrio: "#1f7a44", liq: "#e8a317", p: 10, eti: "lager"}, oro: {vidrio: "#c9a227", liq: "#f6e27a", p: 30, eti: "reserva"},
    roja: {vidrio: "#b9d6cf", liq: "#ff5a1f", p: 20, eti: "molotov"}, azul: {vidrio: "#2466c9", liq: "#9fd3ff", p: 15, eti: "lento"},
    morada: {vidrio: "#7a3fd1", liq: "#e0b3ff", p: 15, eti: "escopeta"}, negra: {vidrio: "#151515", liq: "#333333", p: -50, eti: "calavera"}};
  const POSTES = [{x: 160, y: 380}, {x: 330, y: 300}, {x: 500, y: 410}, {x: 660, y: 330}, {x: 820, y: 390}];
  caja.innerHTML = `<div class="mj-barra"><span class="mj-info" id="bo-info"></span><button class="btn pri" id="bo-empezar">▶ Empezar</button></div>
    <canvas id="bo-c" width="960" height="540" class="bo-c"></canvas>
    <p class="nota">🍺 Normal 10 · 🥂 Dorada 30 · 🔥 Molotov: explota y rompe las de al lado · 🔵 Cámara lenta · 🟣 Escopeta · 💀 ¡La negra NO! · Encadena aciertos para el combo x5 · Clic derecho o R para recargar (si te quedas sin balas, recarga solo).</p>`;
  const cv = $("#bo-c"), cx = cv.getContext("2d");
  let mi = 0, M = MIS[0], mx = W / 2, my = H / 2, bot = [], vid = [], gotas = [], humo = [], agujeros = [], casq = [], textos = [], bolas = [], estantes = [], huecos = [],
      balas = 8, recargando = false, pts = 0, vidas = 5, rotas = 0, combo = 1, racha = 0, jugando = false, estado = "inicio", sig = 0, anima = 0,
      fogon = 0, retro = 0, temblor = 0, lento = 0, escopeta = 0, tFin = 0, ultimoTs = 0, fondoC = null, duelo = null;

  const sombrea = (hex, k) => { const n = parseInt(hex.slice(1), 16), f = v => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; };
  const preparaFondo = () => { const img = new Image(), m = M; img.onload = () => { if (m !== M) return; const c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d");
      const k = Math.max(W / img.width, H / img.height), w = img.width * k, h = img.height * k;
      try { g.filter = "blur(2.5px) saturate(1.15)"; } catch(e){} g.drawImage(img, (W - w) / 2, (H - h) / 2.6, w, h); g.filter = "none";
      g.fillStyle = M.tipo === "noche" ? "rgba(10,20,60,.55)" : M.tipo === "duelo" ? "rgba(130,55,10,.32)" : "rgba(10,5,20,.28)"; g.fillRect(0, 0, W, H);
      const v = g.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, W * .7); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,.6)"); g.fillStyle = v; g.fillRect(0, 0, W, H);
      fondoC = c; }; img.src = m.fondo; };

  // ---- decorado: madera, feria y postes
  const madera = (x, y, w, h) => { const g = cx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, "#a5733f"); g.addColorStop(.15, "#7a4e2a"); g.addColorStop(1, "#43270f");
    cx.fillStyle = g; cx.fillRect(x, y, w, h); cx.strokeStyle = "rgba(40,20,8,.45)"; cx.lineWidth = 1;
    if (w > h) for (let k = 1; k < 4; k++) { cx.beginPath(); cx.moveTo(x, y + h * k / 4); for (let xx = x; xx <= x + w; xx += 40) cx.lineTo(xx, y + h * k / 4 + Math.sin(xx * .05 + k) * 1.2); cx.stroke(); }
    else for (let k = 1; k < 3; k++) { cx.beginPath(); cx.moveTo(x + w * k / 3, y); cx.lineTo(x + w * k / 3 + 1, y + h); cx.stroke(); }
    cx.fillStyle = "rgba(255,230,190,.25)"; cx.fillRect(x, y, w, 2); };
  const decorado = now => {
    if (M.tipo === "valla") { for (let x = 40; x < W; x += 150) madera(x, VALLA_Y - 6, 22, H - VALLA_Y + 6); madera(0, VALLA_Y, W, 18); madera(0, VALLA_Y + 70, W, 16); }
    if (M.tipo === "feria" || M.tipo === "noche") {
      for (let x = 0; x < W; x += 60) { cx.fillStyle = (x / 60) % 2 ? "#f4efe6" : "#d7263d"; cx.beginPath(); cx.moveTo(x, 0); cx.lineTo(x + 60, 0); cx.lineTo(x + 60, 46); cx.quadraticCurveTo(x + 30, 64, x, 46); cx.closePath(); cx.fill(); }
      for (let x = 30; x < W; x += 60) { const on = Math.floor(now / 300 + x / 60) % 2; cx.fillStyle = on ? "#ffe9a8" : "#7a5a20"; cx.shadowColor = "#ffd166"; cx.shadowBlur = on ? 14 : 0; cx.beginPath(); cx.arc(x, 62, 5, 0, 7); cx.fill(); }
      cx.shadowBlur = 0; estantes.forEach(e => madera(0, e.y, W, 14)); }
    if (M.tipo === "duelo") POSTES.forEach(p => madera(p.x - 12, p.y, 24, H - p.y)); };
  const enMadera = (x, y) => (M.tipo === "valla" && ((y > VALLA_Y && y < VALLA_Y + 18) || (y > VALLA_Y + 70 && y < VALLA_Y + 86) || (y > VALLA_Y && ((x - 40) % 150 + 150) % 150 < 22)))
    || estantes.some(e => y > e.y && y < e.y + 14) || (M.tipo === "duelo" && POSTES.some(p => y > p.y && Math.abs(x - p.x) < 12));

  // ---- una botella de cristal de verdad
  const silueta = () => { cx.beginPath(); cx.moveTo(-14, 36); cx.lineTo(-14, -2); cx.bezierCurveTo(-14, -14, -6, -18, -5, -26); cx.lineTo(-5, -40); cx.lineTo(5, -40); cx.lineTo(5, -26);
    cx.bezierCurveTo(6, -18, 14, -14, 14, -2); cx.lineTo(14, 36); cx.quadraticCurveTo(14, 42, 8, 42); cx.lineTo(-8, 42); cx.quadraticCurveTo(-14, 42, -14, 36); cx.closePath(); };
  const botella = (b, now) => { const T = TIPOS[b.tipo]; cx.save(); cx.translate(b.x, b.y); cx.rotate(b.rot); cx.scale(b.esc, b.esc);
    if (b.apoyada) { cx.fillStyle = "rgba(0,0,0,.35)"; cx.beginPath(); cx.ellipse(4, 42, 18, 4, 0, 0, 7); cx.fill(); }
    silueta(); let g = cx.createLinearGradient(-14, 0, 14, 0); g.addColorStop(0, sombrea(T.vidrio, -.6)); g.addColorStop(.35, T.vidrio); g.addColorStop(.7, sombrea(T.vidrio, .25)); g.addColorStop(1, sombrea(T.vidrio, -.65));
    cx.globalAlpha = .9; cx.fillStyle = g; cx.fill(); cx.globalAlpha = 1;
    cx.save(); silueta(); cx.clip(); cx.rotate(-b.rot + Math.sin(now / 180 + b.fase) * .06); const nivel = 2 + Math.sin(now / 240 + b.fase) * 1.5;
    cx.fillStyle = T.liq; cx.globalAlpha = b.tipo === "negra" ? .2 : .55; cx.fillRect(-40, nivel, 80, 80); cx.globalAlpha = .8; cx.fillStyle = "#fff7da"; cx.fillRect(-40, nivel - 1.5, 80, 2); cx.restore(); cx.globalAlpha = 1;
    cx.textAlign = "center"; cx.textBaseline = "middle";
    if (T.eti === "calavera") { cx.fillStyle = "#e9e4d8"; cx.fillRect(-14, 4, 28, 22); cx.font = "16px serif"; cx.fillText("💀", 0, 15); }
    else if (T.eti === "molotov") { cx.fillStyle = "#d9cdb0"; cx.beginPath(); cx.moveTo(-6, -40); cx.quadraticCurveTo(-14, -52, -4, -58); cx.quadraticCurveTo(2, -50, 6, -40); cx.closePath(); cx.fill();
      const f = 1 + Math.sin(now / 40 + b.fase) * .2, fg = cx.createRadialGradient(-4, -64, 1, -4, -62, 16 * f); fg.addColorStop(0, "#fff7c2"); fg.addColorStop(.4, "#ffb703"); fg.addColorStop(1, "rgba(255,60,0,0)");
      cx.fillStyle = fg; cx.beginPath(); cx.ellipse(-4, -66, 8 * f, 14 * f, 0, 0, 7); cx.fill(); }
    else { const oro = T.eti === "reserva"; g = cx.createLinearGradient(-14, 0, 14, 0); g.addColorStop(0, oro ? "#1a1a1a" : "#cdbf9c"); g.addColorStop(.4, oro ? "#3a3a3a" : "#fff3d6"); g.addColorStop(1, oro ? "#111" : "#a8996f");
      cx.fillStyle = g; cx.fillRect(-14, 4, 28, 20); cx.fillStyle = oro ? "#ffd166" : "#c3172e"; cx.font = "bold 9px 'Bebas Neue', Impact, sans-serif";
      cx.fillText(oro ? "RESERVA" : T.eti === "lager" ? "LOBO" : T.eti === "lento" ? "SLOW" : "PUMP", 0, 11); cx.fillStyle = oro ? "#fff" : "#222"; cx.font = "6px sans-serif";
      cx.fillText(T.eti === "lager" ? "LAGER · VICE CITY" : oro ? "VICE CITY" : T.eti === "lento" ? "CÁMARA LENTA" : "ESCOPETA", 0, 19); }
    if (T.eti !== "molotov") { g = cx.createLinearGradient(-6, 0, 6, 0); g.addColorStop(0, "#777"); g.addColorStop(.5, b.tipo === "oro" ? "#ffe9a8" : "#eee"); g.addColorStop(1, "#555"); cx.fillStyle = g; cx.fillRect(-6, -44, 12, 5); }
    cx.fillStyle = "rgba(255,255,255,.55)"; cx.fillRect(-9, -4, 3, 38); cx.fillRect(-3, -36, 1.6, 12); cx.fillStyle = "rgba(255,255,255,.2)"; cx.fillRect(9, 0, 2, 34);
    cx.restore(); };

  // ---- aparición de botellas
  const tipoAzar = sinNegra => { const r = Math.random(); return r < .55 ? "verde" : r < .67 ? "oro" : r < .76 ? "roja" : r < .84 ? "azul" : r < .9 ? "morada" : sinNegra ? "verde" : "negra"; };
  const nuevaB = o => Object.assign({x: 0, y: 0, vx: 0, vy: 0, rot: 0, vr: 0, esc: 1, fase: Math.random() * 9, tipo: tipoAzar()}, o);
  const lanzaB = () => bot.push(nuevaB({x: 140 + Math.random() * (W - 280), y: H + 40, vx: (Math.random() - .5) * 4, vy: -(10.5 + Math.random() * 4) * (M.tipo === "noche" ? 1.1 : 1), vr: (Math.random() - .5) * .2, esc: .9 + Math.random() * .3}));
  const cargaMision = k => { mi = k; M = MIS[k]; fondoC = null; preparaFondo(); bot = []; vid = []; gotas = []; humo = []; agujeros = []; casq = []; bolas = []; textos = [];
    rotas = 0; balas = 8; recargando = false; lento = 0; escopeta = 0; duelo = null;
    estantes = M.tipo === "feria" || M.tipo === "noche" ? [{y: 250, v: 1.3, t: 0}, {y: 410, v: -1.8, t: 0}] : [];
    estantes.forEach(e => { for (let i = 0; i < 6; i++) bot.push(nuevaB({x: 60 + i * 170 + (e.v < 0 ? 85 : 0), y: e.y - 42, apoyada: true, estante: e})); });
    huecos = M.tipo === "valla" ? Array.from({length: 7}, (_, i) => ({x: 110 + i * 125, b: null, t: 0})) : [];
    huecos.forEach(h => { h.b = nuevaB({x: h.x, y: VALLA_Y - 42, apoyada: true, hueco: h, tipo: tipoAzar(true)}); bot.push(h.b); });
    $("#bo-info").textContent = `Misión ${k + 1}/5 · ${M.t}`; };

  // ---- sonidos
  const disparoSon = esc => { RUIDO(esc ? .45 : .22, "lowpass", esc ? 1400 : 2200, .7, esc ? .9 : .6); TONO(esc ? 60 : 85, esc ? .25 : .14, "sine", .35, 0, 35); RUIDO(.05, "highpass", 4000, .7, .15); };
  const cristalSon = () => { for (let i = 0; i < 4; i++) RUIDO(.12 + Math.random() * .15, "bandpass", 3000 + Math.random() * 4000, 3, .25, i * .025);
    for (let i = 0; i < 5; i++) TONO(2500 + Math.random() * 3500, .12 + Math.random() * .2, "sine", .03, .02 + i * .03); };
  const recarga = () => { if (recargando || balas === 8 || !jugando) return; recargando = true; RUIDO(.05, "bandpass", 1800, 3, .3);
    setTimeout(() => RUIDO(.06, "bandpass", 900, 3, .35), 450); setTimeout(() => { balas = 8; recargando = false; RUIDO(.05, "bandpass", 2400, 3, .3); }, 900); };
  const texto = (x, y, s, c, grande) => textos.push({x, y, s, c, v: 55, grande});

  // ---- romper, fallar y disparar
  const cristales = (b, T) => {
    for (let q = 0; q < 26; q++) { const s = 3 + Math.random() * 9; vid.push({x: b.x + (Math.random() - .5) * 20 * b.esc, y: b.y + (Math.random() - .5) * 60 * b.esc, vx: (Math.random() - .5) * 13, vy: -Math.random() * 10 - 2,
      rot: Math.random() * 7, vr: (Math.random() - .5) * .5, p: [[0, -s], [s * .7, s * .6], [-s * .6, s * .4]], c: T.vidrio, v: 1, suelo: H - 12 - Math.random() * 20}); }
    for (let q = 0; q < 30; q++) gotas.push({x: b.x, y: b.y + 5, vx: (Math.random() - .5) * 9, vy: -Math.random() * 8 - 1, r: 1 + Math.random() * 2.5, c: T.liq, v: 1});
    for (let q = 0; q < 6; q++) humo.push({x: b.x + (Math.random() - .5) * 20, y: b.y, vx: (Math.random() - .5) * 1.5, vy: -.6, r: 6 + Math.random() * 8, v: 1, c: b.tipo === "verde" || b.tipo === "oro" ? "255,250,235" : "220,220,230"});
    cristalSon(); };
  const rompe = b => { const i = bot.indexOf(b); if (i < 0) return; bot.splice(i, 1); const T = TIPOS[b.tipo];
    if (b.hueco) { b.hueco.b = null; b.hueco.t = performance.now() + 700; }
    cristales(b, T);
    if (b.tipo === "negra") { vidas--; combo = 1; racha = 0; pts += T.p; texto(b.x, b.y - 30, "💀 -50 · ¡LA NEGRA NO!", "#ff3d6b"); TONO(90, .5, "sawtooth", .15); temblor = 8; return; }
    racha++; combo = Math.min(5, 1 + Math.floor(racha / 3)); rotas++; const g = T.p * combo; pts += g;
    texto(b.x, b.y - 30, `+${g}${combo > 1 ? "  x" + combo : ""}`, b.tipo === "verde" ? "#ffe08a" : T.liq);
    if (combo > 1 && racha % 3 === 0) texto(W / 2, 130, `¡COMBO x${combo}!`, "#ff3d8b", true);
    if (b.tipo === "azul") { lento = 300; texto(W / 2, 90, "🔵 CÁMARA LENTA", "#9fd3ff"); TONO(300, .6, "sine", .08, 0, 120); }
    if (b.tipo === "morada") { escopeta = 480; texto(W / 2, 90, "🟣 ¡ESCOPETA!", "#e0b3ff"); RUIDO(.12, "bandpass", 900, 2, .25); RUIDO(.12, "bandpass", 700, 2, .25, .15); }
    if (b.tipo === "roja") { bolas.push({x: b.x, y: b.y, r: 10, v: 1}); temblor = 16; RUIDO(.9, "lowpass", 380, .7, .7);
      for (let q = 0; q < 18; q++) humo.push({x: b.x, y: b.y, vx: (Math.random() - .5) * 2, vy: -1 - Math.random() * 1.5, r: 10 + Math.random() * 16, v: 1, c: "60,55,55"});
      bot.filter(o => Math.hypot(o.x - b.x, o.y - b.y) < 170).forEach(o => setTimeout(() => rompe(o), 90)); } };
  const impacto = (x, y) => { if (enMadera(x, y)) { agujeros.push({x, y}); if (agujeros.length > 40) agujeros.shift();
      for (let q = 0; q < 8; q++) gotas.push({x, y, vx: (Math.random() - .5) * 5, vy: -Math.random() * 4, r: 1.2, c: "#c8955a", v: 1}); RUIDO(.06, "bandpass", 1500, 2, .2); }
    else { humo.push({x, y, vx: 0, vy: -.3, r: 4, v: .7, c: "200,190,170"}); if (Math.random() < .3) TONO(2600, .3, "sine", .025, 0, 800); } };
  const golpe = (b, x, y, rad) => { const dx = x - b.x, dy = y - b.y, c = Math.cos(-b.rot), s = Math.sin(-b.rot), lx = (dx * c - dy * s) / b.esc, ly = (dx * s + dy * c) / b.esc, rr = rad / b.esc;
    return lx > -14 - rr && lx < 14 + rr && ly > -44 - rr && ly < 42 + rr; };
  const iniciaDuelo = now => { duelo = {ronda: 0, fase: "espera", t: now + 1500 + Math.random() * 2000, b: null, aparece: 0}; texto(W / 2, 200, "ESPERA…", "#fff", true); };
  const siguienteDuelo = now => { duelo.ronda++; duelo.fase = "espera"; duelo.b = null; duelo.t = now + 1200 + Math.random() * 2300; if (duelo.ronda < M.meta) texto(W / 2, 200, "ESPERA…", "#fff", true); };
  const actualizaDuelo = now => { const d = duelo; if (!d || d.ronda >= M.meta) return;
    if (d.fase === "espera" && now > d.t) { const p = POSTES[Math.floor(Math.random() * POSTES.length)]; d.b = nuevaB({x: p.x, y: p.y - 42, apoyada: true, tipo: Math.random() < .15 ? "oro" : "verde"});
      bot.push(d.b); d.fase = "ya"; d.aparece = now; texto(W / 2, 170, "¡YA!", "#ff3d8b", true); TONO(1400, .08, "square", .06); }
    else if (d.fase === "ya" && now - d.aparece > 1100) { bot = bot.filter(b => b !== d.b); vidas--; combo = 1; racha = 0; texto(d.b.x, d.b.y - 40, "¡Muy lento! -1 ❤", "#ff9aa8"); siguienteDuelo(now); } };
  const disparoDuelo = () => { const d = duelo, now = performance.now(); if (!d || d.ronda >= M.meta) return;
    if (d.fase === "espera") { vidas--; racha = 0; combo = 1; texto(W / 2, 240, "¡TE HAS ADELANTADO! -1 ❤", "#ff5a5a"); d.t = now + 1500 + Math.random() * 2000; return; }
    if (d.b && golpe(d.b, mx, my, 14)) { const ms = now - d.aparece, bonus = Math.max(10, Math.round(120 - ms / 8)); rompe(d.b); pts += bonus;
      texto(W / 2, 150, `${Math.round(ms)} ms · +${bonus}`, ms < 400 ? "#2ee68a" : "#ffd166", true); if (ms < 350) texto(W / 2, 100, "⚡ ¡RÁPIDO COMO UN LOBO!", "#2ee68a"); siguienteDuelo(now); }
    else { racha = 0; combo = 1; texto(mx, my - 20, "Fallo", "#bbb"); impacto(mx, my); } };
  const dispara = () => { audioCtx(); if (!jugando || recargando) return; if (balas === 0) { TONO(900, .03, "square", .05); return recarga(); }
    balas--; fogon = 5; retro = 1; temblor = Math.max(temblor, escopeta > 0 ? 9 : 4); disparoSon(escopeta > 0);
    casq.push({x: W - 175, y: H - 150, vx: 2.5 + Math.random() * 2.5, vy: -7 - Math.random() * 3, rot: 0, vr: .4, rebotes: 0});
    if (M.tipo === "duelo") return disparoDuelo();
    const radio = escopeta > 0 ? 70 : 14;
    const tocadas = bot.filter(b => golpe(b, mx, my, radio)).sort((a, b) => Math.hypot(mx - a.x, my - a.y) - Math.hypot(mx - b.x, my - b.y));
    if (!tocadas.length) { racha = 0; combo = 1; texto(mx, my - 20, "Fallo", "#bbb"); impacto(mx, my); return; }
    (escopeta > 0 ? tocadas : tocadas.slice(0, 1)).forEach(b => rompe(b)); };
  const finMision = (gana, porque) => { jugando = false;
    if (gana) { const extra = M.tiempo ? Math.max(0, Math.round((tFin - performance.now()) / 1000)) * 5 : 0; pts += extra; TONO(660, .15, "triangle", .08); TONO(880, .3, "triangle", .08, .15); aplausos();
      if (mi < MIS.length - 1) { estado = "superada"; $("#bo-info").textContent = `✅ ¡Misión ${mi + 1} superada!${extra ? ` +${extra} por el tiempo` : ""} · ${pts} puntos`;
        $("#bo-empezar").textContent = `▶ Misión ${mi + 2}: ${MIS[mi + 1].t}`; return; } }
    estado = "fin"; let rec = 0; try { rec = +localStorage.getItem("bo_record3") || 0; if (pts > rec) localStorage.setItem("bo_record3", pts); } catch(e){}
    const titulo = gana ? "👑 ¡LEYENDA DE VICE CITY! Has superado las 5 misiones" : pts >= 1500 ? "🐺 Lobo de gatillo fino" : pts >= 600 ? "🌴 Buen pulso" : "🍺 Más cervezas que puntería";
    $("#bo-info").textContent = `🏁 ${porque ? porque + " · " : ""}${titulo} · ${pts} puntos${pts > rec ? " · ¡NUEVO RÉCORD!" : ` · Récord: ${rec}`}`; $("#bo-empezar").textContent = "🔄 Jugar otra vez"; };

  // ---- cada fotograma
  const actualiza = (now, k) => {
    huecos.forEach(h => { if (!h.b && now > h.t) { h.b = nuevaB({x: h.x, y: VALLA_Y - 42, apoyada: true, hueco: h}); bot.push(h.b); } });
    estantes.forEach(e => { const mios = bot.filter(b => b.estante === e), vel = e.v * (M.tipo === "noche" ? 1.5 : 1);
      mios.forEach(b => { b.x += vel * k; if (vel > 0 && b.x > W + 40) b.x = -40; if (vel < 0 && b.x < -40) b.x = W + 40; });
      if (mios.length < 6 && now > e.t) { bot.push(nuevaB({x: vel > 0 ? -40 : W + 40, y: e.y - 42, apoyada: true, estante: e})); e.t = now + 170 / Math.abs(vel) * 17; } });
    if ((M.tipo === "aire" || M.tipo === "noche") && now > sig) { lanzaB(); if (Math.random() < .25 + mi * .05) lanzaB(); sig = now + (M.tipo === "aire" ? 800 : 1500) * (lento > 0 ? 2 : 1) + Math.random() * 400; }
    const viento = M.tipo === "noche" ? Math.sin(now / 2500) * .05 : 0;
    bot.forEach(b => { if (b.apoyada) return; b.x += (b.vx + viento * 60) * k; b.y += b.vy * k; b.vy += .22 * k; b.rot += b.vr * k; });
    bot.slice().forEach(b => { if (!b.apoyada && b.y > H + 60 && b.vy > 0) { bot.splice(bot.indexOf(b), 1);
      if (b.tipo === "verde" || b.tipo === "oro") { vidas--; combo = 1; racha = 0; texto(b.x, H - 70, "Se escapó · -1 ❤", "#ff9aa8"); } } });
    if (M.tipo === "duelo") actualizaDuelo(now);
    if (lento > 0) lento--; if (escopeta > 0) escopeta--;
    const meta = M.tipo === "duelo" ? duelo && duelo.ronda >= M.meta : rotas >= M.meta;
    if (vidas <= 0) finMision(false, "Te has quedado sin vidas"); else if (meta) finMision(true); else if (M.tiempo && now > tFin) finMision(false, "¡Se acabó el tiempo!"); };
  const fisica = k => {
    vid.forEach(v => { v.x += v.vx * k; v.y += v.vy * k; v.vy += .45 * k; v.rot += v.vr * k; if (v.y > v.suelo && v.vy > 0) { v.y = v.suelo; v.vy *= -.3; v.vx *= .6; v.vr *= .5; } v.v -= .008 * k; }); vid = vid.filter(v => v.v > 0);
    gotas.forEach(g => { g.x += g.vx * k; g.y += g.vy * k; g.vy += .4 * k; g.v -= .025 * k; }); gotas = gotas.filter(g => g.v > 0 && g.y < H + 10);
    humo.forEach(h => { h.x += h.vx * k; h.y += h.vy * k; h.r += .5 * k; h.v -= .018 * k; }); humo = humo.filter(h => h.v > 0);
    casq.forEach(c => { c.x += c.vx; c.y += c.vy; c.vy += .5; c.rot += c.vr; if (c.y > H - 10 && c.vy > 0) { c.y = H - 10; c.vy *= -.4; c.vx *= .6; if (c.rebotes++ < 2) TONO(3000 - c.rebotes * 500, .05, "triangle", .03); } });
    casq = casq.filter(c => c.rebotes < 4 && c.x < W + 20);
    bolas.forEach(b => { b.r += 9 * k; b.v -= .045 * k; }); bolas = bolas.filter(b => b.v > 0); };
  const efectos = () => {
    bolas.forEach(b => { const g = cx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r); g.addColorStop(0, `rgba(255,250,200,${b.v})`); g.addColorStop(.35, `rgba(255,160,30,${b.v * .9})`); g.addColorStop(1, "rgba(200,40,0,0)");
      cx.fillStyle = g; cx.beginPath(); cx.arc(b.x, b.y, b.r, 0, 7); cx.fill(); });
    humo.forEach(h => { cx.fillStyle = `rgba(${h.c},${h.v * .35})`; cx.beginPath(); cx.arc(h.x, h.y, h.r, 0, 7); cx.fill(); });
    gotas.forEach(g => { cx.globalAlpha = Math.max(0, g.v); cx.fillStyle = g.c; cx.beginPath(); cx.arc(g.x, g.y, g.r, 0, 7); cx.fill(); }); cx.globalAlpha = 1;
    vid.forEach(v => { cx.save(); cx.translate(v.x, v.y); cx.rotate(v.rot); cx.globalAlpha = Math.min(1, v.v * 2) * .85; cx.fillStyle = v.c; cx.beginPath(); cx.moveTo(v.p[0][0], v.p[0][1]); cx.lineTo(v.p[1][0], v.p[1][1]); cx.lineTo(v.p[2][0], v.p[2][1]); cx.closePath(); cx.fill();
      cx.strokeStyle = `rgba(255,255,255,${.3 + .5 * Math.abs(Math.sin(v.rot * 2))})`; cx.lineWidth = 1; cx.stroke(); cx.restore(); }); cx.globalAlpha = 1;
    casq.forEach(c => { cx.save(); cx.translate(c.x, c.y); cx.rotate(c.rot); const g = cx.createLinearGradient(0, -2.5, 0, 2.5); g.addColorStop(0, "#fff1b0"); g.addColorStop(.5, "#d4a017"); g.addColorStop(1, "#7a5a0a"); cx.fillStyle = g; cx.fillRect(-5, -2.5, 10, 5); cx.restore(); });
    textos.forEach(s => { cx.globalAlpha = Math.max(0, Math.min(1, s.v / 25)); cx.font = `${s.grande ? 56 : 28}px 'Bebas Neue', Impact, sans-serif`; cx.textAlign = "center"; cx.textBaseline = "middle";
      cx.lineWidth = 5; cx.strokeStyle = "rgba(0,0,0,.7)"; cx.strokeText(s.s, s.x, s.y); cx.fillStyle = s.c; cx.fillText(s.s, s.x, s.y); s.y -= 1; s.v--; }); cx.globalAlpha = 1; textos = textos.filter(s => s.v > 0); };
  const arma = () => { const esc = escopeta > 0; let boca; cx.save();
    cx.translate(W - 175 + (mx - W / 2) * .1, H - 62 + (my - H / 2) * .06 + retro * 22); cx.rotate(-.42 - retro * .22 + (mx - W / 2) * .0003);
    cx.fillStyle = "#1c1c1f"; cx.beginPath(); cx.ellipse(40, 50, 52, 38, -.3, 0, 7); cx.fill();
    if (esc) { let g = cx.createLinearGradient(0, -34, 0, -18); g.addColorStop(0, "#6b6f78"); g.addColorStop(.5, "#2b2d31"); g.addColorStop(1, "#111"); cx.fillStyle = g; cx.fillRect(-250, -34, 300, 16);
      g = cx.createLinearGradient(0, -18, 0, 4); g.addColorStop(0, "#8b5a2b"); g.addColorStop(1, "#4a2c16"); cx.fillStyle = g; cx.fillRect(-170, -18, 110, 20);
      cx.strokeStyle = "rgba(0,0,0,.4)"; cx.lineWidth = 1; for (let x = -165; x < -65; x += 9) { cx.beginPath(); cx.moveTo(x, -16); cx.lineTo(x, 0); cx.stroke(); }
      cx.fillStyle = "#222"; cx.fillRect(-60, -30, 140, 40); boca = [-250, -26]; }
    else { let g = cx.createLinearGradient(0, -40, 0, -10); g.addColorStop(0, "#6b6f78"); g.addColorStop(.35, "#3a3d43"); g.addColorStop(1, "#16171a");
      cx.fillStyle = g; cx.beginPath(); cx.roundRect(-110, -40, 200, 30, 4); cx.fill();
      cx.strokeStyle = "rgba(0,0,0,.6)"; cx.lineWidth = 1.5; for (let x = 40; x < 80; x += 6) { cx.beginPath(); cx.moveTo(x, -38); cx.lineTo(x, -14); cx.stroke(); }
      cx.fillStyle = "rgba(255,255,255,.18)"; cx.fillRect(-108, -39, 196, 3); cx.fillStyle = "#1d1e21"; cx.fillRect(-100, -12, 170, 14);
      g = cx.createLinearGradient(20, 0, 90, 0); g.addColorStop(0, "#26272b"); g.addColorStop(1, "#0e0e10"); cx.fillStyle = g; cx.beginPath(); cx.moveTo(10, 0); cx.lineTo(80, 0); cx.lineTo(100, 110); cx.lineTo(30, 115); cx.closePath(); cx.fill();
      cx.strokeStyle = "#111"; cx.lineWidth = 5; cx.beginPath(); cx.arc(0, 8, 16, 0, Math.PI); cx.stroke(); boca = [-112, -26]; }
    if (fogon > 0) { const [bx, by] = boca, rr = (esc ? 55 : 34) + fogon * 6, g = cx.createRadialGradient(bx, by, 0, bx, by, rr); g.addColorStop(0, "rgba(255,255,230,1)"); g.addColorStop(.3, "rgba(255,200,60,.9)"); g.addColorStop(1, "rgba(255,90,0,0)");
      cx.fillStyle = g; cx.beginPath(); cx.arc(bx, by, rr, 0, 7); cx.fill(); fogon--; }
    cx.restore(); };
  const miraDibuja = () => { const rr = escopeta > 0 ? 44 : 18; cx.save(); cx.strokeStyle = "rgba(255,255,255,.95)"; cx.lineWidth = 1.6; cx.shadowColor = escopeta > 0 ? "#a65bff" : "#ff3d8b"; cx.shadowBlur = 8;
    cx.beginPath(); cx.arc(mx, my, rr, 0, 7); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { cx.moveTo(mx + a * (rr - 6), my + b * (rr - 6)); cx.lineTo(mx + a * (rr + 12), my + b * (rr + 12)); }); cx.stroke();
    cx.fillStyle = "#ff2e4d"; cx.beginPath(); cx.arc(mx, my, 2.5, 0, 7); cx.fill(); cx.restore(); };
  const hud = now => { cx.save(); cx.fillStyle = "rgba(0,0,0,.58)"; cx.fillRect(0, H - 44, W, 44); cx.font = "22px 'Bebas Neue', Impact, sans-serif"; cx.textBaseline = "middle"; cx.textAlign = "left";
    cx.fillStyle = "#ffd166"; cx.fillText(`MISIÓN ${mi + 1}/5 · ${M.t.toUpperCase()}`, 14, H - 22);
    cx.fillStyle = "#fff"; cx.fillText(M.tipo === "duelo" ? `RONDA ${Math.min(duelo ? duelo.ronda + 1 : 1, M.meta)}/${M.meta}` : `BOTELLAS ${rotas}/${M.meta}`, 300, H - 22);
    if (M.tiempo) { const q = jugando ? Math.max(0, Math.ceil((tFin - now) / 1000)) : M.tiempo; cx.fillStyle = q <= 5 ? "#ff5a5a" : "#fff"; cx.fillText(`⏱ ${q}s`, 450, H - 22); }
    cx.fillStyle = "#ff3d6b"; cx.fillText("❤".repeat(Math.max(0, vidas)), 530, H - 22);
    cx.fillStyle = "#3de0ff"; cx.fillText(`${pts} PTS${combo > 1 ? " · x" + combo : ""}`, 660, H - 22);
    for (let i = 0; i < 8; i++) { const x = W - 22 - i * 13, on = i < balas && !recargando; cx.fillStyle = on ? "#d4a017" : "rgba(255,255,255,.15)"; cx.fillRect(x - 3, H - 30, 6, 16);
      cx.fillStyle = on ? "#a8641a" : "rgba(255,255,255,.1)"; cx.beginPath(); cx.arc(x, H - 30, 3, Math.PI, 0); cx.fill(); }
    if (recargando) { cx.textAlign = "right"; cx.fillStyle = "#ffd166"; cx.fillText("RECARGANDO…", W - 14, H - 62); }
    if (lento > 0) { cx.fillStyle = "rgba(80,140,255,.12)"; cx.fillRect(0, 0, W, H - 44); }
    if (!jugando) { cx.fillStyle = "rgba(5,3,12,.62)"; cx.fillRect(0, 0, W, H - 44);
      const sigM = estado === "superada" ? MIS[mi + 1] : M, t = estado === "fin" ? "FIN DE LA PARTIDA" : estado === "superada" ? "¡MISIÓN SUPERADA!" : `MISIÓN ${mi + 1} · ${M.t.toUpperCase()}`;
      const sub = estado === "fin" ? `${pts} puntos · pulsa «Jugar otra vez»` : estado === "superada" ? `Siguiente: ${sigM.t}. ${sigM.txt}` : M.txt;
      cx.textAlign = "center"; cx.font = "54px 'Bebas Neue', Impact, sans-serif"; cx.shadowColor = "#ff3d8b"; cx.shadowBlur = 24; cx.fillStyle = "#fff"; cx.fillText(t, W / 2, H / 2 - 50); cx.shadowBlur = 0;
      cx.font = "19px system-ui, sans-serif"; cx.fillStyle = "#ffd1e4"; const pal = sub.split(" "); let l = "", yy = H / 2 + 6;
      pal.forEach(p => { if (cx.measureText(l + p).width > 640) { cx.fillText(l, W / 2, yy); l = ""; yy += 26; } l += p + " "; }); cx.fillText(l, W / 2, yy);
      cx.font = "22px 'Bebas Neue', Impact, sans-serif"; cx.fillStyle = "#ffd166"; cx.fillText("PULSA EL BOTÓN DE ARRIBA PARA EMPEZAR", W / 2, yy + 44); }
    cx.restore(); };
  const bucle = now => { if (!document.body.contains(cv)) return;
    const dt = Math.min(2.5, (now - (ultimoTs || now)) / 16.7); ultimoTs = now; const k = dt * (lento > 0 ? .35 : 1);
    if (jugando) actualiza(now, k); fisica(k);
    cx.save(); if (temblor > .3) { cx.translate((Math.random() - .5) * temblor, (Math.random() - .5) * temblor); temblor *= .85; }
    if (fondoC) cx.drawImage(fondoC, 0, 0); else { cx.fillStyle = "#1a0f2e"; cx.fillRect(0, 0, W, H); }
    decorado(now);
    agujeros.forEach(a => { cx.fillStyle = "rgba(255,220,170,.35)"; cx.beginPath(); cx.arc(a.x, a.y, 5.5, 0, 7); cx.fill(); cx.fillStyle = "#120a05"; cx.beginPath(); cx.arc(a.x, a.y, 3, 0, 7); cx.fill(); });
    bot.forEach(b => botella(b, now)); efectos(); cx.restore();
    arma(); miraDibuja(); hud(now); retro *= .8;
    anima = requestAnimationFrame(bucle); };
  $("#bo-empezar").onclick = () => { audioCtx(); if (jugando) return;
    if (estado === "superada") cargaMision(mi + 1); else { pts = 0; vidas = 5; combo = 1; racha = 0; cargaMision(0); }
    estado = "jugando"; jugando = true; const now = performance.now(); sig = now + 600; tFin = now + M.tiempo * 1000; if (M.tipo === "duelo") iniciaDuelo(now);
    $("#bo-empezar").textContent = "⏸ En juego…"; };
  const posicion = e => { const b = cv.getBoundingClientRect(), q = e.touches ? e.touches[0] : e; mx = (q.clientX - b.left) * W / b.width; my = (q.clientY - b.top) * H / b.height; };
  cv.addEventListener("mousemove", posicion); cv.addEventListener("touchmove", e => { e.preventDefault(); posicion(e); }, {passive: false});
  cv.addEventListener("mousedown", e => { if (e.button === 2) return recarga(); posicion(e); dispara(); });
  cv.addEventListener("touchstart", e => { e.preventDefault(); posicion(e); dispara(); }, {passive: false});
  cv.addEventListener("contextmenu", e => e.preventDefault());
  document.addEventListener("keydown", function kk(e){ if (!document.body.contains(cv)) return document.removeEventListener("keydown", kk); if (e.key === "r" || e.key === "R") recarga(); });
  cargaMision(0); $("#bo-info").textContent = "5 misiones distintas por Vice City · Pulsa «Empezar»"; cancelAnimationFrame(anima); requestAnimationFrame(bucle);
}

/* ---------- MINIGOLF DE LEONIDA (2-12-2026, Wolf: «añadir también un minijuego de golf») ----------
   9 hoyos dibujados por nosotros, cada uno en una zona: arena, agua, muros de neón, un caimán que cruza el pantano,
   impulsores y setas que rebotan. Arrastra hacia atrás desde cualquier sitio para apuntar y suelta para golpear.
   Se guarda tu mejor tarjeta en este navegador (golf_mejor). */
function golf(){
  const W = 960, H = 540, R = 8, B = 26;
  const HOYOS = [
    {n: "Ocean Beach", par: 2, s: [120, 270], h: [840, 270], arena: [[420, 190, 120, 160]]},
    {n: "El muelle", par: 3, s: [110, 450], h: [850, 90], muros: [[300, B, 30, 330], [600, 180, 30, 360 - B]]},
    {n: "Little Cuba", par: 3, s: [100, 270], h: [860, 270], muros: [[465, B, 30, 175 - B], [465, 345, 30, 195 - B]], mov: [{x: 465, y: 200, w: 30, h: 70, ej: "y", a: 38, v: 1.6}]},
    {n: "Los cayos", par: 3, s: [100, 420], h: [860, 100], agua: [[250, B, 200, 205 - B], [250, 310, 200, 230 - B], [560, 150, 180, 250]]},
    {n: "Pantano de Grassrivers", par: 4, s: [100, 100], h: [860, 440], agua: [[200, 205, 560, 130]], mov: [{x: 400, y: 380, w: 120, h: 34, ej: "x", a: 260, v: .9, caiman: 1}, {x: 450, y: 125, w: 120, h: 34, ej: "x", a: 240, v: 1.2, caiman: 1}]},
    {n: "Puerto de Vice City", par: 3, s: [100, 460], h: [860, 460], muros: [[300, 200, 360, 340 - B]], imp: [[330, 50, 300, 110, 1, 0]]},
    {n: "Ambrosia", par: 5, s: [100, 460], h: [880, 460], muros: [[200, B, 30, 410 - B], [400, 130, 30, 410 - B], [600, B, 30, 410 - B], [790, 130, 30, 410 - B]]},
    {n: "Port Gellhorn", par: 3, s: [100, 270], h: [860, 270], setas: [[350, 190, 26], [350, 350, 26], [540, 270, 30], [700, 160, 26], [700, 380, 26]]},
    {n: "Mount Kalaga", par: 4, s: [100, 470], h: [480, 90], agua: [[290, 250, 380, 80]], arena: [[380, 140, 200, 30]], mov: [{x: 420, y: 395, w: 120, h: 26, ej: "x", a: 300, v: 1.1}]}];
  const mejor = () => { try { return +localStorage.getItem("golf_mejor") || 0; } catch(e){ return 0; } };
  caja.innerHTML = `<div class="mj-barra"><span class="mj-info" id="go-info"></span><button class="btn sec" id="go-otra">↺ Empezar de nuevo</button></div>
    <div class="go-marco"><aside class="go-lado" id="go-lado"><div class="go-avatar"><video id="go-swing" muted playsinline preload="auto" aria-hidden="true"></video></div><b class="go-nombre" id="go-nombre">—</b><div class="go-datos"><span>Hoyo<b id="go-d-h">1/9</b></span><span>Par<b id="go-d-p">2</b></span><span>Golpes<b id="go-d-g">0</b></span><span>Total<b id="go-d-t">0</b></span></div><small class="go-zona" id="go-d-z"></small><small class="go-mejor" id="go-d-m"></small></aside><div class="go-campo"><canvas id="go-c" width="960" height="600" class="bo-c" style="cursor:crosshair;touch-action:none;aspect-ratio:960/600"></canvas></div></div>
    <p class="nota">⛳ Arrastra hacia atrás (desde cualquier sitio) y suelta para golpear: cuanto más estiras, más fuerte. 🟨 La arena frena · 🌊 Al agua: +1 golpe y vuelves · 🐊 Cuidado con el caimán · ⏩ Los impulsores te empujan · 🍄 Las setas rebotan fuerte.</p>
    <div id="go-tarjeta"></div>`;
  // (3-12, Wolf: «aún más realista, como si estuvieras jugando ahí») el campo se pinta en un lienzo «mundo» visto desde arriba
  // y se proyecta en PERSPECTIVA 3D sobre el lienzo visible, con el horizonte de Vice City al fondo
  const cv = $("#go-c"), vc = cv.getContext("2d"), mundo = document.createElement("canvas"); mundo.width = W; mundo.height = H;
  const cx = mundo.getContext("2d"), VW = 960, VH = 600, HOR = 150, ST = .5;
  const proj = (x, y) => { const t = Math.max(0, Math.min(1, y / H)), sc = 1 / (1 / ST - t * (1 / ST - 1)), v = (sc - ST) / (1 - ST); return {x: VW / 2 + (x - W / 2) * sc, y: HOR + v * (VH - HOR), s: sc}; };
  const desproj = (X, Y) => { const v = Math.max(0, Math.min(1, (Y - HOR) / (VH - HOR))), sc = ST + (1 - ST) * v, t = (1 / ST - 1 / sc) / (1 / ST - 1); return {x: W / 2 + (X - VW / 2) / sc, y: t * H}; };
  const cielo = new Image(); cielo.src = "img/portada_vice_city_real.jpg";
  let hi = 0, Ho, bx, by, vx = 0, vy = 0, ux, uy, golpes = 0, tarjeta = [], arr = null, mx = 0, my = 0, t0 = performance.now(), anima = 0, ultimoTs = 0,
      aviso = "", avisoT = 0, metida = 0, fin = false, ondas = [], pj = null, retrato = () => {};
  const carga = i => { hi = i; Ho = HOYOS[i]; [bx, by] = Ho.s; ux = bx; uy = by; vx = vy = 0; golpes = 0; metida = 0; ondas = []; tex = null; rastro = []; parts = [];
    di(`Hoyo ${i + 1} · ${Ho.n} · Par ${Ho.par}`); info(); };
  const di = (t, s = 2.2) => { aviso = t; avisoT = performance.now() + s * 1000; };
  const total = () => tarjeta.reduce((a, b) => a + b, 0), parT = () => HOYOS.slice(0, tarjeta.length).reduce((a, h) => a + h.par, 0);
  const info = () => { const d = total() - parT(); $("#go-info").textContent = `Hoyo ${hi + 1}/9 · Golpes ${golpes} · Total ${total()} (${d > 0 ? "+" + d : d === 0 ? "par" : d})${mejor() ? " · Tu mejor: " + mejor() : ""}`;
    const pon = (id, v) => { const e = $(id); if (e) e.textContent = v; }; pon("#go-d-h", `${hi + 1}/9`); pon("#go-d-p", Ho ? Ho.par : "-"); pon("#go-d-g", golpes);
    pon("#go-d-t", `${total()} (${d > 0 ? "+" + d : d === 0 ? "par" : d})`); pon("#go-d-z", Ho ? "📍 " + Ho.n : ""); pon("#go-d-m", mejor() ? "🏆 Tu mejor: " + mejor() + " golpes" : ""); };
  const movPos = (m, t) => { const o = Math.sin(t / 1000 * m.v) * m.a / 2; return {x: m.x + (m.ej === "x" ? o : 0), y: m.y + (m.ej === "y" ? o : 0), w: m.w, h: m.h}; };
  const dentro = (r, x, y) => x > r[0] && x < r[0] + r[2] && y > r[1] && y < r[1] + r[3];
  const parado = () => Math.hypot(vx, vy) < .08 && !metida;
  const choca = (r, e, t) => { const px = Math.max(r.x, Math.min(bx, r.x + r.w)), py = Math.max(r.y, Math.min(by, r.y + r.h)); let dx = bx - px, dy = by - py, d = Math.hypot(dx, dy);
    if (d >= R) return false;
    if (d === 0) { const iz = bx - r.x, de = r.x + r.w - bx, ar = by - r.y, ab = r.y + r.h - by, m = Math.min(iz, de, ar, ab);
      dx = m === iz ? -1 : m === de ? 1 : 0; dy = m === ar ? -1 : m === ab ? 1 : 0; d = 0; bx += dx * (m + R); by += dy * (m + R); }
    else { dx /= d; dy /= d; bx += dx * (R - d); by += dy * (R - d); }
    const vn = vx * dx + vy * dy; if (vn < 0) { vx -= (1 + e) * vn * dx; vy -= (1 + e) * vn * dy; if (-vn > 1.2 && !mudo) { RUIDO(.04, "bandpass", 900, 2, Math.min(.25, -vn * .03)); if (-vn > 4) chispas(bx - dx * R, by - dy * R, 5, "rgba(230,200,160,.9)", 1.6, 18); } }
    return true; };
  const fisica = (k, now) => {
    if (metida) return;
    const pasos = 4;
    for (let p = 0; p < pasos; p++) {
      bx += vx * k / pasos; by += vy * k / pasos;
      [[0, 0, W, B], [0, H - B, W, B], [0, 0, B, H], [W - B, 0, B, H]].concat(Ho.muros || []).forEach(m => choca({x: m[0], y: m[1], w: m[2], h: m[3]}, .75));
      (Ho.mov || []).forEach(m => { if (choca(movPos(m, now), .9) && m.caiman) { TONO(110, .25, "sawtooth", .08); di("🐊 ¡El caimán te ha dado un coletazo!", 1.4); } });
      (Ho.setas || []).forEach(s => { const dx = bx - s[0], dy = by - s[1], d = Math.hypot(dx, dy); if (d < s[2] + R && d > 0) {
        const nx = dx / d, ny = dy / d; bx = s[0] + nx * (s[2] + R); by = s[1] + ny * (s[2] + R); const vn = vx * nx + vy * ny;
        if (vn < 0) { vx -= 2.3 * vn * nx; vy -= 2.3 * vn * ny; TONO(660, .12, "triangle", .07, 0, 990); ondas.push({x: s[0], y: s[1], r: s[2], a: 1}); } } });
    }
    let roce = .983; if ((Ho.arena || []).some(a => dentro(a, bx, by))) roce = .93;
    (Ho.imp || []).forEach(m => { if (dentro(m, bx, by)) { vx += m[4] * .55 * k; vy += m[5] * .55 * k; } });
    vx *= Math.pow(roce, k); vy *= Math.pow(roce, k);
    const sp = Math.hypot(vx, vy); if (sp < .08) vx = vy = 0;
    // el hoyo atrae un poco y se traga la bola si no va muy rápida
    const dx = Ho.h[0] - bx, dy = Ho.h[1] - by, d = Math.hypot(dx, dy);
    if (d < 24 && sp < 11) { vx += dx / d * .35 * k; vy += dy / d * .35 * k; }
    if (d < 11 && sp < 8.5) { metida = now; vx = vy = 0; ["#ff4fa3", "#ffd166", "#00f0ff", "#b47cff"].forEach(c => chispas(Ho.h[0], Ho.h[1] - 20, 14, c, 4.5, 55)); TONO(520, .12, "sine", .1); TONO(780, .25, "sine", .08, .12); aplausos();
      const s = golpes - Ho.par; di(golpes === 1 ? "¡HOYO EN UNO! 🐺🔥" : s <= -2 ? "¡EAGLE!" : s === -1 ? "¡BIRDIE!" : s === 0 ? "Par. ¡Bien jugado!" : s === 1 ? "Bogey" : `+${s}`, 2); }
    if ((Ho.agua || []).some(a => dentro(a, bx, by))) { RUIDO(.4, "lowpass", 600, 1, .3); ondas.push({x: bx, y: by, r: 6, a: 1, agua: 1}); chispas(bx, by, 26, "rgba(200,240,255,.95)", 3.5, 34);
      golpes++; [bx, by] = [ux, uy]; vx = vy = 0; di("🌊 ¡Al agua! +1 golpe", 1.6); info(); }
  };
  const siguiente = now => { tarjeta.push(golpes); if (hi < 8) carga(hi + 1); else terminar(); };
  const terminar = () => { fin = true; const t = total(), m = mejor(); if (!m || t < m) { try { localStorage.setItem("golf_mejor", t); } catch(e){} }
    const d = t - parT();
    $("#go-tarjeta").innerHTML = `<div class="mj-final"><b>⛳ Tarjeta final: ${t} golpes (${d > 0 ? "+" + d : d === 0 ? "al par" : d})${!m || t < m ? " · ¡NUEVO RÉCORD!" : ""}</b>
      <table style="margin:10px auto;border-collapse:collapse;font-size:.9rem">${["Hoyo", "Par", "Golpes"].map((f, j) => `<tr><th style="padding:4px 8px;text-align:left">${f}</th>${HOYOS.map((h, i) => `<td style="padding:4px 7px;text-align:center;${j === 2 ? `color:${tarjeta[i] < h.par ? "#7CFC9A" : tarjeta[i] > h.par ? "#ff8fa3" : "#fff"}` : ""}">${j === 0 ? i + 1 : j === 1 ? h.par : tarjeta[i]}</td>`).join("")}</tr>`).join("")}</table>
      <a class="btn sec" target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text=${encodeURIComponent(`He hecho ${t} golpes en el minigolf de Leonida de WolfStreet97 ⛳🐺 ¿Me superas?`)}&url=${encodeURIComponent("https://wolfstreet97-gta.pages.dev/#minijuegos")}">Compartir</a></div>`;
    info(); };

  // ---- dibujo REALISTA (v2, 2-12-2026, Wolf: «más moderno y realista»)
  // El campo se pinta UNA vez por hoyo en una textura (césped con franjas de corte, arena con grano, agua con orilla,
  // barandillas de madera con sombra, sombras de palmeras y luz de atardecer); en cada fotograma solo se dibuja lo que se mueve.
  const rr = (x, y, w, h, r, c = cx) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
  let tex = null, rastro = [], parts = [], mudo = false;
  const BORDES = () => [[0, 0, W, B], [0, H - B, W, B], [0, 0, B, H], [W - B, 0, B, H]];
  const textura = () => {
    const c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d");
    // césped: ruido por píxel, franjas diagonales de corte y «rough» más oscuro junto a las barandillas
    const img = g.createImageData(W, H), d = img.data;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4, fr = Math.floor((x * .8 + y) / 64) % 2 ? 1.07 : .95, bord = Math.min(x - B, y - B, W - B - x, H - B - y);
      const rough = bord < 16 ? .82 + bord / 16 * .18 : 1, n = (.9 + Math.random() * .2) * fr * rough;
      d[i] = 40 * n; d[i + 1] = 132 * n; d[i + 2] = 50 * n; d[i + 3] = 255; }
    g.putImageData(img, 0, 0);
    for (let k = 0; k < 9000; k++) { const x = Math.random() * W, y = Math.random() * H, a = -1.2 + Math.random() * .5; g.strokeStyle = Math.random() < .5 ? "rgba(150,220,110,.18)" : "rgba(10,50,15,.2)"; g.lineWidth = 1;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 3, y + Math.sin(a) * 3); g.stroke(); }
    // sombras de palmeras (luz que entra entre las hojas)
    const palma = (px, py, s) => { g.save(); g.translate(px, py); g.fillStyle = "rgba(0,25,10,.22)"; g.filter = "blur(5px)";
      for (let k = 0; k < 9; k++) { g.save(); g.rotate(k / 9 * 6.283 + .3); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(s * .5, -s * .16, s, 0); g.quadraticCurveTo(s * .5, s * .12, 0, 0); g.fill(); g.restore(); }
      g.filter = "none"; g.restore(); };
    palma(W - 40, 60, 130); palma(60, H - 50, 110); palma(W * .55, H + 10, 90);
    // arena (búnker) con grano, borde y rastrillado
    (Ho.arena || []).forEach(a => { g.save(); rr(a[0], a[1], a[2], a[3], 26, g); g.clip();
      g.fillStyle = "#e2c98f"; g.fillRect(a[0], a[1], a[2], a[3]);
      for (let k = 0; k < a[2] * a[3] / 6; k++) { g.fillStyle = Math.random() < .5 ? "rgba(255,245,215,.55)" : "rgba(150,115,55,.35)"; g.fillRect(a[0] + Math.random() * a[2], a[1] + Math.random() * a[3], 1.3, 1.3); }
      g.strokeStyle = "rgba(140,105,50,.22)"; g.lineWidth = 1.2; for (let y = a[1] + 8; y < a[1] + a[3]; y += 7) { g.beginPath(); for (let x = a[0]; x <= a[0] + a[2]; x += 6) g.lineTo(x, y + Math.sin(x * .04) * 3); g.stroke(); }
      g.lineWidth = 10; g.strokeStyle = "rgba(90,60,20,.35)"; g.filter = "blur(4px)"; rr(a[0], a[1], a[2], a[3], 26, g); g.stroke(); g.filter = "none"; g.restore();
      g.strokeStyle = "rgba(30,70,20,.6)"; g.lineWidth = 2; rr(a[0], a[1], a[2], a[3], 26, g); g.stroke(); });
    // agua: fondo profundo, orilla oscura y espuma
    (Ho.agua || []).forEach(a => { g.save(); rr(a[0], a[1], a[2], a[3], 22, g); g.clip();
      const s = g.createLinearGradient(a[0], a[1], a[0] + a[2] * .3, a[1] + a[3]); s.addColorStop(0, "#2aa8c9"); s.addColorStop(.6, "#0e6f98"); s.addColorStop(1, "#08486e"); g.fillStyle = s; g.fillRect(a[0], a[1], a[2], a[3]);
      g.lineWidth = 16; g.strokeStyle = "rgba(4,30,40,.55)"; g.filter = "blur(7px)"; rr(a[0], a[1], a[2], a[3], 22, g); g.stroke(); g.filter = "none"; g.restore();
      g.strokeStyle = "rgba(235,250,255,.7)"; g.lineWidth = 2.5; rr(a[0] + 1, a[1] + 1, a[2] - 2, a[3] - 2, 21, g); g.stroke();
      g.strokeStyle = "rgba(60,45,20,.55)"; g.lineWidth = 3; rr(a[0] - 2, a[1] - 2, a[2] + 4, a[3] + 4, 24, g); g.stroke(); });
    // impulsores: alfombra de goma con flechas de led
    (Ho.imp || []).forEach(m => { rr(m[0], m[1], m[2], m[3], 12, g); g.fillStyle = "#1c1f26"; g.fill(); g.strokeStyle = "rgba(0,240,255,.8)"; g.lineWidth = 2; g.shadowColor = "#00f0ff"; g.shadowBlur = 14; g.stroke(); g.shadowBlur = 0; });
    // sombras proyectadas (luz del atardecer desde arriba a la izquierda) y barandillas de madera
    const sombras = BORDES().concat(Ho.muros || []);
    g.fillStyle = "rgba(0,0,0,.42)"; g.filter = "blur(6px)"; sombras.forEach(m => g.fillRect(m[0] + 9, m[1] + 9, m[2], m[3])); g.filter = "none";
    const madera = (x, y, w, h, led) => { const hor = w >= h, s = hor ? g.createLinearGradient(0, y, 0, y + h) : g.createLinearGradient(x, 0, x + w, 0);
      s.addColorStop(0, "#c89463"); s.addColorStop(.2, "#9c6a3f"); s.addColorStop(.8, "#7a4e2b"); s.addColorStop(1, "#4b2d16"); g.fillStyle = s; g.fillRect(x, y, w, h);
      g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.strokeStyle = "rgba(50,25,8,.35)"; g.lineWidth = 1;
      for (let k = 0; k < (hor ? h : w) / 3; k++) { g.beginPath(); if (hor) { const yy = y + Math.random() * h; g.moveTo(x, yy); for (let xx = x; xx <= x + w; xx += 30) g.lineTo(xx, yy + Math.sin(xx * .03 + k) * 1.2); }
        else { const xx = x + Math.random() * w; g.moveTo(xx, y); for (let yy = y; yy <= y + h; yy += 30) g.lineTo(xx + Math.sin(yy * .03 + k) * 1.2, yy); } g.stroke(); }
      g.restore(); g.fillStyle = "rgba(255,235,200,.35)"; hor ? g.fillRect(x, y, w, 2) : g.fillRect(x, y, 2, h);
      if (led) { g.strokeStyle = led; g.lineWidth = 2; g.shadowColor = led; g.shadowBlur = 10; g.strokeRect(x + 1, y + 1, w - 2, h - 2); g.shadowBlur = 0; } };
    // volumen 3D: cara lateral de cada muro, más oscura, abajo y a la derecha
    const lado = (x, y, w, h) => { const g1 = g.createLinearGradient(0, y + h, 0, y + h + 8); g1.addColorStop(0, "#3a2210"); g1.addColorStop(1, "#1c0f06"); g.fillStyle = g1; g.fillRect(x + 3, y + h, w, 8);
      const g2 = g.createLinearGradient(x + w, 0, x + w + 8, 0); g2.addColorStop(0, "#40260f"); g2.addColorStop(1, "#1c0f06"); g.fillStyle = g2; g.fillRect(x + w, y + 3, 8, h + 5); };
    (Ho.muros || []).forEach(m => lado(...m));
    BORDES().forEach(m => madera(...m, "rgba(255,79,163,.55)")); (Ho.muros || []).forEach(m => madera(...m));
    // hoyo: copa con profundidad y aro blanco
    const [hx, hy] = Ho.h, cup = g.createRadialGradient(hx - 3, hy - 4, 1, hx, hy, 12); cup.addColorStop(0, "#000"); cup.addColorStop(.75, "#111"); cup.addColorStop(1, "#3a3a3a");
    g.fillStyle = "rgba(0,0,0,.3)"; g.beginPath(); g.arc(hx + 1, hy + 2, 15, 0, 7); g.fill();
    g.fillStyle = cup; g.beginPath(); g.arc(hx, hy, 11.5, 0, 7); g.fill(); g.strokeStyle = "#f2f2f2"; g.lineWidth = 2.2; g.beginPath(); g.arc(hx, hy, 11.5, 3.6, 6.1); g.stroke();
    // luz cálida de atardecer y viñeta
    const sol = g.createLinearGradient(0, 0, W, H); sol.addColorStop(0, "rgba(255,190,120,.16)"); sol.addColorStop(.6, "rgba(255,120,170,.05)"); sol.addColorStop(1, "rgba(60,40,140,.14)"); g.fillStyle = sol; g.fillRect(0, 0, W, H);
    const vi = g.createRadialGradient(W / 2, H / 2, H * .45, W / 2, H / 2, W * .72); vi.addColorStop(0, "rgba(0,0,0,0)"); vi.addColorStop(1, "rgba(0,0,0,.38)"); g.fillStyle = vi; g.fillRect(0, 0, W, H);
    tex = c; };
  const chispas = (x, y, n, col, v = 2.5, vida = 30) => { for (let k = 0; k < n; k++) { const a = Math.random() * 6.283, s = Math.random() * v; parts.push({x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - .4, t: vida, t0: vida, col, r: 1 + Math.random() * 1.6}); } };
  const campo = now => {
    if (!tex) textura(); cx.drawImage(tex, 0, 0);
    // reflejos que se mueven en el agua
    (Ho.agua || []).forEach(a => { cx.save(); rr(a[0], a[1], a[2], a[3], 22); cx.clip(); cx.globalCompositeOperation = "lighter";
      for (let k = 0; k < 9; k++) { const y = a[1] + ((k * 37 + now / 40) % a[3]), x = a[0] + ((k * 83 + now / 25) % (a[2] + 120)) - 60;
        cx.strokeStyle = "rgba(170,235,255,.16)"; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(x, y); cx.quadraticCurveTo(x + 22, y - 3 + Math.sin(now / 300 + k) * 2, x + 46, y); cx.stroke(); }
      const br = cx.createLinearGradient(a[0], a[1], a[0] + a[2], a[1] + a[3]); const f = (Math.sin(now / 1500) + 1) / 2; br.addColorStop(Math.max(0, f - .15), "rgba(255,255,255,0)"); br.addColorStop(f, "rgba(255,210,230,.12)"); br.addColorStop(Math.min(1, f + .15), "rgba(255,255,255,0)");
      cx.fillStyle = br; cx.fillRect(a[0], a[1], a[2], a[3]); cx.restore(); });
    (Ho.imp || []).forEach(m => { const off = (now / 10) % 46; cx.save(); rr(m[0], m[1], m[2], m[3], 12); cx.clip(); cx.shadowColor = "#00f0ff"; cx.shadowBlur = 12;
      for (let x = m[0] - 46 + off; x < m[0] + m[2]; x += 46) { const al = .35 + .65 * ((x - m[0]) / m[2]); cx.fillStyle = `rgba(0,240,255,${Math.max(.15, al)})`; cx.beginPath(); cx.moveTo(x, m[1] + m[3] / 2 - 15); cx.lineTo(x + 18, m[1] + m[3] / 2); cx.lineTo(x, m[1] + m[3] / 2 + 15); cx.lineTo(x + 7, m[1] + m[3] / 2); cx.closePath(); cx.fill(); }
      cx.restore(); });
    // setas: topes cromados con aro de goma y luz
    (Ho.setas || []).forEach(s => { cx.fillStyle = "rgba(0,0,0,.4)"; cx.beginPath(); cx.ellipse(s[0] + 7, s[1] + 8, s[2], s[2] * .85, 0, 0, 7); cx.fill();
      cx.fillStyle = "#1b1b1f"; cx.beginPath(); cx.arc(s[0], s[1], s[2], 0, 7); cx.fill();
      const g2 = cx.createRadialGradient(s[0] - s[2] * .35, s[1] - s[2] * .4, 1, s[0], s[1], s[2] * .82); g2.addColorStop(0, "#ffffff"); g2.addColorStop(.25, "#d9d9e6"); g2.addColorStop(.7, "#7b7b8f"); g2.addColorStop(1, "#2c2c38");
      cx.fillStyle = g2; cx.beginPath(); cx.arc(s[0], s[1], s[2] * .8, 0, 7); cx.fill();
      const on = ondas.some(o => !o.agua && o.x === s[0] && o.y === s[1] && o.a > .5); cx.strokeStyle = on ? "#ff7df2" : "rgba(193,59,255,.8)"; cx.lineWidth = 3; cx.shadowColor = "#c13bff"; cx.shadowBlur = on ? 24 : 10;
      cx.beginPath(); cx.arc(s[0], s[1], s[2] - 1.5, 0, 7); cx.stroke(); cx.shadowBlur = 0; });
    // bandera con mástil, sombra en el césped y tela que ondea
    const [hx, hy] = Ho.h;
    if (false) { // (3-12) la bandera se dibuja de pie en la vista 3D
      const mg = cx.createLinearGradient(hx - 2, 0, hx + 2, 0); mg.addColorStop(0, "#9a9a9a"); mg.addColorStop(.5, "#fff"); mg.addColorStop(1, "#777"); cx.strokeStyle = mg; cx.lineWidth = 3.2; cx.beginPath(); cx.moveTo(hx, hy); cx.lineTo(hx, hy - 64); cx.stroke();
      const t = now / 180; cx.beginPath(); cx.moveTo(hx, hy - 64);
      for (let k = 0; k <= 10; k++) { const x = hx + k * 3.6, y = hy - 64 + Math.sin(t + k * .6) * k * .35; cx.lineTo(x, y); }
      for (let k = 10; k >= 0; k--) { const x = hx + k * 3.6, y = hy - 44 + Math.sin(t + k * .6) * k * .35; cx.lineTo(x, y - k * .6); } cx.closePath();
      const fg = cx.createLinearGradient(hx, 0, hx + 36, 0); fg.addColorStop(0, "#ff3d8b"); fg.addColorStop(1, "#b47cff"); cx.fillStyle = fg; cx.fill();
      cx.fillStyle = "#fff"; cx.font = "bold 13px 'Bebas Neue', Impact, sans-serif"; cx.textAlign = "center"; cx.fillText(hi + 1, hx + 15, hy - 50); }
    // obstáculos que se mueven: barra de neón o caimán realista
    (Ho.mov || []).forEach(m => { const p = movPos(m, now);
      cx.fillStyle = "rgba(0,0,0,.35)"; cx.filter = "blur(4px)"; rr(p.x + 7, p.y + 8, p.w, p.h, 10); cx.fill(); cx.filter = "none";
      if (m.caiman) { const dir = Math.cos(now / 1000 * m.v) >= 0 ? 1 : -1, ond = Math.sin(now / 160); cx.save(); cx.translate(p.x + p.w / 2, p.y + p.h / 2); cx.scale(dir, 1);
        const cg = cx.createLinearGradient(0, -p.h / 2, 0, p.h / 2); cg.addColorStop(0, "#5d7a3a"); cg.addColorStop(.5, "#3d5524"); cg.addColorStop(1, "#22331a");
        cx.fillStyle = cg; cx.beginPath(); cx.moveTo(-p.w / 2 - 26, ond * 4); cx.quadraticCurveTo(-p.w / 2 + 10, -p.h / 2 + 2, 0, -p.h / 2 + 1); cx.quadraticCurveTo(p.w / 2 - 12, -p.h / 2 + 4, p.w / 2 + 14, -2);
        cx.lineTo(p.w / 2 + 14, 2); cx.quadraticCurveTo(p.w / 2 - 12, p.h / 2 - 4, 0, p.h / 2 - 1); cx.quadraticCurveTo(-p.w / 2 + 10, p.h / 2 - 2, -p.w / 2 - 26, ond * 4); cx.fill();
        cx.fillStyle = "rgba(20,35,12,.8)"; for (let i = -44; i < 26; i += 8) { cx.beginPath(); cx.ellipse(i, -2, 3, 2.2, 0, 0, 7); cx.ellipse(i + 4, 3, 3, 2.2, 0, 0, 7); cx.fill(); }
        [[-28, 1], [-4, -1], [18, 1]].forEach(([lx, s]) => { cx.fillStyle = "#2e4420"; cx.save(); cx.translate(lx, 0); cx.rotate(Math.sin(now / 120 + lx) * .4 * s);
          cx.fillRect(-3, -p.h / 2 - 6, 6, 9); cx.fillRect(-3, p.h / 2 - 3, 6, 9); cx.restore(); });
        cx.fillStyle = "#e8d36a"; cx.beginPath(); cx.arc(p.w / 2 - 6, -5, 2.6, 0, 7); cx.arc(p.w / 2 - 6, 5, 2.6, 0, 7); cx.fill(); cx.fillStyle = "#000"; cx.fillRect(p.w / 2 - 6.5, -7, 1, 4); cx.fillRect(p.w / 2 - 6.5, 3, 1, 4); cx.restore(); }
      else { const bg = cx.createLinearGradient(0, p.y, 0, p.y + p.h); bg.addColorStop(0, "#3b3f4a"); bg.addColorStop(1, "#16181e"); rr(p.x, p.y, p.w, p.h, 8); cx.fillStyle = bg; cx.fill();
        cx.strokeStyle = "#00f0ff"; cx.lineWidth = 2; cx.shadowColor = "#00f0ff"; cx.shadowBlur = 14; rr(p.x + 2, p.y + 2, p.w - 4, p.h - 4, 6); cx.stroke(); cx.shadowBlur = 0; } });
    ondas = ondas.filter(o => o.a > 0); ondas.forEach(o => { cx.strokeStyle = o.agua ? `rgba(255,255,255,${o.a})` : `rgba(255,120,255,${o.a})`; cx.lineWidth = 2; cx.beginPath(); cx.arc(o.x, o.y, o.r, 0, 7); cx.stroke(); o.r += 1.6; o.a -= .03; });
  };
  // (2-12, Wolf) al golpear, tu personaje hace el swing en la esquina (vídeo de Flow)
  let swT = 0; const swing = () => { const v = $("#go-swing"); if (!v || !v.src) return; clearTimeout(swT); try { v.currentTime = 1.8; } catch(e){} v.play().catch(() => {}); $("#go-lado").classList.add("golpe");
    swT = setTimeout(() => { $("#go-lado").classList.remove("golpe"); v.pause(); try { v.currentTime = 0.05; } catch(e){} }, 3600); };
  let giro = 0;
  const bola = now => {
    let esc = 1; if (metida) esc = Math.max(0, 1 - (now - metida) / 500);
    // partículas (briznas de hierba, arena, gotas)
    parts = parts.filter(p => p.t > 0); parts.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .08; p.vx *= .96; p.t--; cx.globalAlpha = p.t / p.t0; cx.fillStyle = p.col; cx.fillRect(p.x, p.y, p.r, p.r); }); cx.globalAlpha = 1;
    if (esc <= 0) return;
    const sp = Math.hypot(vx, vy); giro += sp * .08; return;   // la bola de verdad se dibuja en 3D (bola3d)
    if (sp > 2.5) rastro.push({x: bx, y: by, a: Math.min(.5, sp / 30)}); rastro = rastro.slice(-14);
    rastro.forEach((r, k) => { r.a *= .86; cx.fillStyle = `rgba(255,255,255,${r.a * k / rastro.length})`; cx.beginPath(); cx.arc(r.x, r.y, R * .8 * esc * k / rastro.length, 0, 7); cx.fill(); });
    const sg = cx.createRadialGradient(bx + 5, by + 6, 1, bx + 5, by + 6, R * 1.6); sg.addColorStop(0, "rgba(0,0,0,.5)"); sg.addColorStop(1, "rgba(0,0,0,0)"); cx.fillStyle = sg; cx.beginPath(); cx.arc(bx + 5, by + 6, R * 1.6 * esc, 0, 7); cx.fill();
    const g = cx.createRadialGradient(bx - 3, by - 3, .5, bx, by, R * esc); g.addColorStop(0, "#ffffff"); g.addColorStop(.55, "#f1f1f1"); g.addColorStop(1, "#9ea3ad");
    cx.fillStyle = g; cx.beginPath(); cx.arc(bx, by, R * esc, 0, 7); cx.fill();
    cx.save(); cx.beginPath(); cx.arc(bx, by, R * esc, 0, 7); cx.clip(); cx.fillStyle = "rgba(120,125,140,.35)";
    for (let k = 0; k < 10; k++) { const a = k * 2.4 + giro, rr2 = (k % 3 + 1) * R * .28 * esc; cx.beginPath(); cx.arc(bx + Math.cos(a) * rr2, by + Math.sin(a) * rr2, .9, 0, 7); cx.fill(); } cx.restore();
    cx.fillStyle = "rgba(255,255,255,.95)"; cx.beginPath(); cx.arc(bx - 2.6 * esc, by - 2.8 * esc, 1.7 * esc, 0, 7); cx.fill(); };
  // guía de tiro: simula el recorrido (con rebotes) antes de golpear
  const simula = (v0x, v0y, now) => { const s = [bx, by, vx, vy], pts = []; mudo = true; bx = s[0]; by = s[1]; vx = v0x; vy = v0y;
    for (let k = 0; k < 120 && Math.hypot(vx, vy) > .3; k++) { for (let p = 0; p < 4; p++) { bx += vx / 4; by += vy / 4;
        BORDES().concat(Ho.muros || []).forEach(m => choca({x: m[0], y: m[1], w: m[2], h: m[3]}, .75)); }
      const roce = (Ho.arena || []).some(a => dentro(a, bx, by)) ? .93 : .983; vx *= roce; vy *= roce; if (k % 3 === 0) pts.push([bx, by]);
      if ((Ho.agua || []).some(a => dentro(a, bx, by))) break; }
    [bx, by, vx, vy] = s; mudo = false; return pts; };
  const apunta = () => { if (!arr || !parado() || fin) return;
    let dx = arr.x - mx, dy = arr.y - my; const d = Math.min(160, Math.hypot(dx, dy)); if (d < 4) return; const a = Math.atan2(dy, dx), f = d / 160, col = `hsl(${120 - f * 120},95%,60%)`;
    simula(Math.cos(a) * f * 21, Math.sin(a) * f * 21).slice(0, 18).forEach((p, k, arr2) => { cx.fillStyle = `rgba(255,255,255,${.85 * (1 - k / arr2.length)})`; cx.beginPath(); cx.arc(p[0], p[1], 2.6 - k * .08, 0, 7); cx.fill(); });
    cx.strokeStyle = "rgba(0,0,0,.45)"; cx.lineWidth = 7; cx.beginPath(); cx.arc(bx, by, 20, -Math.PI / 2, -Math.PI / 2 + f * 6.283); cx.stroke();
    cx.strokeStyle = col; cx.lineWidth = 4; cx.shadowColor = col; cx.shadowBlur = 10; cx.beginPath(); cx.arc(bx, by, 20, -Math.PI / 2, -Math.PI / 2 + f * 6.283); cx.stroke(); cx.shadowBlur = 0;
    cx.fillStyle = "#fff"; cx.font = "15px 'Bebas Neue', Impact, sans-serif"; cx.textAlign = "center"; cx.fillText(Math.round(f * 100) + "%", bx, by - 28); };
  // ---- vista 3D: cielo, campo en perspectiva, muros con altura, bandera de pie y bola con volumen
  const proyecta = now => {
    const g0 = vc.createLinearGradient(0, 0, 0, HOR + 40); g0.addColorStop(0, "#2a1b4d"); g0.addColorStop(.55, "#ff7a8a"); g0.addColorStop(1, "#ffc38a"); vc.fillStyle = g0; vc.fillRect(0, 0, VW, HOR + 40);
    if (cielo.complete && cielo.naturalWidth) { const k = VW / cielo.naturalWidth; vc.globalAlpha = .9; vc.drawImage(cielo, 0, cielo.naturalHeight * .18, cielo.naturalWidth, (HOR + 30) / k, 0, 0, VW, HOR + 30); vc.globalAlpha = 1; }
    const gs = vc.createLinearGradient(0, HOR - 10, 0, VH); gs.addColorStop(0, "#1f5a2c"); gs.addColorStop(1, "#0d3318"); vc.fillStyle = gs; vc.fillRect(0, HOR - 2, VW, VH - HOR + 2);   // césped de alrededor
    for (let y = HOR; y < VH; y++) { const v = (y - HOR) / (VH - HOR), sc = ST + (1 - ST) * v, t1 = (1 / ST - 1 / sc) / (1 / ST - 1), sc2 = ST + (1 - ST) * Math.min(1, (y + 1 - HOR) / (VH - HOR)), t2 = (1 / ST - 1 / sc2) / (1 / ST - 1);
      vc.drawImage(mundo, 0, t1 * H, W, Math.max(1, (t2 - t1) * H), VW / 2 - W * sc / 2, y, W * sc, 1.6); }
    // muros con altura (de lejos a cerca)
    const muros = BORDES().concat(Ho.muros || []).map(m => ({x: m[0], y: m[1], w: m[2], h: m[3]})).concat((Ho.mov || []).filter(m => !m.caiman).map(m => movPos(m, now))).sort((a, b) => a.y - b.y);
    muros.forEach(m => { const a = proj(m.x, m.y), b = proj(m.x + m.w, m.y), c = proj(m.x + m.w, m.y + m.h), d = proj(m.x, m.y + m.h), alto = 16;
      vc.fillStyle = "#4b2d16"; vc.beginPath(); vc.moveTo(d.x, d.y); vc.lineTo(c.x, c.y); vc.lineTo(c.x, c.y - alto * c.s); vc.lineTo(d.x, d.y - alto * d.s); vc.closePath(); vc.fill();
      const gt = vc.createLinearGradient(0, a.y - alto * a.s, 0, d.y - alto * d.s); gt.addColorStop(0, "#a8774a"); gt.addColorStop(1, "#c89463"); vc.fillStyle = gt;
      vc.beginPath(); vc.moveTo(a.x, a.y - alto * a.s); vc.lineTo(b.x, b.y - alto * b.s); vc.lineTo(c.x, c.y - alto * c.s); vc.lineTo(d.x, d.y - alto * d.s); vc.closePath(); vc.fill();
      vc.strokeStyle = "rgba(255,230,190,.35)"; vc.lineWidth = 1; vc.stroke(); });
    // bandera de pie con sombra
    const [hx, hy] = Ho.h, P = proj(hx, hy);
    if (!metida) { const alto = 74 * P.s; vc.strokeStyle = "rgba(0,0,0,.3)"; vc.lineWidth = 2 * P.s; vc.beginPath(); vc.moveTo(P.x, P.y); vc.lineTo(P.x + 40 * P.s, P.y + 8 * P.s); vc.stroke();
      const mg = vc.createLinearGradient(P.x - 2, 0, P.x + 2, 0); mg.addColorStop(0, "#9a9a9a"); mg.addColorStop(.5, "#fff"); mg.addColorStop(1, "#777"); vc.strokeStyle = mg; vc.lineWidth = 3 * P.s; vc.beginPath(); vc.moveTo(P.x, P.y); vc.lineTo(P.x, P.y - alto); vc.stroke();
      const tt = now / 180; vc.beginPath(); vc.moveTo(P.x, P.y - alto); for (let k = 0; k <= 10; k++) vc.lineTo(P.x + k * 3.8 * P.s, P.y - alto + Math.sin(tt + k * .6) * k * .4 * P.s);
      for (let k = 10; k >= 0; k--) vc.lineTo(P.x + k * 3.8 * P.s, P.y - alto + 22 * P.s + Math.sin(tt + k * .6) * k * .4 * P.s - k * .6 * P.s); vc.closePath();
      const fg = vc.createLinearGradient(P.x, 0, P.x + 38 * P.s, 0); fg.addColorStop(0, "#ff3d8b"); fg.addColorStop(1, "#b47cff"); vc.fillStyle = fg; vc.fill(); }
    // bruma del horizonte y viñeta
    const gb = vc.createLinearGradient(0, HOR - 6, 0, HOR + 120); gb.addColorStop(0, "rgba(255,190,170,.55)"); gb.addColorStop(1, "rgba(255,190,170,0)"); vc.fillStyle = gb; vc.fillRect(0, HOR - 6, VW, 126);
    const vi = vc.createRadialGradient(VW / 2, VH * .62, VH * .4, VW / 2, VH * .62, VW * .75); vi.addColorStop(0, "rgba(0,0,0,0)"); vi.addColorStop(1, "rgba(0,0,0,.35)"); vc.fillStyle = vi; vc.fillRect(0, 0, VW, VH); };
  const bola3d = now => {
    let esc = 1; if (metida) esc = Math.max(0, 1 - (now - metida) / 500); if (esc <= 0) return;
    const P = proj(bx, by), r = R * 1.15 * P.s * esc;
    const sg = vc.createRadialGradient(P.x + 4 * P.s, P.y + 2 * P.s, 1, P.x + 4 * P.s, P.y + 2 * P.s, r * 1.8); sg.addColorStop(0, "rgba(0,0,0,.5)"); sg.addColorStop(1, "rgba(0,0,0,0)"); vc.fillStyle = sg; vc.beginPath(); vc.ellipse(P.x + 4 * P.s, P.y + 2 * P.s, r * 1.8, r * .9, 0, 0, 7); vc.fill();
    const cy = P.y - r * .85, g = vc.createRadialGradient(P.x - r * .35, cy - r * .4, .5, P.x, cy, r); g.addColorStop(0, "#ffffff"); g.addColorStop(.55, "#eeeeee"); g.addColorStop(1, "#9ea3ad");
    vc.fillStyle = g; vc.beginPath(); vc.arc(P.x, cy, r, 0, 7); vc.fill();
    vc.save(); vc.beginPath(); vc.arc(P.x, cy, r, 0, 7); vc.clip(); vc.fillStyle = "rgba(120,125,140,.35)";
    for (let k = 0; k < 10; k++) { const a = k * 2.4 + giro, d = (k % 3 + 1) * r * .28; vc.beginPath(); vc.arc(P.x + Math.cos(a) * d, cy + Math.sin(a) * d, Math.max(.6, r * .1), 0, 7); vc.fill(); } vc.restore();
    vc.fillStyle = "rgba(255,255,255,.95)"; vc.beginPath(); vc.arc(P.x - r * .33, cy - r * .35, r * .22, 0, 7); vc.fill(); };
  const hud = now => { const cx = vc, W = VW, H = VH;
    if (now < avisoT) { const al = Math.min(1, (avisoT - now) / 400); cx.globalAlpha = al; cx.textAlign = "center"; cx.font = "46px 'Bebas Neue', Impact, sans-serif"; cx.lineWidth = 6; cx.strokeStyle = "rgba(0,0,0,.7)";
      cx.strokeText(aviso, W / 2, 70); const g = cx.createLinearGradient(W / 2 - 200, 0, W / 2 + 200, 0); g.addColorStop(0, "#ffb347"); g.addColorStop(.5, "#ff4fa3"); g.addColorStop(1, "#b47cff"); cx.fillStyle = g; cx.fillText(aviso, W / 2, 70); cx.globalAlpha = 1; }
    if (fin && tarjeta.length < 9) { cx.fillStyle = "rgba(0,0,0,.55)"; cx.fillRect(0, 0, W, H); cx.fillStyle = "#fff"; cx.textAlign = "center"; cx.font = "58px 'Bebas Neue', Impact, sans-serif"; cx.fillText("MINIGOLF DE LEONIDA", W / 2, H / 2 - 10); cx.font = "26px 'Bebas Neue', Impact, sans-serif"; cx.fillText("9 hoyos · Elige tu personaje aquí debajo ↓", W / 2, H / 2 + 34); }
    else if (fin) { cx.fillStyle = "rgba(0,0,0,.5)"; cx.fillRect(0, 0, W, H); cx.fillStyle = "#fff"; cx.textAlign = "center"; cx.font = "54px 'Bebas Neue', Impact, sans-serif"; cx.fillText(`¡RECORRIDO TERMINADO! ${total()} GOLPES`, W / 2, H / 2); cx.font = "22px 'Bebas Neue', Impact, sans-serif"; cx.fillText("Mira tu tarjeta debajo · «Empezar de nuevo» para otra ronda", W / 2, H / 2 + 40); } };
  const bucle = now => { if (!document.body.contains(cv)) return;
    const k = Math.min(2.5, (now - (ultimoTs || now)) / 16.7); ultimoTs = now;
    if (!fin) fisica(k, now);
    if (metida && now - metida > 1600) { metida = 0; siguiente(now); }
    campo(now); bola(now); apunta(); proyecta(now); bola3d(now); hud(now);
    anima = requestAnimationFrame(bucle); };
  const pos = e => { const b = cv.getBoundingClientRect(), q = e.touches ? (e.touches[0] || e.changedTouches[0]) : e; const m = desproj((q.clientX - b.left) * VW / b.width, (q.clientY - b.top) * VH / b.height); mx = m.x; my = m.y; };
  const empieza = e => { pos(e); audioCtx(); if (parado() && !fin) arr = {x: mx, y: my}; };
  const suelta = e => { if (!arr) return; pos(e); const dx = arr.x - mx, dy = arr.y - my, d = Math.min(160, Math.hypot(dx, dy)); arr = null;
    if (d < 6 || !parado() || fin) return; const a = Math.atan2(dy, dx), f = d / 160; ux = bx; uy = by;
    vx = Math.cos(a) * f * 21; vy = Math.sin(a) * f * 21; golpes++; swing(); chispas(bx, by, 10, "#8fd16a", 2.2, 24); RUIDO(.05, "highpass", 2500, 1, .35); TONO(240, .06, "square", .04); info();
    if (golpes >= 10) { di("Máximo 10 golpes: siguiente hoyo", 1.6); setTimeout(() => { if (!metida && Ho === HOYOS[hi] && !fin) { golpes = 10; siguiente(performance.now()); } }, 1800); } };
  cv.addEventListener("mousedown", empieza); addEventListener("mousemove", pos); addEventListener("mouseup", function mu(e){ if (!document.body.contains(cv)) return removeEventListener("mouseup", mu); suelta(e); });
  cv.addEventListener("touchstart", e => { e.preventDefault(); empieza(e); }, {passive: false});
  cv.addEventListener("touchmove", e => { e.preventDefault(); pos(e); }, {passive: false});
  cv.addEventListener("touchend", e => { e.preventDefault(); suelta(e); }, {passive: false});
  // ---- elegir personaje (Wolf, 2-12: «un chico o una chica, todo con ambiente de GTA 6»)
  const PJ = {chico: {n: "Rocco", img: "img/minijuegos/golf_chico.jpg", vid: "img/minijuegos/golf_chico.mp4", col: "#00f0ff", txt: "El golfista de Ocean Beach: polo abierto, gafas de sol y swing de campeón."},
              chica: {n: "Valentina", img: "img/minijuegos/golf_chica.jpg", vid: "img/minijuegos/golf_chica.mp4", col: "#ff4fa3", txt: "La reina del club de Vice City: falda de golf, gorra y puntería letal."}};
  const fotoPJ = new Image();
  const eligePJ = () => { fin = true; caja.classList.add("go-eligiendo"); $("#go-tarjeta").innerHTML = `<div class="go-pjs"><b>Elige con quién juegas</b><div class="go-fila">${Object.entries(PJ).map(([k, p]) => `<button class="go-pj" data-k="${k}" style="--c:${p.col}"><video src="${p.vid}" poster="${p.img}" autoplay muted loop playsinline aria-label="${p.n} haciendo el swing"></video><span>${p.n}</span><small>${p.txt}</small></button>`).join("")}</div></div>`;
    document.querySelectorAll(".go-pj").forEach(b => b.onclick = () => { caja.classList.remove("go-eligiendo"); pj = PJ[b.dataset.k]; try { localStorage.setItem("golf_pj", b.dataset.k); } catch(e){} fotoPJ.src = pj.img; const sw = $("#go-swing"); sw.poster = pj.img; sw.src = pj.vid; try { sw.currentTime = 0.05; } catch(e){} $("#go-lado").style.setProperty("--c", pj.col); $("#go-nombre").textContent = pj.n;
      $("#go-tarjeta").innerHTML = ""; tarjeta = []; fin = false; carga(0); cv.scrollIntoView({behavior: "smooth", block: "center"}); }); };
  retrato = () => {}; const retratoViejo = () => { if (!pj) return; const x = B + 8, y = H - B - 96, w = 88, h = 88;
    cx.save(); rr(x, y, w, h, 14); cx.fillStyle = "rgba(10,5,20,.75)"; cx.fill(); cx.clip();
    if (fotoPJ.complete && fotoPJ.naturalWidth) { const k = Math.max(w / fotoPJ.naturalWidth, h / fotoPJ.naturalHeight); cx.drawImage(fotoPJ, x + (w - fotoPJ.naturalWidth * k) / 2, y, fotoPJ.naturalWidth * k, fotoPJ.naturalHeight * k); }
    cx.restore(); rr(x, y, w, h, 14); cx.strokeStyle = pj.col; cx.lineWidth = 3; cx.shadowColor = pj.col; cx.shadowBlur = 12; cx.stroke(); cx.shadowBlur = 0;
    cx.fillStyle = "rgba(10,5,20,.75)"; rr(x + w + 6, y + h - 28, 120, 26, 8); cx.fill(); cx.fillStyle = "#fff"; cx.font = "18px 'Bebas Neue', Impact, sans-serif"; cx.textAlign = "left"; cx.fillText(pj.n.toUpperCase(), x + w + 14, y + h - 9); };
  $("#go-otra").onclick = () => { tarjeta = []; eligePJ(); };
  cv._hoyo = i => { fin = false; carga(i); };   // para revisar cada hoyo desde la consola
  carga(0); eligePJ(); cancelAnimationFrame(anima); requestAnimationFrame(bucle);
}

/* ---------- 🎯 FRANCOTIRADOR 3D «Pilla a Trevor» (7-12-2026, Wolf; v2 el 9-12) ----------
   El juego está en francotirador.js (Three.js + modelos 3D en img/minijuegos/franco/) y solo se descarga al pulsar la pestaña. */
function franco(){
  caja.dataset.j = "franco";
  caja.innerHTML = `<div class="mj-final"><b>🎯 Cargando el francotirador 3D…</b><br><span>Preparando el puerto y a Trevor, el turista.</span></div>`;
  import("./francotirador.js?v=12261215").then(m => { if (caja.dataset.j === "franco") return m.default(caja); })
    .catch(e => { console.warn("Francotirador:", e); if (caja.dataset.j === "franco") caja.innerHTML = `<div class="mj-final"><b>😅 No se ha podido cargar el francotirador</b><br><span>Revisa tu conexión a internet y vuelve a pulsar la pestaña.</span></div>`; });
}

const JUEGOS = {puzle, sudoku, trivial, dardos, botellas, golf, franco};
// (25-11, Wolf) cada minijuego con su fondo: fotos hiperrealistas de moda de baño en Vice City (mujeres y, en uno, un hombre).
// Si un fondo aún no existe, se usa el de la playa. Por las fotos, la sección pide confirmar +18 una vez.
// (25-11, Wolf) el trivial lleva de fondo la chica del yate; la del selfie es el nivel 1 del puzle
const FONDOS = {trivial: "img/minijuegos/fondo_puzle.jpg", puzle: "img/minijuegos/fondo_crucigrama.jpg", sudoku: "img/minijuegos/fondo_sudoku.jpg", dardos: "img/minijuegos/fondo_sopa.jpg", botellas: "img/minijuegos/fondo_trivial.jpg", golf: "img/minijuegos/fondo_crucigrama.jpg", franco: "img/minijuegos/fondo_trivial.jpg"};
const ponFondo = j => { const img = new Image(); img.onload = () => caja.style.setProperty("--mj-fondo", `url('${FONDOS[j]}')`);
  img.onerror = () => caja.style.setProperty("--mj-fondo", "none"); img.src = FONDOS[j]; };
const mayor = () => { try { return localStorage.getItem("mj18") === "si"; } catch(e){ return false; } };
function puerta(seguir){
  if (mayor()) return seguir();
  caja.innerHTML = `<div class="mj-18"><b>🔞 Solo para mayores de 18 años</b><span>Los fondos de los minijuegos tienen fotos sensuales en bañador.</span>
    <button class="btn pri" id="mj-si">Tengo 18 años o más</button><button class="btn sec" id="mj-no">Salir</button></div>`;
  $("#mj-si").onclick = () => { try { localStorage.setItem("mj18", "si"); } catch(e){} seguir(); };
  $("#mj-no").onclick = () => { location.hash = "#inicio"; };
}

document.querySelectorAll("#mj-tabs button").forEach(b => b.onclick = () => {
  document.querySelectorAll("#mj-tabs button").forEach(x => x.classList.toggle("on", x === b));
  caja.dataset.j = b.dataset.j; caja.classList.remove("go-eligiendo");
  puerta(() => { ponFondo(b.dataset.j); JUEGOS[b.dataset.j](); });
});
puerta(() => { ponFondo("trivial"); trivial(); });
})();

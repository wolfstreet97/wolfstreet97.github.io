/* ===== CLUB «VANILLA WOLF» (25-11-2026) · (2-12, Wolf) ningún texto de la entrada cuenta lo que hay dentro: es sorpresa =====
   Datos en club_datos.js. Si existe el vídeo del baile (img/club/<id>_baile.mp4) se reproduce; si no, la imagen «baila» con luces y movimiento. */
(function(){
  const C = window.CLUB, caja = document.getElementById("club-escena"); if (!C || !caja) return;
  const $ = s => document.querySelector(s);
  // (2-12, Wolf: «más protegida para menores… introducir la fecha de nacimiento y verificar que no eres menor»)
  // Puerta del club con portero: fecha de nacimiento + confirmación. Vale SOLO para esta visita (sessionStorage),
  // no se desbloquea con el aviso de los minijuegos, y si sale menor de 18 la puerta queda cerrada 24 h en ese navegador.
  const mayor = () => { try { return sessionStorage.getItem("club_edad") === "ok"; } catch(e){ return false; } };
  const vetado = () => { try { return Date.now() < +(localStorage.getItem("club_no") || 0); } catch(e){ return false; } };
  // (3-12, Wolf) dos grupos: bailarinas y bailarines. Cada conjunto tiene su propio baile (20 s o más, sin bucle)
  let g = "bailarinas", b = 0, c = 0;
  const L = () => C[g] || [];
  const img = (i, k) => `img/club/${L()[i].id}_${k + 1}.jpg`;
  const baileDe = (id, k) => `img/club/${id}_${k + 1}_baile.mp4`;
  // Bailes cortos de antes (7 s, 26-11): solo mientras no esté el de 20 s de ese conjunto, y se ven UNA vez, sin bucle
  const ANTES = {candy: 1, roxy: 2, jade: 3, nala: 3, scarlett: 3};
  const hayFoto = {};          // id → true/false cuando se sabe si tiene ya sus fotos
  const MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  const edad = (d, m, a) => { const h = new Date(); let e = h.getFullYear() - a; if (h.getMonth() < m || (h.getMonth() === m && h.getDate() < d)) e--; return e; };
  function cerrada(){
    caja.innerHTML = `<div class="cl-puerta cerrada"><div class="cl-neon">VANILLA <i>Wolf</i></div><div class="cl-portero">🚫</div>
      <b>Lo siento, el Vanilla Wolf es solo para mayores de 18 años.</b><span>El portero no te deja pasar. Vuelve cuando los cumplas: mientras tanto, la manada te espera en los minijuegos y en la radio. 🐺</span></div>`;
  }
  function puerta(){
    if (vetado()) return cerrada();
    const anio = new Date().getFullYear();
    caja.innerHTML = `<div class="cl-puerta"><div class="cl-neon">VANILLA <i>Wolf</i></div>
      <div class="cl-portero">🕴️</div>
      <b>🔞 Club privado · Solo mayores de 18 años</b>
      <span>El portero te pide el carné: escribe tu fecha de nacimiento para entrar. El contenido del club es solo para adultos. Lo que hay dentro… lo descubrirás al entrar.</span>
      <form class="cl-carne" id="cl-carne" autocomplete="off">
        <label>Día<select id="cl-d" required><option value="">--</option>${Array.from({length: 31}, (_, i) => `<option>${i + 1}</option>`).join("")}</select></label>
        <label>Mes<select id="cl-m" required><option value="">--</option>${MESES.map((x, i) => `<option value="${i}">${x}</option>`).join("")}</select></label>
        <label>Año<select id="cl-a" required><option value="">----</option>${Array.from({length: 100}, (_, i) => `<option>${anio - i}</option>`).join("")}</select></label>
        <label class="cl-chk"><input type="checkbox" id="cl-ok" required> Confirmo que soy mayor de edad y que quiero ver contenido para adultos.</label>
        <button class="btn pri" type="submit">🪪 Enseñar el carné y entrar</button>
        <small id="cl-err" class="cl-err" role="alert"></small>
      </form>
      <small class="nota">No guardamos tu fecha de nacimiento: solo se comprueba en tu navegador y la entrada vale para esta visita.</small></div>`;
    $("#cl-carne").onsubmit = e => { e.preventDefault();
      const d = +$("#cl-d").value, m = $("#cl-m").value, a = +$("#cl-a").value, err = $("#cl-err");
      if (!d || m === "" || !a) { err.textContent = "Completa el día, el mes y el año."; return; }
      const f = new Date(a, +m, d); if (f.getMonth() !== +m) { err.textContent = "Esa fecha no existe. Revísala."; return; }
      if (!$("#cl-ok").checked) { err.textContent = "Marca la casilla para confirmar."; return; }
      if (edad(d, +m, a) < 18) { try { localStorage.setItem("club_no", String(Date.now() + 864e5)); } catch(e){} return cerrada(); }
      try { sessionStorage.setItem("club_edad", "ok"); } catch(e){}
      pinta(); };
  }
  function compruebaFotos(){            // quien aún no tiene fotos sale como «Muy pronto»
    [...C.bailarinas, ...(C.bailarines || [])].forEach(x => { if (x.id in hayFoto) return;
      const t = new Image(); t.onload = () => { hayFoto[x.id] = true; }; t.onerror = () => { hayFoto[x.id] = false; if (L().some(y => y.id === x.id)) pinta(); };
      t.src = `img/club/${x.id}_1.jpg`; });
  }
  function pinta(){
    const B = L()[b], chico = g === "bailarines", listo = hayFoto[B.id] !== false;
    const quien = "Pídele un baile";
    caja.innerHTML = `
      <div class="cl-grupos">${(C.bailarines ? ["bailarinas", "bailarines"] : ["bailarinas"]).map(x => `<button class="${x === g ? "on" : ""}" data-g="${x}">${x === "bailarinas" ? "💃 Bailarinas" : "😎 Los chicos"}</button>`).join("")}</div>
      <div class="cl-chicas" style="--n:${L().length}">${L().map((x, i) => `<button class="cl-chica ${i === b ? "on" : ""} ${hayFoto[x.id] === false ? "pronto" : ""}" data-i="${i}" style="background-image:url('${img(i, 0)}')"><span>${x.n}</span></button>`).join("")}</div>
      <div class="cl-escenario">
        <div class="cl-foto ${listo ? "" : "pronto"}" id="cl-foto" style="${listo ? `background-image:url('${img(b, c)}')` : ""}"><div class="cl-luces"></div><video id="cl-video" playsinline preload="auto"></video>
          <div class="cl-aviso" id="cl-aviso">${listo ? "" : `🔜 <b>${B.n}</b> llega muy pronto al Vanilla Wolf.`}</div></div>
        <div class="cl-panel">
          <h3>${B.n}</h3><p>${B.d}</p>
          <h4>${chico ? "🕶️ Elige su modelito" : "👙 Elige su conjunto"}</h4>
          <div class="cl-conjuntos">${B.conjuntos.map((t, k) => `<button class="${k === c ? "on" : ""}" data-k="${k}"><img src="${img(b, k)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'"><span>${t}</span></button>`).join("")}</div>
          ${B.h ? `<div class="cl-historia"><b>📖 Capítulo ${c + 1} de ${B.h.length}</b><p>${B.h[c]}</p></div>` : ""}
          <button class="btn pri cl-baile" id="cl-baile" ${listo ? "" : "disabled"}>${B.h ? (c + 1 < B.h.length ? "▶ Siguiente capítulo" : "⏮ Volver al principio") : "💃 " + quien}</button>
          <p class="nota">Club de fantasía · Solo para mayores de 18 años.</p>
        </div>
      </div>`;
    caja.querySelectorAll(".cl-grupos button").forEach(x => x.onclick = () => { g = x.dataset.g; b = 0; c = 0; pinta(); });
    caja.querySelectorAll(".cl-chica").forEach(x => x.onclick = () => { b = +x.dataset.i; c = 0; pinta(); });
    caja.querySelectorAll(".cl-conjuntos button").forEach(x => x.onclick = () => { c = +x.dataset.k; pinta(); });
    // (26-12) los chicos cuentan su historia, un capítulo por modelito; ellas bailan
    $("#cl-baile").onclick = B.h ? () => { c = (c + 1) % B.h.length; pinta(); if (innerWidth < 761) $("#cl-foto").scrollIntoView({behavior: "smooth", block: "nearest"}); } : baila;
  }
  // (3-12, Wolf) el baile es el del conjunto elegido, con esa misma ropa, de 20 s o más, entero y SIN bucle
  function baila(){
    const B = L()[b], foto = $("#cl-foto"), v = $("#cl-video"), boton = $("#cl-baile"), aviso = $("#cl-aviso");
    const icono = "💃", texto = "Pídele un baile";
    const fin = (msg) => { foto.classList.remove("baila", "con-video"); v.pause(); v.removeAttribute("src"); v.load();
      boton.textContent = msg ? `🔁 Otro baile` : `${icono} ${texto}`; aviso.innerHTML = msg || ""; };
    if (foto.classList.contains("baila")) return fin();
    aviso.innerHTML = ""; foto.classList.add("baila"); boton.textContent = "✋ Parar el baile";
    v.loop = false; v.muted = true;
    let intento = 0;
    const fuentes = [baileDe(B.id, c)];
    if (g === "bailarinas" && ANTES[B.id] === c) fuentes.push(`img/club/${B.id}_baile.mp4`);
    const prueba = () => { v.src = fuentes[intento]; v.load(); };
    v.onloadeddata = () => { foto.classList.add("con-video"); v.play().catch(() => {}); };
    v.onended = () => fin(`✨ ${B.n} te guiña un ojo. ¿Otro baile u otro conjunto?`);
    v.onerror = () => { if (++intento < fuentes.length) return prueba();
      fin(`${icono} <b>${B.n}</b> está ensayando el baile con este conjunto. ¡Muy pronto lo estrena!`); boton.textContent = `${icono} ${texto}`; };
    prueba();
  }
  // hasta que estén las fotos de las bailarinas, el club enseña «Abrimos muy pronto»
  const prueba = new Image();
  prueba.onload = () => { compruebaFotos(); mayor() ? pinta() : puerta(); };
  prueba.onerror = () => { caja.innerHTML = `<div class="mj-18"><b>🔜 El Vanilla Wolf abre muy pronto</b><span>Estamos preparando a las 5 bailarinas y sus 20 conjuntos. Vuelve en unos días.</span></div>`; };
  prueba.src = img(0, 0);
})();

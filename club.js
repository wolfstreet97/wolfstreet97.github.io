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
  let b = 0, c = 0;
  const img = (i, k) => `img/club/${C.bailarinas[i].id}_${k + 1}.jpg`;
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
  function pinta(){
    const B = C.bailarinas[b];
    caja.innerHTML = `
      <div class="cl-chicas">${C.bailarinas.map((x, i) => `<button class="cl-chica ${i === b ? "on" : ""}" data-i="${i}" style="background-image:url('${img(i, 0)}')"><span>${x.n}</span></button>`).join("")}</div>
      <div class="cl-escenario">
        <div class="cl-foto" id="cl-foto" style="background-image:url('${img(b, c)}')"><div class="cl-luces"></div><video id="cl-video" playsinline loop></video></div>
        <div class="cl-panel">
          <h3>${B.n}</h3><p>${B.d}</p>
          <h4>👙 Elige su conjunto</h4>
          <div class="cl-conjuntos">${B.conjuntos.map((t, k) => `<button class="${k === c ? "on" : ""}" data-k="${k}"><img src="${img(b, k)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'"><span>${t}</span></button>`).join("")}</div>
          <button class="btn pri cl-baile" id="cl-baile">💃 Pídele un baile</button>
          <p class="nota">Club de fantasía · Solo para mayores de 18 años.</p>
        </div>
      </div>`;
    caja.querySelectorAll(".cl-chica").forEach(x => x.onclick = () => { b = +x.dataset.i; c = 0; pinta(); });
    caja.querySelectorAll(".cl-conjuntos button").forEach(x => x.onclick = () => { c = +x.dataset.k; pinta(); });
    $("#cl-baile").onclick = baila;
  }
  function baila(){
    const foto = $("#cl-foto"), v = $("#cl-video"), boton = $("#cl-baile");
    if (foto.classList.contains("baila")) { foto.classList.remove("baila"); v.pause(); v.removeAttribute("src"); boton.textContent = "💃 Pídele un baile"; return; }
    foto.classList.add("baila"); boton.textContent = "✋ Parar el baile";
    v.src = `img/club/${C.bailarinas[b].id}_baile.mp4`; v.muted = true;
    v.onloadeddata = () => { foto.classList.add("con-video"); v.play().catch(() => {}); };
    v.onerror = () => foto.classList.remove("con-video");      // sin vídeo: la imagen «baila» con luces y movimiento
  }
  // hasta que estén las fotos de las bailarinas, el club enseña «Abrimos muy pronto»
  const prueba = new Image();
  prueba.onload = () => mayor() ? pinta() : puerta();
  prueba.onerror = () => { caja.innerHTML = `<div class="mj-18"><b>🔜 El Vanilla Wolf abre muy pronto</b><span>Estamos preparando a las 5 bailarinas y sus 20 conjuntos. Vuelve en unos días.</span></div>`; };
  prueba.src = img(0, 0);
})();

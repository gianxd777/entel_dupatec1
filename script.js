/* ================= CONFIG ================= */
const WA = "51902715491";

const PLANES = [
  { p: "49.90", gb: "120 GB", f: ["120 GB alta velocidad", "WhatsApp, Messenger, Instagram y Facebook ilimitados"] },
  { p: "59.90", gb: "160 GB", f: ["160 GB alta velocidad", "Apps ilimitadas"] },
  { p: "69.90", gb: "250 GB", f: ["250 GB alta velocidad", "Apps ilimitadas"] },
  { p: "79.90", gb: "ILIMITADO", top: true, f: ["Internet ilimitado", "Apps ilimitadas", "Conectividad satelital con Starlink"] },
  { p: "89.90", gb: "ILIMITADO", top: true, f: ["Internet ilimitado", "Apps ilimitadas", "Conectividad satelital con Starlink", "Mejor cobertura en llamadas: América, Europa y Asia"] }
];

/* Los equipos están en catalogo.js (const PRODUCTOS). Fotos en img/<id>.webp */

/* Modalidad de pago de cada proveedor de cuotas */
const CUOTAS = {
  entel:    { nombre: "Entel",     plazos: [12],      corto: "Pagos mensuales por 12 meses",
              nota: "Pagos mensuales por 12 meses. El precio de cuotas se cotiza por WhatsApp." },
  payjoy:   { nombre: "Payjoy",    plazos: [3, 6, 9], corto: "Pagos semanales · elige 3, 6 o 9 meses",
              nota: "Pagos semanales. Tú eliges el plazo: 3, 6 o 9 meses. Precio referencial al contado liberado." },
  efectiva: { nombre: "Efectiva",  plazos: [12],      corto: "Pagos mensuales por 12 meses",
              nota: "Pagos mensuales por 12 meses. Precio Efectiva." },
  alocredi: { nombre: "Alo Crédi", plazos: [8, 12, 16], corto: "Pagos catorcenales · 8, 12 o 16 cuotas",
              nota: "Pagos catorcenales (cada 14 días). Tú eliges: 8, 12 o 16 cuotas catorcenales. Precio referencial al contado liberado." }
};
// texto del plan según el plazo elegido
function planTxt(pv, n) {
  if (pv === "entel" || pv === "efectiva") return "Pagos mensuales por 12 meses";
  if (pv === "payjoy") return `Pagos semanales por ${n} meses`;
  return `${n} cuotas catorcenales (cada 14 días)`;
}
function plazoLabel(pv, n) {
  return pv === "alocredi" ? `${n} cuotas` : `${n} meses`;
}

const plazo = {};   // plazo elegido por proveedor
const TIENDAS = [
  ["Paseo La Breña 159", "Entre Real y Arequipa"],
  ["Calle Real 761", "Entre Ica y Loreto"],
  ["Jr. Ancash 650", "Entre Ancash y Calixto"],
  ["Av. Ferrocarril 1407", "Esquina de Ferrocarril y Huánuco"]
];
const MODOS = { contado: "Contado", payjoy: "Payjoy", alocredi: "Alo Crédi", efectiva: "Efectiva", entel: "Entel" };

/* ================= UTILIDADES ================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const irWA = t => window.open(`https://wa.me/${WA}?text=${encodeURIComponent(t)}`, "_blank");
const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

const sel = {};   // almacenamiento elegido por equipo (id -> posición en p.v)
function varDe(p) {
  if (sel[p.id] === undefined) { const i = p.v.findIndex(x => x[1] !== null); sel[p.id] = i < 0 ? 0 : i; }
  return p.v[sel[p.id]];
}
const vlabel = x => x[0] + (x[3] ? " · " + x[3] : "");   // memoria + SIM/color
const soles = n => n === null ? `<span class="cons">Consultar precio</span>` : `S/ ${n}`;
const solesTxt = n => n === null ? "por consultar" : `S/ ${n}`;

function ph(p) { return `<div class="ph"><b>${p.m}</b><span>${p.n}</span></div>`; }
function imgHTML(p) {
  if (!p.foto) return ph(p);
  return `<img src="img/${p.id}.webp" alt="${p.n}" loading="lazy" data-id="${p.id}" onerror="imgFail(this)">`;
}
function imgFail(i) { i.outerHTML = ph(PRODUCTOS.find(x => x.id === i.dataset.id)); }

function specs(p, v) {
  const c = [];
  if (p.v.length === 1 && v[0]) c.push(["💾", "Memoria", vlabel(v)]);
  if (p.ram) c.push(["🧠", "RAM", p.ram]);
  if (p.cam) c.push(["📷", "Cámara", p.cam]);
  if (p.bat) c.push(["🔋", "Batería", p.bat]);
  return c.map(([i, l, t]) => `<span class="spc"><i>${i}</i><em>${l}</em><b>${t}</b></span>`).join("");
}
function detalle(p, v) {
  const l = [`Modelo: ${p.n}`];
  if (v[0]) l.push(`Almacenamiento: ${vlabel(v)}`);
  if (p.ram) l.push(`RAM: ${p.ram}`);
  if (p.cam) l.push(`Cámara: ${p.cam}`);
  if (p.bat) l.push(`Batería: ${p.bat}`);
  return l.join("\n");
}

function tarjeta(p, o, k) {
  const v = varDe(p);
  const pills = p.v.length > 1 ? `
      <div class="almac"><span class="al">💾 Elige la memoria</span>
        <div class="vps">${p.v.map((x, j) => `<button class="vp ${j === sel[p.id] ? "on" : ""}" data-j="${j}">${vlabel(x)}</button>`).join("")}</div>
      </div>` : "";
  return `
  <article class="prod b-${p.m}" data-id="${p.id}" style="--d:${Math.min(k, 14) * 40}ms">
    <div class="foto">${imgHTML(p)}${o.ribbon || ""}<span class="badge">${p.m}</span></div>
    <div class="info">
      <h4>${p.n}</h4>
      <div class="specs">${specs(p, v)}</div>
      ${pills}
      <p class="ok">✔ Liberado · Equipo nuevo con garantía</p>
      ${p.av ? `<p class="aviso">⚠ ${p.av}</p>` : ""}
      ${o.plan ? `<p class="plan-lin">📅 ${o.plan()}</p>` : ""}
      <div class="precio">${o.precio(p, v)}</div>
      <button class="btn wa rip">${o.btn}</button>
      <button class="btn ghost det">Ver detalle</button>
    </div>
  </article>`;
}

function catalogo(o) {
  const G = $(o.grid), C = $(o.chips), B = $(o.buscar), N = $(o.cuenta), O = $(o.orden), M = $(o.mem);
  const marcas = ["TODOS", ...new Set(o.lista.map(p => p.m))];
  const mems = [...new Set(o.lista.flatMap(p => p.v.map(x => x[0]).filter(Boolean)))].sort((a, b) => parseInt(a) * (/TB/.test(a) ? 1024 : 1) - parseInt(b) * (/TB/.test(b) ? 1024 : 1));
  let f = "TODOS", q = "", fm = "TODAS";
  B.value = ""; O.value = "rec";
  const minP = p => { const n = p.v.map(v => o.num(p, v)).filter(x => x !== null); return n.length ? Math.min(...n) : null; };
  const dibujar = () => {
    C.innerHTML = marcas.map(m => {
      const n = m === "TODOS" ? o.lista.length : o.lista.filter(p => p.m === m).length;
      return `<button class="chip rip ${m === f ? "sel" : ""}" data-m="${m}">${m} <small>${n}</small></button>`;
    }).join("");
    M.innerHTML = `<span class="mlbl">Memoria:</span>` + ["TODAS", ...mems].map(m =>
      `<button class="chip mini ${m === fm ? "sel" : ""}" data-g="${m}">${m}</button>`).join("");
    const t = norm(q).split(/\s+/).filter(Boolean);
    let l = o.lista.filter(p => (f === "TODOS" || p.m === f) && (fm === "TODAS" || p.v.some(x => x[0] === fm))
      && t.every(w => norm(p.n + " " + p.m).includes(w)));
    if (fm !== "TODAS") l.forEach(p => { sel[p.id] = p.v.findIndex(x => x[0] === fm); });
    if (O.value !== "rec") {
      const s = O.value === "menor" ? 1 : -1;
      l = [...l].sort((a, b) => { const x = minP(a), y = minP(b);
        if (x === null && y === null) return 0; if (x === null) return 1; if (y === null) return -1; return (x - y) * s; });
    }
    N.textContent = `${l.length} equipo${l.length === 1 ? "" : "s"}`;
    G.innerHTML = l.length ? l.map((p, k) => tarjeta(p, o, k)).join("")
                           : `<p class="vacio">😕 No encontramos ese modelo. Prueba con otra palabra.</p>`;
  };
  C.onclick = e => { const b = e.target.closest(".chip"); if (b) { f = b.dataset.m; dibujar(); } };
  M.onclick = e => { const b = e.target.closest("[data-g]"); if (b) { fm = b.dataset.g; dibujar(); } };
  B.oninput = () => { q = B.value; dibujar(); };
  O.onchange = dibujar;
  G.onclick = e => {
    const art = e.target.closest(".prod"); if (!art) return;
    const p = PRODUCTOS.find(x => x.id === art.dataset.id);
    const vp = e.target.closest(".vp");
    if (vp) {
      sel[p.id] = +vp.dataset.j;
      $$(".vp", art).forEach(b => b.classList.toggle("on", b === vp));
      $(".specs", art).innerHTML = specs(p, varDe(p));
      $(".precio", art).innerHTML = o.precio(p, varDe(p));
      return;
    }
    if (e.target.closest(".det") || e.target.closest(".foto") || e.target.closest("h4")) return abrirDetalle(p, o.modo());
    if (e.target.closest(".wa")) o.click(p, varDe(p));
  };
  dibujar();
}

/* ================= FICHA DEL EQUIPO (ventana) ================= */
const sinEfectiva = p => p.v.some(x => x[1] !== null) && !p.v.some(x => x[2] !== null);
const soloContado = p => p.co || p.m === "APPLE";   // los iPhone NO salen en cuotas
const modosDe = p => soloContado(p) ? ["contado"] : ["contado", "payjoy", "alocredi", ...(sinEfectiva(p) ? [] : ["efectiva"]), "entel"];
const numModo = (p, v, m) => m === "efectiva" ? v[2] : m === "entel" ? null : v[1];
let dp = null, dm = "contado";
const plazoDe = m => plazo[m] ?? CUOTAS[m].plazos[0];

function pintarDetalle() {
  const p = dp, v = varDe(p), modos = modosDe(p);
  if (!modos.includes(dm)) dm = "contado";
  const n = numModo(p, v, dm);
  const tabla = [["Memoria interna", [...new Set(p.v.map(x => x[0]))].filter(Boolean).join(" / ")], ["RAM", p.ram], ["Cámara principal", p.cam], ["Batería", p.bat]]
    .filter(r => r[1]).map(r => `<div class="fila"><span>${r[0]}</span><b>${r[1]}</b></div>`).join("");
  let plan = "";
  if (dm !== "contado") {
    const c = CUOTAS[dm];
    plan = `<div class="mplan"><b>📅 ${dm === "alocredi" ? "Pagos catorcenales (cada 14 días)" : dm === "payjoy" ? "Pagos semanales" : "Pagos mensuales"}</b>` +
      (c.plazos.length > 1 ? `<div class="mpz">${c.plazos.map(x => `<button class="pz ${x === plazoDe(dm) ? "on" : ""}" data-n="${x}">${plazoLabel(dm, x)}</button>`).join("")}</div>`
                           : `<span> · 12 meses</span>`) + `</div>`;
  }
  const titulo = dm === "contado" ? "Precio al contado" : dm === "efectiva" ? "Precio Efectiva" : dm === "entel" ? "Precio en cuotas" : "Precio referencial al contado";
  const pagoTxt = dm === "contado" ? "Pago único · liberado" : planTxt(dm, plazoDe(dm));
  $("#modalBody").innerHTML = `
    <div class="mhead"><span class="mmarca">${p.m}</span><button class="mx" aria-label="Cerrar">✕</button></div>
    <div class="mfoto b-${p.m}">${imgHTML(p)}</div>
    <h3>${p.n}</h3>
    <div class="specs">${specs(p, v)}</div>
    ${p.v.length > 1 ? `<div class="almac"><span class="al">💾 Memoria</span><div class="vps">${p.v.map((x, j) =>
        `<button class="vp ${j === sel[p.id] ? "on" : ""}" data-j="${j}">${vlabel(x)}</button>`).join("")}</div></div>` : ""}
    ${modos.length === 1 ? `<p class="plan-lin" style="margin-top:6px">💵 Este equipo se vende solo al contado</p>` : `<p class="al" style="margin-top:6px">Elige cómo pagar</p>
    <div class="vps">${modos.map(m => `<button class="vp ${m === dm ? "on" : ""}" data-m="${m}">${MODOS[m]}</button>`).join("")}</div>`}
    ${plan}
    <div class="mprecio"><small>${titulo}</small><b>${n === null ? "Se cotiza por WhatsApp" : "S/ " + n}</b><em>${pagoTxt}</em></div>
    ${p.av ? `<p class="plan-lin" style="background:#fff3cd;color:#7a4b00">⚠ ${p.av}</p>` : ""}
    <ul class="garantia"><li>Equipo nuevo con garantía</li><li>Liberado para cualquier operador</li><li>Recógelo en tienda o recíbelo en todo el Perú</li></ul>
    ${tabla ? `<div class="ficha"><h4>Ficha técnica</h4>${tabla}</div>` : ""}
    <div class="ficha"><h4>Pruébalo en tienda · Huancayo</h4>${TIENDAS.map(t => `<div class="fila"><b>${t[0]}</b><span>${t[1]}</span></div>`).join("")}</div>
    <div class="mfoot"><button class="btn wa big" id="mWA">Pedir por WhatsApp</button></div>`;
}
function abrirDetalle(p, modo) {
  dp = p; dm = modo || "contado";
  pintarDetalle();
  $("#modal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
  $("#modalBody").scrollTop = 0;
}
function cerrarDetalle() { $("#modal").classList.add("hidden"); document.body.style.overflow = ""; }
$("#modal").addEventListener("click", e => {
  if (e.target.id === "modal" || e.target.closest(".mx")) return cerrarDetalle();
  const vp = e.target.closest(".vp");
  if (vp) {
    if (vp.dataset.j !== undefined) sel[dp.id] = +vp.dataset.j;
    if (vp.dataset.m) dm = vp.dataset.m;
    return pintarDetalle();
  }
  const pz = e.target.closest(".pz");
  if (pz) { plazo[dm] = +pz.dataset.n; return pintarDetalle(); }
  if (e.target.closest("#mWA")) {
    const v = varDe(dp), n = numModo(dp, v, dm);
    const l = [`Hola, quiero ${dm === "contado" ? "comprar al contado" : "comprar en cuotas con " + MODOS[dm]}:`, detalle(dp, v)];
    if (dm !== "contado") l.push(`Modalidad: ${planTxt(dm, plazoDe(dm))}`);
    l.push(`Precio: ${n === null ? "por cotizar" : "S/ " + n}`);
    irWA(l.join("\n"));
  }
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("#modal").classList.contains("hidden")) cerrarDetalle(); });

/* ================= INICIO: destacados ================= */
(function () {
  const ids = ["honor-x6b", "samsung-a17", "redmi-note-15", "samsung-a56"];
  $("#nModelos").textContent = PRODUCTOS.filter(p => p.foto).length;
  $("#destacados").innerHTML = ids.map(id => PRODUCTOS.find(p => p.id === id)).map((p, k) => {
    const v = p.v.find(x => x[1] !== null) || p.v[0];
    return `<article class="prod dest b-${p.m}" data-id="${p.id}" style="--d:${k * 60}ms">
      <div class="foto">${imgHTML(p)}<span class="badge">${p.m}</span></div>
      <div class="info"><h4>${p.n}</h4>
        <div class="specs">${specs(p, v)}</div>
        <div class="precio">${soles(v[1])} <small>contado</small></div>
        <p class="plan-lin">También en cuotas: Payjoy · Alo Crédi · Efectiva · Entel</p>
        <button class="btn rip det">Ver detalle y cuotas</button></div></article>`;
  }).join("");
  $("#destacados").onclick = e => { const a = e.target.closest(".prod"); if (a && e.target.closest("button,.foto,h4")) abrirDetalle(PRODUCTOS.find(x => x.id === a.dataset.id), "contado"); };
})();
/* ================= NAVEGACIÓN ================= */
let nav = ["home"];

function ir(id, push = true) {
  if (push) nav.push(id);
  $$(".view").forEach(v => v.classList.toggle("active", v.id === id));
  $("#btnAtras").classList.toggle("hidden", nav.length <= 1);
  window.scrollTo({ top: 0 });
  if (!push) return;
  if (id === "lista") mostrarLanding();
  if (id === "contadoCat") pintarContado();
  if (id === "cuotasCat") pintarCuotas();
}
function inicio() { nav = ["home"]; ir("home", false); }

/* lista blanca: página de presentación -> formulario paso a paso */
let enForm = false;
function mostrarLanding() {
  enForm = false;
  $("#listaLanding").classList.remove("hidden"); $("#listaForm").classList.add("hidden");
  window.scrollTo({ top: 0 });
}
function abrirRegistro() {
  enForm = true;
  $("#listaLanding").classList.add("hidden"); $("#listaForm").classList.remove("hidden");
  iniciarLista();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
$$("[data-start]").forEach(b => b.onclick = abrirRegistro);
$("#lbPlanes").innerHTML = PLANES.map(p => `
  <div class="lbPlan ${p.top ? "top" : ""}">
    <small>${p.p === "79.90" ? "Con Starlink" : p.p === "89.90" ? "Mejor cobertura" : "Alta velocidad"}</small>
    <div class="pp">S/ ${p.p}<span> /mes</span></div>
    <b>${p.gb}</b>
    <ul>${p.f.map(x => `<li>${x}</li>`).join("")}</ul>
    <button class="btn rip" data-start>Elegir plan</button>
  </div>`).join("");
$$("#lbPlanes [data-start]").forEach(b => b.onclick = abrirRegistro);
function atras() {
  const cur = nav[nav.length - 1];
  if (cur === "lista" && enForm) { if (W.length > 1) wBack(); else mostrarLanding(); return; }
  if (nav.length > 1) { nav.pop(); ir(nav[nav.length - 1], false); }
}
$("#btnAtras").onclick = atras;
$("#logo").onclick = inicio;
$$("[data-go]").forEach(b => b.onclick = () => ir(b.dataset.go));

/* ================= LISTA BLANCA ================= */
const wz = $("#wizard");
let S, W = [];
const F = { dni: "", imei: "", num: "", ok: false }; // lo que escribió el usuario (se conserva al retroceder)

function paso(fn) { W.push({ fn, snap: JSON.stringify(S) }); fn(); }
function wBack() { W.pop(); const p = W[W.length - 1]; S = JSON.parse(p.snap); p.fn(); }

function render(titulo, html) {
  wz.innerHTML = `<button class="atras wizard-back" id="wBack">← Atrás</button><h3>${titulo}</h3>${html}`;
  wz.classList.remove("anim"); void wz.offsetWidth; wz.classList.add("anim");
  $("#wBack").onclick = atras;
}
function opciones(arr, cb) {
  const box = document.createElement("div");
  box.className = "opts";
  arr.forEach(([v, t]) => {
    const b = document.createElement("button");
    b.className = "opt rip"; b.innerHTML = t; b.onclick = () => cb(v);
    box.appendChild(b);
  });
  wz.appendChild(box);
}
function botonContinuar(cb) {
  const b = document.createElement("button");
  b.className = "btn rip"; b.textContent = "Continuar"; b.onclick = cb;
  wz.appendChild(b);
}

function iniciarLista() {
  S = { lugar: "", dni: "", n: 1, i: 1, res: [], imei: "", ctx: "", op: "", tipo: "", motivo: "", num: "", etq: "" };
  W = [];
  paso(stepLugar);
}

/* ---- 1. lugar ---- */
function stepLugar() {
  render("¿En qué lugar te encuentras?", "");
  opciones([
    ["Huancayo", "📍 Estoy en Huancayo"],
    ["Otro lugar", "🌎 Estoy en otro lugar"]
  ], l => { S.lugar = l; paso(stepDni); });
}

/* ---- 2. DNI del titular ---- */
function stepDni() {
  const aviso = S.lugar === "Huancayo"
    ? `<div class="alerta verde">🏬 Como estás en Huancayo, el registro lo haremos de manera <b>presencial</b>.</div>`
    : `<div class="alerta verde">💻 Como estás en otro lugar, todo el trámite será de manera <b>virtual</b>.</div>`;
  render("Datos del titular", `
    ${aviso}
    <div class="alerta rojo">🚫 Prohibida la suplantación de identidad. El registro solo lo puede hacer el titular.</div>
    <label class="lbl">Ingresa tu DNI</label>
    <input id="dni" type="text" inputmode="numeric" maxlength="8" placeholder="DNI del titular (8 dígitos)" value="${F.dni}">
    <label class="check"><input type="checkbox" id="chk" ${F.ok ? "checked" : ""}>
      <span>Declaro que soy el titular y que los datos ingresados son verdaderos.</span></label>
    <div id="err" class="error"></div>`);
  botonContinuar(() => {
    const v = $("#dni").value.trim();
    if (!/^\d{8}$/.test(v)) { $("#err").textContent = "Ingresa un DNI válido de 8 dígitos."; return; }
    if (!$("#chk").checked) { $("#err").textContent = "Debes confirmar que eres el titular."; return; }
    F.dni = v; F.ok = true; S.dni = v;
    paso(stepCuantos);
  });
}

function stepCuantos() {
  render("¿Cuántos IMEI deseas registrar?", "");
  opciones([[1, "1 IMEI"], [2, "2 IMEI"]], n => { S.n = n; S.i = 1; paso(stepSenal); });
}

function stepSenal() {
  render(`¿Tu IMEI ${S.i} tiene señal?`, "");
  opciones([[true, "Sí"], [false, "No"]], s => paso(s ? stepImei : stepMotivo));
}

function terminarImei(texto) {
  S.res.push(`IMEI ${S.i}: ${texto}`);
  S.imei = ""; S.ctx = ""; S.num = ""; S.etq = "";
  if (S.i < S.n) { S.i++; paso(stepSenal); } else paso(stepResumen);
}

/* ---- NO tiene señal ---- */
function stepMotivo() {
  render("Motivo de bloqueo", "");
  opciones([[1, "Falta registrar en lista blanca"], [2, "Robo"], [3, "IMEI clonado"]], m => {
    if (m === 1) paso(stepFalta);
    else { S.motivo = m === 2 ? "Robo" : "IMEI clonado"; paso(stepBloqueo); }
  });
}
function stepFalta() {
  render("Falta registrar en lista blanca",
    `<div class="alerta amarillo">✅ Sí hay opción de registrar, pero el desbloqueo dura aproximadamente de 25 a 30 días.</div>`);
  botonContinuar(() => { S.ctx = "Falta registrar en lista blanca (desbloqueo 25-30 días)"; paso(stepPlanes); });
}
function stepBloqueo() {
  render(S.motivo, `<div class="alerta rojo">⚠️ No se podrá desbloquear este equipo.</div>`);
  botonContinuar(() => terminarImei(`${S.motivo} - no se puede desbloquear`));
}

/* ---- planes (compartido) ---- */
function stepPlanes() {
  const sub = S.etq ? "Elige el plan al que te pasas en Entel" : "Adquirir una línea nueva de Entel";
  render("Elige tu plan", `<p class="sub">${sub}</p>
    <div class="planes">${PLANES.map((p, k) => `
      <div class="plan rip ${p.top ? "top" : ""}" role="button" tabindex="0" data-p="${p.p}" style="--d:${k * 70}ms">
        <div class="pp">S/ ${p.p}<small> /mes</small></div>
        <span class="gb">${p.gb}</span>
        <ul>${p.f.map(x => `<li>${x}</li>`).join("")}</ul>
        <span class="sel-btn">Elegir plan</span>
      </div>`).join("")}</div>`);
  $$(".plan", wz).forEach(c => c.onclick = () =>
    terminarImei(`${S.ctx} - ${S.etq || "Línea nueva Entel plan"} S/ ${c.dataset.p}`));
}

/* ---- SÍ tiene señal ---- */
function stepImei() {
  render(`Ingresa tu IMEI ${S.i}`, `
    <p class="sub">Lo puedes ver marcando <b>*#06#</b></p>
    <input id="imei" type="text" inputmode="numeric" maxlength="15" placeholder="IMEI (15 dígitos)" value="${F.imei}">
    <div id="err" class="error"></div>`);
  botonContinuar(() => {
    const v = $("#imei").value.trim();
    if (!/^\d{15}$/.test(v)) { $("#err").textContent = "El IMEI debe tener 15 dígitos."; return; }
    F.imei = v; S.imei = v;
    paso(stepQue);
  });
}
function stepQue() {
  render("¿Qué deseas hacer?", `<div class="alerta amarillo">📌 Para poder hacer el registro debes ser Entel. En caso contrario no se podrá hacer el registro.</div>`);
  opciones([["nueva", "Elegir una línea nueva de Entel"], ["porta", "Cambiarme a Entel (Portabilidad)"]], t => {
    if (t === "nueva") { S.ctx = S.imei; paso(stepPlanes); } else paso(stepOperador);
  });
}
function stepOperador() {
  render("Portabilidad a Entel", `<p class="sub">¿De qué operador vienes?</p>`);
  opciones([["Movistar", "Movistar"], ["Claro", "Claro"], ["Bitel", "Bitel"]], op => { S.op = op; paso(stepTipo); });
}
function stepTipo() {
  render(`Tu línea en ${S.op}`, "");
  opciones([
    ["postpago", "Soy de " + S.op + " postpago<small>(pago mensual)</small>"],
    ["prepago", "Soy de " + S.op + " prepago<small>(solo hago recargas)</small>"]
  ], t => { S.tipo = t; paso(stepNumero); });
}
function stepNumero() {
  render(`Número de tu línea ${S.op}`, `
    <p class="sub">Escribe el número de celular que vas a pasar a Entel</p>
    <input id="num" type="text" inputmode="numeric" maxlength="9" placeholder="Ej: 987654321" value="${F.num || ""}">
    <div id="err" class="error"></div>`);
  botonContinuar(() => {
    const v = $("#num").value.trim();
    if (!/^9\d{8}$/.test(v)) { $("#err").textContent = "Ingresa un número válido de 9 dígitos que empiece con 9."; return; }
    F.num = v; S.num = v;
    if (S.tipo === "postpago") paso(stepPromo);
    else {
      // prepago: sin descuento, elige plan normal
      S.ctx = `${S.imei} (línea ${S.num} de ${S.op})`;
      S.etq = "Portabilidad de prepago a Entel, plan";
      paso(stepPlanes);
    }
  });
}
function stepPromo() {
  render(`🎉 Promo portabilidad desde ${S.op}`,
    `<div class="alerta verde">Plan ilimitado S/ 79.90 a mitad de precio: <b>S/ 39.90 por 6 meses</b>.</div>`);
  botonContinuar(() => terminarImei(
    `${S.imei} (línea ${S.num} de ${S.op}) - Portabilidad de postpago a Entel, plan ilimitado S/ 39.90 x 6 meses (luego S/ 79.90)`));
}

/* ---- resumen ---- */
function stepResumen() {
  const modalidad = S.lugar === "Huancayo" ? "Huancayo (presencial)" : "Otro lugar (virtual)";
  render("✅ Resumen de tu solicitud", `
    <p>Lugar: <b>${modalidad}</b></p>
    <p>DNI del titular: <b>${S.dni}</b></p>
    <ul class="resumen">${S.res.map(r => `<li>${r}</li>`).join("")}</ul>`);
  const e = document.createElement("div");
  e.className = "opts";
  e.innerHTML = `<button class="btn wa rip" id="enviar">Enviar por WhatsApp</button><button class="opt rip" id="otra">Nueva solicitud</button>`;
  wz.appendChild(e);
  $("#enviar").onclick = () => irWA(`Hola, quiero registro en lista blanca.\nLugar: ${modalidad}\nDNI del titular: ${S.dni}\n${S.res.join("\n")}`);
  $("#otra").onclick = () => { F.imei = ""; F.num = ""; iniciarLista(); };
}

/* ================= CONTADO ================= */
let modo = "tienda";
$$("[data-modo]").forEach(b => b.onclick = () => { modo = b.dataset.modo; ir("contadoCat"); });

function pintarContado() {
  $("#boxEnvio").classList.toggle("hidden", modo !== "online");
  $("#modoTxt").textContent = modo === "online" ? "🚚 Compra online · envíos a nivel nacional" : "🏬 Compra en tienda";
  catalogo({
    grid: "#gridContado", chips: "#chipsContado", buscar: "#busContado", cuenta: "#cntContado", orden: "#ordContado", mem: "#memContado", lista: PRODUCTOS,
    modo: () => "contado", num: (p, v) => v[1],
    precio: (p, v) => soles(v[1]), btn: "Comprar por WhatsApp",
    click: (p, v) => {
      const det = `${detalle(p, v)}\nPrecio contado liberado: ${solesTxt(v[1])}`;
      if (modo === "tienda") return irWA(`Hola, quiero comprar en tienda:\n${det}`);
      const lugar = $("#lugarEnvio").value.trim();
      if (!lugar) { alert("Escribe tu lugar de envío primero."); $("#lugarEnvio").focus(); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
      irWA(`Hola, quiero comprar online:\n${det}\nLugar de envío: ${lugar}`);
    }
  });
}

/* ================= CUOTAS ================= */
let prov = "entel";
$$("[data-prov]").forEach(b => b.onclick = () => { prov = b.dataset.prov; ir("cuotasCat"); });
const plazoActual = () => plazo[prov] ?? CUOTAS[prov].plazos[0];

function pintarBanner() {
  const c = CUOTAS[prov], n = plazoActual();
  const sel = c.plazos.length > 1
    ? `<div class="plazos"><span>Elige tu plazo:</span>${c.plazos.map(x =>
        `<button class="pz ${x === n ? "on" : ""}" data-n="${x}">${plazoLabel(prov, x)}</button>`).join("")}</div>`
    : `<div class="plazos"><span class="fijo">📅 ${c.corto}</span></div>`;
  $("#provBanner").className = `banner p-${prov}`;
  $("#provBanner").innerHTML = `<span class="plogo">${c.nombre}</span><span class="psub">${c.nota}</span>${sel}`;
}
$("#provBanner").onclick = e => {
  const b = e.target.closest(".pz"); if (!b) return;
  plazo[prov] = +b.dataset.n;
  pintarBanner();
  $$("#gridCuotas .plan-lin").forEach(el => el.textContent = "📅 " + planTxt(prov, plazoActual()));
};

function pintarSwitch() {
  $("#provSwitch").innerHTML = `<span class="mlbl">Pagar con:</span>` + ["entel", "payjoy", "efectiva", "alocredi"].map(k =>
    `<button class="chip rip ${k === prov ? "sel" : ""}" data-k="${k}">${CUOTAS[k].nombre}</button>`).join("");
}
$("#provSwitch").onclick = e => { const b = e.target.closest("[data-k]"); if (b) { prov = b.dataset.k; pintarCuotas(); window.scrollTo({ top: 0 }); } };

function pintarCuotas() {
  pintarBanner(); pintarSwitch();
  const c = CUOTAS[prov];
  // Efectiva no maneja los equipos que tienen precio contado pero no precio Efectiva (tablet, básico, etc.)
  const base = PRODUCTOS.filter(p => !soloContado(p));
  const lista = prov === "efectiva" ? base.filter(p => !sinEfectiva(p)) : base;
  const precioDe = (p, v) => prov === "efectiva" ? v[2] : prov === "entel" ? null : v[1];
  catalogo({
    grid: "#gridCuotas", chips: "#chipsCuotas", buscar: "#busCuotas", cuenta: "#cntCuotas", orden: "#ordCuotas", mem: "#memCuotas", lista,
    modo: () => prov, num: (p, v) => numModo(p, v, prov),
    ribbon: `<span class="ribbon p-${prov}">${c.nombre}</span>`,
    plan: () => planTxt(prov, plazoActual()),
    precio: (p, v) => prov === "entel" ? `<span class="cons">Consultar precio</span>` : soles(precioDe(p, v)),
    btn: prov === "alocredi" ? "Cotizar" : "Comprar en cuotas",
    click: (p, v) => {
      const pr = prov === "entel" ? "por cotizar"
        : prov === "efectiva" ? `${solesTxt(v[2])} (precio Efectiva)` : `${solesTxt(v[1])} (contado liberado, referencial)`;
      irWA(`Hola, quiero ${prov === "alocredi" ? "cotizar" : "comprar en cuotas"} con ${c.nombre}:\n${detalle(p, v)}\nModalidad: ${planTxt(prov, plazoActual())}\nPrecio: ${pr}`);
    }
  });
}

/* ================= EFECTOS ================= */
// ripple al tocar
document.addEventListener("pointerdown", e => {
  const el = e.target.closest(".btn,.opt,.chip,.card,.prov,.plan");
  if (!el) return;
  const r = el.getBoundingClientRect(), d = Math.max(r.width, r.height), s = document.createElement("span");
  s.className = "r";
  s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
  el.appendChild(s);
  setTimeout(() => s.remove(), 600);
});
// inclinación 3D (solo con mouse)
document.addEventListener("pointermove", e => {
  if (e.pointerType !== "mouse") return;
  const t = e.target.closest(".tilt");
  if (!t) return;
  const r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
  t.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-5px)`;
});
document.addEventListener("pointerout", e => {
  const t = e.target.closest && e.target.closest(".tilt");
  if (t && !t.contains(e.relatedTarget)) t.style.transform = "";
});
// teclado en planes
document.addEventListener("keydown", e => {
  if (e.key === "Enter" && e.target.classList.contains("plan")) e.target.click();
});

/* ================= CARRUSEL ================= */
const WA_BANNER = "51933088912";
// Para agregar una imagen nueva: copia una línea, pon la ruta y el mensaje
const BANNERS = [
  { img: "img/banner1.jpg", msg: "Hola, vi su publicidad de Páginas web a medida y quiero cotizar." },
  { img: "img/banner2.jpg", msg: "Hola, vi su publicidad de Cableado profesional y quiero solicitar el servicio." },
  { img: "img/banner3.jpg", msg: "Hola, vi su publicidad de Mantenimiento y reparación de laptops y computadoras y quiero solicitar el servicio." }
];

(function () {
  const track = $("#carTrack"), dots = $("#carDots"), box = $("#carrusel");
  let i = 0, timer;

  track.innerHTML = BANNERS.map(b => `
    <div class="car-slide" data-msg="${b.msg}">
      <div class="fondo" style="background-image:url('${b.img}')"></div>
      <img src="${b.img}" alt="Publicidad">
      <span class="cta">💬 Escríbenos</span>
    </div>`).join("");
  dots.innerHTML = BANNERS.map((_, k) => `<button data-k="${k}" aria-label="Imagen ${k + 1}"></button>`).join("");

  function ver(n) {
    i = (n + BANNERS.length) % BANNERS.length;
    track.style.transform = `translateX(-${i * 100}%)`;
    $$("button", dots).forEach((d, k) => d.classList.toggle("on", k === i));
  }
  function auto() { clearInterval(timer); timer = setInterval(() => ver(i + 1), 5000); }

  $("#carPrev").onclick = () => { ver(i - 1); auto(); };
  $("#carNext").onclick = () => { ver(i + 1); auto(); };
  $$("button", dots).forEach(d => d.onclick = () => { ver(+d.dataset.k); auto(); });

  // clic en la imagen -> WhatsApp 933088912
  let movio = false;
  $$(".car-slide", track).forEach(s => s.onclick = () => {
    if (movio) return;
    window.open(`https://wa.me/${WA_BANNER}?text=${encodeURIComponent(s.dataset.msg)}`, "_blank");
  });

  // deslizar con el dedo
  let x0 = null;
  box.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; movio = false; }, { passive: true });
  box.addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) { movio = true; ver(i + (dx < 0 ? 1 : -1)); auto(); setTimeout(() => movio = false, 300); }
    x0 = null;
  });

  // pausa con el mouse encima
  box.onmouseenter = () => clearInterval(timer);
  box.onmouseleave = auto;

  ver(0); auto();
})();
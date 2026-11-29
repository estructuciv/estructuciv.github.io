// Enlaces de WhatsApp, redes y lista de recursos (los datos están en config.js)
(function () {
  const urlWa = (msg) => "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg);

  document.querySelectorAll("[data-wa]").forEach((a) => {
    a.href = urlWa(a.dataset.wa);
    a.target = "_blank";
    a.rel = "noopener";
  });

  document.querySelectorAll("[data-red]").forEach((a) => {
    a.href = REDES[a.dataset.red] || "#";
  });

  const fecha = (iso) =>
    new Date(iso + "T12:00:00").toLocaleDateString("es-BO", { day: "numeric", month: "short", year: "numeric" });

  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const lista = document.getElementById("lista-recursos");
  lista.innerHTML = RECURSOS.map((r) => `
    <article class="recurso">
      <div class="recurso__imagen"><img src="${esc(r.imagen)}" alt="Vista de ${esc(r.titulo)}" loading="lazy"></div>
      <div class="recurso__cuerpo">
        <div class="etiquetas">${r.etiquetas.map((e) => `<span>${esc(e)}</span>`).join("")}</div>
        <h3>${esc(r.titulo)}</h3>
        <p>${esc(r.descripcion)}</p>
        <div class="recurso__pie">
          <a class="boton boton--descarga" href="${esc(r.archivo)}" download>⬇ Descargar <small>${esc(r.tamano)}</small></a>
          <span class="recurso__fecha">${fecha(r.fecha)}${r.macros ? " · con macros" : ""}</span>
        </div>
        <a class="enlace-wa" href="${urlWa("Hola EstructuCiv, vi el recurso \"" + r.titulo + "\" y quiero una herramienta parecida para...")}" target="_blank" rel="noopener">¿Quieres una herramienta así para tu materia? →</a>
      </div>
    </article>`).join("");

  document.getElementById("anio").textContent = new Date().getFullYear();
})();

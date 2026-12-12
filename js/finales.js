window.MC_SECTIONS = window.MC_SECTIONS || {};
window.MC_SECTIONS.finales = async function () {
  const container = document.getElementById('content');
  container.innerHTML = `
    <section aria-labelledby="finales-title">
      <h2 id="finales-title">Finales anteriores</h2>
      <p>Consignas abiertas de exámenes anteriores, agrupadas por unidad. Las ampliaciones y las preguntas sugeridas son material de repaso.</p>
      <div class="finales-list" aria-live="polite">
        <p class="empty">Cargando las consignas…</p>
      </div>
    </section>`;
  const list = container.querySelector('.finales-list');

  try {
    const res = await fetch('data/finales.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const { unidades } = await res.json();
    if (!unidades.length) {
      list.replaceChildren(finalesTexto('p', 'Todavía no hay consignas de finales.', 'empty'));
      return;
    }
    list.replaceChildren(...unidades.map(renderFinalesUnidad));
  } catch (error) {
    console.error('Error al cargar las consignas de finales:', error);
    list.replaceChildren(finalesTexto('p', 'No se pudieron cargar las consignas. Recargá la página para volver a intentar.', 'empty'));
  }
};

function renderFinalesUnidad(unidad) {
  const grupo = document.createElement('details');
  grupo.className = 'finales-unidad';
  const resumen = finalesTexto('summary', `Unidad ${unidad.id}: ${unidad.titulo}`);
  grupo.append(resumen);

  const cuerpo = document.createElement('div');
  cuerpo.className = 'finales-unidad-contenido';
  for (const nota of unidad.notas) {
    cuerpo.append(finalesTexto('p', nota, 'finales-nota'));
  }
  if (unidad.preguntas.length) {
    cuerpo.append(finalesTexto('h3', 'Consignas registradas'));
    cuerpo.append(...unidad.preguntas.map(renderFinalesConsigna));
  }
  if (unidad.sugeridas.length) {
    cuerpo.append(finalesTexto('h3', 'Preguntas sugeridas'));
    cuerpo.append(...unidad.sugeridas.map(renderFinalesConsigna));
  }
  grupo.append(cuerpo);
  return grupo;
}

function renderFinalesConsigna(pregunta) {
  const consigna = document.createElement('article');
  consigna.className = 'finales-consigna';
  consigna.append(finalesTexto('h4', `${pregunta.codigo} ${pregunta.titulo}`));
  consigna.append(...pregunta.texto.map(texto => finalesTexto('p', texto)));
  if (pregunta.ampliacion?.length) {
    const repaso = document.createElement('details');
    repaso.className = 'finales-ampliacion';
    repaso.append(finalesTexto('summary', 'Ampliación teórica para repasar'));
    repaso.append(...pregunta.ampliacion.map(texto => finalesTexto('p', texto)));
    consigna.append(repaso);
  }
  return consigna;
}

function finalesTexto(etiqueta, texto, clase) {
  const nodo = document.createElement(etiqueta);
  nodo.textContent = texto;
  if (clase) nodo.className = clase;
  return nodo;
}

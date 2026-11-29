window.MC_SECTIONS = window.MC_SECTIONS || {};
window.MC_SECTIONS['teoria'] = async function () {
  await window.MC.loadUnidades();
  const hash = window.location.hash.replace('#', '');
  const m = hash.match(/^teoria\/(\d+)$/);
  if (m) {
    await showUnidad(parseInt(m[1]));
    return;
  }
  window.MC.renderUnitList('Compilado Teórico', (u) => {
    window.location.hash = `teoria/${u.id}`;
  });
};

async function showUnidad(id) {
  const unidades = await window.MC.loadUnidades();
  const u = unidades.find(x => x.id === id);
  const container = document.getElementById('content');
  container.innerHTML = `<button class="btn-back" onclick="window.location.hash='teoria'">← Volver</button><h2>Unidad ${u.id}: ${u.titulo}</h2><div class="content-box" id="md"></div>`;
  try {
    const res = await fetch(`data/teoria/unidad_${id}.md`);
    let text = await res.text();
    // Clarificar referencias a secciones
    text = text.replace(/§(\d+)/g, 'sección $1');
    // Renderizar LaTeX con tokens para evitar que marked lo altere
    const blocks = [];
    if (typeof katex !== 'undefined') {
      const safe = (m, dm) => { try { return katex.renderToString(m, {displayMode: dm}); } catch(e) { return (dm ? '$$' : '$') + m + (dm ? '$$' : '$'); } };
      text = text.replace(/\\\[([\s\S]+?)\\\]/g, (_, m) => {
        blocks.push(safe(m, true));
        return `@@MATH_${blocks.length - 1}@@`;
      });
      text = text.replace(/\\\(([\s\S]+?)\\\)/g, (_, m) => {
        blocks.push(safe(m, false));
        return `@@MATH_${blocks.length - 1}@@`;
      });
      text = text.replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => {
        blocks.push(safe(m, true));
        return `@@MATH_${blocks.length - 1}@@`;
      });
      text = text.replace(/\$([^\$\n]+?)\$/g, (_, m) => {
        blocks.push(safe(m, false));
        return `@@MATH_${blocks.length - 1}@@`;
      });
    }
    let html = (typeof marked !== 'undefined') ? marked.parse(text) : `<pre>${text}</pre>`;
    html = html.replace(/@@MATH_(\d+)@@/g, (_, i) => blocks[parseInt(i)]);
    document.getElementById('md').innerHTML = html;
  } catch (e) {
    console.error('Error al cargar la teoría:', e);
    document.getElementById('md').innerHTML = '<p class="empty">No se pudo cargar el contenido de esta unidad.</p>';
  }
}

window.addEventListener('hashchange', async () => {
  const hash = window.location.hash.replace('#', '');
  const m = hash.match(/^teoria\/(\d+)$/);
  if (m) await showUnidad(parseInt(m[1]));
});

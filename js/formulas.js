window.MC_SECTIONS = window.MC_SECTIONS || {};
window.MC_SECTIONS['formulas'] = async function () {
  await window.MC.loadUnidades();
  window.MC.renderUnitList('Formulero', (u) => {
    window.location.hash = `formulas/${u.id}`;
  });
};

window.addEventListener('hashchange', async () => {
  const hash = window.location.hash.replace('#', '');
  const m = hash.match(/^formulas\/(\d+)$/);
  if (!m) return;
  const id = parseInt(m[1]);
  const unidades = await window.MC.loadUnidades();
  const u = unidades.find(x => x.id === id);
  const container = document.getElementById('content');
  container.innerHTML = `<button class="btn-back" onclick="window.location.hash='formulas'">← Volver</button><h2>Unidad ${u.id}: ${u.titulo} — Fórmulas</h2><div id="formulas"></div>`;
  let data;
  try {
    const res = await fetch(`data/formulas/unidad_${id}.json`);
    data = await res.json();
  } catch (e) {
    document.getElementById('formulas').innerHTML = '<p class="empty">Aún no hay fórmulas para esta unidad.</p>';
    return;
  }
  const box = document.getElementById('formulas');
  if (!(data.formulas || []).length) { box.innerHTML = '<p class="empty">Aún no hay fórmulas para esta unidad.</p>'; return; }
  (data.formulas || []).forEach(f => {
    const div = document.createElement('div');
    div.className = 'formula-block';
    div.innerHTML = `<p><strong>${f.nombre}</strong></p>`;
    const math = document.createElement('div');
    try { math.innerHTML = katex.renderToString(f.latex, { displayMode: true }); }
    catch (e) { math.textContent = f.latex; }
    div.appendChild(math);
    if (f.descripcion) {
      const d = document.createElement('p');
      d.textContent = f.descripcion;
      d.style.color = '#666';
      div.appendChild(d);
    }
    box.appendChild(div);
  });
});

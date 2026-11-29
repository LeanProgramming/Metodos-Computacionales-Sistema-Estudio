const DATA_URL = 'data/unidades.json';
let unidades = [];

async function loadUnidades() {
  if (unidades.length) return unidades;
  const res = await fetch(DATA_URL);
  const data = await res.json();
  unidades = data.unidades;
  return unidades;
}

function renderHome() {
  document.getElementById('content').innerHTML = `
    <section id="home">
      <h2>Menú principal</h2>
      <p>Seleccioná una sección arriba para comenzar a estudiar.</p>
    </section>`;
}

function renderUnitList(section, onSelect) {
  const container = document.getElementById('content');
  container.innerHTML = `<h2>${section}</h2><div class="unit-list" id="unit-list"></div>`;
  const list = document.getElementById('unit-list');
  unidades.forEach(u => {
    const card = document.createElement('div');
    card.className = 'unit-card';
    card.innerHTML = `<h3>Unidad ${u.id}: ${u.titulo}</h3><p>${u.descripcion}</p>`;
    card.addEventListener('click', () => onSelect(u));
    list.appendChild(card);
  });
}

function backToMenu() {
  window.location.hash = '';
}

// Exponer helpers globales
window.MC = { loadUnidades, renderHome, renderUnitList, backToMenu };

async function init() {
  await loadUnidades();
  const menu = document.getElementById('main-menu');
  menu.addEventListener('click', (e) => {
    if (e.target.tagName !== 'BUTTON') return;
    const sec = e.target.dataset.section;
    window.location.hash = sec;
  });
  window.addEventListener('hashchange', route);
  route();
}

function route() {
  const hash = window.location.hash.replace('#', '');
  if (!hash) { renderHome(); return; }
  // Delegar a los scripts de sección si están cargados
  if (window.MC_SECTIONS && window.MC_SECTIONS[hash]) {
    window.MC_SECTIONS[hash]();
  } else {
    loadSectionScript(hash);
    // reintentar tras carga
    setTimeout(route, 200);
  }
}

function loadSectionScript(name) {
  if (document.querySelector(`script[data-section="${name}"]`)) return;
  const s = document.createElement('script');
  s.src = `js/${name}.js`;
  s.dataset.section = name;
  document.body.appendChild(s);
}

window.addEventListener('DOMContentLoaded', init);

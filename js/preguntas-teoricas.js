window.MC_SECTIONS = window.MC_SECTIONS || {};
window.MC_SECTIONS['preguntas-teoricas'] = async function () {
  await window.MC.loadUnidades();
  window.MC.renderUnitList('Preguntero - Teoría', (u) => {
    window.location.hash = `preguntas-teoricas/${u.id}`;
  });
};

function shuffle(arr){ return arr.map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]); }
function math(t){
  if (!t) return t;
  if (typeof katex === 'undefined') return t;
  
  // Normalizaciones previas de patrones numéricos sueltos (solo si no están dentro de $)
  t = t.replace(/(?<!\$)(?<=\s|^)(\d+(?:\.\d+)?)\s*[×x]\s*10\^\{([^}]+)\}/gi, (_, a, b) => `$${a}\\times 10^{${b}}$`);
  t = t.replace(/(?<!\$)(?<=\s|^)10\^\{([^}]+)\}/g, (_, b) => `$10^{${b}}$`);
  
  // 1. Extraer bloques $$...$$ y $...$ reemplazando por tokens para no romperlos
  const mathBlocks = [];
  t = t.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => {
    try {
      mathBlocks.push(katex.renderToString(tex, { displayMode: true }));
    } catch (e) {
      mathBlocks.push(`$$${tex}$$`);
    }
    return `___MATH_BLOCK_${mathBlocks.length - 1}___`;
  });

  t = t.replace(/\$([^\$\n]+?)\$/g, (_, tex) => {
    try {
      mathBlocks.push(katex.renderToString(tex, { displayMode: false }));
    } catch (e) {
      mathBlocks.push(`$${tex}$`);
    }
    return `___MATH_BLOCK_${mathBlocks.length - 1}___`;
  });

  // 2. Restaurar los tokens con el HTML renderizado por KaTeX
  t = t.replace(/___MATH_BLOCK_(\d+)___/g, (_, idx) => mathBlocks[parseInt(idx)]);

  return t;
}

window.addEventListener('hashchange', async () => {
  const hash = window.location.hash.replace('#', '');
  const m = hash.match(/^preguntas-teoricas\/(\d+)$/);
  if (!m) return;
  const id = parseInt(m[1]);
  const unidades = await window.MC.loadUnidades();
  const u = unidades.find(x => x.id === id);
  const container = document.getElementById('content');
  container.innerHTML = `<button class="btn-back" onclick="window.location.hash='preguntas-teoricas'">← Volver</button><h2>Unidad ${u.id}: ${u.titulo} — Preguntas Teóricas</h2><div class="quiz" id="quiz"></div>`;
  
  let data;
  try {
    const res = await fetch(`data/preguntas-teoricas/unidad_${id}.json`);
    data = await res.json();
  } catch (e) {
    document.getElementById('quiz').innerHTML = '<p class="empty">Aún no hay preguntas para esta unidad.</p>';
    return;
  }
  
  const rawQs = data.preguntas || [];
  const quizContainer = document.getElementById('quiz');
  if (!rawQs.length) { quizContainer.innerHTML = '<p class="empty">Aún no hay preguntas para esta unidad.</p>'; return; }
  
  // Barajar preguntas y opciones una sola vez
  const qsState = shuffle([...rawQs]).map(q => ({
    q,
    options: shuffle(q.opciones.map((o, i) => ({ text: o, correct: i === q.correcta }))),
    selected: null,
    answered: false
  }));

  let currentIndex = 0;
  let viewMode = 'single'; // 'single' o 'all'

  function renderQuiz() {
    if (viewMode === 'all') {
      renderAllView();
    } else {
      renderSingleView();
    }
  }

  function renderSingleView() {
    const item = qsState[currentIndex];
    const total = qsState.length;
    
    quizContainer.innerHTML = `
      <div class="quiz-toolbar">
        <button class="btn-secondary" id="btn-toggle-view">Ver todas las preguntas</button>
        <span>Pregunta ${currentIndex + 1} de ${total}</span>
      </div>
      <div class="q">
        <p>${currentIndex + 1}. ${math(item.q.enunciado)}</p>
        <div id="options-list">
          ${item.options.map((o, j) => {
            const checked = item.selected === j ? 'checked' : '';
            const disabled = item.answered ? 'disabled' : '';
            let labelStyle = '';
            if (item.answered) {
              if (o.correct) labelStyle = 'style="color: green; font-weight: bold;"';
              else if (item.selected === j && !o.correct) labelStyle = 'style="color: red;"';
            }
            return `<label ${labelStyle}><input type="radio" name="q_single" value="${j}" ${checked} ${disabled}> ${math(o.text)}</label>`;
          }).join('')}
        </div>
        <div class="result" id="res">
          ${item.answered ? getFeedbackHtml(item) : ''}
        </div>
        <div class="quiz-nav">
          <button class="btn-secondary" id="btn-prev" ${currentIndex === 0 ? 'disabled' : ''}>← Anterior</button>
          ${!item.answered ? `<button class="btn-action" id="btn-check">Responder</button>` : ''}
          <button class="btn-secondary" id="btn-next" ${currentIndex === total - 1 ? 'disabled' : ''}>Siguiente →</button>
        </div>
      </div>
    `;

    document.getElementById('btn-toggle-view').onclick = () => { viewMode = 'all'; renderQuiz(); };
    
    const prevBtn = document.getElementById('btn-prev');
    if (prevBtn) prevBtn.onclick = () => { if (currentIndex > 0) { currentIndex--; renderQuiz(); } };
    
    const nextBtn = document.getElementById('btn-next');
    if (nextBtn) nextBtn.onclick = () => { if (currentIndex < total - 1) { currentIndex++; renderQuiz(); } };

    const checkBtn = document.getElementById('btn-check');
    if (checkBtn) {
      checkBtn.onclick = () => {
        const sel = document.querySelector('input[name="q_single"]:checked');
        if (!sel) {
          document.getElementById('res').textContent = 'Seleccioná una opción para responder.';
          return;
        }
        item.selected = parseInt(sel.value);
        item.answered = true;
        renderQuiz();
      };
    }
  }

  function renderAllView() {
    quizContainer.innerHTML = `
      <div class="quiz-toolbar">
        <button class="btn-secondary" id="btn-toggle-view">Ver de a una</button>
        <button class="btn-action" id="btn-check-all">Corregir todas</button>
      </div>
      <div id="all-questions-list"></div>
      <div class="quiz-toolbar" style="margin-top: 1rem;">
        <button class="btn-action" id="btn-check-all-bottom">Corregir todas</button>
        <span class="result" id="total-score"></span>
      </div>
    `;

    const listDiv = document.getElementById('all-questions-list');
    qsState.forEach((item, idx) => {
      const qDiv = document.createElement('div');
      qDiv.className = 'q';
      qDiv.innerHTML = `
        <p>${idx + 1}. ${math(item.q.enunciado)}</p>
        <div>
          ${item.options.map((o, j) => {
            const checked = item.selected === j ? 'checked' : '';
            const disabled = item.answered ? 'disabled' : '';
            let labelStyle = '';
            if (item.answered) {
              if (o.correct) labelStyle = 'style="color: green; font-weight: bold;"';
              else if (item.selected === j && !o.correct) labelStyle = 'style="color: red;"';
            }
            return `<label ${labelStyle}><input type="radio" name="q_all_${idx}" value="${j}" ${checked} ${disabled}> ${math(o.text)}</label>`;
          }).join('')}
        </div>
        <div class="result" id="res_all_${idx}">
          ${item.answered ? getFeedbackHtml(item) : ''}
        </div>
      `;
      listDiv.appendChild(qDiv);

      // Guardar selección al hacer clic en radio
      qDiv.querySelectorAll(`input[name="q_all_${idx}"]`).forEach(input => {
        input.onchange = (e) => {
          item.selected = parseInt(e.target.value);
        };
      });
    });

    const triggerCheckAll = () => {
      let score = 0;
      qsState.forEach((item, idx) => {
        if (item.selected !== null) {
          item.answered = true;
        } else {
          // Si no seleccionó, también marcar como respondida para mostrar respuesta correcta
          item.answered = true;
        }
        if (item.selected !== null && item.options[item.selected].correct) {
          score++;
        }
      });
      renderQuiz();
      const scoreSpan = document.getElementById('total-score');
      if (scoreSpan) scoreSpan.textContent = `Puntaje final: ${score}/${qsState.length}`;
    };

    document.getElementById('btn-toggle-view').onclick = () => { viewMode = 'single'; renderQuiz(); };
    document.getElementById('btn-check-all').onclick = triggerCheckAll;
    document.getElementById('btn-check-all-bottom').onclick = triggerCheckAll;

    // Si ya se corrigieron, mostrar puntaje acumulado
    const answeredCount = qsState.filter(i => i.answered).length;
    if (answeredCount > 0) {
      const score = qsState.filter(i => i.selected !== null && i.options[i.selected].correct).length;
      document.getElementById('total-score').textContent = `Puntaje: ${score}/${qsState.length}`;
    }
  }

  function getFeedbackHtml(item) {
    if (item.selected === null) {
      return `<p style="color: red;">✖ Sin responder.</p><p style="color: #444;">${math(item.q.explicacion || '')}</p>`;
    }
    const isCorrect = item.options[item.selected].correct;
    const symbol = isCorrect ? '✔ Correcto' : '✖ Incorrecto';
    const color = isCorrect ? 'green' : 'red';
    return `<p style="color: ${color}; font-weight: bold;">${symbol}</p><p style="color: #444;">${math(item.q.explicacion || '')}</p>`;
  }

  renderQuiz();
});

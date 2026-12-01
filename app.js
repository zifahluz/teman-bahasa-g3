const components = {
  a1: {
    title: 'Melengkapkan Teks',
    description: 'Pilih perkataan yang paling sesuai mengikut konteks.',
    sets: a1Sets
  },
  a2: {
    title: 'Menggantikan Perkataan',
    description: 'Gantikan perkataan yang kurang tepat dengan perkataan yang sesuai mengikut konteks.',
    sets: a2Sets
  }
};
const app = document.querySelector('main');
const storageKey = 'teman-bahasa-g3-progress-v1';
const statuses = {
  new: ['Belum Dimulakan', ''],
  started: ['Sedang Diusahakan', '•'],
  done: ['Selesai', '✓']
};
const filters = {};
let progress = {};
let storageAvailable = true;

try {
  progress = JSON.parse(localStorage.getItem(storageKey)) || {};
} catch {
  storageAvailable = false;
}

const escape = (value) => String(value).replace(/[&<>"']/g, character =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const normalise = (value) => value.normalize('NFC').trim().toLocaleLowerCase('ms').replace(/\s+/g, ' ');
const numberOf = (set) => Number(set.id.split('-')[1]);
const blankAnswers = () => Array(5).fill('');
const path = (...parts) => '#' + parts.join('/');
const button = (href, label, primary = false) =>
  `<a class="button${primary ? ' primary' : ''}" href="${href}">${label}</a>`;

function heading(back, backLabel, title, subtitle = '') {
  return `<div class="page-heading">
    <a class="back" href="${back}">← ${backLabel}</a>
    <h1 tabindex="-1">${title}</h1>
    ${subtitle ? `<p>${subtitle}</p>` : ''}
  </div>`;
}

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch {
    storageAvailable = false;
  }
  showSaveNotice();
}

function showSaveNotice() {
  document.querySelector('#save-notice').textContent = storageAvailable ? '' :
    'Kemajuan tidak dapat disimpan selepas tab ini ditutup atau halaman dimuat semula.';
}

function home() {
  return `<div class="intro">
    <h1 tabindex="-1">Apakah yang ingin kamu pelajari hari ini?</h1>
    <p>Kuasai kemahiran bahasa melalui nota ringkas dan latihan interaktif.</p>
  </div>
  <div class="grid">
  ${Object.entries(components).map(([id, component]) => `
    <article class="card component-card ${id}">
      <img src="assets/${id}-hero.webp" width="768" height="512" alt="">
      <div class="card-content">
        <h2>${component.title}</h2>
        <p>${component.description}</p>
        <a class="button primary" href="${path(id)}" aria-label="Pilih ${component.title}">Pilih Komponen →</a>
      </div>
    </article>`).join('')}
  </div>`;
}

function componentPage(id, component) {
  const book = '<path d="M3 5h6a3 3 0 0 1 3 3v12a4 4 0 0 0-4-3H3zM21 5h-6a3 3 0 0 0-3 3v12a4 4 0 0 1 4-3h5z"/>';
  const pencil = '<path d="m14 6 4 4M4 20l4-.8L20 7l-4-4L4 15zM12 20h8"/>';
  const paths = [
    ['Nota Bahasa', 'Pelajari teknik menjawab soalan dengan berkesan.', 'nota', 'Baca Nota', book],
    ['Mulakan Latihan', 'Uji kefahaman kamu melalui latihan interaktif.', 'latihan', 'Senarai Soalan', pencil]
  ];
  return heading(path('utama'), 'Laman Utama', component.title, component.description) +
    `<div class="grid">${paths.map(([title, description, route, label, icon]) =>
      `<article class="card card-content">
        <svg class="path-icon" viewBox="0 0 24 24" aria-hidden="true">${icon}</svg>
        <h2>${title}</h2><p>${description}</p>${button(path(id, route), label + ' →', true)}
      </article>`).join('')}</div>`;
}

function notesPage(id, component) {
  const notes = revisionNotes[id];
  return `<div class="detail">
    ${heading(path(id), component.title, 'Nota Bahasa', component.title)}
    <section class="panel card">
      <h2>Langkah menjawab</h2>
      <ol class="steps">${notes.steps.map(([step, hint]) => `<li><strong>${step}</strong> ${hint}</li>`).join('')}</ol>
    </section>
    ${notes.types ? `<section class="panel card"><h2>Golongan kata</h2>
      <dl class="types">${notes.types.map(([label, description]) => `<div><dt>${label}</dt><dd>${description}</dd></div>`).join('')}</dl>
    </section>` : ''}
    <section class="panel card examples">
      <h2>Contoh Berpandu</h2>
      ${notes.examples.map(([prompt, choices, explanation]) => `
        <details><summary>${prompt}</summary><p><strong>${choices}</strong></p><p>${explanation}</p></details>`).join('')}
    </section>
    ${button(path(id, 'latihan'), 'Mulakan Latihan →', true)}
  </div>`;
}

function statusFor(set) {
  const record = progress[set.id];
  if (record?.draft?.some(answer => normalise(answer))) return 'started';
  return record?.latest ? 'done' : 'new';
}

function bankPage(id, component) {
  const themes = [...new Set(component.sets.map(set => set.theme))].sort((a, b) => a.localeCompare(b, 'ms'));
  const options = values => values.map(([value, label]) => `<option value="${value}">${label}</option>`).join('');
  return heading(path(id), component.title, 'Senarai Soalan', component.title) +
    `<form id="filters" class="panel card filters" aria-label="Tapis set">
      <label>Tema<select name="theme">${options([['', 'Semua tema'], ...themes.map(theme => [theme, theme])])}</select></label>
      <label>Kemajuan<select name="status">${options([['', 'Semua status'], ...Object.entries(statuses).map(([value, [label]]) => [value, label])])}</select></label>
    </form>
    <div class="toolbar">
      <p id="count" aria-live="polite"></p>
      <button type="button" id="reset-component"${component.sets.some(set => progress[set.id]) ? '' : ' hidden'}>Padam kemajuan komponen</button>
    </div>
    <div class="grid set-grid" id="set-list"></div>`;
}

function mountBank(id, component) {
  const form = document.querySelector('#filters');
  form.theme.value = filters[id]?.theme ?? '';
  form.status.value = filters[id]?.status ?? '';

  function updateList() {
    const { value: theme } = form.theme;
    const { value: status } = form.status;
    filters[id] = { theme, status };
    const shown = component.sets.filter(set => (!theme || set.theme === theme) && (!status || statusFor(set) === status));
    document.querySelector('#count').textContent = `${shown.length} daripada ${component.sets.length} set`;
    document.querySelector('#set-list').innerHTML = shown.map(set => {
      const state = statusFor(set);
      const [label, symbol] = statuses[state];
      return `<a class="card set-card" href="${path(id, 'latihan', set.id)}">
        <img src="${set.illustration}" width="68" height="68" loading="lazy" alt="">
        <div><small>Set ${numberOf(set)} · ${set.theme}</small><h2>${set.title}</h2></div>
        <span class="state ${state}" role="img" aria-label="${label}" title="${label}">${symbol}</span>
      </a>`;
    }).join('') || '<p>Tiada set yang sepadan dengan tapisan ini.</p>';
  }

  updateList();
  form.addEventListener('change', updateList);
  document.querySelector('#reset-component').addEventListener('click', event => {
    if (!confirm('Padam semua jawapan dan markah bagi komponen ini pada peranti ini?')) return;
    component.sets.forEach(set => delete progress[set.id]);
    save();
    event.currentTarget.hidden = true;
    updateList();
    form.theme.focus();
  });
}

function exercisePage(id, set, answers) {
  const isSelection = id === 'a1';
  const first = isSelection ? 1 : 6;
  const wordOptions = isSelection ? set.words.map((word, index) =>
    `<option value="${word}">${String.fromCharCode(65 + index)} · ${word}</option>`).join('') : '';
  const passage = set.passage.replace(/\{(\d)\}/g, (_, token) => {
    const index = Number(token) - 1;
    const number = first + index;
    return isSelection ?
      `<select name="q${index}" aria-label="Soalan ${number}"><option value="">${number}. Pilih</option>${wordOptions}</select>` :
      `<mark><a href="#q${index}" data-focus="q${index}">${number}. <u>${set.questions[index].original}</u></a></mark>`;
  });
  return `<div class="detail">
    ${heading(path(id, 'latihan'), 'Senarai Soalan', set.title, `Set ${numberOf(set)} · ${set.source} · 10 markah`)}
    <form id="exercise" autocomplete="off">
      <section class="panel card" aria-label="Petikan">
        <p><strong>${isSelection ?
          'Pilih sepatah perkataan daripada senarai bagi setiap tempat kosong.' :
          'Gantikan setiap perkataan bergaris dengan perkataan yang sesuai.'}</strong></p>
        ${isSelection ? `<ul class="wordbank" aria-label="Senarai perkataan">${set.words.map((word, index) =>
          `<li><strong>${String.fromCharCode(65 + index)}</strong> ${word}</li>`).join('')}</ul>` : ''}
        <p class="passage">${passage}</p>
      </section>
      ${isSelection ? '' : `<section class="panel card"><h2>Jawapan Kamu</h2><ol class="answers">
        ${set.questions.map((item, index) => `<li><label for="q${index}">${6 + index}. ${item.original}</label>
          <input id="q${index}" name="q${index}" value="${escape(answers[index])}" maxlength="50" spellcheck="false" autocapitalize="off">
          </li>`).join('')}</ol></section>`}
      <div class="actions"><button class="primary" type="submit">Semak Jawapan</button>
      ${progress[set.id]?.latest ? button(path(id,'latihan',set.id,'maklum-balas'), 'Markah Terkini') : ''}</div>
    </form>
  </div>`;
}

function mountExercise(id, set, answers) {
  const form = document.querySelector('#exercise');
  answers.forEach((answer, index) => { form.elements[`q${index}`].value = answer; });
  form.querySelectorAll('[data-focus]').forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    document.getElementById(link.dataset.focus).focus();
  }));
  const read = () => set.questions.map((_, index) => form.elements[`q${index}`].value);
  form.addEventListener('input', () => {
    const record = progress[set.id] ?? {};
    progress[set.id] = { ...record, draft: read() };
    save();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const submitted = read();
    if (submitted.some(answer => !normalise(answer)) &&
      !confirm('Ada soalan yang belum dijawab. Semak jawapan sekarang?')) return;
    const score = mark(set, submitted).filter(item => item.correct).length * 2;
    const record = progress[set.id] ?? {};
    progress[set.id] = { latest: { answers: submitted, score }, best: Math.max(record.best ?? 0, score) };
    save();
    location.hash = path(id, 'latihan', set.id, 'maklum-balas');
  });
}

function mark(set, answers) {
  return set.questions.map((question, index) => {
    const given = normalise(answers[index]);
    const correct = [question.answer, ...(question.alternatives ?? [])].some(answer => normalise(answer) === given);
    return { question, correct, given, response: answers[index] };
  });
}

function feedbackPage(id, set, record) {
  const isSelection = id === 'a1';
  const first = isSelection ? 1 : 6;
  const next = components[id].sets[numberOf(set)];
  const feedback = mark(set, record.latest.answers);
  const currentScore = feedback.filter(item => item.correct).length * 2;
  const bestScore = Math.max(record.best, currentScore);
  return `<div class="detail">
    ${heading(path(id, 'latihan'), 'Senarai Soalan', 'Maklum Balas', set.title)}
    <section class="panel card">
      <p class="result-score">${currentScore}/10 markah</p>
      <p>Markah terbaik yang direkodkan: <strong>${bestScore}/10</strong></p>
      ${currentScore !== record.latest.score ? `<p class="muted">Skema jawapan telah dikemas kini. Markah asal: ${record.latest.score}/10.</p>` : ''}
      ${isSelection ? '' : '<p>Semakan automatik menggunakan senarai jawapan yang diterima. Minta guru menyemak jawapan lain yang mungkin tepat.</p>'}
      <ol class="feedback" start="${first}">${feedback.map(({ question, correct, given, response }) => `
        <li><strong>${correct ? 'Betul · 2 markah' : !given ? 'Belum dijawab · 0 markah' :
          isSelection ? 'Kurang tepat · 0 markah' : 'Perlu semakan guru · 0 markah automatik'}</strong>
          <div>Jawapan kamu: ${given ? escape(response.trim()) : '—'}</div>
          <div>Jawapan cadangan: <strong>${question.answer}</strong></div>
          ${question.alternatives?.length ? `<div>Turut diterima: ${question.alternatives.join(', ')}</div>` : ''}
          <div>${question.explanation}.</div></li>`).join('')}</ol>
    </section>
    <div class="actions"><button id="repeat" type="button">Ulang Latihan</button>
    ${next ? button(path(id,'latihan',next.id), 'Set Seterusnya →', true) : button(path(id,'latihan'), 'Senarai Soalan →', true)}</div>
  </div>`;
}

function render(moveFocus = false) {
  const [id, page, setId, section] = location.hash.slice(1).split('/');
  const component = Object.hasOwn(components, id) ? components[id] : undefined;
  const set = component?.sets.find(item => item.id === setId);
  const record = set && progress[set.id];
  const isFeedback = set && section === 'maklum-balas' && record?.latest;
  const answers = record?.draft ?? record?.latest?.answers ?? blankAnswers();
  let content;

  app.className = `frame ${component ? id : ''}`;
  document.querySelector('.home-link').toggleAttribute('hidden', !component);
  if (!component) content = home();
  else if (page === 'nota') content = notesPage(id, component);
  else if (isFeedback) content = feedbackPage(id, set, record);
  else if (set) content = exercisePage(id, set, answers);
  else if (page === 'latihan') content = bankPage(id, component);
  else content = componentPage(id, component);

  app.innerHTML = content + '<div id="save-notice" role="status"></div>';
  showSaveNotice();
  if (isFeedback) {
    document.querySelector('#repeat').addEventListener('click', () => {
      if (record.draft?.some(answer => normalise(answer)) &&
        !confirm('Mulakan percubaan baharu dan gantikan jawapan yang belum disemak?')) return;
      record.draft = blankAnswers();
      save();
      location.hash = path(id,'latihan',set.id);
    });
  } else if (set) mountExercise(id, set, answers);
  else if (page === 'latihan' && component) mountBank(id, component);

  const title = app.querySelector('h1');
  document.title = component ? `${title.textContent} · Teman Bahasa G3` : 'Teman Bahasa G3';
  if (moveFocus) {
    window.scrollTo(0, 0);
    title.focus({ preventScroll: true });
  }
}
document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  app.querySelector('h1').focus();
});
window.addEventListener('hashchange', () => render(true));
render();

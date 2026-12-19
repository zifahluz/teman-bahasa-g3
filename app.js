const components = {
  a1: {
    title: 'A1: Melengkapkan Teks',
    description: 'Pilih perkataan yang paling sesuai mengikut konteks.',
    sets: a1Sets
  },
  a2: {
    title: 'A2: Menyunting Teks',
    description: 'Gantikan perkataan yang kurang tepat dengan perkataan yang sesuai mengikut konteks.',
    sets: a2Sets
  },
  b1: {
    title: 'B1: Betul atau Salah',
    description: 'Tentukan sama ada pernyataan yang diberikan betul atau salah berdasarkan petikan.',
    sets: b1Sets
  },
  b2: {
    title: 'B2: Kefahaman Objektif',
    description: 'Baca petikan dan infografik, kemudian pilih jawapan yang paling sesuai.',
    sets: b2Sets
  },
  c: {
    title: 'C: Kefahaman Teks',
    description: 'Jawab soalan kefahaman subjektif dan nilai jawapan melalui skema berpandu.',
    sets: cSets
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
const numberOf = (set) => components[set.component.toLowerCase()].sets.indexOf(set) + 1;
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
  <div class="grid home-grid">
  ${Object.entries(components).map(([id, component]) => `
    <article class="card component-card ${id}${id==='c'?' c-prototype-card':''}">
      ${id==='c'?'':`<img src="assets/${id}-hero.webp" width="768" height="512" alt="">`}
      <div class="card-content">
        <h2>${component.title}${id==='c'?' <small class="c-prototype-label">Prototaip</small>':''}</h2>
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
    ['Mulakan Latihan', 'Uji kefahaman kamu melalui latihan interaktif.', 'latihan', 'Senarai Soalan', pencil],
    ['Nota Bahasa', 'Pelajari teknik menjawab soalan dengan berkesan.', 'nota', 'Baca Nota', book]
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
  return `<div class="detail notes">
    ${heading(path(id), component.title, 'Nota Bahasa', component.title)}
    ${notes.overview ? `<section class="panel card"><h2>Apakah yang diuji?</h2><p>${notes.overview}</p><dl class="types">${notes.verdicts.map(([label, description]) => `<div><dt>${label}</dt><dd>${description}</dd></div>`).join('')}</dl></section>` : ''}
    <section class="panel card notes-steps">
      <h2>Langkah menjawab</h2>
      <ol class="steps">${notes.steps.map(([step, hint]) => `<li><strong>${step}</strong><span>${hint}</span></li>`).join('')}</ol>
    </section>
    ${notes.types ? `<section class="panel card"><h2>Golongan kata</h2>
      <dl class="types">${notes.types.map(([label, description]) => `<div><dt>${label}</dt><dd>${description}</dd></div>`).join('')}</dl>
    </section>` : ''}
    ${notes.checks ? `<section class="panel card"><h2>Perkara yang perlu diberi perhatian</h2><dl class="types">${notes.checks.map(([label, description]) => `<div><dt>${label}</dt><dd>${description}</dd></div>`).join('')}</dl></section>` : ''}
    <section class="panel card examples">
      <h2>Contoh Berpandu</h2>
      ${notes.examplePassage ? `<h3>Petikan contoh</h3><p>${notes.examplePassage}</p><p class="muted">Baca setiap pernyataan, tentukan jawapan kamu, kemudian klik pernyataan untuk melihat jawapan dan penerangannya.</p>` : ''}
      ${notes.examples.map(([prompt, choices, explanation]) => `
        <details><summary>${prompt}</summary><p><strong>${choices}</strong></p><p>${explanation}</p></details>`).join('')}
    </section>
    ${button(path(id, 'latihan'), 'Mulakan Latihan →', true)}
  </div>`;
}

function statusFor(set) {
  const record = progress[set.id];
  if (record?.draft?.some(answer => normalise(answer)) || record?.draftEvidence?.some(list => list.length)) return 'started';
  return record?.latest ? 'done' : 'new';
}

function bankPage(id, component) {
  const options = values => values.map(([value, label]) => `<option value="${value}">${label}</option>`).join('');
  return heading(path(id), component.title, 'Senarai Soalan', component.title) +
    `<form id="filters" class="panel card filters" aria-label="Tapis set">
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
  form.status.value = filters[id]?.status ?? '';

  function updateList() {
    const { value: status } = form.status;
    filters[id] = { status };
    const shown = component.sets.filter(set => !status || statusFor(set) === status);
    document.querySelector('#count').textContent = `${shown.length} daripada ${component.sets.length} set`;
    document.querySelector('#set-list').innerHTML = shown.map(set => {
      const state = statusFor(set);
      const [label, symbol] = statuses[state];
      return `<a class="card set-card${set.illustration ? '' : ' no-thumb'}" href="${path(id, 'latihan', set.id)}">
        ${set.illustration ? `<img src="${set.illustration}" width="68" height="68" loading="lazy" alt="">` : ""}
        <div class="set-card-copy"><small>Latihan ${numberOf(set)}</small><h2>${escape(set.title)}</h2></div>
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
    form.status.focus();
  });
}

function exercisePage(id, set, answers) {
  const isSelection = id === 'a1';
  const first = isSelection ? 1 : 6;
  const passage = set.passage.replace(/\{(\d)\}/g, (_, token) => {
    const index = Number(token) - 1;
    const number = first + index;
    return isSelection ?
      `<button type="button" class="slot" data-slot="${index}" aria-label="Soalan ${number}, kosong">${number}.&nbsp;______</button>` :
      `<mark><a href="#q${index}" data-focus="q${index}">${number}.&nbsp;<u>${set.questions[index].original}</u></a></mark>`;
  });
  return `<div class="detail">
    ${heading(path(id, 'latihan'), 'Senarai Soalan', `Latihan ${numberOf(set)} · ${escape(set.title)}`, '10 markah')}
    <form id="exercise" autocomplete="off">
      <section class="panel card" aria-label="Petikan">
        <p><strong>${isSelection ?
          'Seret perkataan ke tempat kosong. Kamu juga boleh pilih perkataan, kemudian pilih tempat kosong.' :
          'Gantikan setiap perkataan bergaris dengan perkataan yang sesuai.'}</strong></p>
        ${isSelection ? `<ul class="wordbank" aria-label="Senarai perkataan">${set.words.map((word, index) =>
          `<li><button type="button" class="word-tile" data-word="${index}" aria-pressed="false"><span aria-hidden="true">${String.fromCharCode(65 + index)}</span> ${word}</button></li>`).join('')}</ul><div class="a1-tools"><button type="button" id="clear-slot" disabled>Kosongkan Ruang</button><p id="a1-status" role="status"></p></div>` : ''}
        <p class="passage">${passage}</p>
      </section>
      ${isSelection ? '' : `<section class="panel card"><h2>Jawapan Kamu</h2><ol class="answers">
        ${set.questions.map((item, index) => `<li><label for="q${index}">${6 + index}. ${item.original}</label>
          <input id="q${index}" name="q${index}" value="${escape(answers[index])}" maxlength="50" spellcheck="false" autocapitalize="off">
          </li>`).join('')}</ol></section>`}
      <div class="actions"><button class="primary" type="submit" disabled>Semak Jawapan</button><p id="attempt-status" role="status">Jawab kelima-lima soalan sebelum menyemak.</p>
      </div>
      <section id="inline-feedback" class="panel card" aria-label="Maklum balas" hidden></section>
    </form>
  </div>`;
}

function mountWordBank(form, set, answers, persist) {
  const slots = [...form.querySelectorAll('[data-slot]')];
  const tiles = [...form.querySelectorAll('[data-word]')];
  const clear = form.querySelector('#clear-slot');
  const status = form.querySelector('#a1-status');
  let selectedWord = '';
  let selectedSlot = null;
  let pointer = null;
  let suppressClick = false;

  function paint() {
    slots.forEach((slot, index) => {
      const word = answers[index];
      slot.textContent = `${index + 1}.\u00a0${word || '______'}`;
      slot.setAttribute('aria-label', `Soalan ${index + 1}, ${word || 'kosong'}`);
      slot.setAttribute('aria-pressed', String(selectedSlot === index));
    });
    tiles.forEach((tile, index) => {
      tile.setAttribute('aria-pressed', String(selectedWord === set.words[index]));
      tile.classList.toggle('used', answers.includes(set.words[index]));
    });
    clear.disabled = selectedSlot === null || !answers[selectedSlot];
  }

  function place(word, index) {
    const previous = answers.indexOf(word);
    if (previous >= 0 && previous !== index) answers[previous] = '';
    answers[index] = word;
    selectedWord = '';
    selectedSlot = index;
    paint();
    persist(answers.slice());
    status.textContent = `${word} di ruang ${index + 1}.`;
    slots[index].focus({ preventScroll: true });
  }

  tiles.forEach((tile, index) => {
    const word = set.words[index];
    tile.addEventListener('click', () => {
      if (suppressClick) return;
      if (selectedSlot !== null && !selectedWord) {
        place(word, selectedSlot);
        selectedSlot = null;
        paint();
        return;
      }
      selectedWord = selectedWord === word ? '' : word;
      selectedSlot = null;
      paint();
      status.textContent = selectedWord ? `${word} dipilih. Pilih tempat kosong.` : '';
    });
    tile.addEventListener('pointerdown', event => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      suppressClick = false;
      pointer = { word, x: event.clientX, y: event.clientY, moved: false };
      tile.setPointerCapture(event.pointerId);
    });
    tile.addEventListener('pointermove', event => {
      if (!pointer) return;
      pointer.moved ||= Math.hypot(event.clientX - pointer.x, event.clientY - pointer.y) > 7;
      if (!pointer.moved) return;
      const target = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-slot]');
      slots.forEach(slot => slot.classList.toggle('drop-target', slot === target));
    });
    tile.addEventListener('pointerup', event => {
      if (!pointer) return;
      if (pointer.moved) {
        const target = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-slot]');
        suppressClick = true;
        if (target) {
          place(pointer.word, Number(target.dataset.slot));
          selectedSlot = null;
          paint();
        }
        setTimeout(() => { suppressClick = false; }, 0);
      }
      pointer = null;
      slots.forEach(slot => slot.classList.remove('drop-target'));
    });
    tile.addEventListener('pointercancel', () => {
      pointer = null;
      slots.forEach(slot => slot.classList.remove('drop-target'));
    });
  });

  slots.forEach((slot, index) => {
    slot.addEventListener('click', () => {
      if (selectedWord) {
        place(selectedWord, index);
        selectedSlot = null;
        paint();
        return;
      }
      selectedSlot = selectedSlot === index ? null : index;
      paint();
      status.textContent = selectedSlot === null ? '' : `Ruang ${index + 1} dipilih. Pilih perkataan.`;
    });
    slot.addEventListener('keydown', event => {
      if (!['Delete','Backspace'].includes(event.key) || !answers[index]) return;
      event.preventDefault();
      selectedSlot = index;
      remove();
    });
  });

  function remove() {
    answers[selectedSlot] = '';
    status.textContent = `Ruang ${selectedSlot + 1} dikosongkan.`;
    slots[selectedSlot].focus({ preventScroll: true });
    selectedSlot = null;
    paint();
    persist(answers.slice());
  }

  clear.addEventListener('click', remove);
  paint();
}

function mountExercise(id, set, answers) {
  const form = document.querySelector('#exercise');
  const feedback = form.querySelector('#inline-feedback');
  const draft = id === 'a1' ? answers.map(answer => set.words.includes(answer) ? answer : '') : answers.slice();
  form.querySelectorAll('[data-focus]').forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    document.getElementById(link.dataset.focus).focus();
  }));
  const read = () => id === 'a1' ? draft.slice() : set.questions.map((_, index) => form.elements[`q${index}`].value);
  const submitButton = form.querySelector('[type="submit"]');
  const updateSubmit = () => {
    const count = read().filter(answer => normalise(answer)).length;
    submitButton.disabled = count !== 5;
    form.querySelector('#attempt-status').textContent = count === 5 ? 'Semua soalan telah dijawab.' : `${count}/5 soalan telah dijawab.`;
  };
  function clearFeedback() {
    feedback.hidden = true;
    feedback.innerHTML = '';
    form.querySelectorAll('.answer-correct, .answer-wrong').forEach(control => {
      control.classList.remove('answer-correct', 'answer-wrong');
      control.removeAttribute('aria-invalid');
    });
  }
  function showFeedback(record, moveFocus) {
    const results = mark(set, record.latest.answers);
    const inputs = form.querySelectorAll(id === 'a1' ? '[data-slot]' : '.answers input');
    const markedWords = form.querySelectorAll('.passage mark');
    results.forEach(({ correct }, index) => {
      inputs[index].classList.toggle('answer-correct', correct);
      inputs[index].classList.toggle('answer-wrong', !correct);
      inputs[index].setAttribute('aria-invalid', String(!correct));
      markedWords[index]?.classList.toggle('answer-correct', correct);
      markedWords[index]?.classList.toggle('answer-wrong', !correct);
    });
    feedback.innerHTML = inlineFeedback(id, set, record, results);
    feedback.hidden = false;
    feedback.querySelector('#repeat').addEventListener('click', () => {
      record.draft = blankAnswers();
      save();
      render(true);
    });
    if (moveFocus) feedback.querySelector('h2').focus();
  }
  function persist(values) {
    clearFeedback();
    const record = progress[set.id] ?? {};
    progress[set.id] = { ...record, draft: values };
    updateSubmit();
    save();
  }
  if (id === 'a1') mountWordBank(form, set, draft, persist);
  else form.addEventListener('input', () => persist(read()));
  form.addEventListener('submit', event => {
    event.preventDefault();
    const submitted = read();
    if (submitted.some(answer => !normalise(answer))) return;
    const score = mark(set, submitted).filter(item => item.correct).length * 2;
    const record = progress[set.id] ?? {};
    progress[set.id] = { latest: { answers: submitted, score }, best: Math.max(record.best ?? 0, score) };
    save();
    showFeedback(progress[set.id], true);
  });
  updateSubmit();
  const record = progress[set.id];
  if (record?.latest && !record.draft) showFeedback(record, false);
}

function mark(set, answers) {
  return set.questions.map((question, index) => {
    const given = normalise(answers[index]);
    const correct = [question.answer, ...(question.alternatives ?? [])].some(answer => normalise(answer) === given);
    return { question, correct, given, response: answers[index] };
  });
}

function inlineFeedback(id, set, record, results) {
  const first = id === 'a1' ? 1 : 6;
  const next = components[id].sets[numberOf(set)];
  const score = results.filter(result => result.correct).length * 2;
  const missed = results.filter(result => !result.correct);
  const details = results.map((result,index) => ({...result,number:first+index}));
  return `<h2 tabindex="-1">Maklum Balas</h2>
    <p>Hijau menunjukkan jawapan yang diterima. Merah menunjukkan jawapan yang perlu disemak.</p>
    <p class="result-score">${score/2}/5 jawapan betul (${score}/10 markah)</p>
    <p>Markah terbaik yang direkodkan: <strong>${Math.max(record.best, score)}/10</strong></p>
    ${score !== record.latest.score ? `<p>Markah asal sebelum skema dikemas kini: ${record.latest.score}/10.</p>` : ''}
    ${`<ul class="feedback">${details.map(({ question, given, response, number, correct }) => `
      <li><strong>Soalan ${number} · ${correct ? 'Betul' : !given ? 'Belum dijawab' : id === 'a1' ? 'Kurang tepat' : 'Belum diterima oleh sistem'}</strong>
      <div>Jawapan kamu: ${given ? escape(response.trim()) : '—'}</div>
      <div>Jawapan cadangan: <strong>${question.answer}</strong>${question.wordClass ? ` · ${question.wordClass}` : ''}</div>
      ${question.alternatives?.length ? `<div>Turut diterima: ${question.alternatives.join(', ')}</div>` : ''}
      <div>${question.explanation}.</div></li>`).join('')}</ul>`}
    ${id === 'a2' && missed.some(result => result.given) ? '<p>Jika jawapan lain juga sesuai dengan konteks, minta guru menyemaknya.</p>' : ''}
    <div class="actions"><button id="repeat" type="button">Cuba Lagi</button>
    ${next ? button(path(id,'latihan',next.id), 'Latihan Seterusnya →', true) : button(path(id,'latihan'), 'Senarai Soalan →', true)}</div>`;
}

function render(moveFocus = false) {
  const [id, page, setId] = location.hash.slice(1).split('/');
  const component = Object.hasOwn(components, id) ? components[id] : undefined;
  const set = component?.sets.find(item => item.id === setId);
  const record = set && progress[set.id];
  const answers = record?.draft ?? record?.latest?.answers ?? blankAnswers();
  let content;

  app.className = `frame ${component ? id : ''}`;
  document.body.classList.toggle('printable-exercise', !!set && page !== 'nota');
  document.querySelector('.home-link').toggleAttribute('hidden', !component);
  if (!component) content = home();
  else if (component.pending && page === 'latihan') content = heading(path(id), component.title, 'Senarai Soalan', component.title) +
    '<section class="panel card"><p>Bahan latihan akan ditambah.</p></section>';
  else if (page === 'nota') content = notesPage(id, component);
  else if (set) content = id === 'b1' ? b1Page(set) : id === 'b2' ? b2Page(set) : id === 'c' ? cPage(set) : exercisePage(id, set, answers);
  else if (page === 'latihan') content = bankPage(id, component);
  else content = componentPage(id, component);

  app.innerHTML = content + '<div id="save-notice" role="status"></div>';
  showSaveNotice();
  if (set && id === 'b1') mountB1(set, record);
  else if (set && id === 'b2') mountB2(set, record);
  else if (set && id === 'c') mountC(set, record);
  else if (set) mountExercise(id, set, answers);
  else if (page === 'latihan' && component && !component.pending) mountBank(id, component);

  if (set && page !== 'nota') mountWorksheet(id, set);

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


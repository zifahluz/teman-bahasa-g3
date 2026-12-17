const b1Sets = [
  {
    "id": "b1-01",
    "component": "B1",
    "title": "Projek Mural dan Latihan di Kedai",
    "texts": [
      {
        "paragraphs": [
          [
            "Mei Ling sangat gemar melukis tetapi jarang menunjukkan hasil lukisannya kepada sesiapa.",
            "Apabila Kelab Seni sekolahnya mencari pelajar untuk melukis mural di dinding kantin, rakan baiknya, Farhana, telah mendaftarkan nama Mei Ling tanpa memberitahunya terlebih dahulu.",
            "Mei Ling berasa marah dan hampir menarik diri.",
            "Namun, setelah melihat dinding kantin yang kusam dan pudar, dia mula membayangkan warna-warna ceria yang dapat menghidupkan suasana di situ."
          ],
          [
            "Selama sebulan, Mei Ling dan ahli kumpulannya bekerja setiap petang selepas waktu sekolah.",
            "Mei Ling yang selama ini pendiam mula memberikan cadangan tentang susunan warna dan reka bentuk mural itu.",
            "Ada kalanya, cadangannya ditolak, tetapi dia tidak berkecil hati.",
            "Pada hari mural itu dirasmikan, pengetua memuji hasil kerja kumpulan tersebut.",
            "Mei Ling tersenyum lebar apabila Farhana berbisik, “Nasib baik aku daftarkan nama kau!”"
          ]
        ]
      },
      {
        "paragraphs": [
          [
            "Semasa cuti sekolah, Arvind ditawarkan peluang untuk membantu bapa saudaranya, Encik Suresh, di kedai membaiki peralatan elektrik miliknya.",
            "Arvind menyangka dia akan terus diajar membaiki kipas dan periuk nasi.",
            "Sebaliknya, selama seminggu dia hanya ditugaskan untuk menyusun alat ganti, mencatat butiran pelanggan dan membersihkan kedai.",
            "Arvind berasa bosan, tetapi dia tetap melakukan tugasnya dengan teliti."
          ],
          [
            "Pada minggu kedua, Encik Suresh meminta Arvind mencari sebatang skru kecil untuk membaiki kipas seorang pelanggan.",
            "Dalam masa beberapa saat sahaja, Arvind menemui skru itu kerana dia sendiri yang menyusun semua alat ganti di kedai tersebut.",
            "Encik Suresh tersenyum lalu menerangkan bahawa seorang juruteknik yang baik mesti tahu menyusun peralatannya dengan kemas.",
            "Sejak hari itu, Arvind diberi peluang untuk membaiki peralatan di bawah pengawasan bapa saudaranya."
          ]
        ]
      }
    ],
    "questions": [
      {
        "number": 11,
        "text": 0,
        "statement": "Mei Ling tidak menyertai projek mural itu atas kehendaknya sendiri.",
        "answer": "Betul",
        "evidence": [
          1,
          2
        ],
        "explanation": "Farhana mendaftarkan nama Mei Ling tanpa memberitahunya. Mei Ling juga berasa marah dan hampir menarik diri."
      },
      {
        "number": 12,
        "text": 0,
        "statement": "Penglibatan dalam projek itu telah menjadikan Mei Ling lebih yakin untuk menyuarakan pendapatnya.",
        "answer": "Betul",
        "evidence": [
          5
        ],
        "explanation": "Mei Ling yang dahulunya pendiam mula memberikan cadangan tentang susunan warna dan reka bentuk mural."
      },
      {
        "number": 13,
        "text": 0,
        "statement": "Mei Ling berasa kecewa kerana tidak semua ideanya diterima oleh ahli kumpulan.",
        "answer": "Salah",
        "evidence": [
          6
        ],
        "explanation": "Walaupun cadangannya ditolak, Mei Ling tidak berkecil hati."
      },
      {
        "number": 14,
        "text": 1,
        "statement": "Arvind menyuarakan rasa tidak puas hatinya kepada Encik Suresh kerana diberi tugas yang remeh.",
        "answer": "Salah",
        "evidence": [
          3
        ],
        "explanation": "Arvind berasa bosan tetapi tetap melakukan tugasnya dengan teliti. Petikan tidak menyatakan bahawa dia menyuarakan rasa tidak puas hatinya."
      },
      {
        "number": 15,
        "text": 1,
        "statement": "Tugas-tugas yang dianggap membosankan oleh Arvind sebenarnya merupakan sebahagian daripada latihannya.",
        "answer": "Betul",
        "evidence": [
          5,
          6
        ],
        "explanation": "Arvind dapat menemukan skru dengan cepat kerana dia menyusun alat ganti. Encik Suresh menjelaskan bahawa juruteknik yang baik mesti tahu menyusun peralatan dengan kemas."
      }
    ]
  }
];

const b1Palette = [
  { name:'Merah jambu', color:'#f8d9e6', edge:'#b96889' },
  { name:'Jingga', color:'#fce2c8', edge:'#bc7940' },
  { name:'Hijau', color:'#dcefd8', edge:'#56815a' },
  { name:'Ungu', color:'#e8dcf7', edge:'#8563ab' },
  { name:'Biru', color:'#d9e9fa', edge:'#527caa' }
];
const b1EmptyEvidence = () => Array.from({length:5},()=>[]);
const b1EvidenceCorrect = (question, chosen) => {
  const actual = [...new Set(chosen || [])].sort((a,b)=>a-b);
  const expected = [...question.evidence].sort((a,b)=>a-b);
  return actual.length === expected.length && actual.every((v,i)=>v===expected[i]);
};
function b1Mark(set, answers, evidence) {
  return set.questions.map((q,i)=>{
    const answerCorrect=answers[i]===q.answer;
    const evidenceCorrect=b1EvidenceCorrect(q,evidence[i]);
    return {q,answerCorrect,evidenceCorrect,correct:answerCorrect&&evidenceCorrect};
  });
}

function b1Page(set) {
  return '<div class="b1-exercise">' +
    heading(path('b1','latihan'),'Senarai Soalan','Latihan '+numberOf(set)+' · '+escape(set.title),'10 markah')+
    '<section class="panel card b1-instructions"><h2>Arahan</h2><ol><li>Baca kedua-dua teks. Tentukan sama ada setiap pernyataan betul atau salah.</li><li>Tekan pen penyerlah di sebelah soalan, kemudian tekan ayat yang menjadi bukti dalam teks. Kamu boleh memilih lebih daripada satu ayat. Tekan sekali lagi untuk membuang serlahan.</li><li>Semak kelima-lima jawapan. Setiap soalan bernilai 2 markah: jawapan dan bukti mesti tepat untuk mendapat markah.</li></ol></section>'+
    '<form id="b1-exercise">'+set.texts.map((t,ti)=>{
      let si=0;
      const paragraphs=t.paragraphs.map(p=>'<p>'+p.map(s=>'<span class="b1-sentence" role="button" tabindex="0" aria-pressed="false" data-text="'+ti+'" data-sentence="'+(si++)+'">'+escape(s)+'</span>').join(' ')+'</p>').join('');
      return '<section class="panel card b1-text-section"><h2>Teks '+(ti+1)+'</h2><div class="b1-layout"><div class="b1-reading"><div class="b1-reading-toolbar"><p data-pen-status="'+ti+'" aria-live="polite">Pilih pen penyerlah di sebelah soalan.</p><button type="button" class="b1-back-question" data-back-question="'+ti+'" hidden>Ke soalan</button></div><div class="b1-passage">'+paragraphs+'</div></div><div class="b1-statements"><h3>Pernyataan</h3>'+
      set.questions.map((q,i)=>q.text!==ti?'': '<fieldset class="b1-question" id="b1-q-'+i+'" style="--pen:'+b1Palette[i].color+';--pen-edge:'+b1Palette[i].edge+'"><legend>Soalan '+q.number+'</legend><p>'+escape(q.statement)+'</p><div class="b1-choices">'+['Betul','Salah'].map(v=>'<label><input type="radio" name="b1-answer-'+i+'" value="'+v+'"><span>'+v+'</span></label>').join('')+'</div><div class="b1-evidence-tools"><button type="button" class="b1-pen" data-pen="'+i+'" aria-pressed="false" aria-label="Pen penyerlah Soalan '+q.number+' – '+b1Palette[i].name+'"><span class="b1-pen-icon" aria-hidden="true"></span> Serlahkan</button><button type="button" class="b1-clear" data-clear-evidence="'+i+'" aria-label="Padam serlahan Soalan '+q.number+'">Padam</button></div><p class="b1-evidence-count" data-evidence-count="'+i+'" aria-live="polite"></p></fieldset>').join('')+'</div></div></section>';
    }).join('')+
    '<div class="actions b1-actions"><button type="submit" class="primary" disabled>Semak Jawapan</button><p id="b1-status" role="status">Jawab kelima-lima soalan dan serlahkan bukti bagi setiap soalan.</p></div><section class="panel card" id="b1-feedback" aria-label="Maklum balas" hidden></section></form></div>';
}
function mountB1(set, record) {
  const form=document.querySelector('#b1-exercise');
  const initial=record?.draft || record?.latest?.answers || blankAnswers();
  let answers=initial.slice();
  let evidence=(record?.draft ? record.draftEvidence : record?.latest?.evidence) || b1EmptyEvidence();
  evidence=evidence.map(e=>[...e]);
  let active=null, locked=!!record?.latest&&!record?.draft;
  const submit=form.querySelector('[type=submit]');
  const feedback=form.querySelector('#b1-feedback');
  function paint() {
    const complete=answers.every(Boolean)&&evidence.every(a=>a.length>0);
    form.querySelectorAll('input[type=radio]').forEach(input=>{
      const i=Number(input.name.split('-').pop());
      input.checked=answers[i]===input.value; input.disabled=locked;
    });
    form.querySelectorAll('[data-pen]').forEach(el=>{
      const i=Number(el.dataset.pen);
      el.setAttribute('aria-pressed',String(i===active)); el.disabled=locked;
    });
    form.querySelectorAll('[data-clear-evidence]').forEach(el=>{
      const i=Number(el.dataset.clearEvidence); el.disabled=locked||!evidence[i].length;
    });
    form.querySelectorAll('[data-evidence-count]').forEach(el=>{
      const i=Number(el.dataset.evidenceCount);
      el.textContent=evidence[i].length+' ayat diserlahkan';
    });
    form.querySelectorAll('[data-sentence]').forEach(el=>{
      const ti=Number(el.dataset.text), si=Number(el.dataset.sentence);
      const selected=set.questions.map((q,i)=>q.text===ti&&evidence[i].includes(si)?i:-1).filter(i=>i>=0);
      const colors=selected.map(i=>b1Palette[i].color);
      el.style.background=colors.length===1?colors[0]:colors.length>1?'linear-gradient(to bottom,'+colors.map((c,k)=>c+' '+(k/colors.length*100)+'% '+((k+1)/colors.length*100)+'%').join(',')+')':'';
      el.classList.toggle('highlighted',!!selected.length);
      el.classList.toggle('b1-selectable',!locked&&active!==null&&set.questions[active].text===ti);
      el.setAttribute('aria-pressed',String(active!==null&&selected.includes(active)));
      el.setAttribute('aria-disabled',String(locked||active===null||set.questions[active].text!==ti));
      el.title=selected.length?'Diserlahkan: '+selected.map(i=>'Soalan '+set.questions[i].number).join(', '):'';
      el.setAttribute('aria-label',el.textContent+(el.title?' · '+el.title:''));
    });
    form.querySelectorAll('[data-pen-status]').forEach(el=>{
      const ti=Number(el.dataset.penStatus);
      const isActive=active!==null&&set.questions[active].text===ti&&!locked;
      el.textContent=locked?'Serlahan jawapan kamu':isActive?'Pen aktif: Soalan '+set.questions[active].number+' ('+b1Palette[active].name+')':'Pilih pen penyerlah di sebelah soalan.';
      el.style.background=isActive?b1Palette[active].color:'';
      form.querySelector('[data-back-question="'+ti+'"]').hidden=!isActive;
    });
    submit.disabled=locked||!complete;
    form.querySelector('#b1-status').textContent=locked?'Jawapan telah disemak.':complete?'Semua jawapan dan bukti telah dipilih.':'Jawab kelima-lima soalan dan serlahkan bukti bagi setiap soalan.';
  }
  function persist(){
    const existing=progress[set.id]||{};
    progress[set.id]={...existing,draft:answers.slice(),draftEvidence:evidence.map(e=>e.slice())};
    save();paint();
  }
  function toggleSentence(el){
    if(locked)return;
    const ti=Number(el.dataset.text),si=Number(el.dataset.sentence);
    if(active===null||set.questions[active].text!==ti){
      form.querySelector('[data-pen-status="'+ti+'"]').textContent='Pilih pen penyerlah bagi soalan dalam teks ini dahulu.';
      return;
    }
    const list=evidence[active];
    if(list.includes(si)) evidence[active]=list.filter(n=>n!==si); else evidence[active]=[...list,si];
    persist();
  }
  form.addEventListener('change',e=>{
    if(locked||!e.target.matches('input[type=radio]'))return;
    answers[Number(e.target.name.split('-').pop())]=e.target.value;persist();
  });
  form.addEventListener('click',e=>{
    const pen=e.target.closest('[data-pen]');
    const clear=e.target.closest('[data-clear-evidence]');
    const sentence=e.target.closest('[data-sentence]');
    const back=e.target.closest('[data-back-question]');
    if(locked)return;
    if(pen){
      const i=Number(pen.dataset.pen);active=active===i?null:i;paint();
      if(active!==null&&window.matchMedia('(max-width: 760px)').matches) form.querySelector('[data-pen-status="'+set.questions[i].text+'"]').scrollIntoView({behavior:'smooth',block:'center'});
    }else if(clear){evidence[Number(clear.dataset.clearEvidence)]=[];persist();}
    else if(sentence)toggleSentence(sentence);
    else if(back&&active!==null){const q=form.querySelector('#b1-q-'+active);q.scrollIntoView({behavior:'smooth',block:'center'});q.querySelector('[data-pen]').focus({preventScroll:true});}
  });
  form.addEventListener('keydown',e=>{
    const el=e.target.closest('[data-sentence]');
    if(el&&(e.key==='Enter'||e.key===' ')){e.preventDefault();toggleSentence(el);}
  });
  function showFeedback(moveFocus){
    const results=b1Mark(set,answers,evidence);
    const score=results.filter(r=>r.correct).length*2;
    feedback.innerHTML='<h2 tabindex="-1">Maklum Balas</h2><p class="result-score">'+score+'/10 markah</p><p>2 markah diberikan hanya jika pilihan Betul atau Salah dan bukti daripada teks tepat.</p><ul class="b1-feedback-list">'+results.map(({q,correct,answerCorrect,evidenceCorrect},i)=>'<li class="'+(correct?'b1-correct':'b1-wrong')+'"><h3>Soalan '+q.number+' · '+(correct?'2/2':'0/2')+' markah</h3><p>Jawapan kamu: <strong>'+escape(answers[i])+'</strong> ('+(answerCorrect?'Tepat':'Tidak tepat')+') · Jawapan: <strong>'+q.answer+'</strong></p><p>Bukti kamu: <strong>'+(evidenceCorrect?'Tepat':'Belum tepat')+'</strong></p><ul>'+q.evidence.map(s=>'<li>'+escape(set.texts[q.text].paragraphs.flat()[s])+'</li>').join('')+'</ul><p>'+escape(q.explanation)+'</p></li>').join('')+'</ul><div class="actions"><button type="button" id="b1-repeat">Cuba Lagi</button>'+button(path('b1','latihan'),'Senarai Soalan →',true)+'</div>';
    feedback.hidden=false;
    feedback.querySelector('#b1-repeat').addEventListener('click',()=>{
      const old=progress[set.id]||{};progress[set.id]={...old,draft:blankAnswers(),draftEvidence:b1EmptyEvidence()};save();render(true);
    });
    if(moveFocus)feedback.querySelector('h2').focus();
  }
  form.addEventListener('submit',e=>{
    e.preventDefault();if(locked||!answers.every(Boolean)||!evidence.every(a=>a.length))return;
    const score=b1Mark(set,answers,evidence).filter(r=>r.correct).length*2;
    const old=progress[set.id]||{};
    progress[set.id]={latest:{answers:answers.slice(),evidence:evidence.map(a=>a.slice()),score},best:Math.max(old.best||0,score)};
    locked=true;active=null;save();paint();showFeedback(true);
  });
  paint();if(locked)showFeedback(false);
}

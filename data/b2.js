const b2Sets = [
  {
    "id": "b2-01",
    "component": "B2",
    "title": "Tanggungjawab Pelajar dan Pelan Kesihatan Kanak-kanak",
    "illustration": "assets/b2-01-infografik.webp",
    "texts": [
      {
        "title": "Tanggungjawab Pelajar Tunjang Kecemerlangan Masa Depan",
        "paragraphs": [
          "Setiap pelajar mempunyai hak untuk menimba ilmu dalam suasana yang kondusif. Namun, hak ini hadir bersama tanggungjawab yang besar. Pelajar harus cekal menghadapi cabaran pembelajaran dan tidak mudah berasa jemu apabila mengulang kaji pelajaran yang sukar. Kesedaran tentang kewajipan diri sebagai penuntut ilmu perlu sebati dalam jiwa mereka agar setiap masa senggang dapat dimanfaatkan dengan aktiviti yang berfaedah.",
          "Selain itu, pelajar perlu mematuhi peraturan sekolah demi menjaga kesejahteraan komuniti. Sikap jujur dalam melakukan tugasan dan sifat santun terhadap guru merupakan jati diri yang harus diutamakan. Apabila pelajar berjaya mengemudi disiplin diri dengan baik, mereka pasti berjaya menggapai aspirasi masa depan. Amanah ini perlu dijaga dengan baik agar pelajar tidak hilang fokus dalam mengejar cita-cita yang murni.",
          "Di samping itu, peranan pihak sekolah dan ibu bapa sebagai suri teladan amat penting bagi menyokong kebajikan emosi para pelajar. Melalui bimbingan pihak tertentu, para pelajar mampu membina daya tahan yang utuh dalam mengharungi segala rintangan. Akhirnya, keberhasilan sistem pendidikan bukan hanya diukur melalui keputusan peperiksaan tetapi melalui akhlak mulia. Semoga pelajar tidak mudah terkesan oleh pengaruh negatif luar yang melekakan dan mengkhayalkan."
        ]
      },
      {
        "title": "Pelan Kesihatan Peribadi Kanak-kanak",
        "image": "assets/b2-01-infografik.webp"
      }
    ],
    "questions": [
      {
        "number": 16,
        "text": 0,
        "statement": "Perasaan para pelajar akan berada dalam keadaan stabil dengan bimbingan __________.",
        "options": [
          "keluarga",
          "guru-guru",
          "ibu bapa dan pihak sekolah",
          "penuntut ilmu dan sistem pendidikan"
        ],
        "answer": "C",
        "explanation": "Perenggan ketiga menyatakan bahawa pihak sekolah dan ibu bapa berperanan sebagai suri teladan yang menyokong kebajikan emosi pelajar."
      },
      {
        "number": 17,
        "text": 0,
        "statement": "Berdasarkan perenggan 1, kita boleh membuat kesimpulan bahawa masa terluang bagi pelajar perlulah diisi dengan __________.",
        "options": [
          "mengasingkan diri di tempat terpencil agar tidak diganggu",
          "melakukan perkara yang memberikan kesan positif dan faedah",
          "merehatkan diri sepenuhnya daripada sebarang aktiviti akademik",
          "menyuarakan hak mereka sebagai pelajar di sekolah yang kondusif"
        ],
        "answer": "B",
        "explanation": "Perenggan pertama menyatakan bahawa masa senggang perlu dimanfaatkan dengan aktiviti yang berfaedah, iaitu kegiatan yang memberikan manfaat."
      },
      {
        "number": 18,
        "text": 0,
        "statement": "Perkataan ‘sebati’ dalam teks ini bermaksud __________.",
        "options": [
          "padu",
          "mesra",
          "sesuai",
          "campur"
        ],
        "answer": "A",
        "explanation": "Dalam frasa ‘sebati dalam jiwa’, sebati bermaksud sudah menyatu atau berpadu erat dengan diri seseorang."
      },
      {
        "number": 19,
        "text": 1,
        "statement": "Matlamat utama pelan kesihatan peribadi kanak-kanak ini diperkenalkan di peringkat nasional untuk __________.",
        "options": [
          "menyokong Poliklinik Singhealth dan Kementerian Kesihatan",
          "memastikan kanak-kanak prasekolah mendapat tidur yang lebih lama",
          "memupuk amalan gaya hidup sihat demi mencegah penyakit pada hari tua",
          "memberikan ganjaran kepada murid Darjah 4 dan Darjah 5 yang aktif bersukan"
        ],
        "answer": "C",
        "explanation": "Infografik menyatakan bahawa inisiatif ini bertujuan memupuk pilihan sihat sebagai gaya hidup dan mengurangkan penyakit pada masa hadapan."
      },
      {
        "number": 20,
        "text": 1,
        "statement": "Pelan kesihatan tersebut dapat memenuhi keperluan unik setiap kanak-kanak melalui __________.",
        "options": [
          "makanan seimbang secara percuma oleh pihak sekolah",
          "kurangkan masa skrin semua murid di dalam bilik darjah",
          "arahan yang ditetapkan oleh pihak sekolah bermula bulan Januari",
          "panduan hidup yang dirancang mengikut minat dan tabiat semua murid"
        ],
        "answer": "D",
        "explanation": "Panduan gaya hidup disesuaikan dengan minat dan tabiat setiap kanak-kanak berdasarkan soal selidik yang diisi oleh ibu bapa."
      }
    ]
  }
];

const b2Letters = ['A','B','C','D'];

function b2Mark(set, answers) {
  return set.questions.map((question,i)=>({question, response:answers[i], correct:answers[i]===question.answer}));
}
function b2Page(set) {
  return '<div class="b2-exercise">'+heading(path('b2','latihan'),'Senarai Soalan','Latihan '+numberOf(set)+' · '+escape(set.title),'10 markah')+
    '<section class="panel card"><h2>Arahan</h2><p>Baca kedua-dua teks. Pilih satu jawapan bagi setiap soalan. Jawab kelima-lima soalan sebelum menyemak jawapan.</p></section>'+
    '<form id="b2-exercise"><section class="panel card b2-summary" id="b2-summary" hidden aria-label="Keputusan latihan"></section>'+
    set.texts.map((t,ti)=>{
      const reading=t.image?
        '<figure class="b2-figure"><a href="'+escape(t.image)+'" target="_blank" rel="noopener" aria-label="Besarkan infografik dalam tab baharu"><img src="'+escape(t.image)+'" alt="'+escape(t.title)+'" width="1258" height="1528"></a><figcaption><a href="'+escape(t.image)+'" target="_blank" rel="noopener">Besarkan infografik dalam tab baharu ↗</a></figcaption></figure>':
        '<article class="b2-passage"><h3>'+escape(t.title)+'</h3>'+t.paragraphs.map(p=>'<p>'+escape(p)+'</p>').join('')+'</article>';
      return '<section class="panel card b2-text-section"><h2>Teks '+(ti+1)+'</h2><div class="b2-layout"><div class="b2-reading">'+reading+'</div><div class="b2-questions"><h3>Soalan '+(ti===0?'16–18':'19–20')+'</h3>'+
        set.questions.map((q,i)=>q.text!==ti?'':'<fieldset class="b2-question" id="b2-q-'+i+'"><legend>Soalan '+q.number+'</legend><p class="b2-statement">'+escape(q.statement)+'</p><div class="b2-choices">'+q.options.map((option,j)=>'<label class="b2-option"><input type="radio" name="b2-answer-'+i+'" value="'+b2Letters[j]+'"><span class="b2-option-content"><span class="b2-letter">'+b2Letters[j]+'</span><span>'+escape(option)+'</span></span></label>').join('')+'</div><div class="b2-question-feedback" data-b2-feedback="'+i+'" hidden></div></fieldset>').join('')+
        '</div></div></section>';
    }).join('')+
    '<div class="actions b2-submit-row"><button class="primary" type="submit" disabled>Semak Jawapan</button><p id="b2-status" role="status">0 daripada 5 soalan dijawab.</p></div><section class="panel card" id="b2-review-actions" hidden><div class="actions"><button type="button" id="b2-repeat">Cuba Lagi</button>'+button(path('b2','latihan'),'Senarai Soalan →',true)+'</div></section></form></div>';
}
function mountB2(set, record) {
  const form=document.querySelector('#b2-exercise');
  const answers=(record?.draft ?? record?.latest?.answers ?? blankAnswers()).slice();
  let locked=!!record?.latest&&!record?.draft;
  const submit=form.querySelector('[type=submit]');
  const status=form.querySelector('#b2-status');
  function paint(){
    const count=answers.filter(a=>b2Letters.includes(a)).length;
    form.querySelectorAll('input[type=radio]').forEach(input=>{
      const i=Number(input.name.split('-').pop());
      input.checked=answers[i]===input.value;
      input.disabled=locked;
    });
    submit.disabled=locked||count!==set.questions.length;
    status.textContent=count+' daripada '+set.questions.length+' soalan dijawab.';
  }
  function reveal(moveFocus){
    const results=b2Mark(set,answers);
    const score=results.filter(r=>r.correct).length*2;
    const summary=form.querySelector('#b2-summary');
    summary.innerHTML='<div><h2 tabindex="-1">Keputusan latihan</h2><p>Semak jawapan dan penerangan di bawah setiap soalan.</p></div><div class="b2-score"><strong>'+score+'/10</strong><span>markah</span></div>';
    summary.hidden=false;
    form.classList.add('b2-reviewed');
    results.forEach(({question:q,response,correct},i)=>{
      const field=form.querySelector('#b2-q-'+i);
      field.classList.add(correct?'b2-correct':'b2-wrong');
      field.querySelectorAll('input[type=radio]').forEach(input=>{
        const label=input.closest('label');
        label.classList.toggle('b2-choice-correct',input.value===q.answer);
        label.classList.toggle('b2-choice-wrong',input.checked&&!correct);
      });
      const panel=field.querySelector('[data-b2-feedback]');
      panel.innerHTML='<div class="b2-feedback-heading"><strong>'+(correct?'✓ Betul':'✕ Salah')+'</strong><strong>'+(correct?'2/2':'0/2')+' markah</strong></div>'+
        (correct?'':'<p>Jawapan kamu: <strong>'+escape(response)+'</strong> · Jawapan tepat: <strong>'+escape(q.answer)+'</strong></p>')+
        '<p>'+escape(q.explanation)+'</p>';
      panel.hidden=false;
    });
    form.querySelector('.b2-submit-row').hidden=true;
    form.querySelector('#b2-review-actions').hidden=false;
    if(moveFocus){summary.querySelector('h2').focus();summary.scrollIntoView({block:'start'});}
  }
  form.addEventListener('change',e=>{
    if(locked||!e.target.matches('input[type=radio]'))return;
    answers[Number(e.target.name.split('-').pop())]=e.target.value;
    progress[set.id]={...(progress[set.id]||{}),draft:answers.slice()};
    save();paint();
  });
  form.addEventListener('submit',e=>{
    e.preventDefault();
    if(locked||!answers.every(a=>b2Letters.includes(a)))return;
    const score=b2Mark(set,answers).filter(r=>r.correct).length*2;
    const previous=progress[set.id]||{};
    progress[set.id]={latest:{answers:answers.slice(),score},best:Math.max(previous.best||0,score)};
    locked=true;save();paint();reveal(true);
  });
  form.querySelector('#b2-repeat').addEventListener('click',()=>{
    progress[set.id]={...(progress[set.id]||{}),draft:blankAnswers()};
    save();render(true);
  });
  paint();if(locked)reveal(false);
}

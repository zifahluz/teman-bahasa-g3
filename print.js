// Print worksheets are generated from the exercise data, never from answers or feedback.
function worksheetPage(id, set) {
  if (id === 'c') return cWorksheet(set);
  const e = escape;
  const heading = '<div class="worksheet-heading">' +
    '<div class="worksheet-component">'+e(components[id].title)+' <span>10 markah</span></div>' +
    '<h1>Latihan '+numberOf(set)+' · '+e(set.title)+'</h1>' +
    '<div class="worksheet-details"><span>Nama: __________________________</span><span>Kelas: __________</span><span>Tarikh: __________</span></div></div>';
  const sheet = (markup, cls = '') => '<section class="worksheet-sheet'+(cls?' '+cls:'')+'">'+markup+'</section>';
  let content = '';
  if (id === 'a1' || id === 'a2') {
    const selection = id === 'a1';
    const passage = e(set.passage).replace(/\{(\d)\}/g, (_, token) => {
      const i = Number(token)-1;
      return selection ? '<span class="worksheet-blank">('+ (i+1) +') <span></span></span>' :
        '<span class="worksheet-tested">('+ (i+6) +') <u>'+e(set.questions[i].original)+'</u></span>';
    });
    content = sheet(heading+'<p class="worksheet-instruction"><strong>Arahan:</strong> '+(selection ?
      'Pilih perkataan yang paling sesuai daripada senarai perkataan untuk melengkapkan teks. Tulis jawapan kamu di tempat kosong.' :
      'Gantikan perkataan yang bergaris dengan perkataan yang paling sesuai mengikut konteks. Tulis jawapan kamu pada ruang yang disediakan.')+'</p>'+
      (selection ? '<div class="worksheet-wordbank">'+set.words.map((word,i)=>'<span>('+String.fromCharCode(65+i)+') '+e(word)+'</span>').join('')+'</div>' : '')+
      '<div class="worksheet-passage"><p>'+passage+'</p></div>'+
      (selection ? '' : '<div class="worksheet-answer-lines">'+set.questions.map((q,i)=>'<div><strong>'+ (i+6) +'.</strong> <span></span></div>').join('')+'</div>'));
  } else if (id === 'b1') {
    const instructions = '<p class="worksheet-instruction"><strong>Arahan:</strong> Baca kedua-dua teks. Tandakan (✓) pada ruangan Betul atau Salah bagi setiap pernyataan. Gariskan ayat yang menjadi bukti dalam teks dan tulis nombor soalan di sebelahnya.</p>';
    content = set.texts.map((t,ti)=>sheet((ti===0?heading+instructions:'')+'<h2>Teks '+(ti+1)+'</h2><div class="worksheet-passage">'+t.paragraphs.map(p=>'<p>'+p.map(e).join(' ')+'</p>').join('')+'</div>'+
        '<table class="worksheet-verdict"><thead><tr><th>No.</th><th>Pernyataan</th><th>Betul</th><th>Salah</th></tr></thead><tbody>'+
        set.questions.filter(q=>q.text===ti).map(q=>'<tr><td>'+q.number+'</td><td>'+e(q.statement)+'</td><td class="worksheet-tick"></td><td class="worksheet-tick"></td></tr>').join('')+'</tbody></table>', 'worksheet-b1-text')).join('');
  } else if (id === 'b2') {
    const instructions = '<p class="worksheet-instruction"><strong>Arahan:</strong> Bulatkan huruf A, B, C atau D bagi jawapan yang paling sesuai untuk setiap soalan berdasarkan teks.</p>';
    content = set.texts.map((t,ti)=>{
      const images=t.images || (t.image ? [{image:t.image,width:1258,height:1528}] : []);
      // Scale the entire original image sequence as one group so it fits a single A4 reading page.
      const scale=images.length ? Math.min(178/Math.max(...images.map(pic=>pic.width)), (258-(images.length-1)*2)/images.reduce((sum,pic)=>sum+pic.height,0)) : 1;
      const reading=images.length ? '<div class="worksheet-image-group">'+images.map(pic=>'<figure class="worksheet-figure"><img loading="eager" src="'+e(pic.image)+'" alt="'+e(t.title)+'" style="width:'+(pic.width*scale).toFixed(2)+'mm;height:auto"></figure>').join('')+'</div>' :
        '<div class="worksheet-passage"><h3>'+e(t.title)+'</h3>'+t.paragraphs.map(p=>'<p>'+e(p)+'</p>').join('')+'</div>';
      const questions=set.questions.filter(q=>q.text===ti).map(q=>'<div class="worksheet-mcq"><p><strong>'+q.number+'.</strong> '+e(q.statement)+'</p><ol type="A">'+q.options.map(option=>'<li>'+e(option)+'</li>').join('')+'</ol></div>').join('');
      return sheet('<h2>Teks '+(ti+1)+'</h2>'+reading, 'worksheet-reading-page')+
        sheet((ti===0?heading:'')+'<h2>Soalan '+(ti===0?'16–18':'19–20')+' — Teks '+(ti+1)+'</h2>'+instructions+questions, 'worksheet-question-page');
    }).join('');
  }
  return '<article class="worksheet" aria-label="Lembaran latihan untuk cetakan">'+content+'</article>';
}

function mountWorksheet(id,set) {
  const heading=app.querySelector('.page-heading');
  heading.insertAdjacentHTML('beforeend','<div class="print-actions"><button type="button" id="print-worksheet"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v7H6zM17 12h1"/></svg> Cetak Latihan</button><span id="print-status" role="status"></span></div>');
  app.insertAdjacentHTML('beforeend',worksheetPage(id,set));
  const btn=heading.querySelector('#print-worksheet'), status=heading.querySelector('#print-status');
  btn.addEventListener('click',async ()=>{
    btn.disabled=true;
    status.textContent='Menyediakan lembaran cetakan…';
    try {
      await Promise.all(Array.from(app.querySelectorAll('.worksheet img'),img=>img.decode()));
      status.textContent='';
      window.print();
    } catch {
      status.textContent='Imej belum dapat dimuatkan. Sila cuba lagi.';
    } finally {
      btn.disabled=false;
    }
  });
}

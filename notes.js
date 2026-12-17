const revisionNotes = {
  a1: {
    steps: [
      ['Baca keseluruhan teks.', 'Kenal pasti topik dan tujuan teks.'],
      ['Fahami konteks ayat.', 'Perhatikan petunjuk sebelum dan selepas tempat kosong.'],
      ['Kenal pasti golongan kata.', 'Tentukan sama ada ayat memerlukan kata nama, kata kerja, kata adjektif atau kata tugas.'],
      ['Pilih perkataan yang paling sesuai.', 'Singkirkan pilihan yang tidak sesuai dari segi tatabahasa atau maksud.'],
      ['Baca semula ayat.', 'Pastikan pilihan itu menjadikan ayat gramatis dan masuk akal.']
    ],
    types: [
      ['Kata nama', 'Menamakan orang, tempat, benda atau konsep. Contoh: sukarelawan, kepercayaan.'],
      ['Kata kerja', 'Menunjukkan perbuatan atau keadaan. Contoh: memilih, menganggap.'],
      ['Kata adjektif', 'Menerangkan sifat atau keadaan. Contoh: cermat, selesa.'],
      ['Kata tugas', 'Menjalankan fungsi tertentu dalam ayat. Contoh: di, kepada, kerana.']
    ],
    examples: [
      ['Petugas menyerahkan bungkusan ___ penerima.', 'kepada · di · daripada', 'Selepas “menyerahkan bungkusan”, cari kata sendi yang menunjukkan penerima. “Di” menunjukkan tempat dan “daripada” menunjukkan sumber. Pilih “kepada”.'],
      ['Murid mengadakan kempen untuk ___ penggunaan plastik.', 'mengurangkan · pengurangan · menyimpan', 'Selepas “untuk”, ayat ini memerlukan kata kerja yang menyatakan tujuan. “Pengurangan” ialah kata nama. “Menyimpan” tidak membawa maksud menjadikan penggunaan lebih sedikit. Pilih “mengurangkan”.']
    ]
  },
  a2: {
    steps: [
      ['Baca keseluruhan teks.', 'Kenal pasti perkara yang dibincangkan.'],
      ['Kenal pasti maksud ayat.', 'Gunakan petunjuk di sekeliling perkataan bergaris.'],
      ['Periksa perkataan asal.', 'Tanya diri sama ada maksud atau padanannya sesuai.'],
      ['Cari perkataan pengganti.', 'Pilih perkataan yang menyampaikan maksud ayat dengan tepat.'],
      ['Semak maksud dan struktur ayat.', 'Masukkan jawapan ke dalam ayat dan baca semula.']
    ],
    examples: [
      ['Maksud yang hampir sama', 'Kami melihat persembahan itu di dewan. → Kami menonton persembahan itu di dewan.', 'Kedua-duanya berkaitan penggunaan mata. “Menonton” lebih khusus untuk melihat persembahan sebagai penonton.'],
      ['Konteks ayat', 'Perbincangan itu masin kerana semua orang bercakap serentak. → Perbincangan itu riuh kerana semua orang bercakap serentak.', '“Masin” menerangkan rasa. “Riuh” menerangkan suasana yang bising.'],
      ['Padanan perkataan', 'Murid menyusun maaf kepada rakannya. → Murid memohon maaf kepada rakannya.', '“Memohon maaf” ialah padanan lazim apabila seseorang ingin meminta dimaafkan.']
    ]
  },
  b1: {
    "overview": "Dalam komponen ini, kamu perlu membaca petikan pendek dan menentukan sama ada setiap pernyataan yang diberikan betul atau salah. Jawapan mesti berdasarkan maklumat dalam petikan, bukan pendapat atau pengetahuan umum kamu.",
    "verdicts": [
      [
        "Betul",
        "Pernyataan sepadan dengan maklumat dalam petikan. Perkataan yang digunakan mungkin berbeza, tetapi maksudnya tetap sama. Kesimpulan yang disokong oleh petikan juga boleh dianggap betul."
      ],
      [
        "Salah",
        "Pernyataan bercanggah dengan maklumat dalam petikan atau mengandungi maklumat yang tidak disokong oleh petikan. Jika satu bahagian penting dalam pernyataan tidak tepat, keseluruhan pernyataan itu salah."
      ]
    ],
    "steps": [
      [
        "Baca petikan secara menyeluruh.",
        "Kenal pasti perkara yang dibincangkan, individu yang terlibat serta peristiwa atau maklumat utama."
      ],
      [
        "Baca setiap pernyataan dengan teliti.",
        "Kenal pasti kata kunci yang berkaitan dengan individu, tindakan, masa, tempat, sebab dan cara."
      ],
      [
        "Cari bukti dalam petikan.",
        "Rujuk ayat yang berkaitan. Baca juga ayat sebelum dan selepasnya agar kamu memahami konteks."
      ],
      [
        "Bandingkan maksud, bukan sekadar perkataan.",
        "Perhatikan sama ada semua maklumat penting dalam pernyataan sepadan dengan petikan, termasuk maklumat tersirat yang boleh disimpulkan daripada bukti."
      ],
      [
        "Tentukan Betul atau Salah.",
        "Gunakan pen penyerlah mengikut warna soalan untuk memilih ayat bukti yang tepat. Semak semula pilihan kamu sebelum menghantar jawapan."
      ]
    ],
    "checks": [
      [
        "Masa dan urutan",
        "Bezakan perkara yang sudah berlaku, sedang berlaku dan belum berlaku. Perhatikan kata seperti “telah”, “belum” dan “akan”."
      ],
      [
        "Jumlah dan kekerapan",
        "“Semua” tidak sama maksudnya dengan “sebahagian”. “Setiap hari” tidak sama dengan “sekali seminggu”."
      ],
      [
        "Sebab dan akibat",
        "Pastikan sebab, kesan dan tujuan sesuatu tindakan tidak tertukar."
      ],
      [
        "Individu dan tindakan",
        "Pastikan orang yang melakukan sesuatu tindakan atau mengalami sesuatu peristiwa ialah individu yang betul."
      ],
      [
        "Maksud yang diubah",
        "Jangan tertipu oleh penggunaan perkataan yang sama jika maksud keseluruhan berubah. Perhatikan juga kata nafi seperti “tidak” dan “bukan”."
      ]
    ],
    "examplePassage": "Setiap hari Sabtu, Nadia membantu ibunya di kebun masyarakat. Pada mulanya, Nadia hanya mahu menemani ibunya. Namun, selepas para sukarelawan mengajarnya cara menjaga tanaman, dia mula berminat untuk berkebun. Minggu lalu, Nadia menanam anak pokok cili tetapi belum dapat memetik hasilnya kerana pokok itu masih kecil. Dia bercadang mengajak rakannya menyertai kegiatan di kebun itu pada bulan hadapan.",
    "examples": [
      [
        "Nadia membantu ibunya di kebun pada hujung minggu.",
        "Betul",
        "Petikan menyatakan bahawa Nadia membantu ibunya setiap hari Sabtu. Hari Sabtu termasuk dalam hujung minggu. Maklumatnya sama walaupun perkataannya berbeza."
      ],
      [
        "Sejak awal lagi, Nadia memang berminat untuk berkebun.",
        "Salah",
        "Pada mulanya, Nadia hanya mahu menemani ibunya. Minat terhadap kegiatan berkebun timbul selepas para sukarelawan mengajarnya cara menjaga tanaman."
      ],
      [
        "Nadia memperoleh pengetahuan baharu melalui kegiatannya di kebun.",
        "Betul",
        "Petikan menyatakan bahawa para sukarelawan mengajar Nadia cara menjaga tanaman. Oleh itu, kesimpulan bahawa dia memperoleh pengetahuan baharu disokong oleh petikan."
      ],
      [
        "Nadia telah memetik hasil tanaman cilinya.",
        "Salah",
        "Petikan menyatakan bahawa Nadia belum dapat memetik hasil tanaman itu kerana pokoknya masih kecil. Kata “telah” dalam pernyataan bercanggah dengan kata “belum” dalam petikan."
      ],
      [
        "Nadia sudah mengajak rakannya menyertai kegiatan di kebun.",
        "Salah",
        "Nadia baru bercadang untuk mengajak rakannya pada bulan hadapan. Petikan tidak menyatakan bahawa Nadia sudah mengajak rakannya."
      ]
    ]
  }
};

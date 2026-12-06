export interface StoryText {
  id: string;
  title: string;
  sourcePage: string;
  category: 'Legenda' | 'Fabel' | 'Wacan' | 'Pacelathon';
  paragraphs: string[];
  moral: string;
  characters: string[];
  setting: string;
  keyFacts: { question: string; answer: string }[];
}

export const BOOK_STORIES: StoryText[] = [
  {
    id: 'ratu-rimba',
    title: 'Legenda Ratu Rimba',
    sourcePage: 'Halaman 12 (Gladhen Pasinaon 1)',
    category: 'Legenda',
    paragraphs: [
      'Ing sawijining desa sing adoh banget, ana sawijining alas gedhe sing ora mung dadi omah kanggo maneka makhluk, nanging uga dadi papan panggonan sawijining ratu sing kuwat lan diajeni, yaiku Ratu Rimba. Ratu iki ora kaya ratu-ratu liyane, amarga dheweke ora nguwasani krajan manungsa, nanging nguwasani kabeh makhluk sing urip ing alas. Ratu Rimba dikenal amarga kabecikane, kawicaksanan, lan kamampuan kanggo njaga katentreman ing alas.',
      'Ratu Rimba minangka wanita sing arip lan wicaksana, nganggo mahkutha sing digawe saka tanduran lan kembang alas sing langka. Dheweke seneng nulungi sapa bae sing butuh pitulungan, saka macan alas nganti kewan alas liyane. Dheweke pracaya menawa kabeh makhluk, gedhe utawa cilik, kang duwe labuh labet ing ekosistem alas lan kudu diajeni. Nanging, Ratu Rimba uga ora mangu-mangu nggawe keputusan tegas nalika ana makluk utawa wong sing nyoba ngancem katentreman alas.',
      'Salah sawijining crita sing paling misuwur babagan Ratu Rimba yaiku nalika ana sagrombolan pamburu saka desa cilik sing nyoba mlebu menyang alas kanggo njupuk kewan langka. Ratu Rimba ngerti yen para pemburu iki bisa nyebabake karusakan ing alas lan nyebabake gangguan marang keseimbangan alam. Dheweke banjur ngirim pitutur marang kabeh makhluk alas supaya padha ngati-ati lan nyegah para pemburu supaya ora bisa mlebu luwih jero. Nanging, dheweke ora nggunakake kekerasan. Ratu Rimba njedhul muncul ing ngarepe para pemburu kanthi wujud sing agung, kanthi swara sing lembut nanging galak. "Aja ngganggu alam iki," kandhane Ratu Rimba. "Kabeh makhluk ing kene padha nduwe hak kanggo urip, lan aku bakal njaga kabeh kanthi ati-ati."',
      'Para pemburu, sing kaget karo tekane Ratu Rimba, banjur ngerti menawa alam iki ora bisa diopeni kanthi sembrana. Dheweke banjur bali menyang desa kanthi pikiran sing luwih wicaksana, njupuk piwulangan babagan wigatine ngreksa alam. Sawise dina iku, Ratu Rimba terus njaga alas lan kabeh makhluk sing ana ing kono, lan crita babagan kekendelane, kawicaksanan, lan welas asih Ratu Rimba banjur diwarisake marang generasi-generasi sabanjure.'
    ],
    moral: 'Welas asih, kendel, lan keadilan iku penting kanggo njaga keseimbangan alam.',
    characters: ['Ratu Rimba', 'Para Pemburu', 'Kewan-kewan Alas'],
    setting: 'Alas gedhe ing sawijining desa sing adoh banget',
    keyFacts: [
      { question: 'Apa irah-irahan crita kasebut?', answer: 'Legenda Ratu Rimba.' },
      { question: 'Apa kekuwatan utama Ratu Rimba?', answer: 'Kawicaksanan, kabecikan, lan kamampuan njaga katentreman alam.' },
      { question: 'Kepriye carane Ratu Rimba ngadhepi para pemburu?', answer: 'Ora nganggo kekerasan, nanging njedhul kanthi wujud sing agung lan menehi pitutur supaya ora ngrusak alam.' }
    ]
  },
  {
    id: 'pitik-merak',
    title: 'Pitik lan Manuk Merak',
    sourcePage: 'Halaman 13–14 (Gladhen Pasinaon 1)',
    category: 'Fabel',
    paragraphs: [
      'Ing sawijining dina, ana pitik sing urip ing desa. Saben dina, pitik iku nggoleki panganan ing plataran. Sanadyan ora ayu, nanging pitik iku sregep lan ora gampang sambat. Nanging, pitik iki nduweni tangga, yaiku manuk merak sing urip ing kebon sacedhak plataran. Manuk merak iku nduweni wulu sing endah lan warna-warni. Saben dina, manuk merak mlaku-mlaku lan nduduhake wulu-wulune sing megar kanthi bangga.',
      'Pitik ngomong karo manuk merak, "Wulumu pancen ayu banget, merak. Aku iren karo kaendahanmu." Manuk merak mangsuli, "Tenan, pitik? Wuluku pancen ayu, nanging aku ora bisa mabur adoh kaya manuk liya. Aku mung bisa mlaku lan pamer wuluku."',
      'Pitik banjur mesem lan ngomong, "Tenang bae, kabeh nduwe kaluwihan lan kakurangan. Sanadyan wuluku ora ayu, aku isa nggolek panganan kanggo kulawargaku lan nguripi anak-anakku. Kuwi sing nggawe aku bangga." Manuk merak mesem lan manggut-manggut. "Pitik, pancen bener. Kabeh makluk nduweni keistimewaan sing ora kudu dibandhing-bandhingake."'
    ],
    moral: 'Kabeh makhluk nduweni kaluwihan lan kakurangan dhewe-dhewe, mula ora perlu mbandhing-mbandhingake awake dhewe karo liyane.',
    characters: ['Pitik (sregep, ora gampang sambat)', 'Manuk Merak (wulune endah warna-warni)'],
    setting: 'Plataran desa lan kebon sacedhak plataran',
    keyFacts: [
      { question: 'Sapa paraga ing crita kasebut?', answer: 'Pitik lan Manuk Merak.' },
      { question: 'Apa kaluwihane pitik?', answer: 'Sregep, ora gampang sambat, lan bisa nggolek panganan kanggo nguripi anak-anake.' },
      { question: 'Apa kaluwihan lan kakurangane manuk merak?', answer: 'Kaluwihane nduweni wulu sing endah warna-warni, kakurangane ora bisa mabur adoh kaya manuk liya.' }
    ]
  },
  {
    id: 'rara-jonggrang',
    title: 'Rara Jonggrang',
    sourcePage: 'Halaman 14 (Soal HOTS Pasinaon 1)',
    category: 'Legenda',
    paragraphs: [
      'Ing jaman biyen ana krajan gedhe sing jenenge Prambanan. Rakyate Prambanan iku ayem lan tentrem sing dipimpin karo Prabu Baka. Nanging Krajan Prambanan diserang karo Krajan Pengging. Prabu Baka lan pasukane kalah amarga kurang persiapane. Bandung Bondowoso saba ing Krajan Prambanan, banjur dheweke weruh putri sing ayu banget. Putri iku jenenge Rara Jonggrang yaiku putrine Prabu Baka.',
      'Banjur Bandung Bondowoso nglamar Rara Jonggrang. "Rara Jonggrang, apa awakmu gelem dadi prameswariku?" Pitakone Bandung Bondowoso. Rara Jonggrang nanggepi pitakonane Bandung Bondowoso. "Aku gelem dadi prameswarimu, nanging ana sarate." "Apa iku sarate?" Wangsulane Bandung Bondowoso. "Gawekna aku 1.000 candhi kanthi wektu sawengi!" Jare Rara Jonggrang. Ing bengi iku, Bandung Bondowoso ngundang andhahane yaiku jin.',
      'Rara Jonggrang wedi menawa Bandung Bondowoso bisa nyembadani panjalukane. Rara Jonggrang banjur kongkon dhayang-dhayange ngobong dami, ngunekna lesung, lan nyebarake kembang sing wangi. Jin padha wedi lan ngira wis wayah esuk. Jin lan setan sanalika mbalik. Sejatine candhine iku wis ana 999, ngira kurang siji. Bandung Bondowoso mangkel marang Rara Jonggrang amarga wis nampik dheweke. Bandung Bondowoso ngesabda Rara Jonggrang dadi patung lan ngganepi 1.000 candhi.'
    ],
    moral: 'Aja seneng ngapusi utawa mblenjani janji, lan aja tumindak sakpenake dhewe amarga nesu.',
    characters: ['Prabu Baka', 'Rara Jonggrang', 'Bandung Bondowoso', 'Dhayang-dhayang', 'Jin'],
    setting: 'Krajan Prambanan ing jaman biyen, wayah bengi nganti meh esuk',
    keyFacts: [
      { question: 'Apa sarat sing dijaluk Rara Jonggrang?', answer: 'Nggawe 1.000 candhi ing wektu sawengi.' },
      { question: 'Pira candhi sing wis rampung digawe jin sadurunge padha mbalik?', answer: '999 candhi.' }
    ]
  },
  {
    id: 'pacelathon-kartini',
    title: 'Pacelathon Babagan Kepahlawanan (R. A. Kartini)',
    sourcePage: 'Halaman 25 (Gladhen Pasinaon 2)',
    category: 'Pacelathon',
    paragraphs: [
      'Andre: "Sugeng enjing, Bapak/Ibu Guru. Kula badhe nyuwun pirsa panjenengan, punapa maknane kepahlawanan punika?"',
      'Guru: "Sugeng enjing, nak. Kapahlawanan iku tumindak sing mulya kanggo mbela bangsa lan negara, sanadyan kudu ngorbanake awake dhewe."',
      'Andre: "Menawi dipun mangertosi langkung cetha, punapa nggih tuladha kepahlawanan menika namung wonten ing jaman kepengker?"',
      'Guru: "Iya, padha jaman biyen, pahlawan-pahlawan kayata Jendral Sudirman, R.A. Kartini, lan Diponegoro mbela negara lan masarakat kanthi perjuangan nglawan penjajahan."',
      'Andre: "Kula nyuwun pangertosan, Bapak/Ibu. Kepahlawanan menika namung babagan perang, nggih?"',
      'Guru: "Ora, kepahlawanan uga dadi bagean saben dina. Kaya nglindhungi wong liya, mbiyantu sesama, lan nduweni tanggung jawab ing masarakat."',
      'Andre: "Inggih, punapa wonten tuladha pahlawan ing jaman saiki, Bapak/Ibu?"',
      'Guru: "Iya ana. Tuladhane para dhokter lan perawat kang ngewangi pasien nalika pandemi, utawa guru-guru sing sinau kanthi sabar. Kabeh iku uga pahlawan."',
      'Andre: "Matur nuwun sanget, Bapak/Ibu. Kula badhe sinau luwih kathah bab kapahlawanan lan nuladhani tumindak becik punika."',
      'Guru: "Bagus, nak, yen kowe ngerti lan nindakake nilai-nilai kapahlawanan, iku uga dadi bagean saka ngabekti marang negara. Selamat belajar!"'
    ],
    moral: 'Murid matur marang guru nganggo basa krama kanthi sopan lan ngurmati; kepahlawanan ing jaman saiki bisa wujud mbiyantu sesama lan sinau sregep.',
    characters: ['Andre (murid, matur nganggo basa krama)', 'Bapak/Ibu Guru (mangsuli kanthi ramah nganggo basa ngoko)'],
    setting: 'Sekolahan / ruang kelas',
    keyFacts: [
      { question: 'Basa apa sing digunakake Andre nalika matur marang Bapak/Ibu Guru?', answer: 'Basa krama (krama alus).' },
      { question: 'Tuladha pahlawan jaman saiki miturut pacelathon iku sapa bae?', answer: 'Dhokter, perawat kang ngewangi pasien, lan guru-guru.' }
    ]
  },
  {
    id: 'wacan-rina',
    title: 'Resik-Resik Halaman Sekolah',
    sourcePage: 'Halaman 46 (Gladhen Pasinaon 3)',
    category: 'Wacan',
    paragraphs: [
      'Rina lan kanca-kancane padha resik-resik halaman sekolah nalika dina Jemuah. Dheweke nyapu godhong-godhong sing gogrog lan nggawa sampah menyang tong sampah. Sawise rampung, halaman sekolah dadi resik lan rapi.'
    ],
    moral: 'Pentinge kerjasama kanggo njaga lingkungan sing resik lan rapi.',
    characters: ['Rina lan kanca-kancane'],
    setting: 'Halaman sekolah nalika dina Jemuah',
    keyFacts: [
      { question: 'Apa sing ditindakake Rina lan kanca-kancane?', answer: 'Resik-resik halaman sekolah nalika dina Jemuah.' },
      { question: 'Kepriye asile sawise rampung?', answer: 'Halaman sekolah dadi resik lan rapi.' }
    ]
  },
  {
    id: 'wacan-sinta',
    title: 'Sinta Tindak Sekolah Esuk',
    sourcePage: 'Halaman 32 (Gladhen Tengah Semester)',
    category: 'Wacan',
    paragraphs: [
      'Jam pitu kurang seprapat, Sinta wis tekan sekolahan. Mlebu regol sekolahan dheweke nuli salaman marang ibu kepala sekolah, kang jumeneng ing ngarep regol kanthi matur, "Sugeng enjang Bu". "Inggih, enjang" ngendikane ibu kepala sekolah kanthi polatan kang sumeh.'
    ],
    moral: 'Teka sekolah tepat waktu (jam 06.45) lan tansah ngucapake sapa aruh sopan marang guru utawa kepala sekolah.',
    characters: ['Sinta', 'Ibu Kepala Sekolah'],
    setting: 'Ngarep regol sekolahan, jam pitu kurang seprapat (06.45)',
    keyFacts: [
      { question: 'Jam pira Sinta tekan sekolahan?', answer: 'Jam pitu kurang seprapat (06.45).' },
      { question: 'Apa tembung sapa aruh sing diucapake Sinta?', answer: 'Sugeng enjang Bu.' },
      { question: 'Apa tegese tembung jumeneng?', answer: 'Ngadeg (berdiri).' }
    ]
  }
];

import { BabCP } from '../types/mpi';

export const CURRICULUM_BABS: BabCP[] = [
  {
    id: 'bab-1',
    code: 'BAB 1 / CP',
    pasinaonName: 'Pasinaon 1',
    title: 'Ngrungokne Crita Pasinaon',
    rumusanCP: '[Rumusan CP belum diisi — silakan lengkapi di Pengaturan Identitas Kurikulum jika tersedia dokumen resmi sekolah]',
    description: 'Belajar menyimak cerita dengan penuh perhatian, menemukan informasi penting, menyusun kalimat tanya, membuat ringkasan, dan menceritakan kembali isi cerita dengan bahasa sendiri.',
    subbabList: [
      {
        id: 'tp-1-1',
        code: 'Subbab 1.1 / TP',
        title: 'Crita',
        rumusanTP: '[Rumusan TP belum diisi]',
        iktpList: [
          {
            id: 'iktp-1-1-1',
            code: 'IKTP 1.1.1',
            title: 'Mendengarkan teks yang dibacakan',
            babId: 'bab-1',
            tpId: 'tp-1-1',
            apersepsi: 'Pernahkah kamu mendengarkan dongeng sebelum tidur atau cerita dari Bapak/Ibu Guru di kelas? Mengapa kita perlu duduk tenang dan menyimak dari awal sampai akhir?',
            tujuan: 'Kamu dapat mendengarkan teks cerita berbahasa Jawa yang dibacakan dengan sikap tenang, fokus, serta menangkap tokoh, tempat, dan pesan cerita.',
            prasyarat: 'Mengenal kosakata dasar bahasa Jawa sehari-hari (ngoko) dan mampu memusatkan perhatian saat teman atau guru berbicara.',
            konsepInti: [
              {
                judul: 'Sikap saat Mendengarkan Cerita (Ngrungokake Crita)',
                penjelasan: 'Saat cerita dibacakan, kita harus nggatekake (memperhatikan) dengan saksama, tidak berbicara sendiri dengan teman, tidak tidur, dan berusaha memahami pesan cerita dari awal hingga akhir.',
                sumber: 'Buku Sumber'
              },
              {
                judul: 'Unsur yang Perlu Disimak',
                penjelasan: 'Ketika menyimak dongeng seperti Legenda Ratu Rimba atau Pitik lan Manuk Merak, fokuslah pada: (1) Sapa paragane (siapa tokohnya), (2) Ana ngendi kedadeyane (di mana tempatnya), dan (3) Apa pesen morale (pesan kebaikannya).',
                sumber: 'Pengetahuan Pendukung'
              }
            ],
            contohKonkret: [
              {
                judul: 'Kutipan Buku Sumber Hal. 12: Legenda Ratu Rimba',
                isi: '"Aja ngganggu alam iki," kandhane Ratu Rimba. "Kabeh makhluk ing kene padha nduwe hak kanggo urip, lan aku bakal njaga kabeh kanthi ati-ati."',
                terjemahan: '"Jangan mengganggu alam ini," kata Ratu Rimba. "Semua makhluk di sini punya hak untuk hidup, dan aku akan menjaga semuanya dengan hati-hati."'
              }
            ],
            miskonsepsi: {
              keliru: 'Mengira mendengarkan cerita boleh sambil mengobrol dengan teman atau mengubah isi cerita sesuka hati.',
              pelurusan: 'Berdasarkan soal Gladhen Pasinaon 1 hal. 13 no. 9–10, saat mendengarkan cerita kita tidak boleh guneman karo kanca liyane atau tidur, serta tidak boleh mengubah isi cerita seenaknya.'
            },
            aktivitasMemahami: 'Putar audio/bacaan Legenda Ratu Rimba di Laboratorium Simak Crita dan perhatikan penyorotan paragrafnya.',
            aktivitasMengaplikasi: 'Gunakan fitur Simak Crita untuk mendengarkan kisah Pitik lan Manuk Merak, lalu tandai siapa tokoh dan di mana latarnya.',
            aktivitasMerefleksi: 'Tuliskan satu hal yang membuatmu lebih mudah fokus saat menyimak cerita.',
            labTabTarget: 'simak',
            rangkuman: [
              'Nalika ngrungokake crita kudu nggatekake (memperhatikan) lan ora guneman karo kanca.',
              'Tujuan utama menyimak adalah mangerteni isi lan pesen moral crita.'
            ],
            kriteriaKeberhasilan: 'Mampu menyimak cerita hingga selesai dan menyebutkan minimal 2 tokoh serta pesan cerita dengan benar.',
            remedial: 'Dengarkan ulang satu paragraf pendek Legenda Ratu Rimba per bagian menggunakan tombol Putar Pelan.',
            pengayaan: 'Coba dengarkan cerita Rara Jonggrang (Soal HOTS hal. 14) tanpa melihat teks terlebih dahulu, lalu catat tokoh-tokohnya.',
            formativeQuestions: [
              {
                id: 'f-111-1',
                iktpId: 'iktp-1-1-1',
                question: 'Nalika ngrungokake crita sing diwacakake guru utawa kanca, awake dhewe kudu ....',
                options: [
                  { id: 'a', text: 'guneman karo kanca sebangku' },
                  { id: 'b', text: 'nggatekake kanthi temen lan mangerteni pesen crita' },
                  { id: 'c', text: 'ngowahi crita manut karepe dhewe' },
                  { id: 'd', text: 'mlayu-mlayu ing kelas' }
                ],
                correctId: 'b',
                explanation: 'Sesuai hal. 13 no. 10, kanggo ngerti isi crita awake dhewe kudu nggatekake lan mangerteni pesen crita.'
              },
              {
                id: 'f-111-2',
                iktpId: 'iktp-1-1-1',
                question: 'Ing crita "Legenda Ratu Rimba", kepriye carane Ratu Rimba ngadhepi para pemburu?',
                options: [
                  { id: 'a', text: 'Nggunakake kekerasan kanggo ngusir pemburu' },
                  { id: 'b', text: 'Njedhul kanthi wujud agung lan menehi pitutur supaya ora ngrusak alam' },
                  { id: 'c', text: 'Menehi hadiah marang para pemburu' },
                  { id: 'd', text: 'Meneng bae lan ngilang saka alas' }
                ],
                correctId: 'b',
                explanation: 'Pada hal. 12–13 dijelaskan bahwa Ratu Rimba tidak memakai kekerasan, melainkan muncul dengan wujud agung dan memberi pitutur (nasihat).'
              }
            ]
          },
          {
            id: 'iktp-1-1-2',
            code: 'IKTP 1.1.2',
            title: 'Menjawab pertanyaan terkait isi teks',
            babId: 'bab-1',
            tpId: 'tp-1-1',
            apersepsi: 'Setelah mendengarkan cerita Ratu Rimba atau Rara Jonggrang, bagaimana cara memastikan kita benar-benar paham isinya?',
            tujuan: 'Kamu dapat menjawab pertanyaan tentang judul (irah-irahan), tokoh (paraga), watak, tempat, tujuan (ancas), dan pesan moral (piwulang) dari teks cerita.',
            prasyarat: 'Sudah menyimak teks bacaan (IKTP 1.1.1) dan mengenal kata tanya bahasa Jawa (apa, sapa, kepriye, pira, ana ngendi).',
            konsepInti: [
              {
                judul: 'Istilah Penting dalam Pertanyaan Isi Teks Jawa',
                penjelasan: 'Dalam soal cerita bahasa Jawa sering muncul istilah: irah-irahan (judul), paraga (tokoh), watak (sifat tokoh), ancas (tujuan), dan piwulang / pesen moral (amanat cerita).',
                sumber: 'Buku Sumber'
              },
              {
                judul: 'Strategi Menemukan Jawaban di Teks',
                penjelasan: 'Cocokkan kata kunci pada pertanyaan (misalnya "kekuwatan utama", "sarat", atau "kaluwihan") dengan kalimat pada paragraf bacaan.',
                sumber: 'Pengetahuan Pendukung'
              }
            ],
            contohKonkret: [
              {
                judul: 'Contoh Pertanyaan dari Hal. 12 & 14',
                isi: 'Pitakonan: Apa ancas utama Ratu Rimba njaga alas? Wangsulan: Supaya kabeh makhluk bisa urip kanthi aman lan lestari.',
                terjemahan: 'Pertanyaan: Apa tujuan utama Ratu Rimba menjaga hutan? Jawaban: Supaya semua makhluk dapat hidup dengan aman dan lestari.'
              }
            ],
            miskonsepsi: {
              keliru: 'Mengartikan "irah-irahan" sebagai akhir cerita atau tokoh utama.',
              pelurusan: '"Irah-irahan" dalam bahasa Jawa berarti judul cerita (contoh hal. 12 no. 1: Irah-irahan crita kasebut yaiku Legenda Ratu Rimba).'
            },
            aktivitasMemahami: 'Pelajari daftar istilah penting cerita (irah-irahan, paraga, ancas, piwulang) dan contoh jawabannya.',
            aktivitasMengaplikasi: 'Jawab kuis pemahaman bacaan Pitik lan Manuk Merak dan Rara Jonggrang langsung di Lab Simak Crita.',
            aktivitasMerefleksi: 'Catat kata bahasa Jawa baru yang baru kamu ketahui artinya dari cerita hari ini.',
            labTabTarget: 'simak',
            rangkuman: [
              'Irah-irahan = judul; Paraga = tokoh; Ancas = tujuan; Piwulang = pesan moral.',
              'Jawaban pertanyaan isi cerita selalu merujuk pada fakta yang ada di dalam teks.'
            ],
            kriteriaKeberhasilan: 'Menjawab benar minimal 80% pertanyaan pemahaman bacaan berdasarkan teks yang disimak.',
            remedial: 'Gunakan fitur sorot kalimat kunci di Lab Simak Crita untuk menemukan letak jawaban dalam paragraf.',
            pengayaan: 'Jawab pertanyaan HOTS tentang Rara Jonggrang (mengapa jin kembali sebelum fajar tiba?).',
            formativeQuestions: [
              {
                id: 'f-112-1',
                iktpId: 'iktp-1-1-2',
                question: 'Ing crita "Pitik lan Manuk Merak", apa kaluwihan sing diduweni dening pitik?',
                options: [
                  { id: 'a', text: 'Wulune endah lan warna-warni' },
                  { id: 'b', text: 'Bisa mabur adoh ngliwati gunung' },
                  { id: 'c', text: 'Sregep lan bisa nggolek panganan kanggo nguripi anak-anake' },
                  { id: 'd', text: 'Seneng pamer ing kebon' }
                ],
                correctId: 'c',
                explanation: 'Pada hal. 14, Pitik berkata bahwa meski bulunya tidak indah, ia rajin mencari makan untuk keluarganya.'
              },
              {
                id: 'f-112-2',
                iktpId: 'iktp-1-1-2',
                question: 'Pira cacahe candhi sing wis rampung digawe jin sadurunge padha mbalik ing crita Rara Jonggrang?',
                options: [
                  { id: 'a', text: '100 candhi' },
                  { id: 'b', text: '999 candhi' },
                  { id: 'c', text: '1.000 candhi' },
                  { id: 'd', text: '500 candhi' }
                ],
                correctId: 'b',
                explanation: 'Sesuai teks hal. 14: "Sejatine candhine iku wis ana 999, ngira kurang siji."'
              }
            ]
          }
        ]
      },
      {
        id: 'tp-1-2',
        code: 'Subbab 1.2 / TP',
        title: 'Ngringkes lan Nyritakake Crita marang Wong Liya',
        rumusanTP: '[Rumusan TP belum diisi]',
        iktpList: [
          {
            id: 'iktp-1-2-1',
            code: 'IKTP 1.2.1',
            title: 'Menulis pokok dan ringkasan cerita',
            babId: 'bab-1',
            tpId: 'tp-1-2',
            apersepsi: 'Jika temanmu tidak ikut mendengarkan dongeng yang panjang, bagaimana cara menceritakannya kembali secara singkat tetapi isinya tetap lengkap?',
            tujuan: 'Kamu dapat menemukan kalimat pokok (ukara pokok) di tiap paragraf dan merangkainya menjadi ringkasan (ikhtisar / sinopsis) cerita yang runtut.',
            prasyarat: 'Mampu membedakan informasi utama dengan kalimat penjelas (ukara panjlentreh).',
            konsepInti: [
              {
                judul: 'Pokok Pikiran & Paragraf Deduktif',
                penjelasan: 'Dalam hal. 32 soal B.3, paragraf yang kalimat pokoknya berada di awal paragraf lalu diikuti kalimat penjelas disebut paragraf deduktif. Menemukan kalimat pokok membantu kita membuat ringkasan.',
                sumber: 'Buku Sumber'
              },
              {
                judul: 'Jeneng Liyane Ringkesan Wacan',
                penjelasan: 'Ringkesan wacan (ringkasan bacaan) juga disebut ikhtisar atau sinopsis (hal. 32 B.4). Ringkasan dibuat singkat, padat, tetap menjaga urutan kejadian, dan tidak mengubah alur cerita.',
                sumber: 'Buku Sumber'
              }
            ],
            contohKonkret: [
              {
                judul: 'Ringkasan Paragraf 1 Legenda Ratu Rimba',
                isi: 'Pokok: Ratu Rimba iku ratu kang wicaksana lan njaga katentreman kabeh makhluk ing alas gedhe.',
                terjemahan: 'Inti ringkasan diambil tanpa menyalin seluruh kalimat deskriptif yang panjang.'
              }
            ],
            miskonsepsi: {
              keliru: 'Membuat ringkasan dengan menyalin seluruh paragraf pertama saja atau mengubah akhir cerita.',
              pelurusan: 'Ringkasan harus merangkum pokok dari awal, tengah, hingga akhir cerita secara singkat dan akurat.'
            },
            aktivitasMemahami: 'Amati bagaimana 4 paragraf Legenda Ratu Rimba diperas menjadi 3 kalimat pokok.',
            aktivitasMengaplikasi: 'Susun pokok cerita Pitik lan Manuk Merak menjadi ringkasan singkat di Lab Simak Crita.',
            aktivitasMerefleksi: 'Periksa apakah ringkasanmu sudah memuat tokoh, kejadian utama, dan akhir cerita.',
            labTabTarget: 'simak',
            rangkuman: [
              'Ringkesan wacan uga diarani ikhtisar utawa sinopsis.',
              'Paragrap deduktif nduweni ukara pokok ing ngarep paragrap.',
              'Langkah meringkas: baca/simak -> catat pokok tiap paragraf -> rangkai dengan kalimat singkat.'
            ],
            kriteriaKeberhasilan: 'Mampu memilih dan menulis ringkasan cerita dengan urutan awal-tengah-akhir yang lengkap.',
            remedial: 'Pilih kalimat pokok dari dua pilihan kalimat pada setiap paragraf terlebih dahulu.',
            pengayaan: 'Buat sinopsis 3 kalimat dari cerita Rara Jonggrang (hal. 14).',
            formativeQuestions: [
              {
                id: 'f-121-1',
                iktpId: 'iktp-1-2-1',
                question: 'Paragrap kang ukara pokoke manggon ing ngarep paragrap, banjur kasusul ukara panjlentrehe diarani paragrap ....',
                options: [
                  { id: 'a', text: 'induktif' },
                  { id: 'b', text: 'deduktif' },
                  { id: 'c', text: 'campuran' },
                  { id: 'd', text: 'naratif' }
                ],
                correctId: 'b',
                explanation: 'Pada hal. 32 soal B.3: paragraf dengan kalimat utama di awal disebut paragraf deduktif.'
              },
              {
                id: 'f-121-2',
                iktpId: 'iktp-1-2-1',
                question: 'Jeneng liyane ringkesan wacan yaiku ....',
                options: [
                  { id: 'a', text: 'cengkorongan' },
                  { id: 'b', text: 'ikhtisar utawa sinopsis' },
                  { id: 'c', text: 'pacelathon' },
                  { id: 'd', text: 'dasanama' }
                ],
                correctId: 'b',
                explanation: 'Sesuai materi hal. 32 soal B.4, nama lain ringkasan bacaan adalah ikhtisar atau sinopsis.'
              }
            ]
          },
          {
            id: 'iktp-1-2-2',
            code: 'IKTP 1.2.2',
            title: 'Membuat kalimat tanya',
            babId: 'bab-1',
            tpId: 'tp-1-2',
            apersepsi: 'Jika ada jawaban "Saben wayah isuk, Bapak maos koran", kira-kira pertanyaan apa yang tepat untuk jawaban itu?',
            tujuan: 'Kamu dapat membuat kalimat tanya (ukara pitakon) dalam bahasa Jawa menggunakan kata tanya yang sesuai (Apa, Sapa, Kapan, Ing ngendi, Kepriye, Pira, Geneya).',
            prasyarat: 'Memahami isi kalimat pernyataan (ukara andharan) dan mengenal tanda tanya (?).',
            konsepInti: [
              {
                judul: 'Kata Tanya Bahasa Jawa (Tembung Pitakon)',
                penjelasan: 'Apa (benda/kegiatan), Sapa (orang/tokoh), Kapan (waktu), Ing ngendi (tempat), Kepriye (cara/keadaan), Pira (jumlah), Geneya / Apa sebabe (alasan/tujuan). Setiap kalimat tanya diakhiri tanda tanya (?).',
                sumber: 'Pengetahuan Pendukung'
              },
              {
                judul: 'Menyesuaikan Pertanyaan dengan Jawaban (Latihan Hal. 14)',
                penjelasan: 'Jika kalimatnya menerangkan waktu ("Saben wayah isuk"), gunakan "Kapan". Jika menerangkan kegiatan atau hobi ("seneng mlaku-mlaku menyang alas kanggo njelajah"), gunakan "Apa" atau "Kepriye" / "Ing ngendi".',
                sumber: 'Buku Sumber'
              }
            ],
            contohKonkret: [
              {
                judul: 'Latihan Buku Hal. 14 No. 4',
                isi: 'Ukara: "Saben wayah isuk, Bapak maos koran." -> Ukara pitakon: "Kapan Bapak maos koran?" utawa "Apa kang ditindakake Bapak saben wayah isuk?"',
                terjemahan: 'Kalimat tanya harus selalu cocok dengan informasi pada kalimat jawaban.'
              }
            ],
            miskonsepsi: {
              keliru: 'Membuat kalimat tanya yang jawabannya tidak ada di teks atau lupa memberi tanda tanya (?).',
              pelurusan: 'Selalu pilih kata tanya yang merujuk tepat pada unsur jawaban (waktu -> kapan, orang -> sapa, tempat -> ing ngendi) dan akhiri dengan tanda tanya (?).'
            },
            aktivitasMemahami: 'Pasangkan 6 kata tanya bahasa Jawa dengan jenis informasi yang ditanyakannya.',
            aktivitasMengaplikasi: 'Buat kalimat tanya yang sesuai untuk kalimat "Damar seneng banget mlaku-mlaku menyang alas kanggo njelajah..." di Lab Simak Crita.',
            aktivitasMerefleksi: 'Cek apakah kalimat tanya yang kamu buat sudah diawali huruf kapital dan diakhiri tanda tanya.',
            labTabTarget: 'simak',
            rangkuman: [
              'Tembung pitakon: Apa, Sapa, Kapan, Ing ngendi, Pira, Kepriye, Geneya.',
              'Ukara pitakon mesthi dipungkasi tandha pitakon (?).'
            ],
            kriteriaKeberhasilan: 'Mampu menyusun kalimat tanya yang sesuai dengan jawaban yang diberikan minimal pada 2 kasus.',
            remedial: 'Gunakan kartu bantu "Kata Tanya -> Jenis Jawaban" sebelum menyusun kalimat tanya.',
            pengayaan: 'Buatlah 3 kalimat tanya berbeda dari satu teks cerita Sinta (hal. 32 C.1–5).',
            formativeQuestions: [
              {
                id: 'f-122-1',
                iktpId: 'iktp-1-2-2',
                question: 'Ukara jawaban: "Saben wayah isuk, Bapak maos koran." Ukara pitakon sing cocog kanggo nakokake wektu yaiku ....',
                options: [
                  { id: 'a', text: 'Ing ngendi Bapak maos koran?' },
                  { id: 'b', text: 'Kapan Bapak maos koran?' },
                  { id: 'c', text: 'Pira regane koran Bapak?' },
                  { id: 'd', text: 'Sapa sing tuku koran?' }
                ],
                correctId: 'b',
                explanation: '"Saben wayah isuk" menunjukkan waktu, sehingga kata tanya yang tepat adalah Kapan.'
              },
              {
                id: 'f-122-2',
                iktpId: 'iktp-1-2-2',
                question: 'Kanggo nakokake papan panggonan (tempat), tembung pitakon sing bener yaiku ....',
                options: [
                  { id: 'a', text: 'Ana ngendi / Ing ngendi' },
                  { id: 'b', text: 'Pira' },
                  { id: 'c', text: 'Kapan' },
                  { id: 'd', text: 'Sapa' }
                ],
                correctId: 'a',
                explanation: 'Ana ngendi / Ing ngendi digunakan untuk menanyakan tempat kejadian (seperti hal. 32 C.3: "Ana ngendi posisine ibu kepala sekolah?").'
              }
            ]
          },
          {
            id: 'iktp-1-2-3',
            code: 'IKTP 1.2.3',
            title: 'Menceritakan kembali teks narasi yang didengar dengan bahasa sendiri',
            babId: 'bab-1',
            tpId: 'tp-1-2',
            apersepsi: 'Bisakah kamu menceritakan ulang dongeng Ratu Rimba kepada adik atau temanmu tanpa membaca bukunya?',
            tujuan: 'Kamu dapat menceritakan kembali isi cerita yang telah didengar menggunakan kalimatmu sendiri secara runtut, jelas, dan percaya diri.',
            prasyarat: 'Sudah menguasai pokok cerita dan ringkasan (IKTP 1.2.1).',
            konsepInti: [
              {
                judul: 'Langkah Menceritakan Kembali (Nyritakake Maneh)',
                penjelasan: '1) Gunakan kata-katamu sendiri (tidak menghafal kata per kata), 2) Ceritakan secara urut dari awal, masalah (konflik), hingga penyelesaian, 3) Gunakan intonasi dan suara yang jelas agar pendengar mengerti.',
                sumber: 'Pengetahuan Pendukung'
              }
            ],
            contohKonkret: [
              {
                judul: 'Contoh Cerita Ulang Singkat Pitik lan Manuk Merak',
                isi: 'Ing desa ana pitik kang sregep lan merak kang wulune apik. Pitik rumangsa iren marang wulune merak, nanging merak uga ora bisa mabur adoh. Pungkasane kekarone ngerti yen saben makhluk nduweni kaluwihan dhewe-dhewe.',
                terjemahan: 'Menggunakan kalimat sendiri yang runtut namun tetap menjaga pesan asli.'
              }
            ],
            miskonsepsi: {
              keliru: 'Mengira menceritakan kembali berarti harus menghafal persis semua kata dalam buku atau menambah tokoh baru yang tidak ada.',
              pelurusan: 'Cerita ulang boleh memakai bahasa sendiri yang sederhana, asalkan tokoh, kejadian utama, dan pesannya tetap sesuai.'
            },
            aktivitasMemahami: 'Bandingkan teks asli dengan contoh cerita ulang 3 kalimat.',
            aktivitasMengaplikasi: 'Gunakan panduan urutan kartu cerita di Lab Simak Crita untuk berlatih menyusun cerita ulang dengan bahasamu sendiri dan menyimpannya ke portofolio.',
            aktivitasMerefleksi: 'Nilai dirimu: apakah ceritamu sudah mudah dipahami oleh pendengar?',
            labTabTarget: 'simak',
            rangkuman: [
              'Nyritakake maneh nganggo basa dhewe kanthi alur kang runtut.',
              'Ora kena ngilangi tokoh utama lan pesen moral crita.'
            ],
            kriteriaKeberhasilan: 'Mampu menyusun cerita ulang minimal 3 kalimat runtut (pembuka, inti, penutup) tanpa mengubah pesan cerita.',
            remedial: 'Gunakan kerangka bantu: "Ing wiwitane... Banjur... Pungkasane...".',
            pengayaan: 'Rekam atau bacakan cerita ulangmu dengan intonasi berbeda untuk tiap tokoh.',
            formativeQuestions: [
              {
                id: 'f-123-1',
                iktpId: 'iktp-1-2-3',
                question: 'Nalika nyritakake maneh crita marang wong liya nganggo basane dhewe, bab sing kudu dijaga yaiku ....',
                options: [
                  { id: 'a', text: 'Nambah tokoh anyar supaya luwih lucu' },
                  { id: 'b', text: 'Alur crita runtut lan pesen morale tetep bener' },
                  { id: 'c', text: 'Ngilangake bagean sing ora disenengi' },
                  { id: 'd', text: 'Maca teks persis tanpa mandheg' }
                ],
                correctId: 'b',
                explanation: 'Menceritakan kembali dengan bahasa sendiri harus tetap mempertahankan alur yang runtut serta pesan moral cerita.'
              },
              {
                id: 'f-123-2',
                iktpId: 'iktp-1-2-3',
                question: 'Tembung panggandheng sing cocog kanggo miwiti bagean pungkasan nalika nyritakake maneh yaiku ....',
                options: [
                  { id: 'a', text: 'Pungkasane / Wusanane' },
                  { id: 'b', text: 'Ing jaman biyen' },
                  { id: 'c', text: 'Sapa sing' },
                  { id: 'd', text: 'Amarga saka' }
                ],
                correctId: 'a',
                explanation: '"Pungkasane" (akhirnya) menandai bagian penutup alur cerita.'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'bab-2',
    code: 'BAB 2 / CP',
    pasinaonName: 'Pasinaon 2',
    title: 'Unggah-Ungguh',
    rumusanCP: '[Rumusan CP belum diisi — silakan lengkapi di Pengaturan Identitas Kurikulum jika tersedia dokumen resmi sekolah]',
    description: 'Memahami tata krama berbahasa Jawa (ngoko dan krama), sopan santun sapa aruh, menyusun teks dialog (pacelathon), dan mempraktikkan sapa aruh kepada orang tua, guru, dan teman.',
    subbabList: [
      {
        id: 'tp-2-1',
        code: 'Subbab 2.1 / TP',
        title: 'Mahami Sapa Aruh',
        rumusanTP: '[Rumusan TP belum diisi]',
        iktpList: [
          {
            id: 'iktp-2-1-1',
            code: 'IKTP 2.1.1',
            title: 'Mengetahui unggah-ungguh terhadap orang lain',
            babId: 'bab-2',
            tpId: 'tp-2-1',
            apersepsi: 'Mengapa cara kita berbicara dengan teman bermain berbeda dengan cara berbicara kepada Bapak/Ibu Guru atau kakek-nenek?',
            tujuan: 'Kamu dapat membedakan dua ragam utama unggah-ungguh basa Jawa (Ngoko dan Krama, beserta bagian Lugu dan Alus) serta mengetahui kapan masing-masing digunakan.',
            prasyarat: 'Mengenal kosakata dasar tindakan sehari-hari (tangi/wungu, numpak/nitih, ngombe/ngunjuk).',
            konsepInti: [
              {
                judul: 'Pengertian Sapa Aruh & Unggah-Ungguh Basa (Hal. 17 & 25)',
                penjelasan: 'Sapa aruh yaiku kagiatan ngluruhi (menyapa) wong liya kang ditemoni. Unggah-ungguh basa Jawa dibagi menjadi dua: Ngoko lan Krama.',
                sumber: 'Buku Sumber'
              },
              {
                judul: 'Pembagian Ngoko (Ngoko Lugu & Ngoko Alus) — Hal. 17',
                penjelasan: '1) Ngoko lugu: tataran paling asor, tembunge ngoko kabeh, kanggo bocah marang kanca sapadha-padha utawa wong tuwa marang bocah. 2) Ngoko alus: basa ngoko kacampur tembung krama inggil tumrap wong sing diajak guneman (sing dikramainggilake tembung sesulih lan tembung kriya; ater-ater lan panambang tetep ngoko).',
                sumber: 'Buku Sumber'
              },
              {
                judul: 'Pembagian Krama (Krama Lugu & Krama Alus) — Hal. 17 & 32',
                penjelasan: '1) Krama lugu: tembung-tembunge krama kabeh. 2) Krama alus: tetembungane krama (ater-ater lan panambang krama) lan krama inggil kanggo ngurmati wong sing diajak guneman (murid marang guru, anak marang wong tuwa).',
                sumber: 'Buku Sumber'
              }
            ],
            contohKonkret: [
              {
                judul: 'Contoh Padanan Kata (Hal. 31)',
                isi: 'Aku (ngoko) -> Kula (krama) | Kowe (ngoko) -> Panjenengan (krama inggil) | Tangi (ngoko) -> Wungu (krama inggil) | Numpak (ngoko) -> Nitih (krama inggil) | Ngombe banyu -> Ngunjuk toya.',
                terjemahan: 'Gunakan kata krama inggil hanya untuk menghormati orang lain yang lebih tua/dihormati, bukan untuk diri sendiri!'
              }
            ],
            miskonsepsi: {
              keliru: 'Memakai krama inggil untuk diri sendiri (misal: "Kula badhe dhahar / nitih"), atau mengira krama alus dipakai orang tua kepada anaknya.',
              pelurusan: 'Krama inggil dipakai untuk orang yang dihormati (orang tua/guru). Untuk diri sendiri cukup krama lugu/andhap asor (misal: "kula nedha", "kula numpak").'
            },
            aktivitasMemahami: 'Eksplorasi Flowchart Interaktif Unggah-Ungguh di Lab Pacelathon untuk melihat bagaimana lawan bicara menentukan ragam bahasa.',
            aktivitasMengaplikasi: 'Ubah kalimat ngoko "Ibu ngombe banyu" menjadi krama yang tepat ("Ibu ngunjuk toya").',
            aktivitasMerefleksi: 'Renungkan: kata krama apa yang paling sering kamu pakai saat berbicara dengan orang tuamu di rumah?',
            labTabTarget: 'pacelathon',
            rangkuman: [
              'Unggah-ungguh basa ana loro: Ngoko (lugu & alus) lan Krama (lugu & alus).',
              'Ngoko kanggo kanca sapadha-padha; Krama kanggo ngurmati wong kang luwih sepuh.'
            ],
            kriteriaKeberhasilan: 'Mampu membedakan ngoko dan krama serta memasangkan minimal 4 kosakata krama inggil dengan tepat.',
            remedial: 'Pelajari kartu pasangan kata Ngoko ↔ Krama di Lab Pacelathon.',
            pengayaan: 'Bedakan ciri Ngoko Alus vs Krama Alus sesuai ringkasan halaman 17.',
            formativeQuestions: [
              {
                id: 'f-211-1',
                iktpId: 'iktp-2-1-1',
                question: 'Unggah-ungguh basa kang wujud tembung-tembung krama kacampuran basa krama inggil kanggo ngurmati yaiku ....',
                options: [
                  { id: 'a', text: 'ngoko lugu' },
                  { id: 'b', text: 'ngoko alus' },
                  { id: 'c', text: 'krama lugu' },
                  { id: 'd', text: 'krama alus' }
                ],
                correctId: 'd',
                explanation: 'Sesuai hal. 17 dan hal. 32 no. 14: Krama alus adalah campuran tembung krama dan krama inggil untuk menghormati lawan bicara.'
              },
              {
                id: 'f-211-2',
                iktpId: 'iktp-2-1-1',
                question: '"Ibu ngombe banyu." Yen diowahi dadi basa krama sing trep kanggo Ibu yaiku ....',
                options: [
                  { id: 'a', text: 'Ibu nedha banyu' },
                  { id: 'b', text: 'Ibu ngunjuk toya' },
                  { id: 'c', text: 'Ibu mendhet toya' },
                  { id: 'd', text: 'Ibu dhahar toya' }
                ],
                correctId: 'b',
                explanation: 'Krama inggil dari ngombe adalah ngunjuk, dan krama dari banyu adalah toya (hal. 31 no. 9).'
              }
            ]
          },
          {
            id: 'iktp-2-1-2',
            code: 'IKTP 2.1.2',
            title: 'Membuat teks pacelathon dengan unggah-ungguh',
            babId: 'bab-2',
            tpId: 'tp-2-1',
            apersepsi: 'Bagaimana cara menulis percakapan (pacelathon) antara Andre dan Pak Guru yang sopan dan sesuai aturan?',
            tujuan: 'Kamu dapat menyusun teks pacelathon sederhana dengan penulisan nama tokoh, tanda titik dua (:), tanda petik ("..."), dan pilihan ragam basa yang tepat.',
            prasyarat: 'Memahami ragam Ngoko dan Krama (IKTP 2.1.1) dan aturan mendengarkan pacelathon (topik, tokoh, tempat, intonasi tidak berteriak — hal. 17).',
            konsepInti: [
              {
                judul: 'Ciri dan Tata Tulis Teks Pacelathon (Hal. 25)',
                penjelasan: 'Pacelathon adalah teks percakapan dua orang atau lebih. Penulisannya mencantumkan nama tokoh diikuti tanda titik dua (:), dan kalimat ucapannya diapit tanda petik ("..."). Contoh Andre dan Guru di halaman 25.',
                sumber: 'Buku Sumber'
              },
              {
                judul: 'Paugeran Pacelathon (Hal. 17)',
                penjelasan: 'Dalam pacelathon harus jelas: (a) Topik yang dibicarakan, (b) Siapa saja tokohnya, (c) Di mana tempatnya, dan (d) Intonasi berbicara teratur, ora angger bengok-bengok (tidak asal berteriak).',
                sumber: 'Buku Sumber'
              }
            ],
            contohKonkret: [
              {
                judul: 'Cuplikan Pacelathon Hal. 25',
                isi: 'Andre : "Sugeng enjing, Bapak/Ibu Guru. Kula badhe nyuwun pirsa panjenengan, punapa maknane kepahlawanan punika?"\nGuru : "Sugeng enjing, nak. Kapahlawanan iku tumindak sing mulya..."',
                terjemahan: 'Perhatikan penggunaan krama oleh Andre ("Sugeng enjing... Kula badhe nyuwun pirsa...") dan sapaan hangat guru ("Sugeng enjing, nak.").'
              }
            ],
            miskonsepsi: {
              keliru: 'Menulis dialog tanpa tanda petik atau membuat anak memakai basa ngoko kasar kepada gurunya.',
              pelurusan: 'Selalu cek siapa yang berbicara kepada siapa: murid ke guru memakai krama, guru ke murid boleh ngoko ramah.'
            },
            aktivitasMemahami: 'Amati struktur teks pacelathon Andre & Guru serta pacelathon telepon Bu Rahayu & Ani (hal. 31 no. 13).',
            aktivitasMengaplikasi: 'Susun teks pacelathon 4 baris di Studio Pacelathon dan simpan ke Portofolio.',
            aktivitasMerefleksi: 'Periksa kembali apakah tanda petik, titik dua, dan kata sapaanmu sudah sopan.',
            labTabTarget: 'pacelathon',
            rangkuman: [
              'Pacelathon ditulis nganggo jeneng paraga + titik loro (:) + tandha petik ("...").',
              'Intonasi pacelathon kudu teratur lan ora bengok-bengok.'
            ],
            kriteriaKeberhasilan: 'Mampu menyusun minimal 2 pasang dialog timbal balik sesuai unggah-ungguh tokoh.',
            remedial: 'Lengkapi dialog rumpang menggunakan pilihan kata krama yang disediakan di Lab Pacelathon.',
            pengayaan: 'Buat teks pacelathon lewat telepon seperti contoh Ani lan Bu Rahayu (hal. 31).',
            formativeQuestions: [
              {
                id: 'f-212-1',
                iktpId: 'iktp-2-1-2',
                question: 'Ing pacelathon "R.A. Kartini" (hal. 25), Andre matur marang Bapak/Ibu Guru nganggo basa ....',
                options: [
                  { id: 'a', text: 'ngoko lugu' },
                  { id: 'b', text: 'krama' },
                  { id: 'c', text: 'padinan' },
                  { id: 'd', text: 'kasar' }
                ],
                correctId: 'b',
                explanation: 'Andre adalah murid yang berbicara kepada guru, sehingga ia menggunakan basa krama (krama alus).'
              },
              {
                id: 'f-212-2',
                iktpId: 'iktp-2-1-2',
                question: 'Bu Rahayu: "Hallo, menika sinten?" Ani: "Kula Ani, Bu..." Pacelathon kasebut dumadi ing ....',
                options: [
                  { id: 'a', text: 'layang' },
                  { id: 'b', text: 'dalan' },
                  { id: 'c', text: 'kantor' },
                  { id: 'd', text: 'telepon' }
                ],
                correctId: 'd',
                explanation: 'Kata sapaan "Hallo, menika sinten?" menunjukkan percakapan terjadi lewat telepon (hal. 31 no. 13).'
              }
            ]
          }
        ]
      },
      {
        id: 'tp-2-2',
        code: 'Subbab 2.2 / TP',
        title: 'Sapa Aruh karo Wong Tuwa lan Kanca',
        rumusanTP: '[Rumusan TP belum diisi]',
        iktpList: [
          {
            id: 'iktp-2-2-1',
            code: 'IKTP 2.2.1',
            title: 'Melakukan sapa aruh terhadap orang lain dengan tepat',
            babId: 'bab-2',
            tpId: 'tp-2-2',
            apersepsi: 'Apa yang harus kamu ucapkan dan lakukan saat bertemu Ibu Kepala Sekolah di gerbang pagi hari, saat berpamitan berangkat sekolah, atau saat bertamu ke rumah tetangga?',
            tujuan: 'Kamu dapat mempraktikkan sapa aruh, berpamitan, memuji, dan bertamu dengan ucapan dan sikap tubuh (polatan sumeh, andhap asor, ngaras tangan) yang tepat kepada orang tua, guru, dan teman.',
            prasyarat: 'Memahami aturan dasar unggah-ungguh Ngoko dan Krama (TP 2.1).',
            konsepInti: [
              {
                judul: 'Praktik Sapa Aruh & Salam (Hal. 26 & 32)',
                penjelasan: 'Saat bertemu guru/orang tua di pagi hari ucapkan "Sugeng enjing, Bu/Pak" sambil tersenyum (polatan kang sumeh) dan salaman/ngaras tangan. Saat berpamitan ke sekolah, bersikap sopan dan nyuwun pangestu (mohon doa restu), tidak sambil berlari karena terburu-buru (hal. 31 no. 2 & 4).',
                sumber: 'Buku Sumber'
              },
              {
                judul: 'Tata Krama Bertamu (Hal. 13 no. 7–8)',
                penjelasan: 'Saat bertamu (mertamu), meskipun pintu terbuka kita wajib uluk salam / kula nuwun atau mengetuk pintu (dhodhog lawang) paling banyak tiga kali (kaping telu), serta memakai busana kang becik untuk menghormati tuan rumah (ngurmati ingkang kagungan dalem).',
                sumber: 'Buku Sumber'
              },
              {
                judul: 'Sikap Andhap Asor & Ulat Manis (Hal. 63 no. 14)',
                penjelasan: 'Berbicara kepada orang tua harus andhap asor (rendah hati), ulat manis (wajah ramah), tembung becik (kata baik), dan tidak boleh ngayawara (berbohong/mengada-ada).',
                sumber: 'Buku Sumber'
              }
            ],
            contohKonkret: [
              {
                judul: 'Teladan Sinta di Gerbang Sekolah (Hal. 32)',
                isi: 'Sinta salaman marang ibu kepala sekolah kanthi matur, "Sugeng enjang Bu."',
                terjemahan: 'Sopan santun sapa aruh menggabungkan ucapan krama yang baik dan sikap tubuh ramah.'
              }
            ],
            miskonsepsi: {
              keliru: 'Mengetuk pintu berkali-kali tanpa henti saat bertamu, atau memakai baju rapi hanya untuk pamer.',
              pelurusan: 'Hal. 13 no. 7–8 menegaskan dhodhog lawang paling banyak 3 kali dan berbusana rapi bertujuan ngurmati ingkang kagungan dalem (menghormati tuan rumah).'
            },
            aktivitasMemahami: 'Pelajari 4 situasi sapa aruh: Bertemu Guru, Berpamitan ke Orang Tua, Bertamu, dan Memuji Adik/Teman.',
            aktivitasMengaplikasi: 'Mainkan Simulator Sapa Aruh di Lab Pacelathon dan pilih respon ucapan serta sikap yang tepat pada setiap skenario.',
            aktivitasMerefleksi: 'Tuliskan satu kebiasaan baik sapa aruh yang akan kamu praktikkan besok di sekolah.',
            labTabTarget: 'pacelathon',
            rangkuman: [
              'Sapa aruh marang guru/wong tuwa nganggo basa krama lan sikap andhap asor.',
              'Pamitan kudu nyuwun pangestu, ora sinambi mlayu.',
              'Mertamu: uluk salam / dhodhog lawang paling akeh kaping telu.'
            ],
            kriteriaKeberhasilan: 'Memilih respon sapa aruh yang tepat pada seluruh 4 skenario simulasi.',
            remedial: 'Ulangi skenario simulasi yang belum tepat dengan membaca petunjuk lawan bicara.',
            pengayaan: 'Praktikkan ucapan ngajak makan atau memuji dengan basa krama (contoh hal. 26 B.3 dan hal. 32 no. 15).',
            formativeQuestions: [
              {
                id: 'f-221-1',
                iktpId: 'iktp-2-2-1',
                question: 'Sanadyan lawange kabukak, nalika mertamu kudu uluk salam utawa dhodhog lawang paling akeh kaping ....',
                options: [
                  { id: 'a', text: 'loro' },
                  { id: 'b', text: 'telu' },
                  { id: 'c', text: 'papat' },
                  { id: 'd', text: 'lima' }
                ],
                correctId: 'b',
                explanation: 'Sesuai hal. 13 no. 7: mengetuk pintu atau mengucap salam saat bertamu paling banyak 3 kali (telu).'
              },
              {
                id: 'f-221-2',
                iktpId: 'iktp-2-2-1',
                question: 'Sadurunge budhal menyang sekolah, Rini pamit lan nyuwun ... marang bapak lan ibune.',
                options: [
                  { id: 'a', text: 'dipapag' },
                  { id: 'b', text: 'pangestu' },
                  { id: 'c', text: 'diterke' },
                  { id: 'd', text: 'pangapura' }
                ],
                correctId: 'b',
                explanation: 'Sesuai hal. 46 no. 2: saat berpamitan berangkat sekolah, anak memohon pangestu (doa restu) kepada orang tua.'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'bab-3',
    code: 'BAB 3 / CP',
    pasinaonName: 'Pasinaon 3',
    title: 'Teks Narasi',
    rumusanCP: '[Rumusan CP belum diisi — silakan lengkapi di Pengaturan Identitas Kurikulum jika tersedia dokumen resmi sekolah]',
    description: 'Mengenal pengertian, ciri-ciri, dan unsur teks narasi, menyusun kalimat serta paragraf berdasarkan gambar dan gambar seri, hingga menceritakan kembali teks narasi.',
    subbabList: [
      {
        id: 'tp-3-1',
        code: 'Subbab 3.1 / TP',
        title: 'Nulis Ukara Adhedhasar Gambar',
        rumusanTP: '[Rumusan TP belum diisi]',
        iktpList: [
          {
            id: 'iktp-3-1-1',
            code: 'IKTP 3.1.1',
            title: 'Memahami pengertian dan ciri-ciri teks narasi',
            babId: 'bab-3',
            tpId: 'tp-3-1',
            apersepsi: 'Apa bedanya cerita dongeng seperti Ratu Rimba dengan laporan pengamatan atau iklan ajakan?',
            tujuan: 'Kamu dapat memahami pengertian, ciri-ciri (titikane), serta unsur pembentuk teks narasi (tokoh, alur, latar, dan tema).',
            prasyarat: 'Sudah mengenal cerita dongeng dan pacelathon pada Pasinaon 1–2.',
            konsepInti: [
              {
                judul: 'Pengertian & Jenis Wacan (Hal. 47 & 62)',
                penjelasan: 'Jenis bacaan (jinising wacan) meliputi narasi, deskripsi, dan persuasi (hal. 47 no. 10). Teks narasi yaiku wacan kang nyritakake kedadeyan utawa prastawa kanthi runtut manut urutan wektu (kronologis), tuladhane crita legenda utawa dongeng (hal. 62 no. 2).',
                sumber: 'Buku Sumber'
              },
              {
                judul: 'Unsur Utama dan Ciri Teks Narasi (Hal. 32 & 62)',
                penjelasan: 'Unsur utama teks narasi yaiku tokoh, alur, lan latar (hal. 62 no. 1). Latar papan nuduhake panggonan kedadeyan crita (hal. 62 no. 3). Alur ana telu: maju, mundur, lan campuran (hal. 32 B.2). Prakara sing dadi dhasare crita diarani tema (hal. 32 B.1). Cengkorongan uga diarani kerangka / rancangan utawa judul? Catatan: di soal hal. 47 no. 9 terdapat pilihan judul/warangka/tema/ukara baku; dalam bahasa Jawa cengkorongan bermakna kerangka/warangka rancangan tulisan.',
                sumber: 'Buku Sumber'
              }
            ],
            contohKonkret: [
              {
                judul: 'Contoh Penanda Latar Waktu & Tempat (Hal. 62)',
                isi: 'Tembung nuduhake wektu: "ing sawijining wengi" (pada suatu malam). Latar papan: "ing jero alas" (di dalam hutan) utawa "ing sawah sing subur".',
                terjemahan: 'Membedakan kata keterangan waktu (kapan) dan keterangan tempat (di mana) sangat penting dalam teks narasi.'
              }
            ],
            miskonsepsi: {
              keliru: 'Mengira "ing jero alas" adalah keterangan waktu atau menyamakan teks narasi dengan laporan data/fakta saja.',
              pelurusan: '"Ing jero alas" adalah latar papan (tempat), sedangkan "ing sawijining wengi" adalah latar wektu (hal. 62 no. 3–4). Teks narasi berciri ada tokoh dan alur cerita, bukan sekadar data khusus.'
            },
            aktivitasMemahami: 'Jelajahi kartu Unsur Narasi (Tokoh, Alur, Latar Papan, Latar Wektu, Tema) dan bedakan jenis wacan.',
            aktivitasMengaplikasi: 'Klasifikasikan potongan kalimat ke dalam kelompok Tokoh, Latar Wektu, atau Latar Papan di Lab Gambar Seri.',
            aktivitasMerefleksi: 'Tuliskan dengan bahasamu sendiri apa saja 3 unsur utama teks narasi.',
            labTabTarget: 'narasi',
            rangkuman: [
              'Teks narasi nyritakake kedadeyan kanthi urut (kronologis), kayata legenda utawa dongeng.',
              'Unsur utama teks narasi: Tokoh, Alur (maju/mundur/campuran), lan Latar (papan & wektu).'
            ],
            kriteriaKeberhasilan: 'Mampu mengidentifikasi unsur tokoh, alur, dan latar serta membedakan penanda waktu dan tempat.',
            remedial: 'Berlatih membedakan kata tempat ("ing ...") dan kata waktu ("nalika ...", "ing sawijining wengi").',
            pengayaan: 'Temukan tema, tokoh, alur, dan latar dari wacan Rina (hal. 46).',
            formativeQuestions: [
              {
                id: 'f-311-1',
                iktpId: 'iktp-3-1-1',
                question: 'Unsur utama teks narasi yaiku ....',
                options: [
                  { id: 'a', text: 'dhaptar panggonan lan wektu' },
                  { id: 'b', text: 'tokoh, alur, lan latar' },
                  { id: 'c', text: 'panemu lan alesan' },
                  { id: 'd', text: 'tabel lan angka' }
                ],
                correctId: 'b',
                explanation: 'Sesuai Gladhen Akir Semester hal. 62 no. 1: unsur utama teks narasi adalah tokoh, alur, lan latar.'
              },
              {
                id: 'f-311-2',
                iktpId: 'iktp-3-1-1',
                question: 'Tembung ing ngisor iki sing nuduhake latar wektu yaiku ....',
                options: [
                  { id: 'a', text: 'ing sawijining wengi' },
                  { id: 'b', text: 'ing jero alas' },
                  { id: 'c', text: 'ing sawah sing subur' },
                  { id: 'd', text: 'ing ngarep omah' }
                ],
                correctId: 'a',
                explanation: '"Ing sawijining wengi" (pada suatu malam) menunjukkan waktu kejadian (hal. 62 no. 4).'
              }
            ]
          }
        ]
      },
      {
        id: 'tp-3-2',
        code: 'Subbab 3.2 / TP',
        title: 'Nulis Mawa Gambar Seri',
        rumusanTP: '[Rumusan TP belum diisi]',
        iktpList: [
          {
            id: 'iktp-3-2-1',
            code: 'IKTP 3.2.1',
            title: 'Menulis kalimat dan paragraf berdasarkan gambar',
            babId: 'bab-3',
            tpId: 'tp-3-2',
            apersepsi: 'Saat melihat gambar anak sedang menyiram bunga di halaman atau warga bekerja bakti membersihkan kampung, kalimat apa yang bisa kamu tulis?',
            tujuan: 'Kamu dapat mengamati gambar tunggal maupun gambar seri dengan teliti, menyusun kata acak menjadi kalimat benar, dan menulis kalimat/paragraf yang sesuai isi gambar.',
            prasyarat: 'Memahami pola kalimat sederhana bahasa Jawa (Jejer/Subjek – Wasesa/Predikat – Lesan/Objek – Katrangan).',
            konsepInti: [
              {
                judul: 'Langkah Mengamati Gambar untuk Menulis Kalimat',
                penjelasan: 'Amati tiga hal pada gambar: (1) Sapa sing ana ing gambar (tokoh), (2) Apa sing lagi ditindakake (kegiatan), lan (3) Ana ing ngendi (tempat). Rangkai menjadi kalimat efektif berhuruf kapital di awal dan bertitik di akhir.',
                sumber: 'Pengetahuan Pendukung'
              },
              {
                judul: 'Menyusun Kata Acak & Gambar Kerja Bakti (Hal. 46–47 & 63)',
                penjelasan: 'Di buku sumber hal. 46 no. 3 ada latihan menyusun kata acak: Ibu – bungah – Nisa – bisa – ing – biyantu – jambu – kebon – banget -> "Nisa bungah banget bisa biyantu ibu ing kebon jambu." Di hal. 47 B.1–3 dan hal. 63 C.1 ada gambar anak berangkat sekolah, menyiram bunga, kerja bakti kampung, dan anak memberi makan ikan di akuarium.',
                sumber: 'Buku Sumber'
              }
            ],
            contohKonkret: [
              {
                judul: 'Contoh Kalimat dari Gambar Hal. 47 & 63',
                isi: 'Gambar nyiram kembang: "Siti sregep nyirami kembang ing ngarep omah saben esuk."\nGambar makani iwak (hal. 63 C.1): "Budi makani iwak ing akuarium kanthi tliti."',
                terjemahan: 'Satu kalimat utuh minimal memuat pelaku dan tindakan yang terlihat pada gambar.'
              }
            ],
            miskonsepsi: {
              keliru: 'Menulis hanya satu kata saja untuk menjawab perintah "Gawea ukara miturut gambar" (seperti menulis "balik" saja atau "nyiram bunga" tanpa subjek).',
              pelurusan: 'Perhatikan catatan penting: "ukara" artinya kalimat lengkap (ada subjek + predikat), bukan sekadar satu kata.'
            },
            aktivitasMemahami: 'Bandingkan jawaban satu kata vs kalimat lengkap yang baik untuk gambar hal. 47.',
            aktivitasMengaplikasi: 'Susun kata acak dan tulis kalimat berdasarkan 3 ilustrasi gambar di Lab Gambar Seri.',
            aktivitasMerefleksi: 'Periksa tulisanmu: apakah sudah memiliki tokoh (subjek) dan kegiatan (predikat)?',
            labTabTarget: 'narasi',
            rangkuman: [
              'Ukara kudu lengkap (ana jejer/pelaku lan wasesa/kegiatan), dudu mung saktembung.',
              'Nulis ukara adhedhasar gambar kudu cocog karo apa sing katon ing gambar.'
            ],
            kriteriaKeberhasilan: 'Mampu menyusun kata acak dan menulis minimal 2 kalimat utuh sesuai ilustrasi gambar.',
            remedial: 'Gunakan pola bantu: [Nama Tokoh] + [Lagi ngapa] + [Ing ngendi].',
            pengayaan: 'Kembangkan satu kalimat gambarmu menjadi paragraf 3 kalimat seperti wacan Siti lan Ibune (hal. 47).',
            formativeQuestions: [
              {
                id: 'f-321-1',
                iktpId: 'iktp-3-2-1',
                question: 'Urutane tembung: "Ibu – bungah – Nisa – bisa – ing – biyantu – jambu – kebon – banget" supaya dadi ukara sing bener yaiku ....',
                options: [
                  { id: 'a', text: 'Nisa bungah banget bisa biyantu ibu ing kebon jambu.' },
                  { id: 'b', text: 'Ibu bungah banget Nisa ing kebon jambu biyantu.' },
                  { id: 'c', text: 'Nisa bungah banget ibu ing kebon jambu biyantu.' },
                  { id: 'd', text: 'Ing kebon jambu biyantu Ibu Nisa bungah banget.' }
                ],
                correctId: 'a',
                explanation: 'Susunan Jejer (Nisa) - Kahanan (bungah banget) - Wasesa (bisa biyantu) - Lesan (ibu) - Katrangan (ing kebon jambu) membentuk kalimat yang paling tepat (hal. 46 no. 3).'
              },
              {
                id: 'f-321-2',
                iktpId: 'iktp-3-2-1',
                question: 'Miturut wacan Siti lan ibune (hal. 47), kagiyatan sing ditindakake saben esuk yaiku ....',
                options: [
                  { id: 'a', text: 'dolanan layangan' },
                  { id: 'b', text: 'nandur lan ngrumat kembang' },
                  { id: 'c', text: 'tuku kembang ing pasar' },
                  { id: 'd', text: 'masak panganan' }
                ],
                correctId: 'b',
                explanation: 'Teks hal. 47 menceritakan Siti menyirami tanaman dan ibunya mencabut rumput teki untuk merawat bunga.'
              }
            ]
          }
        ]
      },
      {
        id: 'tp-3-3',
        code: 'Subbab 3.3 / TP',
        title: 'Nulis Teks Narasi Adhedhasar Gambar Seri',
        rumusanTP: '[Rumusan TP belum diisi]',
        iktpList: [
          {
            id: 'iktp-3-3-1',
            code: 'IKTP 3.3.1',
            title: 'Menulis teks narasi berdasarkan gambar seri',
            babId: 'bab-3',
            tpId: 'tp-3-3',
            apersepsi: 'Jika ada 4 gambar tentang menanam pohon dari bibit sampai berbuah (seperti halaman 46), bagaimana menyatukannya menjadi sebuah cerita yang mengalir?',
            tujuan: 'Kamu dapat mengurutkan gambar seri secara logis dan menulis teks narasi utuh yang memuat tokoh, latar, urutan kejadian, dan judul.',
            prasyarat: 'Menguasai unsur teks narasi (IKTP 3.1.1) dan penulisan kalimat berdasarkan gambar (IKTP 3.2.1).',
            konsepInti: [
              {
                judul: 'Syarat Gambar Seri dan Teks Narasi (Hal. 62 no. 6–8)',
                penjelasan: 'Untuk menggambarkan teks narasi, gambar seri harus menunjukkan: urutan kedadeyan, swasana kedadeyan, lan latar wektu/panggonan. Saat menulis narasi dari gambar, perhatikan: (1) Gambar kudu runtut, (2) Tokoh kudu cetha, (3) Gambar kudu nuduhake kedadeyan.',
                sumber: 'Buku Sumber'
              },
              {
                judul: 'Urutan Gambar Seri Menanam Tanaman (Hal. 46 no. 1)',
                penjelasan: 'Pada hal. 46 no. 1 terdapat 4 gambar: (3) Menanam bibit ke tanah, (1) Menyiram/merawat pohon muda, (4) Pohon tumbuh besar berdaun rimbun, (2) Pohon berbuah/menghasilkan. Urutan gambar seri yang runtut adalah (3) -> (1) -> (4) -> (2).',
                sumber: 'Buku Sumber'
              }
            ],
            contohKonkret: [
              {
                judul: 'Contoh Paragraf dari Gambar Seri Menanam Bibit',
                isi: 'Ing dina Minggu, Budi nandur bibit wit pelem ing latar omah. Saben esuk dheweke sregep nyirami tanduran kasebut. Sawise sawetara wektu, wit pelem iku tuwuh dadi gedhe lan subur. Pungkasane, wit pelem bisa ngasilake woh sing manis.',
                terjemahan: 'Setiap gambar diwakili minimal satu kalimat dengan kata penghubung waktu ("Ing dina Minggu", "Saben esuk", "Sawise...", "Pungkasane").'
              }
            ],
            miskonsepsi: {
              keliru: 'Mengurutkan gambar langsung dari nomor (1)-(2)-(3)-(4) tanpa melihat isi gambarnya, atau memasukkan tabel informasi ke dalam gambar seri narasi.',
              pelurusan: 'Selalu lihat proses sebab-akibat pada gambar! Untuk menanam pohon, bibit ditanam (3) dulu sebelum tumbuh besar (4). Tabel informasi bukan bagian dari gambar seri narasi (hal. 62 no. 7).'
            },
            aktivitasMemahami: 'Periksa 4 kartu gambar seri menanam tanaman (hal. 46) dan amati urutan logisnya.',
            aktivitasMengaplikasi: 'Urutkan gambar seri acak di Lab Gambar Seri, lalu tuliskan narasi lengkapmu dan simpan ke Portofolio.',
            aktivitasMerefleksi: 'Baca ulang paragrafmu: apakah sambungan antar kalimat sudah terasa nyambung?',
            labTabTarget: 'narasi',
            rangkuman: [
              'Gambar seri kudu diurutake dhisik sadurunge ditulis dadi paragraf narasi.',
              'Narasi adhedhasar gambar kudu nduweni tokoh cetha, latar, alur runtut, lan judhul.'
            ],
            kriteriaKeberhasilan: 'Mengurutkan gambar seri dengan benar dan menulis minimal 4 kalimat yang saling berhubungan.',
            remedial: 'Gunakan kata sambung bantu untuk setiap gambar: Wiwitane -> Banjur -> Sawise iku -> Pungkasane.',
            pengayaan: 'Tambahkan pesan moral di akhir paragraf narasimu seperti wacan Rina (hal. 46).',
            formativeQuestions: [
              {
                id: 'f-331-1',
                iktpId: 'iktp-3-3-1',
                question: 'Ing gladhen hal. 46 no. 1, urutan gambar nandur tanduran nganti dadi wit gedhe kang bener yaiku ....',
                options: [
                  { id: 'a', text: '(1), (2), (3), (4)' },
                  { id: 'b', text: '(4), (2), (3), (1)' },
                  { id: 'c', text: '(3), (1), (4), (2)' },
                  { id: 'd', text: '(2), (3), (4), (1)' }
                ],
                correctId: 'c',
                explanation: 'Gambar (3) menanam bibit, (1) merawat/menyiram tunas, (4) pohon tumbuh besar, (2) merawat hasil/buahnya (urutan logis 3-1-4-2).'
              },
              {
                id: 'f-331-2',
                iktpId: 'iktp-3-3-1',
                question: 'Kanggo nggambarake teks narasi, gambar seri kudu nuduhake bab ing ngisor iki, KECUALI ....',
                options: [
                  { id: 'a', text: 'urutan kedadeyan' },
                  { id: 'b', text: 'swasana kedadeyan' },
                  { id: 'c', text: 'latar wektu lan panggonan' },
                  { id: 'd', text: 'tabel informasi' }
                ],
                correctId: 'd',
                explanation: 'Sesuai hal. 62 no. 7: gambar seri menunjukkan (1) urutan kejadian, (2) suasana kejadian, (4) latar waktu & tempat — bukan tabel informasi.'
              }
            ]
          },
          {
            id: 'iktp-3-3-2',
            code: 'IKTP 3.3.2',
            title: 'Menceritakan kembali teks narasi berdasarkan gambar seri',
            babId: 'bab-3',
            tpId: 'tp-3-3',
            apersepsi: 'Setelah tulisan narasi dari gambar seri selesai, bisakah kamu mempresentasikan ceritanya di depan teman-temanmu sambil menunjuk gambarnya satu per satu?',
            tujuan: 'Kamu dapat menceritakan kembali isi teks narasi berdasarkan urutan gambar seri secara lisan maupun tertulis dengan runtut dan ekspresif.',
            prasyarat: 'Sudah mampu mengurutkan gambar seri dan menulis narasi (IKTP 3.3.1).',
            konsepInti: [
              {
                judul: 'Teknik Presentasi Cerita Gambar Seri',
                penjelasan: 'Tunjuk gambar pertama hingga terakhir secara berurutan, ucapkan kalimat pembuka, jelaskan aksi tokoh pada tiap gambar dengan intonasi yang hidup, lalu tutup dengan pesan kebaikan (pesen moral) seperti kisah Rina lan kanca-kancane.',
                sumber: 'Pengetahuan Pendukung'
              }
            ],
            contohKonkret: [
              {
                judul: 'Pesan Moral Wacan Rina (Hal. 46 no. 7)',
                isi: 'Sawise nyritakake Rina lan kanca-kancane resik-resik ing dina Jemuah, tutup kanthi pesen moral: "Pesen morale yaiku pentinge kerjasama kanggo lingkungan sing resik."',
                terjemahan: 'Menutup cerita dengan pesan moral membuat pendengar menangkap manfaat cerita.'
              }
            ],
            miskonsepsi: {
              keliru: 'Membaca terlalu cepat tanpa jeda antar gambar sehingga pendengar bingung perpindahan adegannya.',
              pelurusan: 'Beri jeda singkat tiap berpindah gambar dan gunakan kata penanda waktu (nalika, sawise iku, pungkasane).'
            },
            aktivitasMemahami: 'Pelajari cara menghubungkan 4 gambar menjadi alur presentasi cerita.',
            aktivitasMengaplikasi: 'Gunakan mode Presentasi Gambar Seri di Lab Gambar Seri untuk berlatih membacakan hasil karyamu dan mengecek kelengkapannya.',
            aktivitasMerefleksi: 'Beri tanda pada bagian cerita yang paling kamu sukai untuk diceritakan.',
            labTabTarget: 'narasi',
            rangkuman: [
              'Nyritakake gambar seri kudu runtut saka gambar sepisan nganti pungkasan.',
              'Pungkasi crita kanthi pesen moral utawa amanat sing cetha.'
            ],
            kriteriaKeberhasilan: 'Mampu menyusun dan menyampaikan cerita berdasarkan gambar seri lengkap dengan bagian pembuka, isi, dan pesan moral.',
            remedial: 'Latih menceritakan satu gambar terlebih dahulu sebelum menggabungkan keempatnya.',
            pengayaan: 'Tambahkan dialog singkat tokoh saat menceritakan gambar seri.',
            formativeQuestions: [
              {
                id: 'f-332-1',
                iktpId: 'iktp-3-3-2',
                question: 'Ing wacan "Rina lan kanca-kancane resik-resik halaman sekolah" (hal. 46), pesen moral sing bisa dijupuk yaiku ....',
                options: [
                  { id: 'a', text: 'resik-resik iku ora penting' },
                  { id: 'b', text: 'pentinge kerjasama kanggo lingkungan sing resik' },
                  { id: 'c', text: 'dolanan iku luwih nyenengake tinimbang resik-resik' },
                  { id: 'd', text: 'kantin sekolah dadi rame' }
                ],
                correctId: 'b',
                explanation: 'Sesuai hal. 46 no. 7, pesan moralnya adalah pentingnya kerja sama untuk lingkungan yang bersih.'
              },
              {
                id: 'f-332-2',
                iktpId: 'iktp-3-3-2',
                question: 'Nalika nyritakake gambar seri marang kanca, urutan sing bener yaiku ....',
                options: [
                  { id: 'a', text: 'Diwiwiti saka gambar pungkasan dhisik' },
                  { id: 'b', text: 'Dicritakake kanthi runtut saka gambar wiwitan nganti pungkasan' },
                  { id: 'c', text: 'Mung nyritakake siji gambar sing paling apik' },
                  { id: 'd', text: 'Ngowahi tokoh sing ana ing gambar' }
                ],
                correctId: 'b',
                explanation: 'Menceritakan gambar seri harus runtut dari adegan awal hingga akhir.'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'bab-4',
    code: 'BAB 4 / CP',
    pasinaonName: 'Pasinaon 4',
    title: 'Aksara Jawa Legena',
    rumusanCP: '[Rumusan CP belum diisi — silakan lengkapi di Pengaturan Identitas Kurikulum jika tersedia dokumen resmi sekolah]',
    description: 'Mengenal wujud 20 aksara Jawa legena (Dentawyanjana), sejarah legenda Aji Saka, aturan penulisan di bawah garis (sangisore garis), serta membaca dan menulis kata beraksara Jawa legena.',
    subbabList: [
      {
        id: 'tp-4-1',
        code: 'Subbab 4.1 / TP',
        title: 'Wujude Aksara Jawa',
        rumusanTP: '[Rumusan TP belum diisi]',
        iktpList: [
          {
            id: 'iktp-4-1-1',
            code: 'IKTP 4.1.1',
            title: 'Memahami bentuk aksara jawa legena',
            babId: 'bab-4',
            tpId: 'tp-4-1',
            apersepsi: 'Selain huruf Latin (A–Z), tahukah kamu bahwa masyarakat Jawa memiliki aksara tradisional sendiri yang jumlahnya ada 20?',
            tujuan: 'Kamu dapat memahami pengertian aksara Jawa legena (carakan/dentawyanjana), sifatnya yang berupa suku kata (wanda), jumlahnya (20 aksara), serta aturan penulisannya di bawah garis (sangisore garis).',
            prasyarat: 'Mengenal konsep suku kata (wanda) pada kata sederhana seperti la-ra, na-ta, ba-ta.',
            konsepInti: [
              {
                judul: 'Pengertian & Sifat Aksara Legena (Ringkesan Hal. 58)',
                penjelasan: '1) Aksara Jawa asipat wanda (suku kata / perangan tembung sing muni sakecap), pamacane kabeh legena (berbunyi vokal /a/). 2) Aksara legena yaiku aksara Jawa kang isih lugu utawa durung diwenehi sandhangan/pasangan, cacahe ana 20, wiwit Ha nganti Nga. 3) Urut-urutan Ha tekan Nga disebut Dentawyanjana (hal. 59 no. 7).',
                sumber: 'Buku Sumber'
              },
              {
                judul: 'Tata Tulis Sangisore Garis & Filosofinya (Hal. 58 Poin 5)',
                penjelasan: 'Panulisane aksara Jawa lumrahe ana ing sangisore garis (menggantung di bawah garis buku tulis), kang nduweni teges manungsa ora kena nerak tatanan lan tansah lurus mundhi dhawuh sing digarisake dening Gusti.',
                sumber: 'Buku Sumber'
              },
              {
                judul: 'Daftar 20 Aksara Jawa Legena (Ha–Nga)',
                penjelasan: 'Baris 1: ꦲ (ha), ꦤ (na), ꦕ (ca), ꦫ (ra), ꦏ (ka). Baris 2: ꦢ (da), ꦠ (ta), ꦱ (sa), ꦮ (wa), ꦭ (la). Baris 3: ꦥ (pa), ꦝ (dha), ꦗ (ja), ꦪ (ya), ꦚ (nya). Baris 4: ꦩ (ma), ꦒ (ga), ꦧ (ba), ꦛ (tha), ꦔ (nga).',
                sumber: 'Pengetahuan Pendukung'
              }
            ],
            contohKonkret: [
              {
                judul: 'Tampilan Sangisore Garis',
                isi: 'ꦲ ꦤ ꦕ ꦫ ꦏ — ꦢ ꦠ ꦱ ꦮ ꦭ — ꦥ ꦝ ꦗ ꦪ ꦚ — ꦩ ꦒ ꦧ ꦛ ꦔ',
                terjemahan: 'Setiap aksara sudah berbunyi "-a" (ha, na, ca, ra, ka...) karena belum mendapat sandhangan maupun pasangan.',
                isJavanese: true
              }
            ],
            miskonsepsi: {
              keliru: 'Mengira aksara Jawa legena berjumlah 26 seperti huruf Latin, ditulis di atas garis (sandhuwure garis), atau mengira legena sudah memakai sandhangan/pada.',
              pelurusan: 'Menurut Ringkasan hal. 58 & soal hal. 59 no. 5, 6, 7, 9: jumlahnya 20, sifatnya lugu (tanpa sandhangan/pasangan), urutannya disebut Dentawyanjana, dan ditulis di sangisore garis (di bawah garis).'
            },
            aktivitasMemahami: 'Klik tiap huruf pada Papan 20 Aksara Legena di Lab Aksara Jawa untuk mendengar bacaan dan melihat cara menulisnya di bawah garis.',
            aktivitasMengaplikasi: 'Latih menggambar bentuk aksara Ha, Na, Ca, Ra, Ka di Kanvas Sangisore Garis.',
            aktivitasMerefleksi: 'Sebutkan dari ingatanmu urutan 5 aksara pertama dan 5 aksara terakhir!',
            labTabTarget: 'aksara',
            rangkuman: [
              'Aksara Jawa cacahe ana 20 (Ha nganti Nga), diarani Dentawyanjana.',
              'Aksara legena iku lugu (durung ana sandhangan/pasangan) lan asipat wanda (suku kata).',
              'Panulisane ing sangisore garis.'
            ],
            kriteriaKeberhasilan: 'Mengenal jumlah, arti legena, istilah wanda & Dentawyanjana, serta posisi penulisan sangisore garis.',
            remedial: 'Fokus menghafal per baris (5 aksara per baris) di Lab Aksara Jawa.',
            pengayaan: 'Pelajari makna filosofis penulisan sangisore garis dari Ringkasan poin 5 hal. 58.',
            formativeQuestions: [
              {
                id: 'f-411-1',
                iktpId: 'iktp-4-1-1',
                question: 'Aksara Jawa legena iku tegese aksara Jawa kang ....',
                options: [
                  { id: 'a', text: 'nganggo pada' },
                  { id: 'b', text: 'isih lugu (durung diwenehi sandhangan utawa pasangan)' },
                  { id: 'c', text: 'nganggo sandhangan swara' },
                  { id: 'd', text: 'wis sigeg' }
                ],
                correctId: 'b',
                explanation: 'Ringkasan hal. 58 poin 3 menyatakan: aksara legena yaiku aksara Jawa kang isih lugu utawa durung diwenehi sandhangan/pasangan.'
              },
              {
                id: 'f-411-2',
                iktpId: 'iktp-4-1-1',
                question: 'Panulisane aksara Jawa lumrahe ana ing ... garis.',
                options: [
                  { id: 'a', text: 'sandhuwure' },
                  { id: 'b', text: 'sangisore' },
                  { id: 'c', text: 'sandhinge' },
                  { id: 'd', text: 'tengahe' }
                ],
                correctId: 'b',
                explanation: 'Ringkasan hal. 58 poin 5 menyatakan penulisan aksara Jawa berada di sangisore garis (di bawah garis).'
              }
            ]
          },
          {
            id: 'iktp-4-1-2',
            code: 'IKTP 4.1.2',
            title: 'Memahami sejarah aksara jawa',
            babId: 'bab-4',
            tpId: 'tp-4-1',
            apersepsi: 'Mengapa urutan aksara Jawa berbunyi Ha-Na-Ca-Ra-Ka, Da-Ta-Sa-Wa-La, Pa-Dha-Ja-Ya-Nya, Ma-Ga-Ba-Tha-Nga? Ternyata ada kisah terkenal di baliknya!',
            tujuan: 'Kamu dapat memahami kisah legenda Aji Saka di Medhang Kamulan beserta kedua abdinya (Dora dan Sembada) serta Prabu Dewata Cengkar sebagai latar tradisional lahirnya aksara Jawa.',
            prasyarat: 'Mengenal urutan 4 baris aksara Jawa legena (IKTP 4.1.1).',
            konsepInti: [
              {
                judul: 'Legenda Aji Saka di Medhang Kamulan (Hal. 58, 59, 62)',
                penjelasan: 'Menurut sumber buku (hal. 58 poin 4, hal. 59 no. 10, hal. 62 no. 9–10): pencipta aksara Jawa yang sakti dan menjadi raja di Medhang Kamulan setelah Prabu Dewata Cengkar berubah menjadi buaya (malih dadi baya) adalah Aji Saka. Dua abdi setianya bernama Dora lan Sembada.',
                sumber: 'Buku Sumber'
              },
              {
                judul: 'Alur Kisah Aji Saka & Makna 4 Baris Carakan',
                penjelasan: 'Aji Saka menitipkan keris pusakanya kepada Sembada di Pulau Majethi dengan pesan agar tidak diserahkan kepada siapa pun selain dirinya sendiri. Saat sudah menjadi raja Medhang Kamulan, Aji Saka mengutus Dora mengambil keris tersebut. Karena sama-sama memegang teguh amanat, Dora dan Sembada bertarung hingga keduanya gugur. Untuk mengenang kesetiaan mereka, Aji Saka menciptakan aksara: Hana caraka (ada dua utusan) · Data sawala (saling berselisih) · Padha jayanya (sama-sama sakti) · Maga bathanga (keduanya gugur menjadi jasad).',
                sumber: 'Pengetahuan Pendukung'
              }
            ],
            contohKonkret: [
              {
                judul: 'Tokoh-Tokoh dalam Legenda Aksara Jawa',
                isi: 'Aji Saka (raja bijak & pencipta aksara), Prabu Dewata Cengkar (raja kejam yang malih dadi baya), Dora & Sembada (abdi setia Aji Saka).',
                terjemahan: 'Kisah ini mengajarkan pentingnya kesetiaan pada janji serta komunikasi yang jelas.'
              }
            ],
            miskonsepsi: {
              keliru: 'Tertukar nama abdi Aji Saka menjadi "Drona lan Sembada" atau mengira Prabu Widiyaka yang menciptakan aksara Jawa.',
              pelurusan: 'Nama abdi Aji Saka yang benar adalah Dora lan Sembada (hal. 62 no. 10), dan pencipta aksara Jawa adalah Aji Saka (hal. 59 no. 10).'
            },
            aktivitasMemahami: 'Telusuri Flowchart Kronologis Legenda Aji Saka di Lab Aksara Jawa dari awal sampai terciptanya 20 huruf.',
            aktivitasMengaplikasi: 'Pasangkan 4 baris Ha-Na-Ca-Ra-Ka dengan artinya dalam alur cerita Dora & Sembada.',
            aktivitasMerefleksi: 'Menurutmu, pelajaran apa yang bisa kita ambil dari kisah kesetiaan Dora dan Sembada?',
            labTabTarget: 'aksara',
            rangkuman: [
              'Sejarah aksara Jawa digathukake karo legenda Aji Saka ing Medhang Kamulan.',
              'Prabu Dewata Cengkar kalah banjur malih dadi baya.',
              'Abdi Aji Saka asmane Dora lan Sembada.'
            ],
            kriteriaKeberhasilan: 'Mampu menyebutkan tokoh pencipta aksara Jawa, nama kerajaan, dan nama kedua abdi Aji Saka.',
            remedial: 'Baca ulang 4 tahap flowchart cerita Aji Saka di Lab Aksara Jawa.',
            pengayaan: 'Jelaskan arti keempat baris Hanacaraka kepada temanmu.',
            formativeQuestions: [
              {
                id: 'f-412-1',
                iktpId: 'iktp-4-1-2',
                question: 'Wong kang ngripta aksara Jawa kang sekti uga dadi raja ing Medhang Kamulan sawise Prabu Dewata Cengkar malih dadi baya yaiku ....',
                options: [
                  { id: 'a', text: 'Aji Saka' },
                  { id: 'b', text: 'Sembada' },
                  { id: 'c', text: 'Prabu Widiyaka' },
                  { id: 'd', text: 'Dora' }
                ],
                correctId: 'a',
                explanation: 'Sesuai ringkasan hal. 58 poin 4 dan soal hal. 59 no. 10: tokoh tersebut adalah Aji Saka.'
              },
              {
                id: 'f-412-2',
                iktpId: 'iktp-4-1-2',
                question: 'Abdine Aji Saka loro kang banget setya asmane ....',
                options: [
                  { id: 'a', text: 'Drona lan Sembada' },
                  { id: 'b', text: 'Dora lan Sembada' },
                  { id: 'c', text: 'Dora lan Sembadra' },
                  { id: 'd', text: 'Baka lan Dora' }
                ],
                correctId: 'b',
                explanation: 'Sesuai Gladhen Akir Semester hal. 62 no. 10, abdi Aji Saka adalah Dora lan Sembada.'
              }
            ]
          },
          {
            id: 'iktp-4-1-3',
            code: 'IKTP 4.1.3',
            title: 'Membedakan bentuk aksara jawa legena',
            babId: 'bab-4',
            tpId: 'tp-4-1',
            apersepsi: 'Aksara Jawa memiliki beberapa huruf yang tampak mirip sekilas, misalnya na (ꦤ) dan ka (ꦏ), atau ra (ꦫ) dan ga (ꦒ), atau da (ꦢ) dan sa (ꦱ). Bagaimana cara cepat membedakannya?',
            tujuan: 'Kamu dapat mengamati detail lekukan, jumlah kaki, dan pengait untuk membedakan bentuk aksara Jawa legena yang mirip.',
            prasyarat: 'Sudah mengenal 20 aksara legena (IKTP 4.1.1).',
            konsepInti: [
              {
                judul: 'Kelompok Aksara yang Mirip (Waspada Salah Baca!)',
                penjelasan: '1) ꦫ (ra: 1 lengkung) vs ꦒ (ga: 1 lengkung + 1 kaki) vs ꦏ (ka: 3 kaki) vs ꦲ (ha: 3 lengkung bertangkai). 2) ꦤ (na: pengait atas di tengah) vs ꦠ (ta: lengkung bulat di kanan). 3) ꦢ (da: lekuk terbuka) vs ꦱ (sa: lekuk menyambung ke kaki kanan). 4) ꦥ (pa: polos) vs ꦝ (dha: ada pengait di tengah) vs ꦚ (nya: ekor melingkar). 5) ꦧ (ba: belahan kaki kanan) vs ꦛ (tha: ada pengait kecil di sela kaki).',
                sumber: 'Pengetahuan Pendukung'
              }
            ],
            contohKonkret: [
              {
                judul: 'Cek Soal Buku Hal. 58 no. 1–2',
                isi: 'Aksara "na" ing tembung "nana" = ꦤ | Aksara "la" ing tembung "lara" = ꦭ | Aksara "ra" = ꦫ.',
                terjemahan: 'Perhatikan perbedaan ꦭ (la) yang lengkungannya terbuka ke kanan bawah dengan ꦫ (ra) yang tunggal.',
                isJavanese: true
              }
            ],
            miskonsepsi: {
              keliru: 'Tertukar antara ꦏ (ka) dan ꦤ (na), atau tertukar ꦢ (da) dengan ꦱ (sa) dan ꦭ (la) dengan ꦮ (wa).',
              pelurusan: 'Selalu hitung jumlah kaki dan lihat letak lengkungan pengaitnya (misal: ꦏ punya 3 kaki tegak, sedangkan ꦤ punya 2 kaki dengan pengait di tengah).'
            },
            aktivitasMemahami: 'Gunakan fitur Pembanding Aksara Mirip di Lab Aksara Jawa untuk melihat perbedaan detail dua aksara berdampingan.',
            aktivitasMengaplikasi: 'Selesaikan tantangan Game Membedakan Aksara Mirip (contoh: cari mana yang ꦏ, mana yang ꦤ, mana yang ꦭ).',
            aktivitasMerefleksi: 'Catat pasangan aksara yang menurutmu paling mirip dan trikmu untuk mengingat bedanya.',
            labTabTarget: 'aksara',
            rangkuman: [
              'Perhatikan jumlah kaki dan posisi pengait untuk membedakan aksara yang mirip.',
              'Contoh: ꦫ (1 lengkung), ꦒ (lengkung + kaki), ꦏ (3 kaki), ꦤ (2 kaki + kait tengah).'
            ],
            kriteriaKeberhasilan: 'Mampu membedakan minimal 4 pasang aksara mirip dengan akurasi minimal 80%.',
            remedial: 'Buka Mode Pembanding di Lab Aksara dan bandingkan sepasang demi sepasang.',
            pengayaan: 'Coba bedakan pasangan tersulit: ꦥ (pa) vs ꦝ (dha) dan ꦧ (ba) vs ꦛ (tha).',
            formativeQuestions: [
              {
                id: 'f-413-1',
                iktpId: 'iktp-4-1-3',
                question: 'Aksara "na" ana ing tembung "nana" wujude yaiku ....',
                options: [
                  { id: 'a', text: 'ꦤ', isJavanese: true },
                  { id: 'b', text: 'ꦭ', isJavanese: true },
                  { id: 'c', text: 'ꦱ', isJavanese: true },
                  { id: 'd', text: 'ꦏ', isJavanese: true }
                ],
                correctId: 'a',
                explanation: 'ꦤ dibaca "na", sedangkan ꦭ dibaca "la", ꦱ dibaca "sa", dan ꦏ dibaca "ka" (hal. 58 no. 1).'
              },
              {
                id: 'f-413-2',
                iktpId: 'iktp-4-1-3',
                question: 'Aksara "la" ana ing tembung "lara" wujude yaiku ....',
                options: [
                  { id: 'a', text: 'ꦫ', isJavanese: true },
                  { id: 'b', text: 'ꦭ', isJavanese: true },
                  { id: 'c', text: 'ꦤ', isJavanese: true },
                  { id: 'd', text: 'ꦮ', isJavanese: true }
                ],
                correctId: 'b',
                explanation: 'ꦭ dibaca "la", sedangkan ꦫ dibaca "ra" (hal. 58 no. 2).'
              }
            ]
          }
        ]
      },
      {
        id: 'tp-4-2',
        code: 'Subbab 4.2 / TP',
        title: 'Maca lan Nulis Aksara Jawa',
        rumusanTP: '[Rumusan TP belum diisi]',
        iktpList: [
          {
            id: 'iktp-4-2-1',
            code: 'IKTP 4.2.1',
            title: 'Menulis dan membaca aksara jawa legena',
            babId: 'bab-4',
            tpId: 'tp-4-2',
            apersepsi: 'Sekarang kamu sudah hafal bentuk dan beda 20 aksara legena. Ayo gabungkan dua atau lebih aksara menjadi kata bermakna!',
            tujuan: 'Kamu dapat membaca rangkaian aksara Jawa legena menjadi huruf Latin dan menulis kata/frasa sederhana dari huruf Latin ke aksara Jawa legena.',
            prasyarat: 'Menguasai bentuk dan pembedaan 20 aksara Jawa legena (Subbab 4.1).',
            konsepInti: [
              {
                judul: 'Prinsip Membaca & Menulis Per Wanda (Suku Kata)',
                penjelasan: 'Karena aksara Jawa bersifat wanda (suku kata), pisahkan kata menjadi suku kata terlebih dahulu sebelum menulis aksaranya. Contoh: "ka-ya" -> ꦏ + ꦪ = ꦏꦪ; "la-ra ma-ta" -> ꦭꦫ ꦩꦠ; "wa-na" -> ꦮꦤ; "na-ga-ra a-pa" -> ꦤꦒꦫ ꦲꦥ.',
                sumber: 'Buku Sumber'
              },
              {
                judul: 'Aturan Kata Berawalan "a" / Bunyi /o/ (Hal. 59 B.1 & B.5)',
                penjelasan: 'Dalam aksara Jawa legena, suku kata "a" (seperti "ana", "apa") ditulis menggunakan aksara ꦲ (ha): "ana baya" ditulis ꦲꦤ ꦧꦪ (di hal. 59 B.1 dibaca "ono boyo"), dan "nagara apa" ditulis ꦤꦒꦫ ꦲꦥ.',
                sumber: 'Buku Sumber'
              }
            ],
            contohKonkret: [
              {
                judul: 'Contoh Latihan Buku Hal. 58–63',
                isi: 'ꦏꦪ (kaya) · ꦫꦢ ꦭꦫ (rada lara) · ꦫꦠ (rata) · ꦥꦝ ꦭꦫ (padha lara) · ꦧꦱ ꦗꦮ (basa jawa) · ꦤꦠ ꦧꦠ (nata bata) · ꦮꦤ (wana) · ꦏꦫ (kara) · ꦭꦫ ꦩꦠ (lara mata)',
                terjemahan: 'Semua kata di atas berasal langsung dari latihan Gladhen Pasinaon 4 dan Gladhen Akir Semester!',
                isJavanese: true
              }
            ],
            miskonsepsi: {
              keliru: 'Memasukkan spasi terlalu lebar atau mencari huruf vokal "a" tersendiri di luar aksara ꦲ (ha), atau bingung membaca "ana" sebagai "hana".',
              pelurusan: 'Suku kata vokal "a" di awal/tengah kata legena memakai aksara ꦲ (ha), dan pelafalan Jawa baku kata "ana/baya/apa" berbunyi /ono/boyo/opo/ namun tetap ditulis dengan aksara legena ha-na, ba-ya, ha-pa.'
            },
            aktivitasMemahami: 'Pecah kata menjadi suku kata (wanda) dan amati contoh konversi otomatis di Lab Aksara Jawa.',
            aktivitasMengaplikasi: 'Gunakan Papan Susun Wanda di Lab Aksara Jawa untuk merangkai kata dari buku (kaya, padha lara, basa jawa, nata bata, nagara apa) dan tulis bentuk aksaranya di kanvas.',
            aktivitasMerefleksi: 'Kata aksara Jawa mana yang paling lancar kamu baca hari ini?',
            labTabTarget: 'aksara',
            rangkuman: [
              'Pisah tembung dadi wanda (suku kata) sadurunge nulis aksara Jawa.',
              'Suku kata "a" ditulis nganggo aksara ꦲ (ha), tuladha: ana = ꦲꦤ, apa = ꦲꦥ.'
            ],
            kriteriaKeberhasilan: 'Mampu membaca dan menulis minimal 5 kata/frasa aksara Jawa legena tanpa kesalahan suku kata.',
            remedial: 'Latih kata 2 suku kata dulu (lara, kaya, rata, wana, kara) sebelum masuk ke 4 suku kata.',
            pengayaan: 'Susun kalimat pendek 3 kata beraksara Jawa legena sendiri menggunakan Papan Susun Wanda (misal: "bapa nata bata").',
            formativeQuestions: [
              {
                id: 'f-421-1',
                iktpId: 'iktp-4-2-1',
                question: 'Tulisan aksara Jawa iki yen diwaca unine ....',
                javaneseText: 'ꦭꦫ ꦩꦠ',
                options: [
                  { id: 'a', text: 'lara lapa' },
                  { id: 'b', text: 'lara waja' },
                  { id: 'c', text: 'lara mata' },
                  { id: 'd', text: 'lara raga' }
                ],
                correctId: 'c',
                explanation: 'ꦭ (la) + ꦫ (ra) + ꦩ (ma) + ꦠ (ta) dibaca "lara mata" (hal. 63 no. 13).'
              },
              {
                id: 'f-421-2',
                iktpId: 'iktp-4-2-1',
                question: 'Tembung "wana" menawa ditulis nganggo aksara Jawa dadine ....',
                options: [
                  { id: 'a', text: 'ꦮꦤ', isJavanese: true },
                  { id: 'b', text: 'ꦭꦤ', isJavanese: true },
                  { id: 'c', text: 'ꦥꦤ', isJavanese: true },
                  { id: 'd', text: 'ꦢꦤ', isJavanese: true }
                ],
                correctId: 'a',
                explanation: 'ꦮ (wa) + ꦤ (na) = ꦮꦤ (wana) sesuai soal Gladhen Akir Semester hal. 63 no. 11.'
              }
            ]
          }
        ]
      }
    ]
  }
];

export const ALL_IKTPS = CURRICULUM_BABS.flatMap((bab) =>
  bab.subbabList.flatMap((tp) => tp.iktpList)
);

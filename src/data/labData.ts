import { BonePart, JointData, MuscleTypeData, MedicalCase, QuizQuestion, GlossaryItem } from '../types';

export const BONES_DATA: BonePart[] = [
  {
    id: 'skull',
    name: 'Tengkorak',
    latinName: 'Cranium & Viscerocranium',
    category: 'aksial',
    subCategory: 'Kepala & Muka',
    count: 22,
    description: 'Struktur tulang pipih kokoh yang saling bertautan rapat melalui persendian sutura (sendi mati).',
    functionText: 'Melindungi otak besar, otak kecil, batang otak, serta indra penglihatan, pendengaran, dan penciuman dari benturan mekanis.',
    funFact: 'Tulang tengkorak bayi baru lahir memiliki fontanel (ubun-ubun lembut) untuk memudahkan proses persalinan.'
  },
  {
    id: 'spine',
    name: 'Ruas Tulang Belakang',
    latinName: 'Columna Vertebralis',
    category: 'aksial',
    subCategory: 'Batang Poros Tubuh',
    count: 33,
    description: 'Rangkaian 33 ruas tulang (7 servikal/leher, 12 torakal/punggung, 5 lumbal/pinggang, 5 sakrum, 4 koksigis/ekor) dengan diskus intervertebralis bertulang rawan sebagai peredam getaran.',
    functionText: 'Menegakkan postur badan, menyangga berat kepala & dada, serta membungkus dan melindungi sumsum tulang belakang (medulla spinalis).',
    funFact: 'Lengkungan alami tulang belakang (berbentuk S) berfungsi seperti pegas untuk menyerap gaya tumbukan saat kita melompat atau berlari.'
  },
  {
    id: 'ribs',
    name: 'Tulang Rusuk & Tulang Dada',
    latinName: 'Costae & Sternum',
    category: 'aksial',
    subCategory: 'Sangkar Dada (Toraks)',
    count: 25,
    description: 'Terdiri atas 1 tulang dada (sternum) dan 12 pasang tulang rusuk (7 pasang sejati, 3 pasang palsu, 2 pasang melayang).',
    functionText: 'Membentuk sangkar pelindung organ vital rongga dada (jantung dan paru-paru) serta mengembang-mengempis selama proses pernapasan pernapasan dada.',
    funFact: 'Rusuk melayang bagian bawah tidak menempel pada sternum sehingga memberikan ruang kelenturan bagi diafragma dan lambung.'
  },
  {
    id: 'shoulder',
    name: 'Gelang Bahu',
    latinName: 'Cingulum Pectorale (Clavicula & Scapula)',
    category: 'apendikular',
    subCategory: 'Penyangga Ekstremitas Atas',
    count: 4,
    description: 'Terdiri dari sepasang tulang selangka (klavikula) berbentuk huruf S di depan dan sepasang tulang belikat (skapula) pipih segitiga di belakang.',
    functionText: 'Menghubungkan tulang lengan atas dengan rangka aksial dada, serta menjadi tempat pelekatan otot penggerak lengan yang sangat fleksibel.',
    funFact: 'Klavikula merupakan tulang yang paling sering mengalami fraktura pada manusia akibat trauma terjatuh menumpu tangan.'
  },
  {
    id: 'arms',
    name: 'Anggota Gerak Atas (Lengan & Tangan)',
    latinName: 'Humerus, Radius, Ulna, Ossa Manus',
    category: 'apendikular',
    subCategory: 'Ekstremitas Superior',
    count: 60,
    description: 'Tulang lengan atas (humerus), tulang hasta (ulna) sejajar kelingking, tulang pengumpil (radius) sejajar ibu jari, 8 tulang pergelangan (karpal), 5 tulang telapak (metakarpal), dan 14 ruas jari (falanges).',
    functionText: 'Memberikan kemampuan motorik halus dan kasar, memegang, mengangkat, menulis, mengetik, serta memanipulasi benda di lingkungan sekitar.',
    funFact: 'Gerakan memutar telapak tangan (pronasi dan supinasi) dimungkinkan karena tulang radius dapat menyilang di atas tulang ulna.'
  },
  {
    id: 'pelvis',
    name: 'Gelang Panggul',
    latinName: 'Cingulum Pelvicum (Ilium, Ischium, Pubis)',
    category: 'apendikular',
    subCategory: 'Penyangga Ekstremitas Bawah',
    count: 2,
    description: 'Gabungan kokoh tulang usus (ilium), tulang duduk (ischium), dan tulang kemaluan (pubis) yang menyatu membentuk mangkuk cekung kuat.',
    functionText: 'Menopang bobot organ perut dan panggul (usus, kandung kemih, organ reproduksi) serta mentransfer beban gravitasi dari batang tubuh ke kedua kaki.',
    funFact: 'Panggul wanita berongga lebih lebar dan oval dibandingkan pria sebagai adaptasi biologis untuk proses kehamilan dan melahirkan.'
  },
  {
    id: 'legs',
    name: 'Anggota Gerak Bawah (Tungkai & Kaki)',
    latinName: 'Femur, Patella, Tibia, Fibula, Ossa Pedis',
    category: 'apendikular',
    subCategory: 'Ekstremitas Inferior',
    count: 60,
    description: 'Tulang paha (femur - tulang terpanjang dan terkuat), tempurung lutut (patela), tulang kering (tibia), tulang betis (fibula), tulang pergelangan kaki (tarsal), telapak kaki (metatarsal), dan jari kaki (falanges).',
    functionText: 'Menghasilkan lokomosi utama tubuh: berdiri tegak melawan gravitasi, berjalan, berlari, melompat, serta menjaga titik keseimbangan tubuh.',
    funFact: 'Tulang paha (femur) manusia mampu menahan tekanan beban vertikal hingga lebih dari 1 ton sebelum mengalami patah.'
  }
];

export const JOINTS_DATA: JointData[] = [
  {
    id: 'peluru',
    name: 'Sendi Peluru',
    latinName: 'Articulatio Ball-and-Socket (Enarthrosis)',
    mobilityType: 'diartrosis',
    movementAxis: '3 Poros Dimensi Bebas',
    direction: 'Bebas bergerak ke segala arah (Fleksi, Ekstensi, Abduksi, Adduksi, Rotasi, Sirkumduksi)',
    analogDescription: 'Seperti bola stik kendali (joystick) atau bola yang berputar bebas di dalam mangkuk cekung.',
    anatomyDescription: 'Ujung satu tulang berbentuk bonggol bulat (kepala sendi) yang pas masuk ke dalam lekukan mangkuk cekung (asetabulum/glenoid) tulang pasangannya.',
    locations: [
      'Hubungan tulang lengan atas (humerus) dengan gelang bahu (skapula)',
      'Hubungan tulang paha (femur) dengan gelang panggul (asetabulum pelvis)'
    ]
  },
  {
    id: 'engsel',
    name: 'Sendi Engsel',
    latinName: 'Ginglymus (Hinge Joint)',
    mobilityType: 'diartrosis',
    movementAxis: '1 Poros Tunggal (Uniaxial)',
    direction: 'Satu arah membuka dan menutup (Fleksi - Ekstensi)',
    analogDescription: 'Bekerja persis seperti engsel pintu atau jendela rumah yang hanya bisa dibuka-tutup pada satu bidang.',
    anatomyDescription: 'Ujung tulang cembung silindris pas masuk ke cekungan silindris pasangannya, diikat ligamen kolateral kuat di kedua sisi sehingga tidak dapat bergeser ke samping.',
    locations: [
      'Persendian siku (antara humerus dan ulna)',
      'Persendian lutut (antara femur dan tibia)',
      'Persendian antar ruas-ruas jari tangan dan kaki (interfalang)'
    ]
  },
  {
    id: 'putar',
    name: 'Sendi Putar',
    latinName: 'Trochoid (Pivot Joint)',
    mobilityType: 'diartrosis',
    movementAxis: '1 Poros Rotasi Longitudinal',
    direction: 'Berputar mengitari satu sumbu poros silinder',
    analogDescription: 'Seperti setir mobil atau poros gandar roda yang berputar mengitari titik pusat lingkaran.',
    anatomyDescription: 'Ujung silindris satu tulang berputar di dalam cincin cincin osteo-ligamentosa tulang lainnya.',
    locations: [
      'Hubungan tulang atlas (ruas leher ke-1) dengan tulang aksis (ruas leher ke-2), memungkinkan kepala menggeleng',
      'Hubungan ujung proksimal tulang pengumpil (radius) dengan tulang hasta (ulna) untuk gerak membalik telapak tangan'
    ]
  },
  {
    id: 'pelana',
    name: 'Sendi Pelana',
    latinName: 'Articulatio Sellaris (Saddle Joint)',
    mobilityType: 'diartrosis',
    movementAxis: '2 Poros Saling Tegak Lurus (Biaxial)',
    direction: 'Dua arah (Maju-mundur dan kanan-kiri), tanpa gerakan rotasi penuh',
    analogDescription: 'Seperti seorang penunggang kuda yang duduk di atas pelana kuda berlekuk cembung-cekung timbal-balik.',
    anatomyDescription: 'Kedua permukaan sendi yang bertemu memiliki bentuk cekung di satu arah dan cembung di arah lainnya, saling mengunci secara pas.',
    locations: [
      'Persendian antara tulang karpal (trapezium) dengan tulang metakarpal pertama pada pangkal ibu jari tangan',
      'Memberikan kemampuan ibu jari manusia berlawanan (oposisi) untuk menggenggam obyek presisi'
    ]
  },
  {
    id: 'geser',
    name: 'Sendi Geser',
    latinName: 'Articulatio Plana (Gliding Joint)',
    mobilityType: 'diartrosis',
    movementAxis: 'Non-aksial (Pergeseran datar mikro)',
    direction: 'Menggeser permukaan datar satu sama lain tanpa sumbu rotasi',
    analogDescription: 'Seperti dua lempeng ubin licin basah yang digeser mendatar bersentuhan permukaan.',
    anatomyDescription: 'Kedua permukaan artikular tulang relatif datar atau agak sedikit melengkung sehingga hanya memfasilitasi gerakan luncuran terbatas.',
    locations: [
      'Persendian antar-tulang karpal di pergelangan tangan (interkarpal)',
      'Persendian antar-tulang tarsal di pergelangan kaki (intertarsal)',
      'Persendian antara faset ruas tulang belakang (faset artikular vertebra)'
    ]
  }
];

export const MUSCLE_TYPES: MuscleTypeData[] = [
  {
    name: 'Otot Rangka (Lurik)',
    latinName: 'Striated Skeletal Muscle',
    shape: 'Silindris panjang dengan serat bergaris melintang terang (aktin) dan gelap (miosin)',
    nucleus: 'Banyak (multinukleat), terletak di tepi/perifer membran serat sel',
    control: 'Sadar (Volunter) di bawah instruksi saraf motorik somatik otak',
    speed: 'Berkontraksi cepat dan bertenaga besar, namun cepat lelah/letih',
    location: 'Melekat pada tulang rangka tubuh melalui jaringan ikat tendon',
    microscopicFeatures: 'Miofibril tersusun teratur dalam unit sarkomer yang bergaris nyata di bawah mikroskop.'
  },
  {
    name: 'Otot Polos',
    latinName: 'Smooth Muscle',
    shape: 'Gelendong memanjang meruncing di kedua ujungnya tanpa garis melintang',
    nucleus: 'Satu inti sel lonjong, terletak tepat di tengah/pusat sel',
    control: 'Tidak sadar (Involunter) diatur sistem saraf otonom parasimpatis/simpatis',
    speed: 'Berkontraksi lambat, ritmis, konstan dan mampu bekerja terus-menerus tanpa cepat lelah',
    location: 'Dinding saluran pencernaan (lambung, usus), pembuluh darah, ureter, uterus',
    microscopicFeatures: 'Serat filamen tersebar difus membentuk jejaring sehingga tidak tampak lurik beraturan.'
  },
  {
    name: 'Otot Jantung',
    latinName: 'Cardiac Muscle (Myocardium)',
    shape: 'Silindris bercabang-cabang dan saling bertautan membentuk anyaman (sinsitium)',
    nucleus: 'Satu atau dua inti sel, terletak di bagian tengah sel',
    control: 'Tidak sadar (Involunter) dipacu oleh sel pacu jantung nodus sinoatrial (SA Node)',
    speed: 'Berkontraksi ritmis, teratur, kuat, terus-menerus seumur hidup tanpa henti',
    location: 'Khusus hanya menyusun dinding miokardium bilik dan serambi organ jantung',
    microscopicFeatures: 'Memiliki diskus interkalaris (gap junction) untuk meneruskan impuls kontraksi listrik secara serentak.'
  }
];

export const MEDICAL_CASES: MedicalCase[] = [
  {
    id: 'case-skoliosis',
    title: 'Skoliosis: Kelainan Tulang Belakang Melengkung ke Samping',
    badge: 'Kelainan Bentuk Tulang Belakang (Lateral)',
    patientProfile: 'Skoliosis sering dipicu oleh kebiasaan posisi tubuh miring dalam waktu lama, misalnya duduk belajar menyamping, bermain gawai sambil rebahan miring, atau membawa tas ransel berat hanya di satu sisi bahu.',
    symptoms: 'Bahu kanan dan kiri tampak tidak sejajar (salah satu lebih tinggi), pinggul miring, baju sering melorot di satu sisi, dan tulang punggung melengkung membentuk kurva huruf "S" atau "C".',
    diagnosis: 'Skoliosis (Kurva Lateral)',
    medicalExplanation: 'Tekanan beban asimetris terus-menerus menyebabkan bantalan diskus intervertebralis dan otot penyangga tulang belakang tertarik tidak seimbang, sehingga poros tulang belakang bergeser melengkung ke arah samping.',
    prevention: [
      'Gunakan meja dan kursi ergonomis dengan prinsip siku dan lutut membentuk sudut 90 derajat.',
      'Hindari membawa ransel sekolah hanya pada satu sisi bahu (gunakan kedua tali pengikat seimbang).',
      'Lakukan latihan penguatan otot inti punggung dan olahraga berenang secara rutin.'
    ]
  },
  {
    id: 'case-osteoporosis',
    title: 'Osteoporosis: Pengeroposan & Penurunan Kepadatan Tulang',
    badge: 'Gangguan Kepadatan Matriks Tulang',
    patientProfile: 'Osteoporosis umumnya muncul akibat kekurangan asupan kalsium dan vitamin D jangka panjang, minimnya paparan sinar matahari pagi, kurang aktivitas fisik tumpuan beban, serta faktor penuaan.',
    symptoms: 'Tulang menjadi rapuh dan mudah patah meski hanya mengalami benturan atau jatuh ringan, nyeri punggung kronis, postur perlahan membungkuk, serta rongga trabekula tulang membesar pada foto rontgen.',
    diagnosis: 'Osteoporosis (Tulang Keropos)',
    medicalExplanation: 'Aktivitas sel osteoklas (perombak tulang) melampaui aktivitas osteoblas (pembentuk tulang), mengakibatkan hilangnya mineral kalsium dan fosfat dari matriks tulang spons dan kompak sehingga tulang rapuh seperti spons kering.',
    prevention: [
      'Penuhi kebutuhan kalsium (1.000 - 1.200 mg/hari) dan vitamin D sejak usia remaja untuk mencapai puncak massa tulang optimal.',
      'Berjemur di pagi hari (pukul 08.00 - 10.00) selama 15-20 menit agar kulit mengaktifkan vitamin D.',
      'Rutin melakukan aktivitas fisik tumpuan beban (jalan cepat, lompat tali, lari) untuk menstimulasi osteoblas.'
    ]
  },
  {
    id: 'case-kifosis-lordosis',
    title: 'Kifosis & Lordosis: Kelainan Lengkungan Depan-Belakang',
    badge: 'Kelainan Postur Tulang Belakang (Sagital)',
    patientProfile: 'Kifosis sering dipicu kebiasaan duduk membungkuk terlalu lama di depan meja atau menunduk menatap layar gawai (text neck), sedangkan lordosis dipicu postur berdiri membusungkan perut berlebih atau kelemahan otot perut.',
    symptoms: 'Kifosis memperlihatkan punggung atas membulat bungkuk dengan kepala condong ke depan; Lordosis memperlihatkan tulang pinggang melengkung tajam ke arah depan dan panggul miring.',
    diagnosis: 'Kifosis Torakal & Lordosis Lumbal',
    medicalExplanation: 'Ketidakseimbangan tarikan otot punggung dan otot perut akibat posisi duduk atau berdiri yang salah secara berulang mengubah lengkung normal huruf "S" tulang belakang pada bidang depan-belakang.',
    prevention: [
      'Lakukan jeda peregangan (stretching) setiap 30 menit saat duduk belajar di depan buku atau komputer.',
      'Posisikan layar gawai sejajar dengan garis pandang mata agar leher tidak terus menunduk.',
      'Latih peregangan dada serta penguatan otot punggung atas dan otot inti perut secara seimbang.'
    ]
  }
];

export const GLOSSARY_ITEMS: GlossaryItem[] = [
  { term: 'Osteoblas', category: 'Histologi', definition: 'Sel pembentuk tulang yang aktif menyintesis dan mendepositkan matriks kolagen serta kalsium fosfat.', example: 'Osteoblas aktif bekerja memulihkan tulang saat masa penyembuhan fraktur.' },
  { term: 'Osteoklas', category: 'Histologi', definition: 'Sel fagositik raksasa berinti banyak yang bertugas meresorpsi/merombak matriks tulang untuk menjaga keseimbangan kalsium darah.', example: 'Pada osteoporosis, aktivitas osteoklas melebihi osteoblas.' },
  { term: 'Tendon', category: 'Jaringan Ikat', definition: 'Jaringan ikat padat fibrosa kuat kaya serat kolagen yang menghubungkan ujung otot lurik dengan tulang rangka.', example: 'Tendon Achilles menghubungkan otot betis dengan tulang tumit.' },
  { term: 'Ligamen', category: 'Jaringan Ikat', definition: 'Pita jaringan ikat elastis kuat yang menghubungkan tulang dengan tulang pada suatu sendi untuk menjaga stabilitas.', example: 'Ligamen pada lutut mencegah tulang paha bergeser ke depan-belakang.' },
  { term: 'Cairan Sinovial', category: 'Artikulasi', definition: 'Cairan pelumas kental bening mirip putih telur di dalam rongga sendi diartrosis yang mengurangi gesekan antar-tulang rawan.', example: 'Minyak pelumas biologis yang diproduksi membran sinovial.' },
  { term: 'Hematopoiesis', category: 'Fisiologi', definition: 'Proses pembentukan dan pematangan sel-sel darah (eritrosit, leukosit, trombosit) di sumsum merah tulang spons.', example: 'Terjadi aktif di tulang rusuk, dada, pinggul, dan ujung tulang paha.' },
  { term: 'Otot Antagonis', category: 'Biomekanika', definition: 'Pasangan dua otot atau lebih yang bekerja dengan arah berlawanan untuk menghasilkan satu gerakan persendian teratur.', example: 'Otot bisep dan trisep pada lengan atas bekerja secara antagonis saat siku ditekuk dan diluruskan.' },
  { term: 'Sarkomer', category: 'Histologi Otot', definition: 'Unit fungsional dan kontraktil terkecil dari serat otot lurik, dibatasi oleh dua garis Z, mengandung filamen aktin dan miosin.', example: 'Sarkomer memendek saat kalsium memicu ikatan silang aktin-miosin.' }
];

// FORMATIVE QUIZZES (Enhanced with BOTH Single-Choice and Multi-Select Question Types!)
export const MODULE_1_QUIZZES: QuizQuestion[] = [
  {
    id: 'm1-q1',
    type: 'single',
    prompt: 'Mengapa tulang dikategorikan sebagai "alat gerak pasif" dalam sistem lokomosi manusia?',
    subPrompt: 'Pilihlah satu jawaban yang paling tepat:',
    options: [
      { id: 'a', text: 'Karena tulang tidak tersusun dari sel hidup dan tidak membutuhkan oksigen.', isCorrect: false },
      { id: 'b', text: 'Karena tulang tidak dapat berkontraksi sendiri dan hanya bergerak saat ditarik oleh kontraksi otot.', isCorrect: true },
      { id: 'c', text: 'Karena tulang hanya berfungsi menyimpan kalsium dan tidak terhubung dengan saraf.', isCorrect: false },
      { id: 'd', text: 'Karena tulang selalu berada di dalam rongga tubuh tanpa bersentuhan dengan jaringan lain.', isCorrect: false }
    ],
    explanation: 'Tulang disebut alat gerak pasif karena tulang tidak memiliki kemampuan untuk memendek/berkontraksi sendiri. Gerakan tulang sepenuhnya merupakan hasil tarikan mekanis dari otot rangka (alat gerak aktif) yang melekat padanya.',
    tag: 'TP 1 • Komponen Gerak'
  },
  {
    id: 'm1-q2',
    type: 'multiple', // Multi-Select Question as requested!
    prompt: 'Manakah dari pernyataan berikut yang merupakan fungsi biologis dan mekanis utama dari sistem rangka manusia?',
    subPrompt: 'Pilihan Ganda Kompleks • Pilih SEMUA opsi yang benar (lebih dari satu jawaban benar):',
    options: [
      { id: 'a', text: 'Menjadi tempat pembentukan sel-sel darah merah dan putih (hematopoiesis) di sumsum merah.', isCorrect: true },
      { id: 'b', text: 'Menghasilkan enzim amilase untuk mencerna karbohidrat kompleks menjadi glukosa.', isCorrect: false },
      { id: 'c', text: 'Memberikan topangan postur tubuh dan melindungi organ lunak vital seperti otak dan jantung.', isCorrect: true },
      { id: 'd', text: 'Menyimpan cadangan mineral tubuh penting, terutama ion kalsium (Ca) dan fosfat (P).', isCorrect: true },
      { id: 'e', text: 'Memompa darah beroksigen ke seluruh jaringan pembuluh arteri tubuh.', isCorrect: false }
    ],
    explanation: 'Tiga fungsi penting rangka yang benar adalah: (1) Tempat hematopoiesis di sumsum merah tulang spons, (2) Penopang bentuk tubuh serta perisai pelindung organ vital (otak, jantung, paru-paru), dan (3) Depot cadangan mineral kalsium dan fosfat. Adapun menghasilkan enzim pencernaan adalah fungsi kelenjar eksokrin, dan memompa darah adalah fungsi jantung.',
    tag: 'TP 1 • Fungsi Rangka'
  }
];

export const MODULE_2_QUIZZES: QuizQuestion[] = [
  {
    id: 'm2-q1',
    type: 'single',
    prompt: 'Kelompok tulang berikut yang SELURUHNYA termasuk ke dalam bagian rangka aksial (sumbu poros tubuh) adalah...',
    subPrompt: 'Pilihlah satu jawaban yang paling tepat:',
    options: [
      { id: 'a', text: 'Tulang tengkorak, tulang dada (sternum), dan tulang rusuk (kosta).', isCorrect: true },
      { id: 'b', text: 'Tulang paha (femur), tulang kering (tibia), dan ruas tulang belakang.', isCorrect: false },
      { id: 'c', text: 'Gelang panggul (pelvis), tulang belikat (skapula), dan tulang pengumpil.', isCorrect: false },
      { id: 'd', text: 'Tulang selangka (klavikula), tulang lengan atas (humerus), dan tulang dada.', isCorrect: false }
    ],
    explanation: 'Rangka aksial membentuk sumbu vertikal simetris tubuh manusia (berjumlah ~80 tulang) yang mencakup: tulang tengkorak, ruas tulang belakang, serta sangkar dada (tulang dada dan 12 pasang tulang rusuk). Tulang paha, belikat, panggul, dan lengan adalah bagian rangka apendikular.',
    tag: 'TP 2 • Rangka Aksial'
  },
  {
    id: 'm2-q2',
    type: 'multiple', // Multi-Select Question!
    prompt: 'Seorang siswa sedang mengelompokkan tulang-tulang pada kerangka manusia. Manakah dari tulang-tulang berikut yang tergolong ke dalam Rangka Apendikular (anggota gerak dan gelang penyangganya)?',
    subPrompt: 'Pilihan Ganda Kompleks • Pilih SEMUA tulang yang termasuk rangka apendikular:',
    options: [
      { id: 'a', text: 'Tulang belikat (Scapula) dan tulang selangka (Clavicula)', isCorrect: true },
      { id: 'b', text: 'Tulang dada (Sternum)', isCorrect: false },
      { id: 'c', text: 'Tulang paha (Femur) dan tempurung lutut (Patella)', isCorrect: true },
      { id: 'd', text: 'Tulang pengumpil (Radius) dan tulang hasta (Ulna)', isCorrect: true },
      { id: 'e', text: 'Ruas tulang leher (Vertebra cervicalis)', isCorrect: false }
    ],
    explanation: 'Rangka apendikular (± 126 tulang) terdiri dari gelang bahu (skapula dan klavikula), anggota gerak atas (humerus, radius, ulna, karpal, falang), gelang panggul, dan anggota gerak bawah (femur, patela, tibia, fibula, tarsal, falang). Sedangkan Sternum dan Ruas Tulang Belakang adalah bagian dari rangka aksial.',
    tag: 'TP 2 • Rangka Apendikular'
  }
];

export const MODULE_3_QUIZZES: QuizQuestion[] = [
  {
    id: 'm3-q1',
    type: 'single',
    prompt: 'Persendian yang menghubungkan tulang paha (femur) dengan mangkok asetabulum gelang panggul memiliki karakteristik...',
    subPrompt: 'Pilihlah satu jawaban yang paling tepat:',
    options: [
      { id: 'a', text: 'Sendi peluru (enarthrosis) yang memungkinkan pergerakan bebas ke segala arah (tiga poros dimensi).', isCorrect: true },
      { id: 'b', text: 'Sendi engsel yang hanya membatasi gerakan satu arah membuka dan menutup.', isCorrect: false },
      { id: 'c', text: 'Sendi putar yang hanya memungkinkan gerakan rotasi mengitari poros vertikal.', isCorrect: false },
      { id: 'd', text: 'Sendi sinartrosis yang sama sekali tidak dapat digerakkan.', isCorrect: false }
    ],
    explanation: 'Hubungan gelang panggul dengan kepala tulang paha adalah contoh sejati sendi peluru (ball and socket). Ujung kepala tulang paha berbentuk bola pas di mangkok panggul, menghasilkan keleluasaan gerak fleksi, ekstensi, abduksi, adduksi, dan rotasi/sirkumduksi.',
    tag: 'TP 3 • Persendian Diartrosis'
  },
  {
    id: 'm3-q2',
    type: 'multiple', // Multi-Select Question!
    prompt: 'Manakah pasangan antara jenis persendian dan contoh lokasinya pada tubuh manusia di bawah ini yang BENAR?',
    subPrompt: 'Pilihan Ganda Kompleks • Pilihlah SEMUA pasangan yang tepat:',
    options: [
      { id: 'a', text: 'Sendi Putar → Hubungan antara tulang atlas (leher ke-1) dan tulang aksis (leher ke-2).', isCorrect: true },
      { id: 'b', text: 'Sendi Pelana → Persendian pada pangkal tulang ibu jari tangan dengan tulang telapak.', isCorrect: true },
      { id: 'c', text: 'Sendi Engsel → Hubungan antara gelang bahu dengan tulang lengan atas.', isCorrect: false },
      { id: 'd', text: 'Sendi Geser → Sambungan antar-tulang kecil di pergelangan tangan (karpal).', isCorrect: true },
      { id: 'e', text: 'Sendi Mati (Sinartrosis) → Persendian lutut pada saat berjalan.', isCorrect: false }
    ],
    explanation: 'Pasangan yang benar adalah: (1) Sendi putar pada tulang leher atlas-aksis, (2) Sendi pelana pada pangkal ibu jari tangan, dan (3) Sendi geser pada tulang karpal pergelangan tangan. Gelang bahu dengan lengan atas adalah Sendi Peluru (bukan engsel), dan persendian lutut adalah Sendi Engsel Diartrosis bebas gerak (bukan sendi mati).',
    tag: 'TP 3 • Pasangan Ragam Sendi'
  }
];

export const MODULE_4_QUIZZES: QuizQuestion[] = [
  {
    id: 'm4-q1',
    type: 'single',
    prompt: 'Ketika seseorang meluruskan siku lengannya dari posisi menekuk (gerakan ekstensi siku), mekanisme kerja otot bisep dan trisep yang berlangsung adalah...',
    subPrompt: 'Pilihlah satu jawaban yang paling tepat:',
    options: [
      { id: 'a', text: 'Otot bisep berkontraksi memendek, sedangkan otot trisep berelaksasi memanjang.', isCorrect: false },
      { id: 'b', text: 'Otot trisep berkontraksi menebal, sedangkan otot bisep berelaksasi memanjang mengendur.', isCorrect: true },
      { id: 'c', text: 'Kedua otot bisep dan trisep berkontraksi bersamaan dengan tegangan maksimal.', isCorrect: false },
      { id: 'd', text: 'Kedua otot bisep dan trisep sama-sama berelaksasi dan tidak menghasilkan gaya apa pun.', isCorrect: false }
    ],
    explanation: 'Bisep dan trisep adalah pasangan otot antagonis (bekerja berlawanan). Saat siku diluruskan (ekstensi), otot trisep di bagian belakang lengan atas berkontraksi (memendek dan menebal menarik olekranon ulna), sementara otot bisep di depan berelaksasi.',
    tag: 'TP 4 • Biomekanika Otot Siku'
  },
  {
    id: 'm4-q2',
    type: 'multiple', // Multi-Select Question!
    prompt: 'Perhatikan ciri-ciri jaringan otot di bawah ini. Manakah yang merupakan karakteristik biologis dari JARINGAN OTOT POLOS?',
    subPrompt: 'Pilihan Ganda Kompleks • Pilihlah SEMUA ciri khas otot polos yang benar:',
    options: [
      { id: 'a', text: 'Bentuk sel gelendong meruncing di kedua ujungnya tanpa garis lurik melintang.', isCorrect: true },
      { id: 'b', text: 'Bekerja secara sadar (volunter) di bawah instruksi perintah otak.', isCorrect: false },
      { id: 'c', text: 'Memiliki satu inti sel yang terletak tepat di tengah/pusat sel.', isCorrect: true },
      { id: 'd', text: 'Bekerja di luar kesadaran (involunter), lambat, teratur, dan tidak mudah lelah.', isCorrect: true },
      { id: 'e', text: 'Melekat kuat pada rangka tulang untuk mengangkat beban berat.', isCorrect: false }
    ],
    explanation: 'Karakteristik otot polos meliputi: bentuk gelendong dengan ujung runcing, memiliki 1 inti sel di tengah, bekerja involunter (tak sadar), serta berdaya tahan tinggi tanpa lelah di organ dalam (lambung, usus, pembuluh darah). Otot yang bekerja volunter dan melekat pada rangka adalah otot lurik/rangka.',
    tag: 'TP 4 • Histologi Otot'
  }
];

export const MODULE_5_QUIZZES: QuizQuestion[] = [
  {
    id: 'm5-q1',
    type: 'single',
    prompt: 'Seorang remaja memiliki kebiasaan menulis dengan posisi duduk condong membungkuk ke depan dan menundukkan leher secara ekstrem selama berjam-jam. Kelainan tulang belakang yang rentan terjadi adalah...',
    subPrompt: 'Pilihlah satu jawaban yang paling tepat:',
    options: [
      { id: 'a', text: 'Kifosis, yaitu kelengkungan berlebihan tulang belakang ke arah belakang sehingga tampak bungkuk.', isCorrect: true },
      { id: 'b', text: 'Lordosis, yaitu kelengkungan tulang pinggang berlebihan ke arah depan hingga perut membusung.', isCorrect: false },
      { id: 'c', text: 'Skoliosis, yaitu tulang belakang melengkung asimetris ke samping kanan atau kiri membentuk huruf S.', isCorrect: false },
      { id: 'd', text: 'Fraktura terbuka, yaitu patah tulang yang merobek jaringan kulit luar.', isCorrect: false }
    ],
    explanation: 'Kebiasaan duduk membungkuk ke depan secara berlebihan memicu Kifosis (kelengkungan posterior tulang belakang torakal yang membulat bungkuk). Lordosis adalah lengkungan berlebih ke depan pada area pinggang, sedangkan Skoliosis adalah pembengkokan ke arah samping.',
    tag: 'TP 5 • Gangguan Tulang'
  },
  {
    id: 'm5-q2',
    type: 'multiple', // Multi-Select Question!
    prompt: 'Manakah dari langkah-langkah hidup berikut yang secara ilmiah terbukti efektif untuk menjaga kesehatan tulang dan mencegah osteoporosis sejak usia remaja?',
    subPrompt: 'Pilihan Ganda Kompleks • Pilihlah SEMUA upaya preventif yang benar:',
    options: [
      { id: 'a', text: 'Memenuhi asupan makanan kaya kalsium (seperti susu, keju, brokoli, ikan teri, kacang kedelai).', isCorrect: true },
      { id: 'b', text: 'Rutin beraktivitas fisik menahan beban tubuh (weight-bearing exercise) seperti jalan cepat, lari, atau senam.', isCorrect: true },
      { id: 'c', text: 'Mendapatkan paparan sinar matahari pagi yang cukup untuk membantu sintesis vitamin D di kulit.', isCorrect: true },
      { id: 'd', text: 'Membatasi pergerakan fisik secara total agar tulang tidak cepat aus atau mengalami gesekan.', isCorrect: false },
      { id: 'e', text: 'Menghindari minuman bersoda berlebihan yang dapat mengganggu absorpsi kalsium tubuh.', isCorrect: true }
    ],
    explanation: 'Semua upaya di atas (a, b, c, e) memperkuat matriks kepadatan tulang (Peak Bone Mass). Kurang bergerak/istirahat total (pilihan d) justru akan memicu resorpsi kalsium keluar dari tulang dan mempercepat kerapuhan tulang (osteopenia/osteoporosis).',
    tag: 'TP 5 • Pola Hidup Sehat'
  }
];

export const FINAL_EXAM_QUESTIONS: QuizQuestion[] = [
  {
    id: 'fe-1',
    type: 'single',
    prompt: 'Berdasarkan strukturnya, tulang spons memiliki rongga-rongga kecil di dalamnya yang berfungsi penting untuk...',
    subPrompt: 'Pilihlah satu jawaban yang paling tepat:',
    options: [
      { id: 'a', text: 'Menampung sumsum merah tempat pembentukan sel-sel darah (hematopoiesis).', isCorrect: true },
      { id: 'b', text: 'Mengurangi bobot tubuh sehingga manusia dapat melayang di udara.', isCorrect: false },
      { id: 'c', text: 'Mengalirkan udara pernapasan langsung menuju alveolus paru-paru.', isCorrect: false },
      { id: 'd', text: 'Menyimpan cadangan glikogen dan enzim metabolisme hati.', isCorrect: false }
    ],
    explanation: 'Tulang spons (spongy bone) memiliki jalinan trabekula berongga yang diisi oleh sumsum merah tulang (red bone marrow), pabrik biologis utama pembentuk eritrosit, leukosit, dan trombosit.',
    tag: 'Fungsi Rangka'
  },
  {
    id: 'fe-2',
    type: 'multiple', // Multi-select!
    prompt: 'Berikut ini adalah nama-nama tulang pada tubuh manusia. Manakah yang termasuk ke dalam komponen RANGKA AKSIAL?',
    subPrompt: 'Pilihan Ganda Kompleks • Pilihlah SEMUA tulang yang termasuk rangka aksial:',
    options: [
      { id: 'a', text: 'Tulang tengkorak (Cranium)', isCorrect: true },
      { id: 'b', text: 'Tulang rusuk sejati dan rusuk palsu (Costae)', isCorrect: true },
      { id: 'c', text: 'Tulang selangka (Clavicula)', isCorrect: false },
      { id: 'd', text: 'Tulang dada (Sternum)', isCorrect: true },
      { id: 'e', text: 'Ruas tulang punggung dan leher (Columna vertebralis)', isCorrect: true },
      { id: 'f', text: 'Tulang paha (Femur)', isCorrect: false }
    ],
    explanation: 'Rangka aksial merupakan poros tengah simetris tubuh yang terdiri atas: tengkorak, sangkar rusuk, tulang dada, dan ruas tulang belakang. Klavikula dan Femur adalah bagian apendikular.',
    tag: 'Klasifikasi Rangka'
  },
  {
    id: 'fe-3',
    type: 'single',
    prompt: 'Jenis persendian yang terdapat di antara tulang atlas (leher ke-1) dengan tulang tengkorak dan tulang pemutar (aksis) sehingga kepala kita dapat mengangguk dan menggeleng adalah...',
    subPrompt: 'Pilihlah satu jawaban yang paling tepat:',
    options: [
      { id: 'a', text: 'Sendi putar (trochoid) dan sendi kondiloid.', isCorrect: true },
      { id: 'b', text: 'Sendi pelana dan sendi geser.', isCorrect: false },
      { id: 'c', text: 'Sendi engsel satu arah saja.', isCorrect: false },
      { id: 'd', text: 'Sendi sinartrosis kaku tanpa gerak.', isCorrect: false }
    ],
    explanation: 'Hubungan antara tulang atlas dan aksis leher adalah sendi putar (memungkinkan kepala menoleh kiri-kanan), sedangkan artikulasi antara tengkorak dan atlas adalah sendi kondiloid (memungkinkan gerakan mengangguk ya/tidak).',
    tag: 'Ragam Persendian'
  },
  {
    id: 'fe-4',
    type: 'multiple', // Multi-select!
    prompt: 'Manakah dari ciri-ciri berikut yang merupakan perbedaan mendasar antara OTOT LURIK (Rangka) dengan OTOT POLOS?',
    subPrompt: 'Pilihan Ganda Kompleks • Pilihlah SEMUA pernyataan komparasi yang BENAR:',
    options: [
      { id: 'a', text: 'Otot lurik berinti banyak di tepi serat sel, sedangkan otot polos berinti satu di tengah sel.', isCorrect: true },
      { id: 'b', text: 'Otot lurik bekerja secara volunter (sadar), sedangkan otot polos bekerja secara involunter (tak sadar).', isCorrect: true },
      { id: 'c', text: 'Otot lurik memiliki garis melintang terang-gelap mikroskopis, sedangkan otot polos tidak memiliki pola lurik.', isCorrect: true },
      { id: 'd', text: 'Otot polos melekat pada tulang paha, sedangkan otot lurik menyusun dinding lambung.', isCorrect: false }
    ],
    explanation: 'Pernyataan a, b, dan c benar. Pernyataan d salah karena kebalikannya: otot lurik melekat pada tulang (seperti paha) sedangkan otot polos menyusun dinding organ dalam (seperti lambung dan usus).',
    tag: 'Histologi Otot'
  },
  {
    id: 'fe-5',
    type: 'single',
    prompt: 'Saat kamu melakukan gerakan pull-up atau menekuk lengan bawah mendekati bahu (fleksi siku), keadaan otot yang terjadi adalah...',
    subPrompt: 'Pilihlah satu jawaban yang paling tepat:',
    options: [
      { id: 'a', text: 'Otot bisep berkontraksi (memendek dan menebal), otot trisep berelaksasi (memanjang).', isCorrect: true },
      { id: 'b', text: 'Otot trisep berkontraksi, otot bisep berelaksasi.', isCorrect: false },
      { id: 'c', text: 'Otot bisep dan trisep sama-sama berelaksasi penuh.', isCorrect: false },
      { id: 'd', text: 'Otot bisep mengalami atrofi sementara trisep mengalami kram.', isCorrect: false }
    ],
    explanation: 'Saat menekuk siku (fleksi), bisep sebagai fleksor berkontraksi kuat menarik tulang pengumpil (radius) ke atas, sedangkan trisep sebagai ekstensor berelaksasi memanjang.',
    tag: 'Biomekanika Gerak'
  },
  {
    id: 'fe-6',
    type: 'multiple', // Multi-select!
    prompt: 'Seorang dokter mendapati pasien remaja dengan gejala bahu kanan lebih tinggi dari bahu kiri dan tulang belakang meliuk lateral. Analisis medis yang tepat untuk kasus ini adalah:',
    subPrompt: 'Pilihan Ganda Kompleks • Pilihlah SEMUA pernyataan diagnosis dan edukasi yang benar:',
    options: [
      { id: 'a', text: 'Diagnosis klinis mengarah kuat pada kondisi Skoliosis.', isCorrect: true },
      { id: 'b', text: 'Dapat dipicu oleh kebiasaan memikul beban ransel sekolah hanya pada satu bahu secara kronis.', isCorrect: true },
      { id: 'c', text: 'Penyakit ini disebabkan oleh infeksi virus polio pada sumsum tulang.', isCorrect: false },
      { id: 'd', text: 'Pencegahan dapat dilakukan dengan menjaga postur duduk simetris dan latihan penguatan otot punggung.', isCorrect: true }
    ],
    explanation: 'Skoliosis adalah pembengkokan tulang belakang ke arah lateral samping yang sering dipicu oleh kebiasaan postural asimetris (seperti membawa tas di satu sisi). Polio adalah infeksi enterovirus yang menyerang motoneuron saraf, bukan penyebab skoliosis postural umum.',
    tag: 'Analisis Gangguan'
  }
];

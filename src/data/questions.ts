import type {
  ExamQuestion,
  ExamSubmissionResult,
  GradedQuestionDetail,
  StudentAnswers,
  StudentIdentity,
} from '../types/exam';

export const PASSING_SCORE = 80;
export const TOTAL_QUESTIONS = 40;
export const POINTS_PER_QUESTION = 100 / TOTAL_QUESTIONS; // 2.5 poin (bobot sama)

export const PASS_MESSAGE = 'Selamat kamu telah mencapai nilai ketuntasan minimal';
export const FAIL_MESSAGE =
  'Maaf kamu belum mencapai nilai ketuntasan minimal, Silakan ulangi kembali';

export const EXAM_QUESTIONS: ExamQuestion[] = [
  // 1 (PG)
  {
    number: 1,
    type: 'pg',
    prompt: 'Perhatikan kutipan lafadz berikut ini!',
    arabicPrompt: 'لَآ إِكْرَاهَ فِي الدِّيْنِ',
    subPrompt: 'pengucapan yang tepat untuk kutipan lafadz di atas adalah …',
    instruction: 'Pilihlah salah satu jawaban yang paling tepat!',
    options: [
      { id: '1a', text: 'Laa ikraha fidin' },
      { id: '1b', text: 'Laa ikraaha fiddiin' },
      { id: '1c', text: 'Laa ikraahaa fidiin' },
      { id: '1d', text: 'Laa ikraaha fiidiin' },
    ],
    correctOptionId: '1b',
  },
  // 2 (PG)
  {
    number: 2,
    type: 'pg',
    prompt:
      'Dalam membaca al-Qur’an bagi umat islam bukan hanya sekedar kewajiban semata, melainkan juga harus dapat membaca Al-Qur’an sesuai hukum bacaan dan kaidah ilmu tajwid (tata cara membaca dengan baik dan benar). salah satu hukum tajwid yang ada dalam membaca al-Qur’an adalah hukum lam dan ra tafkhim dan tarqiq. Berikut ini pernyataan tentang kedua hukum tersebut yang benar adalah …',
    instruction: 'Pilihlah salah satu jawaban yang paling tepat!',
    options: [
      { id: '2a', text: 'Tafkhim artinya dibaca tebal, sementara tarqiq dibaca sedang' },
      { id: '2b', text: 'Tafkhim artinya dibaca tipis, sementara tarqiq dibaca tebal' },
      { id: '2c', text: 'Tafkhim artinya dibaca sedang, sementara tarqiq dibaca tipis' },
      { id: '2d', text: 'Tafkhim artinya dibaca tebal, sementara tarqiq dibaca tipis.' },
    ],
    correctOptionId: '2d',
  },
  // 3 (PG)
  {
    number: 3,
    type: 'pg',
    prompt: 'Perhatikan kutipan lafadz berikut!',
    arabicPrompt: 'قُلْ هُوَ اللّٰهُ أَحَدٌ',
    subPrompt: 'Pada kutipan lafadz tersebut lafadz Allah dibaca tafkhim dikarenakan …',
    instruction: 'Pilihlah salah satu jawaban yang paling tepat!',
    options: [
      { id: '3a', text: 'Sebelum lafadz Allah terdapat huruf berharakat fathah' },
      { id: '3b', text: 'Lam pada lafadz Allah berharakat fathah tegak' },
      { id: '3c', text: 'Huruf setelah lafadz Allah berharakat fathah' },
      { id: '3d', text: 'Lafadz Allah berada di tengah-tengah kalimat' },
    ],
    correctOptionId: '3a',
  },
  // 4 (PG)
  {
    number: 4,
    type: 'pg',
    prompt: 'Berikut ini manakah huruf ra yang dibaca secara tarqiq?',
    instruction: 'Pilihlah salah satu jawaban yang paling tepat!',
    options: [
      { id: '4a', text: 'رِجَالًا', isArabic: true },
      { id: '4b', text: 'رَبِّ', isArabic: true },
      { id: '4c', text: 'نَارًا', isArabic: true },
      { id: '4d', text: 'إِكْرَاهَ', isArabic: true },
    ],
    correctOptionId: '4a',
  },
  // 5 (PG)
  {
    number: 5,
    type: 'pg',
    prompt: 'Perhatikan kutipan lafadz berikut ini!',
    arabicPrompt: 'قَدْ تَّبَيَّنَ الرُّشْدُ مِنَ....',
    subPrompt: 'Kata yang tepat untuk melengkapi kutipan lafadz Q.S. al Baqarah: 256 diatas yang tepat adalah …',
    instruction: 'Pilihlah salah satu jawaban yang paling tepat!',
    options: [
      { id: '5a', text: 'لَهَا', isArabic: true },
      { id: '5b', text: 'الْغَيِّ', isArabic: true },
      { id: '5c', text: 'الدِّيْنُ', isArabic: true },
      { id: '5d', text: 'عَلِيْمٌ', isArabic: true },
    ],
    correctOptionId: '5b',
  },
  // 6 (PGK)
  {
    number: 6,
    type: 'pgk',
    prompt:
      'Pada suatu kegiatan diskusi di kelas, beberapa murid memiliki pendapat dan keyakinan yang berbeda. Mereka saling menghargai dan memberikan kesempatan kepada setiap teman untuk menyampaikan pendapatnya. Guru menjelaskan bahwa Islam mengajarkan umatnya untuk tidak memaksakan agama atau keyakinan kepada orang lain. Ajaran tersebut sesuai dengan kandungan Q.S. Al-Baqarah ayat 256.\nBerdasarkan isi kandungan Q.S. Al-Baqarah ayat 256 tersebut, pernyataan berikut yang mencerminkan makna ayat tersebut adalah ....',
    instruction: 'Pilihlah lebih dari satu jawaban yang benar!',
    options: [
      {
        id: '6a',
        text: 'Setiap orang memiliki kebebasan untuk memilih dan meyakini agama tanpa paksaan.',
      },
      {
        id: '6b',
        text: 'Umat Islam diperbolehkan memaksa orang lain agar mengikuti ajaran Islam demi memperbanyak pemeluknya.',
      },
      {
        id: '6c',
        text: 'Tidak ada paksaan dalam beragama karena jalan yang benar dan jalan yang sesat telah jelas perbedaannya.',
      },
      {
        id: '6d',
        text: 'Menghormati keyakinan orang lain berarti menganggap semua agama memiliki kebenaran yang sama.',
      },
    ],
    correctOptionIds: ['6a', '6c'],
  },
  // 7 (PGK)
  {
    number: 7,
    type: 'pgk',
    prompt: 'Perhatikan kutipan lafadz Q.S. Al-Hujurat: 13 berikut ini!',
    arabicPrompt:
      'يٰٓاَيُّهَا النَّاسُ اِنَّا خَلَقْنٰكُمْ مِّنْ ذَكَرٍ وَّاُنْثٰى وَجَعَلْنٰكُمْ شُعُوْبًا وَّقَبَاۤىِٕلَ لِتَعَارَفُوْا ۚ',
    subPrompt:
      'Berdasarkan kutipan ayat tersebut, Allah Swt. menjelaskan bahwa manusia diciptakan dari seorang laki-laki dan perempuan, kemudian dijadikan berbangsa-bangsa dan bersuku-suku. Pernyataan yang sesuai dengan makna ayat tersebut adalah ....',
    instruction: 'Pilih lebih dari satu jawaban benar!',
    options: [
      {
        id: '7a',
        text: 'Manusia hendaknya saling mengenal meskipun memiliki perbedaan suku dan bangsa.',
      },
      {
        id: '7b',
        text: 'Perbedaan suku dan bangsa menjadi alasan untuk saling menghargai dan menghormati.',
      },
      {
        id: '7c',
        text: 'Setiap suku dan bangsa harus menganggap kelompoknya paling mulia dibandingkan kelompok lain.',
      },
      {
        id: '7d',
        text: 'Keberagaman manusia merupakan salah satu tanda kebesaran Allah Swt. yang harus disyukuri.',
      },
    ],
    correctOptionIds: ['7a', '7b', '7d'],
  },
  // 8 (BS)
  {
    number: 8,
    type: 'bs',
    prompt:
      'Di SMP Negeri Suka Damai memiliki murid dari berbagai kalangan maupun agama yang berbeda-beda. Sekolah tersebut baru memiliki masjid sebagai tempat ibadah. Suatu hari sekelompok murid yang non muslim ingin merayakan hari raya bersama di sekolah. Sementara mereka belum memiliki ruang ibadah khusus.\nBerdasarkan hal tersebut, tentukan benar atau salah pada setiap pernyataan berikut sesuai dengan kandungan Q.S. Al-Baqarah: 256!',
    instruction: 'Tentukan Benar atau Salah pada setiap pernyataan berikut!',
    statements: [
      {
        id: '8s1',
        text: 'Mempersilakan teman menggunakan masjid untuk merayakan hari raya agama mereka sebagai bentuk toleransi.',
        correctAnswer: false,
      },
      {
        id: '8s2',
        text: 'Menyampaikan kepada wali kelas agar teman-teman tersebut dapat menggunakan ruang kelas dengan izin sekolah.',
        correctAnswer: true,
      },
      {
        id: '8s3',
        text: 'Meminta mereka membatalkan kegiatan karena perbedaan agama tidak boleh ditampilkan di lingkungan sekolah.',
        correctAnswer: false,
      },
    ],
  },
  // 9 (PG)
  {
    number: 9,
    type: 'pg',
    prompt:
      'Seorang muslim wajib meyakini bahwa Al-Qur’an merupakan kitab suci yang berisi petunjuk bagi seluruh manusia. Selain itu mereka juga wajib mengimani kitab-kitab Allah yang diturunkan kepada para nabi sebelum Al-Qur’an. Pernyataan berikut ini yang tepat terkait makna mengimani kepada kitab-kitab Allah adalah …',
    instruction: 'Pilihlah salah satu jawaban yang paling tepat!',
    options: [
      {
        id: '9a',
        text: 'memercayai dan meyakini dengan sepenuh hati bahwa Allah Swt. telah menurunkan wahyu-Nya yang berupa kitab dan shuhuf kepada para Nabi/Rasul untuk disampaikan dan diajarkan kepada umat manusia.',
      },
      {
        id: '9b',
        text: 'memercayai dan meyakini dengan sepenuh hati bahwa Allah Swt. telah menurunkan wahyu-Nya yang berupa kitab dan shuhuf kepada para Nabi/Rasul untuk dihafalkan',
      },
      {
        id: '9c',
        text: 'memercayai bahwa Allah Swt. telah menurunkan wahyu-Nya yang berupa kitab dan shuhuf kepada para Nabi/Rasul untuk dijadikan sebagai saksi atas perbuatan umat manusia.',
      },
      {
        id: '9d',
        text: 'memercayai dan meyakini dengan sepenuh hati bahwa Allah Swt. telah menurunkan wahyu-Nya yang berupa kitab dan shuhuf kepada para Nabi/Rasul untuk menjadi hukum atas perbuatan umat manusia.',
      },
    ],
    correctOptionId: '9a',
  },
  // 10 (PG)
  {
    number: 10,
    type: 'pg',
    prompt:
      'Kewajiban seorang muslim dalam mengimani kitab-kitab Allah tertuang dalam untaian rukun iman yang sempurna. Mengimani kitab-kitab Allah tersebut merupakan rukun iman yang ke ..',
    instruction: 'Pilihlah salah satu jawaban yang paling tepat!',
    options: [
      { id: '10a', text: '1' },
      { id: '10b', text: '2' },
      { id: '10c', text: '3' },
      { id: '10d', text: '4' },
    ],
    correctOptionId: '10c',
  },
  // 11 (PG)
  {
    number: 11,
    type: 'pg',
    prompt:
      'Dalam islam diajarkan bahwa Allah menurunkan kitab suci sebanyak empat buah kitab kepada Nabi dan Rasul tertentu. Berikut ini pasangan kitab dan nabi yang tepat adalah …',
    instruction: 'Pilihlah salah satu jawaban yang paling tepat!',
    options: [
      { id: '11a', text: 'Al-Qur’an diturunkan kepada Dawud As' },
      { id: '11b', text: 'Injil diturunkan kepada Isa As' },
      { id: '11c', text: 'Taurat diturunkan kepada Yahya As' },
      { id: '11d', text: 'Zabur diturunkan kepada Musa As.' },
    ],
    correctOptionId: '11b',
  },
  // 12 (PG)
  {
    number: 12,
    type: 'pg',
    prompt:
      'Pada sekitar Abad ke 12 Sebelum masehi diperkiran Allah menurunkan sebuah kitab suci di sebuah bukit bernama bukit sinai. Allah menurunkan kitab tersebut menggunakan bahasa ibrani dan diharapkan dijadikan pedoman bagi bani israil. Hal ini dibuktikan secara tegas pada Q.S. Al-Isra’ ayat ke 2. Kitab tersebut saat ini dikenal dengan nama …',
    instruction: 'Pilihlah salah satu jawaban yang paling tepat!',
    options: [
      { id: '12a', text: 'Taurat' },
      { id: '12b', text: 'Injil' },
      { id: '12c', text: 'Zabur' },
      { id: '12d', text: 'Al-Qur’an' },
    ],
    correctOptionId: '12a',
  },
  // 13 (PG)
  {
    number: 13,
    type: 'pg',
    prompt:
      'Pada tahun 610 Masehi atau pada abad ke 7 Masehi, Allah menurunkan sebuah ayat yang menjadi penanda diutusnya seorang rasul akhir zaman. Selama kurang lebih 23 tahun Allah terus menurunkan ayat demi ayat sebagai jawaban atas permasalah yang dihadapi orang Rasul dan umatnya tersebut. ayat demi ayat ini dibukukan yang menjadi sebuah kitab suci yang kemurniaanya terjaga sampai hari kiamat serta menjadi satu-satunya kitab suci yang menjadi pedoman untuk seluruh umat manusia. Kitab suci tersebut saat ini dikenal dengan nama …',
    instruction: 'Pilihlah salah satu jawaban yang paling tepat!',
    options: [
      { id: '13a', text: 'Taurat' },
      { id: '13b', text: 'Injil' },
      { id: '13c', text: 'Zabur' },
      { id: '13d', text: 'Al-Qur’an' },
    ],
    correctOptionId: '13d',
  },
  // 14 (PGK)
  {
    number: 14,
    type: 'pgk',
    prompt:
      'Ahmad merupakan murid kelas VIII yang mendapatkan tugas membuat program kegiatan keagamaan di kelasnya. Ia mengamati bahwa kebiasaan teman-temannya dalam berinteraksi dengan Al-Qur’an serta kemampuan membacanya yang masih berbeda-beda. Ahmad kemudian mengajak teman-temannya berdiskusi tentang bagaimana seharusnya seorang muslim memperlakukan Al-Qur’an sebagai kitab suci dan pedoman hidup.\nProgram yang sesuai dan mencerminkan kecintaan terhadap al-Qur’an yang dapat diterapkan oleh Ahmad adalah ....',
    instruction: 'Pilih lebih dari satu jawaban benar!',
    options: [
      {
        id: '14a',
        text: 'Membuat lemari kaca untuk menyimpan al-Qur’an kelas dan menguncinya.',
      },
      {
        id: '14b',
        text: 'bersama-sama mempelajari Al-Qur’an dari surah-surah yang paling mudah.',
      },
      {
        id: '14c',
        text: 'Membiasakan membaca Al-Qur’an setiap sebelum pembelajaran PAI dimulai meskipun hanya beberapa ayat.',
      },
      {
        id: '14d',
        text: 'Mengajarkan cara membaca Al-Qur’an kepada teman sesuai kemampuan yang dimiliki.',
      },
    ],
    correctOptionIds: ['14b', '14c', '14d'],
  },
  // 15 (PGK)
  {
    number: 15,
    type: 'pgk',
    prompt:
      'Dalam kegiatan diskusi lintas agama di sekolah, beberapa murid membahas nilai-nilai kehidupan yang diajarkan dalam kitab suci masing-masing agama. Mereka menemukan adanya kesamaan ajaran tentang kasih sayang, keadilan, kejujuran, dan kepedulian terhadap sesama. Salah seorang murid kemudian menyampaikan bahwa meskipun terdapat kesamaan nilai-nilai kebaikan, setiap pemeluk agama tetap memiliki keyakinan dan pedoman masing-masing. Sebagai seorang muslim, ia juga memahami kedudukan Al-Qur’an sebagai kitab suci terakhir yang menyempurnakan kitab-kitab sebelumnya.\nBerdasarkan hal tersebut, pernyataan yang mencerminkan pemahaman tentang fungsi kitab suci sebagai petunjuk hidup adalah ....',
    instruction: 'Pilih lebih dari satu jawaban benar!',
    options: [
      {
        id: '15a',
        text: 'Menghargai kesamaan nilai-nilai kebaikan yang terdapat dalam ajaran kitab suci agama lain tanpa mencampuradukkan keyakinan.',
      },
      {
        id: '15b',
        text: 'Meyakini bahwa seluruh kitab suci yang ada saat ini memiliki kedudukan dan kebenaran yang sama bagi umat Islam.',
      },
      {
        id: '15c',
        text: 'Memahami bahwa Allah Swt. menurunkan kitab-kitab kepada para rasul sebagai petunjuk bagi umat manusia pada zamannya.',
      },
      {
        id: '15d',
        text: 'Meyakini Al-Qur’an sebagai kitab suci terakhir yang menjadi pedoman hidup umat Islam hingga akhir zaman.',
      },
    ],
    correctOptionIds: ['15a', '15c', '15d'],
  },
  // 16 (BS)
  {
    number: 16,
    type: 'bs',
    prompt:
      'Perkembangan teknologi digital membawa berbagai perubahan dalam kehidupan manusia. Murid kini dapat berkomunikasi melalui media sosial, memperoleh informasi dengan cepat, bahkan memanfaatkan kecerdasan buatan (AI) untuk membantu menyelesaikan tugas sekolah. Namun, kemajuan tersebut juga menimbulkan berbagai persoalan, seperti perundungan siber (cyberbullying), penyebaran berita bohong (hoax), dan penyalahgunaan teknologi. Sebagai seorang muslim, setiap perkembangan zaman perlu disikapi dengan berpedoman pada ajaran Islam.\nBerdasarkan hal tersebut, tentukan benar atau salah pada setiap pernyataan berikut!',
    instruction: 'Tentukan Benar atau Salah pada setiap pernyataan berikut!',
    statements: [
      {
        id: '16s1',
        text: 'Prinsip kejujuran dalam Al-Qur’an dapat dijadikan pedoman untuk menghindari penyebaran berita bohong di media sosial.',
        correctAnswer: true,
      },
      {
        id: '16s2',
        text: 'Penggunaan kecerdasan buatan diperbolehkan tanpa batasan karena teknologi merupakan hasil perkembangan ilmu pengetahuan manusia.',
        correctAnswer: false,
      },
      {
        id: '16s3',
        text: 'Larangan menyakiti dan merendahkan orang lain dalam ajaran Al-Qur’an juga berlaku ketika seseorang berinteraksi melalui media digital.',
        correctAnswer: true,
      },
    ],
  },
  // 17 (PG)
  {
    number: 17,
    type: 'pg',
    prompt:
      'Mencintai Rasulullah saw. merupakan bagian dari keimanan dan aqidah seorang Muslim dan merupakan perkara ushuluddin (pokok agama). Apa konsekuensi logis dari pernyataan tersebut?',
    instruction: 'Pilihlah salah satu jawaban yang paling tepat!',
    options: [
      {
        id: '17a',
        text: 'Orang yang mencintai Rasulullah saw. hanya perlu mengikuti ajaran beliau yang berkaitan dengan ibadah khusus.',
      },
      {
        id: '17b',
        text: 'Mencintai Rasulullah saw. Menjalankan apa yang diajarkan dan secara otomatis berarti mencintai Allah Swt.',
      },
      {
        id: '17c',
        text: 'Cinta kepada Rasulullah saw. harus selalu diposisikan setara dengan cinta kepada manusia lain.',
      },
      {
        id: '17d',
        text: 'Cinta kepada Rasulullah saw. kadarnya harus sama dengan mencintai keluarga serta keturunannya',
      },
    ],
    correctOptionId: '17b',
  },
  // 18 (PG)
  {
    number: 18,
    type: 'pg',
    prompt:
      'Perhatikan kutipan terjemahan hadis berikut ini!\n“Tidaklah sempurna iman salah seorang kamu sehinga aku lebih dicintai dari kedua orang tuanya, anaknya dan manusia semua” (HR. Bukhari).\nJika seseorang telah mencapai kesempurnaan iman yang disebutkan dalam hadis tersebut, bagaimana ia seharusnya menyikapi perkara yang dianjurkan oleh Rasulullah saw.?',
    instruction: 'Pilihlah salah satu jawaban yang paling tepat!',
    options: [
      {
        id: '18a',
        text: 'Mengerjakan anjuran tersebut jika sesuai dengan keinginan dan kondisi pribadinya.',
      },
      {
        id: '18b',
        text: 'Mengerjakan anjuran tersebut hanya jika ada ancaman atau sanksi jika ditinggalkan.',
      },
      {
        id: '18c',
        text: 'Mengerjakan anjuran tersebut sebagai bukti ketaatan mutlak karena mencintai Rasulullah saw. melebihi dirinya sendiri.',
      },
      {
        id: '18d',
        text: 'Mendiskusikan anjuran tersebut dengan keluarga dan orang tua sebelum memutuskan untuk mengerjakannya.',
      },
    ],
    correctOptionId: '18c',
  },
  // 19 (PG)
  {
    number: 19,
    type: 'pg',
    prompt:
      'Berdasarkan sabda Rasulullah saw. yang tercantum dalam hadis "Tidaklah sempurna iman salah seorang kamu sehingga aku lebih dicintai dari kedua orang tuanya, anaknya dan manusia semua", bagaimana urutan prioritas cinta yang benar bagi seorang mukmin yang memiliki iman sempurna?',
    instruction: 'Pilihlah salah satu jawaban yang paling tepat!',
    options: [
      { id: '19a', text: 'Orang Tua ->Diri Sendiri -> Rasulullah saw.' },
      { id: '19b', text: 'Allah Swt. -> Diri Sendiri -> Rasulullah saw.' },
      { id: '19c', text: 'Rasulullah saw.-> Orang Tua ->Anak -> Manusia Lain.' },
      { id: '19d', text: 'Istri/Suami -> Rasulullah saw. ->Harta.' },
    ],
    correctOptionId: '19c',
  },
  // 20 (PG)
  {
    number: 20,
    type: 'pg',
    prompt:
      'Perhatikan kutipan terjemahan ayat berikut ini!\n“Sungguh, telah ada pada (diri) Rasulullah itu uswatun hasanah bagimu (yaitu) bagi orang yang mengharap (rahmat) Allah dan (kedatangan) hari Kiamat dan yang banyak mengingat Allah.” (Q.S. Al-Ahzab/33: 21)\nBerdasarkan ayat tersebut sikap yang benar dalam mencintai rasul adalah …',
    instruction: 'Pilihlah salah satu jawaban yang paling tepat!',
    options: [
      { id: '20a', text: 'Menjadikan rasul sebagai teladan dalam setiap tindakan keseharian' },
      { id: '20b', text: 'Menjadikan rasul sebagai tujuan untuk dapat menggapai ridho darinya' },
      { id: '20c', text: 'Melaksanakan semua perintah Allah untuk mendapatkan surgaNya' },
      { id: '20d', text: 'Melakukan ibadah sesuai dengan petunjuk dari Al-Qur’an' },
    ],
    correctOptionId: '20a',
  },
  // 21 (PG)
  {
    number: 21,
    type: 'pg',
    prompt:
      'Perhatikan kutipan terjemahan Q.S. ali Imran ayat 31 berikut ini!\n“Katakanlah (Muhammad), “Jika kamu mencintai Allah, ikutilah aku, niscaya Allah mencintaimu dan mengampuni dosa-dosamu.” Allah Maha Pengampun, Maha Penyayang.” (Q.S. Ali Imran/3: 31)\nPesan penting dari isi ayat tersebut diatas yang adalah sebagai berikut, kecuali …',
    instruction: 'Pilihlah salah satu jawaban yang paling tepat!',
    options: [
      { id: '21a', text: 'Cinta kepada Allah bukan sekadar ucapan di lisan namun harus dibuktikan' },
      {
        id: '21b',
        text: 'Mencintai Allah dan mengikuti Rasul-Nya mendatangkan buah dan balasan yang lebih besar, yakni Allah mencintainya dan memberikan ampunan kepadanya.',
      },
      {
        id: '21c',
        text: 'Bukti cinta kepada Allah adalah ittiba’ (mengikuti) Rasulullah shallallahu ‘alaihi wasallam.',
      },
      {
        id: '21d',
        text: 'Orang yang mengaku cinta kepada Allah tidak sama dengan mengikuti Rasulullah, sebagai bentuk cinta',
      },
    ],
    correctOptionId: '21d',
  },
  // 22 (PGK)
  {
    number: 22,
    type: 'pgk',
    prompt:
      'Rasulullah saw. memiliki empat sifat wajib yang menjadi teladan bagi umat Islam dalam menjalani kehidupan sehari-hari. Setiap sifat tersebut memiliki makna yang mencerminkan kepribadian dan akhlak mulia\nPasangan antara sifat wajib Rasul dan artinya yang tepat adalah ....',
    instruction: 'Pilih lebih dari satu jawaban tepat!',
    options: [
      { id: '22a', text: 'Tabligh = menyampaikan' },
      { id: '22b', text: 'Siddiq = Cerdas' },
      { id: '22c', text: 'Fathanah = Benar' },
      { id: '22d', text: 'Amanah = dapat dipercaya' },
    ],
    correctOptionIds: ['22a', '22d'],
  },
  // 23 (PGK)
  {
    number: 23,
    type: 'pgk',
    prompt:
      'Zaki adalah ketua kelompok belajar yang bertanggung jawab mengoordinasikan tugas dan memastikan hasil pekerjaan kelompoknya disampaikan dengan baik. Saat presentasi berlangsung, ia menyadari bahwa salah satu anggota kelompoknya menyajikan data yang kurang tepat. Zaki memahami bahwa kesalahan tersebut perlu diperbaiki, tetapi ia juga harus menjaga perasaan dan menghargai anggota kelompoknya. Ia ingin meneladani sifat Siddiq dan Amanah Rasulullah saw. dalam menghadapi situasi tersebut.\nBerdasarkan ilustrasi tersebut, tindakan yang mencerminkan keteladanan sifat Siddiq dan Amanah adalah ....',
    instruction: 'Pilih lebih dari satu jawaban benar!',
    options: [
      {
        id: '23a',
        text: 'Mengakui adanya kesalahan data dan menyampaikan informasi yang benar kepada guru serta teman-temannya.',
      },
      {
        id: '23b',
        text: 'Membiarkan kesalahan tersebut karena mengoreksi teman dapat merusak hubungan dalam kelompok.',
      },
      {
        id: '23c',
        text: 'Menyampaikan koreksi dengan sopan dan memberikan data yang benar tanpa merendahkan anggota kelompoknya.',
      },
      {
        id: '23d',
        text: 'Menyembunyikan kesalahan kelompok agar tetap mendapatkan nilai presentasi yang baik.',
      },
    ],
    correctOptionIds: ['23a', '23c'],
  },
  // 24 (BS)
  {
    number: 24,
    type: 'bs',
    prompt:
      'Dalam kehidupan di sekolah, setiap murid memiliki kesempatan untuk berinteraksi, bekerja sama, dan menjalankan tanggung jawab bersama. Ada murid yang dipercaya menjadi ketua kelas, bendahara, maupun anggota organisasi sekolah. Keberhasilan dalam menjalankan peran tersebut tidak hanya ditentukan oleh kemampuan akademik, tetapi juga oleh karakter dan perilaku yang ditunjukkan dalam kehidupan sehari-hari. Rasulullah saw. telah memberikan teladan melalui empat sifat wajibnya, yaitu Siddiq, Amanah, Tabligh, dan Fathanah.\nBerdasarkan ilustrasi tersebut, tentukan benar atau salah pada setiap pernyataan berikut!',
    instruction: 'Tentukan Benar atau Salah pada setiap pernyataan berikut!',
    statements: [
      {
        id: '24s1',
        text: 'Murid yang menerapkan sifat Siddiq dan Amanah akan lebih mudah mendapatkan kepercayaan dari guru maupun teman karena terbiasa jujur dan bertanggung jawab.',
        correctAnswer: true,
      },
      {
        id: '24s2',
        text: 'Penerapan keempat sifat wajib Rasul dapat membentuk pribadi yang menjadi teladan, mampu bekerja sama, dan membantu menciptakan suasana harmonis di sekolah.',
        correctAnswer: true,
      },
      {
        id: '24s3',
        text: 'Sifat Fathanah menjadikan seorang murid selalu menang dalam perlombaan akademik karena memiliki kecerdasan di atas teman-temannya.',
        correctAnswer: false,
      },
    ],
  },
  // 25 (PG)
  {
    number: 25,
    type: 'pg',
    prompt:
      'Pengurusan jenazah merupakan sebuah kewajiban orang muslim terhadap orang muslim lainnya yang telah meninggal. Sebagian muslim tidak boleh abai, cuek ataupun masa bodoh terhadap jenazah seorang muslim yang telah meninggal. Sehingga hukum dari pengurusan jenazah ini adalah fardhu khifayah. Pernyataan yang tepat terkait dengan hukum fardhu khifayah terhadap jenazah adalah …',
    instruction: 'Pilihlah salah satu jawaban yang paling tepat!',
    options: [
      {
        id: '25a',
        text: 'Jika sebagian orang muslim telah melaksanakan pengurusan jenazah maka muslim yang lain tidak terkena kewajiban atau dosa',
      },
      {
        id: '25b',
        text: 'Jika sebagian orang muslim telah melaksanakan pengurusan jenazah maka muslim yang lain akan ikut mendapatkan pahala',
      },
      {
        id: '25c',
        text: 'Jika sebagian muslim tidak ikut melaksanakan pengurusan jenazah maka sebagaian yang lain mendapat dosa',
      },
      {
        id: '25d',
        text: 'Jika salah seorang muslim tidak ikut melaksanakan pengurusan jenazah maka ia akan mendapatkan dosa',
      },
    ],
    correctOptionId: '25a',
  },
  // 26 (PG)
  {
    number: 26,
    type: 'pg',
    prompt:
      'Perhatikan pernyataan berikut ini!\n(1) Beragama islam\n(2) Berakal dan baligh\n(3) Mengetahui tata caranya\n(4) Memakai sarung tangan\n(5) Jenis kelamin sama\nDari beberapa pernyataan di atas, syarat orang yang boleh memandikan jenazah ditunjukkan oleh nomor …',
    instruction: 'Pilihlah salah satu jawaban yang paling tepat!',
    options: [
      { id: '26a', text: '(1), (2), (3), dan (4)' },
      { id: '26b', text: '(1), (2), (4), dan (5)' },
      { id: '26c', text: '(1), (2), (3), dan (5)' },
      { id: '26d', text: '(1), (3), (4), dan (5)' },
    ],
    correctOptionId: '26c',
  },
  // 27 (PG)
  {
    number: 27,
    type: 'pg',
    prompt:
      'Perhatikan pernyataan berikut ini!\n(1) Mewudhukan jenazah\n(2) Menyiram dengan air keseluruh tubuh dari bagian kanan terlebih dahulu\n(3) Menutupi jenazah dengan kain agar aurat tidak terlihat\n(4) Dibaringkan ditempat yang memenuhi standar\n(5) Bersihkan gigi, lubang hidung, telinga, ketiak, sela jari kaki, sela jari tangan dan rambut\n(6) Siram dengan air bidara atau larutan kapur barus\n(7) Membersihkan kotoran dan najis\n(8) Yang memandikan menggunakan sarung tangan dan menyiapkan 2 jenis air: air biasa (suci) dan air wewangian\nUrutan yang tepat dalam memandikan jenazah adalah …',
    instruction: 'Pilihlah salah satu jawaban yang paling tepat!',
    options: [
      { id: '27a', text: '(1), (3), (5), (6), (8), (7), (2), (4)' },
      { id: '27b', text: '(8), (5), (4), (6), (7), (1), (3), (2)' },
      { id: '27c', text: '(4), (2), (7), (8), (5), (6), (1), (3)' },
      { id: '27d', text: '(4), (3), (8), (2), (5), (7), (1), (6)' },
    ],
    correctOptionId: '27d',
  },
  // 28 (PG)
  {
    number: 28,
    type: 'pg',
    prompt:
      'Mengkafani jezanah adalah menutup atau membungkus jenazah dengan sesuatu yang menutupi tubuhnya dari ujung rambut hinggu ujung kaki. Menurut para fuqaha (ahli fiqih) menyatakan batas minimal untuk kain kafan jenazah laki laki adalah …',
    instruction: 'Pilihlah salah satu jawaban yang paling tepat!',
    options: [
      { id: '28a', text: 'Selembar kain dan sempurnanya adalah 2 lembar' },
      { id: '28b', text: 'Selembar kain dan sempurnanya adalah 3 lembar' },
      { id: '28c', text: '2 lembar kain dan sempurnanya adalah 5 lembar' },
      { id: '28d', text: '3 lembar kain dan sempurnanya adalah 5 lembar' },
    ],
    correctOptionId: '28b',
  },
  // 29 (PG)
  {
    number: 29,
    type: 'pg',
    prompt:
      'Salah satu syarat seorang yang akan mengkafani mandikan dan mengafani jenazah adalah memiliki kepribadian yang baik serta amanah. Syarat ini diterapkan agar …',
    instruction: 'Pilihlah salah satu jawaban yang paling tepat!',
    options: [
      { id: '29a', text: 'Dapat menjadi teladan bagi orang lain' },
      { id: '29b', text: 'Dapat menjaga perasaan keluarga jenazah' },
      { id: '29c', text: 'Dapat menjaga aib dari jenazah' },
      { id: '29d', text: 'Dapat melaksanakan pemandian jenazah dengan sempurna' },
    ],
    correctOptionId: '29c',
  },
  // 30 (PGK)
  {
    number: 30,
    type: 'pgk',
    prompt:
      'Ketika salah seorang warga di lingkungan tempat tinggalnya meninggal dunia, beberapa murid bersama keluarganya datang untuk bertakziah. Mereka turut membantu keluarga yang berduka dan mengikuti rangkaian pengurusan jenazah sesuai tuntunan Islam. Salah satu kegiatan yang dianjurkan untuk diikuti oleh umat Islam adalah salat jenazah. Rasulullah saw. menjelaskan bahwa orang yang menyalatkan jenazah akan memperoleh pahala sebesar satu qirat.\nBerdasarkan ilustrasi tersebut, pernyataan yang tepat mengenai pahala satu qirat dalam salat jenazah adalah ....',
    instruction: 'Pilih lebih dari satu jawaban benar!',
    options: [
      { id: '30a', text: 'Pahala satu qirat digambarkan sebesar Gunung Uhud.' },
      {
        id: '30b',
        text: 'Pahala satu qirat setara dengan perjalanan sepanjang jalan menuju Kota Makkah.',
      },
      {
        id: '30c',
        text: 'Pahala satu qirat merupakan gambaran besarnya pahala yang diberikan Allah Swt. kepada orang yang menyalatkan jenazah.',
      },
      {
        id: '30d',
        text: 'Pahala satu qirat hanya diperoleh oleh orang yang ikut menguburkan jenazah, bukan orang yang menyalatkannya.',
      },
    ],
    correctOptionIds: ['30a', '30c'],
  },
  // 31 (PGK)
  {
    number: 31,
    type: 'pgk',
    prompt:
      'Pada suatu hari, warga di lingkungan tempat tinggal Fajar melaksanakan salat jenazah untuk salah seorang warga yang meninggal dunia. Sebelum salat dimulai, imam mengingatkan para jamaah agar memperhatikan ketentuan salat jenazah sehingga ibadah yang dilaksanakan memenuhi syarat sahnya. Fajar kemudian mengingat kembali materi yang telah dipelajarinya tentang syarat-syarat salat jenazah.\nBerdasarkan ilustrasi tersebut, hal-hal yang termasuk syarat sah salat jenazah adalah ....',
    instruction: 'Pilih lebih dari satu jawaban benar!',
    options: [
      { id: '31a', text: 'Suci dari hadas dan najis sebelum melaksanakan salat jenazah.' },
      { id: '31b', text: 'Menutup aurat sesuai ketentuan syariat Islam.' },
      { id: '31c', text: 'Mengangkat kedua tangan setiap kali melaksanakan takbir.' },
      { id: '31d', text: 'Menghadap kiblat ketika melaksanakan salat jenazah.' },
    ],
    correctOptionIds: ['31a', '31b', '31d'],
  },
  // 32 (BS)
  {
    number: 32,
    type: 'bs',
    prompt:
      'Dalam kegiatan praktik penyelenggaraan jenazah di sekolah, guru PAI meminta beberapa murid memperagakan tata cara salat jenazah. Sebelum praktik dimulai, guru menjelaskan bahwa posisi imam ketika menyalatkan jenazah laki-laki dan perempuan memiliki ketentuan yang berbeda. Oleh karena itu, setiap murid perlu memahami posisi berdiri imam agar pelaksanaan salat jenazah sesuai dengan tuntunan fikih.\nBerdasarkan ilustrasi tersebut, tentukan benar atau salah pada setiap pernyataan berikut!',
    instruction: 'Tentukan Benar atau Salah pada setiap pernyataan berikut!',
    statements: [
      {
        id: '32s1',
        text: 'Ketika menyalatkan jenazah perempuan, imam berdiri sejajar dengan bagian tengah tubuh atau sekitar pusar jenazah.',
        correctAnswer: true,
      },
      {
        id: '32s2',
        text: 'Posisi imam ketika menyalatkan jenazah laki-laki adalah sejajar dengan kepala jenazah.',
        correctAnswer: true,
      },
      {
        id: '32s3',
        text: 'Ketika menyalatkan jenazah baik laki-laki ataupun perempuan bebas berada diposisi mana saja',
        correctAnswer: false,
      },
    ],
  },
  // 33 (PG)
  {
    number: 33,
    type: 'pg',
    prompt:
      'Daulah Abbasiyah merupakan salah satu dinasti besar dalam sejarah peradaban Islam. Nama Abbasiyah diambil dari nama salah seorang paman Rasulullah saw., yaitu ....',
    instruction: 'Pilihlah salah satu jawaban yang paling tepat!',
    options: [
      { id: '33a', text: 'Abu Thalib' },
      { id: '33b', text: 'Hamzah bin Abdul Muthalib' },
      { id: '33c', text: 'Abbas bin Abdul Muthalib' },
      { id: '33d', text: 'Abu Lahab' },
    ],
    correctOptionId: '33c',
  },
  // 34 (PG)
  {
    number: 34,
    type: 'pg',
    prompt:
      'Daulah Abbasiyah berhasil menggantikan kekuasaan Daulah Umayyah pada tahun 750 M. pada saat itu khalifah pertama yang memimpin sekaligus pendiri Daulah Abbasiyah adalah …',
    instruction: 'Pilihlah salah satu jawaban yang paling tepat!',
    options: [
      { id: '34a', text: "Abu Ja'far Al-Mansur" },
      { id: '34b', text: 'Harun Ar-Rasyid' },
      { id: '34c', text: "Al-Ma'mun" },
      { id: '34d', text: 'Abu Al-Abbas As-Saffah' },
    ],
    correctOptionId: '34d',
  },
  // 35 (PG)
  {
    number: 35,
    type: 'pg',
    prompt:
      'Kota yang dibangun oleh Khalifah Abu Ja\'far Al-Mansur dan kemudian menjadi pusat pemerintahan Daulah Abbasiyah adalah ....',
    instruction: 'Pilihlah salah satu jawaban yang paling tepat!',
    options: [
      { id: '35a', text: 'Damaskus' },
      { id: '35b', text: 'Baghdad' },
      { id: '35c', text: 'Cordoba' },
      { id: '35d', text: 'Kairo' },
    ],
    correctOptionId: '35b',
  },
  // 36 (PG)
  {
    number: 36,
    type: 'pg',
    prompt:
      'Lembaga yang berperan penting dalam kegiatan penerjemahan dan pengembangan ilmu pengetahuan pada masa Daulah Abbasiyah adalah ....',
    instruction: 'Pilihlah salah satu jawaban yang paling tepat!',
    options: [
      { id: '36a', text: 'Baitul Mal' },
      { id: '36b', text: 'Baitul Hikmah' },
      { id: '36c', text: 'Baitul Arqam' },
      { id: '36d', text: 'Baitul Quran' },
    ],
    correctOptionId: '36b',
  },
  // 37 (PG)
  {
    number: 37,
    type: 'pg',
    prompt:
      'Harun Ar-Rasyid dikenal sebagai salah satu khalifah yang membawa Daulah Abbasiyah mencapai masa kejayaan. Salah satu faktor yang mendukung kemajuan pada masa pemerintahannya adalah ....',
    instruction: 'Pilihlah salah satu jawaban yang paling tepat!',
    options: [
      {
        id: '37a',
        text: 'Perhatian terhadap pendidikan, ilmu pengetahuan, dan kesejahteraan masyarakat.',
      },
      { id: '37b', text: 'Penutupan lembaga pendidikan yang dianggap tidak diperlukan.' },
      {
        id: '37c',
        text: 'Pembatasan hubungan perdagangan dengan negara lain sehingga negara jadi mandiri.',
      },
      { id: '37d', text: 'Membangun banyak lembaga untuk hingga sampai ke pelosok desa.' },
    ],
    correctOptionId: '37a',
  },
  // 38 (PGK)
  {
    number: 38,
    type: 'pgk',
    prompt:
      'Kemajuan Daulah Abbasiyah tidak terlepas dari peran para ilmuwan muslim yang mengembangkan berbagai bidang ilmu pengetahuan. Karya dan penemuan mereka memberikan pengaruh besar, bahkan menjadi salah satu dasar perkembangan ilmu pengetahuan dunia hingga masa sekarang.\nBerdasarkan pernyataan tersebut, pasangan tokoh ilmuwan dan kontribusinya yang tepat adalah ....',
    instruction: 'Pilih lebih dari satu jawaban benar!',
    options: [
      {
        id: '38a',
        text: 'Al-Khawarizmi – Mengembangkan ilmu aljabar dan memberikan kontribusi penting dalam matematika.',
      },
      {
        id: '38b',
        text: 'Ibnu Sina – Mengembangkan ilmu kedokteran melalui karya terkenalnya Al-Qanun fi al-Tibb.',
      },
      {
        id: '38c',
        text: 'Jabir bin Hayyan – Mengembangkan ilmu astronomi dan menyusun tabel pergerakan benda langit.',
      },
      {
        id: '38d',
        text: 'Al-Farabi – Memberikan kontribusi dalam bidang filsafat dan pemikiran ilmu pengetahuan.',
      },
    ],
    correctOptionIds: ['38a', '38b', '38d'],
  },
  // 39 (PGK)
  {
    number: 39,
    type: 'pgk',
    prompt:
      'Sekelompok murid sedang mengerjakan proyek penelitian sederhana di sekolah. Mereka memiliki pendapat yang berbeda tentang cara menyelesaikan proyek tersebut. Salah seorang murid kemudian mengusulkan agar mereka saling bertukar gagasan, mencari informasi dari berbagai sumber, dan bekerja sama untuk menghasilkan karya terbaik. Ia terinspirasi dari sejarah Daulah Abbasiyah yang menunjukkan bahwa kemajuan peradaban dapat dicapai melalui keterbukaan terhadap ilmu pengetahuan dan kerja sama.\nSikap yang mencerminkan hikmah mempelajari sejarah Daulah Abbasiyah berdasarkan stimulus tersebut adalah ....',
    instruction: 'Pilih lebih dari satu jawaban benar!',
    options: [
      {
        id: '39a',
        text: 'Terbuka terhadap ilmu dan informasi baru yang bermanfaat meskipun berasal dari berbagai sumber.',
      },
      {
        id: '39b',
        text: 'Mengutamakan kepentingan kelompok sendiri dan menolak gagasan dari orang lain.',
      },
      {
        id: '39c',
        text: 'Mengembangkan sikap saling menghargai dan bekerja sama dalam menyelesaikan suatu permasalahan.',
      },
      {
        id: '39d',
        text: 'Memiliki semangat berkarya dan berinovasi untuk memberikan manfaat bagi lingkungan sekitar.',
      },
    ],
    correctOptionIds: ['39a', '39c', '39d'],
  },
  // 40 (BS)
  {
    number: 40,
    type: 'bs',
    prompt:
      'Daulah Abbasiyah pernah memiliki wilayah kekuasaan yang sangat luas. Namun, seiring berjalannya waktu, kondisi pemerintahan mengalami perubahan. Beberapa wilayah memiliki pemimpin sendiri yang semakin kuat dan tidak lagi sepenuhnya mengikuti kebijakan pemerintah pusat. Sementara itu, dari luar wilayah kekuasaan, muncul kekuatan besar yang terus berkembang dan mengancam keberadaan pemerintahan Abbasiyah.\nBerdasarkan hal tersebut, tentukan benar atau salah pada setiap pernyataan berikut terkait faktor penyebab kemundurun dari Daulah Abbasiyah!',
    instruction: 'Tentukan Benar atau Salah pada setiap pernyataan berikut!',
    statements: [
      {
        id: '40s1',
        text: 'Munculnya dinasti-dinasti kecil yang memisahkan diri dari pemerintahan pusat menjadi salah satu penyebab kemunduran Daulah Abbasiyah.',
        correctAnswer: true,
      },
      {
        id: '40s2',
        text: 'Serangan bangsa Mongol terhadap Baghdad pada tahun 1258 M menjadi salah satu faktor eksternal yang mengakhiri kekuasaan Abbasiyah di Baghdad.',
        correctAnswer: true,
      },
      {
        id: '40s3',
        text: 'Larinya Abdurrahman Ad-Dakhil ke Andalusia ketika wilayahnya dikuasai oleh rombongan Abu As-saffah',
        correctAnswer: false,
      },
    ],
  },
];

function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Mengacak opsi dari masing-masing soal tanpa mengubah urutan nomor maupun isi soal.
 */
export function createShuffledQuestions(): ExamQuestion[] {
  return EXAM_QUESTIONS.map((q) => {
    if (q.type === 'pg') {
      return {
        ...q,
        options: shuffleArray(q.options),
      };
    }
    if (q.type === 'pgk') {
      return {
        ...q,
        options: shuffleArray(q.options),
      };
    }
    return {
      ...q,
      statements: shuffleArray(q.statements),
    };
  });
}

export function isQuestionAnswered(q: ExamQuestion, answers: StudentAnswers): boolean {
  const ans = answers[q.number];
  if (q.type === 'pg') {
    return typeof ans === 'string' && ans.length > 0;
  }
  if (q.type === 'pgk') {
    return Array.isArray(ans) && ans.length > 0;
  }
  if (q.type === 'bs') {
    if (!ans || typeof ans !== 'object' || Array.isArray(ans)) return false;
    return q.statements.every((stmt) => typeof ans[stmt.id] === 'boolean');
  }
  return false;
}

export function gradeExam(
  student: StudentIdentity,
  answers: StudentAnswers,
  attemptNumber: number,
  durationSeconds: number,
  resultId: string,
): ExamSubmissionResult {
  let correctCount = 0;
  let pgCorrect = 0;
  let pgkCorrect = 0;
  let bsCorrect = 0;
  const details: GradedQuestionDetail[] = [];

  for (const q of EXAM_QUESTIONS) {
    const ans = answers[q.number];
    let isCorrect = false;

    if (q.type === 'pg') {
      isCorrect = typeof ans === 'string' && ans === q.correctOptionId;
      if (isCorrect) pgCorrect += 1;
    } else if (q.type === 'pgk') {
      if (Array.isArray(ans)) {
        const selectedSet = new Set(ans);
        const expectedSet = new Set(q.correctOptionIds);
        isCorrect =
          selectedSet.size === expectedSet.size &&
          [...expectedSet].every((id) => selectedSet.has(id));
      }
      if (isCorrect) pgkCorrect += 1;
    } else if (q.type === 'bs') {
      if (ans && typeof ans === 'object' && !Array.isArray(ans)) {
        isCorrect = q.statements.every((stmt) => ans[stmt.id] === stmt.correctAnswer);
      }
      if (isCorrect) bsCorrect += 1;
    }

    if (isCorrect) {
      correctCount += 1;
    }

    details.push({
      questionNumber: q.number,
      type: q.type,
      isCorrect,
      pointsEarned: isCorrect ? POINTS_PER_QUESTION : 0,
    });
  }

  const score = Number((correctCount * POINTS_PER_QUESTION).toFixed(1));
  const passed = score >= PASSING_SCORE;
  const status = passed ? 'TUNTAS' : 'BELUM_TUNTAS';
  const message = passed ? PASS_MESSAGE : FAIL_MESSAGE;

  return {
    resultId,
    student,
    score,
    correctCount,
    totalQuestions: TOTAL_QUESTIONS,
    pgCorrect,
    pgkCorrect,
    bsCorrect,
    passed,
    status,
    message,
    attemptNumber,
    durationSeconds,
    submittedAtIso: new Date().toISOString(),
    details,
  };
}

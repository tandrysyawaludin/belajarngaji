/**
 * Tuntunan Sholat — materi lengkap untuk anak & orang tua.
 * Ditulis asli dengan kata-kata sendiri untuk Belajar Ngaji, mengikuti
 * tradisi madzhab Syafi'i; bukan salinan dari buku mana pun.
 * Bacaan Arab adalah teks ibadah tradisional (adzan, iqamah, qunut,
 * niat, dzikir) dengan latin dan artinya.
 * Setiap teks tersedia dalam Bahasa Indonesia (id), English (en), 日本語 (ja).
 */
import type { LocalizedText } from "@/data/prophets";

export interface TopicReading {
  arabic: string;
  latin: string;
  meaning: LocalizedText;
}

export interface PrayerTopic {
  title: LocalizedText;
  body: LocalizedText;
  reading?: TopicReading;
}

export interface PrayerTopicGroup {
  icon: string;
  title: LocalizedText;
  topics: PrayerTopic[];
}

export const PRAYER_TOPIC_GROUPS: PrayerTopicGroup[] = [
  {
    icon: "🌟",
    title: { id: "Pengantar: Mengenal Ibadah", en: "Introduction: Getting to Know Worship", ja: "入門：礼拝を知ろう" },
    topics: [
      {
        title: { id: "Siapa itu mukallaf?", en: "Who is a mukallaf?", ja: "ムカッラフってだれ？" },
        body: {
          id: "Mukallaf adalah muslim yang sudah baligh (dewasa) dan berakal sehat, sehingga wajib menjalankan perintah Allah dan menjauhi larangan-Nya. Anak-anak belum mukallaf, tetapi belajar sholat sejak kecil itu sangat baik, supaya nanti terbiasa dan ringan melakukannya.",
          en: "A mukallaf is a Muslim who has reached puberty and has a sound mind, so they must follow Allah's commands and avoid His prohibitions. Children are not mukallaf yet, but learning to pray from a young age is wonderful, so it becomes a habit and feels easy later.",
          ja: "ムカッラフとは、大人になり、しっかりした心を持つムスリムのことで、アッラーの命令を守り、禁止されたことを避ける義務があります。子どもはまだムカッラフではありませんが、小さいうちから礼拝を学ぶのはとても良いことです。あとで習慣になって、楽にできるようになります。",
        },
      },
      {
        title: { id: "Lima hukum Islam", en: "The five rulings in Islam", ja: "イスラームの五つの決まり" },
        body: {
          id: "Perbuatan kita dinilai dengan lima hukum. Wajib: dikerjakan dapat pahala, ditinggalkan berdosa, seperti sholat lima waktu. Sunnah: dikerjakan dapat pahala, ditinggalkan tidak berdosa. Haram: ditinggalkan dapat pahala, dikerjakan berdosa. Makruh: lebih baik ditinggalkan. Mubah: boleh dikerjakan, boleh ditinggalkan, seperti makan dan minum yang halal.",
          en: "Our actions are judged by five rulings. Wajib (obligatory): rewarded if done, sinful if left, like the five daily prayers. Sunnah (recommended): rewarded if done, no sin if left. Haram (forbidden): rewarded if left, sinful if done. Makruh (disliked): better to leave it. Mubah (permissible): fine either way, like eating and drinking what is halal.",
          ja: "わたしたちの行いは五つの決まりで判断されます。ワージブ（義務）：すれば報われ、しなければ罪になります。一日五回の礼拝などです。スンナ（推奨）：すれば報われ、しなくても罪にはなりません。ハラーム（禁止）：しなければ報われ、すれば罪になります。マクルーフ（好ましくない）：しないほうが良いものです。ムバーフ（許される）：どちらでも大丈夫で、ハラールな食事などです。",
        },
      },
      {
        title: { id: "Syarat dan rukun", en: "Conditions and pillars", ja: "条件と柱（ルクン）" },
        body: {
          id: "Syarat adalah hal yang harus dipenuhi sebelum dan selama ibadah, misalnya suci dan masuk waktu sholat. Rukun adalah bagian pokok di dalam ibadah itu sendiri, misalnya rukuk dan sujud dalam sholat. Kalau syarat atau rukun tidak terpenuhi, ibadahnya belum sah, jadi kita belajar pelan-pelan supaya semuanya lengkap.",
          en: "A condition (syarat) is something that must be fulfilled before and during worship, such as being pure and the prayer time having begun. A pillar (rukun) is a core part inside the worship itself, such as bowing and prostrating in prayer. If a condition or pillar is missing, the worship is not yet valid, so we learn slowly until everything is complete.",
          ja: "条件（シャラト）とは、礼拝の前と最中に満たすべきことです。清らかであることや、礼拝の時間が来ていることなどです。柱（ルクン）とは、礼拝そのものの中の大切な部分で、おじぎやひれ伏すことなどです。条件や柱が欠けると礼拝はまだ有効ではないので、すべてそろうようにゆっくり学びます。",
        },
      },
      {
        title: { id: "Lima rukun Islam", en: "The five pillars of Islam", ja: "イスラームの五柱" },
        body: {
          id: "Islam dibangun di atas lima rukun: mengucapkan dua kalimat syahadat, mendirikan sholat, menunaikan zakat, berpuasa di bulan Ramadhan, dan haji ke Baitullah bagi yang mampu. Sholat adalah rukun kedua dan yang paling sering kita lakukan setiap hari.",
          en: "Islam is built upon five pillars: saying the two testimonies of faith (syahadat), establishing prayer, giving zakat, fasting in the month of Ramadhan, and Hajj to the House of Allah for those who are able. Prayer is the second pillar and the one we do most often every day.",
          ja: "イスラームは五つの柱の上に建てられています。二つの信仰告白（シャハーダ）を唱えること、礼拝を行うこと、ザカートを払うこと、ラマダーン月に断食すること、そしてできる人はアッラーの家へハッジに行くことです。礼拝は二番目の柱で、毎日いちばんよく行うものです。",
        },
      },
      {
        title: { id: "Dua kalimat syahadat", en: "The two testimonies of faith", ja: "二つの信仰告白" },
        body: {
          id: "Syahadat adalah pintu masuk Islam dan janji kita kepada Allah. Dengan syahadat kita mengakui hanya Allah yang berhak disembah, dan Nabi Muhammad ﷺ adalah utusan Allah yang kita ikuti teladannya.",
          en: "The syahadat is the door into Islam and our promise to Allah. With it we acknowledge that only Allah deserves to be worshipped, and that Prophet Muhammad ﷺ is Allah's messenger whose example we follow.",
          ja: "シャハーダはイスラームへの入り口であり、アッラーへの約束です。これによって、礼拝に値するのはアッラーだけであり、預言者ムハンマド ﷺ はアッラーの使者で、そのお手本にしたがうことを認めます。",
        },
        reading: {
          arabic: "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُوْلُ اللهِ",
          latin: "Asyhadu allaa ilaaha illallaah, wa asyhadu anna Muhammadar rasuulullaah.",
          meaning: {
            id: "Aku bersaksi tidak ada Tuhan selain Allah, dan aku bersaksi Nabi Muhammad adalah utusan Allah.",
            en: "I testify that there is no god but Allah, and I testify that Prophet Muhammad is Allah's messenger.",
            ja: "アッラーのほかに神はないことを証言し、預言者ムハンマドはアッラーの使者であることを証言します。",
          },
        },
      },
    ],
  },
  {
    icon: "💧",
    title: { id: "Thaharah: Bersuci", en: "Thaharah: Purification", ja: "タハーラ：清めること" },
    topics: [
      {
        title: { id: "Arti thaharah dan macam-macam air", en: "What thaharah means and kinds of water", ja: "タハーラの意味と水の種類" },
        body: {
          id: "Thaharah artinya bersuci, yaitu membersihkan diri dari najis dan hadats supaya siap sholat. Air yang bisa dipakai bersuci adalah air yang suci dan mensucikan, misalnya air hujan, air sungai, air sumur, dan air keran yang bersih. Air yang sudah berubah warna, bau, atau rasanya karena kotoran tidak dipakai untuk wudu.",
          en: "Thaharah means purification: cleaning ourselves from impurity (najis) and ritual impurity (hadats) so we are ready to pray. Water that can be used is water that is pure and purifying, such as rainwater, river water, well water, and clean tap water. Water whose colour, smell, or taste has changed because of dirt is not used for wudu.",
          ja: "タハーラとは清めることです。不浄（ナジス）と儀礼的な汚れ（ハダス）から身をきれいにして、礼拝の準備をすることです。使える水は、清らかで清める水です。雨水、川の水、井戸水、きれいな水道水などです。汚れで色・におい・味が変わった水はウドゥーに使いません。",
        },
      },
      {
        title: { id: "Macam-macam najis", en: "Kinds of impurity (najis)", ja: "ナジス（不浄）の種類" },
        body: {
          id: "Najis adalah kotoran yang membuat badan, pakaian, atau tempat sholat tidak suci, misalnya air kencing, kotoran manusia dan hewan, darah, dan muntah. Dalam madzhab kita, najis dibagi menjadi ringan, sedang, dan berat. Air liur dan keringat manusia tidak najis, jadi tidak perlu khawatir.",
          en: "Najis is impurity that makes the body, clothes, or prayer place not pure, such as urine, human and animal waste, blood, and vomit. In our madhab, najis is divided into light, medium, and heavy. Human saliva and sweat are not najis, so there is no need to worry.",
          ja: "ナジスとは、体や服、礼拝の場所を清らかでなくする汚れです。尿、人や動物の排泄物、血、嘔吐物などです。わたしたちのマズハブでは、ナジスは軽い・中くらい・重いの三つに分けられます。人の唾液や汗はナジスではないので、心配しなくて大丈夫です。",
        },
      },
      {
        title: { id: "Menghilangkan najis dan najis yang dimaafkan", en: "Removing najis and excused impurity", ja: "ナジスを取り除くことと、許されるナジス" },
        body: {
          id: "Najis dihilangkan dengan air bersih sampai hilang wujud, warna, bau, dan rasanya. Najis ringan cukup diperciki air, sedangkan najis berat dicuci tujuh kali dan salah satunya dengan tanah atau sabun yang membersihkan. Najis yang sangat sedikit dan sulit dihindari, misalnya percikan kecil yang tidak terlihat, dimaafkan oleh Allah.",
          en: "Najis is removed with clean water until its substance, colour, smell, and taste are gone. Light najis only needs to be sprinkled with water, while heavy najis is washed seven times, one of them with earth or a cleansing soap. Very small impurity that is hard to avoid, such as a tiny unseen splash, is excused by Allah.",
          ja: "ナジスは、形・色・におい・味がなくなるまで、きれいな水で取り除きます。軽いナジスは水をかけるだけでよく、重いナジスは七回洗い、そのうち一回は土や洗浄力のある石けんを使います。見えない小さなはね返りのように、避けるのが難しいごく少量のナジスは、アッラーに許されます。",
        },
      },
      {
        title: { id: "Istinja dan adab buang air", en: "Istinja and toilet manners", ja: "イスティンジャーとトイレの作法" },
        body: {
          id: "Istinja adalah membersihkan diri setelah buang air kecil atau besar, dengan air sampai bersih, atau dengan tisu kering yang bersih bila tidak ada air. Adabnya: masuk kamar mandi dengan kaki kiri dan membaca doa, tidak membawa tulisan ayat Al-Qur'an, tidak menghadap atau membelakangi kiblat di tempat terbuka, memakai tangan kiri untuk membersihkan, lalu keluar dengan kaki kanan.",
          en: "Istinja is cleaning yourself after urinating or defecating, with water until clean, or with clean dry tissue if there is no water. The manners are: enter the bathroom with the left foot while saying the prayer, do not bring Qur'an writing inside, do not face or turn your back to the qibla in an open place, use the left hand for cleaning, then leave with the right foot.",
          ja: "イスティンジャーとは、排尿や排便のあとに身をきれいにすることです。水できれいになるまで洗うか、水がないときはきれいな乾いた紙を使います。作法は、左足からトイレに入って祈りを唱えること、クルアーンの文字を持ち込まないこと、開けた場所でキブラを向いたり背を向けたりしないこと、左手できれいにすること、そして右足から出ることです。",
        },
      },
    ],
  },
  {
    icon: "🫧",
    title: { id: "Wudu, Mandi, dan Tayammum", en: "Wudu, Bathing, and Tayammum", ja: "ウドゥー、沐浴、タヤンムム" },
    topics: [
      {
        title: { id: "Fardlu wudu ada enam", en: "The six obligatory parts of wudu", ja: "ウドゥーの義務は六つ" },
        body: {
          id: "Dalam madzhab kita, fardlu wudu ada enam: niat, membasuh wajah, membasuh kedua tangan sampai siku, mengusap sebagian kepala, membasuh kedua kaki sampai mata kaki, dan tertib (berurutan). Enam ini wajib ada supaya wudu sah. Membasuh tiga kali, berkumur, dan menghirup air ke hidung adalah sunnah yang menambah pahala.",
          en: "In our madhab, wudu has six obligatory parts: intention, washing the face, washing both arms up to the elbows, wiping part of the head, washing both feet up to the ankles, and doing them in order. These six must be present for wudu to be valid. Washing three times, rinsing the mouth, and sniffing water into the nose are sunnah that add reward.",
          ja: "わたしたちのマズハブでは、ウドゥーの義務は六つです。意図、顔を洗うこと、両腕をひじまで洗うこと、頭の一部をなでること、両足をくるぶしまで洗うこと、そして順番どおりにすることです。この六つがそろってウドゥーは有効になります。三回洗うこと、口をすすぐこと、鼻に水を吸い入れることは、報いを増やすスンナです。",
        },
      },
      {
        title: { id: "Syarat wudu", en: "Conditions of wudu", ja: "ウドゥーの条件" },
        body: {
          id: "Wudu sah bila memakai air yang suci dan mensucikan, tidak ada penghalang air sampai ke kulit seperti cat atau lilin tebal, dan orangnya sudah mumayyiz (bisa membedakan baik dan buruk). Bagi yang selalu berhadats, misalnya sering buang angin, wudu dilakukan setelah masuk waktu sholat.",
          en: "Wudu is valid when using pure and purifying water, when nothing blocks water from reaching the skin such as paint or thick wax, and when the person is mumayyiz (able to tell good from bad). Someone who is always in a state of hadats, for example frequently passing wind, performs wudu after the prayer time has begun.",
          ja: "ウドゥーが有効になるのは、清らかで清める水を使うこと、ペンキや厚いワックスのように水が肌に届くのを妨げるものがないこと、そしてムマイヤズ（良いことと悪いことを区別できる年齢）であることです。いつもハダスの状態の人、たとえばおならがよく出る人は、礼拝の時間が来てからウドゥーをします。",
        },
      },
      {
        title: { id: "Sunnah-sunnah wudu", en: "Sunnah acts of wudu", ja: "ウドゥーのスンナ" },
        body: {
          id: "Sunnah wudu antara lain membaca basmalah, membasuh kedua tangan sampai pergelangan, berkumur, menghirup air ke hidung, mengusap seluruh kepala dan telinga, mendahulukan yang kanan, membasuh tiga kali, dan membaca doa sesudah wudu. Wudu yang sempurna membuat sholat terasa lebih segar dan khusyuk.",
          en: "Sunnah acts of wudu include saying basmalah, washing both hands up to the wrists, rinsing the mouth, sniffing water into the nose, wiping the whole head and the ears, starting with the right side, washing three times, and saying the prayer after wudu. A complete wudu makes prayer feel fresher and more focused.",
          ja: "ウドゥーのスンナには、バスマラを唱えること、両手を手首まで洗うこと、口をすすぐこと、鼻に水を吸い入れること、頭全体と耳をなでること、右側から始めること、三回洗うこと、ウドゥーのあとの祈りを唱えることなどがあります。完全なウドゥーをすると、礼拝がよりすがすがしく、心が落ち着きます。",
        },
      },
      {
        title: { id: "Yang membatalkan wudu", en: "Things that break wudu", ja: "ウドゥーを無効にするもの" },
        body: {
          id: "Wudu batal bila keluar sesuatu dari jalan depan atau belakang, seperti buang air kecil, buang air besar, atau buang angin. Wudu juga batal bila hilang akal karena tidur nyenyak, pingsan, atau mabuk. Dalam madzhab kita, bersentuhan kulit dengan lawan jenis yang bukan mahram tanpa penghalang, dan menyentuh kemaluan dengan telapak tangan, juga membatalkan wudu.",
          en: "Wudu is broken when something exits from the front or back passage, such as urinating, defecating, or passing wind. It is also broken when consciousness is lost through deep sleep, fainting, or intoxication. In our madhab, skin contact with a non-mahram of the opposite sex without a barrier, and touching the private parts with the palm, also break wudu.",
          ja: "ウドゥーは、前や後ろの通り道から何かが出ると無効になります。排尿、排便、おならなどです。深い眠り、気絶、酔いなどで意識を失ったときも無効になります。わたしたちのマズハブでは、覆いなしにマフラムでない異性と肌が触れることや、手のひらで陰部に触れることもウドゥーを無効にします。",
        },
      },
      {
        title: { id: "Mandi wajib", en: "Obligatory bathing (ghusl)", ja: "義務の沐浴（グスル）" },
        body: {
          id: "Mandi wajib dilakukan setelah junub, setelah haid atau nifas selesai, setelah melahirkan, dan ketika masuk Islam. Caranya: niat menghilangkan hadats besar, lalu meratakan air ke seluruh tubuh termasuk rambut dan kulit, sambil membersihkan kotoran yang ada. Orang yang meninggal juga dimandikan oleh keluarganya dengan lembut dan hormat.",
          en: "Obligatory bathing is done after janabah, after menstruation or postnatal bleeding ends, after childbirth, and upon entering Islam. The way: intend to remove major hadats, then spread water over the whole body including hair and skin, while cleaning away any dirt. A person who has died is also bathed by their family gently and respectfully.",
          ja: "義務の沐浴は、ジャナーバのあと、月経や産後の出血が終わったあと、出産のあと、そしてイスラームに入ったときに行います。やり方は、大きなハダスを取り除く意図をして、髪と肌を含め体全体に水を行き渡らせ、汚れをきれいにすることです。亡くなった人も、家族に優しく敬意をもって沐浴してもらいます。",
        },
      },
      {
        title: { id: "Tayammum: bersuci dengan debu", en: "Tayammum: purification with dust", ja: "タヤンムム：土で清めること" },
        body: {
          id: "Kalau tidak ada air, atau air berbahaya untuk dipakai karena sakit, kita boleh tayammum dengan debu yang suci dan bersih. Caranya: niat, tepukkan kedua telapak tangan ke debu, lalu usap wajah, kemudian tepuk lagi dan usap kedua tangan sampai siku. Tayammum adalah kemudahan dari Allah supaya kita tetap bisa sholat.",
          en: "If there is no water, or water would be harmful to use because of illness, we may do tayammum with pure, clean dust. The way: make the intention, pat both palms on the dust, wipe the face, then pat again and wipe both arms up to the elbows. Tayammum is an ease from Allah so that we can still pray.",
          ja: "水がないときや、病気のために水を使うと害があるときは、清らかできれいな土でタヤンムムができます。やり方は、意図をして、両手のひらを土に軽く当て、顔をなで、もう一度当てて両腕をひじまでなでることです。タヤンムムは、礼拝ができるようにアッラーが与えてくださった楽な方法です。",
        },
      },
      {
        title: { id: "Mengusap dua sepatu (khuf)", en: "Wiping over socks or shoes (khuf)", ja: "靴下や靴をなでること（クフ）" },
        body: {
          id: "Orang yang memakai khuf, yaitu sepatu atau kaus kaki tebal yang menutup mata kaki dan dipakai dalam keadaan suci, boleh mengusap bagian atasnya saat wudu, tidak perlu melepasnya. Waktunya sehari semalam bagi yang di rumah, dan tiga hari tiga malam bagi musafir. Ini juga kemudahan dari Allah, terutama saat cuaca sangat dingin.",
          en: "Someone wearing khuf — thick shoes or socks that cover the ankles and were put on in a state of purity — may wipe over the top of them during wudu instead of taking them off. The period is one day and night for a resident, and three days and nights for a traveller. This too is an ease from Allah, especially in very cold weather.",
          ja: "クフ、つまりくるぶしを覆い、清らかな状態で履いた厚い靴や靴下を履いている人は、ウドゥーのときに脱がずに上をなでることができます。期間は、家にいる人は一日一晩、旅人は三日三晩です。これもアッラーの楽な方法で、特にとても寒いときに助かります。",
        },
      },
    ],
  },
  {
    icon: "📣",
    title: { id: "Adzan dan Iqamah", en: "Adzan and Iqamah", ja: "アザーンとイカーマ" },
    topics: [
      {
        title: { id: "Lafazh adzan", en: "The words of the adzan", ja: "アザーンの言葉" },
        body: {
          id: "Adzan adalah panggilan untuk sholat berjamaah. Muadzin mengumandangkannya dengan suara yang jelas supaya semua orang tahu waktu sholat sudah masuk dan segera bersiap. Pada adzan Subuh ada tambahan kalimat \"ash-shalaatu khairum minan naum\", artinya sholat lebih baik daripada tidur.",
          en: "The adzan is the call to congregational prayer. The muadzin proclaims it in a clear voice so everyone knows the prayer time has come and gets ready. In the Fajr adzan there is an extra phrase, \"ash-shalaatu khairum minan naum\", meaning prayer is better than sleep.",
          ja: "アザーンは、集団礼拝への呼びかけです。ムアッズィンは、礼拝の時間が来たことをみんなが知って準備できるよう、はっきりした声で唱えます。ファジュルのアザーンには「アッサラートゥ・ハイルン・ミナン・ナウム」という言葉が加わります。礼拝は眠るより良い、という意味です。",
        },
        reading: {
          arabic: "اللهُ أَكْبَرُ اللهُ أَكْبَرُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللهُ، أَشْهَدُ أَنَّ مُحَمَّدًا رَسُوْلُ اللهِ، حَيَّ عَلَى الصَّلَاةِ، حَيَّ عَلَى الْفَلَاحِ، اللهُ أَكْبَرُ اللهُ أَكْبَرُ، لَا إِلَهَ إِلَّا اللهُ",
          latin: "Allaahu akbar, Allaahu akbar. Asyhadu allaa ilaaha illallaah. Asyhadu anna Muhammadar rasuulullaah. Hayya 'alash shalaah. Hayya 'alal falaah. Allaahu akbar, Allaahu akbar. Laa ilaaha illallaah.",
          meaning: {
            id: "Allah Maha Besar, Allah Maha Besar. Aku bersaksi tidak ada Tuhan selain Allah. Aku bersaksi Nabi Muhammad adalah utusan Allah. Marilah sholat. Marilah menuju kemenangan. Allah Maha Besar, Allah Maha Besar. Tidak ada Tuhan selain Allah.",
            en: "Allah is the Greatest, Allah is the Greatest. I testify there is no god but Allah. I testify Muhammad is Allah's messenger. Come to prayer. Come to success. Allah is the Greatest, Allah is the Greatest. There is no god but Allah.",
            ja: "アッラーは最も偉大です、アッラーは最も偉大です。アッラーのほかに神はないことを証言します。ムハンマドはアッラーの使者であることを証言します。礼拝に来なさい。成功に来なさい。アッラーは最も偉大です、アッラーは最も偉大です。アッラーのほかに神はありません。",
          },
        },
      },
      {
        title: { id: "Doa sesudah adzan", en: "Prayer after the adzan", ja: "アザーンのあとの祈り" },
        body: {
          id: "Setelah adzan selesai, kita membaca shalawat kepada Nabi Muhammad ﷺ, lalu membaca doa ini. Allah menjanjikan syafaat Nabi untuk orang yang membacanya dengan yakin.",
          en: "After the adzan ends, we send blessings upon Prophet Muhammad ﷺ, then read this prayer. Allah promises the Prophet's intercession for whoever reads it with certainty.",
          ja: "アザーンが終わったら、預言者ムハンマド ﷺ へ祝福を送り、この祈りを読みます。確信をもって読む人には、アッラーが預言者のとりなしを約束してくださいます。",
        },
        reading: {
          arabic: "اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيْلَةَ وَالْفَضِيْلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُوْدًا الَّذِيْ وَعَدْتَهُ",
          latin: "Allaahumma rabba haadzihid da'watit taammati wash shalaatil qaa'imah, aati Muhammadanil wasiilata wal fadhiilah, wab'atshu maqaamam mahmuudanil ladzii wa'adtah.",
          meaning: {
            id: "Ya Allah, Tuhan pemilik panggilan yang sempurna ini dan sholat yang ditegakkan, berikanlah kepada Nabi Muhammad wasilah dan keutamaan, dan bangkitkanlah beliau di tempat terpuji yang Engkau janjikan.",
            en: "O Allah, Lord of this perfect call and of the prayer about to be established, grant Muhammad the wasilah and excellence, and raise him to the praised station that You promised him.",
            ja: "アッラーよ、この完全な呼びかけと、これから行われる礼拝の主よ。ムハンマドにワスィーラと優れた地位を与え、お約束くださった称賛される位にお上げください。",
          },
        },
      },
      {
        title: { id: "Lafazh iqamah", en: "The words of the iqamah", ja: "イカーマの言葉" },
        body: {
          id: "Iqamah adalah panggilan kedua, tanda sholat berjamaah akan segera dimulai dan makmum merapikan barisan. Lafazhnya mirip adzan, ditambah kalimat \"qad qaamatish shalaah\" yang artinya sholat sudah ditegakkan.",
          en: "The iqamah is the second call, a sign that congregational prayer is about to begin and the followers should straighten the rows. Its words are similar to the adzan, with the added phrase \"qad qaamatish shalaah\", meaning the prayer has been established.",
          ja: "イカーマは二番目の呼びかけで、集団礼拝がもうすぐ始まり、列を整える合図です。言葉はアザーンに似ていて、「カド・カーマティッサラーフ」という言葉が加わります。礼拝が始まった、という意味です。",
        },
        reading: {
          arabic: "اللهُ أَكْبَرُ اللهُ أَكْبَرُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللهُ، أَشْهَدُ أَنَّ مُحَمَّدًا رَسُوْلُ اللهِ، حَيَّ عَلَى الصَّلَاةِ، حَيَّ عَلَى الْفَلَاحِ، قَدْ قَامَتِ الصَّلَاةُ قَدْ قَامَتِ الصَّلَاةُ، اللهُ أَكْبَرُ اللهُ أَكْبَرُ، لَا إِلَهَ إِلَّا اللهُ",
          latin: "Allaahu akbar, Allaahu akbar. Asyhadu allaa ilaaha illallaah. Asyhadu anna Muhammadar rasuulullaah. Hayya 'alash shalaah. Hayya 'alal falaah. Qad qaamatish shalaah, qad qaamatish shalaah. Allaahu akbar, Allaahu akbar. Laa ilaaha illallaah.",
          meaning: {
            id: "Allah Maha Besar, Allah Maha Besar. Aku bersaksi tidak ada Tuhan selain Allah. Aku bersaksi Nabi Muhammad adalah utusan Allah. Marilah sholat. Marilah menuju kemenangan. Sholat sudah ditegakkan, sholat sudah ditegakkan. Allah Maha Besar, Allah Maha Besar. Tidak ada Tuhan selain Allah.",
            en: "Allah is the Greatest, Allah is the Greatest. I testify there is no god but Allah. I testify Muhammad is Allah's messenger. Come to prayer. Come to success. The prayer has been established, the prayer has been established. Allah is the Greatest, Allah is the Greatest. There is no god but Allah.",
            ja: "アッラーは最も偉大です、アッラーは最も偉大です。アッラーのほかに神はないことを証言します。ムハンマドはアッラーの使者であることを証言します。礼拝に来なさい。成功に来なさい。礼拝が始まりました、礼拝が始まりました。アッラーは最も偉大です、アッラーは最も偉大です。アッラーのほかに神はありません。",
          },
        },
      },
      {
        title: { id: "Menjawab adzan dan iqamah", en: "Answering the adzan and iqamah", ja: "アザーンとイカーマに応えること" },
        body: {
          id: "Saat mendengar adzan, kita berhenti bicara dan menirukan kalimat muadzin pelan-pelan. Khusus pada kalimat \"hayya 'alash shalaah\" dan \"hayya 'alal falaah\", jawabannya adalah \"laa haula wa laa quwwata illaa billaah\", artinya tidak ada daya dan kekuatan kecuali dengan pertolongan Allah. Pada iqamah kalimat \"qad qaamatish shalaah\" dijawab \"aqaamahallaahu wa adaamahaa\".",
          en: "When we hear the adzan, we stop talking and quietly repeat the muadzin's phrases. For the phrases \"hayya 'alash shalaah\" and \"hayya 'alal falaah\", the answer is \"laa haula wa laa quwwata illaa billaah\", meaning there is no power or strength except with Allah's help. In the iqamah, the phrase \"qad qaamatish shalaah\" is answered with \"aqaamahallaahu wa adaamahaa\".",
          ja: "アザーンが聞こえたら、お話をやめて、ムアッズィンの言葉を静かに繰り返します。「ハイヤ・アラッサラーフ」と「ハイヤ・アラル・ファラーフ」のときは、「ラー・ハウラ・ワ・ラー・クッワタ・イッラー・ビッラー」と答えます。アッラーの助けなしには力はない、という意味です。イカーマの「カド・カーマティッサラーフ」には「アカーマハッラーフ・ワ・アダーマハー」と答えます。",
        },
      },
      {
        title: { id: "Syarat dan adab muadzin", en: "Requirements and manners of the muadzin", ja: "ムアッズィンの条件と作法" },
        body: {
          id: "Muadzin adalah orang yang mengumandangkan adzan. Ia harus muslim, laki-laki, berakal, dan tahu waktu sholat. Adabnya: suci dari hadats, menghadap kiblat, berdiri di tempat yang tinggi, suara jelas dan merdu, dan tidak terburu-buru. Muadzin mendapat pahala yang besar karena mengajak orang sholat.",
          en: "The muadzin is the person who proclaims the adzan. He must be a Muslim, male, of sound mind, and know the prayer times. His manners: be free of hadats, face the qibla, stand in a high place, use a clear and beautiful voice, and not rush. The muadzin receives a great reward for inviting people to prayer.",
          ja: "ムアッズィンとは、アザーンを唱える人です。ムスリムで、男性で、しっかりした心を持ち、礼拝の時間を知っていなければなりません。作法は、ハダスがないこと、キブラを向くこと、高い場所に立つこと、はっきりした美しい声で唱えること、急がないことです。ムアッズィンは、人々を礼拝に招くことで大きな報いを受けます。",
        },
      },
    ],
  },
  {
    icon: "🕌",
    title: { id: "Sholat Fardlu Lebih Lengkap", en: "The Obligatory Prayer in More Detail", ja: "義務の礼拝をもっと詳しく" },
    topics: [
      {
        title: { id: "Mengapa sholat itu wajib?", en: "Why is prayer obligatory?", ja: "なぜ礼拝は義務なの？" },
        body: {
          id: "Allah memerintahkan sholat dalam Al-Qur'an, dan perintah lima waktu diterima Nabi Muhammad ﷺ langsung dalam peristiwa Isra Mi'raj. Sholat adalah tiang agama dan amalan pertama yang dihisab pada hari kiamat. Sholat juga mencegah kita dari perbuatan keji dan mungkar, seperti diingatkan dalam surah Al-'Ankabut ayat 45.",
          en: "Allah commanded prayer in the Qur'an, and the command of the five daily prayers was received by Prophet Muhammad ﷺ directly during the Isra Mi'raj. Prayer is the pillar of the religion and the first deed to be judged on the Day of Resurrection. Prayer also keeps us away from shameful and evil deeds, as reminded in Surah Al-'Ankabut, verse 45.",
          ja: "アッラーはクルアーンで礼拝を命じられ、一日五回の礼拝の命令は、イスラー・ミウラージュのときに預言者ムハンマド ﷺ が直接受け取られました。礼拝は宗教の柱であり、復活の日に最初に判断される行いです。礼拝はまた、スーラ・アル・アンカブート45節に示されるように、恥ずべき行いや悪い行いからわたしたちを守ります。",
        },
      },
      {
        title: { id: "Syarat-syarat sholat", en: "Conditions of prayer", ja: "礼拝の条件" },
        body: {
          id: "Sebelum sholat, pastikan syaratnya lengkap: beragama Islam, sudah mumayyiz, suci dari hadats kecil dan besar, badan, pakaian, dan tempat sholat suci dari najis, menutup aurat, sudah masuk waktu sholat, menghadap kiblat, dan tahu bahwa sholat itu fardlu. Kalau belum masuk waktu, tunggu dulu ya, jangan sholat mendahului waktunya.",
          en: "Before praying, make sure the conditions are complete: being Muslim, being mumayyiz, being free of minor and major hadats, body, clothes, and prayer place being free of najis, covering the aurat, the prayer time having begun, facing the qibla, and knowing that the prayer is obligatory. If the time has not begun yet, wait first — do not pray ahead of its time.",
          ja: "礼拝の前に、条件がそろっているか確かめましょう。ムスリムであること、ムマイヤズであること、小さいハダスと大きいハダスがないこと、体・服・礼拝の場所にナジスがないこと、アウラを覆うこと、礼拝の時間が来ていること、キブラを向くこと、その礼拝が義務だと知っていることです。時間がまだ来ていなければ、まず待ちましょう。時間より前に礼拝してはいけません。",
        },
      },
      {
        title: { id: "Rukun-rukun sholat", en: "The pillars of prayer", ja: "礼拝の柱" },
        body: {
          id: "Rukun sholat adalah bagian pokok yang wajib ada di dalam sholat: niat, takbiratul ihram, berdiri bagi yang mampu, membaca Al-Fatihah, rukuk, i'tidal, sujud dua kali, duduk di antara dua sujud, tasyahud akhir, duduk tasyahud akhir, shalawat kepada Nabi, salam pertama, dan tertib. Semuanya dilakukan dengan tuma'ninah, yaitu tenang dan tidak terburu-buru.",
          en: "The pillars of prayer are the core parts that must be present in the prayer: intention, takbiratul ihram, standing for those who are able, reciting Al-Fatihah, bowing, i'tidal, prostrating twice, sitting between the two prostrations, the final tasyahud, sitting for the final tasyahud, blessings upon the Prophet, the first salam, and doing them in order. Everything is done with tuma'ninah: calmly, without rushing.",
          ja: "礼拝の柱とは、礼拝の中に必ずなければならない大切な部分です。意図、タクビーラトゥル・イフラーム、できる人は立つこと、アル・ファーティハを読むこと、おじぎ、イウティダール、二回ひれ伏すこと、二回のひれ伏しのあいだに座ること、最後のタシャッフド、最後のタシャッフドのために座ること、預言者への祝福、最初のサラーム、そして順番どおりに行うことです。すべてトゥマニーナ、つまり落ち着いて急がずに行います。",
        },
      },
      {
        title: { id: "Yang membatalkan sholat", en: "Things that invalidate prayer", ja: "礼拝を無効にするもの" },
        body: {
          id: "Sholat batal bila sengaja bicara di luar bacaan sholat, makan atau minum, bergerak besar tiga kali berturut-turut, aurat terbuka, berhadats, terkena najis, membelakangi kiblat, tertawa terbahak-bahak, atau berubah niat. Kalau tidak sengaja dan sedikit, misalnya batuk atau bersin, sholat tetap sah.",
          en: "Prayer is invalidated by deliberately speaking outside the prayer's recitations, eating or drinking, making three large movements in a row, the aurat becoming uncovered, hadats occurring, being touched by najis, turning away from the qibla, laughing out loud, or changing the intention. If something small happens unintentionally, such as coughing or sneezing, the prayer remains valid.",
          ja: "礼拝は、礼拝の言葉以外をわざと話すこと、食べたり飲んだりすること、大きな動きを三回つづけてすること、アウラが開くこと、ハダスが起きること、ナジスが付くこと、キブラに背を向けること、大声で笑うこと、意図を変えることで無効になります。咳やくしゃみのように、わざとでなく小さなことなら、礼拝は有効なままです。",
        },
      },
      {
        title: { id: "Sunnah-sunnah dalam sholat", en: "Sunnah acts within prayer", ja: "礼拝の中のスンナ" },
        body: {
          id: "Sunnah dalam sholat membuat sholat kita lebih sempurna: mengangkat tangan saat takbir, bersedekap, membaca doa iftitah, membaca ta'awudz, mengucapkan amin, membaca surah setelah Al-Fatihah, takbir setiap berpindah gerakan, membaca sami'allahu liman hamidah, duduk iftirasy dan tawarruk, serta salam yang kedua. Ditinggalkan tidak membatalkan sholat, tetapi sayang kalau dilewatkan.",
          en: "Sunnah acts within prayer make our prayer more complete: raising the hands at takbir, folding the arms, reading the opening prayer (iftitah), reading ta'awudz, saying amin, reading a surah after Al-Fatihah, saying takbir when moving between positions, saying sami'allahu liman hamidah, sitting in iftirasy and tawarruk, and the second salam. Leaving them does not invalidate the prayer, but it would be a pity to miss them.",
          ja: "礼拝の中のスンナは、礼拝をより完全なものにします。タクビールで手を上げること、腕を組むこと、始まりの祈り（イフティターフ）を読むこと、タアッウズを読むこと、アーミーンと言うこと、アル・ファーティハのあとにスーラを読むこと、動きが変わるたびにタクビールを言うこと、サミアッラーフ・リマン・ハミダと言うこと、イフティラーシュとタワッルクで座ること、二回目のサラームなどです。しなくても礼拝は無効になりませんが、逃すのはもったいないです。",
        },
      },
      {
        title: { id: "Makruh dalam sholat", en: "Disliked acts in prayer", ja: "礼拝で好ましくないこと" },
        body: {
          id: "Makruh adalah perbuatan yang lebih baik ditinggalkan saat sholat, misalnya menoleh tanpa keperluan, bermain-main dengan pakaian atau rambut, menguap tanpa menutup mulut, sholat sambil menahan buang air, dan sholat saat makanan sudah siap sedangkan kita sangat lapar. Sholatnya tetap sah, tetapi pahalanya berkurang.",
          en: "Makruh acts are things better left during prayer, such as looking around without need, fiddling with clothes or hair, yawning without covering the mouth, praying while holding back the need for the toilet, and praying when food is ready while very hungry. The prayer remains valid, but its reward is reduced.",
          ja: "マクルーフとは、礼拝のときにしないほうが良いことです。用もなくあたりを見回すこと、服や髪をいじること、口を覆わずにあくびをすること、トイレを我慢しながら礼拝すること、とてもお腹がすいていて食事が用意できているときに礼拝することなどです。礼拝は有効なままですが、報いは減ってしまいます。",
        },
      },
      {
        title: { id: "Perbedaan laki-laki dan perempuan dalam sholat", en: "Differences between men and women in prayer", ja: "礼拝における男性と女性の違い" },
        body: {
          id: "Gerakan sholat laki-laki dan perempuan pada dasarnya sama. Bedanya antara lain: aurat laki-laki dari pusar sampai lutut, sedangkan perempuan seluruh tubuh kecuali wajah dan telapak tangan. Laki-laki disunnahkan adzan dan iqamah serta mengeraskan bacaan pada sholat tertentu, perempuan merendahkan suara bila ada laki-laki bukan mahram. Dalam berjamaah, saf laki-laki di depan dan saf perempuan di belakang.",
          en: "The movements of prayer for men and women are basically the same. The differences include: a man's aurat is from the navel to the knees, while a woman's is her whole body except the face and palms. Men are recommended to call the adzan and iqamah and to recite aloud in certain prayers; women lower their voices when non-mahram men are present. In congregation, the men's rows are in front and the women's rows behind.",
          ja: "男性と女性の礼拝の動きは、基本的に同じです。違いには次のようなものがあります。男性のアウラはへそからひざまで、女性のアウラは顔と手のひら以外の体全体です。男性はアザーンとイカーマを唱え、特定の礼拝で声に出して読むことが推奨され、女性はマフラムでない男性がいるときは声を低くします。集団礼拝では、男性の列が前、女性の列が後ろです。",
        },
      },
      {
        title: { id: "Niat sholat fardlu", en: "Intention for the obligatory prayer", ja: "義務の礼拝の意図" },
        body: {
          id: "Niat tempatnya di dalam hati, dilakukan bersamaan dengan takbiratul ihram. Kita menentukan sholat apa yang dikerjakan, fardlu atau sunnah, dan menjadi imam atau makmum bila berjamaah. Mengucapkan lafazh niat dengan lisan hukumnya sunnah untuk membantu hati. Contoh lafazh niat sholat Subuh ada di bawah ini; untuk sholat lain, tinggal ganti nama sholat dan jumlah rakaatnya.",
          en: "The intention is in the heart, made together with the takbiratul ihram. We specify which prayer we are doing, obligatory or sunnah, and whether we are imam or follower in congregation. Saying the words of intention aloud is sunnah, to help the heart. An example of the words for the Fajr prayer is below; for other prayers, just change the prayer's name and number of rak'ah.",
          ja: "意図は心の中にあり、タクビーラトゥル・イフラームといっしょに行います。どの礼拝をするのか、義務かスンナか、集団礼拝ではイマームか従う人かを決めます。意図の言葉を声に出すことは、心を助けるためのスンナです。ファジュルの礼拝の言葉の例が下にあります。他の礼拝では、礼拝の名前とラカアの数を変えるだけです。",
        },
        reading: {
          arabic: "أُصَلِّيْ فَرْضَ الصُّبْحِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى",
          latin: "Ushallii fardhash shubhi rak'ataini mustaqbilal qiblati adaa'an lillaahi ta'aalaa.",
          meaning: {
            id: "Aku niat sholat fardlu Subuh dua rakaat menghadap kiblat, tunai karena Allah Ta'ala.",
            en: "I intend to pray the obligatory Fajr prayer, two rak'ah, facing the qibla, in its time, for Allah the Exalted.",
            ja: "キブラを向いて、時間内に、至高のアッラーのために、義務のファジュルの礼拝を二ラカア行う意図をします。",
          },
        },
      },
      {
        title: { id: "Doa iftitah", en: "The opening prayer (iftitah)", ja: "始まりの祈り（イフティターフ）" },
        body: {
          id: "Setelah takbiratul ihram, kita membaca doa iftitah dengan pelan sebelum Al-Fatihah. Doa ini mengingatkan kita bahwa sholat, ibadah, hidup, dan mati kita semuanya untuk Allah, Tuhan semesta alam.",
          en: "After the takbiratul ihram, we quietly read the opening prayer before Al-Fatihah. This prayer reminds us that our prayer, worship, life, and death are all for Allah, Lord of the worlds.",
          ja: "タクビーラトゥル・イフラームのあと、アル・ファーティハの前に、始まりの祈りを静かに読みます。この祈りは、わたしたちの礼拝、信仰、命、死のすべてが、世界の主であるアッラーのためであることを思い出させてくれます。",
        },
        reading: {
          arabic: "اللهُ أَكْبَرُ كَبِيْرًا وَالْحَمْدُ لِلَّهِ كَثِيْرًا وَسُبْحَانَ اللهِ بُكْرَةً وَأَصِيْلًا، إِنِّيْ وَجَّهْتُ وَجْهِيَ لِلَّذِيْ فَطَرَ السَّمَاوَاتِ وَالْأَرْضَ حَنِيْفًا مُسْلِمًا وَمَا أَنَا مِنَ الْمُشْرِكِيْنَ، إِنَّ صَلَاتِيْ وَنُسُكِيْ وَمَحْيَايَ وَمَمَاتِيْ لِلَّهِ رَبِّ الْعَالَمِيْنَ، لَا شَرِيْكَ لَهُ وَبِذَلِكَ أُمِرْتُ وَأَنَا مِنَ الْمُسْلِمِيْنَ",
          latin: "Allaahu akbaru kabiiraa, wal hamdu lillaahi katsiiraa, wa subhaanallaahi bukrataw wa ashiilaa. Innii wajjahtu wajhiya lilladzii fatharas samaawaati wal ardha haniifam muslimaw wa maa ana minal musyrikiin. Inna shalaatii wa nusukii wa mahyaaya wa mamaatii lillaahi rabbil 'aalamiin. Laa syariika lahuu wa bidzaalika umirtu wa ana minal muslimiin.",
          meaning: {
            id: "Allah Maha Besar sebesar-besarnya, segala puji bagi Allah sebanyak-banyaknya, Maha Suci Allah di waktu pagi dan petang. Sesungguhnya aku hadapkan wajahku kepada Dzat yang menciptakan langit dan bumi, dengan lurus dan berserah diri, dan aku bukan termasuk orang musyrik. Sesungguhnya sholatku, ibadahku, hidupku, dan matiku hanya untuk Allah, Tuhan semesta alam. Tidak ada sekutu bagi-Nya, dan dengan itulah aku diperintahkan, dan aku termasuk orang muslim.",
            en: "Allah is Most Great, greatly; all praise belongs to Allah, abundantly; glory be to Allah morning and evening. Truly I turn my face to the One who created the heavens and the earth, upright and submitting, and I am not among the polytheists. Truly my prayer, my worship, my life, and my death are for Allah, Lord of the worlds. He has no partner; with that I was commanded, and I am among the Muslims.",
            ja: "アッラーは最も偉大です。すべての賛美はアッラーに、たくさんあります。朝も夕もアッラーに栄光あれ。本当にわたしは、天と地をおつくりになったお方に顔を向け、まっすぐに身をゆだねます。わたしは多神教徒ではありません。本当にわたしの礼拝、信仰、命、死は、世界の主であるアッラーのためです。アッラーに並ぶものはなく、そう命じられ、わたしはムスリムの一人です。",
          },
        },
      },
      {
        title: { id: "Doa qunut", en: "The qunut prayer", ja: "クヌートの祈り" },
        body: {
          id: "Dalam madzhab kita, doa qunut dibaca pada i'tidal rakaat kedua sholat Subuh, sambil mengangkat kedua tangan. Qunut juga dibaca pada sholat witir di paruh akhir Ramadhan, dan qunut nazilah saat umat Islam tertimpa musibah besar. Isinya permohonan petunjuk, kesehatan, dan perlindungan kepada Allah.",
          en: "In our madhab, the qunut prayer is read during the i'tidal of the second rak'ah of Fajr, while raising both hands. Qunut is also read in the witir prayer in the second half of Ramadhan, and qunut nazilah when Muslims face a great calamity. Its content is asking Allah for guidance, health, and protection.",
          ja: "わたしたちのマズハブでは、クヌートの祈りはファジュルの二ラカア目のイウティダールのときに、両手を上げながら読みます。クヌートはラマダーンの後半のウィトルの礼拝でも読み、ムスリムが大きな災いに遭ったときはクヌート・ナーズィラを読みます。内容は、アッラーに導きと健康と守りをお願いすることです。",
        },
        reading: {
          arabic: "اللَّهُمَّ اهْدِنِيْ فِيْمَنْ هَدَيْتَ، وَعَافِنِيْ فِيْمَنْ عَافَيْتَ، وَتَوَلَّنِيْ فِيْمَنْ تَوَلَّيْتَ، وَبَارِكْ لِيْ فِيْمَا أَعْطَيْتَ، وَقِنِيْ شَرَّ مَا قَضَيْتَ، فَإِنَّكَ تَقْضِيْ وَلَا يُقْضَى عَلَيْكَ، وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ، وَلَا يَعِزُّ مَنْ عَادَيْتَ، تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ",
          latin: "Allaahummahdinii fiiman hadait, wa 'aafinii fiiman 'aafait, wa tawallanii fiiman tawallait, wa baarik lii fiimaa a'thait, wa qinii syarra maa qadhait, fa innaka taqdhi wa laa yuqdhaa 'alaik, wa innahuu laa yadzillu man waalait, wa laa ya'izzu man 'aadait, tabaarakta rabbanaa wa ta'aalait.",
          meaning: {
            id: "Ya Allah, berilah aku petunjuk bersama orang-orang yang Engkau beri petunjuk, sehatkanlah aku bersama orang-orang yang Engkau sehatkan, peliharalah aku bersama orang-orang yang Engkau pelihara, berkahilah untukku apa yang Engkau berikan, dan lindungilah aku dari keburukan ketetapan-Mu. Sesungguhnya Engkau yang menetapkan dan tidak ditetapkan atas-Mu. Orang yang Engkau kasihi tidak akan hina, dan orang yang Engkau musuhi tidak akan mulia. Maha Berkah Engkau, ya Tuhan kami, dan Maha Tinggi Engkau.",
            en: "O Allah, guide me among those You have guided, grant me health among those You have granted health, take care of me among those You have taken care of, bless for me what You have given, and protect me from the evil of what You have decreed. Truly You decree and none decrees over You. Whoever You befriend is never humiliated, and whoever You oppose is never honoured. Blessed are You, our Lord, and Exalted are You.",
            ja: "アッラーよ、あなたが導かれた人々の中でわたしを導き、健康を与えられた人々の中でわたしに健康を与え、守られた人々の中でわたしを守り、与えてくださったものを祝福し、定められたことの悪からわたしをお守りください。本当に、定めるのはあなたで、あなたに対して定めるものはいません。あなたが味方する人は決して辱められず、あなたが敵対する人は決して栄えません。わたしたちの主よ、あなたは祝福され、高くおられます。",
          },
        },
      },
      {
        title: { id: "Dzikir dan doa sesudah sholat", en: "Remembrance and prayer after prayer", ja: "礼拝のあとのズィクルと祈り" },
        body: {
          id: "Sesudah salam, jangan langsung pergi. Duduk sebentar untuk berdzikir: istighfar tiga kali, lalu Subhanallah, Alhamdulillah, dan Allahu Akbar masing-masing 33 kali, membaca ayat Kursi, kemudian berdoa dengan mengangkat tangan. Waktu sesudah sholat fardlu adalah waktu yang baik untuk berdoa.",
          en: "After the salam, do not leave right away. Sit a while for remembrance: istighfar three times, then Subhanallah, Alhamdulillah, and Allahu Akbar 33 times each, read Ayat al-Kursi, then pray while raising the hands. The time after the obligatory prayer is a good time to make du'a.",
          ja: "サラームのあと、すぐに立たないでください。少し座ってズィクルをしましょう。イスティグファールを三回、それからスブハーナッラー、アルハムドゥリッラー、アッラーフ・アクバルをそれぞれ33回、アーヤトゥル・クルシーを読み、手を上げて祈ります。義務の礼拝のあとは、祈るのに良い時間です。",
        },
        reading: {
          arabic: "أَسْتَغْفِرُ اللهَ الْعَظِيْمَ الَّذِيْ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّوْمُ وَأَتُوْبُ إِلَيْهِ",
          latin: "Astaghfirullaahal 'azhiim, alladzii laa ilaaha illaa huwal hayyul qayyuum, wa atuubu ilaih.",
          meaning: {
            id: "Aku memohon ampun kepada Allah Yang Maha Agung, yang tidak ada Tuhan selain Dia, Yang Maha Hidup dan Maha Berdiri Sendiri, dan aku bertaubat kepada-Nya.",
            en: "I seek forgiveness from Allah the Most Great, besides whom there is no god, the Ever-Living, the Sustainer, and I repent to Him.",
            ja: "最も偉大なアッラーにゆるしを求めます。アッラーのほかに神はなく、永遠に生き、すべてを支えるお方です。そしてアッラーに悔い改めます。",
          },
        },
      },
      {
        title: { id: "Waktu yang dilarang untuk sholat", en: "Times when prayer is prohibited", ja: "礼拝が禁じられる時間" },
        body: {
          id: "Ada waktu-waktu yang dilarang untuk sholat sunnah tanpa sebab: setelah sholat Subuh sampai matahari terbit dan naik, saat matahari tepat di tengah langit, dan setelah sholat Ashar sampai matahari terbenam. Sholat yang ada sebabnya, misalnya tahiyyatul masjid atau sholat jenazah, tetap boleh dikerjakan.",
          en: "There are times when sunnah prayer without a cause is prohibited: after Fajr until the sun rises and climbs, when the sun is exactly in the middle of the sky, and after Asr until sunset. Prayers that have a cause, such as tahiyyatul masjid or the funeral prayer, may still be performed.",
          ja: "理由のないスンナの礼拝が禁じられる時間があります。ファジュルのあとから太陽が昇って高くなるまで、太陽がちょうど空の真ん中にあるとき、アスルのあとから日没までです。タヒーヤトゥル・マスジドや葬儀の礼拝のように理由のある礼拝は、行っても大丈夫です。",
        },
      },
    ],
  },
  {
    icon: "🧭",
    title: { id: "Sholat Khusus", en: "Special Prayers", ja: "特別な礼拝" },
    topics: [
      {
        title: { id: "Sholat berjamaah", en: "Congregational prayer", ja: "集団礼拝" },
        body: {
          id: "Sholat berjamaah dipimpin imam dan diikuti makmum, pahalanya 27 derajat lebih utama daripada sholat sendirian. Makmum mengikuti gerakan imam, tidak mendahului dan tidak terlalu tertinggal. Kalau datang terlambat (masbuq), ikuti imam sampai salam, lalu berdiri menambah rakaat yang tertinggal.",
          en: "Congregational prayer is led by an imam and followed by the followers; its reward is 27 degrees greater than praying alone. Followers follow the imam's movements, neither going ahead nor lagging far behind. If you arrive late (masbuq), follow the imam until the salam, then stand to add the rak'ah you missed.",
          ja: "集団礼拝はイマームが導き、従う人々がついていきます。その報いは一人で礼拝するより27段階すぐれています。従う人はイマームの動きに合わせ、先に行ったり大きく遅れたりしません。遅れて来たら（マスブーク）、サラームまでイマームにしたがい、そのあと立って、逃したラカアを足します。",
        },
      },
      {
        title: { id: "Sholat Jum'ah", en: "Friday prayer (Jum'ah)", ja: "金曜礼拝（ジュムア）" },
        body: {
          id: "Sholat Jum'ah wajib bagi laki-laki muslim yang mukim, sehat, dan sudah baligh, dikerjakan berjamaah di masjid pada waktu Dzuhur. Sebelum sholat ada dua khutbah yang didengarkan dengan tenang, lalu sholat dua rakaat. Sunnahnya mandi, memakai pakaian terbaik, memakai wewangian, dan datang lebih awal.",
          en: "Friday prayer is obligatory for Muslim men who are resident, healthy, and have reached puberty, performed in congregation at the mosque at Dhuhr time. Before the prayer there are two sermons (khutbah) listened to quietly, then a two-rak'ah prayer. Its sunnah acts include bathing, wearing the best clothes, wearing fragrance, and coming early.",
          ja: "金曜礼拝は、定住していて健康で大人になったムスリム男性に義務で、ズフルの時間にモスクで集団で行います。礼拝の前に二つの説教（フトバ）を静かに聞き、それから二ラカアの礼拝をします。スンナには、沐浴すること、いちばん良い服を着ること、香りをつけること、早く来ることがあります。",
        },
      },
      {
        title: { id: "Sholat qashar dan jama' (untuk musafir)", en: "Shortening and combining prayers (for travellers)", ja: "短縮と合体（旅人のために）" },
        body: {
          id: "Orang yang bepergian jauh, kira-kira 82 kilometer atau lebih, mendapat keringanan dari Allah. Sholat empat rakaat boleh diqashar menjadi dua rakaat. Sholat Dzuhur dengan Ashar, dan Maghrib dengan Isya, boleh dijama', yaitu dikerjakan dalam satu waktu, baik di awal (taqdim) maupun di akhir (ta'khir). Ini tanda Allah sayang kepada hamba-Nya yang sedang safar.",
          en: "Someone travelling far, about 82 kilometres or more, receives an ease from Allah. A four-rak'ah prayer may be shortened (qashar) to two rak'ah. Dhuhr with Asr, and Maghrib with Isha, may be combined (jama'), performed in one time, either earlier (taqdim) or later (ta'khir). This is a sign of Allah's love for His servant who is travelling.",
          ja: "およそ82キロメートル以上遠くへ旅する人は、アッラーから楽な方法を受けます。四ラカアの礼拝は二ラカアに短縮（カスル）できます。ズフルとアスル、マグリブとイシャーは、一つの時間に合わせて（ジャムウ）行うことができ、早い時間（タクディーム）でも遅い時間（タアヒール）でも大丈夫です。これは、旅をしている僕へのアッラーの愛のしるしです。",
        },
      },
      {
        title: { id: "Sujud sahwi (karena lupa)", en: "Prostration of forgetfulness (sujud sahwi)", ja: "忘れのためのひれ伏し（スジュード・サフウィー）" },
        body: {
          id: "Kalau lupa bagian sunnah yang penting, misalnya tasyahud awal atau qunut, atau ragu jumlah rakaat, kita melakukan sujud sahwi: dua kali sujud sebelum salam, dengan bacaan sujud seperti biasa. Kalau ragu sudah berapa rakaat, ambil jumlah yang paling yakin, yaitu yang lebih sedikit, lalu tambah rakaatnya dan sujud sahwi. Allah Maha Pengampun untuk orang yang lupa.",
          en: "If we forget an important sunnah part, such as the first tasyahud or qunut, or doubt the number of rak'ah, we perform sujud sahwi: two prostrations before the salam, with the usual prostration recitation. If unsure how many rak'ah have been done, take the number we are most certain of, the smaller one, then add the rak'ah and do sujud sahwi. Allah is Most Forgiving toward those who forget.",
          ja: "最初のタシャッフドやクヌートのような大切なスンナを忘れたり、ラカアの数に迷ったりしたら、スジュード・サフウィーを行います。サラームの前に、いつもの言葉で二回ひれ伏すことです。何ラカアしたか分からないときは、確かなほう、つまり少ない数を取って、ラカアを足し、スジュード・サフウィーをします。アッラーは忘れる人をよくゆるしてくださいます。",
        },
      },
      {
        title: { id: "Sholat bagi orang yang sakit", en: "Prayer for someone who is sick", ja: "病気の人の礼拝" },
        body: {
          id: "Sholat tetap dikerjakan walaupun sakit, semampunya. Kalau tidak kuat berdiri, sholat sambil duduk. Kalau tidak kuat duduk, berbaring miring menghadap kiblat. Kalau itu pun tidak bisa, cukup dengan isyarat kepala, dan kalau tidak bisa juga, cukup di dalam hati. Allah tidak membebani hamba-Nya melebihi kemampuannya.",
          en: "Prayer is still performed even when sick, as much as one is able. If standing is too hard, pray sitting. If sitting is too hard, lie on the side facing the qibla. If even that is not possible, gestures of the head are enough, and if that too is impossible, it is enough in the heart. Allah does not burden His servant beyond their ability.",
          ja: "病気でも、できる範囲で礼拝を行います。立つことが難しければ、座って礼拝します。座ることも難しければ、キブラを向いて横になります。それもできなければ、頭の合図で十分で、それもできなければ、心の中だけで十分です。アッラーは、僕にできる以上の負担をかけません。",
        },
      },
      {
        title: { id: "Sholat jenazah", en: "Funeral prayer (jenazah)", ja: "葬儀の礼拝（ジャナーザ）" },
        body: {
          id: "Kalau ada muslim yang meninggal, kita mendoakannya dengan sholat jenazah. Hukumnya fardlu kifayah: kalau sebagian muslim sudah melakukannya, yang lain tidak berdosa. Sholat jenazah ada empat takbir, tanpa rukuk dan sujud; di dalamnya kita membaca Al-Fatihah, shalawat, dan doa memohonkan ampun serta rahmat untuk orang yang meninggal. Ini cara kita menyayangi saudara kita sampai akhir.",
          en: "When a Muslim passes away, we pray for them with the funeral prayer. Its ruling is fardlu kifayah: if some Muslims have performed it, the others are not sinful. The funeral prayer has four takbir, without bowing or prostrating; in it we read Al-Fatihah, blessings, and prayers asking forgiveness and mercy for the deceased. This is how we show love to our brother or sister until the end.",
          ja: "ムスリムが亡くなったら、葬儀の礼拝でその人のために祈ります。その決まりはファルドゥ・キファーヤです。一部のムスリムが行えば、他の人は罪になりません。葬儀の礼拝には四回のタクビールがあり、おじぎやひれ伏しはありません。その中でアル・ファーティハ、祝福、亡くなった人のゆるしと慈悲をお願いする祈りを読みます。これは、最後まで兄弟姉妹を大切にする方法です。",
        },
      },
      {
        title: { id: "Sholat ghaib", en: "Prayer for the absent deceased (ghaib)", ja: "不在の故人のための礼拝（ガーイブ）" },
        body: {
          id: "Sholat ghaib adalah sholat jenazah untuk orang yang meninggal di tempat jauh dan jenazahnya tidak ada di hadapan kita. Caranya sama seperti sholat jenazah biasa. Nabi Muhammad ﷺ pernah menyalatkan Raja Najasyi yang meninggal di negeri yang jauh.",
          en: "Sholat ghaib is the funeral prayer for someone who died in a faraway place and whose body is not present with us. Its way is the same as the ordinary funeral prayer. Prophet Muhammad ﷺ once prayed for King Najasyi, who died in a distant land.",
          ja: "シャラート・ガーイブとは、遠い場所で亡くなり、遺体が目の前にない人のための葬儀の礼拝です。やり方は普通の葬儀の礼拝と同じです。預言者ムハンマド ﷺ は、遠い国で亡くなったナジャーシー王のために礼拝されたことがあります。",
        },
      },
    ],
  },
  {
    icon: "🌙",
    title: { id: "Sholat-Sholat Sunnah", en: "Sunnah Prayers", ja: "スンナの礼拝" },
    topics: [
      {
        title: { id: "Sholat rawatib", en: "Rawatib prayers", ja: "ラワーティブの礼拝" },
        body: {
          id: "Rawatib adalah sholat sunnah yang mengiringi sholat fardlu, sebelum (qabliyah) atau sesudahnya (ba'diyah). Yang paling ditekankan ada sepuluh rakaat: dua sebelum Subuh, dua sebelum dan dua sesudah Dzuhur, dua sesudah Maghrib, dan dua sesudah Isya. Siapa yang menjaganya, Allah bangunkan rumah di surga.",
          en: "Rawatib are sunnah prayers accompanying the obligatory prayers, before them (qabliyah) or after them (ba'diyah). The most emphasized are ten rak'ah: two before Fajr, two before and two after Dhuhr, two after Maghrib, and two after Isha. Whoever maintains them, Allah builds a house for them in Paradise.",
          ja: "ラワーティブとは、義務の礼拝に付き添うスンナの礼拝で、前（カブリーヤ）または後（バアディーヤ）に行います。特に大切なのは十ラカアです。ファジュルの前に二つ、ズフルの前後に二つずつ、マグリブのあとに二つ、イシャーのあとに二つです。これを守る人には、アッラーが天国に家を建ててくださいます。",
        },
      },
      {
        title: { id: "Sholat sunnah wudlu", en: "Sunnah prayer after wudu", ja: "ウドゥーのあとのスンナ礼拝" },
        body: {
          id: "Setelah selesai wudu, disunnahkan sholat dua rakaat. Nabi Muhammad ﷺ bersabda, siapa yang berwudu dengan sempurna lalu sholat dua rakaat dengan khusyuk, dosa-dosanya yang telah lalu diampuni. Ini cara bersyukur atas nikmat bersuci.",
          en: "After finishing wudu, it is recommended to pray two rak'ah. Prophet Muhammad ﷺ said that whoever performs wudu perfectly then prays two rak'ah with focus, their past sins are forgiven. This is a way of thanking Allah for the blessing of purification.",
          ja: "ウドゥーが終わったら、二ラカアの礼拝をすることが推奨されます。預言者ムハンマド ﷺ は、完全にウドゥーをして、心を落ち着けて二ラカア礼拝する人は、過去の罪がゆるされると言われました。これは、清める恵みに感謝する方法です。",
        },
      },
      {
        title: { id: "Sholat dhuha", en: "Dhuha prayer", ja: "ドゥハーの礼拝" },
        body: {
          id: "Sholat dhuha dikerjakan di pagi hari setelah matahari naik, sampai sebelum waktu Dzuhur. Jumlahnya paling sedikit dua rakaat, boleh empat, enam, atau delapan. Sholat dhuha adalah sedekah untuk semua persendian tubuh kita dan pintu rezeki dari Allah.",
          en: "The dhuha prayer is performed in the morning after the sun has risen, until before Dhuhr time. It is at least two rak'ah, and may be four, six, or eight. Dhuha prayer is charity for all the joints of our body and a door of sustenance from Allah.",
          ja: "ドゥハーの礼拝は、太陽が昇ったあとの朝から、ズフルの時間の前までに行います。少なくとも二ラカアで、四つ、六つ、八つでも大丈夫です。ドゥハーの礼拝は、体のすべての関節のための施しであり、アッラーからの糧の扉です。",
        },
      },
      {
        title: { id: "Sholat tahiyyatul masjid", en: "Tahiyyatul masjid prayer", ja: "タヒーヤトゥル・マスジドの礼拝" },
        body: {
          id: "Kalau masuk masjid, sebelum duduk disunnahkan sholat dua rakaat sebagai penghormatan kepada masjid, rumah Allah. Kalau langsung ikut sholat berjamaah, sholat fardlu itu sudah menggantikannya. Masuk masjid dengan kaki kanan dan membaca doa masuk masjid ya.",
          en: "When entering a mosque, before sitting it is recommended to pray two rak'ah as a greeting to the mosque, the house of Allah. If you join the congregational prayer right away, that obligatory prayer already replaces it. Enter the mosque with the right foot and read the prayer for entering the mosque.",
          ja: "モスクに入ったら、座る前に、アッラーの家であるモスクへの挨拶として二ラカアの礼拝をすることが推奨されます。すぐに集団礼拝に参加するなら、その義務の礼拝が代わりになります。右足からモスクに入り、モスクに入る祈りを読みましょう。",
        },
      },
      {
        title: { id: "Sholat tahajjud", en: "Tahajjud prayer", ja: "タハッジュドの礼拝" },
        body: {
          id: "Tahajjud adalah sholat sunnah di malam hari setelah bangun tidur, paling baik di sepertiga malam terakhir. Jumlahnya dua rakaat-dua rakaat, ditutup dengan witir. Pada waktu itu Allah mengabulkan doa orang yang memohon, jadi berdoalah yang banyak.",
          en: "Tahajjud is a sunnah prayer at night after waking from sleep, best in the last third of the night. It is prayed two rak'ah at a time, closed with witir. At that time Allah answers the prayer of whoever asks, so pray a lot.",
          ja: "タハッジュドとは、眠りから起きたあとの夜のスンナ礼拝で、夜の最後の三分の一が最も良いです。二ラカアずつ行い、ウィトルで終えます。その時間、アッラーはお願いする人の祈りに応えてくださるので、たくさん祈りましょう。",
        },
      },
      {
        title: { id: "Sholat istikharah", en: "Istikharah prayer", ja: "イスティハーラの礼拝" },
        body: {
          id: "Kalau bingung memilih antara dua hal yang baik, kita sholat istikharah dua rakaat lalu berdoa memohon petunjuk Allah. Setelah itu hati kita akan diarahkan kepada pilihan yang terbaik. Istikharah mengajarkan kita menyerahkan keputusan kepada Allah yang Maha Tahu.",
          en: "When confused about choosing between two good things, we pray istikharah, two rak'ah, then ask Allah for guidance. After that, our heart will be directed to the best choice. Istikharah teaches us to leave decisions to Allah, who knows everything.",
          ja: "二つの良いことのどちらを選ぶか迷ったら、イスティハーラの礼拝を二ラカア行い、アッラーに導きをお願いします。そのあと、心は最も良い選択へ導かれます。イスティハーラは、すべてをご存じのアッラーに決定をゆだねることを教えてくれます。",
        },
      },
      {
        title: { id: "Sholat sunnah mutlak", en: "Unrestricted sunnah prayer (mutlak)", ja: "制限のないスンナ礼拝（ムトラク）" },
        body: {
          id: "Sholat sunnah mutlak adalah sholat sunnah tanpa sebab dan waktu khusus, boleh dikerjakan kapan saja kecuali pada waktu yang dilarang. Jumlahnya dua rakaat-dua rakaat. Ini kesempatan menambah bekal pahala kapan pun hati sedang ingin dekat dengan Allah.",
          en: "Unrestricted sunnah prayer is a sunnah prayer without a specific cause or time; it may be performed anytime except at prohibited times. It is prayed two rak'ah at a time. It is a chance to add to our store of reward whenever the heart longs to be close to Allah.",
          ja: "制限のないスンナ礼拝とは、特別な理由や時間のないスンナ礼拝で、禁じられた時間以外はいつでも行えます。二ラカアずつ行います。心がアッラーに近づきたいと願うときいつでも、報いの蓄えを増やす機会です。",
        },
      },
      {
        title: { id: "Sholat awwabin", en: "Awwabin prayer", ja: "アッワービーンの礼拝" },
        body: {
          id: "Sholat awwabin dikerjakan antara Maghrib dan Isya, biasanya enam rakaat dengan salam setiap dua rakaat. Awwabin artinya orang-orang yang banyak kembali kepada Allah. Waktu antara Maghrib dan Isya memang baik dipakai untuk ibadah, bukan bermain yang sia-sia.",
          en: "The awwabin prayer is performed between Maghrib and Isha, usually six rak'ah with salam every two rak'ah. Awwabin means people who return to Allah often. The time between Maghrib and Isha is indeed good for worship, not for useless play.",
          ja: "アッワービーンの礼拝はマグリブとイシャーのあいだに行い、普通は二ラカアごとにサラームをして六ラカアです。アッワービーンとは、アッラーによく戻る人々という意味です。マグリブとイシャーのあいだの時間は、無駄な遊びではなく、信仰に使うのが良い時間です。",
        },
      },
      {
        title: { id: "Sholat tasbih", en: "Tasbih prayer", ja: "タスビーフの礼拝" },
        body: {
          id: "Sholat tasbih ada empat rakaat. Di setiap rakaat dibaca tasbih \"subhanallah wal hamdulillah wa laa ilaaha illallaah wallaahu akbar\" sebanyak 75 kali yang tersebar pada gerakan sholat, jadi seluruhnya 300 kali. Sholat ini agak panjang, jadi anak-anak boleh mempelajarinya bersama Ayah dan Bunda pelan-pelan.",
          en: "The tasbih prayer has four rak'ah. In each rak'ah, the tasbih \"subhanallah wal hamdulillah wa laa ilaaha illallaah wallaahu akbar\" is read 75 times spread across the prayer's movements, making 300 in total. This prayer is rather long, so children may learn it slowly together with Mom and Dad.",
          ja: "タスビーフの礼拝は四ラカアです。各ラカアで、礼拝の動きの中に分けて「スブハーナッラー・ワルハムドゥリッラー・ワ・ラー・イラーハ・イッラッラー・ワッラーフ・アクバル」というタスビーフを75回読み、全部で300回になります。この礼拝は少し長いので、子どもはお父さんとお母さんといっしょにゆっくり学ぶと良いです。",
        },
      },
      {
        title: { id: "Sholat taubah", en: "Taubah (repentance) prayer", ja: "タウバ（悔い改め）の礼拝" },
        body: {
          id: "Kalau kita berbuat salah dan menyesal, kita berwudu lalu sholat dua rakaat dan memohon ampun kepada Allah dengan sungguh-sungguh. Allah sangat senang dengan hamba-Nya yang bertaubat, dan pintu taubat selalu terbuka selama kita hidup.",
          en: "When we do something wrong and regret it, we perform wudu, pray two rak'ah, and sincerely ask Allah for forgiveness. Allah is very pleased with His servant who repents, and the door of repentance is always open while we live.",
          ja: "悪いことをして後悔したら、ウドゥーをして二ラカア礼拝し、心からアッラーにゆるしをお願いします。アッラーは悔い改める僕をとても喜ばれ、悔い改めの扉は生きているあいだいつも開いています。",
        },
      },
      {
        title: { id: "Sholat hajat", en: "Hajat (need) prayer", ja: "ハージャ（願い）の礼拝" },
        body: {
          id: "Kalau punya keperluan penting, misalnya ingin lulus ujian atau orang tua sedang sakit, kita sholat hajat dua rakaat lalu berdoa memohon pertolongan Allah. Setelah berdoa, kita tetap berusaha dengan sungguh-sungguh, karena doa dan usaha berjalan bersama.",
          en: "When we have an important need, such as wanting to pass an exam or a parent being sick, we pray the hajat prayer, two rak'ah, then ask Allah for help. After praying, we still strive earnestly, because prayer and effort go together.",
          ja: "試験に合格したい、親が病気であるなど、大切な願いがあるときは、ハージャの礼拝を二ラカア行い、アッラーに助けをお願いします。祈ったあとも一生懸命努力します。祈りと努力はいっしょに進むからです。",
        },
      },
      {
        title: { id: "Sholat tarawih", en: "Tarawih prayer", ja: "タラウィーフの礼拝" },
        body: {
          id: "Tarawih adalah sholat sunnah malam di bulan Ramadhan setelah Isya, dikerjakan berjamaah di masjid. Di tempat kita biasanya 20 rakaat ditambah witir, ada juga yang 8 rakaat; keduanya baik, ikuti imam di masjidmu. Tarawih membuat malam Ramadhan terasa hidup dan penuh berkah.",
          en: "Tarawih is the sunnah night prayer in the month of Ramadhan after Isha, performed in congregation at the mosque. In our tradition it is usually 20 rak'ah plus witir; some pray 8 rak'ah — both are good, follow the imam at your mosque. Tarawih makes Ramadhan nights feel alive and full of blessings.",
          ja: "タラウィーフとは、ラマダーン月のイシャーのあとの夜のスンナ礼拝で、モスクで集団で行います。わたしたちの伝統では普通20ラカアにウィトルを加え、8ラカアのところもあります。どちらも良く、自分のモスクのイマームにしたがいましょう。タラウィーフは、ラマダーンの夜を生き生きと祝福に満ちたものにします。",
        },
      },
      {
        title: { id: "Sholat witir", en: "Witir prayer", ja: "ウィトルの礼拝" },
        body: {
          id: "Witir adalah sholat sunnah penutup sholat malam, jumlah rakaatnya ganjil: satu, tiga, lima, dan seterusnya, paling banyak sebelas. Waktunya setelah Isya sampai sebelum Subuh. Nabi Muhammad ﷺ tidak pernah meninggalkan witir, jadi kita pun berusaha menjaganya.",
          en: "Witir is the sunnah prayer that closes the night prayers; its rak'ah are odd in number: one, three, five, and so on, up to eleven. Its time is after Isha until before Fajr. Prophet Muhammad ﷺ never left the witir, so we too strive to maintain it.",
          ja: "ウィトルとは、夜の礼拝を締めくくるスンナ礼拝で、ラカアの数は奇数です。一つ、三つ、五つと、最大で十一までです。時間はイシャーのあとからファジュルの前までです。預言者ムハンマド ﷺ はウィトルを決してやめなかったので、わたしたちも守るよう努めます。",
        },
      },
      {
        title: { id: "Sholat Id (Idul Fitri dan Idul Adha)", en: "Eid prayers (Eid al-Fitr and Eid al-Adha)", ja: "イードの礼拝（イード・アル・フィトルとイード・アル・アドハー）" },
        body: {
          id: "Sholat Id dikerjakan berjamaah pada pagi hari raya Idul Fitri dan Idul Adha, dua rakaat dengan takbir tambahan: tujuh kali pada rakaat pertama dan lima kali pada rakaat kedua. Setelah sholat ada khutbah. Sunnahnya mandi, memakai pakaian terbaik, dan makan dulu sebelum berangkat pada Idul Fitri.",
          en: "The Eid prayer is performed in congregation on the morning of Eid al-Fitr and Eid al-Adha, two rak'ah with extra takbir: seven times in the first rak'ah and five times in the second. After the prayer there is a sermon. Its sunnah acts include bathing, wearing the best clothes, and eating first before leaving on Eid al-Fitr.",
          ja: "イードの礼拝は、イード・アル・フィトルとイード・アル・アドハーの朝に集団で行い、追加のタクビールのある二ラカアです。一ラカア目に七回、二ラカア目に五回です。礼拝のあとに説教があります。スンナには、沐浴すること、いちばん良い服を着ること、イード・アル・フィトルでは出かける前に食べることがあります。",
        },
      },
      {
        title: { id: "Sholat gerhana", en: "Eclipse prayers", ja: "日食・月食の礼拝" },
        body: {
          id: "Saat terjadi gerhana matahari atau gerhana bulan, kita sholat gerhana dua rakaat berjamaah, dengan bacaan dan rukuk yang panjang, lalu mendengarkan khutbah. Gerhana adalah tanda kebesaran Allah, bukan karena kematian atau kelahiran seseorang. Kita juga dianjurkan berdoa, berdzikir, dan bersedekah.",
          en: "When a solar or lunar eclipse occurs, we pray the eclipse prayer, two rak'ah in congregation, with long recitation and bowing, then listen to a sermon. An eclipse is a sign of Allah's greatness, not because of anyone's death or birth. We are also encouraged to pray, remember Allah, and give charity.",
          ja: "日食や月食が起きたら、集団で二ラカアの食の礼拝を行い、長く読み、長くおじぎをして、それから説教を聞きます。食はアッラーの偉大さのしるしで、だれかの死や誕生のためではありません。祈ること、アッラーを思い出すこと、施しをすることも勧められます。",
        },
      },
      {
        title: { id: "Sholat istisqa (memohon hujan)", en: "Istisqa prayer (asking for rain)", ja: "イスティスカーの礼拝（雨をお願いする）" },
        body: {
          id: "Saat kemarau panjang dan air sulit, umat Islam berkumpul di lapangan untuk sholat istisqa, dua rakaat berjamaah, lalu khutbah dan berdoa memohon hujan kepada Allah. Sebelumnya kita bertaubat, bersedekah, dan berbuat baik kepada sesama, karena hujan adalah rahmat dari Allah.",
          en: "During a long drought when water is scarce, Muslims gather in an open field for the istisqa prayer, two rak'ah in congregation, then a sermon and prayers asking Allah for rain. Beforehand we repent, give charity, and do good to others, because rain is a mercy from Allah.",
          ja: "長い干ばつで水が不足しているとき、ムスリムは広場に集まってイスティスカーの礼拝を集団で二ラカア行い、それから説教を聞き、アッラーに雨をお願いします。その前に悔い改め、施しをし、他の人に良くします。雨はアッラーからの慈悲だからです。",
        },
      },
    ],
  },
];

/**
 * Kisah 25 nabi untuk anak — ditulis ulang dengan kata-kata sederhana.
 * Ringkasan asli untuk Belajar Ngaji; bukan salinan dari buku mana pun.
 * Setiap teks tersedia dalam Bahasa Indonesia (id), English (en), dan 日本語 (ja).
 */
export type Locale = "id" | "en" | "ja";
export type LocalizedText = Record<Locale, string>;
export type LocalizedStory = Record<Locale, string[]>;

export interface Prophet {
  n: number;
  name: string;
  hook: LocalizedText;
  story: LocalizedStory;
  lesson: LocalizedText;
}

export const PROPHETS: Prophet[] = [
  {
    n: 1,
    name: "Adam",
    hook: {
      id: "Manusia pertama yang diciptakan Allah",
      en: "The first human created by Allah",
      ja: "アッラーがおつくりになった、さいしょの人間",
    },
    story: {
      id: [
        "Dahulu, sebelum ada manusia, Allah menciptakan Nabi Adam dari tanah. Allah membentuknya dengan sempurna, lalu meniupkan ruh kepadanya. Adam pun hidup. Allah memerintahkan para malaikat untuk sujud sebagai tanda hormat kepada Adam, dan semua malaikat taat.",
        "Tetapi Iblis tidak mau sujud. Iblis sombong dan merasa dirinya lebih baik karena diciptakan dari api. Karena kesombongannya, Iblis terusir dari surga dan menjadi musuh manusia. Dari sini kita tahu, sombong adalah sifat yang sangat dibenci Allah.",
        "Allah mengajarkan kepada Adam nama-nama segala benda: nama hewan, nama tumbuhan, dan nama semua yang ada. Para malaikat kagum, karena Adam diberi ilmu oleh Allah. Kemudian Allah menciptakan Hawa sebagai teman hidup Adam. Di surga, Adam dan Hawa hidup sangat bahagia. Mereka tidak pernah lapar, tidak pernah haus, tidak pernah lelah, dan tidak pernah sakit. Semua buah yang lezat boleh mereka makan sepuasnya. Para malaikat pun menjadi teman yang baik bagi mereka. Hanya setan yang merasa iri, dan ia terus memikirkan cara untuk mengganggu kebahagiaan Adam dan Hawa.",
        "Adam dan Hawa tinggal di surga yang sangat indah. Mereka boleh tinggal di mana saja dan makan buah apa saja. Hanya ada satu perintah: jangan dekati satu pohon tertentu, dan jangan makan buahnya.",
        "Setan terus menggoda mereka. Setan membujuk Adam dan Hawa sampai mereka lupa dan ikut memakan buah dari pohon itu. Mereka sangat menyesal. Dengan hati yang tulus, mereka berdoa: “Rabbanaa zhalamnaa anfusanaa wa illam taghfirlanaa wa tarhamnaa lanakuunanna minal khaasiriin” — Ya Tuhan kami, kami telah menzalimi diri kami sendiri. Jika Engkau tidak mengampuni dan menyayangi kami, tentu kami termasuk orang-orang yang rugi.",
        "Allah Maha Pengampun. Allah menerima taubat Adam dan Hawa. Setelah itu mereka turun ke bumi. Di bumi, Adam menjadi manusia pertama, dan dari beliau lahirlah anak cucu manusia di seluruh dunia.",
      ],
      en: [
        "Long ago, before there were any humans, Allah created Prophet Adam from clay. Allah shaped him perfectly, then breathed a soul into him, and Adam came to life. Allah told the angels to bow down as a sign of honour to Adam, and all the angels obeyed.",
        "But Iblis refused to bow. Iblis was proud and thought he was better because he was created from fire. Because of his pride, Iblis was driven out of Paradise and became the enemy of humankind. From this we learn that pride is a trait Allah truly dislikes.",
        "Allah taught Adam the names of all things: the names of animals, the names of plants, and the names of everything that exists. The angels were amazed, because Adam had been given knowledge by Allah. Then Allah created Hawa as Adam's companion in life. In Paradise, Adam and Hawa lived very happily. They were never hungry, never thirsty, never tired, and never sick. They could eat all the delicious fruits they wanted, as much as they liked. The angels were also good friends to them. Only Satan felt jealous, and he kept thinking of ways to disturb Adam and Hawa's happiness.",
        "Adam and Hawa lived in a very beautiful Paradise. They could stay anywhere and eat any fruit. There was only one command: do not go near one certain tree, and do not eat its fruit.",
        "Satan kept tempting them. Satan persuaded Adam and Hawa until they forgot and ate the fruit of that tree. They felt very sorry. With sincere hearts, they prayed: “Rabbanaa zhalamnaa anfusanaa wa illam taghfirlanaa wa tarhamnaa lanakuunanna minal khaasiriin” — Our Lord, we have wronged ourselves. If You do not forgive us and have mercy on us, we will surely be among the losers.",
        "Allah is Most Forgiving. Allah accepted Adam and Hawa's repentance. After that, they came down to the earth. On earth, Adam became the first human, and from him came all the children and grandchildren of humankind all over the world.",
      ],
      ja: [
        "むかし、人間がまだいなかったころ、アッラーは預言者アダムを土からおつくりになりました。アッラーはアダムをりっぱなすがたにして、たましいをふきこみました。するとアダムは生きうごきはじめました。アッラーは天使たちに、アダムへの敬意のしるしとしておじぎをするようお命じになり、天使たちはみなしたがいました。",
        "ところが、イブリースだけはおじぎをしませんでした。イブリースはほこり高く、火からつくられた自分のほうがえらいと思っていたのです。その思い上がりのせいで、イブリースは楽園から追い出され、人間の敵になりました。ほこり高ぶる心は、アッラーがとてもおきらいになるものだと、ここからわかります。",
        "アッラーはアダムに、すべてのものの名前をお教えになりました。動物の名前、植物の名前、世の中にあるすべての名前です。天使たちは、アダムがアッラーから知識をさずかったことに感心しました。それからアッラーは、アダムの人生のパートナーとしてハワーをおつくりになりました。楽園で、アダムとハワーはとても幸せにくらしました。おなかがすくことも、のどがかわくことも、つかれることも、病気になることもありませんでした。おいしいくだものは好きなだけ食べられました。天使たちも、ふたりのよい友だちでした。ただサタンだけがねたんでいて、アダムとハワーの幸せをじゃまする方法を考えつづけていました。",
        "アダムとハワーは、とても美しい楽園にすんでいました。どこにすんでもよく、どのくだものを食べてもよかったのです。約束はただひとつ。ある一本の木には近づかず、その実を食べないことでした。",
        "サタンはふたりをさそいつづけました。サタンに言いくるめられて、ふたりはうっかりその木の実を食べてしまいました。ふたりはとても後悔しました。心からこう祈りました。「ラッバナー・ザラムナー・アンフサナー・ワ・イッラム・タグフィルラナー・ワ・タルハムナー・ラナクーナンナ・ミナル・ハースィリーン」――主よ、わたしたちは自分を苦しめてしまいました。あなたがゆるし、いつくしんでくださらなければ、わたしたちは損をする者になってしまいます。",
        "アッラーは、よくゆるすお方です。アッラーはアダムとハワーの悔い改めを受け入れてくださいました。そのあと、ふたりは地上に下りました。地上でアダムは最初の人間となり、彼から世界中の人間の子孫が広がっていきました。",
      ],
    },
    lesson: {
      id: "Pelajaran: kalau berbuat salah, segera minta maaf dan bertaubat kepada Allah.",
      en: "Lesson: if you make a mistake, quickly say sorry and repent to Allah.",
      ja: "教訓：まちがえたら、すぐにあやまって、アッラーにゆるしをねがおう。",
    },
  },
  {
    n: 2,
    name: "Idris",
    hook: {
      id: "Nabi yang pintar dan rajin belajar",
      en: "A smart prophet who loved learning",
      ja: "かしこくて、学ぶことが大好きな預言者",
    },
    story: {
      id: [
        "Nabi Idris adalah keturunan Nabi Adam yang hidup beberapa generasi setelahnya. Sejak kecil, Idris sudah tampak sangat pintar dan rajin. Beliau suka sekali belajar dan bertanya tentang banyak hal di sekitarnya.",
        "Nabi Idris adalah manusia yang pertama kali pandai menulis dengan pena. Beliau menuliskan nasihat-nasihat baik dan ilmu yang beliau terima, supaya tidak hilang dan bisa dibaca oleh orang-orang yang hidup sesudahnya. Sampai hari ini pun kita bisa belajar karena ada tulisan. Setiap malam, ketika orang-orang tertidur, Nabi Idris bangun untuk beribadah kepada Allah. Pada siang hari beliau berpuasa sambil tetap bekerja dengan semangat. Beliau pernah berpesan kepada murid-muridnya: berbuat baiklah setiap hari, walaupun hanya kebaikan yang kecil, karena Allah melihat semuanya dan tidak ada kebaikan yang sia-sia.",
        "Beliau juga pandai menjahit pakaian. Pada zaman itu, kebanyakan orang hanya memakai kulit hewan untuk menutupi badan. Nabi Idris menjahit kain menjadi pakaian yang rapi, lalu mengajarkan caranya kepada orang lain. Sambil menjahit, beliau tidak lupa berzikir mengingat Allah.",
        "Setiap hari, Nabi Idris berdakwah dengan lembut. Beliau mengajak kaumnya menyembah Allah, berkata jujur, dan saling menolong. Beliau sendiri rajin beribadah, rajin berpuasa, dan tidak pernah lelah berbuat baik kepada siapa pun. Beliau juga dikenal sangat amanah: apa yang beliau janjikan selalu beliau tepati, sehingga semua orang percaya dan menghormati beliau.",
        "Anak-anak senang belajar kepada Nabi Idris karena beliau mengajar dengan sabar dan penuh senyum. Beliau mengajarkan huruf dan angka, cara bertani yang baik, dan cara berbuat baik kepada sesama. Banyak orang yang tadinya tidak tahu, menjadi pandai karena diajari oleh beliau. Semua muridnya sangat menyayangi beliau.",
        "Karena kesalehan dan ilmunya, Allah mengangkat Nabi Idris ke tempat yang tinggi dan mulia di sisi-Nya. Nama beliau dipuji Allah di dalam Al-Qur'an sebagai orang yang sangat jujur dan seorang nabi.",
      ],
      en: [
        "Prophet Idris was a descendant of Prophet Adam who lived several generations after him. From childhood, Idris already seemed very smart and diligent. He loved learning and asking questions about many things around him.",
        "Prophet Idris was the first human who knew how to write with a pen. He wrote down good advice and the knowledge he received, so that it would not be lost and could be read by people who lived after him. Even today, we can learn because there is writing. Every night, while people were asleep, Prophet Idris woke up to worship Allah. In the daytime he fasted while still working with spirit. He once advised his students: do good every day, even if it is only a small good deed, because Allah sees everything and no good deed is ever wasted.",
        "He was also good at sewing clothes. In those days, most people only wore animal skins to cover their bodies. Prophet Idris sewed cloth into neat clothes, then taught other people how to do it. While sewing, he never forgot to remember Allah.",
        "Every day, Prophet Idris preached gently. He invited his people to worship Allah, to speak honestly, and to help one another. He himself worshipped diligently, fasted diligently, and never tired of doing good to anyone. He was also known to be very trustworthy: whatever he promised, he always kept it, so everyone trusted and respected him.",
        "Children loved learning from Prophet Idris because he taught patiently and with a big smile. He taught letters and numbers, good ways of farming, and how to do good to others. Many people who did not know before became smart because he taught them. All his students loved him very much.",
        "Because of his devotion and his knowledge, Allah raised Prophet Idris to a high and noble place near Him. His name is praised by Allah in the Qur'an as a very truthful person and a prophet.",
      ],
      ja: [
        "預言者イドリースは、預言者アダムの子孫で、何代もあとに生きた人です。子どものころから、イドリースはとてもかしこく、まじめでした。学ぶことが大好きで、身のまわりのことについていろいろ質問しました。",
        "預言者イドリースは、ペンで文字を書くことを覚えた最初の人間です。よい教えや、さずかった知識を書きのこしました。なくならずに、あとに生きる人たちが読めるようにするためです。今のわたしたちが学べるのも、文字があるおかげです。毎晩、人々がねむっているあいだ、預言者イドリースは起きてアッラーを礼拝しました。昼間は断食しながらも、元気に働きました。弟子たちにこう言ったことがあります。「毎日よいことをしよう。たとえ小さなよいことでも。アッラーはすべてをごらんになっていて、むだになるよいことはひとつもないからです。」",
        "また、服をぬうのも上手でした。そのころ、ほとんどの人は動物の皮で体をおおうだけでした。預言者イドリースは布をきれいな服にぬいあげ、その方法を人々に教えました。ぬいものをしながらも、アッラーのことを思い、唱えつづけていました。",
        "毎日、預言者イドリースはやさしく教えを説きました。人々に、アッラーを礼拝し、正直に話し、助け合うようすすめました。彼自身も熱心に礼拝し、熱心に断食し、だれにでもよいことをして、つかれることがありませんでした。また、とても信頼できる人としても知られていました。約束したことはいつも守るので、みんなが彼を信じ、尊敬しました。",
        "子どもたちは預言者イドリースに学ぶのが大好きでした。彼ががまんづよく、にこにこしながら教えてくれるからです。文字や数字、よい農業のやり方、人への親切のしかたを教えました。何も知らなかった多くの人が、彼に教わってかしこくなりました。弟子たちはみな、彼のことが大好きでした。",
        "その信心と知識のゆえに、アッラーは預言者イドリースを、ご自分のそばの、高いとうとい場所へ引き上げられました。彼の名前は、クルアーンの中で、とても正直な人、そして預言者として、アッラーにほめられています。",
      ],
    },
    lesson: {
      id: "Pelajaran: rajin belajar dan berilmu itu mulia.",
      en: "Lesson: studying diligently and having knowledge is noble.",
      ja: "教訓：一生けんめい学んで、知識をもつことは立派なこと。",
    },
  },
  {
    n: 3,
    name: "Nuh",
    hook: {
      id: "Membuat kapal besar atas perintah Allah",
      en: "Built a huge ark at Allah's command",
      ja: "アッラーのご命令で大きな船をつくった預言者",
    },
    story: {
      id: [
        "Ratusan tahun setelah Nabi Adam, banyak manusia kembali menyembah berhala. Allah mengutus Nabi Nuh untuk mengajak kaumnya kembali menyembah Allah saja. Nabi Nuh berdakwah dengan sabar, siang dan malam, tanpa kenal lelah.",
        "Nabi Nuh berdakwah selama waktu yang sangat lama — sembilan ratus lima puluh tahun! Tetapi hanya sedikit orang yang beriman. Yang lain justru mengejek beliau, menutup telinga mereka, dan membanggakan berhala-berhala mereka.",
        "Lalu Allah memerintahkan Nabi Nuh membuat sebuah kapal yang sangat besar — padahal tempat itu adalah daratan kering yang jauh dari laut! Orang-orang yang lewat menertawakannya: “Untuk apa kapal sebesar itu di tempat seperti ini?” Nabi Nuh tetap bekerja dengan tenang dan taat.",
        "Pembuatan kapal itu memakan waktu yang lama. Nabi Nuh menebang kayu, memotongnya menjadi papan-papan besar, lalu menyusunnya sedikit demi sedikit dibantu orang-orang beriman. Kapal itu dibuat bertingkat, dengan tempat untuk manusia dan tempat untuk hewan-hewan. Setiap hari orang-orang yang sombong lewat dan tertawa, tetapi Nabi Nuh menjawab dengan tenang: “Kalau kalian mengejek kami sekarang, suatu hari nanti kami akan melihat siapa yang benar.”",
        "Ketika kapal selesai, Allah menyuruh Nabi Nuh naik bersama keluarganya yang beriman. Beliau juga membawa sepasang dari setiap jenis hewan — ada burung, kambing, sapi, dan banyak lagi — supaya hewan-hewan tetap ada di bumi setelah banjir berlalu.",
        "Hujan turun sangat deras dari langit, dan air menyembur dari dalam bumi. Air naik semakin tinggi sampai menutupi daratan. Kapal Nabi Nuh terapung dengan aman, sementara orang-orang yang sombong dan menolak kebenaran tenggelam dalam banjir besar itu. Setelah air surut, kapal Nabi Nuh berlabuh di Gunung Judi. Beliau bersyukur dan berdoa memohon kebaikan untuk anak cucunya. Dari keluarga Nabi Nuh yang selamat itulah manusia berkembang lagi dan memenuhi bumi. Karena itu, Nabi Nuh dikenang sebagai ayah kedua bagi umat manusia.",
      ],
      en: [
        "Hundreds of years after Prophet Adam, many people went back to worshipping idols. Allah sent Prophet Nuh to invite his people to worship Allah alone again. Prophet Nuh preached patiently, day and night, without ever knowing tiredness.",
        "Prophet Nuh preached for a very, very long time — nine hundred and fifty years! But only a few people believed. The others mocked him instead, covered their ears, and took pride in their idols.",
        "Then Allah told Prophet Nuh to build a very big ship — even though the place was dry land far from the sea! People who passed by laughed at him: “What is such a big ship for, in a place like this?” Prophet Nuh kept working calmly and obediently.",
        "Building the ship took a long time. Prophet Nuh cut down wood, sawed it into big boards, and put them together little by little, helped by the believers. The ship was built in levels, with places for people and places for animals. Every day the proud people passed by and laughed, but Prophet Nuh answered calmly: “If you mock us now, one day we will see who was right.”",
        "When the ship was finished, Allah told Prophet Nuh to board it together with his family who believed. He also brought a pair of every kind of animal — there were birds, goats, cows, and many more — so that animals would still be on the earth after the flood passed.",
        "Rain poured very heavily from the sky, and water gushed out from inside the earth. The water rose higher and higher until it covered the land. Prophet Nuh's ship floated safely, while the proud people who refused the truth drowned in that great flood. After the water went down, Prophet Nuh's ship rested on Mount Judi. He gave thanks and prayed, asking for goodness for his children and grandchildren. From Prophet Nuh's family who survived, humankind grew again and filled the earth. That is why Prophet Nuh is remembered as the second father of humankind.",
      ],
      ja: [
        "預言者アダムの何百年もあと、多くの人々はまた偶像を拝むようになりました。アッラーは預言者ヌーフを送り、人々がアッラーだけを礼拝するようもどってくるようさそいました。預言者ヌーフは昼も夜も、つかれを知らず、がまんづよく教えを説きました。",
        "預言者ヌーフは、とても長いあいだ――950年も！――教えを説きました。でも、信じた人はわずかでした。ほかの人たちは彼を笑い、耳をふさぎ、自分たちの偶像を自慢しました。",
        "するとアッラーは、預言者ヌーフに、とても大きな船をつくるようお命じになりました。そこは海から遠い、かわいた土地だったのにです！通りかかる人々は笑いました。「こんな場所で、なんであんな大きな船がいるの？」預言者ヌーフは静かに、従順に働きつづけました。",
        "船づくりには長い時間がかかりました。預言者ヌーフは木を切り、大きな板にして、信じる人々に手伝ってもらいながら少しずつ組み立てました。船は階のあるつくりで、人間の場所と動物の場所がありました。毎日、思い上がった人々が通りかかって笑いましたが、預言者ヌーフは静かに答えました。「今はわたしたちを笑っても、いつか、どちらが正しかったか見ることになるでしょう。」",
        "船が完成すると、アッラーは預言者ヌーフに、信じる家族と一緒に乗りこむようおっしゃいました。動物も、鳥、ヤギ、牛など、あらゆる種類を一組ずつ連れていきました。洪水が過ぎたあとも、地上に動物が残るようにするためです。",
        "空からは激しい雨がふり、地の中からは水がふき出しました。水はどんどん高くなり、土地をおおいました。預言者ヌーフの船は安全に浮かびましたが、真実をこばんだ思い上がった人々は、その大洪水の中でおぼれました。水が引いたあと、預言者ヌーフの船はジューディー山にとまりました。彼は感謝し、子孫のために幸せを祈りました。助かった預言者ヌーフの家族から、人間はまた増えて地上に広がりました。だから預言者ヌーフは、人類の第二の父として覚えられています。",
      ],
    },
    lesson: {
      id: "Pelajaran: sabar dan taat kepada Allah walau diejek orang.",
      en: "Lesson: be patient and obey Allah even when people mock you.",
      ja: "教訓：人に笑われても、がまんしてアッラーにしたがおう。",
    },
  },
  {
    n: 4,
    name: "Hud",
    hook: {
      id: "Diutus kepada kaum 'Ad yang kuat",
      en: "Sent to the strong people of 'Ad",
      ja: "強いアド族のもとへ送られた預言者",
    },
    story: {
      id: [
        "Kaum 'Ad adalah kaum yang istimewa. Badan mereka besar dan kuat. Mereka pandai membangun istana dan menara yang sangat tinggi di antara bukit-bukit batu. Tidak ada kaum lain yang sekuat mereka pada masa itu. Sayangnya, kekuatan itu membuat mereka sombong. Mereka menyembah berhala dan suka berbuat zalim kepada orang yang lemah. Allah mengutus Nabi Hud — saudara mereka sendiri — untuk mengingatkan mereka agar kembali kepada Allah.",
        "Nabi Hud tidak pernah bosan mengingatkan. Beliau mendatangi kaumnya di pasar, di rumah-rumah, dan di tempat mereka berkumpul. Beliau mengingatkan bahwa gedung tinggi dan badan yang kuat adalah pemberian Allah, bukan untuk dibanggakan. Tetapi kaum 'Ad menutup hati mereka dan berkata: “Kami tidak akan meninggalkan berhala warisan nenek moyang kami.” Beliau juga mengingatkan bahwa hujan, tanaman, ternak, dan anak-anak mereka semua adalah nikmat pemberian Allah.",
        "Nabi Hud berkata dengan lembut: “Sembahlah Allah, tidak ada Tuhan selain Dia. Bersyukurlah atas kekuatan yang telah Dia berikan kepada kalian.” Tetapi kaum 'Ad menolak. Mereka berkata dengan sombong: “Siapa yang lebih kuat daripada kami?” Bahkan mereka menantang: “Datangkan saja azab yang kamu ancamkan itu!”",
        "Lalu datanglah kemarau yang panjang. Tanaman menjadi kering dan hewan-hewan kehausan. Kemudian tampak awan besar mendekat. Kaum 'Ad bersorak gembira mengira hujan akan turun. Padahal, awan itu membawa angin yang menjadi hukuman bagi mereka.",
        "Sementara itu, Nabi Hud dan orang-orang beriman berkumpul di tempat yang aman. Mereka berdoa dengan sungguh-sungguh memohon perlindungan Allah. Mereka tidak membalas kesombongan kaumnya dengan kesombongan, mereka hanya berserah diri kepada Allah yang Maha Melindungi.",
        "Angin yang sangat kencang bertiup selama tujuh malam dan delapan hari tanpa henti. Pohon-pohon tumbang dan kaum yang sombong itu binasa. Adapun Nabi Hud dan orang-orang yang beriman selamat, karena mereka berlindung dan berdoa kepada Allah.",
      ],
      en: [
        "The people of 'Ad were a special people. Their bodies were big and strong. They were good at building palaces and very tall towers among the rocky hills. No other people were as strong as them at that time. Sadly, that strength made them proud. They worshipped idols and liked to treat weak people unfairly. Allah sent Prophet Hud — their own brother — to remind them to return to Allah.",
        "Prophet Hud never got bored of reminding them. He came to his people in the markets, in their homes, and in the places where they gathered. He reminded them that tall buildings and strong bodies are gifts from Allah, not things to brag about. But the people of 'Ad closed their hearts and said: “We will not leave the idols inherited from our ancestors.” He also reminded them that the rain, the plants, the livestock, and their children were all blessings given by Allah.",
        "Prophet Hud said gently: “Worship Allah; there is no god but Him. Be thankful for the strength He has given you.” But the people of 'Ad refused. They said proudly: “Who is stronger than us?” They even challenged him: “Just bring the punishment you keep threatening us with!”",
        "Then a long dry season came. The plants dried up and the animals were thirsty. Then a big cloud appeared approaching. The people of 'Ad cheered happily, thinking rain would fall. But actually, that cloud carried the wind that would be the punishment for them.",
        "Meanwhile, Prophet Hud and the believers gathered in a safe place. They prayed earnestly, asking for Allah's protection. They did not answer their people's pride with pride; they only surrendered themselves to Allah, the Most Protecting.",
        "A very strong wind blew for seven nights and eight days without stopping. Trees fell down, and those proud people perished. As for Prophet Hud and the believers, they were safe, because they took shelter and prayed to Allah.",
      ],
      ja: [
        "アド族は特別な人々でした。体が大きくて強く、岩の丘のあいだに宮殿やとても高い塔を建てるのが上手でした。そのころ、彼らほど強い人々はいませんでした。残念ながら、その強さが彼らを思い上がらせました。彼らは偶像を拝み、弱い人を苦しめるのが好きでした。アッラーは預言者フード――彼ら自身の兄弟――を送り、アッラーのもとへもどるよう注意させました。",
        "預言者フードは、注意しつづけてあきることがありませんでした。市場や、家々や、人々が集まる場所へ行って会いました。高い建物や強い体はアッラーからの贈り物で、自慢するためのものではないと教えました。しかしアド族は心を閉ざし、言いました。「わたしたちは、先祖から受けついだ偶像を捨てない。」雨も、植物も、家畜も、子どもたちも、すべてアッラーからいただいた恵みだとも教えました。",
        "預言者フードはやさしく言いました。「アッラーを礼拝しなさい。アッラーのほかに神はいません。アッラーがあなた方にくださった力に感謝しなさい。」しかしアド族はこばみました。思い上がって言いました。「わたしたちより強い者がいるか？」それどころか、「おまえがおどす罰とやらを、持ってきてみせろ！」と挑発しました。",
        "すると、長い干ばつがやってきました。植物はかれ、動物たちはのどをかわかせました。やがて大きな雲が近づいてくるのが見えました。アド族は雨がふると思って大喜びしました。でも実は、その雲は、彼らへの罰となる風を運んでいたのです。",
        "そのあいだ、預言者フードと信じる人々は安全な場所に集まっていました。アッラーの守りを願い、一生けんめい祈りました。彼らは人々の思い上がりに思い上がりで返さず、ただ、よく守るお方であるアッラーに身をゆだねました。",
        "とても強い風が、七つの夜と八つの昼、休みなく吹きました。木々は倒れ、思い上がった人々は滅びました。しかし預言者フードと信じる人々は、アッラーに守られ、祈っていたので、無事でした。",
      ],
    },
    lesson: {
      id: "Pelajaran: jangan sombong dengan kekuatan yang kita punya.",
      en: "Lesson: do not be proud of the strength we have.",
      ja: "教訓：自分の力を自慢して思い上がらないようにしよう。",
    },
  },
  {
    n: 5,
    name: "Shalih",
    hook: {
      id: "Mukjizat unta betina untuk kaum Tsamud",
      en: "The miracle of the she-camel for the people of Thamud",
      ja: "サムード族への、めすラクダの奇跡",
    },
    story: {
      id: [
        "Kaum Tsamud tinggal di daerah yang penuh batu besar. Mereka sangat pandai memahat gunung menjadi rumah-rumah yang indah dan kuat. Allah telah memberi mereka banyak sekali nikmat dan kemudahan hidup. Tetapi kaum Tsamud tidak bersyukur. Mereka menyembah berhala dan tidak suka dinasihati. Ketika Nabi Shalih datang mengajak mereka beribadah kepada Allah, para pemimpin mereka yang sombong berkata: “Engkau hanya manusia biasa seperti kami. Tunjukkan bukti kalau engkau memang utusan Allah!”",
        "Nabi Shalih mengajak mereka menyembah Allah saja. Mereka menjawab dengan menantang: “Kalau kamu benar-benar seorang nabi, keluarkan untuk kami seekor unta betina besar dari batu itu!” Mereka meminta sebuah mukjizat sebagai bukti.",
        "Atas izin Allah, muncullah seekor unta betina yang besar dan istimewa. Nabi Shalih berpesan: “Unta ini minum dari sumur pada harinya, dan kalian minum pada hari berikutnya, bergantian. Jagalah dia dan jangan sakiti dia.”",
        "Unta itu sangat baik. Susunya banyak sekali, cukup untuk diminum oleh seluruh penduduk kampung pada hari gilirannya. Anak-anak senang melihat unta besar itu berjalan dengan tenang. Nabi Shalih mengingatkan sekali lagi: unta ini adalah tanda dari Allah, siapa pun tidak boleh mengganggunya. Penduduk yang baik hati sangat menyayangi unta itu dan ikut menjaganya setiap hari.",
        "Awalnya aturan itu berjalan dengan baik. Unta itu memberi banyak susu yang bisa diminum semua orang. Tetapi orang-orang jahat merasa tidak senang. Mereka merasa terganggu, lalu diam-diam berencana menyakiti unta itu. Akhirnya mereka benar-benar melukai unta mukjizat itu. Nabi Shalih sangat sedih. Beliau menyampaikan bahwa kaumnya diberi waktu tiga hari untuk bertaubat dan berubah. Tetapi mereka tetap keras kepala, bahkan mengejek dan tidak percaya.",
        "Setelah tiga hari berlalu, datanglah hukuman Allah bagi orang-orang yang jahat itu. Nabi Shalih dan orang-orang yang beriman sudah lebih dulu pergi meninggalkan kota, dan mereka selamat.",
      ],
      en: [
        "The people of Thamud lived in an area full of big rocks. They were very good at carving mountains into beautiful, strong houses. Allah had given them very many blessings and an easy life. But the people of Thamud were not thankful. They worshipped idols and did not like being advised. When Prophet Shalih came to invite them to worship Allah, their proud leaders said: “You are only an ordinary human like us. Show us proof that you really are a messenger of Allah!”",
        "Prophet Shalih invited them to worship Allah alone. They answered with a challenge: “If you really are a prophet, bring out for us a big she-camel from that rock!” They asked for a miracle as proof.",
        "By Allah's permission, a big and special she-camel appeared. Prophet Shalih said: “This camel drinks from the well on her day, and you drink on the next day, taking turns. Take care of her and do not hurt her.”",
        "The camel was very good. Her milk was so plentiful that it was enough for the whole village to drink on her turn day. The children were happy to watch the big camel walk calmly. Prophet Shalih reminded them once more: this camel is a sign from Allah; no one may disturb her. The kind-hearted villagers loved the camel very much and helped guard her every day.",
        "At first the rule went well. The camel gave lots of milk that everyone could drink. But the wicked people felt unhappy. They felt disturbed, and secretly planned to hurt the camel. In the end, they really wounded that miraculous camel. Prophet Shalih was very sad. He told his people they were given three days to repent and change. But they stayed stubborn, even mocking and not believing.",
        "After the three days passed, Allah's punishment came for those wicked people. Prophet Shalih and the believers had already left the city earlier, and they were safe.",
      ],
      ja: [
        "サムード族は、大きな岩がたくさんの土地にすんでいました。山をほって、美しくて丈夫な家をつくるのがとても上手でした。アッラーは彼らに、たくさんの恵みとくらしやすい生活をくださいました。でもサムード族は感謝しませんでした。偶像を拝み、注意されるのをきらいました。預言者サーリフがアッラーを礼拝するようさそうと、思い上がった指導者たちは言いました。「おまえはわたしたちと同じ、ただの人間だ。本当にアッラーの使いだと言うなら、証拠を見せろ！」",
        "預言者サーリフは、アッラーだけを礼拝するようさそいました。彼らは挑発して答えました。「本当に預言者なら、あの岩から大きなめすラクダを出してみせろ！」証拠として奇跡を求めたのです。",
        "アッラーのお許しによって、大きくて特別なめすラクダが現れました。預言者サーリフは言いました。「このラクダは自分の日に井戸の水を飲み、あなた方は次の日に飲みなさい。交代ですよ。大切にして、傷つけてはいけません。」",
        "そのラクダはとてもよいラクダでした。ミルクがたくさん出て、順番の日には村中の人が飲めるほどでした。子どもたちは、大きなラクダが静かに歩くのを見るのが大好きでした。預言者サーリフはもう一度注意しました。このラクダはアッラーからのしるしです。だれもじゃましてはいけません。心のやさしい村人たちは、そのラクダをとてもかわいがり、毎日見守りました。",
        "はじめのうちは、その決まりはうまくいっていました。ラクダはみんなが飲めるたくさんのミルクを出しました。でも悪い人たちは気に入りませんでした。じゃまだと感じて、こっそりラクダを傷つける計画を立てました。ついに彼らは、その奇跡のラクダを本当に傷つけてしまいました。預言者サーリフはとても悲しみました。人々に、悔い改めて変わるために三日間あたえられたと伝えました。でも彼らはがんこなままで、笑って信じませんでした。",
        "三日が過ぎると、悪い人たちにアッラーの罰が下りました。預言者サーリフと信じる人々は、先に町を出ていたので、無事でした。",
      ],
    },
    lesson: {
      id: "Pelajaran: sayangilah hewan dan jagalah amanah yang dipercayakan kepada kita.",
      en: "Lesson: love animals and guard the trust given to us.",
      ja: "教訓：動物をかわいがり、あずかった約束と責任を守ろう。",
    },
  },
  {
    n: 6,
    name: "Ibrahim",
    hook: {
      id: "Pencari Tuhan sejati dan pembangun Ka'bah",
      en: "The seeker of the true God and builder of the Kaaba",
      ja: "本当の神さまを探した人、カアバを建てた人",
    },
    story: {
      id: [
        "Nabi Ibrahim lahir di negeri yang penduduknya menyembah berhala. Ayah beliau sendiri adalah pembuat patung-patung berhala untuk dijual. Tetapi sejak kecil, Ibrahim sudah banyak berpikir dan suka bertanya tentang Tuhan yang sebenarnya.",
        "Ibrahim memperhatikan bintang yang bersinar, lalu hilang. “Ini bukan Tuhanku,” katanya. Bulan yang lebih besar pun akhirnya terbenam. Matahari yang paling besar juga tenggelam saat sore hari. Ibrahim pun yakin: Tuhanku adalah Allah, Pencipta langit dan bumi, yang tidak pernah hilang dan tidak pernah tidur.",
        "Suatu hari, ketika penduduk pergi merayakan hari besar mereka, Ibrahim menghancurkan berhala-berhala kecil dan menyisakan yang paling besar. Ketika ditanya, beliau ingin menunjukkan bahwa berhala tidak bisa bicara, tidak bisa makan, dan tidak bisa menolong siapa pun. Penduduk dan raja menjadi sangat marah.",
        "Raja memerintahkan Ibrahim dibakar di dalam api yang sangat besar. Tetapi Ibrahim yakin Allah akan menolongnya. Allah berfirman kepada api: “Jadilah dingin dan keselamatan bagi Ibrahim.” Api yang besar itu menjadi sejuk, dan Nabi Ibrahim keluar tanpa luka sedikit pun!",
        "Setelah selamat dari api, Nabi Ibrahim semakin yakin dan semakin berani berdakwah. Beliau pergi berpindah-pindah negeri, menemui banyak orang, dan selalu menyampaikan pesan yang sama: sembahlah Allah saja, Tuhan yang menciptakan kita semua. Banyak orang baik yang kemudian mengikuti ajaran beliau. Nabi Ibrahim kemudian hijrah, berpindah dari satu negeri ke negeri lain untuk menyebarkan ajaran Allah. Di usia yang sudah tua, Allah memberinya anak bernama Ismail. Bersama Ismail yang sudah besar, Nabi Ibrahim meninggikan fondasi Ka'bah di Makkah. Sambil bekerja, keduanya berdoa: “Ya Allah, terimalah amal kami, dan jadikanlah negeri ini negeri yang aman.”",
        "Allah juga menguji Nabi Ibrahim lewat mimpi untuk menyembelih Ismail. Ayah dan anak itu sama-sama taat dan sabar. Ketika akan dilaksanakan, Allah menggantinya dengan seekor domba yang besar. Peristiwa penuh kesabaran inilah yang kita rayakan setiap tahun pada hari raya Idul Adha.",
      ],
      en: [
        "Prophet Ibrahim was born in a land whose people worshipped idols. His own father was a maker of idol statues for sale. But since childhood, Ibrahim already thought a lot and liked asking questions about the real God.",
        "Ibrahim watched a star that shone, then disappeared. “This is not my God,” he said. The bigger moon also set in the end. The biggest sun also sank in the evening. Ibrahim became sure: my God is Allah, the Creator of the heavens and the earth, who never disappears and never sleeps.",
        "One day, when the people went away to celebrate their festival, Ibrahim smashed the small idols and left the biggest one. When he was questioned, he wanted to show that idols cannot speak, cannot eat, and cannot help anyone. The people and the king became very angry.",
        "The king ordered Ibrahim to be burned in a very big fire. But Ibrahim was sure Allah would help him. Allah said to the fire: “Be cool and a safety for Ibrahim.” The big fire became cool, and Prophet Ibrahim came out without a single wound!",
        "After being saved from the fire, Prophet Ibrahim became even more sure and even braver in preaching. He travelled from land to land, met many people, and always delivered the same message: worship Allah alone, the God who created us all. Many good people then followed his teaching. Prophet Ibrahim then migrated, moving from one land to another to spread Allah's teaching. In his old age, Allah gave him a son named Ismail. Together with Ismail, who had grown up, Prophet Ibrahim raised the foundations of the Kaaba in Makkah. While working, the two of them prayed: “O Allah, accept our deeds, and make this land a safe land.”",
        "Allah also tested Prophet Ibrahim through a dream, to sacrifice Ismail. The father and son were both obedient and patient. When it was about to be carried out, Allah replaced it with a big sheep. This event full of patience is what we celebrate every year on the feast of Eid al-Adha.",
      ],
      ja: [
        "預言者イブラーヒームは、人々が偶像を拝む国に生まれました。お父さん自身が、売るための偶像の像をつくる人でした。でもイブラーヒームは子どものころから、よく考え、本当の神さまについて質問するのが好きでした。",
        "イブラーヒームは、輝いては消える星を見ました。「これはわたしの神さまではない」と言いました。もっと大きな月も、最後には沈みました。一番大きな太陽も、夕方には沈みました。イブラーヒームは確信しました。わたしの神さまはアッラー、天と地をおつくりになったお方で、消えることも、ねむることもないお方です。",
        "ある日、人々がお祭りのために出かけたすきに、イブラーヒームは小さな偶像をこわし、一番大きなものだけを残しました。問いただされたとき、彼は見せたかったのです。偶像は話すことも、食べることも、だれかを助けることもできないと。人々と王さまはとても怒りました。",
        "王さまは、イブラーヒームを大きな火で焼くよう命じました。でもイブラーヒームは、アッラーが助けてくださると信じていました。アッラーは火におっしゃいました。「イブラーヒームにとって、涼しく、安全なものになれ。」大きな火は涼しくなり、預言者イブラーヒームは少しの傷もなく出てきました！",
        "火から助かったあと、預言者イブラーヒームはますます確信を深め、ますます勇敢に教えを説きました。国から国へ旅し、多くの人に会い、いつも同じことを伝えました。わたしたちみんなをおつくりになった神、アッラーだけを礼拝しなさい。多くのよい人々が彼の教えにしたがいました。預言者イブラーヒームは移住し、アッラーの教えを広めるために国から国へ移りました。年をとってから、アッラーはイスマーイールという息子をくださいました。大きくなったイスマーイールと一緒に、預言者イブラーヒームはマッカでカアバの土台を高くしました。働きながら、ふたりは祈りました。「アッラーよ、わたしたちの行いを受け入れてください。そしてこの土地を安全な土地にしてください。」",
        "アッラーはまた、イスマーイールを犠牲にする夢によって、預言者イブラーヒームを試されました。父と子はどちらも従順で、がまんづよい人でした。実行されようとしたとき、アッラーはそれを大きな羊に代えられました。このがまんに満ちた出来事を、わたしたちは毎年イード・アル＝アドハーのお祭りで祝います。",
      ],
    },
    lesson: {
      id: "Pelajaran: berani membela kebenaran dan yakin kepada Allah.",
      en: "Lesson: be brave to defend the truth and be sure of Allah.",
      ja: "教訓：勇気をもって真実を守り、アッラーを信じよう。",
    },
  },
  {
    n: 7,
    name: "Luth",
    hook: {
      id: "Mengajak kaumnya meninggalkan perbuatan buruk",
      en: "Invited his people to leave bad deeds behind",
      ja: "人々に悪い行いをやめるようすすめた預言者",
    },
    story: {
      id: [
        "Nabi Luth adalah keponakan Nabi Ibrahim. Allah mengutus beliau ke negeri Sodom. Penduduk negeri itu mempunyai kebiasaan yang sangat buruk: mereka suka berbuat keji dan merampok para musafir yang lewat di negeri mereka. Nabi Luth menasihati mereka berkali-kali dengan sabar: “Berhentilah berbuat buruk. Takutlah kepada Allah dan hiduplah dengan baik.” Tetapi penduduk Sodom menolak nasihat itu. Mereka malah mengancam akan mengusir Nabi Luth dan keluarganya dari negeri itu.",
        "Nabi Luth tinggal di tengah kaumnya dan menjadi tetangga yang baik. Beliau selalu menolong musafir yang kelelahan dan memberi makan orang yang lapar. Karena itu, beliau sangat sedih melihat kaumnya justru suka menyakiti tamu-tamu yang datang. Beliau terus menasihati mereka siang dan malam, berharap mereka mau berubah. Beliau berkata: “Wahai kaumku, Allah telah memberi kalian negeri yang subur dan rezeki yang banyak. Mengapa kalian membalas semua kebaikan itu dengan perbuatan yang buruk?”",
        "Suatu hari, datanglah tamu-tamu ke rumah Nabi Luth. Tamu-tamu itu sebenarnya adalah para malaikat yang dikirim Allah. Mereka menyampaikan kabar bahwa kaum yang terus berbuat jahat itu akan dihukum, dan keluarga Nabi Luth harus segera pergi meninggalkan kota.",
        "Malam itu, Nabi Luth pergi bersama keluarganya yang beriman. Mereka berjalan meninggalkan kota sebelum fajar tiba. Namun istri Nabi Luth tidak ikut taat — ia lebih memilih kaumnya yang jahat, sehingga ia tidak selamat.",
        "Dalam perjalanan malam itu, para malaikat berpesan agar mereka terus berjalan dan tidak menoleh ke belakang. Terdengar suara yang sangat dahsyat dari kota yang ditinggalkan. Keluarga Nabi Luth terus berjalan dengan hati yang berdoa, sampai mereka tiba di tempat yang aman ketika matahari terbit.",
        "Negeri yang penduduknya terus-menerus berbuat buruk itu akhirnya dihancurkan oleh hukuman Allah. Nabi Luth dan keluarganya yang beriman selamat, dan mereka memulai hidup baru di tempat yang aman.",
      ],
      en: [
        "Prophet Luth was the nephew of Prophet Ibrahim. Allah sent him to the land of Sodom. The people of that land had a very bad habit: they liked doing shameful deeds and robbing travellers who passed through their land. Prophet Luth advised them many times patiently: “Stop doing bad things. Fear Allah and live well.” But the people of Sodom refused that advice. They even threatened to drive Prophet Luth and his family out of the land.",
        "Prophet Luth lived among his people and was a good neighbour. He always helped tired travellers and fed hungry people. That is why he was very sad to see his people hurting the guests who came instead. He kept advising them day and night, hoping they would change. He said: “O my people, Allah has given you a fertile land and plenty of sustenance. Why do you repay all that kindness with bad deeds?”",
        "One day, guests came to Prophet Luth's house. Those guests were actually angels sent by Allah. They brought the news that the people who kept doing evil would be punished, and Prophet Luth's family had to leave the city quickly.",
        "That night, Prophet Luth left together with his family who believed. They walked away from the city before dawn came. But Prophet Luth's wife did not join in obedience — she chose her wicked people instead, so she was not saved.",
        "On that night journey, the angels told them to keep walking and not look back. A tremendous sound was heard from the city they had left. Prophet Luth's family kept walking with praying hearts, until they arrived at a safe place when the sun rose.",
        "The land whose people kept on doing bad things was finally destroyed by Allah's punishment. Prophet Luth and his family who believed were safe, and they began a new life in a safe place.",
      ],
      ja: [
        "預言者ルートは、預言者イブラーヒームのおいです。アッラーは彼をソドムの地へ送られました。その地の人々にはとても悪い習慣がありました。恥ずべき行いをしたり、自分たちの地を通る旅人を襲って奪ったりするのが好きだったのです。預言者ルートは、がまんづよく何度も注意しました。「悪いことをやめなさい。アッラーを恐れ、よく生きなさい。」しかしソドムの人々はその注意をこばみました。それどころか、預言者ルートとその家族を地から追い出すとおどしました。",
        "預言者ルートは人々のなかにすみ、よい隣人でした。疲れた旅人をいつも助け、おなかをすかせた人に食べ物を与えました。だから、やって来る客を人々が傷つけるのを見て、とても悲しみました。昼も夜も注意しつづけ、人々が変わることを願いました。彼は言いました。「人々よ、アッラーはあなた方に豊かな地とたくさんの糧をくださいました。なぜそのすべての親切に、悪い行いで返すのですか？」",
        "ある日、預言者ルートの家に客が来ました。その客は実は、アッラーから送られた天使たちでした。悪をしつづける人々は罰せられ、預言者ルートの家族は急いで町を出なければならない、という知らせを持ってきました。",
        "その夜、預言者ルートは信じる家族と一緒に出発しました。夜明け前に町から歩いて離れました。しかし預言者ルートの妻はしたがいませんでした。悪い人々のほうを選んだので、助かりませんでした。",
        "その夜の旅のなかで、天使たちは、歩きつづけて後ろをふりかえらないよう言いました。置いてきた町から、すさまじい音が聞こえました。預言者ルートの家族は祈る心で歩きつづけ、太陽がのぼるころ、安全な場所に着きました。",
        "悪い行いをしつづけた人々の地は、ついにアッラーの罰によって滅ぼされました。預言者ルートと信じる家族は無事で、安全な場所で新しい生活をはじめました。",
      ],
    },
    lesson: {
      id: "Pelajaran: jauhi perbuatan buruk dan dengarkan nasihat baik.",
      en: "Lesson: stay away from bad deeds and listen to good advice.",
      ja: "教訓：悪い行いから離れて、よい注意に耳をかたむけよう。",
    },
  },
  {
    n: 8,
    name: "Ismail",
    hook: {
      id: "Anak yang sabar, sumber air Zamzam muncul untuknya",
      en: "The patient child, for whom the Zamzam spring appeared",
      ja: "がまんづよい子ども、彼のためにザムザムの水がわいた",
    },
    story: {
      id: [
        "Nabi Ismail adalah anak Nabi Ibrahim. Saat Ismail masih bayi mungil, Nabi Ibrahim membawanya bersama Ibu Hajar ke sebuah lembah kering bernama Makkah, atas perintah Allah. Di lembah itu belum ada rumah, belum ada pohon, dan belum ada air sama sekali.",
        "Nabi Ibrahim meninggalkan mereka di sana dengan bekal yang sedikit, sambil berdoa agar Allah selalu menjaga keluarganya. Ketika air habis dan bayi Ismail menangis karena kehausan, Ibu Hajar tidak menyerah. Beliau segera berlari mencari air.",
        "Ibu Hajar berlari naik ke bukit Shafa dan melihat ke sekeliling, lalu turun dan berlari lagi ke bukit Marwah. Bolak-balik beliau berlari sampai tujuh kali. Perjuangan Ibu Hajar yang penuh kasih ini sekarang kita kenang dalam ibadah sa'i pada haji dan umrah.",
        "Setelah itu, atas izin Allah, memancarlah air dari tanah di dekat kaki bayi Ismail. Air itu adalah air Zamzam yang penuh berkah. Sampai hari ini, air Zamzam tidak pernah kering dan diminum oleh jutaan orang dari seluruh dunia. Ibu Hajar sangat bersyukur kepada Allah.",
        "Kemudian datanglah suku Jurhum yang sedang berjalan mencari air. Mereka meminta izin untuk tinggal di dekat Zamzam, dan lembah Makkah yang tadinya sepi pun mulai ramai. Ismail tumbuh besar di sana. Beliau menjadi pemuda yang pandai memanah dan fasih berbahasa Arab. Ismail tumbuh menjadi anak yang sehat dan pemberani. Beliau belajar berburu dan memanah dari orang-orang Jurhum, dan beliau juga mengajari mereka banyak kebaikan. Setiap ada musafir yang datang ke Makkah, Ismail menyambutnya dengan ramah, seperti sifat ayah dan ibunya.",
        "Ketika Nabi Ibrahim datang berkunjung, Ismail yang sudah dewasa membantu ayahnya meninggikan fondasi Ka'bah. Sambil mengangkat batu demi batu, ayah dan anak itu berdoa bersama: “Ya Allah, terimalah amal dari kami.” Ka'bah itulah yang menjadi kiblat sholat kita sampai sekarang.",
      ],
      en: [
        "Prophet Ismail was the son of Prophet Ibrahim. When Ismail was still a tiny baby, Prophet Ibrahim took him together with Mother Hajar to a dry valley called Makkah, at Allah's command. In that valley there were no houses yet, no trees yet, and no water at all.",
        "Prophet Ibrahim left them there with a little provision, while praying that Allah would always guard his family. When the water ran out and baby Ismail cried from thirst, Mother Hajar did not give up. She quickly ran to look for water.",
        "Mother Hajar ran up the hill of Shafa and looked around, then came down and ran again to the hill of Marwah. Back and forth she ran, up to seven times. Mother Hajar's loving struggle is now remembered in the sa'i ritual of hajj and umrah.",
        "After that, by Allah's permission, water gushed from the ground near baby Ismail's feet. That water is the blessed Zamzam water. Until today, Zamzam water never dries up and is drunk by millions of people from all over the world. Mother Hajar was very thankful to Allah.",
        "Then came the tribe of Jurhum, who were travelling in search of water. They asked permission to stay near Zamzam, and the Makkah valley that had been quiet began to be lively. Ismail grew up there. He became a young man who was good at archery and fluent in Arabic. Ismail grew into a healthy and brave child. He learned hunting and archery from the Jurhum people, and he also taught them many good things. Whenever a traveller came to Makkah, Ismail welcomed him warmly, just like his father's and mother's character.",
        "When Prophet Ibrahim came to visit, Ismail, who was grown up, helped his father raise the foundations of the Kaaba. While lifting stone after stone, the father and son prayed together: “O Allah, accept the deeds from us.” That Kaaba is the qibla of our prayers until now.",
      ],
      ja: [
        "預言者イスマーイールは、預言者イブラーヒームの息子です。イスマーイールがまだ小さな赤ちゃんのとき、預言者イブラーヒームは、アッラーのご命令で、母ハージャルと一緒に彼をマッカという乾いた谷へ連れていきました。その谷にはまだ家もなく、木もなく、水がまったくありませんでした。",
        "預言者イブラーヒームは、少しの食料とともにふたりを残し、アッラーがいつも家族を守ってくださるよう祈りました。水がなくなり、赤ちゃんのイスマーイールがのどの渇きで泣くと、母ハージャルはあきらめませんでした。すぐに水を探しに走りました。",
        "母ハージャルはサファーの丘に走ってのぼり、まわりを見まわし、それから下りてマルワの丘へまた走りました。行ったり来たり、七回まで走りました。愛に満ちた母ハージャルの努力は、今、ハッジとウムラのサイーという行いで覚えられています。",
        "そのあと、アッラーのお許しによって、赤ちゃんのイスマーイールの足もとの地面から水がふき出しました。その水が、祝福されたザムザムの水です。今でも、ザムザムの水はかれることなく、世界中の何百万もの人々に飲まれています。母ハージャルはアッラーにとても感謝しました。",
        "やがて、水を探して旅していたジュルフム族がやってきました。ザムザムのそばに住む許しを求め、静かだったマッカの谷はにぎわいはじめました。イスマーイールはそこで育ちました。弓が上手で、アラビア語が流ちょうな若者になりました。イスマーイールは元気で勇敢な子どもに育ちました。ジュルフムの人々から狩りと弓を学び、彼らにも多くのよいことを教えました。旅人がマッカに来るたび、イスマーイールは父や母のように温かく迎えました。",
        "預言者イブラーヒームが訪ねてきたとき、大人になったイスマーイールは、父がカアバの土台を高くするのを手伝いました。石をひとつひとつ持ち上げながら、父と子は一緒に祈りました。「アッラーよ、わたしたちの行いを受け入れてください。」そのカアバが、今でもわたしたちの礼拝のキブラです。",
      ],
    },
    lesson: {
      id: "Pelajaran: sabar dan patuh kepada orang tua itu indah.",
      en: "Lesson: being patient and obedient to parents is beautiful.",
      ja: "教訓：がまんづよく、親にしたがうことは美しいこと。",
    },
  },
  {
    n: 9,
    name: "Ishaq",
    hook: {
      id: "Kabar gembira untuk Ibrahim dan Sarah",
      en: "Glad tidings for Ibrahim and Sarah",
      ja: "イブラーヒームとサラへの、うれしい知らせ",
    },
    story: {
      id: [
        "Nabi Ibrahim dan istrinya, Sarah, sudah sangat tua. Rambut mereka sudah memutih dan badan mereka sudah lemah. Suatu hari, datanglah tamu-tamu istimewa ke rumah Nabi Ibrahim. Tamu-tamu itu sebenarnya adalah para malaikat yang datang membawa kabar gembira. Nabi Ibrahim sangat gembira menyambut mereka, karena beliau memang terkenal suka menjamu tamu.",
        "Nabi Ibrahim menyambut para tamu itu dengan sangat baik dan menyajikan makanan yang lezat. Setelah itu, para malaikat menyampaikan kabar yang mengejutkan: Sarah akan melahirkan seorang anak laki-laki bernama Ishaq. Mendengar kabar itu, Sarah tertawa heran. Bagaimana mungkin ia bisa mempunyai anak, sedangkan usianya sudah sangat tua? Para malaikat menenangkan Sarah: jangan takut, kabar ini benar-benar datang dari Allah.",
        "Tetapi bagi Allah, tidak ada yang mustahil. Apa pun yang Allah kehendaki pasti terjadi. Tidak lama kemudian, Sarah benar-benar mengandung dan melahirkan seorang bayi laki-laki yang sehat. Bayi itu diberi nama Ishaq, seperti kabar dari malaikat. Seluruh keluarga bersyukur dan bergembira menyambut kelahiran bayi yang sudah lama dinanti itu.",
        "Ishaq tumbuh menjadi anak yang saleh dan lembut hati. Beliau belajar menyembah Allah dari ayahnya, Nabi Ibrahim. Beliau selalu berkata baik, suka menolong, dan tidak pernah menyakiti siapa pun. Beliau juga rajin beribadah sejak kecil dan selalu membantu orang yang membutuhkan. Semua orang senang berada di dekat beliau.",
        "Setelah dewasa, Allah memilih Ishaq menjadi seorang nabi. Beliau mengajak kaumnya untuk menyembah Allah saja dan berbuat baik kepada sesama, meneruskan ajaran ayahnya dengan penuh kesabaran. Kaumnya menghormati beliau karena kelembutan dan kejujuran beliau.",
        "Dari keturunan Nabi Ishaq, lahirlah Nabi Ya'qub. Dari Ya'qub kemudian lahir nabi-nabi Bani Israil yang banyak jumlahnya. Sungguh, kabar gembira yang membuat Sarah tertawa itu menjadi awal dari kebaikan yang sangat panjang. Semua itu terjadi karena Allah selalu menepati janji-Nya kepada hamba yang sabar dan taat.",
      ],
      en: [
        "Prophet Ibrahim and his wife, Sarah, were already very old. Their hair had turned white and their bodies had grown weak. One day, special guests came to Prophet Ibrahim's house. Those guests were actually angels who came bringing glad tidings. Prophet Ibrahim was very happy to welcome them, because he was indeed famous for loving to host guests.",
        "Prophet Ibrahim welcomed the guests very well and served delicious food. After that, the angels delivered surprising news: Sarah would give birth to a baby boy named Ishaq. Hearing that news, Sarah laughed in wonder. How could she have a child, when she was already so old? The angels calmed Sarah: do not be afraid, this news truly comes from Allah.",
        "But for Allah, nothing is impossible. Whatever Allah wills will surely happen. Not long after, Sarah truly became pregnant and gave birth to a healthy baby boy. The baby was named Ishaq, just like the angels' news. The whole family was thankful and joyful to welcome the birth of the baby they had waited for so long.",
        "Ishaq grew into a pious and gentle-hearted child. He learned to worship Allah from his father, Prophet Ibrahim. He always spoke kindly, liked helping, and never hurt anyone. He also worshipped diligently from childhood and always helped people in need. Everyone was happy to be near him.",
        "After he grew up, Allah chose Ishaq to be a prophet. He invited his people to worship Allah alone and do good to others, continuing his father's teaching with full patience. His people respected him because of his gentleness and honesty.",
        "From the descendants of Prophet Ishaq came Prophet Ya'qub. From Ya'qub then came the many prophets of Bani Israil. Truly, the glad tidings that made Sarah laugh became the beginning of a very long chain of goodness. All of that happened because Allah always keeps His promise to servants who are patient and obedient.",
      ],
      ja: [
        "預言者イブラーヒームと妻のサラは、もうとても年をとっていました。髪は白くなり、体も弱くなっていました。ある日、預言者イブラーヒームの家に特別な客が来ました。その客は実は、うれしい知らせを持ってきた天使たちでした。預言者イブラーヒームは客をもてなすのが好きなことで有名だったので、とても喜んで迎えました。",
        "預言者イブラーヒームは客をとても手厚く迎え、おいしい食事を出しました。そのあと、天使たちは驚くような知らせを伝えました。サラが、イスハークという名前の男の子を産むというのです。その知らせを聞いて、サラは不思議で笑いました。こんなに年をとっているのに、どうして子どもができるのでしょう？天使たちはサラをなだめました。恐れないでください、この知らせは本当にアッラーからのものです。",
        "でもアッラーにとって、不可能なことはありません。アッラーが望むことは、必ず起こります。ほどなくして、サラは本当に身ごもり、元気な男の子を産みました。赤ちゃんは、天使の知らせのとおり、イスハークと名づけられました。家族みんなが感謝し、長く待ち望んだ赤ちゃんの誕生を喜びました。",
        "イスハークは、敬虔で心のやさしい子どもに育ちました。父の預言者イブラーヒームから、アッラーを礼拝することを学びました。いつもやさしく話し、助けるのが好きで、だれも傷つけませんでした。子どものころから熱心に礼拝し、困っている人をいつも助けました。みんな、彼のそばにいるのが好きでした。",
        "大人になると、アッラーはイスハークを預言者に選ばれました。彼は人々に、アッラーだけを礼拝し、人によくするようすすめ、父の教えをがまんづよく受けつぎました。人々は、そのやさしさと正直さのゆえに、彼を尊敬しました。",
        "預言者イスハークの子孫から、預言者ヤアクーブが生まれました。ヤアクーブからは、バニー・イスラーイールの多くの預言者たちが生まれました。本当に、サラを笑わせたうれしい知らせは、とても長い恵みの始まりになりました。すべては、アッラーが、がまんづよく従順な僕への約束をいつも守られるからです。",
      ],
    },
    lesson: {
      id: "Pelajaran: Allah Maha Kuasa memberi kabar gembira kapan saja.",
      en: "Lesson: Allah is All-Powerful to give glad tidings at any time.",
      ja: "教訓：アッラーはいつでもうれしい知らせをくださる力のあるお方。",
    },
  },
  {
    n: 10,
    name: "Ya'qub",
    hook: {
      id: "Ayah yang sangat sabar menanti Yusuf",
      en: "The very patient father waiting for Yusuf",
      ja: "ユースフを待ちつづけた、がまんづよいお父さん",
    },
    story: {
      id: [
        "Nabi Ya'qub adalah anak Nabi Ishaq. Beliau mempunyai nama lain, yaitu Israil, dan anak cucunya dikenal sebagai Bani Israil. Nabi Ya'qub adalah seorang ayah yang sangat penyayang. Beliau mempunyai dua belas orang anak. Sejak muda beliau rajin beribadah dan sangat berbakti kepada ayahnya, Nabi Ishaq.",
        "Di antara anak-anaknya, Yusuf adalah anak kesayangan yang cerdas dan saleh. Nabi Ya'qub sering mengumpulkan anak-anaknya dan menasihati mereka agar selalu menyembah Allah dan saling menyayangi sebagai saudara. Beliau mengajarkan anak-anaknya berdoa dan mengingat Allah setiap hari.",
        "Suatu hari, Yusuf hilang. Kakak-kakaknya pulang membawa kabar bohong bahwa Yusuf telah dimakan serigala. Nabi Ya'qub sangat sedih. Bertahun-tahun beliau menangis merindukan Yusuf, sampai matanya memutih dan beliau tidak bisa melihat lagi. Setiap hari beliau memandangi jalan, berharap Yusuf pulang. Walaupun hatinya pedih, lisannya tidak pernah berhenti berzikir.",
        "Walaupun sedih dan tidak bisa melihat, Nabi Ya'qub tidak pernah berhenti berdoa. Beliau berkata kepada anak-anaknya: “Janganlah kalian berputus asa dari rahmat Allah. Pergilah dan carilah Yusuf.” Beliau yakin Allah pasti mempertemukan mereka kembali. Beliau juga melarang anak-anaknya berputus asa, karena putus asa adalah sifat orang yang tidak percaya kepada Allah.",
        "Akhirnya datang kabar yang sangat membahagiakan: Yusuf masih hidup dan telah menjadi bendahara di negeri Mesir! Anak-anaknya membawa pulang baju Yusuf. Nabi Ya'qub bahkan sudah mencium bau baju Yusuf dari jauh sebelum anak-anaknya tiba, dan hatinya langsung penuh harapan. Ketika baju itu diusapkan ke wajah Nabi Ya'qub, atas izin Allah matanya sembuh dan beliau bisa melihat lagi.",
        "Seluruh keluarga Nabi Ya'qub kemudian berkumpul kembali di Mesir dengan penuh kebahagiaan. Sebelum wafat, beliau berpesan kepada anak-anaknya agar tetap menyembah Allah sampai akhir hayat. Pesan yang indah dari seorang ayah yang sangat sabar. Kesabaran beliau selama bertahun-tahun akhirnya berbuah pertemuan yang sangat indah.",
      ],
      en: [
        "Prophet Ya'qub was the son of Prophet Ishaq. He had another name, Israil, and his descendants are known as Bani Israil. Prophet Ya'qub was a very loving father. He had twelve children. Since his youth he worshipped diligently and was very devoted to his father, Prophet Ishaq.",
        "Among his children, Yusuf was the beloved child who was smart and pious. Prophet Ya'qub often gathered his children and advised them to always worship Allah and love one another as siblings. He taught his children to pray and remember Allah every day.",
        "One day, Yusuf went missing. His older brothers came home bringing the false news that Yusuf had been eaten by a wolf. Prophet Ya'qub was very sad. For years he cried, longing for Yusuf, until his eyes turned white and he could not see anymore. Every day he gazed at the road, hoping Yusuf would come home. Even though his heart ached, his tongue never stopped remembering Allah.",
        "Even though he was sad and could not see, Prophet Ya'qub never stopped praying. He said to his children: “Do not despair of Allah's mercy. Go and look for Yusuf.” He was sure Allah would surely bring them together again. He also forbade his children from despairing, because despair is the trait of people who do not believe in Allah.",
        "Finally, very happy news came: Yusuf was still alive and had become the treasurer in the land of Egypt! His children brought home Yusuf's shirt. Prophet Ya'qub even smelled the scent of Yusuf's shirt from far away before his children arrived, and his heart was immediately full of hope. When the shirt was wiped over Prophet Ya'qub's face, by Allah's permission his eyes healed and he could see again.",
        "Prophet Ya'qub's whole family then gathered again in Egypt full of happiness. Before he passed away, he advised his children to keep worshipping Allah until the end of their lives. A beautiful message from a very patient father. His patience over the years finally bore fruit in a very beautiful reunion.",
      ],
      ja: [
        "預言者ヤアクーブは、預言者イスハークの息子です。イスラーイールという別の名前もあり、その子孫はバニー・イスラーイールとして知られています。預言者ヤアクーブは、とても愛情深いお父さんでした。子どもは12人いました。若いころから熱心に礼拝し、父の預言者イスハークにとても孝行でした。",
        "子どもたちのなかで、ユースフはかしこくて敬虔な、大切な子でした。預言者ヤアクーブはよく子どもたちを集めて、アッラーをいつも礼拝し、きょうだいとして互いを愛し合うよう注意しました。子どもたちに、毎日祈り、アッラーを思い出すことを教えました。",
        "ある日、ユースフがいなくなりました。兄たちは、ユースフがオオカミに食べられたという嘘の知らせを持って帰ってきました。預言者ヤアクーブはとても悲しみました。何年も、ユースフを恋しく思って泣きつづけ、目は白くなって見えなくなりました。毎日、道を見つめて、ユースフが帰ってくるのを待ちました。心は痛んでも、口はアッラーを唱えることをやめませんでした。",
        "悲しくて目が見えなくても、預言者ヤアクーブは祈ることをやめませんでした。子どもたちに言いました。「アッラーの慈悲に絶望してはいけません。行って、ユースフを探しなさい。」アッラーがきっと再び会わせてくださると信じていました。また、絶望はアッラーを信じない人の性質だからと、子どもたちが絶望するのを禁じました。",
        "ついに、とてもうれしい知らせが来ました。ユースフは生きていて、エジプトの国で財務大臣になっていたのです！子どもたちはユースフのシャツを持って帰りました。預言者ヤアクーブは、子どもたちが着く前から、遠くでユースフのシャツの香りを感じ、心はすぐに希望でいっぱいになりました。そのシャツを預言者ヤアクーブの顔にあてると、アッラーのお許しによって目は治り、また見えるようになりました。",
        "預言者ヤアクーブの家族全員は、幸せいっぱいにエジプトで再び集まりました。亡くなる前に、彼は子どもたちに、命の終わりまでアッラーを礼拝しつづけるよう言いのこしました。とてもがまんづよいお父さんからの、美しい言いつけです。何年もの彼の忍耐は、ついに、とても美しい再会という実を結びました。",
      ],
    },
    lesson: {
      id: "Pelajaran: sabar dan jangan pernah berhenti berdoa.",
      en: "Lesson: be patient and never stop praying.",
      ja: "教訓：がまんづよく、祈ることをやめないでいよう。",
    },
  },
  {
    n: 11,
    name: "Yusuf",
    hook: {
      id: "Pandai menafsirkan mimpi dan suka memaafkan",
      en: "Skilled at interpreting dreams and quick to forgive",
      ja: "夢をとくのが上手で、ゆるすことが大好きな預言者",
    },
    story: {
      id: [
        "Ketika masih kecil, Nabi Yusuf bermimpi melihat sebelas bintang, matahari, dan bulan sujud kepadanya. Ayahnya, Nabi Ya'qub, berpesan agar mimpi istimewa itu tidak diceritakan kepada kakak-kakaknya. Mimpi itu adalah tanda bahwa kelak Yusuf akan menjadi orang yang mulia.",
        "Kakak-kakak Yusuf merasa iri karena Yusuf sangat disayangi ayah mereka. Suatu hari mereka membawa Yusuf pergi bermain, lalu memasukkannya ke dalam sumur yang dalam dan gelap. Yusuf kecil sendirian di dalam sumur, tetapi Allah selalu menjaganya. Di dalam sumur yang gelap itu, Yusuf berdoa kepada Allah agar diselamatkan.",
        "Sebuah kafilah yang lewat menemukan Yusuf di dalam sumur dan membawanya ke negeri Mesir. Di sana Yusuf tinggal di rumah seorang pembesar. Yusuf tumbuh menjadi pemuda yang tampan, jujur, dan sangat dipercaya oleh majikannya. Beliau bekerja dengan rajin dan tidak pernah berbohong, sehingga semua orang di rumah itu menyayangi beliau.",
        "Istri sang pembesar menggoda Yusuf untuk berbuat buruk, tetapi Yusuf menolak karena takut kepada Allah. Walaupun Yusuf tidak bersalah, beliau dimasukkan ke penjara. Di dalam penjara, Yusuf menafsirkan mimpi dua orang tahanan, dan tafsirnya terbukti benar. Di penjara pun Yusuf tetap berbuat baik: beliau menolong tahanan lain dan mengajak mereka menyembah Allah.",
        "Raja Mesir bermimpi melihat tujuh ekor sapi gemuk dimakan tujuh ekor sapi kurus, dan tujuh tangkai gandum hijau serta tujuh tangkai yang kering. Hanya Yusuf yang bisa menafsirkannya: akan datang tujuh tahun subur, lalu tujuh tahun paceklik. Raja pun mengangkat Yusuf menjadi bendahara negeri. Yusuf bekerja keras menyimpan gandum untuk menghadapi masa sulit. Berkat persiapan Yusuf, negeri Mesir dan negeri-negeri di sekitarnya selamat dari kelaparan.",
        "Ketika paceklik tiba, kakak-kakak Yusuf datang ke Mesir untuk membeli gandum. Akhirnya Yusuf memperkenalkan dirinya kepada mereka — tetapi beliau tidak marah sedikit pun. Beliau memaafkan kakak-kakaknya dan mengajak seluruh keluarga besarnya pindah ke Mesir. Keluarga Nabi Ya'qub pun berkumpul lagi dengan penuh kebahagiaan.",
      ],
      en: [
        "When he was still small, Prophet Yusuf dreamed of seeing eleven stars, the sun, and the moon bowing down to him. His father, Prophet Ya'qub, told him not to tell that special dream to his older brothers. That dream was a sign that one day Yusuf would become a noble person.",
        "Yusuf's older brothers felt jealous because Yusuf was greatly loved by their father. One day they took Yusuf out to play, then put him into a deep and dark well. Little Yusuf was alone inside the well, but Allah always guarded him. In that dark well, Yusuf prayed to Allah to be saved.",
        "A passing caravan found Yusuf in the well and took him to the land of Egypt. There Yusuf lived in the house of an official. Yusuf grew into a handsome, honest young man who was deeply trusted by his master. He worked diligently and never lied, so everyone in that house loved him.",
        "The official's wife tempted Yusuf to do bad, but Yusuf refused because he feared Allah. Even though Yusuf was innocent, he was put into prison. In prison, Yusuf interpreted the dreams of two prisoners, and his interpretation proved true. Even in prison Yusuf kept doing good: he helped other prisoners and invited them to worship Allah.",
        "The king of Egypt dreamed of seeing seven fat cows eaten by seven thin cows, and seven green ears of grain and seven dry ones. Only Yusuf could interpret it: seven years of plenty would come, then seven years of famine. The king then appointed Yusuf as the treasurer of the land. Yusuf worked hard storing grain to face the hard times. Thanks to Yusuf's preparation, the land of Egypt and the lands around it were saved from hunger.",
        "When the famine came, Yusuf's older brothers came to Egypt to buy grain. In the end, Yusuf introduced himself to them — but he was not angry at all. He forgave his older brothers and invited his whole big family to move to Egypt. Prophet Ya'qub's family gathered again full of happiness.",
      ],
      ja: [
        "まだ小さいころ、預言者ユースフは、11の星と太陽と月が自分におじぎをする夢を見ました。父の預言者ヤアクーブは、その特別な夢を兄たちに話さないよう言いました。その夢は、ユースフが将来とうとい人になるしるしでした。",
        "兄たちは、ユースフが父に深く愛されているので、ねたみました。ある日、兄たちはユースフを遊びに連れ出し、深くて暗い井戸の中に入れてしまいました。小さなユースフは井戸の中でひとりぼっちでしたが、アッラーはいつも彼を守っていました。暗い井戸の中で、ユースフは助けをアッラーに祈りました。",
        "通りかかった隊商が井戸の中でユースフを見つけ、エジプトの国へ連れていきました。そこでユースフは、ある役人の家に住みました。ユースフはハンサムで正直な若者に育ち、主人にとても信頼されました。まじめに働き、決して嘘をつかなかったので、その家の人はみな彼を愛しました。",
        "役人の妻がユースフを悪いことにさそいましたが、ユースフはアッラーを恐れてこばみました。ユースフは悪くなかったのに、牢屋に入れられてしまいました。牢屋の中で、ユースフはふたりの囚人の夢をとき、その解釈は本当になりました。牢屋でもユースフはよいことをしつづけました。ほかの囚人を助け、アッラーを礼拝するようすすめました。",
        "エジプトの王さまは、7頭の太った牛が7頭のやせた牛に食べられ、7本の緑の麦の穂と7本のかれた穂が出てくる夢を見ました。それをとけたのはユースフだけでした。7年の豊作が来て、そのあと7年のききんが来るという意味です。王さまはユースフを国の財務大臣にしました。ユースフは、つらい時期にそなえて麦を蓄えるため一生けんめい働きました。ユースフの準備のおかげで、エジプトの国もまわりの国々も飢えから救われました。",
        "ききんが来ると、ユースフの兄たちは麦を買いにエジプトへ来ました。ついにユースフは自分がだれかを明かしました。でも、少しも怒りませんでした。兄たちをゆるし、大きな家族全員にエジプトへ移るようすすめました。預言者ヤアクーブの家族は、幸せいっぱいに再び集まりました。",
      ],
    },
    lesson: {
      id: "Pelajaran: memaafkan kesalahan orang lain itu mulia.",
      en: "Lesson: forgiving other people's mistakes is noble.",
      ja: "教訓：人のまちがいをゆるすことは、とうといこと。",
    },
  },
  {
    n: 12,
    name: "Ayyub",
    hook: {
      id: "Sangat sabar ketika sakit dan kehilangan harta",
      en: "Very patient when sick and losing his wealth",
      ja: "病気になり財産をなくしても、とてもがまんづよかった預言者",
    },
    story: {
      id: [
        "Nabi Ayyub adalah orang yang sangat kaya. Beliau mempunyai banyak hewan ternak, tanah yang luas, dan anak-anak yang banyak. Walaupun kaya raya, Nabi Ayyub tetap rendah hati, sangat dermawan, dan rajin beribadah kepada Allah. Setiap hari beliau memberi makan orang miskin dan membantu tetangga yang kesusahan.",
        "Kemudian Allah menguji Nabi Ayyub dengan ujian yang sangat berat. Hartanya habis, anak-anaknya meninggal, dan beliau jatuh sakit selama bertahun-tahun. Badan beliau menjadi lemah dan sakit, tetapi hati beliau tetap kuat dan penuh iman. Teman-teman beliau satu per satu pergi menjauh. Hanya istrinya yang tetap tinggal di sisinya.",
        "Dalam masa yang sulit itu, istri Nabi Ayyub selalu setia menemani dan merawatnya dengan sabar. Beliau bekerja keras untuk memenuhi kebutuhan mereka berdua dan tidak pernah meninggalkan Nabi Ayyub sendirian. Kadang beliau menangis karena lelah, tetapi beliau cepat-cepat menguatkan hati suaminya dengan kata-kata yang baik.",
        "Selama sakit, Nabi Ayyub tidak pernah mengeluh dan tidak pernah berhenti berdoa. Beliau tidak menyalahkan siapa pun. Beliau yakin bahwa Allah Maha Penyayang dan pasti mendengar doa hamba-Nya yang sabar. Beliau berdoa dengan doa yang indah: “Ya Allah, aku ditimpa penyakit, dan Engkau adalah Tuhan Yang Maha Penyayang.”",
        "Suatu hari, Allah memerintahkan Nabi Ayyub untuk menghentakkan kakinya ke tanah. Dari tanah itu memancarlah air yang sejuk dan bersih! Nabi Ayyub mandi dan minum dari air itu. Airnya terasa segar sekali. Atas izin Allah, penyakit beliau sembuh dan luka-luka di badan beliau berangsur membaik hari demi hari.",
        "Setelah itu, Allah mengembalikan kebahagiaan Nabi Ayyub. Beliau dikaruniai kesehatan, harta, dan keturunan lagi. Kesabaran Nabi Ayyub menjadi teladan bagi semua orang yang sedang sakit atau menghadapi kesusahan. Sampai sekarang, nama Nabi Ayyub selalu disebut setiap kali orang membicarakan kesabaran.",
      ],
      en: [
        "Prophet Ayyub was a very rich man. He had many livestock, wide lands, and many children. Even though he was very rich, Prophet Ayyub stayed humble, was very generous, and worshipped Allah diligently. Every day he fed poor people and helped neighbours in trouble.",
        "Then Allah tested Prophet Ayyub with a very heavy test. His wealth was gone, his children passed away, and he fell sick for many years. His body became weak and ill, but his heart stayed strong and full of faith. His friends went away one by one. Only his wife stayed by his side.",
        "In that hard time, Prophet Ayyub's wife always stayed loyal, accompanying and caring for him patiently. She worked hard to provide for the two of them and never left Prophet Ayyub alone. Sometimes she cried from tiredness, but she quickly strengthened her husband's heart with kind words.",
        "While sick, Prophet Ayyub never complained and never stopped praying. He did not blame anyone. He was sure that Allah is Most Merciful and surely hears the prayers of His patient servant. He prayed with a beautiful prayer: “O Allah, I have been touched by illness, and You are the Most Merciful of all.”",
        "One day, Allah told Prophet Ayyub to strike his foot on the ground. From that ground gushed cool, clean water! Prophet Ayyub bathed and drank from that water. The water tasted so fresh. By Allah's permission, his illness healed and the wounds on his body gradually got better day by day.",
        "After that, Allah returned happiness to Prophet Ayyub. He was blessed with health, wealth, and descendants again. Prophet Ayyub's patience became an example for everyone who is sick or facing hardship. Until now, Prophet Ayyub's name is always mentioned whenever people talk about patience.",
      ],
      ja: [
        "預言者アイユーブは、とても豊かな人でした。家畜もたくさん、広い土地も、子どももたくさんいました。たいへん豊かでも、預言者アイユーブは謙虚なままで、とても気前がよく、アッラーを熱心に礼拝しました。毎日、貧しい人に食べ物を与え、困っている隣人を助けました。",
        "それからアッラーは、預言者アイユーブをとても重い試練で試されました。財産はなくなり、子どもたちは亡くなり、彼は何年も病気になりました。体は弱く病んでいましたが、心は強く、信仰で満ちていました。友だちはひとり、またひとりと離れていきました。そばに残ったのは妻だけでした。",
        "そのつらい時期、預言者アイユーブの妻はいつも忠実に付きそい、がまんづよく世話をしました。ふたりのために一生けんめい働き、預言者アイユーブを決してひとりにしませんでした。疲れて泣くこともありましたが、すぐにやさしい言葉で夫の心を励ましました。",
        "病気のあいだ、預言者アイユーブは決して不平を言わず、祈ることをやめませんでした。だれのことも責めませんでした。アッラーは最も慈悲深いお方で、がまんづよい僕の祈りを必ず聞いてくださると信じていました。彼は美しい祈りを唱えました。「アッラーよ、わたしは病に触れられました。あなたは最も慈悲深いお方です。」",
        "ある日、アッラーは預言者アイユーブに、足で地面を踏むようお命じになりました。その地面から、冷たくきれいな水がふき出しました！預言者アイユーブはその水で体を洗い、飲みました。水はとてもさわやかでした。アッラーのお許しによって病気は治り、体の傷も日に日によくなっていきました。",
        "そのあと、アッラーは預言者アイユーブに幸せをもどしてくださいました。健康も、財産も、子孫も、また授かりました。預言者アイユーブの忍耐は、病気の人や苦しみに直面しているすべての人のお手本になりました。今でも、忍耐の話になると、預言者アイユーブの名前はいつも出てきます。",
      ],
    },
    lesson: {
      id: "Pelajaran: sabar saat sakit dan susah, dan terus berdoa.",
      en: "Lesson: be patient when sick and in hardship, and keep praying.",
      ja: "教訓：病気のときも苦しいときも、がまんして祈りつづけよう。",
    },
  },
  {
    n: 13,
    name: "Syu'aib",
    hook: {
      id: "Mengajak orang jujur dalam jual beli",
      en: "Invited people to be honest in trade",
      ja: "商売で正直になるよう人々にすすめた預言者",
    },
    story: {
      id: [
        "Nabi Syu'aib diutus oleh Allah kepada penduduk Madyan dan penduduk Aikah yang tinggal di dekat hutan yang lebat. Beliau dikenal sebagai nabi yang pandai berbicara dengan lembut dan jelas, sehingga nasihatnya mudah dipahami. Beliau tinggal di antara kaumnya sebagai tetangga yang baik dan suka menolong. Kaumnya tinggal di daerah yang subur dan ramai dilewati para pedagang.",
        "Penduduk Madyan mempunyai kebiasaan yang sangat buruk: mereka curang dalam berdagang. Ketika menimbang dan menakar barang untuk pembeli, mereka menguranginya supaya mendapat untung yang lebih banyak. Tentu saja perbuatan itu merugikan orang lain. Pembeli yang tidak tahu sering pulang membawa barang yang lebih sedikit daripada yang mereka bayar.",
        "Nabi Syu'aib menasihati mereka dengan baik-baik: “Sempurnakanlah timbangan dan takaran. Janganlah merugikan orang lain. Sembahlah Allah dan berbuatlah adil.” Beliau mengingatkan bahwa rezeki yang diperoleh dengan jujur jauh lebih berkah daripada harta hasil kecurangan. Beliau juga mengajak mereka berhenti menyembah berhala dan hanya menyembah Allah yang menciptakan mereka.",
        "Tetapi para pemimpin Madyan menolak nasihat itu. Mereka mengejek Nabi Syu'aib dan mengancam akan mengusir beliau beserta orang-orang beriman dari kota, jika beliau tidak berhenti menasihati mereka. Sebenarnya, sebagian penduduk yang miskin ingin mengikuti Syu'aib, tetapi mereka takut kepada para pemimpin itu.",
        "Karena mereka tetap jahat dan keras kepala, datanglah hukuman Allah berupa gempa yang dahsyat menimpa orang-orang yang curang itu. Adapun Nabi Syu'aib dan orang-orang yang beriman diselamatkan oleh Allah. Kota yang dulu ramai itu menjadi pelajaran bagi orang-orang yang datang sesudahnya.",
        "Bertahun-tahun kemudian, Nabi Musa pernah tinggal di negeri Madyan dan menikah dengan salah seorang putri Nabi Syu'aib. Nasihat Nabi Syu'aib tentang kejujuran dalam timbangan pun tetap dikenang sampai hari ini. Kalau kita jujur saat berdagang dan menimbang, Allah akan memberkahi rezeki kita.",
      ],
      en: [
        "Prophet Syu'aib was sent by Allah to the people of Madyan and the people of Aikah, who lived near a thick forest. He was known as a prophet who spoke gently and clearly, so his advice was easy to understand. He lived among his people as a good neighbour who liked helping. His people lived in a fertile area busy with passing merchants.",
        "The people of Madyan had a very bad habit: they cheated in trade. When weighing and measuring goods for buyers, they reduced them so they could get more profit. Of course, that deed harmed other people. Buyers who did not know often went home carrying less than what they had paid for.",
        "Prophet Syu'aib advised them kindly: “Make the scales and measures full and fair. Do not harm other people. Worship Allah and act justly.” He reminded them that sustenance gained honestly is far more blessed than wealth gained by cheating. He also invited them to stop worshipping idols and to worship only Allah who created them.",
        "But the leaders of Madyan refused that advice. They mocked Prophet Syu'aib and threatened to drive him and the believers out of the city if he did not stop advising them. Actually, some of the poor people wanted to follow Syu'aib, but they were afraid of those leaders.",
        "Because they stayed wicked and stubborn, Allah's punishment came in the form of a mighty earthquake striking those cheating people. As for Prophet Syu'aib and the believers, they were saved by Allah. The city that was once busy became a lesson for people who came after.",
        "Years later, Prophet Musa once lived in the land of Madyan and married one of Prophet Syu'aib's daughters. Prophet Syu'aib's advice about honesty in weighing is still remembered today. If we are honest when trading and weighing, Allah will bless our sustenance.",
      ],
      ja: [
        "預言者シュアイブは、アッラーによって、深い森の近くに住むマドヤンの人々と、アイカの人々のもとへ送られました。やさしく分かりやすく話すのが上手な預言者として知られていて、その注意は理解しやすいものでした。人々のなかに住み、助けるのが好きな、よい隣人でした。人々は、商人がたくさん通る豊かな土地に住んでいました。",
        "マドヤンの人々には、とても悪い習慣がありました。商売でごまかすことです。買う人のために品物をはかったり量ったりするとき、もっと利益が出るように減らしていたのです。もちろん、それはほかの人を損させる行いです。知らない買い手は、払った分より少ない品物を持って帰ることがよくありました。",
        "預言者シュアイブは、ていねいに注意しました。「はかりと量を、十分に正しくしなさい。人を損させてはいけません。アッラーを礼拝し、公平にふるまいなさい。」正直に得た糧は、ごまかして得た富よりずっと祝福されていると教えました。また、偶像を拝むのをやめて、自分たちをおつくりになったアッラーだけを礼拝するようすすめました。",
        "しかしマドヤンの指導者たちは、その注意をこばみました。預言者シュアイブを笑い、注意をやめなければ、彼と信じる人々を町から追い出すとおどしました。実は、貧しい人々のなかにはシュアイブにしたがいたい人もいましたが、その指導者たちを恐れていました。",
        "彼らが悪いままでがんこだったので、ごまかした人々に、すさまじい地震というアッラーの罰が下りました。預言者シュアイブと信じる人々は、アッラーに救われました。かつてにぎわった町は、あとから来る人々への教訓になりました。",
        "何年もあと、預言者ムーサーはマドヤンの地に住んだことがあり、預言者シュアイブの娘のひとりと結婚しました。はかりの正直さについての預言者シュアイブの注意は、今でも覚えられています。商売や計量で正直にすれば、アッラーはわたしたちの糧を祝福してくださいます。",
      ],
    },
    lesson: {
      id: "Pelajaran: jujurlah dalam berdagang dan dalam segala hal.",
      en: "Lesson: be honest in trade and in everything.",
      ja: "教訓：商売でも、何事でも、正直でいよう。",
    },
  },
  {
    n: 14,
    name: "Musa",
    hook: {
      id: "Laut terbelah atas izin Allah",
      en: "The sea split by Allah's permission",
      ja: "アッラーのお許しで海が割れた預言者",
    },
    story: {
      id: [
        "Di negeri Mesir, ada seorang raja yang sangat jahat bernama Fir'aun. Ia memerintahkan agar semua bayi laki-laki dari Bani Israil dibunuh. Ibu Musa sangat khawatir. Atas petunjuk Allah, beliau menghanyutkan bayi Musa di Sungai Nil di dalam sebuah peti kecil, sambil berdoa agar Allah menjaganya.",
        "Peti itu mengalir sampai ke istana dan ditemukan oleh keluarga Fir'aun. Bayi Musa justru diasuh di dalam istana raja yang jahat itu! Allah mengatur segalanya dengan indah: Musa kecil disusui oleh ibunya sendiri dan tumbuh besar dengan aman di istana. Ibu Musa pun bisa merawat bayinya sendiri dengan tenang.",
        "Setelah dewasa, Nabi Musa membela seorang yang tertindas, lalu beliau pergi meninggalkan Mesir menuju negeri Madyan. Di sebuah sumur, beliau menolong dua orang perempuan yang kesulitan memberi minum ternak mereka. Nabi Musa kemudian menikah dan tinggal di Madyan selama beberapa tahun.",
        "Dalam perjalanan pulang, Nabi Musa melihat api di Gunung Sinai. Di sana Allah berbicara kepadanya dan memberikan mukjizat: tongkat yang berubah menjadi ular dan tangan yang bercahaya putih. Allah mengutus Nabi Musa untuk mengajak Fir'aun beriman, dan menunjukkan sembilan tanda kekuasaan Allah kepadanya.",
        "Fir'aun tetap sombong dan menolak. Akhirnya Nabi Musa membawa Bani Israil keluar dari Mesir pada malam hari. Fir'aun dan tentaranya mengejar sampai ke tepi laut. Atas perintah Allah, Nabi Musa memukulkan tongkatnya ke laut — laut pun terbelah dan menjadi jalan yang kering! Bani Israil menyeberang dengan selamat, sedangkan Fir'aun dan tentaranya tenggelam. Air laut kembali menutup setelah mereka semua sampai di seberang dengan selamat.",
        "Di Gunung Sinai, Allah memberikan kitab Taurat kepada Nabi Musa sebagai petunjuk bagi Bani Israil. Ketika Nabi Musa berada di gunung selama empat puluh malam, sebagian kaumnya sempat menyembah patung anak sapi. Nabi Musa sangat sedih, tetapi kaumnya kemudian bertaubat dan Allah mengampuni mereka.",
      ],
      en: [
        "In the land of Egypt, there was a very wicked king named Fir'aun (Pharaoh). He ordered that all baby boys of Bani Israil be killed. Musa's mother was very worried. By Allah's guidance, she floated baby Musa down the Nile River in a small chest, while praying that Allah would guard him.",
        "The chest floated to the palace and was found by Fir'aun's family. Baby Musa was actually raised inside that wicked king's palace! Allah arranged everything beautifully: little Musa was nursed by his own mother and grew up safely in the palace. Musa's mother could also care for her own baby in peace.",
        "After growing up, Prophet Musa defended a person who was being oppressed, then he left Egypt for the land of Madyan. At a well, he helped two women who had trouble watering their livestock. Prophet Musa then married and lived in Madyan for several years.",
        "On the journey home, Prophet Musa saw a fire on Mount Sinai. There Allah spoke to him and gave him miracles: a staff that turned into a snake and a hand that shone white. Allah sent Prophet Musa to invite Fir'aun to believe, and to show him nine signs of Allah's power.",
        "Fir'aun stayed proud and refused. In the end, Prophet Musa led Bani Israil out of Egypt at night. Fir'aun and his army chased them to the edge of the sea. At Allah's command, Prophet Musa struck the sea with his staff — the sea split and became a dry road! Bani Israil crossed safely, while Fir'aun and his army drowned. The sea water closed back after they had all arrived safely on the other side.",
        "On Mount Sinai, Allah gave the book of Taurat (Torah) to Prophet Musa as guidance for Bani Israil. When Prophet Musa was on the mountain for forty nights, part of his people worshipped a statue of a calf. Prophet Musa was very sad, but his people then repented and Allah forgave them.",
      ],
      ja: [
        "エジプトの国に、フィルアウン（ファラオ）という、とても悪い王さまがいました。バニー・イスラーイールの男の赤ちゃんをみな殺すよう命じました。ムーサーの母はとても心配しました。アッラーの導きによって、小さな箱に入れた赤ちゃんのムーサーをナイル川に流し、アッラーが守ってくださるよう祈りました。",
        "箱は宮殿まで流れ、フィルアウンの家族に見つけられました。赤ちゃんのムーサーは、なんとその悪い王さまの宮殿の中で育てられたのです！アッラーはすべてを美しく整えられました。小さなムーサーは自分の母に授乳され、宮殿で安全に育ちました。ムーサーの母も、自分の赤ちゃんを安心してお世話できました。",
        "大人になると、預言者ムーサーは苦しめられている人をかばい、エジプトを出てマドヤンの地へ向かいました。ある井戸で、家畜に水を飲ませるのに困っていたふたりの女性を助けました。預言者ムーサーはその後結婚し、マドヤンに数年住みました。",
        "帰る旅の途中、預言者ムーサーはシナイ山で火を見ました。そこでアッラーは彼に語りかけ、奇跡をくださいました。蛇に変わる杖と、白く輝く手です。アッラーは預言者ムーサーを送り、フィルアウンが信じるようさそい、アッラーの力の九つのしるしを彼に見せるようお命じになりました。",
        "フィルアウンは思い上がったまま、こばみました。ついに預言者ムーサーは夜、バニー・イスラーイールを連れてエジプトを出ました。フィルアウンとその軍隊は海のほとりまで追ってきました。アッラーのご命令で、預言者ムーサーは杖で海を打つと――海が割れて、乾いた道になりました！バニー・イスラーイールは安全に渡り、フィルアウンとその軍隊はおぼれました。みんなが無事に向こう岸に着いたあと、海の水はもとどおり閉じました。",
        "シナイ山で、アッラーは預言者ムーサーに、バニー・イスラーイールへの導きとしてタウラート（律法）の書をくださいました。預言者ムーサーが40の夜、山にいるあいだ、人々の一部は子牛の像を拝んでしまいました。預言者ムーサーはとても悲しみましたが、人々はその後悔い改め、アッラーは彼らをゆるされました。",
      ],
    },
    lesson: {
      id: "Pelajaran: Allah selalu menolong orang yang benar.",
      en: "Lesson: Allah always helps people who are in the right.",
      ja: "教訓：アッラーは、正しい人をいつも助けてくださる。",
    },
  },
  {
    n: 15,
    name: "Harun",
    hook: {
      id: "Kakak yang pandai bicara dan setia membantu",
      en: "The elder brother, a good speaker and loyal helper",
      ja: "話すのが上手で、忠実に助けるお兄さん",
    },
    story: {
      id: [
        "Nabi Harun adalah kakak Nabi Musa. Beliau terkenal sangat pandai berbicara: kata-kata beliau fasih, jelas, dan lembut, sehingga mudah dipahami oleh siapa pun yang mendengarnya. Orang-orang senang mendengarkan nasihat beliau. Beliau juga sangat menyayangi adiknya dan selalu siap membantu kapan pun dibutuhkan.",
        "Ketika Allah mengutus Nabi Musa untuk menghadap Fir'aun, Nabi Musa berdoa: “Ya Allah, jadikanlah kakakku Harun sebagai pendampingku, agar ia menguatkan aku.” Allah mengabulkan doa itu dan mengangkat Nabi Harun menjadi nabi juga. Nabi Musa merasa lebih tenang karena akan berdakwah berdua bersama kakaknya.",
        "Berdua, Nabi Musa dan Nabi Harun menghadap Fir'aun. Mereka menyampaikan ajakan untuk beriman kepada Allah dengan kata-kata yang lembut, walaupun Fir'aun adalah raja yang kejam dan sombong. Fir'aun menolak dan mengejek mereka, tetapi kedua bersaudara itu tidak gentar sedikit pun. Mereka pulang dengan hati yang tetap yakin bahwa Allah akan menolong.",
        "Nabi Harun selalu berada di sisi adiknya. Beliau membantu menjelaskan ajaran Allah kepada Bani Israil, menenangkan hati mereka, dan menguatkan Nabi Musa setiap kali menghadapi kesulitan dalam berdakwah. Kalau Bani Israil berselisih, Nabi Harun mendamaikan mereka dengan kata-kata yang menyejukkan hati.",
        "Ketika Nabi Musa naik ke Gunung Sinai selama empat puluh malam untuk menerima kitab Taurat, Nabi Harun tinggal menjaga Bani Israil. Beliau berusaha sekuat tenaga mencegah kaumnya berbuat salah selama Nabi Musa pergi. Sebagian kaumnya membuat patung anak sapi untuk disembah. Nabi Harun sudah melarang mereka, tetapi mereka tidak mau mendengarkan sampai Nabi Musa kembali.",
        "Nabi Harun adalah teladan kakak yang baik: setia membantu saudaranya berdakwah dan selalu mendukung kebaikan. Membantu saudara dan teman dalam kebaikan adalah perbuatan yang sangat disukai Allah. Dari kisah beliau, kita belajar bahwa membantu keluarga membuat pekerjaan baik menjadi lebih ringan dan indah.",
      ],
      en: [
        "Prophet Harun was the elder brother of Prophet Musa. He was famous for being very good at speaking: his words were fluent, clear, and gentle, so they were easy to understand for anyone who heard them. People loved listening to his advice. He also loved his younger brother very much and was always ready to help whenever needed.",
        "When Allah sent Prophet Musa to face Fir'aun, Prophet Musa prayed: “O Allah, make my brother Harun my companion, so that he strengthens me.” Allah granted that prayer and raised Prophet Harun to be a prophet too. Prophet Musa felt calmer because he would preach together with his elder brother.",
        "Together, Prophet Musa and Prophet Harun faced Fir'aun. They delivered the invitation to believe in Allah with gentle words, even though Fir'aun was a cruel and proud king. Fir'aun refused and mocked them, but the two brothers were not afraid at all. They went home with hearts that stayed sure Allah would help.",
        "Prophet Harun was always at his younger brother's side. He helped explain Allah's teaching to Bani Israil, calmed their hearts, and strengthened Prophet Musa whenever he faced difficulties in preaching. If Bani Israil quarrelled, Prophet Harun made peace between them with words that soothed the heart.",
        "When Prophet Musa went up Mount Sinai for forty nights to receive the book of Taurat, Prophet Harun stayed to guard Bani Israil. He tried with all his strength to prevent his people from doing wrong while Prophet Musa was away. Part of his people made a statue of a calf to worship. Prophet Harun had forbidden them, but they would not listen until Prophet Musa returned.",
        "Prophet Harun is an example of a good elder brother: loyally helping his sibling preach and always supporting goodness. Helping siblings and friends in goodness is a deed greatly loved by Allah. From his story, we learn that helping family makes good work lighter and more beautiful.",
      ],
      ja: [
        "預言者ハールーンは、預言者ムーサーのお兄さんです。話すのがとても上手なことで有名でした。その言葉は流ちょうで、はっきりしていて、やさしく、聞く人のだれにでも分かりやすかったのです。人々は彼の注意を聞くのが好きでした。弟のことをとても愛していて、必要なときはいつでも助ける用意がありました。",
        "アッラーが預言者ムーサーをフィルアウンのもとへ送られたとき、預言者ムーサーは祈りました。「アッラーよ、兄のハールーンをわたしの仲間にして、わたしを強くしてください。」アッラーはその祈りを聞き入れ、預言者ハールーンも預言者にされました。お兄さんとふたりで教えを説けるので、預言者ムーサーは安心しました。",
        "ふたりで、預言者ムーサーと預言者ハールーンはフィルアウンに会いました。フィルアウンが残酷で思い上がった王さまでも、やさしい言葉で、アッラーを信じるようすすめました。フィルアウンはこばんで笑いましたが、兄弟は少しも恐れませんでした。アッラーが助けてくださると信じる心のまま、帰っていきました。",
        "預言者ハールーンはいつも弟のそばにいました。バニー・イスラーイールにアッラーの教えを説明するのを助け、人々の心を落ち着かせ、教えを説くときに困難にあうたび、預言者ムーサーを励ましました。バニー・イスラーイールが争うと、預言者ハールーンは心をなごませる言葉で仲直りさせました。",
        "預言者ムーサーがタウラートの書を受けるため、40の夜シナイ山にのぼったとき、預言者ハールーンは残ってバニー・イスラーイールを見守りました。預言者ムーサーがいないあいだ、人々が過ちをしないよう、全力で努めました。人々の一部は、拝むための子牛の像をつくりました。預言者ハールーンは禁じましたが、人々は預言者ムーサーが帰るまで聞き入れませんでした。",
        "預言者ハールーンは、よいお兄さんのお手本です。兄弟が教えを説くのを忠実に助け、いつも善を支えました。きょうだいや友だちを善いことで助けるのは、アッラーにとても愛される行いです。彼の物語から、家族を助けると、よい仕事が軽くなり、美しくなることが分かります。",
      ],
    },
    lesson: {
      id: "Pelajaran: saling membantu dalam kebaikan itu terpuji.",
      en: "Lesson: helping one another in goodness is praiseworthy.",
      ja: "教訓：よいことで助け合うことは、ほめられること。",
    },
  },
  {
    n: 16,
    name: "Zulkifli",
    hook: {
      id: "Nabi yang adil dan selalu menepati janji",
      en: "A just prophet who always kept his promises",
      ja: "公平で、いつも約束を守る預言者",
    },
    story: {
      id: [
        "Nabi Zulkifli adalah keturunan Nabi Ayyub, menurut banyak kisah. Seperti leluhurnya, beliau terkenal sangat sabar dan taat beribadah sejak masih muda. Beliau tinggal di tengah kaum yang membutuhkan pemimpin yang adil dan bisa dipercaya.",
        "Setiap hari, Nabi Zulkifli berpuasa di siang hari. Di malam hari, ketika orang-orang tertidur, beliau bangun untuk sholat dan berdoa kepada Allah. Walaupun lelah, beliau melakukannya dengan ikhlas karena cinta kepada Allah. Beliau tidak pernah merasa puasanya berat, karena beliau tahu Allah melihat semua amal baiknya. Siang hari beliau tetap bekerja dan menolong orang seperti biasa.",
        "Beliau dipercaya menjadi hakim yang memutuskan perkara di tengah kaumnya. Setiap keputusan beliau selalu adil: yang benar dibela, yang salah dinasihati dengan baik, tanpa memandang apakah orang itu kaya atau miskin. Pernah ada dua orang yang berselisih datang kepada beliau. Beliau mendengarkan keduanya dengan sabar, lalu memberi keputusan yang membuat kedua pihak merasa diperlakukan dengan adil.",
        "Nabi Zulkifli berjanji kepada dirinya sendiri untuk tidak mudah marah. Ketika ada orang yang membuat beliau kesal, beliau menahan diri dan tetap berbicara dengan tenang. Janji itu selalu beliau tepati, setiap hari. Teman-temannya heran melihat beliau yang selalu tenang, dan mereka belajar menahan marah darinya.",
        "Beliau juga selalu menepati setiap janji yang beliau ucapkan kepada siapa pun. Karena sifatnya yang jujur dan teguh itu, semua orang percaya dan menghormati beliau. Kalau berjanji akan datang, beliau pasti datang. Kalau berjanji membantu, beliau pasti membantu sampai selesai.",
        "Allah memuji Nabi Zulkifli di dalam Al-Qur'an sebagai hamba yang termasuk orang-orang yang sabar dan saleh. Sungguh indah menjadi orang yang sabar, adil, dan selalu menepati janji. Sifat-sifat beliau bisa kita tiru setiap hari di rumah dan di sekolah.",
      ],
      en: [
        "Prophet Zulkifli was a descendant of Prophet Ayyub, according to many stories. Like his ancestor, he was famous for being very patient and obedient in worship since he was young. He lived among a people who needed a leader who was just and could be trusted.",
        "Every day, Prophet Zulkifli fasted in the daytime. At night, when people were asleep, he woke up to pray and supplicate to Allah. Even though he was tired, he did it sincerely because of his love for Allah. He never felt his fasting was heavy, because he knew Allah sees all his good deeds. In the daytime he still worked and helped people as usual.",
        "He was trusted to be a judge who decided cases among his people. Every decision he made was always just: the one who was right was defended, the one who was wrong was advised kindly, without looking at whether the person was rich or poor. Once, two people who were quarrelling came to him. He listened to both of them patiently, then gave a decision that made both sides feel treated justly.",
        "Prophet Zulkifli promised himself not to get angry easily. When someone made him annoyed, he held himself back and kept speaking calmly. He always kept that promise, every day. His friends were amazed to see him always calm, and they learned to hold back anger from him.",
        "He also always kept every promise he made to anyone. Because of his honest and firm character, everyone trusted and respected him. If he promised to come, he surely came. If he promised to help, he surely helped until it was finished.",
        "Allah praises Prophet Zulkifli in the Qur'an as a servant who is among the patient and righteous people. How beautiful it is to be a person who is patient, just, and always keeps promises. We can copy his traits every day at home and at school.",
      ],
      ja: [
        "預言者ズルキフリは、多くの物語によれば、預言者アイユーブの子孫です。祖先と同じように、若いころからとてもがまんづよく、従順に礼拝することで有名でした。公平で信頼できる指導者を必要とする人々のなかに住んでいました。",
        "毎日、預言者ズルキフリは昼間に断食しました。夜、人々がねむっているあいだ、起きてアッラーに礼拝し、祈りました。疲れていても、アッラーへの愛ゆえに、心をこめて行いました。アッラーが自分のよい行いをすべてごらんになっていると知っていたので、断食が重いと感じることはありませんでした。昼間はいつもどおり働き、人々を助けました。",
        "彼は、人々のなかで争いを裁く裁判官として信頼されました。彼の判断はいつも公平でした。正しい者は守られ、まちがった者はやさしく注意され、その人が豊かか貧しいかは見ませんでした。あるとき、争うふたりが彼のところへ来ました。彼は両方の話をがまんづよく聞き、両方とも公平に扱われたと感じる判断を下しました。",
        "預言者ズルキフリは、簡単には怒らないと自分に約束しました。だれかにいやな思いをさせられても、自分をおさえて静かに話しつづけました。その約束を、毎日いつも守りました。友だちは、いつも落ち着いている彼に驚き、彼から怒りをおさえることを学びました。",
        "また、だれにした約束もいつも守りました。その正直でしっかりした性格のゆえに、みんなが彼を信じ、尊敬しました。来ると約束すれば、必ず来ました。助けると約束すれば、終わるまで必ず助けました。",
        "アッラーはクルアーンの中で、預言者ズルキフリを、がまんづよく正しい人々のなかの僕としてほめておられます。がまんづよく、公平で、いつも約束を守る人になることは、なんと美しいことでしょう。彼の性質は、家でも学校でも、毎日まねることができます。",
      ],
    },
    lesson: {
      id: "Pelajaran: tepatilah janji dan bersikaplah adil.",
      en: "Lesson: keep your promises and be just.",
      ja: "教訓：約束を守り、公平でいよう。",
    },
  },
  {
    n: 17,
    name: "Daud",
    hook: {
      id: "Pemuda berani yang diberi kitab Zabur",
      en: "The brave young man given the book of Zabur",
      ja: "ザブールの書をさずかった、勇敢な若者",
    },
    story: {
      id: [
        "Waktu masih muda, Nabi Daud berani melawan Jalut, raksasa yang ditakuti semua orang. Dengan izin Allah, beliau menang hanya dengan ketapel dan batu.",
        "Allah memberi Nabi Daud kitab Zabur dan suara yang sangat merdu. Gunung-gunung dan burung-burung ikut bertasbih mendengar bacaannya.",
        "Nabi Daud rajin beribadah. Beliau suka berpuasa selang-seling sehari berpuasa sehari tidak, yang disebut puasa Daud.",
      ],
      en: [
        "When he was still young, Prophet Daud bravely fought Jalut (Goliath), the giant feared by everyone. By Allah's permission, he won with only a slingshot and a stone.",
        "Allah gave Prophet Daud the book of Zabur (Psalms) and a very beautiful voice. The mountains and the birds joined in glorifying Allah when they heard his recitation.",
        "Prophet Daud worshipped diligently. He liked fasting on alternate days — one day fasting, one day not — which is called the fast of Daud.",
      ],
      ja: [
        "まだ若いころ、預言者ダーウードは、みんなが恐れる巨人ジャールートに勇敢に立ち向かいました。アッラーのお許しによって、投石器と石だけで勝ちました。",
        "アッラーは預言者ダーウードにザブールの書と、とても美しい声をくださいました。彼の読誦を聞くと、山々も鳥たちも一緒にアッラーをたたえました。",
        "預言者ダーウードは熱心に礼拝しました。一日断食して一日休む、交互の断食が好きでした。それはダーウードの断食と呼ばれます。",
      ],
    },
    lesson: {
      id: "Pelajaran: berani karena Allah dan rajin beribadah.",
      en: "Lesson: be brave because of Allah and worship diligently.",
      ja: "教訓：アッラーのために勇敢に、熱心に礼拝しよう。",
    },
  },
  {
    n: 18,
    name: "Sulaiman",
    hook: {
      id: "Raja bijaksana yang memahami bahasa hewan",
      en: "The wise king who understood the language of animals",
      ja: "動物の言葉が分かる、かしこい王さま",
    },
    story: {
      id: [
        "Nabi Sulaiman adalah anak Nabi Daud. Allah memberinya kerajaan yang besar dan kemampuan memahami bahasa hewan, bahkan beliau bisa tersenyum mendengar perkataan semut.",
        "Beliau memakai ilmu dan kekuasaannya untuk kebaikan, bukan untuk sombong. Angin dan jin pun membantu pekerjaan beliau atas izin Allah.",
        "Ratu Bilqis dari negeri Saba' datang berkunjung. Melihat kebijaksanaan Nabi Sulaiman, sang ratu akhirnya beriman kepada Allah.",
      ],
      en: [
        "Prophet Sulaiman was the son of Prophet Daud. Allah gave him a great kingdom and the ability to understand the language of animals; he could even smile hearing the words of an ant.",
        "He used his knowledge and power for goodness, not for pride. Even the wind and the jinn helped his work by Allah's permission.",
        "Queen Bilqis from the land of Saba' came to visit. Seeing Prophet Sulaiman's wisdom, the queen finally believed in Allah.",
      ],
      ja: [
        "預言者スライマーンは、預言者ダーウードの息子です。アッラーは彼に大きな王国と、動物の言葉を理解する力をくださいました。アリの言葉を聞いて、ほほえむことさえできました。",
        "彼は知識と力を、思い上がるためではなく、善のために使いました。風もジンも、アッラーのお許しによって彼の仕事を手伝いました。",
        "サバの国の女王ビルキースが訪ねてきました。預言者スライマーンの知恵を見て、女王はついにアッラーを信じました。",
      ],
    },
    lesson: {
      id: "Pelajaran: ilmu dan kekuasaan dipakai untuk kebaikan.",
      en: "Lesson: knowledge and power are to be used for goodness.",
      ja: "教訓：知識と力は、善のために使おう。",
    },
  },
  {
    n: 19,
    name: "Ilyas",
    hook: {
      id: "Mengajak kaumnya menyembah Allah saja",
      en: "Invited his people to worship Allah alone",
      ja: "人々にアッラーだけを礼拝するようすすめた預言者",
    },
    story: {
      id: [
        "Nabi Ilyas diutus kepada kaum yang menyembah berhala bernama Baal. Mereka meninggalkan Allah, Pencipta mereka sendiri.",
        "Nabi Ilyas mengajak mereka kembali menyembah Allah dan meninggalkan berhala yang tidak bisa menolong apa pun.",
        "Sebagian kaumnya tetap menolak, tetapi Nabi Ilyas terus berdakwah dengan sabar dan berani.",
      ],
      en: [
        "Prophet Ilyas was sent to a people who worshipped an idol named Baal. They had left Allah, their own Creator.",
        "Prophet Ilyas invited them to return to worshipping Allah and to leave the idols that cannot help with anything.",
        "Part of his people kept refusing, but Prophet Ilyas kept preaching with patience and courage.",
      ],
      ja: [
        "預言者イリヤースは、バアルという偶像を拝む人々のもとへ送られました。彼らは、自分たちをおつくりになったアッラーを離れていたのです。",
        "預言者イリヤースは、アッラーを礼拝することにもどり、何の助けにもならない偶像を捨てるよう、人々にすすめました。",
        "人々の一部はこばみつづけましたが、預言者イリヤースは、がまんづよく勇敢に教えを説きつづけました。",
      ],
    },
    lesson: {
      id: "Pelajaran: hanya Allah yang kita sembah.",
      en: "Lesson: only Allah do we worship.",
      ja: "教訓：わたしたちが礼拝するのは、アッラーだけ。",
    },
  },
  {
    n: 20,
    name: "Ilyasa",
    hook: {
      id: "Meneruskan dakwah Nabi Ilyas",
      en: "Continued the preaching of Prophet Ilyas",
      ja: "預言者イリヤースの教えを受けついだ預言者",
    },
    story: {
      id: [
        "Nabi Ilyasa adalah penerus Nabi Ilyas. Beliau melanjutkan dakwah mengajak kaumnya menyembah Allah.",
        "Dengan sabar beliau membimbing orang-orang yang mau beriman dan berbuat baik.",
        "Allah memuji Nabi Ilyasa sebagai hamba yang saleh dan terpilih.",
      ],
      en: [
        "Prophet Ilyasa was the successor of Prophet Ilyas. He continued the preaching, inviting his people to worship Allah.",
        "Patiently he guided the people who wanted to believe and do good.",
        "Allah praises Prophet Ilyasa as a righteous and chosen servant.",
      ],
      ja: [
        "預言者アルヤサは、預言者イリヤースの後継者です。人々にアッラーを礼拝するようすすめる教えを受けつぎました。",
        "がまんづよく、信じて善を行いたい人々を導きました。",
        "アッラーは預言者アルヤサを、正しく選ばれた僕としてほめておられます。",
      ],
    },
    lesson: {
      id: "Pelajaran: teruskanlah kebaikan yang sudah dimulai.",
      en: "Lesson: keep continuing the goodness that has been started.",
      ja: "教訓：始まった善いことを、つづけていこう。",
    },
  },
  {
    n: 21,
    name: "Yunus",
    hook: {
      id: "Berdoa di dalam perut ikan besar",
      en: "Prayed inside the belly of a huge fish",
      ja: "大きな魚のおなかの中で祈った預言者",
    },
    story: {
      id: [
        "Nabi Yunus meninggalkan kaumnya sebelum diperintah Allah. Di tengah laut, beliau terlempar ke air dan ditelan seekor ikan yang sangat besar.",
        "Di dalam perut ikan yang gelap, beliau berdoa: \"Laa ilaaha illaa anta, subhaanaka, innii kuntu minazh-zhaalimiin\" — tidak ada Tuhan selain Engkau, Maha Suci Engkau, sungguh aku termasuk orang yang zalim.",
        "Allah menyelamatkan Nabi Yunus. Beliau kembali kepada kaumnya, dan kali ini mereka semua beriman.",
      ],
      en: [
        "Prophet Yunus left his people before Allah commanded him to. In the middle of the sea, he was thrown into the water and swallowed by a very big fish.",
        "Inside the dark belly of the fish, he prayed: \"Laa ilaaha illaa anta, subhaanaka, innii kuntu minazh-zhaalimiin\" — there is no god but You, Glory be to You, truly I am among the wrongdoers.",
        "Allah saved Prophet Yunus. He returned to his people, and this time all of them believed.",
      ],
      ja: [
        "預言者ユーヌスは、アッラーに命じられる前に、人々のもとを離れてしまいました。海の真ん中で、彼は水に投げ入れられ、とても大きな魚に飲みこまれました。",
        "暗い魚のおなかの中で、彼は祈りました。「ラー・イラーハ・イッラー・アンタ、スブハーナカ、インニー・クントゥ・ミナッ・ザーリミーン」――あなたのほかに神はいません。あなたに栄光あれ。本当にわたしは、不正を行う者のひとりです。",
        "アッラーは預言者ユーヌスを救われました。彼は人々のもとへもどり、今度は人々みんなが信じました。",
      ],
    },
    lesson: {
      id: "Pelajaran: berdoa dan bertaubat bisa di mana saja, Allah pasti mendengar.",
      en: "Lesson: you can pray and repent anywhere; Allah surely hears.",
      ja: "教訓：祈りと悔い改めはどこでもできる。アッラーは必ず聞いてくださる。",
    },
  },
  {
    n: 22,
    name: "Zakaria",
    hook: {
      id: "Tidak berhenti berdoa meminta anak",
      en: "Never stopped praying, asking for a child",
      ja: "子どもを願って、祈ることをやめなかった預言者",
    },
    story: {
      id: [
        "Nabi Zakaria sudah tua dan belum mempunyai anak. Setiap hari beliau berdoa dengan sungguh-sungguh meminta keturunan yang saleh.",
        "Beliau juga mengasuh Maryam dengan baik. Setiap kali masuk ke kamar Maryam, beliau menemukan makanan yang dikirim Allah.",
        "Akhirnya Allah mengabulkan doa Nabi Zakaria. Beliau dikaruniai anak bernama Yahya.",
      ],
      en: [
        "Prophet Zakaria was already old and did not have a child yet. Every day he prayed earnestly, asking for righteous offspring.",
        "He also took good care of Maryam. Every time he entered Maryam's room, he found food sent by Allah.",
        "Finally, Allah granted Prophet Zakaria's prayer. He was blessed with a child named Yahya.",
      ],
      ja: [
        "預言者ザカリーヤーは年をとっていて、まだ子どもがいませんでした。毎日、真剣に祈り、正しい子孫を願いました。",
        "また、マリヤムを大切に育てました。マリヤムの部屋に入るたび、アッラーから送られた食べ物がそこにありました。",
        "ついにアッラーは、預言者ザカリーヤーの祈りを聞き入れられました。ヤフヤーという子どもを授かったのです。",
      ],
    },
    lesson: {
      id: "Pelajaran: jangan berhenti berdoa, Allah Maha Mendengar.",
      en: "Lesson: never stop praying; Allah is All-Hearing.",
      ja: "教訓：祈ることをやめないで。アッラーはよく聞いてくださるお方。",
    },
  },
  {
    n: 23,
    name: "Yahya",
    hook: {
      id: "Bijaksana sejak kecil dan berani berkata benar",
      en: "Wise since childhood and brave to speak the truth",
      ja: "子どものころからかしこく、勇敢に本当のことを言う預言者",
    },
    story: {
      id: [
        "Nabi Yahya adalah anak Nabi Zakaria. Sejak kecil beliau sudah bijaksana dan rajin beribadah.",
        "Beliau berani berkata benar dan mengajak orang bertaubat serta berbuat baik.",
        "Nabi Yahya juga membantu dakwah Nabi Isa dan membenarkan ajarannya.",
      ],
      en: [
        "Prophet Yahya was the son of Prophet Zakaria. Since childhood he was already wise and diligent in worship.",
        "He was brave to speak the truth and invited people to repent and do good.",
        "Prophet Yahya also helped the preaching of Prophet Isa and confirmed his teaching.",
      ],
      ja: [
        "預言者ヤフヤーは、預言者ザカリーヤーの息子です。子どものころから、すでにかしこく、熱心に礼拝しました。",
        "勇敢に本当のことを言い、人々に悔い改めて善を行うようすすめました。",
        "預言者ヤフヤーは、預言者イーサーの教えを助け、その教えが正しいことを認めました。",
      ],
    },
    lesson: {
      id: "Pelajaran: berani berkata benar sejak kecil.",
      en: "Lesson: be brave to speak the truth from childhood.",
      ja: "教訓：子どものころから、勇敢に本当のことを言おう。",
    },
  },
  {
    n: 24,
    name: "Isa",
    hook: {
      id: "Lahir dari Maryam dengan kekuasaan Allah",
      en: "Born to Maryam by the power of Allah",
      ja: "アッラーの力によってマリヤムから生まれた預言者",
    },
    story: {
      id: [
        "Nabi Isa lahir dari Ibu Maryam tanpa seorang ayah, dengan kekuasaan Allah. Saat masih bayi di gendongan, beliau sudah bisa berbicara untuk membela ibunya.",
        "Allah memberi Nabi Isa kitab Injil. Dengan izin Allah, beliau bisa menyembuhkan orang sakit dan menolong banyak orang.",
        "Ketika orang-orang jahat ingin menyakitinya, Allah mengangkat Nabi Isa ke langit dan menyelamatkannya.",
      ],
      en: [
        "Prophet Isa was born to Mother Maryam without a father, by the power of Allah. While still a baby in the cradle, he could already speak to defend his mother.",
        "Allah gave Prophet Isa the book of Injil (Gospel). By Allah's permission, he could heal sick people and help many people.",
        "When wicked people wanted to hurt him, Allah raised Prophet Isa up to the sky and saved him.",
      ],
      ja: [
        "預言者イーサーは、アッラーの力によって、父なしに母マリヤムから生まれました。まだ抱かれた赤ちゃんのころから、母を守るために話すことができました。",
        "アッラーは預言者イーサーにインジール（福音）の書をくださいました。アッラーのお許しによって、病気の人を治し、多くの人を助けることができました。",
        "悪い人々が彼を傷つけようとしたとき、アッラーは預言者イーサーを空へ引き上げ、救われました。",
      ],
    },
    lesson: {
      id: "Pelajaran: Allah Maha Kuasa atas segala sesuatu.",
      en: "Lesson: Allah is All-Powerful over everything.",
      ja: "教訓：アッラーは、すべてのことに力のあるお方。",
    },
  },
  {
    n: 25,
    name: "Muhammad",
    hook: {
      id: "Nabi terakhir, teladan terbaik untuk kita",
      en: "The last prophet, the best example for us",
      ja: "最後の預言者、わたしたちの一番のお手本",
    },
    story: {
      id: [
        "Nabi Muhammad lahir di Makkah pada Tahun Gajah. Beliau yatim sejak kecil dan dibesarkan dengan penuh kesederhanaan. Semua orang memanggilnya Al-Amin, artinya yang jujur dan bisa dipercaya.",
        "Saat berusia 40 tahun, beliau menerima wahyu pertama di Gua Hira. Malaikat Jibril berkata, \"Iqra!\" — Bacalah! Sejak itu beliau mengajak orang menyembah Allah. Beliau hijrah ke Madinah, dan pada peristiwa Isra Mi'raj beliau menerima perintah sholat lima waktu.",
        "Akhlak Nabi Muhammad adalah Al-Qur'an. Beliau sangat sayang kepada anak-anak, orang miskin, bahkan hewan. Beliau adalah nabi terakhir dan teladan terbaik untuk kita semua.",
      ],
      en: [
        "Prophet Muhammad was born in Makkah in the Year of the Elephant. He was an orphan from childhood and was raised in great simplicity. Everyone called him Al-Amin, which means the honest and trustworthy one.",
        "When he was 40 years old, he received the first revelation in Cave Hira. The angel Jibril said, \"Iqra!\" — Read! From then on he invited people to worship Allah. He migrated to Madinah, and on the event of Isra Mi'raj he received the command of the five daily prayers.",
        "Prophet Muhammad's character was the Qur'an. He loved children, poor people, and even animals very much. He is the last prophet and the best example for all of us.",
      ],
      ja: [
        "預言者ムハンマドは、象の年にマッカで生まれました。子どものころから孤児で、質素な暮らしのなかで育ちました。みんなは彼をアル・アミーン、つまり正直で信頼できる人と呼びました。",
        "40歳のとき、ヒラーの洞窟で最初の啓示を受けました。天使ジブリールは「イクラッ！」――読め！――と言いました。それ以来、彼は人々にアッラーを礼拝するようすすめました。マディーナへ移住し、イスラー・ミウラージュの出来事で、一日五回の礼拝の命令を受けました。",
        "預言者ムハンマドの人柄は、クルアーンそのものでした。子どもたちを、貧しい人々を、そして動物さえも、とても愛しました。彼は最後の預言者で、わたしたちみんなの一番のお手本です。",
      ],
    },
    lesson: {
      id: "Pelajaran: jujur dan sayang kepada semua makhluk, seperti Rasulullah.",
      en: "Lesson: be honest and love all creatures, like the Messenger of Allah.",
      ja: "教訓：アッラーの使者のように、正直に、すべての生き物を愛そう。",
    },
  },
];

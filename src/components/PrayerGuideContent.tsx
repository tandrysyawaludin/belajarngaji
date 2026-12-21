"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { CloudPuppy } from "@/components/CloudPuppy";
import { useLocale } from "@/components/LocaleProvider";
import type { Locale, LocalizedText } from "@/data/prophets";
import { PRAYER_TOPIC_GROUPS } from "@/data/prayerTopics";
import { PrayerArt } from "@/components/PrayerArt";

interface Bacaan {
  arabic: string;
  latin: string;
  meaning: LocalizedText;
}

interface Step {
  title: LocalizedText;
  text?: LocalizedText;
  /** Step 3 of the prayer flow links out to the Surah page for Al-Fatihah. */
  fatihahLink?: boolean;
  readings?: Bacaan[];
}

const WAKTU = [
  { name: "Subuh", rakaat: 2, icon: "🌅" },
  { name: "Dzuhur", rakaat: 4, icon: "☀️" },
  { name: "Ashar", rakaat: 4, icon: "🌤️" },
  { name: "Maghrib", rakaat: 3, icon: "🌇" },
  { name: "Isya", rakaat: 4, icon: "🌙" },
];

const WUDU_STEPS: Step[] = [
  {
    title: { id: "Niat dan baca basmalah", en: "Intention and say basmalah", ja: "意図して、バスマラを唱える" },
    text: {
      id: "Niat wudu di dalam hati, lalu ucapkan \"Bismillah\".",
      en: "Make the intention for wudu in your heart, then say \"Bismillah\".",
      ja: "心の中でウドゥーの意図をして、「ビスミッラー」と唱えます。",
    },
  },
  {
    title: { id: "Cuci kedua tangan", en: "Wash both hands", ja: "両手を洗う" },
    text: { id: "Basuh kedua tangan sampai pergelangan, 3 kali.", en: "Wash both hands up to the wrists, 3 times.", ja: "両手を手首まで洗います。3回。" },
  },
  {
    title: { id: "Berkumur", en: "Rinse the mouth", ja: "口をすすぐ" },
    text: { id: "Kumur-kumur membersihkan mulut, 3 kali.", en: "Gargle to clean the mouth, 3 times.", ja: "口をきれいにすすぎます。3回。" },
  },
  {
    title: { id: "Masukkan air ke hidung", en: "Put water into the nose", ja: "鼻に水を入れる" },
    text: { id: "Hirup air ke hidung lalu keluarkan, 3 kali.", en: "Sniff water into the nose then blow it out, 3 times.", ja: "鼻に水を吸い入れて、出します。3回。" },
  },
  {
    title: { id: "Cuci wajah", en: "Wash the face", ja: "顔を洗う" },
    text: { id: "Basuh seluruh wajah sampai rata, 3 kali.", en: "Wash the whole face evenly, 3 times.", ja: "顔全体をまんべんなく洗います。3回。" },
  },
  {
    title: { id: "Cuci tangan sampai siku", en: "Wash the arms up to the elbows", ja: "ひじまで腕を洗う" },
    text: { id: "Mulai dari tangan kanan lalu kiri, 3 kali.", en: "Start from the right arm then the left, 3 times.", ja: "右腕から始めて、次に左腕。3回。" },
  },
  {
    title: { id: "Usap kepala", en: "Wipe the head", ja: "頭をなでる" },
    text: { id: "Usap sebagian kepala dengan tangan yang basah, 1 kali.", en: "Wipe part of the head with a wet hand, 1 time.", ja: "ぬれた手で頭の一部をなでます。1回。" },
  },
  {
    title: { id: "Usap telinga", en: "Wipe the ears", ja: "耳をなでる" },
    text: { id: "Usap telinga bagian dalam dan luar, 1 kali.", en: "Wipe the inside and outside of the ears, 1 time.", ja: "耳の内側と外側をなでます。1回。" },
  },
  {
    title: { id: "Cuci kaki sampai mata kaki", en: "Wash the feet up to the ankles", ja: "くるぶしまで足を洗う" },
    text: { id: "Mulai dari kaki kanan lalu kiri, 3 kali.", en: "Start from the right foot then the left, 3 times.", ja: "右足から始めて、次に左足。3回。" },
  },
  {
    title: { id: "Doa setelah wudu", en: "Prayer after wudu", ja: "ウドゥーのあとの祈り" },
    text: { id: "Selesai! Baca doa ini ya:", en: "Done! Read this prayer:", ja: "終わり！この祈りを読もう：" },
    readings: [
      {
        arabic: "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُوْلُهُ",
        latin: "Asyhadu allaa ilaaha illallaah, wa asyhadu anna Muhammadan 'abduhuu wa rasuuluh.",
        meaning: {
          id: "Aku bersaksi tidak ada Tuhan selain Allah, dan aku bersaksi Nabi Muhammad adalah hamba dan utusan Allah.",
          en: "I testify that there is no god but Allah, and I testify that Prophet Muhammad is Allah's servant and messenger.",
          ja: "アッラーのほかに神はないことを証言し、預言者ムハンマドはアッラーの僕であり使者であることを証言します。",
        },
      },
    ],
  },
];

const SHOLAT_STEPS: Step[] = [
  {
    title: { id: "Berdiri tegak menghadap kiblat", en: "Stand straight facing the qibla", ja: "キブラに向かってまっすぐ立つ" },
    text: {
      id: "Berdiri dengan tenang menghadap Ka'bah, lalu niat sholat di dalam hati.",
      en: "Stand calmly facing the Kaaba, then make the intention to pray in your heart.",
      ja: "カアバに向かって静かに立ち、心の中で礼拝の意図をします。",
    },
  },
  {
    title: { id: "Takbiratul ihram", en: "Takbiratul ihram", ja: "タクビーラトゥル・イフラーム" },
    text: {
      id: "Angkat kedua tangan sejajar telinga sambil mengucapkan:",
      en: "Raise both hands level with your ears while saying:",
      ja: "両手を耳の高さまで上げながら、唱えます：",
    },
    readings: [
      {
        arabic: "اللهُ أَكْبَرُ",
        latin: "Allaahu akbar.",
        meaning: { id: "Allah Maha Besar.", en: "Allah is the Greatest.", ja: "アッラーは最も偉大です。" },
      },
    ],
  },
  {
    title: {
      id: "Baca Al-Fatihah dan surah pendek",
      en: "Recite Al-Fatihah and a short surah",
      ja: "アル・ファーティハと短いスーラを読む",
    },
    fatihahLink: true,
  },
  {
    title: { id: "Rukuk", en: "Rukuk (bowing)", ja: "ルクー（おじぎ）" },
    text: {
      id: "Membungkuk dengan punggung rata, tangan memegang lutut, lalu baca 3 kali:",
      en: "Bow with a flat back, hands holding your knees, then recite 3 times:",
      ja: "背中を平らにしてかがみ、手でひざを持ち、3回唱えます：",
    },
    readings: [
      {
        arabic: "سُبْحَانَ رَبِّيَ الْعَظِيْمِ",
        latin: "Subhaana rabbiyal 'azhiim.",
        meaning: { id: "Maha Suci Tuhanku Yang Maha Agung.", en: "Glory be to my Lord, the Most Great.", ja: "栄光あれ、わが主、最も偉大なお方に。" },
      },
    ],
  },
  {
    title: { id: "I'tidal — berdiri lagi", en: "I'tidal — standing up again", ja: "イウティダール ― 再び立つ" },
    text: {
      id: "Bangkit dari rukuk sambil mengucapkan bacaan pertama, lalu saat sudah berdiri tegak ucapkan bacaan kedua:",
      en: "Rise from bowing while saying the first recitation, then when you are standing straight, say the second recitation:",
      ja: "おじぎから起き上がりながら最初の言葉を唱え、まっすぐ立ったら二番目の言葉を唱えます：",
    },
    readings: [
      {
        arabic: "سَمِعَ اللهُ لِمَنْ حَمِدَهُ",
        latin: "Sami'allaahu liman hamidah.",
        meaning: { id: "Allah mendengar orang yang memuji-Nya.", en: "Allah hears whoever praises Him.", ja: "アッラーは、ご自分をほめる人の声を聞かれます。" },
      },
      {
        arabic: "رَبَّنَا لَكَ الْحَمْدُ",
        latin: "Rabbanaa lakal hamd.",
        meaning: { id: "Ya Tuhan kami, hanya untuk-Mu segala puji.", en: "Our Lord, to You belongs all praise.", ja: "わたしたちの主よ、すべての賛美はあなたのものです。" },
      },
    ],
  },
  {
    title: { id: "Sujud", en: "Sujud (prostration)", ja: "スジュード（ひれ伏す）" },
    text: {
      id: "Turun bersujud — dahi, hidung, kedua tangan, lutut, dan ujung kaki menyentuh lantai — lalu baca 3 kali:",
      en: "Go down in prostration — forehead, nose, both hands, knees, and the tips of the feet touching the floor — then recite 3 times:",
      ja: "ひれ伏します――ひたい、鼻、両手、ひざ、足の指先を床につけて――3回唱えます：",
    },
    readings: [
      {
        arabic: "سُبْحَانَ رَبِّيَ الْأَعْلَى",
        latin: "Subhaana rabbiyal a'laa.",
        meaning: { id: "Maha Suci Tuhanku Yang Maha Tinggi.", en: "Glory be to my Lord, the Most High.", ja: "栄光あれ、わが主、最も高いお方に。" },
      },
    ],
  },
  {
    title: { id: "Duduk di antara dua sujud", en: "Sitting between the two prostrations", ja: "二つのひれ伏しのあいだに座る" },
    text: {
      id: "Duduk dengan tenang, lalu baca doa ini:",
      en: "Sit calmly, then read this prayer:",
      ja: "静かに座って、この祈りを読みます：",
    },
    readings: [
      {
        arabic: "رَبِّ اغْفِرْ لِيْ وَارْحَمْنِيْ وَاجْبُرْنِيْ وَارْفَعْنِيْ وَارْزُقْنِيْ وَاهْدِنِيْ وَعَافِنِيْ وَاعْفُ عَنِّيْ",
        latin: "Rabbighfirlii warhamnii wajburnii warfa'nii warzuqnii wahdinii wa 'aafinii wa'fu 'annii.",
        meaning: {
          id: "Ya Allah, ampunilah aku, sayangilah aku, cukupkanlah aku, angkatlah derajatku, berilah aku rezeki, berilah aku petunjuk, sehatkanlah aku, dan maafkanlah aku.",
          en: "O Allah, forgive me, have mercy on me, suffice me, raise my degree, give me sustenance, guide me, make me healthy, and pardon me.",
          ja: "アッラーよ、わたしをゆるし、いつくしみ、満たし、位を上げ、糧を与え、導き、健康にし、お許しください。",
        },
      },
    ],
  },
  {
    title: { id: "Sujud kedua", en: "The second prostration", ja: "二回目のスジュード" },
    text: {
      id: "Sujud lagi seperti sujud pertama, dengan bacaan yang sama. Satu rakaat selesai!",
      en: "Prostrate again like the first prostration, with the same recitation. One rak'ah is complete!",
      ja: "最初と同じように、同じ言葉でもう一度ひれ伏します。1ラカア終わり！",
    },
  },
  {
    title: { id: "Rakaat kedua", en: "The second rak'ah", ja: "二ラカア目" },
    text: {
      id: "Berdiri lagi dan ulangi seperti rakaat pertama. Setelah sujud kedua, duduk untuk tasyahud.",
      en: "Stand up again and repeat like the first rak'ah. After the second prostration, sit for tasyahud.",
      ja: "再び立ち、一ラカア目と同じように繰り返します。二回目のひれ伏しのあと、タシャッフドのために座ります。",
    },
  },
  {
    title: { id: "Tasyahud", en: "Tasyahud", ja: "タシャッフド" },
    text: {
      id: "Duduk tasyahud sambil membaca bacaan ini, lalu dilanjutkan dengan shalawat kepada Nabi:",
      en: "Sit in tasyahud while reading this recitation, then continue with shalawat (blessings) upon the Prophet:",
      ja: "タシャッフドの姿勢で座り、この言葉を読み、つづけて預言者への祝福（サラワート）を唱えます：",
    },
    readings: [
      {
        arabic:
          "التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللهِ الصَّالِحِيْنَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُوْلُ اللهِ",
        latin:
          "Attahiyyaatul mubaarakaatush shalawaatuth thayyibaatu lillaah. Assalaamu 'alaika ayyuhan nabiyyu wa rahmatullaahi wa barakaatuh. Assalaamu 'alainaa wa 'alaa 'ibaadillaahish shaalihiin. Asyhadu allaa ilaaha illallaah, wa asyhadu anna Muhammadar rasuulullaah.",
        meaning: {
          id: "Segala penghormatan yang penuh berkah, shalawat, dan kebaikan adalah milik Allah. Salam sejahtera untukmu wahai Nabi, beserta rahmat dan berkah Allah. Salam sejahtera untuk kami dan hamba-hamba Allah yang saleh. Aku bersaksi tidak ada Tuhan selain Allah, dan aku bersaksi Nabi Muhammad adalah utusan Allah.",
          en: "All blessed greetings, prayers, and good things belong to Allah. Peace be upon you, O Prophet, together with Allah's mercy and blessings. Peace be upon us and upon Allah's righteous servants. I testify that there is no god but Allah, and I testify that Muhammad is Allah's messenger.",
          ja: "祝福に満ちたすべての挨拶、祈り、善いものはアッラーのものです。預言者よ、あなたに平安と、アッラーの慈悲と祝福がありますように。わたしたちと、アッラーの正しい僕たちに平安がありますように。アッラーのほかに神はないことを証言し、ムハンマドはアッラーの使者であることを証言します。",
        },
      },
      {
        arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ",
        latin: "Allaahumma shalli 'alaa Muhammad, wa 'alaa aali Muhammad.",
        meaning: {
          id: "Ya Allah, berikanlah shalawat kepada Nabi Muhammad dan keluarga Nabi Muhammad.",
          en: "O Allah, send blessings upon Prophet Muhammad and upon the family of Prophet Muhammad.",
          ja: "アッラーよ、預言者ムハンマドと預言者ムハンマドの家族に祝福をお送りください。",
        },
      },
    ],
  },
  {
    title: { id: "Salam", en: "Salam", ja: "サラーム" },
    text: {
      id: "Menoleh ke kanan lalu ke kiri sambil mengucapkan:",
      en: "Turn your head to the right then to the left while saying:",
      ja: "右を向いてから左を向き、唱えます：",
    },
    readings: [
      {
        arabic: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللهِ",
        latin: "Assalaamu 'alaikum wa rahmatullaah.",
        meaning: {
          id: "Semoga keselamatan dan rahmat Allah untuk kalian.",
          en: "May Allah's safety and mercy be upon you all.",
          ja: "あなた方に、アッラーの平安と慈悲がありますように。",
        },
      },
    ],
  },
];

const T = {
  id: {
    kicker: "Belajar ibadah pelan-pelan ya ✨",
    title: "🕌 Tuntunan Sholat",
    intro: "Panduan sholat yang mudah untuk anak: lima waktu sholat, cara wudu, dan gerakan sholat beserta bacaannya.",
    guideTitle: "Cara Belajar Bareng Awan",
    guideSteps: [
      { icon: "👆", text: "Ketuk satu bagian di menu di bawah ini." },
      { icon: "🔢", text: "Ikuti urutan nomornya dari atas ke bawah ya." },
      { icon: "🤲", text: "Latihan pelan-pelan, tidak perlu buru-buru. Yang penting tertib dan khusyuk!" },
    ],
    listenGuide: "🔊 Dengarkan Panduan",
    guideSpeaking: "⏸ Sedang dibacakan… ketuk untuk berhenti",
    menuTitle: "Menu Tuntunan Sholat",
    menuHint: "Ini semua bagiannya ya. Ketuk satu bagian, isinya langsung tampil di bawah menu ini 👇",
    prevTopic: "⬅️ Topik Sebelumnya",
    nextTopic: "Topik Berikutnya ➡️",
    menuTopics: (n: number) => `${n} topik`,
    waktuTitle: "Lima Waktu Sholat",
    rakaat: (n: number) => `${n} rakaat`,
    gift: "🎁 Sholat lima waktu adalah hadiah istimewa dari peristiwa Isra Mi'raj Nabi Muhammad ﷺ.",
    wuduTitle: "Wudu Dulu Yuk",
    sholatTitle: "Gerakan dan Bacaan Sholat",
    meaningLabel: "Artinya: ",
    fatihahBefore: "Membaca surah Al-Fatihah (sudah ada di ",
    fatihahLink: "halaman Surah",
    fatihahAfter: " ya!), lalu lanjutkan dengan surah pendek pilihanmu.",
    closingTitle: "Setelah sholat",
    closingText: "Ucapkan istighfar 3 kali, lalu berdoalah. Berdoa dengan bahasa sendiri juga boleh — Allah pasti mendengar.",
    learnMoreTitle: "Belajar Lebih Lengkap",
    learnMoreIntro: "Ini topik pilihanmu. Ada juga tombol dengar untuk dibacakan.",
    listen: "🔊 Dengarkan",
    stopListen: "⏹️ Berhenti",
    bookTitle: "📚 Baca Buku Aslinya — untuk Ayah & Bunda",
    bookText: "Kalau Ayah dan Bunda mau membaca buku lengkapnya, bukunya bisa dibuka di sini.",
    openBook: "📖 Buka Buku",
    closeBook: "📕 Tutup Buku",
    bookFallback: "Kalau di HP bukunya susah dibuka di sini, buka langsung saja: ",
  },
  en: {
    kicker: "Learning worship slowly, step by step ✨",
    title: "🕌 Prayer Guide",
    intro: "An easy prayer guide for kids: the five prayer times, how to do wudu, and the prayer movements together with their recitations.",
    guideTitle: "How to Learn with Awan",
    guideSteps: [
      { icon: "👆", text: "Tap one section in the menu below." },
      { icon: "🔢", text: "Follow the number order from top to bottom." },
      { icon: "🤲", text: "Practice slowly, no need to hurry. What matters is being orderly and focused!" },
    ],
    listenGuide: "🔊 Listen to the Guide",
    guideSpeaking: "⏸ Reading aloud… tap to stop",
    menuTitle: "Prayer Guide Menu",
    menuHint: "Here are all the sections. Tap one and it shows right below this menu 👇",
    prevTopic: "⬅️ Previous Topic",
    nextTopic: "Next Topic ➡️",
    menuTopics: (n: number) => `${n} topics`,
    waktuTitle: "The Five Prayer Times",
    rakaat: (n: number) => `${n} rak'ah`,
    gift: "🎁 The five daily prayers are a special gift from the event of Isra Mi'raj of Prophet Muhammad ﷺ.",
    wuduTitle: "Let's Do Wudu First",
    sholatTitle: "Prayer Movements and Recitations",
    meaningLabel: "Meaning: ",
    fatihahBefore: "Recite Surah Al-Fatihah (it is already on ",
    fatihahLink: "the Surah page",
    fatihahAfter: "!), then continue with a short surah of your choice.",
    closingTitle: "After the prayer",
    closingText: "Say istighfar 3 times, then pray. Praying in your own words is fine too — Allah surely hears.",
    learnMoreTitle: "Learn Even More",
    learnMoreIntro: "This is the topic you picked. There is also a listen button to hear it read aloud.",
    listen: "🔊 Listen",
    stopListen: "⏹️ Stop",
    bookTitle: "📚 Read the Original Book — for Moms & Dads",
    bookText: "If Mom and Dad want to read the complete book, it can be opened here.",
    openBook: "📖 Open the Book",
    closeBook: "📕 Close the Book",
    bookFallback: "If the book is hard to open here on a phone, just open it directly: ",
  },
  ja: {
    kicker: "ゆっくり少しずつ、礼拝を学ぼう ✨",
    title: "🕌 礼拝の手引き",
    intro: "子ども向けの分かりやすい礼拝ガイド：一日五回の礼拝の時間、ウドゥーのしかた、言葉といっしょに礼拝の動き。",
    guideTitle: "あわんといっしょに学ぼう",
    guideSteps: [
      { icon: "👆", text: "下のメニューで、ひとつの部分をタップしよう。" },
      { icon: "🔢", text: "上から下へ、番号の順番にしたがってね。" },
      { icon: "🤲", text: "ゆっくり練習しよう。急がなくて大丈夫。大切なのは、順序よく、心を落ち着けること！" },
    ],
    listenGuide: "🔊 ガイドを聞く",
    guideSpeaking: "⏸ 読み上げ中… タップで止める",
    menuTitle: "礼拝ガイドのメニュー",
    menuHint: "すべての部分はここにあるよ。タップすると、このメニューのすぐ下に表示されるよ 👇",
    prevTopic: "⬅️ 前のテーマ",
    nextTopic: "次のテーマ ➡️",
    menuTopics: (n: number) => `${n}テーマ`,
    waktuTitle: "一日五回の礼拝",
    rakaat: (n: number) => `${n}ラカア`,
    gift: "🎁 一日五回の礼拝は、預言者ムハンマド ﷺ のイスラー・ミウラージュの出来事からの、特別な贈り物です。",
    wuduTitle: "まずウドゥーをしよう",
    sholatTitle: "礼拝の動きと言葉",
    meaningLabel: "意味：",
    fatihahBefore: "スーラ・アル・ファーティハを読みます（もう",
    fatihahLink: "スーラのページ",
    fatihahAfter: "にありますよ！）。そのあと、好きな短いスーラをつづけて読もう。",
    closingTitle: "礼拝のあと",
    closingText: "イスティグファールを3回唱えて、それから祈ろう。自分の言葉で祈っても大丈夫。アッラーは必ず聞いてくださる。",
    learnMoreTitle: "もっと学ぼう",
    learnMoreIntro: "選んだテーマだよ。読み上げてくれるボタンもあります。",
    listen: "🔊 聞く",
    stopListen: "⏹️ 止める",
    bookTitle: "📚 原本の本を読む — お父さん・お母さんへ",
    bookText: "お父さんとお母さんが完全な本を読みたいときは、ここで開けます。",
    openBook: "📖 本を開く",
    closeBook: "📕 本を閉じる",
    bookFallback: "スマホでここで開きにくいときは、直接開いてね：",
  },
} as const;

function BacaanBlock({ bacaan, loc }: { bacaan: Bacaan; loc: Locale }) {
  return (
    <div className="mt-3 rounded-2xl bg-sky-50 p-4 ring-2 ring-sky-100">
      <p className="arabic text-right text-2xl leading-loose text-sky-800" dir="rtl" lang="ar">
        {bacaan.arabic}
      </p>
      <p className="mt-2 text-base font-bold text-sky-700 italic">{bacaan.latin}</p>
      <p className="mt-1 text-sm font-semibold text-sky-900/70">
        {T[loc].meaningLabel}
        {bacaan.meaning[loc]}
      </p>
    </div>
  );
}

function StepCard({ index, step, loc }: { index: number; step: Step; loc: Locale }) {
  const t = T[loc];
  return (
    <li className="flex gap-4 rounded-[1.75rem] bg-white/90 p-4 shadow-md ring-4 ring-white/60 sm:p-5">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-sky-400 to-blue-500 text-lg font-extrabold text-white shadow-md ring-4 ring-white">
        {index + 1}
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="text-lg font-extrabold text-sky-800 sm:text-xl">{step.title[loc]}</h3>
        {step.text && <p className="mt-1 text-base font-medium leading-relaxed text-sky-900/85">{step.text[loc]}</p>}
        {step.fatihahLink && (
          <p className="mt-1 text-base font-medium leading-relaxed text-sky-900/85">
            {t.fatihahBefore}
            <Link href="/surah" className="font-bold text-sky-600 underline">
              {t.fatihahLink}
            </Link>
            {t.fatihahAfter}
          </p>
        )}
        {step.readings?.map((b) => <BacaanBlock key={b.latin} bacaan={b} loc={loc} />)}
      </div>
    </li>
  );
}

function SectionTitle({ icon, children }: { icon: string; children: string }) {
  return (
    <h2 className="flex items-center gap-3 text-2xl font-extrabold text-sky-700 sm:text-3xl">
      <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-2xl shadow-md ring-4 ring-sky-100" aria-hidden="true">
        {icon}
      </span>
      {children}
    </h2>
  );
}

const SPEECH_LANG: Record<Locale, string> = { id: "id-ID", en: "en-US", ja: "ja-JP" };

/** Pilihan menu: isi tampil di tempat, di bawah menu — tanpa scroll/lompat. */
type Selection =
  | { kind: "waktu" | "wudu" | "gerakan" }
  | { kind: "topic"; groupIndex: number; topicIndex: number };

/** Semua topik diratakan untuk tombol sebelum/berikutnya. */
const FLAT_TOPICS: { groupIndex: number; topicIndex: number }[] = PRAYER_TOPIC_GROUPS.flatMap(
  (group, groupIndex) => group.topics.map((_, topicIndex) => ({ groupIndex, topicIndex })),
);

function SelectedTopicSection({
  loc,
  groupIndex,
  topicIndex,
  onSelect,
}: {
  loc: Locale;
  groupIndex: number;
  topicIndex: number;
  onSelect: (sel: Selection) => void;
}) {
  const t = T[loc];
  const group = PRAYER_TOPIC_GROUPS[groupIndex];
  const topic = group.topics[topicIndex];
  const [speaking, setSpeaking] = useState(false);

  // Berhenti membacakan saat topik berganti / bagian ditutup.
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  const speak = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const synth = window.speechSynthesis;
    if (speaking) {
      synth.cancel();
      setSpeaking(false);
      return;
    }
    synth.cancel();
    const utter = new SpeechSynthesisUtterance(`${topic.title[loc]}. ${topic.body[loc]}`);
    utter.lang = SPEECH_LANG[loc];
    utter.rate = 0.95;
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    setSpeaking(true);
    synth.speak(utter);
  };

  const flatIndex = FLAT_TOPICS.findIndex((f) => f.groupIndex === groupIndex && f.topicIndex === topicIndex);
  const prev = flatIndex > 0 ? FLAT_TOPICS[flatIndex - 1] : null;
  const next = flatIndex < FLAT_TOPICS.length - 1 ? FLAT_TOPICS[flatIndex + 1] : null;
  const navBtn =
    "min-h-12 flex-1 rounded-full px-4 py-2 text-sm font-extrabold shadow-md ring-2 ring-white transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 sm:text-base";

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <SectionTitle icon="📖">{t.learnMoreTitle}</SectionTitle>
        <p className="text-base font-semibold text-sky-900/75">{t.learnMoreIntro}</p>
      </div>
      <h3 className="flex items-center gap-2 text-xl font-extrabold text-teal-700 sm:text-2xl">
        <span aria-hidden="true">{group.icon}</span>
        {group.title[loc]}
      </h3>
      <PrayerArt index={groupIndex} />
      <article className="rounded-[1.75rem] bg-white/90 p-5 shadow-md ring-4 ring-white/60">
        <h4 className="text-lg font-extrabold text-sky-800 sm:text-xl">{topic.title[loc]}</h4>
        <p className="mt-2 text-base font-medium leading-relaxed text-sky-900/85">{topic.body[loc]}</p>
        {topic.reading && <BacaanBlock bacaan={topic.reading} loc={loc} />}
        <button
          type="button"
          onClick={speak}
          aria-pressed={speaking}
          className="btn-candy btn-candy-white mt-4 min-h-12 px-5 text-base"
        >
          {speaking ? t.stopListen : t.listen}
        </button>
      </article>
      <div className="flex gap-3">
        <button
          type="button"
          disabled={!prev}
          onClick={() => prev && onSelect({ kind: "topic", ...prev })}
          className={`${navBtn} bg-sky-100 text-sky-800`}
        >
          {t.prevTopic}
        </button>
        <button
          type="button"
          disabled={!next}
          onClick={() => next && onSelect({ kind: "topic", ...next })}
          className={`${navBtn} bg-gradient-to-br from-teal-400 to-sky-500 text-white`}
        >
          {t.nextTopic}
        </button>
      </div>
    </section>
  );
}

/**
 * Menu di bagian atas halaman: semua bagian dan topik terlihat sekaligus.
 * Mengetuk menu mengganti isi di bawahnya di tempat (seperti tab),
 * tanpa scroll atau lompat ke bagian lain halaman.
 */
function PrayerMenu({
  loc,
  selection,
  onSelect,
}: {
  loc: Locale;
  selection: Selection;
  onSelect: (sel: Selection) => void;
}) {
  const t = T[loc];
  const mainSections: { kind: "waktu" | "wudu" | "gerakan"; icon: string; label: string }[] = [
    { kind: "waktu", icon: "🕐", label: t.waktuTitle },
    { kind: "wudu", icon: "💧", label: t.wuduTitle },
    { kind: "gerakan", icon: "🕌", label: t.sholatTitle },
  ];
  return (
    <nav aria-label={t.menuTitle} className="card-cloud p-5">
      <h2 className="flex items-center gap-2 text-xl font-extrabold text-sky-700 sm:text-2xl">
        <span aria-hidden="true">🧭</span>
        {t.menuTitle}
      </h2>
      <p className="mt-1 text-sm font-semibold text-sky-900/75">{t.menuHint}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {mainSections.map((s) => {
          const active = selection.kind === s.kind;
          return (
            <button
              key={s.kind}
              type="button"
              aria-pressed={active}
              onClick={() => onSelect({ kind: s.kind })}
              className={`min-h-11 rounded-full px-4 py-2 text-sm font-extrabold shadow-md ring-2 transition active:scale-95 ${
                active
                  ? "bg-gradient-to-br from-teal-400 to-sky-500 text-white ring-amber-300"
                  : "bg-sky-50 text-sky-800 ring-sky-100 hover:bg-sky-100"
              }`}
            >
              <span aria-hidden="true">{s.icon} </span>
              {s.label}
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex flex-col gap-5">
        {PRAYER_TOPIC_GROUPS.map((group, groupIndex) => (
          <div key={group.title.id}>
            <button
              type="button"
              onClick={() => onSelect({ kind: "topic", groupIndex, topicIndex: 0 })}
              className="flex min-h-11 flex-wrap items-center gap-2 text-left text-base font-extrabold text-teal-700 sm:text-lg"
            >
              <span aria-hidden="true">{group.icon}</span>
              {group.title[loc]}
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-extrabold text-amber-800 ring-2 ring-amber-200">
                {t.menuTopics(group.topics.length)}
              </span>
            </button>
            <div className="mt-1 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {group.topics.map((topic, topicIndex) => {
                const active =
                  selection.kind === "topic" &&
                  selection.groupIndex === groupIndex &&
                  selection.topicIndex === topicIndex;
                return (
                  <button
                    key={topic.title.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onSelect({ kind: "topic", groupIndex, topicIndex })}
                    className={`min-h-11 rounded-2xl px-3 py-2 text-left text-sm font-bold leading-snug ring-2 transition active:scale-95 ${
                      active
                        ? "bg-gradient-to-br from-teal-400 to-sky-500 text-white shadow-md ring-amber-300"
                        : "bg-sky-50 text-sky-800 ring-sky-100 hover:bg-sky-100"
                    }`}
                  >
                    {topic.title[loc]}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </nav>
  );
}

export function PrayerGuideContent() {
  const { locale } = useLocale();
  const loc = locale as Locale;
  const t = T[loc];
  const [showBook, setShowBook] = useState(false);
  const [selection, setSelection] = useState<Selection>({ kind: "waktu" });
  const [canSpeak, setCanSpeak] = useState(false);
  const [guideSpeaking, setGuideSpeaking] = useState(false);

  useEffect(() => {
    setCanSpeak(typeof window !== "undefined" && "speechSynthesis" in window);
  }, []);

  const stopGuide = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setGuideSpeaking(false);
  }, []);

  // Never leave the guide being read aloud after leaving the page or
  // switching language.
  useEffect(() => stopGuide, [stopGuide]);
  useEffect(() => {
    stopGuide();
  }, [locale, stopGuide]);

  const listenGuide = useCallback(() => {
    if (!canSpeak) return;
    if (guideSpeaking) {
      stopGuide();
      return;
    }
    const synth = window.speechSynthesis;
    synth.cancel();
    const parts = [t.guideTitle, ...t.guideSteps.map((step) => step.text)];
    parts.forEach((part, i) => {
      const u = new SpeechSynthesisUtterance(part);
      u.lang = SPEECH_LANG[loc];
      u.rate = 0.95;
      if (i === parts.length - 1) {
        u.onend = () => setGuideSpeaking(false);
        u.onerror = () => setGuideSpeaking(false);
      }
      synth.speak(u);
    });
    setGuideSpeaking(true);
  }, [canSpeak, guideSpeaking, loc, stopGuide, t]);

  // Picking a section/topic stops the guide read-aloud first.
  const select = (sel: Selection) => {
    stopGuide();
    setSelection(sel);
  };
  return (
    <div className="flex flex-col gap-8">
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-sky-200 via-white to-amber-50 p-6 shadow-lg ring-4 ring-white/70 sm:p-8">
        <div className="dotted absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative flex flex-col items-center gap-4 sm:flex-row">
          <div className="floaty">
            <CloudPuppy size={130} />
          </div>
          <div className="text-center sm:text-left">
            <p className="text-base font-bold text-sky-500">{t.kicker}</p>
            <h1 className="mt-1 text-3xl font-extrabold text-sky-700 sm:text-4xl">{t.title}</h1>
            <p className="mt-2 text-lg font-semibold text-sky-900/80">{t.intro}</p>
          </div>
        </div>
      </section>

      <section
        aria-label={t.guideTitle}
        className="rounded-[2rem] bg-white/80 p-5 shadow-lg ring-4 ring-white/60 sm:p-6"
      >
        <h2 className="text-center text-2xl font-extrabold text-sky-700 sm:text-left">
          {t.guideTitle}
        </h2>
        <ol className="mt-4 grid gap-3 sm:grid-cols-3">
          {t.guideSteps.map((step, i) => (
            <li
              key={i}
              className="flex items-center gap-3 rounded-3xl bg-sky-50 p-3 sm:flex-col sm:p-4 sm:text-center"
            >
              <span
                aria-hidden="true"
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-sky-100 text-3xl shadow-inner"
              >
                {step.icon}
              </span>
              <span className="text-base leading-snug font-bold text-sky-900 sm:text-lg">
                {step.text}
              </span>
            </li>
          ))}
        </ol>
        {canSpeak && (
          <button
            type="button"
            onClick={listenGuide}
            aria-live="polite"
            className="btn-candy btn-candy-pink mt-4 min-h-14 w-full px-6 text-xl sm:w-auto"
          >
            {guideSpeaking ? t.guideSpeaking : t.listenGuide}
          </button>
        )}
      </section>

      <PrayerMenu loc={loc} selection={selection} onSelect={select} />

      {selection.kind === "waktu" && (
      <section className="flex flex-col gap-4">
        <SectionTitle icon="🕐">{t.waktuTitle}</SectionTitle>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {WAKTU.map((w) => (
            <div key={w.name} className="card-cloud flex flex-col items-center gap-1 p-4 text-center">
              <span className="text-4xl" aria-hidden="true">
                {w.icon}
              </span>
              <span className="text-xl font-extrabold text-sky-800">{w.name}</span>
              <span className="rounded-full bg-sky-100 px-3 py-0.5 text-sm font-bold text-sky-700">{t.rakaat(w.rakaat)}</span>
            </div>
          ))}
        </div>
        <p className="rounded-3xl bg-amber-100/70 px-5 py-3 text-center text-base font-bold text-amber-800 ring-2 ring-amber-200">{t.gift}</p>
      </section>
      )}

      {selection.kind === "wudu" && (
      <section className="flex flex-col gap-4">
        <SectionTitle icon="💧">{t.wuduTitle}</SectionTitle>
        <ol className="flex flex-col gap-3">
          {WUDU_STEPS.map((s, i) => (
            <StepCard key={s.title.id} index={i} step={s} loc={loc} />
          ))}
        </ol>
      </section>
      )}

      {selection.kind === "gerakan" && (
      <section className="flex flex-col gap-4">
        <SectionTitle icon="🕌">{t.sholatTitle}</SectionTitle>
        <ol className="flex flex-col gap-3">
          {SHOLAT_STEPS.map((s, i) => (
            <StepCard key={s.title.id} index={i} step={s} loc={loc} />
          ))}
        </ol>
        <div className="flex gap-4 rounded-[1.75rem] bg-gradient-to-br from-teal-50 to-emerald-50 p-5 shadow-md ring-4 ring-white/60">
          <span className="text-4xl" aria-hidden="true">
            🤲
          </span>
          <div>
            <h3 className="text-lg font-extrabold text-teal-700 sm:text-xl">{t.closingTitle}</h3>
            <p className="mt-1 text-base font-medium leading-relaxed text-sky-900/85">{t.closingText}</p>
          </div>
        </div>
      </section>
      )}

      {selection.kind === "topic" && (
        <SelectedTopicSection
          key={`${selection.groupIndex}-${selection.topicIndex}`}
          loc={loc}
          groupIndex={selection.groupIndex}
          topicIndex={selection.topicIndex}
          onSelect={select}
        />
      )}

      <section className="card-cloud p-5">
        <h3 className="text-center text-xl font-extrabold text-sky-700">{t.bookTitle}</h3>
        <p className="mt-1 text-center text-sm font-semibold text-sky-900/70">{t.bookText}</p>
        <div className="mt-3 text-center">
          <button
            type="button"
            onClick={() => setShowBook((v) => !v)}
            className="btn-candy btn-candy-pink min-h-12 px-6"
            aria-expanded={showBook}
          >
            {showBook ? t.closeBook : t.openBook}
          </button>
        </div>
        {showBook && (
          <div className="mt-4">
            <iframe
              src="https://dn790000.ca.archive.org/0/items/ebook_aswaja/Tuntunan-Shalat-Lengkap.pdf"
              title="Tuntunan Shalat Lengkap (PDF)"
              className="h-[520px] w-full rounded-3xl border-4 border-white shadow"
              loading="lazy"
            />
            <p className="mt-2 text-center text-sm font-semibold text-sky-900/60">
              {t.bookFallback}
              <a
                href="https://dn790000.ca.archive.org/0/items/ebook_aswaja/Tuntunan-Shalat-Lengkap.pdf"
                target="_blank"
                rel="noreferrer"
                className="font-bold text-sky-600 underline"
              >
                Tuntunan Shalat Lengkap (PDF)
              </a>
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

// English localization data for the Iqra workbook (src/lib/iqra.ts).
//
// IQRA_PAGES is keyed by `${jilid}:${page}` and carries the English title /
// subtitle / footerNote for every page. Titles that are pure Arabic or pure
// transliteration notation are carried over unchanged (Arabic stays Arabic).
//
// IQRA_TEXTS maps each Indonesian instructional text used in note /
// split-note / teaching rows and waqf-table entries to its English
// translation. Keys are the exact Indonesian source strings.

export interface IqraPageL10n {
  title?: string;
  subtitle?: string;
  footerNote?: string;
}

export const IQRA_PAGES: Record<string, IqraPageL10n> = {
  "1:1": {
    "title": "Read directly: A – Ba, and so on. No need to break it down or spell it out.",
    "subtitle": "Read with short sounds."
  },
  "1:2": {
    "title": "Read directly: A – Ba–Ta, and so on.",
    "subtitle": "With short sounds"
  },
  "1:3": {
    "title": "Read directly: A – Ba–Ta–Tsa, and so on.",
    "subtitle": "With short sounds"
  },
  "1:4": {
    "title": "جَ",
    "subtitle": ""
  },
  "1:5": {
    "title": "جَ حَ",
    "subtitle": ""
  },
  "1:6": {
    "title": "جَ حَ خَ",
    "subtitle": ""
  },
  "1:7": {
    "title": "دَ",
    "subtitle": ""
  },
  "1:8": {
    "title": "دَ ذَ",
    "subtitle": ""
  },
  "1:9": {
    "title": "رَ",
    "subtitle": ""
  },
  "1:10": {
    "title": "رَ زَ",
    "subtitle": ""
  },
  "1:11": {
    "title": "سَ",
    "subtitle": ""
  },
  "1:12": {
    "title": "سَ شَ",
    "subtitle": ""
  },
  "1:13": {
    "title": "صَ",
    "subtitle": ""
  },
  "1:14": {
    "title": "صَ ضَ",
    "subtitle": ""
  },
  "1:15": {
    "title": "طَ",
    "subtitle": ""
  },
  "1:16": {
    "title": "طَ ظَ",
    "subtitle": ""
  },
  "1:17": {
    "title": "عَ",
    "subtitle": ""
  },
  "1:18": {
    "title": "عَ غَ",
    "subtitle": ""
  },
  "1:19": {
    "title": "فَ",
    "subtitle": ""
  },
  "1:20": {
    "title": "فَ قَ",
    "subtitle": ""
  },
  "1:21": {
    "title": "كَ",
    "subtitle": ""
  },
  "1:22": {
    "title": "لَ",
    "subtitle": ""
  },
  "1:23": {
    "title": "مَ",
    "subtitle": ""
  },
  "1:24": {
    "title": "نَ",
    "subtitle": ""
  },
  "1:25": {
    "title": "وَ",
    "subtitle": ""
  },
  "1:26": {
    "title": "هَ",
    "subtitle": ""
  },
  "1:27": {
    "title": "يَ",
    "subtitle": ""
  },
  "1:28": {
    "title": "",
    "subtitle": ""
  },
  "1:29": {
    "title": "",
    "subtitle": ""
  },
  "1:30": {
    "title": "IMPORTANT",
    "subtitle": "DISTINGUISH CLEARLY BETWEEN"
  },
  "1:31": {
    "title": "EBTA",
    "subtitle": "ESPECIALLY IN THIS JILID 1, IF IT IS NOT YET MASTERED, REPEAT IT AGAIN AND AGAIN!",
    "footerNote": "ONCE IT IS FLUENT AND CORRECT, THE STUDENT MAY MOVE UP"
  },
  "2:1": {
    "title": "",
    "subtitle": ""
  },
  "2:2": {
    "title": "",
    "subtitle": ""
  },
  "2:3": {
    "title": "",
    "subtitle": ""
  },
  "2:4": {
    "title": "جَ رَ = جَرَ حَجَرَ",
    "subtitle": ""
  },
  "2:5": {
    "title": "سَ دَ = سَدَ شَ رَ = شَرَ",
    "subtitle": "صَ دَ = صَدَ ضَ رَ = ضَرَ"
  },
  "2:6": {
    "title": "عَ دَ = عَدَ بَ عَ = بَعَ",
    "subtitle": "بَ عَ دَ = بَعَدَ"
  },
  "2:7": {
    "title": "",
    "subtitle": ""
  },
  "2:8": {
    "title": "نَ فَ قَ = نَفَقَ",
    "subtitle": ""
  },
  "2:9": {
    "title": "",
    "subtitle": ""
  },
  "2:10": {
    "title": "كَ تَ بَ = كَتَبَ",
    "subtitle": ""
  },
  "2:11": {
    "title": "اَ لَنَا لَ",
    "subtitle": "When at the front / in the middle, it is not اَ but اَ"
  },
  "2:12": {
    "title": "جَ مَ عَ = جَمَعَ",
    "subtitle": ""
  },
  "2:13": {
    "title": "نَ هَ رَ = نَهَرَ",
    "subtitle": ""
  },
  "2:14": {
    "title": "If needed, the name of the letter ALIF may be introduced",
    "subtitle": "Read it long: aa .... baa .... بَا aa .... اَ"
  },
  "2:15": {
    "title": "The readings must be clearly different",
    "subtitle": "WHICH IS LONG – WHICH IS SHORT"
  },
  "2:16": {
    "title": "",
    "subtitle": ""
  },
  "2:17": {
    "title": "ضَ ظَ ذَ غَ خَ فَ هَ حَ عَ أَ شَ ثَ",
    "subtitle": "Discipline with LONG and SHORT is ABSOLUTE and CERTAIN, so ... be careful!"
  },
  "2:18": {
    "title": "",
    "subtitle": ""
  },
  "2:19": {
    "title": "نَ جَ حَ = نَجَحَ = نَجَحَ",
    "subtitle": ""
  },
  "2:20": {
    "title": "Keep paying attention",
    "subtitle": "ITS LONG AND SHORT LENGTHS"
  },
  "2:21": {
    "title": "بَ = بَا اَ--- = اَ---",
    "subtitle": ""
  },
  "2:22": {
    "title": "سَكَا = سَكَى",
    "subtitle": "ى = treated as if it does not exist"
  },
  "2:23": {
    "title": "",
    "subtitle": ""
  },
  "2:24": {
    "title": "لَمَا = لَمَا",
    "subtitle": ""
  },
  "2:25": {
    "title": "",
    "subtitle": ""
  },
  "2:26": {
    "title": "",
    "subtitle": ""
  },
  "2:27": {
    "title": "",
    "subtitle": ""
  },
  "2:28": {
    "title": "",
    "subtitle": ""
  },
  "2:29": {
    "title": "DISTINGUISH CLEARLY",
    "subtitle": "The sound of the letters and their long–short lengths"
  },
  "2:30": {
    "title": "EBTA",
    "subtitle": "When the reading's makhraj is already correct (even if slow) and all its LONG – SHORT lengths are correct, the student may move up to the next jilid ..............."
  },
  "3:1": {
    "title": "Bi = بِ i = ــِـ",
    "subtitle": "EVERYTHING IS READ SHORT; IT MUST NOT BE LENGTHENED"
  },
  "3:2": {
    "title": "Remember, do not get it wrong.",
    "subtitle": "Which readings are MAD (long) and which are not MAD (short)"
  },
  "3:3": {
    "title": "",
    "subtitle": ""
  },
  "3:4": {
    "title": "",
    "subtitle": ""
  },
  "3:5": {
    "title": "",
    "subtitle": ""
  },
  "3:6": {
    "title": "Bii = بِيْ i = ــِيْ / يِ---",
    "subtitle": "The teacher may introduce the name YA' sukun, or silent YA'"
  },
  "3:7": {
    "title": "Readings that are SHORT............",
    "subtitle": "Read it REALLY SHORT"
  },
  "3:8": {
    "title": "Hii = هِ = ـهِـ--- = ـهِـ = هِ",
    "subtitle": ""
  },
  "3:9": {
    "title": "",
    "subtitle": "",
    "footerNote": "REPEAT IT AGAIN AND AGAIN! UNTIL THERE ARE NO MORE MISTAKES"
  },
  "3:10": {
    "title": "هَـ--- = ـهَـ--- = ---هَ--- = --هَ",
    "subtitle": "ةَ--- = ـةَ--- = ---تَ--- = تَ"
  },
  "3:11": {
    "title": "Nii = نِى ii = ــِى",
    "subtitle": "ى = treated as if it does not exist"
  },
  "3:12": {
    "title": "",
    "subtitle": ""
  },
  "3:13": {
    "title": "",
    "subtitle": ""
  },
  "3:14": {
    "title": "Bu = بُ u = ـُـ",
    "subtitle": ""
  },
  "3:15": {
    "title": "",
    "subtitle": ""
  },
  "3:16": {
    "title": "",
    "subtitle": ""
  },
  "3:17": {
    "title": "Buu = بُوْ uu = ـــُوْ",
    "subtitle": "The teacher may introduce the name WĀU sukun, or silent WĀU"
  },
  "3:18": {
    "title": "قَالُوا",
    "subtitle": "ا = treated as if it does not exist"
  },
  "3:19": {
    "title": "Huu = ـهُ uu = ـــُ",
    "subtitle": ""
  },
  "3:20": {
    "title": "",
    "subtitle": ""
  },
  "3:21": {
    "title": "",
    "subtitle": ""
  },
  "3:22": {
    "title": "",
    "subtitle": ""
  },
  "3:23": {
    "title": "",
    "subtitle": ""
  },
  "3:24": {
    "title": "",
    "subtitle": ""
  },
  "3:25": {
    "title": "",
    "subtitle": ""
  },
  "3:26": {
    "title": "",
    "subtitle": ""
  },
  "3:27": {
    "title": "",
    "subtitle": ""
  },
  "3:28": {
    "title": "",
    "subtitle": ""
  },
  "3:29": {
    "title": "EBTA",
    "subtitle": "It is a big mistake to get the LONG – SHORT lengths wrong"
  },
  "3:30": {
    "title": "",
    "subtitle": ""
  },
  "4:1": {
    "title": "Ban = بً an = ــًـ",
    "subtitle": "BAN IS READ SHORT!\nا = treated as if it does not exist"
  },
  "4:2": {
    "title": "Bin = بٍ in = ــٍـ",
    "subtitle": ""
  },
  "4:3": {
    "title": "",
    "subtitle": ""
  },
  "4:4": {
    "title": "Bun = بٌ un = ــٌـ",
    "subtitle": ""
  },
  "4:5": {
    "title": "",
    "subtitle": ""
  },
  "4:6": {
    "title": "Baina = بَيْنَ Biina = بِيْنَ i = يْــ",
    "subtitle": ""
  },
  "4:7": {
    "title": "They must be clearly different:",
    "subtitle": "WHICH READINGS ARE LONG\nAND WHICH ARE SHORT"
  },
  "4:8": {
    "title": "Bau = بَوْ Buu = بُوْ u = وْ---",
    "subtitle": ""
  },
  "4:9": {
    "title": "",
    "subtitle": "",
    "footerNote": "REPEAT IT AGAIN AND AGAIN!\nuntil there are no more mistakes"
  },
  "4:10": {
    "title": "Lam = لَمْ m = مْ---",
    "subtitle": ""
  },
  "4:11": {
    "title": "If there is a mistake, repeating it does not have to start from\nthe beginning; just repeat the word that was wrong.",
    "subtitle": ""
  },
  "4:12": {
    "title": "",
    "subtitle": ""
  },
  "4:13": {
    "title": "",
    "subtitle": ""
  },
  "4:14": {
    "title": "",
    "subtitle": ""
  },
  "4:15": {
    "title": "Man = مَنْ n = نْ---",
    "subtitle": ""
  },
  "4:16": {
    "title": "",
    "subtitle": ""
  },
  "4:17": {
    "title": "أَبْ أَجْ أَدْ أَطْ أَقْ",
    "subtitle": "Its qolqolah must be clearly heard"
  },
  "4:18": {
    "title": "",
    "subtitle": ""
  },
  "4:19": {
    "title": "",
    "subtitle": ""
  },
  "4:20": {
    "title": "THE DIFFERENCE MUST BE CLEAR",
    "subtitle": "تَأْ تَعْ تَكْ تَقْ"
  },
  "4:21": {
    "title": "",
    "subtitle": ""
  },
  "4:22": {
    "title": "GETTING LONG AND SHORT WRONG",
    "subtitle": "CAN RUIN THE MEANING\nSo be careful!"
  },
  "4:23": {
    "title": "",
    "subtitle": ""
  },
  "4:24": {
    "title": "",
    "subtitle": ""
  },
  "4:25": {
    "title": "",
    "subtitle": ""
  },
  "4:26": {
    "title": "",
    "subtitle": ""
  },
  "4:27": {
    "title": "",
    "subtitle": ""
  },
  "4:28": {
    "title": "",
    "subtitle": ""
  },
  "4:29": {
    "title": "EBTA",
    "subtitle": "• Its makhraj\n• MAD (the long readings)\n• Its qolqolah\n• The difference between → أ ع ك ق\nIt may be read slowly, as long as everything is correct."
  },
  "4:30": {
    "title": "",
    "subtitle": ""
  },
  "5:1": {
    "title": "The Alif is treated as if it does not exist",
    "subtitle": ""
  },
  "5:2": {
    "title": "REMEMBER!",
    "subtitle": "Many Alif letters are treated as if they do not exist"
  },
  "5:3": {
    "title": "When stopping (waqf), the last letter is read as sukun (silent).",
    "subtitle": "اَمِنْ ← اَمِيْنْ"
  },
  "5:4": {
    "title": "",
    "subtitle": ""
  },
  "5:5": {
    "title": "",
    "subtitle": ""
  },
  "5:6": {
    "title": "When stopping (waqf), the tanwin (ــًــ) is dropped and it is read long:",
    "subtitle": "اَبَدًا ← اَبَدَا"
  },
  "5:7": {
    "title": "When stopping (waqf), ة changes into ه with sukun (silent)",
    "subtitle": "اَبِيَةُ ← اَبِيَهْ"
  },
  "5:8": {
    "title": "",
    "subtitle": ""
  },
  "5:9": {
    "title": "لَا أَعْبُدُ - أُولٰئِكَ",
    "subtitle": "Read long, 5 harokat. The letter و is treated as if it does not exist."
  },
  "5:10": {
    "title": "إِنْ نَّ = إِنَّ",
    "subtitle": "Every reading that meets a tasydid (ــــّــــ), the sound is pressed, held for 2 harokat, and hummed."
  },
  "5:11": {
    "title": "نْ (ــًــ) merges in with a humming sound",
    "subtitle": ""
  },
  "5:12": {
    "title": "ال...",
    "subtitle": "ال (Alif Lam) is treated as if it does not exist"
  },
  "5:13": {
    "title": "",
    "subtitle": ""
  },
  "5:14": {
    "title": "",
    "subtitle": ""
  },
  "5:15": {
    "title": "",
    "subtitle": ""
  },
  "5:16": {
    "title": "",
    "subtitle": ""
  },
  "5:17": {
    "title": "",
    "subtitle": ""
  },
  "5:18": {
    "title": "",
    "subtitle": ""
  },
  "5:19": {
    "title": "When it meets ب, it is read with a hum",
    "subtitle": ""
  },
  "5:20": {
    "title": "",
    "subtitle": ""
  },
  "5:21": {
    "title": "",
    "subtitle": ""
  },
  "5:22": {
    "title": "If the letter before it has the vowel A or U, it is read LOH",
    "subtitle": "وَاللّٰهُ - رَسُولُ اللَّهِ"
  },
  "5:23": {
    "title": "If the letter before it has the vowel i, it is read LAH",
    "subtitle": "بِاللّٰهِ - حَمْدِ اللَّهِ"
  },
  "5:24": {
    "title": "It merges in with a sound without a hum",
    "subtitle": "So the نْ / tanwin sound disappears"
  },
  "5:25": {
    "title": "It merges in without a hum",
    "subtitle": "So the نْ / tanwin sound disappears"
  },
  "5:26": {
    "title": "",
    "subtitle": ""
  },
  "5:27": {
    "title": "وَلَا الضَّالِّينَ",
    "subtitle": "The reading must be 6 harokat long before it is followed by the tasydid."
  },
  "5:28": {
    "title": "",
    "subtitle": ""
  },
  "5:29": {
    "title": "EBTA",
    "subtitle": "When everything is correct, even if the reading is slow, the student may move up to Jilid 6."
  },
  "5:30": {
    "title": "",
    "subtitle": ""
  },
  "6:1": {
    "title": "",
    "subtitle": ""
  },
  "6:2": {
    "title": "",
    "subtitle": ""
  },
  "6:3": {
    "title": "",
    "subtitle": ""
  },
  "6:4": {
    "title": "",
    "subtitle": ""
  },
  "6:5": {
    "title": "",
    "subtitle": ""
  },
  "6:6": {
    "title": "",
    "subtitle": ""
  },
  "6:7": {
    "title": "",
    "subtitle": ""
  },
  "6:8": {
    "title": "",
    "subtitle": ""
  },
  "6:9": {
    "title": "",
    "subtitle": ""
  },
  "6:10": {
    "title": "",
    "subtitle": ""
  },
  "6:11": {
    "title": "",
    "subtitle": ""
  },
  "6:12": {
    "title": "",
    "subtitle": ""
  },
  "6:13": {
    "title": "",
    "subtitle": ""
  },
  "6:14": {
    "title": "",
    "subtitle": ""
  },
  "6:15": {
    "title": "",
    "subtitle": ""
  },
  "6:16": {
    "title": "",
    "subtitle": ""
  },
  "6:17": {
    "title": "",
    "subtitle": ""
  },
  "6:18": {
    "title": "",
    "subtitle": ""
  },
  "6:19": {
    "title": "",
    "subtitle": ""
  },
  "6:20": {
    "title": "",
    "subtitle": ""
  },
  "6:21": {
    "title": "لَهُنَّ",
    "subtitle": "The way to stop on it (waqf) is: the \"hun\" sound is pressed and ... held for 2 harokat"
  },
  "6:22": {
    "title": "مَاءً ← مَاءَا",
    "subtitle": "When stopping (waqf), \"an\" is read as \"aa.\" (2 harokat long)"
  },
  "6:23": {
    "title": "وَالْفَتْحِ",
    "subtitle": "When stopping (waqf), the \"fat\" sound is pressed and followed by the sound of ح in a low voice."
  },
  "6:24": {
    "title": "رَبِّ احْكُمْ بِالْحَقِّ",
    "subtitle": "Qolqolah letters with a tasydid, when stopped on (waqf): the sound is pressed, held for 2 harokat, then followed by the qolqolah"
  },
  "6:25": {
    "title": "",
    "subtitle": ""
  },
  "6:26": {
    "title": "",
    "subtitle": ""
  },
  "6:27": {
    "title": "EBTA",
    "subtitle": "This Jilid 6 is not limited to pages 29 to 32 only. If needed, other pages may also be used to make sure of the student's reading ability. When everything is truly correct, only then is the student PASSED."
  },
  "6:28": {
    "title": "",
    "subtitle": ""
  },
  "6:29": {
    "title": "",
    "subtitle": ""
  },
  "6:30": {
    "title": "",
    "subtitle": ""
  }
};

export const IQRA_TEXTS: Record<string, string> = {
  "Jika bacaan sering dipanjang-panjangkan karena berfikir membacanya putus-putus saja !": "If the reading keeps getting lengthened because the student is thinking, just read it in separate, broken pieces!",
  "Membacanya boleh PUTUS-PUTUS. Meskipun digandeng hurufnya": "It may be read BROKEN UP (piece by piece), even though the letters are joined",
  "Mulai halaman yang ada \"mad\" ini, membacanya sebaiknya sudah mulai bersambung. Namun bila ada yang cenderung memanjangkan yang semestinya dibaca pendek, maka agar ditegur/diarahkan dengan: \"Membacanya putus saja\". Dan bila santri memanjangkan bacaan karena sambil berfikir huruf di depannya, maka harap dibaca putus pula. Terdiam sejenak tidak mengapa.": "From the pages that have this \"mad\" onwards, the reading should ideally start to be joined (continuous). But if someone tends to lengthen what should be read short, they should be corrected/guided with: \"Just read it in separate pieces.\" And if a student lengthens the reading because they are thinking about the letter ahead, please read it in separate pieces as well. Pausing for a moment is fine.",
  "Bagus Dibaca dengan \"Irama Nyanyian\"": "It is good to read it with a \"singing rhythm\"",
  "Keliru Baca Panjang - Pendek Adalah KESALAHAN BESAR !!": "Getting the LONG – SHORT reading wrong is a BIG MISTAKE!!",
  "Biar Pelan, asal betul ......... PANJANG PENDEK - nya": "Better slow, as long as it is correct ......... its LONG – SHORT lengths",
  "Harus tepat ................. PANJANG PENDEK - nya !": "It must be exactly right ................. its LONG – SHORT lengths!",
  "BIAR PELAN ...... ASAL BENAR": "BETTER SLOW ...... AS LONG AS IT IS CORRECT",
  "MAAF, JANGAN DITERUSKAN DULU !\nbila masih keliru panjang - pendeknya": "SORRY, DO NOT CONTINUE YET!\nif the long – short lengths are still wrong",
  "WALAU LANCAR, TAPI TAK BENAR\nMAKA JANGAN DILANJUTKAN\nUlangi sampai betul semua.": "EVEN IF IT IS FLUENT, BUT NOT CORRECT,\nTHEN DO NOT CONTINUE.\nRepeat until everything is right.",
  "Membacanya boleh terputus-putus\nASAL BENAR WALAU PELAN": "It may be read in broken pieces\nAS LONG AS IT IS CORRECT, EVEN IF SLOW",
  "MAAF, ULANGILAH ..... ! Sampai benar semuanya.": "SORRY, REPEAT IT .....! Until everything is correct.",
  "Jika belum benar semua, jangan diteruskan ke halaman EBTA. Coba diulangi lagi !": "If it is not all correct yet, do not continue to the EBTA page. Try repeating it again!",
  "Bila belum betul semua, lebih-lebih ...... PANJANG - PENDEKNYA STOP ! JANGAN DINAIKKAN ! Sabarlah ..... Mengulang": "If it is not all correct yet, especially ...... its LONG – SHORT lengths, STOP! DO NOT MOVE THE STUDENT UP! Be patient ..... keep repeating",
  "Harus selalu diperhatikan :\n- Bacaan mad (panjang)\n- dan yang bukan mad (pendek)": "Always pay attention to:\n- Mad readings (long)\n- and those that are not mad (short)",
  "Maaf, ULANGILAH\nSampai benar semuanya.": "Sorry, REPEAT IT\nuntil everything is correct.",
  "BIARLAH PELAN, ASAL BENAR": "LET IT BE SLOW, AS LONG AS IT IS CORRECT",
  "Sebaiknya diulang-ulang sampai lancar\nbenar.": "It is best to repeat it again and again until it is fluent\nand correct.",
  "SABAR-ULANGILAH LAGI !\nsampai tak ada yang keliru.": "BE PATIENT — REPEAT IT AGAIN!\nuntil nothing is wrong.",
  "Bagus, tetapi ulangilah. Sehingga tidak ada\nyang keliru lagi. Barulah EBTA.": "Good, but repeat it, so that there is nothing\nwrong anymore. Only then, EBTA.",
  "MAAF, bila belum betul semua, jangan naik\ndulu ke jilid berikutnya.": "SORRY, if it is not all correct yet, do not move up\nto the next jilid yet.",
  "Setiap bacaan yang menghadap tasydid agar ditekan dan ditahan 2 harokat.": "Every reading that meets a tasydid should be pressed and held for 2 harokat.",
  "MAAF ! Bila belum benar semuanya\nsebaiknya tak segan mengulang": "SORRY! If it is not all correct yet,\nit is best not to hesitate to repeat",
  "Masuk dengan dengung\nDitekan & ditahan 2 harokat": "It merges in with a hum\nPressed & held for 2 harokat",
  "Nun sukun / tanwin\nberubah menjadi م": "Nun sukun / tanwin\nchanges into م",
  "Dibaca samar-samar & dengung\nBila bertemu dengan salah satu dari 15 huruf di bawah ini": "Read faintly & with a hum\nWhen it meets one of the 15 letters below",
  "Boleh waqof boleh terus": "May stop (waqf) or may continue",
  "Harus waqof": "Must stop (waqf)",
  "Bukan tempat waqof utama terus": "Not a waqf place; continue (do not stop)",
  "Berhenti lebih utama": "Stopping is preferred",
  "Dibaca terus lebih utama": "Continuing is preferred",
  "Boleh waqof disalah satu tanda tsb.": "May stop (waqf) at one of those signs.",
  "Sebelum EBTA, santri agar dikenalkan dan diajarkan huruf-huruf awal surat di bawah ini, dengan bacaan yang benar-benar betul.": "Before EBTA, students should be introduced to and taught the opening letters of the surahs below, with truly correct reading.",
  "PENTING\n\nBila telah benar semua, syukur lancar: LULUS\n\nBila terpaksa belum lancar, tetapi benar semuanya, bisa di-LULUS-kan juga. Insya Allah setelah tadarus beberapa juz akan lancar sendiri.\n\nKhusus bacaan Ikhfa': bila sekiranya belum menguasai betul boleh di-LULUS-kan pula. Insya Allah akan bisa dikuasai sambil dibimbing dalam bertadarus.\n\nPelajaran Ilmu Tajwid diberikan setelah bacaan santri LANCAR dan BENAR semuanya.": "IMPORTANT\n\nWhen everything is correct, and hopefully fluent: PASSED\n\nIf, of necessity, it is not yet fluent but everything is correct, the student may still be PASSED. God willing (Insya Allah), after tadarus of several juz it will become fluent on its own.\n\nEspecially for the Ikhfa' readings: if they are not yet fully mastered, the student may also be PASSED. God willing, they can be mastered while being guided during tadarus.\n\nTajwid lessons are given after the student's reading is FLUENT and CORRECT in everything."
};

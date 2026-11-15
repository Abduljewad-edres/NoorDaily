export const adhkarCategories = [
  { id: 'morning', title: 'Morning Adhkar', arabicTitle: 'أذكار الصباح' },
  { id: 'evening', title: 'Evening Adhkar', arabicTitle: 'أذكار المساء' },
  { id: 'afterSalah', title: 'After Salah', arabicTitle: 'أذكار بعد الصلاة' },
  { id: 'sleeping', title: 'Before Sleeping', arabicTitle: 'أذكار النوم' },
  { id: 'waking', title: 'Upon Waking Up', arabicTitle: 'أذكار الاستيقاظ' },
  { id: 'eating', title: 'Food & Drink', arabicTitle: 'أدعية الطعام والشراب' },
  { id: 'travel', title: 'Travel & Journey', arabicTitle: 'أدعية السفر' },
  { id: 'home', title: 'Home Invocations', arabicTitle: 'أدعية دخول وخروج المنزل' }
];

export const adhkarData = [
  // MORNING
  {
    id: 'm-1',
    category: 'morning',
    title: 'Ayat al-Kursi',
    arabicText: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
    transliteration: "Allahu la ilaha illa Huwa, Al-Hayyul-Qayyum. La ta'khudhuhu sinatun wa la nawm...",
    translations: {
      en: "Allah! There is no deity except Him, the Ever-Living, the Sustainer of all existence. Neither drowsiness overtakes Him nor sleep...",
      am: "አላህ ከእርሱ በስተቀር ሌላ አምላክ የለም፤ ሕያው ሁሉን አስተናባሪ ነው፤ እንቅልፍም ማሸለብም አትይዘውም...",
      om: "Allaah isa malee dhugaan gabbaramaan hin jiru; Jiraataa, hunda danda'aadha..."
    },
    reference: 'Surah Al-Baqarah 2:255 (Protected until evening)',
    repetitionCount: 1
  },
  {
    id: 'm-2',
    category: 'morning',
    title: 'Sayyid al-Istighfar (Master of Supplication for Forgiveness)',
    arabicText: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
    transliteration: "Allahumma Anta Rabbi la ilaha illa Anta, khalaqtani wa ana 'abduka, wa ana 'ala 'ahdika wa wa'dika mastata'tu, a'udhu bika min sharri ma sana'tu, abu'u laka bini'matika 'alayya, wa abu'u bidhanbi faghfir li fa-innahu la yaghfirudh-dhunuba illa Anta.",
    translations: {
      en: "O Allah, You are my Lord, there is no deity worthy of worship except You. You created me and I am Your servant, and I abide by Your covenant and promise as best I can...",
      am: "አላህ ሆይ! አንተ ጌታዬ ነህ፤ ከአንተ ውጪ አምላክ የለም፤ ፈጠርከኝ እኔ ባሪያህ ነኝ፤ በቃልኪዳንህ ላይ በቻልኩት መጠን እቆያለሁ...",
      om: "Yaa Allaah! Ati Gooftaa kiyya, si malee gabbaramaan hin jiru, na uumte ani garbicha keeti..."
    },
    reference: 'Sahih al-Bukhari (Whoever says it in morning believing it and dies that day enters Paradise)',
    repetitionCount: 1
  },
  {
    id: 'm-3',
    category: 'morning',
    title: 'Asbahna wa Asbahal-Mulku Lillah',
    arabicText: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    transliteration: "Asbahna wa asbahal-mulku lillahi, wal-hamdu lillahi, la ilaha illallahu wahdahu la sharika lahu, lahul-mulku wa lahul-hamdu wa Huwa 'ala kulli shay'in Qadeer.",
    translations: {
      en: "We have reached the morning and the kingdom belongs to Allah, all praise is due to Allah, none has the right to be worshipped except Allah alone without partner...",
      am: "አነጋን፤ ንግስናውም ለአላህ ሆነ፤ ምስጋናም ለአላህ ነው፤ ከአላህ በስተቀር በእውነት የሚመለክ የለም...",
      om: "Bariisifne mootummaanis kan Allaahi ta'ee bariisise, faaruunis kan Allaahi..."
    },
    reference: 'Sahih Muslim',
    repetitionCount: 1
  },
  {
    id: 'm-4',
    category: 'morning',
    title: 'Bismillahil-ladhi la yadurru',
    arabicText: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    transliteration: "Bismillahil-ladhi la yadurru ma'as-mihi shay'un fil-ardi wa la fis-sama'i wa Huwas-Sami'ul-'Alim.",
    translations: {
      en: "In the name of Allah, with whose name nothing on earth or in heaven can cause harm, and He is the All-Hearing, the All-Knowing.",
      am: "በአላህ ስም፤ ያ በስሙ በምድርም በሰማይም ምንም ነገር የማይጎዳ ሲሆን እርሱ ሰሚ አዋቂ ነው።",
      om: "Maqaa Allaahi isa maqaasaatiin wanti tokkoyyuu lafaa fi samii keessatti hin miineen..."
    },
    reference: 'Abu Dawud, At-Tirmidhi (Whoever says it 3 times morning and evening, nothing shall harm them)',
    repetitionCount: 3
  },

  // EVENING
  {
    id: 'e-1',
    category: 'evening',
    title: 'Amsayna wa Amsal-Mulku Lillah',
    arabicText: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    transliteration: "Amsayna wa amsal-mulku lillahi wal-hamdu lillahi, la ilaha illallahu wahdahu la sharika lahu...",
    translations: {
      en: "We have reached the evening and the kingdom belongs to Allah, all praise is due to Allah alone...",
      am: "አመሸን፤ ንግስናውም ለአላህ ሆነ፤ ምስጋናም ለአላህ ነው...",
      om: "Dhiheeffanne mootummaanis kan Allaahi ta'ee dhiheeffate..."
    },
    reference: 'Sahih Muslim',
    repetitionCount: 1
  },
  {
    id: 'e-2',
    category: 'evening',
    title: "A'udhu bikalimatil-lahit-tammati",
    arabicText: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
    transliteration: "A'udhu bikalimatil-lahit-tammati min sharri ma khalaq.",
    translations: {
      en: "I seek refuge in the perfect words of Allah from the evil of what He has created.",
      am: "ከተፈጠሩት ነገሮች ሁሉ ክፋት በአላህ ሙሉ በሆኑት ቃላቶች እጠበቃለሁ።",
      om: "Jechoota Allaah guutuu ta'aniin sharrii wanta inni uumee irraa maganfadha."
    },
    reference: 'Sahih Muslim (Protection from all stings/harm that night)',
    repetitionCount: 3
  },

  // AFTER SALAH
  {
    id: 'as-1',
    category: 'afterSalah',
    title: 'Istighfar & Allahumma Antas-Salam',
    arabicText: 'أَسْتَغْفِرُ اللَّهَ (٣ مرات)، اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
    transliteration: "Astaghfirullah (3x), Allahumma Antas-Salamu wa minkas-salam, tabarakta ya Dhal-Jalali wal-Ikram.",
    translations: {
      en: "I seek Allah's forgiveness (3x). O Allah, You are Peace and from You comes peace. Blessed are You, O Owner of majesty and honor.",
      am: "አላህን ምህረት እጠይቃለሁ (3 ጊዜ)። አላህ ሆይ! አንተ ሰላም ነህ፤ ሰላምም ከአንተ ነው፤ የልቅናና የልግስና ባለቤት የሆንከው ሆይ ተባረክክ።",
      om: "Araarama Allaah kadhadha (si'a 3). Yaa Allaah! Ati nageenya, nageenyis sirraayi..."
    },
    reference: 'Sahih Muslim',
    repetitionCount: 1
  },
  {
    id: 'as-2',
    category: 'afterSalah',
    title: 'Tasbih, Tahmid, Takbir (33x each)',
    arabicText: 'سُبْحَانَ اللَّهِ (٣٣) ، الْحَمْدُ لِلَّهِ (٣٣) ، اللَّهُ أَكْبَرُ (٣٣) ، تَمَامَ الْمِائَةِ: لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    transliteration: "SubhanAllah (33x), Alhamdulillah (33x), Allahu Akbar (33x), completing 100 with: La ilaha illallahu wahdahu la sharika lahu...",
    translations: {
      en: "Glorify Allah 33 times, Praise Allah 33 times, Magnify Allah 33 times, and complete 100 with the declaration of Oneness.",
      am: "ሱብሓነላህ (33)፣ አልሐምዱሊላህ (33)፣ አላሁ አክበር (33)፣ በመቶኛው ላ ኢላሀ ኢለላህ...",
      om: "Subhaanallaah (33), AlhamduliLLaah (33), Allaahu Akbar (33)..."
    },
    reference: 'Sahih Muslim (Sins forgiven even if like foam on ocean)',
    repetitionCount: 1
  },

  // SLEEPING
  {
    id: 'sl-1',
    category: 'sleeping',
    title: 'Bismika Rabbi Wada’tu Janbi',
    arabicText: 'بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي وَبِكَ أَرْفَعُهُ، إِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ',
    transliteration: "Bismika Rabbi wada'tu janbi wa bika arfa'uh, in amsakta nafsi farhamha, wa in arsaltaha fahfazha bima tahfazu bihi 'ibadakas-salihin.",
    translations: {
      en: "In Your name, my Lord, I lay down my side and with Your mention I raise it. If You take my soul, have mercy on it, and if You release it, protect it as You protect Your righteous slaves.",
      am: "ጌታዬ ሆይ በስምህ ጎኔን አሳረፍኩ፤ ባንተም አነሳዋለሁ፤ ነፍሴን ከያዝካት እዘንላት፤ ከለቀቅካትም ደጋግ ባሮችህን በምትጠብቅበት ጠብቃት።",
      om: "Gooftaa kiyya! Maqaa keetiin cinaacha kiyya lafa kaa'e..."
    },
    reference: 'Sahih al-Bukhari, Sahih Muslim',
    repetitionCount: 1
  },

  // WAKING UP
  {
    id: 'wk-1',
    category: 'waking',
    title: 'Alhamdulillahil-ladhi Ahyana',
    arabicText: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    transliteration: "Al-hamdu lillahil-ladhi ahyana ba'da ma amatana wa ilayhin-nushur.",
    translations: {
      en: "All praise is for Allah who gave us life after having caused us to die, and unto Him is the resurrection.",
      am: "ምስጋና ለአላህ ይሁን፤ ያ ካሞተን በኋላ ህያው ላደረገን፤ መቀስቀሻውም ወደ እርሱ ብቻ ነው።",
      om: "Faaruun kan Allaah isa erga nu ajeesee booda nu jiraachiseeti..."
    },
    reference: 'Sahih al-Bukhari',
    repetitionCount: 1
  },

  // EATING & DRINKING
  {
    id: 'et-1',
    category: 'eating',
    title: 'Before and After Eating',
    arabicText: 'قَبْلَ الطَّعَامِ: بِسْمِ اللَّهِ. وَبَعْدَهُ: الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ',
    transliteration: "Before: Bismillah. After: Alhamdulillahilladhi at'amana wa saqana wa ja'alana muslimin.",
    translations: {
      en: "Before: In the name of Allah. After: Praise be to Allah who fed us and gave us drink and made us Muslims.",
      am: "ከምግብ በፊት፡ ቢስሚላህ። ከምግብ በኋላ፡ አልሐምዱሊላሂለዚ አጥአመና ወሰቃና ወጀአለና ሙስሊሚን።",
      om: "Nyaata dura: Bismillaah. Nyaata booda: AlhamduliLLaah..."
    },
    reference: 'Abu Dawud, At-Tirmidhi',
    repetitionCount: 1
  },

  // TRAVEL
  {
    id: 'tr-1',
    category: 'travel',
    title: "Dua for Traveling",
    arabicText: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ. اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَٰذَا الْبِرَّ وَالتَّقْوَىٰ',
    transliteration: "Subhanalladhi sakh-khara lana hadha wa ma kunna lahu muqrinin wa inna ila Rabbina lamunqalibun...",
    translations: {
      en: "Glory unto Him Who has subjected this to us, though we could never have achieved it by ourselves. And indeed to our Lord we will return...",
      am: "ይህን የገራልን ጌታ ጥራት ይገባው፤ እኛ ልንገራው የማንችል ነበርን፤ እኛም ወደ ጌታችን በእርግጥ ተመላሾች ነን...",
      om: "Qulqullina qaba inni kana nuuf laaffise..."
    },
    reference: 'Surah Az-Zukhruf 43:13-14 & Sahih Muslim',
    repetitionCount: 1
  },

  // HOME
  {
    id: 'hm-1',
    category: 'home',
    title: 'Leaving and Entering Home',
    arabicText: 'عِنْدَ الْخُرُوجِ: بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    transliteration: "Leaving: Bismillahi tawakkaltu 'alallahi, wa la hawla wa la quwwata illa billah.",
    translations: {
      en: "In the name of Allah, I place my trust in Allah, and there is no power nor strength except with Allah. (Angels say: You are guided, defended and protected).",
      am: "ከቤት ሲወጡ፡ በአላህ ስም በአላህ ላይ ተመካሁ፤ ከአላህ ውጪ ምንም ብልሀትና ኃይል የለም።",
      om: "Bismillaahi tawakkaltu alallaah..."
    },
    reference: 'Abu Dawud, At-Tirmidhi',
    repetitionCount: 1
  }
];


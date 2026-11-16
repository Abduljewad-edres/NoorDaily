export const adhkarCategories = [
  { id: 'morning', title: 'Morning Adhkar', arabicTitle: 'أذكار الصباح' },
  { id: 'evening', title: 'Evening Adhkar', arabicTitle: 'أذكار المساء' },
  { id: 'afterSalah', title: 'After Salah', arabicTitle: 'أذكار بعد الصلاة المفروضة' },
  { id: 'sleeping', title: 'Before Sleeping', arabicTitle: 'أذكار النوم' },
  { id: 'waking', title: 'Upon Waking Up', arabicTitle: 'أذكار الاستيقاظ' },
  { id: 'eating', title: 'Food & Drink', arabicTitle: 'أدعية الطعام والشراب' },
  { id: 'travel', title: 'Travel & Journey', arabicTitle: 'أدعية السفر والركوب' },
  { id: 'home', title: 'Home Invocations', arabicTitle: 'أدعية دخول وخروج المنزل' }
];

export const adhkarData = [
  // ==========================================
  // 1. MORNING ADHKAR (أذكار الصباح)
  // ==========================================
  {
    id: 'm-1',
    category: 'morning',
    title: 'Ayat al-Kursi (The Verse of the Throne)',
    arabicText: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
    transliteration: "Allahu la ilaha illa Huwa, Al-Hayyul-Qayyum. La ta'khudhuhu sinatun wa la nawm. Lahu ma fis-samawati wa ma fil-ard. Man dhal-ladhi yashfa'u 'indahu illa bi-idhnih. Ya'lamu ma bayna aydihim wa ma khalfahum, wa la yuhitoona bi-shay'im-min 'ilmihi illa bima sha'a. Wasi'a kursiyyuhus-samawati wal-ard, wa la ya'ooduhu hifzuhuma, wa Huwal-'Aliyyul-'Azeem.",
    translations: {
      en: "Allah! There is no deity except Him, the Ever-Living, the Sustainer of all existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth...",
      am: "አላህ ከእርሱ በስተቀር ሌላ አምላክ የለም፤ ሕያው ሁሉን አስተናባሪ ነው፤ እንቅልፍም ማሸለብም አትይዘውም፤ በሰማያትና በምድር ያለው ሁሉ የእርሱ ብቻ ነው...",
      om: "Allaah isa malee dhugaan gabbaramaan hin jiru; Jiraataa, hunda danda'aadha; Mugaatiinis ta'ee hirribni isa hin qabu..."
    },
    reference: 'Surah Al-Baqarah 2:255 (Whoever recites it in the morning will be protected until evening - Al-Hakim)',
    repetitionCount: 1
  },
  {
    id: 'm-2',
    category: 'morning',
    title: 'Al-Mu’awwidhat (Surah Al-Ikhlas, Al-Falaq, An-Nas)',
    arabicText: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ: ﴿قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ﴾\n\nبِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ: ﴿قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ﴾\n\nبِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ: ﴿قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ﴾',
    transliteration: "Bismillahir-Rahmanir-Rahim: Qul Huwallahu Ahad... Qul A'udhu bi Rabbil-Falaq... Qul A'udhu bi Rabbin-Nas...",
    translations: {
      en: "Recite Surah Al-Ikhlas, Surah Al-Falaq, and Surah An-Nas three times. The Prophet ﷺ said: 'Recite them three times when you reach evening and morning, they will suffice you against everything.'",
      am: "ሱረቱል ኢኽላስ፣ አል-ፈላቅ እና አን-ናስን 3 ጊዜ መቅራት። ነቢዩ (ሰ.ዐ.ወ)፦ «ጧትና ማታ ሶስት ሶስት ጊዜ ቅሯቸው፤ ከነገሮች ሁሉ ይጠብቋችኋል» ብለዋል።",
      om: "Suuraalee Qul Huwallaahu Ahad, Qul A'uuzu bi Rabbil Falaq, fi Qul A'uuzu bi Rabbin Naas si'a sadi qara'i; wantoota hunda irraa si gaha."
    },
    reference: 'Abu Dawud, At-Tirmidhi, An-Nasa’i (Recite 3 times morning and evening)',
    repetitionCount: 3
  },
  {
    id: 'm-3',
    category: 'morning',
    title: 'Sayyid al-Istighfar (The Master Supplication for Forgiveness)',
    arabicText: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
    transliteration: "Allahumma Anta Rabbi la ilaha illa Anta, khalaqtani wa ana 'abduka, wa ana 'ala 'ahdika wa wa'dika mastata'tu, a'udhu bika min sharri ma sana'tu, abu'u laka bi-ni'matika 'alayya, wa abu'u bi-dhanbi faghfir li, fa-innahu la yaghfirudh-dhunuba illa Anta.",
    translations: {
      en: "O Allah, You are my Lord, none has the right to be worshipped except You. You created me and I am Your slave, and I am faithful to my covenant and promise to You as best as I can. I seek refuge in You from the evil of what I have done. I acknowledge before You Your favors upon me, and I acknowledge my sin, so forgive me, for none forgives sins except You.",
      am: "አላህ ሆይ! አንተ ጌታዬ ነህ፤ ከአንተ ውጪ በእውነት የሚመለክ አምላክ የለም፤ ፈጠርከኝ እኔም ባሪያህ ነኝ፤ በቃልኪዳንህና በገባሁት ቃል ላይ በቻልኩት መጠን እቆያለሁ፤ ከሠራሁት ጥፋት ክፋት በአንተ እጠበቃለሁ፤ በእኔ ላይ የዋልከውን ጸጋህን አምናለሁ፤ ኃጢአቴንም አምናለሁ፤ ማረኝ ከአንተ በስተቀር ኃጢአትን የሚምር የለምና።",
      om: "Yaa Allaah! Ati Gooftaa kiyya, si malee dhugaan gabbaramaan hin jiru; Na uumte ani garbicha keeti, waadaa kee irratti hangan danda'e nan jiraadha..."
    },
    reference: 'Sahih al-Bukhari (Whoever recites it in the morning with certainty and dies before evening will be among the people of Paradise)',
    repetitionCount: 1
  },
  {
    id: 'm-4',
    category: 'morning',
    title: 'Asbahna wa Asbahal-Mulku Lillah',
    arabicText: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَٰذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَٰذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ',
    transliteration: "Asbahna wa asbahal-mulku lillahi wal-hamdu lillahi, la ilaha illallahu wahdahu la sharika lahu, lahul-mulku wa lahul-hamdu wa Huwa 'ala kulli shay'in Qadeer. Rabbi as'aluka khayra ma fi hadhal-yawmi wa khayra ma ba'dahu, wa a'udhu bika min sharri ma fi hadhal-yawmi wa sharri ma ba'dahu, Rabbi a'udhu bika minal-kasali wa soo'il-kibar, Rabbi a'udhu bika min 'adhabin fin-nari wa 'adhabin fil-qabr.",
    translations: {
      en: "We have reached the morning and the dominion belongs to Allah, and all praise is for Allah. None has the right to be worshipped except Allah alone, without partner. To Him belongs the dominion and to Him belongs the praise, and He has power over all things...",
      am: "አነጋን፤ ንግስናውም ለአላህ ሆነ፤ ምስጋናም ለአላህ ነው፤ ከአላህ በስተቀር በእውነት የሚመለክ የለም፤ አጋር የለውም፤ ንግስናውም ምስጋናውም የእርሱ ብቻ ነው...",
      om: "Bariisifne mootummaanis kan Allaahi ta'ee bariisise, faaruunis kan Allaahi..."
    },
    reference: 'Sahih Muslim',
    repetitionCount: 1
  },
  {
    id: 'm-5',
    category: 'morning',
    title: 'Allahumma Bika Asbahna',
    arabicText: 'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ',
    transliteration: "Allahumma bika asbahna, wa bika amsayna, wa bika nahya, wa bika namootu, wa ilaykan-nushoor.",
    translations: {
      en: "O Allah, by Your leave we have reached the morning, by Your leave we reach the evening, by Your leave we live, by Your leave we die, and unto You is the resurrection.",
      am: "አላህ ሆይ! ባንተ ፈቃድ አነጋን፤ ባንተም ፈቃድ እናመሻለን፤ ባንተም ፈቃድ ህያው እንሆናለን፤ ባንተም እንሞታለን፤ መቀስቀሻውም ወደ አንተ ብቻ ነው።",
      om: "Yaa Allaah! Siiniin bariisifne, siiniin dhiheeffanne, siiniin jiraanna, siiniin duuna, kaafamnis gara keeti."
    },
    reference: 'At-Tirmidhi, Abu Dawud, Ibn Majah',
    repetitionCount: 1
  },
  {
    id: 'm-6',
    category: 'morning',
    title: "Allahumma Inni As'alukal-'Afwa wal-'Afiyah",
    arabicText: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي',
    transliteration: "Allahumma inni as'alukal-'afwa wal-'afiyata fid-dunya wal-akhirah. Allahumma inni as'alukal-'afwa wal-'afiyata fi deeni wa dunyaya wa ahli wa mali. Allahummastur 'awrati wa amin raw'ati. Allahummahfazni min bayni yadayya, wa min khalfi, wa 'an yameeni, wa 'an shimali, wa min fawqi, wa a'udhu bi-'azamatika an ughtala min tahti.",
    translations: {
      en: "O Allah, I ask You for forgiveness and well-being in this world and the Hereafter. O Allah, I ask You for forgiveness and well-being in my religion, my worldly affairs, my family, and my wealth. O Allah, conceal my faults and keep me safe from my fears. O Allah, protect me from before me and from behind me, from my right and from my left, and from above me, and I seek refuge in Your greatness from being struck down from beneath me.",
      am: "አላህ ሆይ! በዱንያም በአኺራም ይቅርታህንና ጤናን እጠይቅሃለሁ፤ በሃይማኖቴ፣ በዱንያዬ፣ በቤተሰቦቼና በንብረቴ ሰላምንና ይቅርታን እጠይቅሃለሁ...",
      om: "Yaa Allaah! Dhiifamaa fi fayyaa addunyaa fi aakhiraa keessatti si kadhadha..."
    },
    reference: 'Abu Dawud, Ibn Majah, Al-Hakim (The Prophet ﷺ never omitted this supplication morning and evening)',
    repetitionCount: 1
  },
  {
    id: 'm-7',
    category: 'morning',
    title: "Allahumma 'Alimal-Ghaybi wash-Shahadah",
    arabicText: 'اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ',
    transliteration: "Allahumma 'Alimal-ghaybi wash-shahadah, Fatiras-samawati wal-ard, Rabba kulli shay'in wa Maleekah, ash-hadu an la ilaha illa Anta, a'udhu bika min sharri nafsi, wa min sharrish-shaytani wa shirkih, wa an aqtarifa 'ala nafsi soo'an aw ajurrahu ila muslim.",
    translations: {
      en: "O Allah, Knower of the unseen and the witnessed, Originator of the heavens and the earth, Lord of all things and their Sovereign. I testify that none has the right to be worshipped except You. I seek refuge in You from the evil of my own self, and from the evil of Satan and his shirk, and from committing evil against myself or bringing it upon another Muslim.",
      am: "ሩቁንና ቅርቡን አዋቂ የሆንከው፣ ሰማያትንና ምድርን የፈጠርከው፣ የነገሩ ሁሉ ጌታና ባለቤት የሆንከው አላህ ሆይ! ከአንተ በቀር አምላክ እንደሌለ እመሰክራለሁ፤ ከነፍሴ ክፋት፣ ከሸይጣን ክፋትና ከአጋሪነቱ፣ በነፍሴ ላይ መጥፎ ነገርን ከመፈጸም ወይም በሌላ ሙስሊም ላይ ከማድረስ በአንተ እጠበቃለሁ።",
      om: "Yaa Allaah! Beekaa fagoo fi dhihoo, uumaa samiifi dachii, Gooftaa fi mootii waan hundaa..."
    },
    reference: 'At-Tirmidhi, Abu Dawud',
    repetitionCount: 1
  },
  {
    id: 'm-8',
    category: 'morning',
    title: 'Bismillahil-ladhi la yadurru',
    arabicText: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    transliteration: "Bismillahil-ladhi la yadurru ma'as-mihi shay'un fil-ardi wa la fis-sama'i wa Huwas-Sami'ul-'Alim.",
    translations: {
      en: "In the name of Allah, with whose name nothing on earth or in heaven can cause harm, and He is the All-Hearing, the All-Knowing.",
      am: "በአላህ ስም፤ ያ በስሙ በምድርም በሰማይም ምንም ነገር የማይጎዳ ሲሆን እርሱ ሰሚ አዋቂ ነው።",
      om: "Maqaa Allaahi isa maqaasaatiin wanti tokkoyyuu lafaa fi samii keessatti hin miineen..."
    },
    reference: 'Abu Dawud, At-Tirmidhi (Whoever says it three times morning and evening, nothing shall harm them)',
    repetitionCount: 3
  },
  {
    id: 'm-9',
    category: 'morning',
    title: 'Raditu Billahi Rabba',
    arabicText: 'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا',
    transliteration: "Raditu billahi Rabba, wa bil-Islami deena, wa bi-Muhammadin sallallahu 'alayhi wa sallama Nabiyya.",
    translations: {
      en: "I am pleased with Allah as my Lord, with Islam as my religion, and with Muhammad (peace and blessings of Allah be upon him) as my Prophet.",
      am: "በአላህ ጌትነት፣ በእስልምና ሃይማኖትነት፣ በሙሐመድም (ሰ.ዐ.ወ) ነቢይነት ወደድኩ (ረካሁ)።",
      om: "Allaahaan Gooftaa ta'uutti, Islaamaan amantii ta'uutti, Muhammadin (SAW) Nabiyyii ta'uutti jaalladhee gammade."
    },
    reference: 'Abu Dawud, At-Tirmidhi, Ahmad (Allah will surely make him pleased on the Day of Resurrection)',
    repetitionCount: 3
  },
  {
    id: 'm-10',
    category: 'morning',
    title: 'Ya Hayyu Ya Qayyum',
    arabicText: 'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ',
    transliteration: "Ya Hayyu Ya Qayyoomu bi-rahmatika astagheeth, aslih li sha'ni kullah, wa la takilni ila nafsi tarfata 'ayn.",
    translations: {
      en: "O Ever-Living, O Sustainer of all, by Your mercy I seek assistance. Rectify for me all of my affairs and do not leave me to myself even for the blink of an eye.",
      am: "አንተ ሕያው፣ ሁሉን አስተናባሪ የሆንከው ሆይ! በችሮታህ እታደግሃለሁ፤ ሁኔታዎቼን በሙሉ አብጅልኝ፤ ለዓይን ጥቅሻ ያህልም እንኳ ለነፍሴ አትተወኝ።",
      om: "Yaa Jiraataa, yaa hunda danda'aa! Rahmata keetiin gargaarsa si kadhadha, haala kiyya hunda naaf tolchi..."
    },
    reference: 'An-Nasa’i, Al-Hakim (Authentic according to Al-Albani)',
    repetitionCount: 1
  },
  {
    id: 'm-11',
    category: 'morning',
    title: "Asbahna 'Ala Fitratil-Islam",
    arabicText: 'أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ',
    transliteration: "Asbahna 'ala fitratil-Islam, wa 'ala kalimatil-ikhlas, wa 'ala deeni Nabiyyina Muhammadin sallallahu 'alayhi wa sallam, wa 'ala millati abeena Ibraheema haneefan musliman wa ma kana minal-mushrikeen.",
    translations: {
      en: "We have entered the morning upon the natural religion of Islam, the word of sincere devotion, the religion of our Prophet Muhammad ﷺ, and the faith of our father Abraham, who was upright and a Muslim and was not of the polytheists.",
      am: "በእስልምና የተፈጥሮ ህግ ላይ፣ በእውነተኛው የእምነት ቃል ላይ፣ በነቢያችን ሙሐመድ (ሰ.ዐ.ወ) ሃይማኖት ላይ እና ቀጥተኛ ሙስሊም በነበረውና ከአጋሪዎች ባልነበረው በአባታችን ኢብራሂም መንገድ ላይ አነጋን።",
      om: "Uumama Islaamaa irratti, jecha ikhlaasaa irratti, amantii Nabiyyii keenya Muhammad (SAW) irratti..."
    },
    reference: 'Ahmad, Ad-Darimi',
    repetitionCount: 1
  },
  {
    id: 'm-12',
    category: 'morning',
    title: 'SubhanAllahi wa Bihamdihi ‘Adada Khalqih',
    arabicText: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ',
    transliteration: "SubhanAllahi wa bihamdih: 'adada khalqihi, wa rida nafsihi, wa zinata 'arshihi, wa midada kalimatih.",
    translations: {
      en: "Glory and praise be to Allah: to the number of His creation, according to His pleasure, to the weight of His Throne, and the extent of His words.",
      am: "ለአላህ ጥራትና ምስጋና ይገባው፤ በፍጥረታቱ ቁጥር ልክ፣ ነፍሱ በወደደችው መጠን፣ የዐርሹን ሚዛን ያህል እና የቃላቶቹን ቀለም መጠን።",
      om: "Qulqullinaa fi faaruun kan Allaahiti: baay'ina uumamasaatiin, jaalala isaatiin, ulfaatina arshiisaatiin..."
    },
    reference: 'Sahih Muslim (The Prophet ﷺ told Juwayriyah: I said four phrases 3 times that outweigh all your morning dhikr)',
    repetitionCount: 3
  },
  {
    id: 'm-13',
    category: 'morning',
    title: "Allahumma Inni As'aluka 'Ilman Nafi'an",
    arabicText: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا',
    transliteration: "Allahumma inni as'aluka 'ilman nafi'an, wa rizqan tayyiban, wa 'amalan mutaqabbala.",
    translations: {
      en: "O Allah, I ask You for beneficial knowledge, good and pure provision, and deeds that are accepted.",
      am: "አላህ ሆይ! ጠቃሚ ዕውቀትን፣ መልካም ሲሳይን እና ተቀባይነት ያለውን መልካም ሥራ እጠይቅሃለሁ።",
      om: "Yaa Allaah! Beekumsa fayyadu, rizqii gaarii fi qulqulluu, dalagaa qeebalaman si kadhadha."
    },
    reference: 'Ibn Majah, Sahih (Recited after the morning Fajr prayer)',
    repetitionCount: 1
  },
  {
    id: 'm-14',
    category: 'morning',
    title: 'La Ilaha Illallahu Wahdahu La Sharika Lah (100x)',
    arabicText: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    transliteration: "La ilaha illallahu wahdahu la sharika lahu, lahul-mulku wa lahul-hamdu, wa Huwa 'ala kulli shay'in Qadeer.",
    translations: {
      en: "None has the right to be worshipped except Allah alone, without partner. To Him belongs all sovereignty and praise, and He has power over all things. (Whoever says this 100 times in a day will have reward equal to freeing 10 slaves, 100 good deeds written, 100 sins erased, and protection from Satan).",
      am: "ከአላህ በስተቀር በእውነት የሚመለክ አምላክ የለም፤ ብቻውን ነው አጋር የለውም፤ ንግስናውም ምስጋናውም የእርሱ ነው፤ እርሱ በሁሉም ነገር ላይ ቻይ ነው። (በቀን 100 ጊዜ ያለ አስር ባሪያዎችን ነፃ እንደማውጣት ይቆጠርለታል...)",
      om: "Allaah malee dhugaan gabbaramaan hin jiru, kophaa isaati qindii hin qabu..."
    },
    reference: 'Sahih al-Bukhari, Sahih Muslim (Target: 100 times or 10 times)',
    repetitionCount: 100
  },
  {
    id: 'm-15',
    category: 'morning',
    title: 'SubhanAllahi wa Bihamdih (100x)',
    arabicText: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    transliteration: "SubhanAllahi wa bihamdih.",
    translations: {
      en: "Glory and praise be to Allah. (Whoever says this 100 times in the morning and evening, no one will come on the Day of Resurrection with anything better except someone who said the same or more).",
      am: "ጥራትና ምስጋና ለአላህ ይገባው። (ጧትና ማታ 100 ጊዜ ያለ ሰው የትንሳኤ ቀን ከእርሱ የበለጠ መልካም ሥራ ይዞ የሚመጣ የለም...)",
      om: "Allaah qulqullaa'ee faarfame. (Namni guyyatti si'a 100 jedhe badiin isaa ni dhiifamaaf...)"
    },
    reference: 'Sahih Muslim',
    repetitionCount: 100
  },

  // ==========================================
  // 2. EVENING ADHKAR (أذكار المساء)
  // ==========================================
  {
    id: 'e-1',
    category: 'evening',
    title: 'Ayat al-Kursi (The Verse of the Throne)',
    arabicText: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
    transliteration: "Allahu la ilaha illa Huwa, Al-Hayyul-Qayyum...",
    translations: {
      en: "Allah! There is no deity except Him, the Ever-Living, the Sustainer of all existence. (Whoever recites it in the evening is protected from devils until morning).",
      am: "አላህ ከእርሱ በስተቀር ሌላ አምላክ የለም፤ ሕያው ሁሉን አስተናባሪ ነው...",
      om: "Allaah isa malee dhugaan gabbaramaan hin jiru; Jiraataa, hunda danda'aadha..."
    },
    reference: 'Surah Al-Baqarah 2:255 & Al-Hakim (Authentic)',
    repetitionCount: 1
  },
  {
    id: 'e-2',
    category: 'evening',
    title: 'Last Two Verses of Surah Al-Baqarah (285-286)',
    arabicText: 'آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ ۝ لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِن قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنتَ مَوْلَانَا فَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ',
    transliteration: "Amanar-Rasoolu bima unzila ilayhi mir-Rabbihi wal-mu'minoon... Rabbana la tu'akhidhna in-naseena aw akhta'na...",
    translations: {
      en: "The Messenger has believed in what was revealed to him from his Lord, and [so have] the believers... The Prophet ﷺ said: 'Whoever recites the last two verses of Surah Al-Baqarah at night, they will suffice him.'",
      am: "መልእክተኛው ከጌታው ወደ እርሱ በተወረደው አመነ፤ ምእመናንም (እንደዚሁ)... ነቢዩ (ሰ.ዐ.ወ)፦ «የበቀራህ ምዕራፍ የመጨረሻዎቹን ሁለት አንቀጾች በሌሊት የቀራቸው ይበቁታል» ብለዋል።",
      om: "Ergamaan wanta Gooftaa isaa irraa buufametti amane, mu'minoonnis... Namni halkan aayata lameen dhuma Suuraa Baqaraa qara'e isaaf gaha."
    },
    reference: 'Sahih al-Bukhari, Sahih Muslim',
    repetitionCount: 1
  },
  {
    id: 'e-3',
    category: 'evening',
    title: 'Al-Mu’awwidhat (Surah Al-Ikhlas, Al-Falaq, An-Nas)',
    arabicText: 'قُلْ هُوَ اللَّهُ أَحَدٌ... ۝ قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ... ۝ قُلْ أَعُوذُ بِرَبِّ النَّاسِ...',
    transliteration: "Qul Huwallahu Ahad... Qul A'udhu bi Rabbil-Falaq... Qul A'udhu bi Rabbin-Nas...",
    translations: {
      en: "Recite the three protective Surahs three times each upon entering the evening.",
      am: "ሱረቱል ኢኽላስ፣ አል-ፈላቅ እና አን-ናስን 3 ጊዜ መቅራት።",
      om: "Suuraalee Qul Huwallaahu Ahad, Falaq fi Naas si'a sadi qara'i."
    },
    reference: 'Abu Dawud, At-Tirmidhi (Recited 3x morning and evening)',
    repetitionCount: 3
  },
  {
    id: 'e-4',
    category: 'evening',
    title: 'Amsayna wa Amsal-Mulku Lillah',
    arabicText: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَٰذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَٰذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ',
    transliteration: "Amsayna wa amsal-mulku lillahi wal-hamdu lillahi, la ilaha illallahu wahdahu la sharika lahu, lahul-mulku wa lahul-hamdu wa Huwa 'ala kulli shay'in Qadeer. Rabbi as'aluka khayra ma fi hadhihil-laylati wa khayra ma ba'daha, wa a'udhu bika min sharri ma fi hadhihil-laylati wa sharri ma ba'daha...",
    translations: {
      en: "We have reached the evening and the dominion belongs to Allah, and all praise is for Allah. None has the right to be worshipped except Allah alone, without partner...",
      am: "አመሸን፤ ንግስናውም ለአላህ ሆነ፤ ምስጋናም ለአላህ ነው፤ ከአላህ በስተቀር በእውነት የሚመለክ አምላክ የለም...",
      om: "Dhiheeffanne mootummaanis kan Allaahi ta'ee dhiheeffate, faaruunis kan Allaahi..."
    },
    reference: 'Sahih Muslim',
    repetitionCount: 1
  },
  {
    id: 'e-5',
    category: 'evening',
    title: 'Sayyid al-Istighfar (The Master Supplication for Forgiveness)',
    arabicText: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
    transliteration: "Allahumma Anta Rabbi la ilaha illa Anta, khalaqtani wa ana 'abduka, wa ana 'ala 'ahdika wa wa'dika mastata'tu...",
    translations: {
      en: "O Allah, You are my Lord, none has the right to be worshipped except You. You created me and I am Your slave...",
      am: "አላህ ሆይ! አንተ ጌታዬ ነህ፤ ከአንተ ውጪ አምላክ የለም፤ ፈጠርከኝ እኔም ባሪያህ ነኝ...",
      om: "Yaa Allaah! Ati Gooftaa kiyya, si malee dhugaan gabbaramaan hin jiru..."
    },
    reference: 'Sahih al-Bukhari (Whoever recites it in evening with faith and dies that night enters Paradise)',
    repetitionCount: 1
  },
  {
    id: 'e-6',
    category: 'evening',
    title: 'Allahumma Bika Amsayna',
    arabicText: 'اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ',
    transliteration: "Allahumma bika amsayna, wa bika asbahna, wa bika nahya, wa bika namootu, wa ilaykal-maseer.",
    translations: {
      en: "O Allah, by Your leave we have reached the evening, by Your leave we reach the morning, by Your leave we live, by Your leave we die, and unto You is our return.",
      am: "አላህ ሆይ! ባንተ ፈቃድ አመሸን፤ ባንተም እናነጋለን፤ ባንተም ህያው እንሆናለን፤ ባንተም እንሞታለን፤ መመለሻችንም ወደ አንተ ብቻ ነው።",
      om: "Yaa Allaah! Siiniin dhiheeffanne, siiniin bariisifne, siiniin jiraanna, siiniin duuna, deebiin keenyas gara keeti."
    },
    reference: 'At-Tirmidhi, Abu Dawud',
    repetitionCount: 1
  },
  {
    id: 'e-7',
    category: 'evening',
    title: "A'udhu bi-Kalimatil-lahit-Tammati (3x)",
    arabicText: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
    transliteration: "A'udhu bi-kalimatil-lahit-tammati min sharri ma khalaq.",
    translations: {
      en: "I seek refuge in the perfect words of Allah from the evil of what He has created. (Whoever recites this 3 times in the evening will not be harmed by any poison or creature that night).",
      am: "ከተፈጠሩት ነገሮች ሁሉ ክፋት በአላህ ሙሉ በሆኑት ቃላቶች እጠበቃለሁ። (ማታ 3 ጊዜ ያለ ሰው በዛች ሌሊት ምንም መርዝ አይጎዳውም)።",
      om: "Jechoota Allaah guutuu ta'aniin sharrii wanta inni uumee irraa maganfadha."
    },
    reference: 'Sahih Muslim, At-Tirmidhi',
    repetitionCount: 3
  },
  {
    id: 'e-8',
    category: 'evening',
    title: 'Bismillahil-ladhi la yadurru (3x)',
    arabicText: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    transliteration: "Bismillahil-ladhi la yadurru ma'as-mihi shay'un fil-ardi wa la fis-sama'i wa Huwas-Sami'ul-'Alim.",
    translations: {
      en: "In the name of Allah, with whose name nothing on earth or in heaven can cause harm, and He is the All-Hearing, the All-Knowing.",
      am: "በአላህ ስም፤ ያ በስሙ በምድርም በሰማይም ምንም ነገር የማይጎዳ ሲሆን እርሱ ሰሚ አዋቂ ነው።",
      om: "Maqaa Allaahi isa maqaasaatiin wanti tokkoyyuu lafaa fi samii keessatti hin miineen..."
    },
    reference: 'Abu Dawud, At-Tirmidhi',
    repetitionCount: 3
  },
  {
    id: 'e-9',
    category: 'evening',
    title: "Allahumma Inni As'alukal-'Afwa wal-'Afiyah",
    arabicText: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي...',
    transliteration: "Allahumma inni as'alukal-'afwa wal-'afiyata fid-dunya wal-akhirah...",
    translations: {
      en: "O Allah, I ask You for forgiveness and well-being in this world and the Hereafter...",
      am: "አላህ ሆይ! በዱንያም በአኺራም ይቅርታህንና ጤናን እጠይቅሃለሁ...",
      om: "Yaa Allaah! Dhiifamaa fi fayyaa addunyaa fi aakhiraa keessatti si kadhadha..."
    },
    reference: 'Abu Dawud, Ibn Majah',
    repetitionCount: 1
  },
  {
    id: 'e-10',
    category: 'evening',
    title: 'Raditu Billahi Rabba (3x)',
    arabicText: 'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا',
    transliteration: "Raditu billahi Rabba, wa bil-Islami deena, wa bi-Muhammadin sallallahu 'alayhi wa sallama Nabiyya.",
    translations: {
      en: "I am pleased with Allah as my Lord, with Islam as my religion, and with Muhammad ﷺ as my Prophet.",
      am: "በአላህ ጌትነት፣ በእስልምና ሃይማኖትነት፣ በሙሐመድም (ሰ.ዐ.ወ) ነቢይነት ወደድኩ።",
      om: "Allaahaan Gooftaa ta'uutti, Islaamaan amantii ta'uutti, Muhammadin (SAW) Nabiyyii ta'uutti jaalladhee gammade."
    },
    reference: 'Abu Dawud, Ahmad',
    repetitionCount: 3
  },
  {
    id: 'e-11',
    category: 'evening',
    title: 'Ya Hayyu Ya Qayyum',
    arabicText: 'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ',
    transliteration: "Ya Hayyu Ya Qayyoomu bi-rahmatika astagheeth, aslih li sha'ni kullah, wa la takilni ila nafsi tarfata 'ayn.",
    translations: {
      en: "O Ever-Living, O Sustainer of all, by Your mercy I seek assistance. Rectify for me all of my affairs and do not leave me to myself even for the blink of an eye.",
      am: "አንተ ሕያው፣ ሁሉን አስተናባሪ የሆንከው ሆይ! በችሮታህ እታደግሃለሁ፤ ሁኔታዎቼን በሙሉ አብጅልኝ...",
      om: "Yaa Jiraataa, yaa hunda danda'aa! Rahmata keetiin gargaarsa si kadhadha..."
    },
    reference: 'Al-Hakim, An-Nasa’i',
    repetitionCount: 1
  },
  {
    id: 'e-12',
    category: 'evening',
    title: "Amsayna 'Ala Fitratil-Islam",
    arabicText: 'أَمْسَيْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ',
    transliteration: "Amsayna 'ala fitratil-Islam, wa 'ala kalimatil-ikhlas, wa 'ala deeni Nabiyyina Muhammadin sallallahu 'alayhi wa sallam...",
    translations: {
      en: "We have reached the evening upon the natural religion of Islam, the word of sincere devotion, the religion of our Prophet Muhammad ﷺ, and the creed of our father Abraham...",
      am: "በእስልምና የተፈጥሮ ህግ ላይ፣ በእውነተኛው የእምነት ቃል ላይ፣ በነቢያችን ሙሐመድ (ሰ.ዐ.ወ) ሃይማኖት ላይ አመሸን...",
      om: "Uumama Islaamaa irratti, jecha ikhlaasaa irratti, amantii Nabiyyii keenya Muhammad (SAW) irratti dhiheeffanne..."
    },
    reference: 'Ahmad, Sahih al-Jami’',
    repetitionCount: 1
  },
  {
    id: 'e-13',
    category: 'evening',
    title: 'SubhanAllahi wa Bihamdih (100x)',
    arabicText: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    transliteration: "SubhanAllahi wa bihamdih.",
    translations: {
      en: "Glory and praise be to Allah (100 times).",
      am: "ጥራትና ምስጋና ለአላህ ይገባው (100 ጊዜ)።",
      om: "Allaah qulqullaa'ee faarfame (si'a 100)."
    },
    reference: 'Sahih Muslim',
    repetitionCount: 100
  },
  {
    id: 'e-14',
    category: 'evening',
    title: 'Astaghfirullaha wa Atubu Ilayh (100x)',
    arabicText: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ',
    transliteration: "Astaghfirullaha wa atubu ilayh.",
    translations: {
      en: "I seek forgiveness from Allah and repent unto Him (100 times daily).",
      am: "አላህን ምህረት እጠይቃለሁ፤ ወደ እርሱም እመለሳለሁ (በቀን 100 ጊዜ)።",
      om: "Allaah araarama kadhadha gara isaattis nan deebi'a (si'a 100)."
    },
    reference: 'Sahih al-Bukhari, Sahih Muslim',
    repetitionCount: 100
  },

  // ==========================================
  // 3. AFTER SALAH (أذكار بعد الصلاة المفروضة)
  // ==========================================
  {
    id: 'as-1',
    category: 'afterSalah',
    title: 'Istighfar (3x) & Allahumma Antas-Salam',
    arabicText: 'أَسْتَغْفِرُ اللَّهَ، أَسْتَغْفِرُ اللَّهَ، أَسْتَغْفِرُ اللَّهَ. اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
    transliteration: "Astaghfirullah, Astaghfirullah, Astaghfirullah. Allahumma Antas-Salamu wa minkas-salam, tabarakta ya Dhal-Jalali wal-Ikram.",
    translations: {
      en: "I ask Allah for forgiveness (three times). O Allah, You are Peace and from You comes peace. Blessed are You, O Owner of majesty and honor.",
      am: "አላህን ምህረት እጠይቃለሁ (3 ጊዜ)። አላህ ሆይ! አንተ ሰላም ነህ፤ ሰላምም ከአንተ ነው፤ የልቅናና የልግስና ባለቤት የሆንከው ሆይ ተባረክክ።",
      om: "Araarama Allaah kadhadha (si'a 3). Yaa Allaah! Ati nageenya, nageenyis sirraayi; yaa abbaa guddinnaa fi kabajaa barakaa qabaatte."
    },
    reference: 'Sahih Muslim',
    repetitionCount: 1
  },
  {
    id: 'as-2',
    category: 'afterSalah',
    title: 'Tahleel & La Mani’a Lima A’tayt',
    arabicText: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ',
    transliteration: "La ilaha illallahu wahdahu la sharika lahu, lahul-mulku wa lahul-hamdu wa Huwa 'ala kulli shay'in Qadeer. Allahumma la mani'a lima a'tayt, wa la mu'tiya lima mana't, wa la yanfa'u dhal-jaddi minkal-jadd.",
    translations: {
      en: "None has the right to be worshipped except Allah alone, without partner. To Him belongs the dominion and to Him belongs the praise, and He has power over all things. O Allah, none can prevent what You give, and none can give what You prevent, and no fortune can benefit the fortunate against Your will.",
      am: "ከአላህ በስተቀር በእውነት የሚመለክ አምላክ የለም፤ ብቻውን ነው፤ አጋር የለውም፤ ንግስናውም ምስጋናውም የእርሱ ነው፤ እርሱ በሁሉም ነገር ላይ ቻይ ነው። አላህ ሆይ! አንተ የሰጠኸውን ከልካይ የለም፤ አንተ የከለከልከውንም ሰጪ የለም፤ የሀብት ባለቤትን ሀብቱ ከአንተ ቅጣት አይጠቅመውም።",
      om: "Allaah malee dhugaan gabbaramaan hin jiru, kophaa isaati qindii hin qabu..."
    },
    reference: 'Sahih al-Bukhari, Sahih Muslim',
    repetitionCount: 1
  },
  {
    id: 'as-3',
    category: 'afterSalah',
    title: 'La Hawla wa La Quwwata illa Billah',
    arabicText: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ، لَا إِلَهَ إِلَّا اللَّهُ، وَلَا نَعْبُدُ إِلَّا إِيَّاهُ، لَهُ النِّعْمَةُ وَلَهُ الْفَضْلُ وَلَهُ الثَّنَاءُ الْحَسَنُ، لَا إِلَهَ إِلَّا اللَّهُ مُخْلِصِينَ لَهُ الدِّينَ وَلَوْ كَرِهَ الْكَافِرُونَ',
    transliteration: "La ilaha illallahu wahdahu la sharika lahu, lahul-mulku wa lahul-hamdu wa Huwa 'ala kulli shay'in Qadeer. La hawla wa la quwwata illa billah, la ilaha illallah, wa la na'budu illa iyyah, lahun-ni'matu wa lahul-fadlu wa lahuth-thana'ul-hasan, la ilaha illallahu mukhliseena lahud-deena wa law karihal-kafiroon.",
    translations: {
      en: "There is no power nor might except with Allah. None has the right to be worshipped except Allah, and we worship none but Him. To Him belongs all favor, virtue, and beautiful praise...",
      am: "ከአላህ በስተቀር ምንም ብልሀትና ኃይል የለም፤ ከአላህ ውጪ በእውነት የሚመለክ አምላክ የለም፤ እርሱን ብቻ እንጂ ሌላን አንገዛም፤ ጸጋም፣ ችሮታም፣ መልካም ምስጋናም ለእርሱ ብቻ ነው...",
      om: "Malaafi humnis kan Allaahiti malee hin jiru, Allaah malee dhugaan gabbaramaan hin jiru..."
    },
    reference: 'Sahih Muslim',
    repetitionCount: 1
  },
  {
    id: 'as-4',
    category: 'afterSalah',
    title: 'The Great Tasbih (33x SubhanAllah, 33x Alhamdulillah, 33x Allahu Akbar + 1x Tahleel)',
    arabicText: 'سُبْحَانَ اللَّهِ (٣٣ مَرَّةً)\nالْحَمْدُ لِلَّهِ (٣٣ مَرَّةً)\nاللَّهُ أَكْبَرُ (٣٣ مَرَّةً)\nتَمَامَ الْمِائَةِ: لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    transliteration: "SubhanAllah (33x), Alhamdulillah (33x), Allahu Akbar (33x), completing 100 with: La ilaha illallahu wahdahu la sharika lahu, lahul-mulku wa lahul-hamdu, wa Huwa 'ala kulli shay'in Qadeer.",
    translations: {
      en: "Glorify Allah 33 times, Praise Allah 33 times, Magnify Allah 33 times, and complete 100 with the declaration of Tawheed. The Prophet ﷺ said: 'Whoever says this after every prayer, his sins will be forgiven even if they are like the foam of the sea.'",
      am: "ሱብሓነላህ (33 ጊዜ)፣ አልሐምዱሊላህ (33 ጊዜ)፣ አላሁ አክበር (33 ጊዜ)፣ መቶኛውን ለመሙላት፡ ላ ኢላሀ ኢለላሁ ወሕደሁ ላ ሸሪከ ለህ... ያለ ሰው ኃጢአቱ እንደ ባህር አረፋ ብትሆን እንኳ ይሰረይለታል።",
      om: "Subhaanallaah (33), AlhamduliLLaah (33), Allaahu Akbar (33), dhibba guutuuf: Laa ilaaha illallaahu wahdahu laa shariika lahu..."
    },
    reference: 'Sahih Muslim',
    repetitionCount: 1
  },
  {
    id: 'as-5',
    category: 'afterSalah',
    title: 'Ayat al-Kursi after Every Obligatory Prayer',
    arabicText: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
    transliteration: "Allahu la ilaha illa Huwa, Al-Hayyul-Qayyum...",
    translations: {
      en: "The Prophet ﷺ said: 'Whoever recites Ayat al-Kursi after every obligatory prayer, nothing stands between him and entering Paradise except death.'",
      am: "ነቢዩ (ሰ.ዐ.ወ)፦ «ከእያንዳንዱ ግዴታ ሶላት በኋላ አያተል ኩርሲይን የቀራ ሰው ገነት ከመግባት ሞት እንጂ ሌላ ምንም አይከለክለውም» ብለዋል።",
      om: "Ergamaan Allaah (SAW) jedhan: 'Namni salaata dirqamaa hunda booda Aayatal Kursiyyii qara'e, jannata seenuu irraa du'a malee wanti isa dhowwu hin jiru.'"
    },
    reference: 'An-Nasa’i, Ibn Hibban (Authentic by Al-Albani)',
    repetitionCount: 1
  },
  {
    id: 'as-6',
    category: 'afterSalah',
    title: 'Al-Mu’awwidhat after Prayer (Surah Al-Ikhlas, Al-Falaq, An-Nas)',
    arabicText: 'قُلْ هُوَ اللَّهُ أَحَدٌ... ۝ قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ... ۝ قُلْ أَعُوذُ بِرَبِّ النَّاسِ...',
    transliteration: "Recite Surah Al-Ikhlas, Al-Falaq, and An-Nas.",
    translations: {
      en: "Recite once after Dhuhr, Asr, and Isha; recite three times after Fajr and Maghrib.",
      am: "ከዙህር፣ ከዐስር እና ከዒሻእ በኋላ 1 ጊዜ፤ ከሱብሂና ከመግሪብ በኋላ 3 ጊዜ መቅራት ሱና ነው።",
      om: "Zuhrii, Asrii fi Ishaa'i booda si'a tokko; Fajrii fi Maghriba booda si'a sadi qara'uun sunnaadha."
    },
    reference: 'Abu Dawud, At-Tirmidhi, An-Nasa’i',
    repetitionCount: 1
  },
  {
    id: 'as-7',
    category: 'afterSalah',
    title: 'Tahleel 10x after Fajr and Maghrib',
    arabicText: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، يُحْيِي وَيُمِيتُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    transliteration: "La ilaha illallahu wahdahu la sharika lahu, lahul-mulku wa lahul-hamdu, yuhyi wa yumeetu, wa Huwa 'ala kulli shay'in Qadeer.",
    translations: {
      en: "Recite 10 times after Fajr and Maghrib prayers before moving or speaking. (Ten good deeds written, ten sins erased, raised ten ranks, and protected from all unpleasant things and Satan).",
      am: "ከሱብሂና ከመግሪብ ሶላት በኋላ ከመናገራቸውና ከመነሳታቸው በፊት 10 ጊዜ መባል አለበት።",
      om: "Salaata Fajrii fi Maghriba booda utuu hin dubbatiniifi hin socho'in si'a 10 jedhamuu qaba."
    },
    reference: 'At-Tirmidhi, Ahmad (Sahih)',
    repetitionCount: 10
  },
  {
    id: 'as-8',
    category: 'afterSalah',
    title: "Allahumma A'inni 'Ala Dhikrika",
    arabicText: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ، وَشُكْرِكَ، وَحُسْنِ عِبَادَتِكَ',
    transliteration: "Allahumma a'inni 'ala dhikrika, wa shukrika, wa husni 'ibadatik.",
    translations: {
      en: "O Allah, help me to remember You, to give thanks to You, and to worship You in the best manner.",
      am: "አላህ ሆይ! አንተን በማስታወስ፣ አንተን በማመስገን እና ባማረ ሁኔታ አንተን በመገዛት ላይ አግዘኝ።",
      om: "Yaa Allaah! Si yaada'uu, si galateeffachuu fi bifa gaariin si gabbartii irratti na gargaari."
    },
    reference: 'Abu Dawud, An-Nasa’i (The Prophet ﷺ advised Mu’adh: Never leave saying this after every prayer)',
    repetitionCount: 1
  },

  // ==========================================
  // 4. BEFORE SLEEPING (أذكار النوم)
  // ==========================================
  {
    id: 'sl-1',
    category: 'sleeping',
    title: 'Bismika Rabbi Wada’tu Janbi',
    arabicText: 'بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي وَبِكَ أَرْفَعُهُ، إِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ',
    transliteration: "Bismika Rabbi wada'tu janbi wa bika arfa'uh, in amsakta nafsi farhamha, wa in arsaltaha fahfazha bima tahfazu bihi 'ibadakas-salihin.",
    translations: {
      en: "In Your name, my Lord, I lay down my side and with Your mention I raise it. If You take my soul, have mercy on it, and if You release it, protect it as You protect Your righteous servants.",
      am: "ጌታዬ ሆይ በስምህ ጎኔን አሳረፍኩ፤ ባንተም አነሳዋለሁ፤ ነፍሴን ከያዝካት እዘንላት፤ ከለቀቅካትም ደጋግ ባሮችህን በምትጠብቅበት ጠብቃት።",
      om: "Gooftaa kiyya! Maqaa keetiin cinaacha kiyya lafa kaa'e, siiniinis ol kaasa; lubbuu kiyya yoo qabatte mararfadhuuf..."
    },
    reference: 'Sahih al-Bukhari, Sahih Muslim',
    repetitionCount: 1
  },
  {
    id: 'sl-2',
    category: 'sleeping',
    title: 'Allahumma Bismika Amutu wa Ahya',
    arabicText: 'اللَّهُمَّ بِاسْمِكَ أَمُوتُ وَأَحْيَا',
    transliteration: "Allahumma bismika amootu wa ahya.",
    translations: {
      en: "O Allah, in Your name I die and I live.",
      am: "አላህ ሆይ! በስምህ እሞታለሁ፤ ህያውም እሆናለሁ።",
      om: "Yaa Allaah! Maqaa keetiin du'a, nan jiraadhas."
    },
    reference: 'Sahih al-Bukhari',
    repetitionCount: 1
  },
  {
    id: 'sl-3',
    category: 'sleeping',
    title: 'Cupping Hands & Reciting Al-Mu’awwidhat (3x)',
    arabicText: 'يَجْمَعُ كَفَّيْهِ ثُمَّ يَنْفُثُ فِيهِمَا فَيَقْرَأُ: ﴿قُلْ هُوَ اللَّهُ أَحَدٌ﴾ وَ ﴿قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ﴾ وَ ﴿قُلْ أَعُوذُ بِرَبِّ النَّاسِ﴾، ثُمَّ يَمْسَحُ بِهِمَا مَا اسْتَطَاعَ مِنْ جَسَدِهِ، يَبْدَأُ بِهِمَا عَلَى رَأْسِهِ وَوَجْهِهِ وَمَا أَقْبَلَ مِنْ جَسَدِهِ (٣ مَرَّاتٍ)',
    transliteration: "Cup hands together, blow gently into them and recite: Surah Al-Ikhlas, Al-Falaq, and An-Nas, then wipe hands over whatever can be reached of the body, starting with head, face, and front. Repeat 3 times.",
    translations: {
      en: "Sunnah before sleeping: Cup hands, blow into them, recite the three Surahs, and wipe over head, face, and body. Repeat three times.",
      am: "ከመተኛት በፊት ሱና፦ መዳፎችን ማጣመር፣ እፍ ማለት፣ ሶስቱን ሱራዎች መቅራት እና ራስን፣ ፊትንና ሰውነትን ማበስ። 3 ጊዜ ይደገማል።",
      om: "Harkasaa lameen walitti qabee, itti tufuun suuraalee sadan qara'ee mataa, fuulaa fi qaamasaa danda'e haxaa'a (si'a 3)."
    },
    reference: 'Sahih al-Bukhari, Sahih Muslim',
    repetitionCount: 3
  },
  {
    id: 'sl-4',
    category: 'sleeping',
    title: 'Ayat al-Kursi (Protected from Satan all night)',
    arabicText: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...',
    transliteration: "Allahu la ilaha illa Huwa, Al-Hayyul-Qayyum...",
    translations: {
      en: "Recite Ayat al-Kursi before sleeping. A guardian from Allah will remain with you and no devil will approach you until morning.",
      am: "ከመተኛት በፊት አያተል ኩርሲይን መቅራት። ከአላህ የሆነ ጠባቂ ከእርሶ ጋር ይቆያል፤ እስኪነጋም ሸይጣን አይቀርብዎትም።",
      om: "Aayatal Kursiyyii hirriba dura qara'i; eegaan Allaah irraa ta'e halkan guutuu si wajjin tura, sheyxaannis sitti hin dhihaatu."
    },
    reference: 'Sahih al-Bukhari',
    repetitionCount: 1
  },
  {
    id: 'sl-5',
    category: 'sleeping',
    title: 'SubhanAllah (33x), Alhamdulillah (33x), Allahu Akbar (34x)',
    arabicText: 'سُبْحَانَ اللَّهِ (٣٣ مَرَّةً)\nالْحَمْدُ لِلَّهِ (٣٣ مَرَّةً)\nاللَّهُ أَكْبَرُ (٣٤ مَرَّةً)',
    transliteration: "SubhanAllah (33x), Alhamdulillah (33x), Allahu Akbar (34x).",
    translations: {
      en: "Taught by the Prophet ﷺ to Fatimah and Ali (may Allah be pleased with them) when they asked for a servant: 'Shall I not guide you to what is better for you than a servant? Glorify Allah 33 times, praise Him 33 times, and magnify Him 34 times when you go to bed.'",
      am: "ነቢዩ (ሰ.ዐ.ወ) ለፋጢማና ለአሊይ ካስተማሯቸው፦ ከመተኛታችሁ በፊት ሱብሓነላህ 33 ጊዜ፣ አልሐምዱሊላህ 33 ጊዜ፣ አላሁ አክበር 34 ጊዜ በሉ፤ ከአገልጋይ የበለጠ ይሻላችኋል...",
      om: "Subhaanallaah (33), AlhamduliLLaah (33), Allaahu Akbar (34) jedhuun tajaajilaa qabaachuu caalaa gaariidha."
    },
    reference: 'Sahih al-Bukhari, Sahih Muslim',
    repetitionCount: 1
  },
  {
    id: 'sl-6',
    category: 'sleeping',
    title: 'Allahumma Qini ‘Adhabaka (3x)',
    arabicText: 'اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ',
    transliteration: "Allahumma qini 'adhabaka yawma tab'athu 'ibadak.",
    translations: {
      en: "O Allah, protect me from Your punishment on the Day You resurrect Your servants. (Recited 3 times with right hand placed under the right cheek).",
      am: "አላህ ሆይ! ባሮችህን በምትቀሰቅስበት ቀን ከቅጣትህ ጠብቀኝ (ቀኝ እጅን ከቀኝ ጉንጭ ስር በማድረግ 3 ጊዜ)።",
      om: "Yaa Allaah! Guyyaa gabroota kee kaaftu adabbii kee irraa na baraari (harka mirgaa maddii jala gochuun si'a 3)."
    },
    reference: 'Abu Dawud, At-Tirmidhi',
    repetitionCount: 3
  },
  {
    id: 'sl-7',
    category: 'sleeping',
    title: 'Alhamdulillahil-ladhi At’amana wa Saqana',
    arabicText: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا، وَكَفَانَا، وَآوَانَا، فَكَمْ مِمَّنْ لَا كَافِيَ لَهُ وَلَا مُؤْوِيَ',
    transliteration: "Al-hamdu lillahil-ladhi at'amana wa saqana, wa kafana, wa awana, fakam mimman la kafiya lahu wa la mu'wiya.",
    translations: {
      en: "Praise be to Allah Who fed us, gave us drink, satisfied our needs, and gave us shelter, for how many are there who have none to satisfy them or shelter them.",
      am: "ምስጋና ለአላህ ይሁን፤ ያ ላበላን፣ ላጠጣን፣ ለበቃንና መጠለያ ለሰጠን፤ አሟይና መጠለያ የሌላቸው ስንቶች አሉ!",
      om: "Faaruun kan Allaah isa nu nyaachise, nu obaase, nuuf gahe, bakka qubannaa nuuf kenneeti..."
    },
    reference: 'Sahih Muslim',
    repetitionCount: 1
  },
  {
    id: 'sl-8',
    category: 'sleeping',
    title: 'Allahumma Aslamtu Nafsi Ilayk (Concluding Supplication)',
    arabicText: 'اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَوَجَّهْتُ وَجْهِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ، آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ',
    transliteration: "Allahumma aslamtu nafsi ilayk, wa fawwadtu amri ilayk, wa wajjahtu wajhi ilayk, wa alja'tu zahri ilayk, raghbatan wa rahbatan ilayk, la malja'a wa la manja minka illa ilayk. Amantu bi-kitabikal-ladhi anzalta, wa bi-Nabiyyikal-ladhi arsalt.",
    translations: {
      en: "O Allah, I surrender my soul to You, entrust my affair to You, turn my face towards You, and cast my back to You, out of hope and fear of You. There is no refuge and no shelter from You except with You. I believe in Your Book which You sent down, and in Your Prophet whom You sent. (The Prophet ﷺ said: If you die that night, you die upon the pure natural religion).",
      am: "አላህ ሆይ! ነፍሴን ላንተ ሰጠሁ፤ ጉዳዬንም ላንተ አደራ ሰጠሁ፤ ፊቴንም ወደ አንተ አዞርኩ፤ ጀርባዬንም ወዳንተ አስጠጋሁ፤ አንተን በመከጀልና በመፍራት፤ ከአንተ ማምለጫና መሸሸጊያ ወደ አንተ ብቻ ቢሆን እንጂ የለም...",
      om: "Yaa Allaah! Lubbuu kiyya sitti kenne, dhimma kiyyas sitti dhiise..."
    },
    reference: 'Sahih al-Bukhari, Sahih Muslim',
    repetitionCount: 1
  },

  // ==========================================
  // 5. UPON WAKING UP (أذكار الاستيقاظ)
  // ==========================================
  {
    id: 'wk-1',
    category: 'waking',
    title: 'Alhamdulillahil-ladhi Ahyana',
    arabicText: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    transliteration: "Al-hamdu lillahil-ladhi ahyana ba'da ma amatana wa ilayhin-nushoor.",
    translations: {
      en: "All praise is for Allah who gave us life after having caused us to die, and unto Him is the resurrection.",
      am: "ምስጋና ለአላህ ይሁን፤ ያ ካሞተን በኋላ ህያው ላደረገን፤ መቀስቀሻውም ወደ እርሱ ብቻ ነው።",
      om: "Faaruun kan Allaah isa erga nu ajeesee booda nu jiraachiseeti, kaafamnis gara isaati."
    },
    reference: 'Sahih al-Bukhari',
    repetitionCount: 1
  },
  {
    id: 'wk-2',
    category: 'waking',
    title: 'Alhamdulillahil-ladhi ‘Afani fi Jasadi',
    arabicText: 'الْحَمْدُ لِلَّهِ الَّذِي عَافَانِي فِي جَسَدِي، وَرَدَّ عَلَيَّ رُوحِي، وَأَذِنَ لِي بِذِكْرِهِ',
    transliteration: "Al-hamdu lillahil-ladhi 'afani fi jasadi, wa radda 'alayya roohi, wa adhina li bi-dhikrih.",
    translations: {
      en: "Praise is to Allah Who gave strength and well-being to my body, restored to me my soul, and permitted me to remember Him.",
      am: "ምስጋና ለአላህ ይሁን፤ ያ በሰውነቴ ላይ ጤና የሰጠኝ፣ ነፍሴን የመለሰልኝ እና እርሱን እንዳወሳ የፈቀደልኝ።",
      om: "Faaruun kan Allaah isa qaama kiyyaaf fayyaa kenne, lubbuu kiyya natti deebise, akka isa yaadadhuufis naaf eeyyameeti."
    },
    reference: 'At-Tirmidhi (Sahih by Al-Albani)',
    repetitionCount: 1
  },
  {
    id: 'wk-3',
    category: 'waking',
    title: 'Supplication When Waking or Turning at Night',
    arabicText: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ، رَبِّ اغْفِرْ لِي',
    transliteration: "La ilaha illallahu wahdahu la sharika lahu, lahul-mulku wa lahul-hamdu, wa Huwa 'ala kulli shay'in Qadeer. SubhanAllah, wal-hamdulillah, wa la ilaha illallah, wallahu Akbar, wa la hawla wa la quwwata illa billahil-'Aliyyil-'Azeem. Rabbighfir li.",
    translations: {
      en: "The Prophet ﷺ said: 'Whoever wakes up at night and says this, then says: O my Lord forgive me, or makes a supplication, it will be answered; and if he performs wudu and prays, his prayer will be accepted.'",
      am: "ነቢዩ (ሰ.ዐ.ወ)፦ «በሌሊት ከእንቅልፉ የነቃ ሰው ይህንን ብሎ ከዚያም ጌታዬ ሆይ ማረኝ ካለ ወይም ዱዓ ካደረገ ዱዓው ይሰማል፤ ውዱእ አድርጎ ከሰገደም ሰላቱ ተቀባይነት ያገኛል» ብለዋል።",
      om: "Namni halkan dammaqee kana jedhee ergasii 'Rabbii naaf araarami' jedhe yookiin du'aa'ii godhe ni qeebalamaaf..."
    },
    reference: 'Sahih al-Bukhari',
    repetitionCount: 1
  },
  {
    id: 'wk-4',
    category: 'waking',
    title: 'The Last 10 Verses of Surah Ali ‘Imran (3:190-200)',
    arabicText: '﴿إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِّأُولِي الْأَلْبَابِ ۝ الَّذِينَ يَذْكُرُونَ اللَّهَ قِيَامًا وَقُعُودًا وَعَلَىٰ جُنُوبِهِمْ وَيَتَفَكَّرُونَ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ رَبَّنَا مَا خَلَقْتَ هَٰذَا بَاطِلًا سُبْحَانَكَ فَقِنَا عَذَابَ النَّارِ...﴾',
    transliteration: "Inna fi khalqis-samawati wal-ardi wakhtilafil-layli wan-nahari la-ayatin li-oolil-albab...",
    translations: {
      en: "Indeed, in the creation of the heavens and the earth and the alternation of night and day are signs for those of understanding... (When the Prophet ﷺ woke up at night, he wiped sleep from his face and recited the concluding ten verses of Surah Ali 'Imran).",
      am: "በሰማያትና በምድር አፈጣጠር፣ የሌሊትና የቀን መፈራረቅም ውስጥ ለአእምሮ ባለቤቶች በእርግጥ ተዓምራቶች አሉ... (ነቢዩ ሰ.ዐ.ወ ሲነቁ እንቅልፋቸውን አብሰው እነዚህን 10 አንቀጾች ይቀሩ ነበር)።",
      om: "Uumama samiifi dachii keessatti, wal dabarsa halkanii fi guyyaa keessatti warra qalbii qabaniif mallattooleetu jira..."
    },
    reference: 'Sahih al-Bukhari, Sahih Muslim',
    repetitionCount: 1
  },

  // ==========================================
  // 6. EATING & DRINKING (أدعية الطعام والشراب)
  // ==========================================
  {
    id: 'et-1',
    category: 'eating',
    title: 'Before Eating (Tasmiyah)',
    arabicText: 'بِسْمِ اللَّهِ',
    transliteration: "Bismillah.",
    translations: {
      en: "In the name of Allah. (The Prophet ﷺ told Umar ibn Abi Salamah: Mention the name of Allah, eat with your right hand, and eat from what is in front of you).",
      am: "በአላህ ስም። (ነቢዩ ሰ.ዐ.ወ፦ «አላህን ስም አውሳ፣ በቀኝ እጅህ ብላ፣ ከፊትህ ካለውም ብላ» ብለዋል)።",
      om: "Maqaa Allaahiitiin. (Ergamaan Allaah: 'Maqaa Allaahi dhawi, harka mirgaatiin nyaadhu, waan fuuldura kee jiru irraa nyaadhu' jedhan)."
    },
    reference: 'Sahih al-Bukhari, Sahih Muslim',
    repetitionCount: 1
  },
  {
    id: 'et-2',
    category: 'eating',
    title: 'If Forgotten at the Beginning',
    arabicText: 'بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ',
    transliteration: "Bismillahi awwalahu wa akhirahu.",
    translations: {
      en: "In the name of Allah, at its beginning and at its end. (If one forgets to mention Allah at the start, say this when remembered).",
      am: "በአላህ ስም፤ መጀመሪያውም ላይ መጨረሻውም ላይ (መጀመሪያ ላይ ቢስሚላህ ማለት ከረሳ ይህ ይባላል)።",
      om: "Maqaa Allaahiitiin jalqaba isaas dhuma isaas."
    },
    reference: 'Abu Dawud, At-Tirmidhi (Sahih)',
    repetitionCount: 1
  },
  {
    id: 'et-3',
    category: 'eating',
    title: 'After Finishing the Meal (Praise & Forgiveness)',
    arabicText: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَٰذَا الطَّعَامَ وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ',
    transliteration: "Al-hamdu lillahil-ladhi at'amani hadhat-ta'ama wa razaqanihi min ghayri hawlin minni wa la quwwah.",
    translations: {
      en: "Praise be to Allah Who has fed me this food and provided it for me without any power or strength from myself. (Whoever says this after eating, his past sins will be forgiven).",
      am: "ይህን ምግብ ላበላኝና ያለ ምንም ብልሀቴና ኃይሌ ሲሳይ አድርጎ ለሰጠኝ አላህ ምስጋና ይሁን። (ይህን ያለ ሰው ያለፈ ኃጢአቱ ይሰረይለታል)።",
      om: "Faaruun kan Allaah isa nyaata kana na nyaachise, humnaafi mala kiyya malee naaf kenneeti."
    },
    reference: 'Abu Dawud, At-Tirmidhi, Ibn Majah (Sahih)',
    repetitionCount: 1
  },
  {
    id: 'et-4',
    category: 'eating',
    title: 'Comprehensive Praise after Meal',
    arabicText: 'الْحَمْدُ لِلَّهِ حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ، غَيْرَ مَكْفِيٍّ وَلَا مُوَدَّعٍ وَلَا مُسْتَغْنًى عَنْهُ رَبُّنَا',
    transliteration: "Al-hamdu lillahi hamdan katheeran tayyiban mubarakan feeh, ghayra makfiyyin wa la muwadda'in wa la mustaghnan 'anhu Rabbuna.",
    translations: {
      en: "Praise be to Allah, abundant, pure, and blessed praise, unceasing, never abandoned, nor dispensed with by our Lord.",
      am: "ብዙ፣ ጥሩና የተባረከ ምስጋና ለአላህ ይሁን፤ የማይበቃ፣ የማይተውና ጌታችን ከእርሱ የማይብቃቃ የሆነ ምስጋና።",
      om: "Faaruun baay'een, gaariin, barakaa qabu kan Allaahiti..."
    },
    reference: 'Sahih al-Bukhari',
    repetitionCount: 1
  },
  {
    id: 'et-5',
    category: 'eating',
    title: 'Supplication When Drinking Milk',
    arabicText: 'اللَّهُمَّ بَارِكْ لَنَا فِيهِ وَزِدْنَا مِنْهُ',
    transliteration: "Allahumma barik lana feehi wa zidna minhu.",
    translations: {
      en: "O Allah, bless it for us and increase it for us from it. (The Prophet ﷺ said: None serves as both food and drink except milk).",
      am: "አላህ ሆይ! በእርሱ ውስጥ በረካን አድርግልን፤ ከእርሱም ጨምርልን (ወተት ሲጠጣ የሚባል)።",
      om: "Yaa Allaah! Isa keessatti barakaa nuuf godhi, isa irraas nuuf dabali."
    },
    reference: 'Abu Dawud, At-Tirmidhi (Hasan)',
    repetitionCount: 1
  },
  {
    id: 'et-6',
    category: 'eating',
    title: 'Supplication for the Host Providing Food',
    arabicText: 'اللَّهُمَّ بَارِكْ لَهُمْ فِيمَا رَزَقْتَهُمْ، وَاغْفِرْ لَهُمْ وَارْحَمْهُمْ',
    transliteration: "Allahumma barik lahum feema razaqtahum, waghfir lahum warhamhum.",
    translations: {
      en: "O Allah, bless for them that which You have provided them, forgive them, and have mercy upon them.",
      am: "አላህ ሆይ! በሰጠሃቸው ሲሳይ ላይ በረካን አድርግላቸው፤ ምህረትም አድርግላቸው፤ እዘንላቸውም (ምግብ ለጋበዘን ሰው የሚደረግ ዱዓ)።",
      om: "Yaa Allaah! Waan kenniteef keessatti barakaa isaaniif godhi, araaramiif, mararfadhuufis."
    },
    reference: 'Sahih Muslim',
    repetitionCount: 1
  },
  {
    id: 'et-7',
    category: 'eating',
    title: 'Supplication Upon Breaking the Fast (Iftar)',
    arabicText: 'ذَهَبَ الظَّمَأُ، وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ',
    transliteration: "Dhahabadh-zhama'u, wabtallatil-'urooqu, wa thabatal-ajru in sha Allah.",
    translations: {
      en: "The thirst has gone, the veins are moistened, and the reward is confirmed, if Allah wills.",
      am: "ጥሙ ሄደ፤ የደም ስሮችም ረጠቡ፤ በአላህ ፈቃድ ምንዳውም ተረጋገጠ (ጾመኛ ሲያፈጥር የሚለው ዱዓ)።",
      om: "Dheebun darbe, hiddoonni jiidhan, mindaanis ta'e yoo Allaah fedhe."
    },
    reference: 'Abu Dawud, Ad-Daraqutni (Hasan)',
    repetitionCount: 1
  },

  // ==========================================
  // 7. TRAVEL & JOURNEY (أدعية السفر والركوب)
  // ==========================================
  {
    id: 'tr-1',
    category: 'travel',
    title: 'Supplication for Boarding a Vehicle and Traveling',
    arabicText: 'اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ. ﴿سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ ۝ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ﴾. اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَٰذَا الْبِرَّ وَالتَّقْوَىٰ، وَمِنَ الْعَمَلِ مَا تَرْضَىٰ، اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَٰذَا وَاطْوِ عَنَّا بُعْدَهُ، اللَّهُمَّ أَنْتَ الصَّاحِبُ فِي السَّفَرِ، وَالْخَلِيفَةُ فِي الْأَهْلِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ وَعْثَاءِ السَّفَرِ، وَكَآبَةِ الْمَنْظَرِ، وَسُوءِ الْمُنْقَلَبِ فِي الْمَالِ وَالْأَهْلِ',
    transliteration: "Allahu Akbar (3x). Subhanalladhi sakh-khara lana hadha wa ma kunna lahu muqrinin, wa inna ila Rabbina lamunqaliboon. Allahumma inna nas'aluka fi safarina hadhal-birra wat-taqwa, wa minal-'amali ma tarda. Allahumma hawwin 'alayna safarana hadha watwi 'anna bu'dah. Allahumma Antas-Sahibu fis-safar, wal-Khaleefatu fil-ahl. Allahumma inni a'udhu bika min wa'tha'is-safar, wa ka'abatil-manzar, wa soo'il-munqalabi fil-mali wal-ahl.",
    translations: {
      en: "Allah is the Greatest (3x). Glory to Him Who has subjected this to us, and we could never have it by our efforts. And indeed, to our Lord we will return. O Allah, we ask You on this journey of ours for righteousness, piety, and actions that please You. O Allah, make this journey easy for us and shorten its distance. O Allah, You are the Companion on the journey and the Caretaker of the family...",
      am: "አላሁ አክበር (3 ጊዜ)። ይህን የገራልን ጌታ ጥራት ይገባው፤ እኛ ልንገራው የምንችል አልነበርንም፤ እኛም ወደ ጌታችን ተመላሾች ነን። አላህ ሆይ! በዚህ ጉዟችን ላይ በጎነትን፣ አላህን መፍራትን እና የምትወደውን መልካም ሥራ እንጠይቅሃለን...",
      om: "Allaahu Akbar (si'a 3). Qulqullina qaba inni kana nuuf laaffise... Yaa Allaah! Imala keenya kana keessatti toltuu fi taqwaa si kadhanna..."
    },
    reference: 'Sahih Muslim',
    repetitionCount: 1
  },
  {
    id: 'tr-2',
    category: 'travel',
    title: 'Supplication of the Resident for the Traveler',
    arabicText: 'أَسْتَوْدِعُ اللَّهَ دِينَكَ، وَأَمَانَتَكَ، وَخَوَاتِيمَ عَمَلِكَ',
    transliteration: "Astawdi'ullaha deenaka, wa amanataka, wa khawateema 'amalik.",
    translations: {
      en: "I entrust to Allah your religion, your trust, and your final deeds.",
      am: "ሃይማኖትህን፣ አደራህን እና የሥራህን ማጠቃለያ ለአላህ አደራ እሰጣለሁ (ተጓዥን የሚሸኝ ሰው የሚለው)።",
      om: "Amantii kee, amaanaa kee fi dhuma dalagaa keetii Allaahitti amaanaa nan kenna."
    },
    reference: 'At-Tirmidhi, Abu Dawud (Sahih)',
    repetitionCount: 1
  },
  {
    id: 'tr-3',
    category: 'travel',
    title: 'Supplication of the Traveler for the Resident',
    arabicText: 'أَسْتَوْدِعُكُمُ اللَّهَ الَّذِي لَا تَضِيعُ وَدَائِعُهُ',
    transliteration: "Astawdi'ukumullaha alladhi la tadi'u wada'i'uh.",
    translations: {
      en: "I place you in the trust of Allah, whose trust is never lost.",
      am: "አደራው በማይባክነው አላህ ዘንድ አደራ አስቀምጬአችኋለሁ (ተጓዥ ለቀሪው የሚለው)።",
      om: "Allaah isa amaanaan isaa hin badne biratti amaanaa isin dhiisa."
    },
    reference: 'Ahmad, Ibn Majah (Sahih)',
    repetitionCount: 1
  },
  {
    id: 'tr-4',
    category: 'travel',
    title: 'Takbir on Inclines & Tasbih on Declines',
    arabicText: 'كَانَ الصَّحَابَةُ رَضِيَ اللَّهُ عَنْهُمْ: إِذَا صَعِدُوا كَبَّرُوا (اللَّهُ أَكْبَرُ)، وَإِذَا نَزَلُوا سَبَّحُوا (سُبْحَانَ اللَّهِ)',
    transliteration: "Idha sa'idna kabbarna (Allahu Akbar), wa idha nazalna sabbahna (SubhanAllah).",
    translations: {
      en: "Sunnah of travel: Say 'Allahu Akbar' when ascending hills/elevations, and say 'SubhanAllah' when descending valleys/descents.",
      am: "የጉዞ ሱና፦ ወደ ላይ ከፍታ ሲወጣ አላሁ አክበር ማለት፤ ቁልቁለት ሲወርድ ደግሞ ሱብሓነላህ ማለት።",
      om: "Sunnaa imalaa: Yeroo ol baanu Allaahu Akbar jechuu, yeroo gadi buunu Subhaanallaah jechuu."
    },
    reference: 'Sahih al-Bukhari (Jabir ibn Abdullah reported)',
    repetitionCount: 1
  },
  {
    id: 'tr-5',
    category: 'travel',
    title: 'Supplication Upon Entering a Town or Destination',
    arabicText: 'اللَّهُمَّ رَبَّ السَّمَاوَاتِ السَّبْعِ وَمَا أَظْلَلْنَ، وَرَبَّ الْأَرَضِينَ السَّبْعِ وَمَا أَقْلَلْنَ، وَرَبَّ الشَّيَاطِينِ وَمَا أَضْلَلْنَ، وَرَبَّ الرِّيَاحِ وَمَا ذَرَيْنَ، أَسْأَلُكَ خَيْرَ هَٰذِهِ الْقَرْيَةِ، وَخَيْرَ أَهْلِهَا، وَخَيْرَ مَا فِيهَا، وَأَعُوذُ بِكَ مِنْ شَرِّهَا، وَشَرِّ أَهْلِهَا، وَشَرِّ مَا فِيهَا',
    transliteration: "Allahumma Rabbas-samawatis-sab'i wa ma azlalna, wa Rabbal-aradeenas-sab'i wa ma aqlalna, wa Rabbash-shayeeteeni wa ma adlalna, wa Rabbar-riyahi wa ma dharayna, as'aluka khayra hadhihil-qaryati, wa khayra ahliha, wa khayra ma feeha, wa a'udhu bika min sharriha, wa sharri ahliha, wa sharri ma feeha.",
    translations: {
      en: "O Allah, Lord of the seven heavens and all they overshadow, Lord of the seven earths and all they carry, Lord of the devils and all they lead astray, Lord of the winds and all they scatter. I ask You for the good of this town, the good of its people, and the good within it; and I seek refuge in You from its evil, the evil of its people, and the evil within it.",
      am: "የሰባቱ ሰማያትና ያጠለሉት ሁሉ ጌታ፣ የሰባቱ ምድሮችና የተሸከሙት ሁሉ ጌታ... የዚህችን ከተማ መልካም ነገር፣ የኗሪዎቿንና በውስጧ ያለውን መልካም እጠይቅሃለሁ፤ ከክፋቷም ባንተ እጠበቃለሁ።",
      om: "Yaa Allaah! Gooftaa samii torbaanii fi waan isheen haguugde... Toltuu magaalaa kanaa si kadhadha..."
    },
    reference: 'Al-Hakim (Sahih by Adh-Dhahabi), Ibn As-Sunni',
    repetitionCount: 1
  },
  {
    id: 'tr-6',
    category: 'travel',
    title: 'Supplication When Stopping at a Lodging or Place',
    arabicText: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
    transliteration: "A'udhu bi-kalimatil-lahit-tammati min sharri ma khalaq.",
    translations: {
      en: "I seek refuge in the perfect words of Allah from the evil of what He has created. (The Prophet ﷺ said: Whoever stops at a place and says this, nothing will harm him until he departs from that place).",
      am: "ከተፈጠሩት ነገሮች ሁሉ ክፋት በአላህ ሙሉ በሆኑት ቃላቶች እጠበቃለሁ። (ማንኛውም ሰው ወደ አንድ ስፍራ አርፎ ይህንን ካለ ከዚያ ስፍራ እስኪነሳ ድረስ ምንም ነገር አይጎዳውም)።",
      om: "Jechoota Allaah guutuudhaan sharrii wanta inni uumee irraa maganfadha. (Hanga bakka sanarraa ka'utti wanti tokkoyyuu isa hin miidhu)."
    },
    reference: 'Sahih Muslim',
    repetitionCount: 1
  },
  {
    id: 'tr-7',
    category: 'travel',
    title: 'Supplication Upon Returning from Travel',
    arabicText: 'آيِبُونَ، تَائِبُونَ، عَابِدُونَ، لِرَبِّنَا حَامِدُونَ',
    transliteration: "Ayiboona, ta'iboona, 'abidoona, li-Rabbina hamidoon.",
    translations: {
      en: "We are returning, repentant, worshipping, and praising our Lord. (The Prophet ﷺ repeated this continually until he entered his home city).",
      am: "ተመላሾች፣ ተውበት አድራጊዎች፣ አምላኪዎች፣ ለጌታችንም አመስጋኞች ነን (ከጉዞ ሲመለሱ የሚባል)።",
      om: "Deebi'oota, tawbaa qabattoota, gabbaroota, Gooftaa keenya galateeffattoota."
    },
    reference: 'Sahih al-Bukhari, Sahih Muslim',
    repetitionCount: 1
  },

  // ==========================================
  // 8. HOME INVOCATIONS (أدعية دخول وخروج المنزل)
  // ==========================================
  {
    id: 'hm-1',
    category: 'home',
    title: 'Leaving Home (Tawakkul)',
    arabicText: 'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    transliteration: "Bismillahi, tawakkaltu 'alallahi, wa la hawla wa la quwwata illa billah.",
    translations: {
      en: "In the name of Allah, I place my trust in Allah, and there is no power nor strength except with Allah. (It will be said to him: You are guided, defended, and protected, and Satan retreats from him).",
      am: "በአላህ ስም በአላህ ላይ ተመካሁ፤ ከአላህ ውጪ ምንም ብልሀትና ኃይል የለም። (ለእርሱ፦ ተመርተሃል፣ ተብቃቅተሃል፣ ተጠብቀሃል ይባላል፤ ሸይጣንም ከእርሱ ይርቃል)።",
      om: "Maqaa Allaahiitiin, Allaah irratti hirkadhe, malaafi humnis kan Allaahiti malee hin jiru."
    },
    reference: 'Abu Dawud, At-Tirmidhi (Sahih)',
    repetitionCount: 1
  },
  {
    id: 'hm-2',
    category: 'home',
    title: 'Leaving Home (Seeking Refuge)',
    arabicText: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أَضِلَّ أَوْ أُضَلَّ، أَوْ أَزِلَّ أَوْ أُزَلَّ، أَوْ أَظْلِمَ أَوْ أُظْلَمَ، أَوْ أَجْهَلَ أَوْ يُجْهَلَ عَلَيَّ',
    transliteration: "Allahumma inni a'udhu bika an adilla aw udall, aw azilla aw uzall, aw azlima aw uzlam, aw ajhala aw yujhala 'alayy.",
    translations: {
      en: "O Allah, I seek refuge in You lest I misguide others or be misguided, lest I slip into error or be made to slip, lest I oppress or be oppressed, or lest I act rashly/ignorantly or be acted against with ignorance.",
      am: "አላህ ሆይ! እንዳልጠም ወይም እንዳልጠፋ፣ እንዳልሰናከል ወይም እንዳልሰናከል፣ በደል እንዳልፈጽም ወይም እንዳልበደል፣ በድንቁርና እንዳልሠራ ወይም በድንቁርና እንዳልበደል በአንተ እጠበቃለሁ።",
      om: "Yaa Allaah! Akkan hin jallanne yookiin hin jallisne, hin mucucaannye, miidhaa hin raawwanne yookiin natti hin raawwatamne sitti maganfadha."
    },
    reference: 'Abu Dawud, At-Tirmidhi, An-Nasa’i, Ibn Majah (Sahih)',
    repetitionCount: 1
  },
  {
    id: 'hm-3',
    category: 'home',
    title: 'Entering Home (Dhikr & Tasleem)',
    arabicText: 'بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا، ثُمَّ لِيُسَلِّمْ عَلَى أَهْلِهِ',
    transliteration: "Bismillahi walajna, wa bismillahi kharajna, wa 'alallahi Rabbina tawakkalna, thumma liyusallim 'ala ahlih.",
    translations: {
      en: "In the name of Allah we enter, and in the name of Allah we leave, and upon our Lord Allah we rely. Then one should give Salam to his family.",
      am: "በአላህ ስም ገባን፤ በአላህ ስም ወጣን፤ በጌታችን በአላህ ላይ ተመካን። ከዚያም ለቤተሰቡ ሰላምታ ያቅርብ።",
      om: "Maqaa Allaahiitiin seenne, maqaa Allaahiitiin baane, Gooftaa keenya Allaah irratti hirkanne. Ergasii maatiisaarratti salaama haa dhaqqabsiisu."
    },
    reference: 'Abu Dawud (Hasan by Al-Albani)',
    repetitionCount: 1
  },
  {
    id: 'hm-4',
    category: 'home',
    title: 'Saying Bismillah when Entering and Eating (Depriving Satan)',
    arabicText: 'إِذَا دَخَلَ الرَّجُلُ بَيْتَهُ، فَذَكَرَ اللَّهَ عِنْدَ دُخُولِهِ وَعِنْدَ طَعَامِهِ، قَالَ الشَّيْطَانُ: لَا مَبِيتَ لَكُمْ وَلَا عَشَاءَ',
    transliteration: "Idha dakhalar-rajulu baytahu, fa-dhakarallaha 'inda dukhoolihi wa 'inda ta'amihi, qalash-shaytanu: la mabeeta lakum wa la 'asha'a.",
    translations: {
      en: "The Prophet ﷺ said: 'When a person enters his house and mentions the name of Allah upon entering and upon eating, Satan says to his companions: You have no place to stay the night and no dinner.'",
      am: "ነቢዩ (ሰ.ዐ.ወ)፦ «ሰው ወደ ቤቱ ሲገባና ሲመገብ የአላህን ስም ካወሳ ሸይጣን ለባልደረቦቹ፦ ዛሬ ማደርያም ራትም የላችሁም ይላል» ብለዋል።",
      om: "Ergamaan Allaah (SAW) jedhan: 'Yeroo namni manasaa seenu maqaa Allaahi dhahu, sheyxaanni: 'Halkan bulmaataafi laaqana hin qabdani' jedhaan.'."
    },
    reference: 'Sahih Muslim',
    repetitionCount: 1
  }
];

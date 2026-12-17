export const quizCategories = [
  { id: 'all', title: 'Mixed Challenge', desc: 'Questions across all Islamic topics' },
  { id: 'aqeedah', title: 'Pillars & Aqeedah', desc: 'Tawheed, Iman, and Islam foundations' },
  { id: 'worship', title: 'Salah & Purification', desc: 'Wudu, prayer rulings, and Sunnahs' },
  { id: 'prophets', title: 'Prophets & Seerah', desc: 'Lives of the Messengers & Prophet ﷺ' },
  { id: 'hadith', title: 'Hadith & Adhkar', desc: '40 Nawawi & prophetic remembrances' }
];

export const quizQuestions = [
  // AQEEDAH
  {
    id: 'q-1',
    category: 'aqeedah',
    question: 'What are the Three Fundamental Principles every Muslim must learn, as taught in Thalathat al-Usool?',
    options: [
      'Knowing Allah, knowing His Religion (Islam), and knowing His Prophet Muhammad ﷺ',
      'Fasting, Hajj, and Zakat',
      'Arabic grammar, Tajweed, and Fiqh',
      'History, Astronomy, and Medicine'
    ],
    correctIndex: 0,
    explanation: 'The Three Fundamental Principles are knowing your Lord (Allah), your religion (Islam with proofs), and your Prophet Muhammad ﷺ.',
    reference: 'Thalathat al-Usool'
  },
  {
    id: 'q-2',
    category: 'aqeedah',
    question: 'How many pillars of Iman (Faith) did Angel Jibril ask the Prophet ﷺ about in Hadith #2 of 40 Nawawi?',
    options: ['Four', 'Five', 'Six', 'Seven'],
    correctIndex: 2,
    explanation: 'The 6 pillars of Iman are belief in: Allah, His Angels, His Books, His Messengers, the Last Day, and Al-Qadar (good and bad).',
    reference: 'Sahih Muslim (Hadith Jibril)'
  },
  {
    id: 'q-3',
    category: 'aqeedah',
    question: 'What is the definition of Ihsan as explained by the Prophet ﷺ?',
    options: [
      'To pray only at the Masjid',
      'To worship Allah as though you see Him, and if you cannot see Him, know that He sees you',
      'To recite Quran loudly every night',
      'To give all your wealth in charity'
    ],
    correctIndex: 1,
    explanation: 'Ihsan is the highest level of faith: consciousness that Allah sees you in every moment of worship and life.',
    reference: 'Sahih al-Bukhari & Muslim'
  },
  {
    id: 'q-4',
    category: 'aqeedah',
    question: 'According to Al-Qawa’id al-Arba’a, what was the primary flaw of the polytheists of Makkah despite believing Allah is Creator?',
    options: [
      'They denied Allah sends rain',
      'They worshipped intermediaries and idols seeking nearness and intercession',
      'They did not know Arabic',
      'They refused to honor guests'
    ],
    correctIndex: 1,
    explanation: 'They affirmed Tawheed ar-Rububiyyah (Allah creates and provides), yet directed worship (du’a, sacrifice, vows) to others as intermediaries.',
    reference: 'Al-Qawa’id al-Arba’a'
  },
  {
    id: 'q-5',
    category: 'aqeedah',
    question: 'Which Surah of the Quran is described by the Prophet ﷺ as equal in reward to one-third of the Quran?',
    options: ['Surah Al-Fatihah', 'Surah Al-Kawthar', 'Surah Al-Ikhlas', 'Surah Al-Asr'],
    correctIndex: 2,
    explanation: 'Surah Al-Ikhlas (Qul Huwallahu Ahad) summarizes the pure Oneness and perfection of Allah.',
    reference: 'Sahih al-Bukhari'
  },
  {
    id: 'q-6',
    category: 'aqeedah',
    question: 'What is the first question a person is asked in the grave?',
    options: [
      'How much money did you donate?',
      'Who is your Lord, what is your religion, and who is your Prophet?',
      'Which city were you born in?',
      'How many books did you read?'
    ],
    correctIndex: 1,
    explanation: 'In the authentic Hadith of Al-Bara’ ibn ‘Azib, the two angels ask: Who is your Lord? What is your religion? Who is this man sent among you?',
    reference: 'Musnad Ahmad & Abu Dawud (Sahih)'
  },

  // WORSHIP
  {
    id: 'q-7',
    category: 'worship',
    question: 'How many obligatory parts (pillars/body parts) of Wudu are mentioned in Surah Al-Ma’idah 5:6?',
    options: ['Two', 'Four', 'Six', 'Eight'],
    correctIndex: 1,
    explanation: 'The 4 obligatory parts in the Quran are: washing the face, washing forearms to the elbows, wiping the head, and washing the feet to the ankles.',
    reference: 'Surah Al-Ma’idah 5:6'
  },
  {
    id: 'q-8',
    category: 'worship',
    question: 'During Sujud (prostration), upon how many bones/limbs did the Prophet ﷺ command us to prostrate?',
    options: ['Three', 'Five', 'Seven', 'Nine'],
    correctIndex: 2,
    explanation: 'The 7 limbs are: forehead (with nose), two palms, two knees, and the toes of both feet.',
    reference: 'Sahih al-Bukhari & Muslim'
  },
  {
    id: 'q-9',
    category: 'worship',
    question: 'What should a Muslim recite during Ruku’ (bowing)?',
    options: [
      'Subhana Rabbiyal-A’la',
      'Subhana Rabbiyal-‘Azim',
      'At-Tahiyyatu lillah',
      'Rabbighfir li'
    ],
    correctIndex: 1,
    explanation: 'In Ruku’ we glorify Allah by saying "Subhana Rabbiyal-‘Azim", while in Sujud we say "Subhana Rabbiyal-A’la".',
    reference: 'Sahih Muslim'
  },
  {
    id: 'q-10',
    category: 'worship',
    question: 'Which of the following breaks Wudu (ablution)?',
    options: [
      'Smiling gently',
      'Drinking water',
      'Deep sleep where consciousness is lost, or anything exiting the two passages',
      'Speaking during daytime'
    ],
    correctIndex: 2,
    explanation: 'Among the nullifiers of Wudu are exits from the private passages, deep sleep, loss of consciousness, and eating camel meat.',
    reference: 'Fiqh of Taharah'
  },
  {
    id: 'q-11',
    category: 'worship',
    question: 'Which Sunnah Surah is recommended to be recited every Friday (Jumu’ah) to bring light until the next Friday?',
    options: ['Surah Al-Kahf', 'Surah Al-Fil', 'Surah Al-Kafirun', 'Surah Quraish'],
    correctIndex: 0,
    explanation: 'The Prophet ﷺ said: "Whoever reads Surah Al-Kahf on Friday, a light will shine for him between the two Fridays."',
    reference: 'Al-Hakim & Al-Bayhaqi (Sahih)'
  },
  {
    id: 'q-12',
    category: 'worship',
    question: 'What is the minimum Nisab threshold in gold for Zakat to become obligatory after one lunar year?',
    options: ['20 grams', '50 grams', '85 grams', '200 grams'],
    correctIndex: 2,
    explanation: 'The Nisab based on gold is 20 Mithqal, equivalent to 85 grams of pure gold, upon which 2.5% Zakat is paid.',
    reference: 'Classical Fiqh of Zakat'
  },

  // PROPHETS
  {
    id: 'q-13',
    category: 'prophets',
    question: 'How long did Prophet Nuh (peace be upon him) call his people to Tawheed?',
    options: ['40 years', '120 years', '500 years', '950 years'],
    correctIndex: 3,
    explanation: 'Allah states in Surah Al-‘Ankabut 29:14 that Nuh remained among his people calling them for a thousand years less fifty (950 years).',
    reference: 'Surah Al-‘Ankabut 29:14'
  },
  {
    id: 'q-14',
    category: 'prophets',
    question: 'Which title was given to Prophet Ibrahim (peace be upon him) in the Quran?',
    options: ['Kalimullah', 'Khalilullah (Intimate Friend of Allah)', 'Ruhullah', 'Dhabihullah'],
    correctIndex: 1,
    explanation: 'Allah chose Ibrahim as Khalilullah ("And Allah took Abraham as an intimate friend" - 4:125). Musa is Kalimullah.',
    reference: 'Surah An-Nisa 4:125'
  },
  {
    id: 'q-15',
    category: 'prophets',
    question: 'Who built the Holy Kaaba in Makkah by Allah’s command?',
    options: [
      'Prophet Sulaiman and Dawud',
      'Prophet Ibrahim and his son Isma’il',
      'Prophet Musa and Harun',
      'Prophet Yusuf and Ya’qub'
    ],
    correctIndex: 1,
    explanation: 'Ibrahim and Isma’il raised the foundations of the House while supplicating: "Our Lord, accept this from us!"',
    reference: 'Surah Al-Baqarah 2:127'
  },
  {
    id: 'q-16',
    category: 'prophets',
    question: 'In which cave did Prophet Muhammad ﷺ receive the first revelation ("Iqra’")?',
    options: ['Cave of Thawr', 'Cave of Hira’', 'Cave of Uhud', 'Cave of Ashab al-Kahf'],
    correctIndex: 1,
    explanation: 'Angel Jibril appeared to Prophet Muhammad ﷺ in the Cave of Hira’ atop Jabal an-Noor with the first five verses of Surah Al-‘Alaq.',
    reference: 'Sahih al-Bukhari'
  },
  {
    id: 'q-17',
    category: 'prophets',
    question: 'Which Prophet’s story does the Quran describe as "Ahsan al-Qasas" (the best of stories)?',
    options: ['Prophet Yusuf (AS)', 'Prophet Yunus (AS)', 'Prophet Ayyub (AS)', 'Prophet Zakariyya (AS)'],
    correctIndex: 0,
    explanation: 'Surah Yusuf (12:3) calls the story of Prophet Yusuf "the best of stories" full of patience, chastity, and forgiveness.',
    reference: 'Surah Yusuf 12:3'
  },
  {
    id: 'q-18',
    category: 'prophets',
    question: 'How old was Prophet Muhammad ﷺ when revelation began?',
    options: ['25 years old', '35 years old', '40 years old', '53 years old'],
    correctIndex: 2,
    explanation: 'Prophet Muhammad ﷺ received prophethood at the age of 40 and conveyed the message for 23 years (13 in Makkah, 10 in Madinah).',
    reference: 'Sahih al-Bukhari & Muslim'
  },

  // HADITH & ADHKAR
  {
    id: 'q-19',
    category: 'hadith',
    question: 'What is the opening Hadith #1 of Imam An-Nawawi’s 40 Hadith collection?',
    options: [
      'Cleanliness is half of faith',
      'Actions are judged only by intentions (Innamal-a’malu bin-niyyat)',
      'Religion is sincere advice',
      'Leave what makes you doubt'
    ],
    correctIndex: 1,
    explanation: 'Narrated by ‘Umar ibn al-Khattab: "Indeed, actions are only by intentions, and every person shall have only what they intended."',
    reference: 'Sahih al-Bukhari & Muslim'
  },
  {
    id: 'q-20',
    category: 'hadith',
    question: 'Which supplication did the Prophet ﷺ call "Sayyid al-Istighfar" (Master of Seeking Forgiveness)?',
    options: [
      'Astaghfirullah al-Azim',
      'Allahumma Anta Rabbi la ilaha illa Anta, khalaqtani wa ana ‘abduka...',
      'SubhanAllahi wa bihamdihi',
      'Hasbunallahu wa ni’mal-Wakil'
    ],
    correctIndex: 1,
    explanation: 'Whoever recites Sayyid al-Istighfar with firm belief during the day or night and dies before the next cycle enters Paradise.',
    reference: 'Sahih al-Bukhari'
  },
  {
    id: 'q-21',
    category: 'hadith',
    question: 'What reward is promised for reciting Ayat al-Kursi after every obligatory prayer?',
    options: [
      'Nothing stands between them and entering Paradise except death',
      'They become wealthy immediately',
      'They do not need to make Wudu next day',
      'They only need to fast one day'
    ],
    correctIndex: 0,
    explanation: 'The Prophet ﷺ said: "Whoever recites Ayat al-Kursi after every obligatory prayer, nothing prevents him from entering Paradise except death."',
    reference: 'An-Nasa’i & Ibn Hibban (Sahih)'
  },
  {
    id: 'q-22',
    category: 'hadith',
    question: 'According to Hadith Qudsi #1, what did Allah write above His Throne when He decreed creation?',
    options: [
      'Knowledge precedes action',
      'Indeed, My Mercy prevails over My Wrath',
      'Every soul returns to earth',
      'Patience is the key to relief'
    ],
    correctIndex: 1,
    explanation: '"Lamma qadallahu al-khalqa kataba fi kitabihi... Inna Rahmati ghalabat ghadabi" — Truly My Mercy overcomes My Wrath.',
    reference: 'Sahih al-Bukhari & Muslim'
  },
  {
    id: 'q-23',
    category: 'hadith',
    question: 'Which two words are "light on the tongue, heavy on the scale, and beloved to the Most Merciful"?',
    options: [
      'Allahu Akbar and Alhamdulillah',
      'SubhanAllahi wa bihamdihi, SubhanAllahil-‘Azim',
      'Bismillah and MashaAllah',
      'La hawla wa la quwwata illa billah'
    ],
    correctIndex: 1,
    explanation: 'This is the final Hadith in Sahih al-Bukhari: "SubhanAllahi wa bihamdihi, SubhanAllahil-‘Azim."',
    reference: 'Sahih al-Bukhari & Muslim'
  },
  {
    id: 'q-24',
    category: 'hadith',
    question: 'What does a person say if they forget to say "Bismillah" at the start of eating?',
    options: [
      'Stop eating immediately',
      'Bismillahi awwalahu wa akhirahu',
      'Alhamdulillahilladhi at’amana',
      'SubhanAllahil-Azim'
    ],
    correctIndex: 1,
    explanation: 'The Prophet ﷺ instructed: "If one forgets to mention Allah’s name at the beginning, let him say: Bismillahi awwalahu wa akhirahu."',
    reference: 'Abu Dawud & At-Tirmidhi (Sahih)'
  }
];

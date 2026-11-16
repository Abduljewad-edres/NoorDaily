import React from 'react';

export const GuideIllustration = ({ guideId, step, className = 'w-full h-40' }) => {
  // Common visual styling
  const emeraldDark = '#064E3B';
  const emeraldMid = '#047857';
  const emeraldLight = '#10B981';
  const gold = '#D4AF37';
  const goldLight = '#FBBF24';
  const waterBlue = '#38BDF8';
  const waterLight = '#BAE6FD';
  const skin = '#F6D5B8';
  const skinShadow = '#E2B694';
  const cloth = '#F8FAF5';
  const clothShadow = '#E2E8F0';

  // 1. WUDU ILLUSTRATIONS
  if (guideId === 'guide-wudu') {
    switch (step) {
      case 1: // Intention & Bismillah
        return (
          <svg viewBox="0 0 240 160" className={className} xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="160" rx="16" fill="#042F24" />
            <circle cx="120" cy="80" r="55" fill="#064E3B" opacity="0.6" />
            {/* Heart of Intention */}
            <path d="M120 50 C110 38 88 42 88 64 C88 84 120 106 120 106 C120 106 152 84 152 64 C152 42 130 38 120 50 Z" fill={gold} opacity="0.3" />
            {/* Cupped open hands */}
            <path d="M85 105 C75 90 70 70 80 60 C86 54 94 62 96 74 L102 98 Z" fill={skin} stroke={skinShadow} strokeWidth="1.5" />
            <path d="M155 105 C165 90 170 70 160 60 C154 54 146 62 144 74 L138 98 Z" fill={skin} stroke={skinShadow} strokeWidth="1.5" />
            <ellipse cx="120" cy="100" rx="28" ry="12" fill={skin} />
            {/* Water Drops */}
            <path d="M120 30 C120 30 112 42 112 48 C112 52 115 56 120 56 C125 56 128 52 128 48 C128 42 120 30 120 30 Z" fill={waterBlue} />
            <circle cx="106" cy="42" r="3" fill={waterLight} />
            <circle cx="134" cy="42" r="3" fill={waterLight} />
            {/* Arabic Calligraphy hint */}
            <text x="120" y="132" fill={goldLight} fontSize="13" fontFamily="serif" textAnchor="middle" fontWeight="bold">بِسْمِ اللَّهِ</text>
          </svg>
        );

      case 2: // Wash Hands to Wrists
        return (
          <svg viewBox="0 0 240 160" className={className} xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="160" rx="16" fill="#042F24" />
            <circle cx="120" cy="80" r="55" fill="#064E3B" opacity="0.6" />
            {/* Water tap / stream */}
            <path d="M120 15 L120 55" stroke={waterLight} strokeWidth="6" strokeLinecap="round" opacity="0.8" />
            <path d="M116 55 Q120 75 124 95" stroke={waterBlue} strokeWidth="8" strokeLinecap="round" opacity="0.7" />
            {/* Left and Right Hands rubbing */}
            <ellipse cx="108" cy="88" rx="20" ry="14" fill={skin} stroke={skinShadow} strokeWidth="1.5" transform="rotate(-15 108 88)" />
            <ellipse cx="132" cy="88" rx="20" ry="14" fill={skin} stroke={skinShadow} strokeWidth="1.5" transform="rotate(15 132 88)" />
            {/* Fingers intertwining */}
            <rect x="94" y="66" width="6" height="24" rx="3" fill={skin} />
            <rect x="104" y="64" width="6" height="26" rx="3" fill={skin} />
            <rect x="114" y="63" width="6" height="27" rx="3" fill={skin} />
            <rect x="124" y="64" width="6" height="26" rx="3" fill={skin} />
            <rect x="134" y="66" width="6" height="24" rx="3" fill={skin} />
            {/* Water splashes */}
            <circle cx="85" cy="82" r="3.5" fill={waterLight} />
            <circle cx="155" cy="84" r="3.5" fill={waterLight} />
            <circle cx="120" cy="110" r="4" fill={waterBlue} />
            <text x="120" y="140" fill="#99F6E4" fontSize="11" textAnchor="middle" fontWeight="bold">غسل الكفين ٣ مرات</text>
          </svg>
        );

      case 3: // Rinse Mouth & Nose
        return (
          <svg viewBox="0 0 240 160" className={className} xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="160" rx="16" fill="#042F24" />
            <circle cx="120" cy="80" r="55" fill="#064E3B" opacity="0.6" />
            {/* Profile silhouette */}
            <path d="M85 35 Q115 35 125 50 Q135 65 142 66 Q146 72 138 78 Q130 84 135 92 Q140 102 125 110 L105 115" fill="none" stroke={gold} strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
            {/* Cupped hand bringing water */}
            <path d="M145 92 Q158 80 170 85 Q178 95 168 110 L145 112 Z" fill={skin} stroke={skinShadow} strokeWidth="1.5" />
            {/* Swirling water */}
            <ellipse cx="138" cy="82" rx="14" ry="9" fill={waterBlue} opacity="0.8" />
            <path d="M130 80 Q138 72 146 80 Q138 88 130 80" fill="none" stroke={waterLight} strokeWidth="2" />
            <circle cx="128" cy="74" r="2.5" fill={waterLight} />
            <circle cx="148" cy="74" r="3" fill={waterLight} />
            <text x="120" y="140" fill="#99F6E4" fontSize="11" textAnchor="middle" fontWeight="bold">المضمضة والاستنشاق</text>
          </svg>
        );

      case 4: // Wash Face
        return (
          <svg viewBox="0 0 240 160" className={className} xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="160" rx="16" fill="#042F24" />
            <circle cx="120" cy="80" r="55" fill="#064E3B" opacity="0.6" />
            {/* Face Oval */}
            <ellipse cx="120" cy="75" rx="36" ry="46" fill={skin} stroke={skinShadow} strokeWidth="1.5" />
            {/* Hairline */}
            <path d="M88 65 Q120 40 152 65 Q120 52 88 65" fill="#1F2937" />
            {/* Facial features simplified */}
            <path d="M102 70 Q108 68 114 70" stroke="#78350F" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M126 70 Q132 68 138 70" stroke="#78350F" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M120 74 L118 84 L124 84" stroke="#78350F" strokeWidth="1.5" fill="none" />
            <path d="M112 94 Q120 98 128 94" stroke="#78350F" strokeWidth="2" fill="none" strokeLinecap="round" />
            {/* Hands washing sides of face */}
            <path d="M72 82 Q78 60 88 68 L88 95 Z" fill={skin} stroke={waterBlue} strokeWidth="2" />
            <path d="M168 82 Q162 60 152 68 L152 95 Z" fill={skin} stroke={waterBlue} strokeWidth="2" />
            {/* Water flowing over face */}
            <path d="M92 48 Q120 62 148 48" stroke={waterLight} strokeWidth="3" fill="none" strokeDasharray="3 3" />
            <path d="M98 100 Q120 115 142 100" stroke={waterBlue} strokeWidth="3" fill="none" />
            <text x="120" y="142" fill="#99F6E4" fontSize="11" textAnchor="middle" fontWeight="bold">غسل الوجه من منابت الشعر إلى الذقن</text>
          </svg>
        );

      case 5: // Wash Forearms to Elbows
        return (
          <svg viewBox="0 0 240 160" className={className} xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="160" rx="16" fill="#042F24" />
            <circle cx="120" cy="80" r="55" fill="#064E3B" opacity="0.6" />
            {/* Forearm angled */}
            <path d="M60 88 L140 68 L180 72 L180 86 L138 88 L60 102 Z" fill={skin} stroke={skinShadow} strokeWidth="1.5" />
            {/* Elbow highlighted */}
            <circle cx="60" cy="95" r="9" fill="none" stroke={gold} strokeWidth="2" strokeDasharray="2 2" />
            <text x="44" y="118" fill={goldLight} fontSize="9" fontWeight="bold">المرفق</text>
            {/* Hand at right */}
            <ellipse cx="185" cy="78" rx="14" ry="10" fill={skin} />
            {/* Washing hand pouring / wiping along forearm */}
            <ellipse cx="125" cy="62" rx="16" ry="12" fill={skin} opacity="0.9" stroke={skinShadow} strokeWidth="1" />
            {/* Water streams flowing past elbow */}
            <path d="M180 65 Q120 70 55 90" stroke={waterBlue} strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M165 78 Q115 82 50 100" stroke={waterLight} strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <text x="120" y="142" fill="#99F6E4" fontSize="11" textAnchor="middle" fontWeight="bold">غسل اليدين مع المرفقين (الأيمن ثم الأيسر)</text>
          </svg>
        );

      case 6: // Wipe Head & Ears
        return (
          <svg viewBox="0 0 240 160" className={className} xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="160" rx="16" fill="#042F24" />
            <circle cx="120" cy="80" r="55" fill="#064E3B" opacity="0.6" />
            {/* Head profile */}
            <path d="M90 105 Q85 65 115 50 Q145 45 155 75 Q162 82 158 92 Q150 96 148 105 Z" fill={skin} stroke={skinShadow} strokeWidth="1.5" />
            {/* Ear */}
            <path d="M125 78 C120 75 118 85 122 92 C125 96 130 94 130 88 Z" fill={skinShadow} stroke={gold} strokeWidth="1.5" />
            {/* Wet hand wiping movement arrow front to back */}
            <path d="M100 42 Q130 35 160 52" stroke={waterBlue} strokeWidth="4" fill="none" strokeLinecap="round" markerEnd="url(#arrow)" />
            <path d="M158 52 Q130 42 102 48" stroke={goldLight} strokeWidth="2" fill="none" strokeLinecap="round" strokeDasharray="3 3" />
            {/* Wet Hand shape on top of head */}
            <path d="M110 38 Q130 34 148 42 L144 54 Q128 46 110 50 Z" fill={waterLight} opacity="0.8" />
            <text x="120" y="132" fill="#99F6E4" fontSize="11" textAnchor="middle" fontWeight="bold">مسح الرأس مقبلاً ومدبراً</text>
            <text x="120" y="148" fill={goldLight} fontSize="10" textAnchor="middle">ومسح الأذنين ظاهراً وباطناً</text>
          </svg>
        );

      case 7: // Wash Feet to Ankles
        return (
          <svg viewBox="0 0 240 160" className={className} xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="160" rx="16" fill="#042F24" />
            <circle cx="120" cy="80" r="55" fill="#064E3B" opacity="0.6" />
            {/* Leg and Foot */}
            <path d="M95 35 L108 85 L155 105 Q168 108 165 116 L105 116 Q88 115 85 88 L80 35 Z" fill={skin} stroke={skinShadow} strokeWidth="1.5" />
            {/* Ankle Bone (Ka'b) Highlighted */}
            <circle cx="106" cy="88" r="8" fill="none" stroke={gold} strokeWidth="2" strokeDasharray="2 2" />
            <text x="125" y="85" fill={goldLight} fontSize="9" fontWeight="bold">الكعب</text>
            {/* Water flowing and cleaning between toes */}
            <path d="M125 60 Q130 90 155 105" stroke={waterBlue} strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M100 80 Q105 105 115 115" stroke={waterLight} strokeWidth="3" fill="none" strokeLinecap="round" />
            <circle cx="160" cy="112" r="3" fill={waterLight} />
            <circle cx="148" cy="118" r="2.5" fill={waterBlue} />
            <text x="120" y="142" fill="#99F6E4" fontSize="11" textAnchor="middle" fontWeight="bold">غسل الرجلين إلى الكعبين مع تخليل الأصابع</text>
          </svg>
        );

      case 8: // Shahadah & Supplication
      default:
        return (
          <svg viewBox="0 0 240 160" className={className} xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="160" rx="16" fill="#042F24" />
            <circle cx="120" cy="80" r="55" fill="#064E3B" opacity="0.6" />
            {/* Crescent and Star */}
            <path d="M120 28 A18 18 0 1 0 135 48 A14 14 0 1 1 120 28 Z" fill={gold} />
            <polygon points="138,36 140,41 145,41 141,44 143,49 138,46 134,49 135,44 132,41 137,41" fill={goldLight} />
            {/* Hand with index finger raised in Tawheed */}
            <path d="M110 110 L110 75 Q110 65 117 65 Q124 65 124 75 L124 95" stroke={skinShadow} strokeWidth="2" fill={skin} />
            <rect x="115" y="62" width="10" height="40" rx="5" fill={skin} stroke={skinShadow} strokeWidth="1" />
            <ellipse cx="122" cy="105" rx="18" ry="14" fill={skin} stroke={skinShadow} strokeWidth="1" />
            {/* Curved fingers */}
            <path d="M125 90 Q135 90 135 102" stroke={skinShadow} strokeWidth="2" fill="none" />
            <text x="120" y="132" fill={goldLight} fontSize="11" textAnchor="middle" fontWeight="bold">أشهد أن لا إله إلا الله</text>
            <text x="120" y="148" fill="#99F6E4" fontSize="10" textAnchor="middle">وأشهد أن محمداً عبده ورسوله</text>
          </svg>
        );
    }
  }

  // 2. SALAH POSTURE ILLUSTRATIONS
  if (guideId === 'guide-salah') {
    switch (step) {
      case 1: // Takbirat al-Ihram
        return (
          <svg viewBox="0 0 240 160" className={className} xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="160" rx="16" fill="#0F172A" />
            <circle cx="120" cy="80" r="55" fill="#1E293B" opacity="0.7" />
            {/* Head and Body standing */}
            <circle cx="120" cy="42" r="10" fill={skin} />
            {/* Torso standing straight */}
            <path d="M112 55 L110 115 L130 115 L128 55 Z" fill={cloth} stroke={clothShadow} strokeWidth="1.5" />
            {/* Legs */}
            <line x1="114" y1="115" x2="114" y2="135" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
            <line x1="126" y1="115" x2="126" y2="135" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
            {/* Raised arms for Takbir */}
            <path d="M112 58 L96 48 L96 35" stroke={skin} strokeWidth="4" strokeLinecap="round" fill="none" />
            <ellipse cx="96" cy="32" rx="4" ry="6" fill={skin} />
            <path d="M128 58 L144 48 L144 35" stroke={skin} strokeWidth="4" strokeLinecap="round" fill="none" />
            <ellipse cx="144" cy="32" rx="4" ry="6" fill={skin} />
            {/* Takbir text */}
            <text x="120" y="24" fill={goldLight} fontSize="12" fontWeight="bold" textAnchor="middle">اللَّهُ أَكْبَرُ</text>
            <text x="120" y="150" fill="#94A3B8" fontSize="10" textAnchor="middle">رفع اليدين حذو المنكبين أو الأذنين</text>
          </svg>
        );

      case 2: // Qiyam & Recitation
        return (
          <svg viewBox="0 0 240 160" className={className} xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="160" rx="16" fill="#0F172A" />
            <circle cx="120" cy="80" r="55" fill="#1E293B" opacity="0.7" />
            {/* Head bowed slightly toward sujud place */}
            <circle cx="120" cy="40" r="10" fill={skin} />
            {/* Eyes line looking down */}
            <line x1="118" y1="42" x2="105" y2="70" stroke={goldLight} strokeWidth="1" strokeDasharray="2 2" opacity="0.6" />
            {/* Body */}
            <path d="M112 53 L108 115 L132 115 L128 53 Z" fill={cloth} stroke={clothShadow} strokeWidth="1.5" />
            {/* Hands folded right over left on chest */}
            <path d="M112 56 Q100 68 114 74 L126 74 Q140 68 128 56" fill="none" stroke={skin} strokeWidth="3.5" />
            <rect x="113" y="70" width="14" height="7" rx="3.5" fill={skin} stroke={skinShadow} strokeWidth="1" />
            {/* Legs */}
            <line x1="114" y1="115" x2="114" y2="135" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
            <line x1="126" y1="115" x2="126" y2="135" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
            <text x="120" y="22" fill={goldLight} fontSize="11" fontWeight="bold" textAnchor="middle">القيام وقراءة الفاتحة</text>
            <text x="120" y="150" fill="#94A3B8" fontSize="10" textAnchor="middle">وضع اليد اليمنى على اليسرى على الصدر</text>
          </svg>
        );

      case 3: // Ruku' (Bowing)
        return (
          <svg viewBox="0 0 240 160" className={className} xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="160" rx="16" fill="#0F172A" />
            <circle cx="120" cy="80" r="55" fill="#1E293B" opacity="0.7" />
            {/* Horizontal Flat Back */}
            <line x1="85" y1="68" x2="155" y2="68" stroke={gold} strokeWidth="2" strokeDasharray="3 3" opacity="0.5" />
            {/* Torso horizontal */}
            <path d="M85 70 L155 70 L150 82 L85 82 Z" fill={cloth} />
            {/* Head aligned with spine */}
            <circle cx="75" cy="74" r="10" fill={skin} />
            {/* Legs straight */}
            <line x1="150" y1="75" x2="150" y2="132" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
            <line x1="140" y1="75" x2="140" y2="132" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
            {/* Arms reaching knees gripping firmly */}
            <line x1="88" y1="72" x2="138" y2="102" stroke={skin} strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="138" cy="102" r="5" fill={skinShadow} />
            <text x="120" y="25" fill={goldLight} fontSize="11" fontWeight="bold" textAnchor="middle">سُبْحَانَ رَبِّيَ الْعَظِيمِ (٣ مرات)</text>
            <text x="120" y="150" fill="#94A3B8" fontSize="10" textAnchor="middle">استواء الظهر والتمكن من الركبتين</text>
          </svg>
        );

      case 4: // I'tidal (Standing from Ruku)
        return (
          <svg viewBox="0 0 240 160" className={className} xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="160" rx="16" fill="#0F172A" />
            <circle cx="120" cy="80" r="55" fill="#1E293B" opacity="0.7" />
            {/* Upright and tranquil */}
            <circle cx="120" cy="40" r="10" fill={skin} />
            <path d="M112 53 L110 115 L130 115 L128 53 Z" fill={cloth} stroke={clothShadow} strokeWidth="1.5" />
            {/* Arms at sides tranquil */}
            <line x1="112" y1="56" x2="108" y2="92" stroke={skin} strokeWidth="3" strokeLinecap="round" />
            <line x1="128" y1="56" x2="132" y2="92" stroke={skin} strokeWidth="3" strokeLinecap="round" />
            {/* Legs */}
            <line x1="114" y1="115" x2="114" y2="135" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
            <line x1="126" y1="115" x2="126" y2="135" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
            <text x="120" y="20" fill={goldLight} fontSize="10" fontWeight="bold" textAnchor="middle">سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ</text>
            <text x="120" y="32" fill="#99F6E4" fontSize="10" textAnchor="middle">رَبَّنَا وَلَكَ الْحَمْدُ</text>
            <text x="120" y="150" fill="#94A3B8" fontSize="10" textAnchor="middle">الاعتدال التام والطمأنينة</text>
          </svg>
        );

      case 5: // Sujud (Prostration on 7 Limbs)
        return (
          <svg viewBox="0 0 240 160" className={className} xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="160" rx="16" fill="#0F172A" />
            <circle cx="120" cy="80" r="55" fill="#1E293B" opacity="0.7" />
            {/* Ground Line */}
            <line x1="30" y1="125" x2="210" y2="125" stroke="#475569" strokeWidth="2" />
            {/* Forehead and nose touching ground */}
            <circle cx="68" cy="116" r="9" fill={skin} />
            <path d="M62 125 L74 125" stroke={gold} strokeWidth="3" />
            {/* Palms flat on ground beside head */}
            <rect x="80" y="122" width="12" height="4" rx="2" fill={skin} stroke={skinShadow} strokeWidth="1" />
            {/* Forearm raised off ground */}
            <path d="M78 92 L86 122" stroke={skin} strokeWidth="3.5" strokeLinecap="round" />
            {/* Back raised in arch */}
            <path d="M74 110 Q95 78 135 88 Q155 92 165 110" fill="none" stroke={cloth} strokeWidth="12" strokeLinecap="round" />
            {/* Knees on ground */}
            <circle cx="150" cy="122" r="5" fill={skin} />
            {/* Feet with toes curled forward */}
            <path d="M165 110 L185 118 L185 125" stroke={skin} strokeWidth="3.5" strokeLinecap="round" fill="none" />
            <text x="120" y="24" fill={goldLight} fontSize="11" fontWeight="bold" textAnchor="middle">سُبْحَانَ رَبِّيَ الأَعْلَى (٣ مرات)</text>
            <text x="120" y="148" fill="#94A3B8" fontSize="10" textAnchor="middle">السجود على ٧ أعظم مع رفع الذراعين</text>
          </svg>
        );

      case 6: // Jalsah between Sujuds
        return (
          <svg viewBox="0 0 240 160" className={className} xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="160" rx="16" fill="#0F172A" />
            <circle cx="120" cy="80" r="55" fill="#1E293B" opacity="0.7" />
            {/* Head upright */}
            <circle cx="115" cy="52" r="10" fill={skin} />
            {/* Torso upright */}
            <path d="M106 65 L104 112 L128 112 L126 65 Z" fill={cloth} stroke={clothShadow} strokeWidth="1.5" />
            {/* Hands on knees */}
            <path d="M106 72 L96 98 L112 105" stroke={skin} strokeWidth="3" strokeLinecap="round" fill="none" />
            <ellipse cx="112" cy="105" rx="5" ry="3" fill={skin} />
            {/* Folded legs sitting on left foot, right upright */}
            <path d="M104 112 L85 124 L145 124" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
            <text x="120" y="25" fill={goldLight} fontSize="11" fontWeight="bold" textAnchor="middle">رَبِّ اغْفِرْ لِي، رَبِّ اغْفِرْ لِي</text>
            <text x="120" y="148" fill="#94A3B8" fontSize="10" textAnchor="middle">افتراش الرجل اليسرى ونصب اليمنى</text>
          </svg>
        );

      case 7: // Second Sujud
        return (
          <svg viewBox="0 0 240 160" className={className} xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="160" rx="16" fill="#0F172A" />
            <circle cx="120" cy="80" r="55" fill="#1E293B" opacity="0.7" />
            <line x1="30" y1="125" x2="210" y2="125" stroke="#475569" strokeWidth="2" />
            <circle cx="68" cy="116" r="9" fill={skin} />
            <rect x="80" y="122" width="12" height="4" rx="2" fill={skin} />
            <path d="M78 92 L86 122" stroke={skin} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M74 110 Q95 78 135 88 Q155 92 165 110" fill="none" stroke={cloth} strokeWidth="12" strokeLinecap="round" />
            <circle cx="150" cy="122" r="5" fill={skin} />
            <path d="M165 110 L185 118 L185 125" stroke={skin} strokeWidth="3.5" strokeLinecap="round" fill="none" />
            <text x="120" y="24" fill={goldLight} fontSize="11" fontWeight="bold" textAnchor="middle">السجدة الثانية كالاولى تماماً</text>
            <text x="120" y="148" fill="#94A3B8" fontSize="10" textAnchor="middle">ثم التكبير والقيام للركعة التالية</text>
          </svg>
        );

      case 8: // Tashahhud & Tasleem
      default:
        return (
          <svg viewBox="0 0 240 160" className={className} xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="160" rx="16" fill="#0F172A" />
            <circle cx="120" cy="80" r="55" fill="#1E293B" opacity="0.7" />
            {/* Sitting for Tashahhud */}
            <circle cx="115" cy="50" r="10" fill={skin} />
            <path d="M106 63 L104 112 L128 112 L126 63 Z" fill={cloth} stroke={clothShadow} strokeWidth="1.5" />
            {/* Hand with index finger pointing forward/upward in Tashahhud */}
            <path d="M106 70 L98 96 L118 96" stroke={skin} strokeWidth="3" fill="none" />
            <line x1="118" y1="96" x2="132" y2="88" stroke={goldLight} strokeWidth="3" strokeLinecap="round" />
            {/* Turning head arrow for Tasleem */}
            <path d="M125 45 Q140 42 145 52" stroke={waterBlue} strokeWidth="2.5" fill="none" strokeLinecap="round" markerEnd="url(#arrow)" />
            <text x="120" y="20" fill={goldLight} fontSize="11" fontWeight="bold" textAnchor="middle">التشهد والإشارة بالسبابة</text>
            <text x="120" y="34" fill="#99F6E4" fontSize="10" textAnchor="middle">السلام عليكم ورحمة الله (يميناً وشمالاً)</text>
            <text x="120" y="150" fill="#94A3B8" fontSize="10" textAnchor="middle">التسليم عن اليمين ثم عن اليسار ختاماً</text>
          </svg>
        );
    }
  }

  // 3. DAILY MANNERS & PRACTICES
  if (guideId === 'guide-manners') {
    switch (step) {
      case 1: // Waking up & Miswak
        return (
          <svg viewBox="0 0 240 160" className={className} xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="160" rx="16" fill="#064E3B" />
            {/* Sunrise */}
            <path d="M70 120 A50 50 0 0 1 170 120 Z" fill={gold} opacity="0.3" />
            <line x1="50" y1="120" x2="190" y2="120" stroke={gold} strokeWidth="2" opacity="0.5" />
            {/* Miswak stick */}
            <rect x="90" y="60" width="60" height="10" rx="4" fill="#B45309" stroke="#78350F" strokeWidth="1.5" transform="rotate(-25 120 65)" />
            {/* Bristles */}
            <rect x="74" y="52" width="16" height="10" rx="2" fill="#FDE68A" transform="rotate(-25 82 57)" />
            {/* Sparkles */}
            <circle cx="70" cy="42" r="3" fill="#FEF08A" />
            <circle cx="150" cy="50" r="3.5" fill="#FEF08A" />
            <text x="120" y="142" fill="#FEF08A" fontSize="11" textAnchor="middle" fontWeight="bold">الاستيقاظ والسواك وحمد الله</text>
          </svg>
        );

      case 2: // Clothing
        return (
          <svg viewBox="0 0 240 160" className={className} xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="160" rx="16" fill="#064E3B" />
            {/* Thobe / Clean garment */}
            <path d="M95 40 L120 50 L145 40 L165 65 L150 72 L140 60 L140 125 L100 125 L100 60 L90 72 L75 65 Z" fill={cloth} stroke={gold} strokeWidth="1.5" />
            {/* Green glowing right sleeve indicator */}
            <path d="M140 60 L150 72 L165 65 L145 40" stroke={goldLight} strokeWidth="3" fill="none" />
            <text x="120" y="142" fill="#FEF08A" fontSize="11" textAnchor="middle" fontWeight="bold">الابتداء باليمين في اللباس والانتعال</text>
          </svg>
        );

      case 3: // Eating & Drinking
        return (
          <svg viewBox="0 0 240 160" className={className} xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="160" rx="16" fill="#064E3B" />
            {/* Plate with dates */}
            <ellipse cx="120" cy="90" rx="45" ry="18" fill="#F1F5F9" stroke={gold} strokeWidth="2" />
            <ellipse cx="110" cy="88" rx="8" ry="6" fill="#78350F" />
            <ellipse cx="125" cy="86" rx="8" ry="6" fill="#78350F" />
            <ellipse cx="118" cy="93" rx="8" ry="6" fill="#78350F" />
            {/* Water glass */}
            <path d="M165 65 L175 65 L172 88 L167 88 Z" fill={waterLight} stroke={waterBlue} strokeWidth="1.5" />
            <text x="120" y="42" fill={goldLight} fontSize="12" fontWeight="bold" textAnchor="middle">بِسْمِ اللَّهِ</text>
            <text x="120" y="142" fill="#FEF08A" fontSize="11" textAnchor="middle" fontWeight="bold">الأكل باليمين ومما يليك والجلوس عند الشرب</text>
          </svg>
        );

      case 4: // Greeting
        return (
          <svg viewBox="0 0 240 160" className={className} xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="160" rx="16" fill="#064E3B" />
            {/* Two hands shaking */}
            <path d="M60 85 L95 80 L115 95 L105 105 L85 92 L60 98 Z" fill={skin} stroke={skinShadow} strokeWidth="1.5" />
            <path d="M180 85 L145 80 L125 95 L135 105 L155 92 L180 98 Z" fill={skin} stroke={skinShadow} strokeWidth="1.5" />
            <ellipse cx="120" cy="88" rx="18" ry="12" fill={gold} opacity="0.3" />
            <text x="120" y="45" fill={goldLight} fontSize="13" fontWeight="bold" textAnchor="middle">السَّلَامُ عَلَيْكُمْ</text>
            <text x="120" y="142" fill="#FEF08A" fontSize="11" textAnchor="middle" fontWeight="bold">إفشاء السلام والمصافحة بطلاقة وجه</text>
          </svg>
        );

      case 5: // Speech
        return (
          <svg viewBox="0 0 240 160" className={className} xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="160" rx="16" fill="#064E3B" />
            {/* Shield and speech bubble */}
            <path d="M120 35 Q155 35 155 70 Q155 95 120 115 Q85 95 85 70 Q85 35 120 35 Z" fill="#042F24" stroke={gold} strokeWidth="2" />
            <text x="120" y="68" fill={goldLight} fontSize="12" fontWeight="bold" textAnchor="middle">قُلْ خَيْراً</text>
            <text x="120" y="86" fill="#99F6E4" fontSize="11" textAnchor="middle">أَوْ لِيَصْمُتْ</text>
            <text x="120" y="142" fill="#FEF08A" fontSize="11" textAnchor="middle" fontWeight="bold">القول الطيب وحفظ اللسان عن الغيبة</text>
          </svg>
        );

      case 6: // Visiting Sick & Neighbors
      default:
        return (
          <svg viewBox="0 0 240 160" className={className} xmlns="http://www.w3.org/2000/svg">
            <rect width="240" height="160" rx="16" fill="#064E3B" />
            {/* Olive / Mercy Branch and Heart */}
            <path d="M120 40 C105 25 80 32 80 55 C80 82 120 105 120 105 C120 105 160 82 160 55 C160 32 135 25 120 40 Z" fill={gold} opacity="0.3" stroke={goldLight} strokeWidth="1.5" />
            <path d="M95 95 Q120 65 145 95" stroke="#99F6E4" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <circle cx="105" cy="80" r="3" fill="#99F6E4" />
            <circle cx="135" cy="80" r="3" fill="#99F6E4" />
            <text x="120" y="142" fill="#FEF08A" fontSize="11" textAnchor="middle" fontWeight="bold">عيادة المريض وتفقد الجار والإحسان إليه</text>
          </svg>
        );
    }
  }

  return (
    <div className={`rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-xs text-gray-400 ${className}`}>
      Illustration {step}
    </div>
  );
};

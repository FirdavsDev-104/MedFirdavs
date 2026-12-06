/* ==========================================================================
   MedFirdavs International Hospital — Core Data & localStorage Store
   Includes 15 Departments, 16 Doctors, Testimonials, Demo Patients & Bookings
   ========================================================================== */

window.MED_TIME_SLOTS = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'
];

window.DEFAULT_DEPARTMENTS = [
  {
    id: 'cardiology',
    image: 'images/dept-cardiology.svg',
    hours: 'Mon–Sat • 08:00–19:00',
    treatments: ['ECG & Holter Monitoring', 'Echocardiography', 'Coronary Angiography', 'Hypertension Management'],
    names: {
      en: 'Cardiology', uz: 'Kardiologiya', ru: 'Кардиология', tr: 'Kardiyoloji', ar: 'أمراض القلب',
      de: 'Kardiologie', fr: 'Cardiologie', es: 'Cardiología', zh: '心血管内科', ko: '심장내과', ja: '循環器内科'
    },
    descriptions: {
      en: 'Comprehensive heart diagnostics, arrhythmia care, preventive cardiology, and interventional cardiac procedures.',
      uz: 'Yurak kasalliklarini aniq tashxislash, aritmiyani davolash va profilaktik kardiologiya xizmatlari.',
      ru: 'Комплексная диагностика сердца, лечение аритмий, профилактическая и интервенционная кардиология.',
      tr: 'Kapsamlı kalp tanısı, aritmi tedavisi, koruyucu kardiyoloji ve girişimsel kalp işlemleri.',
      ar: 'تشخيص شامل لأمراض القلب، علاج اضطراب النظم، والوقاية القلبية والتدخلات التخصصية.',
      de: 'Umfassende Herzdiagnostik, Rhythmustherapie, Präventiv- und interventionelle Kardiologie.',
      fr: 'Diagnostics cardiaques complets, prise en charge des arythmies et cardiologie préventive.',
      es: 'Diagnóstico cardíaco integral, manejo de arritmias y cardiología preventiva e intervencionista.',
      zh: '提供全面心脏诊断、心律失常诊疗、预防心脏病学及微创介入治疗。',
      ko: '종합 심장 진단, 부정맥 치료, 예방 심장학 및 중재 시술을 제공합니다.',
      ja: '包括的な心臓診断、不整脈治療、予防循環器およびカテーテル治療を行います。'
    }
  },
  {
    id: 'neurology',
    image: 'images/dept-neurology.svg',
    hours: 'Mon–Sat • 08:30–18:30',
    treatments: ['EEG & EMG Testing', 'Stroke Prevention', 'Migraine Therapy', 'Epilepsy Clinic'],
    names: {
      en: 'Neurology', uz: 'Nevrologiya', ru: 'Неврология', tr: 'Nöroloji', ar: 'طب الأعصاب',
      de: 'Neurologie', fr: 'Neurologie', es: 'Neurología', zh: '神经内科', ko: '신경과', ja: '脳神経内科'
    },
    descriptions: {
      en: 'Specialized evaluation and treatment for stroke, migraines, epilepsy, neuropathy, and movement disorders.',
      uz: 'Insult, migren, epilepsiya, neyropatiya va asab tizimi kasalliklarini zamonaviy davolash.',
      ru: 'Специализированное лечение инсульта, мигрени, эпилепсии, нейропатий и нарушений движения.',
      tr: 'İnme, migren, epilepsi, nöropati ve hareket bozuklukları için uzman tanı ve tedavi.',
      ar: 'تقييم وعلاج متخصص للسكتات الدماغية والصداع النصفي والصرع واضطرابات الأعصاب.',
      de: 'Spezialisierte Behandlung von Schlaganfall, Migräne, Epilepsie und Nervenerkrankungen.',
      fr: 'Évaluation et traitement des AVC, migraines, épilepsies et neuropathies.',
      es: 'Evaluación y tratamiento de accidentes cerebrovasculares, migrañas, epilepsia y neuropatías.',
      zh: '专注脑卒中、偏头痛、癫痫、周围神经病变及运动障碍的专科诊疗。',
      ko: '뇌졸중, 편두통, 뇌전증, 신경병증 및 운동 장애에 대한 전문 진료를 제공합니다.',
      ja: '脳卒中、片頭痛、てんかん、神経障害の専門的な診断と治療を行います。'
    }
  },
  {
    id: 'pediatrics',
    image: 'images/dept-pediatrics.svg',
    hours: 'Mon–Sun • 08:00–20:00',
    treatments: ['Child Wellness Checkups', 'Immunizations', 'Pediatric Respiratory Care', 'Growth & Nutrition'],
    names: {
      en: 'Pediatrics', uz: 'Pediatriya', ru: 'Педиатрия', tr: 'Pediatri', ar: 'طب الأطفال',
      de: 'Pädiatrie', fr: 'Pédiatrie', es: 'Pediatría', zh: '儿科', ko: '소아청소년과', ja: '小児科'
    },
    descriptions: {
      en: 'Gentle, family-centered healthcare for newborns, infants, children, and adolescents.',
      uz: 'Yangi tug‘ilgan chaqaloqlar, bolalar va o‘smirlar uchun mehrli va xavfsiz tibbiy parvarish.',
      ru: 'Заботливая педиатрическая помощь для новорождённых, детей и подростков.',
      tr: 'Yenidoğan, bebek, çocuk ve ergenler için aile odaklı şefkatli sağlık hizmeti.',
      ar: 'رعاية صحية لطيفة ومتمحورة حول الأسرة للرضع والأطفال والمراهقين.',
      de: 'Einfühlsame medizinische Versorgung für Säuglinge, Kinder und Jugendliche.',
      fr: 'Soins bienveillants centrés sur la famille pour nourrissons, enfants et adolescents.',
      es: 'Atención cálida y familiar para recién nacidos, niños y adolescentes.',
      zh: '为新生儿、婴幼儿、儿童及青少年提供温和且以家庭为中心的医疗照护。',
      ko: '신생아부터 청소년까지 가족 중심의 세심한 소아 진료를 제공합니다.',
      ja: '新生児から思春期まで、ご家族に寄り添う優しい小児医療を提供します。'
    }
  },
  {
    id: 'dermatology',
    image: 'images/dept-dermatology.svg',
    hours: 'Mon–Sat • 09:00–18:00',
    treatments: ['Digital Dermoscopy', 'Eczema & Psoriasis Care', 'Acne Treatment', 'Allergy Patch Testing'],
    names: {
      en: 'Dermatology', uz: 'Dermatologiya', ru: 'Дерматология', tr: 'Dermatoloji', ar: 'الأمراض الجلدية',
      de: 'Dermatologie', fr: 'Dermatologie', es: 'Dermatología', zh: '皮肤科', ko: '피부과', ja: '皮膚科'
    },
    descriptions: {
      en: 'Clinical and preventive skin, hair, and nail care with digital mole mapping and allergy diagnostics.',
      uz: 'Teri, soch va tirnoq kasalliklarini raqamli dermatoskopiya yordamida tashxislash va davolash.',
      ru: 'Клиническая диагностика и лечение заболеваний кожи, волос и ногтей с цифровой дерматоскопией.',
      tr: 'Dijital ben haritalama ve alerji testleriyle klinik cilt, saç ve tırnak bakımı.',
      ar: 'رعاية سريرية للجلد والشعر والأظافر مع فحص الشامات الرقمي وتشخيص الحساسية.',
      de: 'Klinische Haut-, Haar- und Nagelmedizin inklusive digitaler Muttermalkontrolle.',
      fr: 'Soins cliniques de la peau, des cheveux et des ongles avec dermatoscopie numérique.',
      es: 'Cuidado clínico de piel, cabello y uñas con dermatoscopia digital.',
      zh: '提供皮肤、毛发和指甲疾病的临床诊疗、数字皮肤镜检查及过敏原检测。',
      ko: '디지털 피부확대경 및 알레르기 검사를 통한 피부·모발·손발톱 전문 진료를 제공합니다.',
      ja: 'デジタルダーモスコピーやアレルギー検査を含む皮膚・毛髪・爪の専門診療を行います。'
    }
  },
  {
    id: 'dentistry',
    image: 'images/dept-dentistry.svg',
    hours: 'Mon–Sat • 09:00–19:00',
    treatments: ['3D Dental Imaging', 'Implantology', 'Endodontics', 'Pediatric & Preventive Dentistry'],
    names: {
      en: 'Dentistry', uz: 'Stomatologiya', ru: 'Стоматология', tr: 'Diş Hekimliği', ar: 'طب الأسنان',
      de: 'Zahnmedizin', fr: 'Dentisterie', es: 'Odontología', zh: '口腔科', ko: '치과', ja: '歯科'
    },
    descriptions: {
      en: 'Pain-free restorative dentistry, orthodontics, dental implants, and digital oral diagnostics.',
      uz: 'Og‘riqsiz tish davolash, implantologiya, ortodontiya va 3D raqamli diagnostika.',
      ru: 'Безболезненное лечение зубов, имплантология, ортодонтия и 3D-диагностика.',
      tr: 'Ağrısız restoratif diş tedavisi, ortodonti, implant ve dijital ağız sağlığı.',
      ar: 'علاج أسنان بدون ألم، زراعة الأسنان، تقويم الأسنان والتصوير ثلاثي الأبعاد.',
      de: 'Schmerzfreie Zahnheilkunde, Implantologie, Kieferorthopädie und 3D-Diagnostik.',
      fr: 'Soins dentaires sans douleur, implantologie, orthodontie et imagerie 3D.',
      es: 'Odontología restauradora sin dolor, implantes dentales, ortodoncia y diagnóstico 3D.',
      zh: '提供无痛口腔修复、种植牙、正畸矫正及三维口腔影像诊断。',
      ko: '무통 보존 치료, 임플란트, 교정 및 3D 구강 정밀 진단을 제공합니다.',
      ja: '痛みに配慮した一般歯科、インプラント、矯正歯科、3D画像診断を行います。'
    }
  },
  {
    id: 'ophthalmology',
    image: 'images/dept-ophthalmology.svg',
    hours: 'Mon–Sat • 08:30–18:00',
    treatments: ['OCT Retinal Scan', 'Cataract Microsurgery', 'Glaucoma Screening', 'Refractive Care'],
    names: {
      en: 'Ophthalmology', uz: 'Oftalmologiya', ru: 'Офтальмология', tr: 'Göz Hastalıkları', ar: 'طب العيون',
      de: 'Augenheilkunde', fr: 'Ophtalmologie', es: 'Oftalmología', zh: '眼科', ko: '안과', ja: '眼科'
    },
    descriptions: {
      en: 'Advanced eye care including OCT retinal imaging, cataract microsurgery, and glaucoma management.',
      uz: 'Ko‘z to‘r pardasi OCT tekshiruvi, katarakta mikrojarrohligi va glaukoma nazorati.',
      ru: 'Современная офтальмология: ОКТ сетчатки, микрохирургия катаракты и лечение глаукомы.',
      tr: 'OCT retina görüntüleme, katarakt mikrocerrahisi ve glokom takibi dahil ileri göz bakımı.',
      ar: 'رعاية متقدمة للعيون تشمل تصوير الشبكية وجراحة الساد المجهرية وعلاج الجلوكوما.',
      de: 'Moderne Augenheilkunde mit OCT-Netzhautdiagnostik, Katarakt- und Glaukomtherapie.',
      fr: 'Soins oculaires avancés : OCT rétinien, chirurgie de la cataracte et suivi du glaucome.',
      es: 'Cuidado ocular avanzado con tomografía OCT, microcirugía de cataratas y glaucoma.',
      zh: '提供OCT视网膜扫描、白内障微创显微手术及青光眼规范化管理。',
      ko: 'OCT 망막 검사, 백내장 미세수술, 녹내장 관리 등 정밀 안과 진료를 제공합니다.',
      ja: 'OCT網膜検査、白内障マイクロサージェリー、緑内障管理を行います。'
    }
  },
  {
    id: 'orthopedics',
    image: 'images/dept-orthopedics.svg',
    hours: 'Mon–Sat • 08:30–18:30',
    treatments: ['Arthroscopic Surgery', 'Joint Replacement', 'Spine Rehabilitation', 'Sports Medicine'],
    names: {
      en: 'Orthopedics', uz: 'Ortopediya', ru: 'Ортопедия', tr: 'Ortopedi', ar: 'جراحة العظام',
      de: 'Orthopädie', fr: 'Orthopédie', es: 'Ortopedia', zh: '骨科', ko: '정형외과', ja: '整形外科'
    },
    descriptions: {
      en: 'Restorative bone, joint, and spine care combining sports medicine, arthroscopy, and physical rehabilitation.',
      uz: 'Bo‘g‘imlar, suyaklar va umurtqa pog‘onasi kasalliklarini artroskopiya va reabilitatsiya bilan davolash.',
      ru: 'Восстановительное лечение суставов, костей и позвоночника: артроскопия и реабилитация.',
      tr: 'Spor hekimliği, artroskopi ve fiziksel rehabilitasyonu birleştiren kemik ve eklem bakımı.',
      ar: 'رعاية العظام والمفاصل والعمود الفقري بالجمع بين الطب الرياضي والمناظير والتأهيل.',
      de: 'Behandlung von Knochen, Gelenken und Wirbelsäule inklusive Sportmedizin und Arthroskopie.',
      fr: 'Soins des os, articulations et rachis associant arthroscopie et rééducation.',
      es: 'Cuidado integral de huesos, articulaciones y columna con artroscopia y rehabilitación.',
      zh: '融合运动医学、关节镜微创手术与康复训练，专注骨骼、关节及脊柱诊疗。',
      ko: '스포츠 의학, 관절내시경, 척추 재활을 결합한 뼈·관절 전문 진료를 제공합니다.',
      ja: 'スポーツ医学、関節鏡手術、脊椎リハビリを組み合わせた骨・関節診療を行います。'
    }
  },
  {
    id: 'gynecology',
    image: 'images/dept-gynecology.svg',
    hours: 'Mon–Sat • 08:30–18:30',
    treatments: ['Prenatal Screening', '4D Ultrasound', 'Minimally Invasive Care', 'Women Wellness Exams'],
    names: {
      en: 'Gynecology', uz: 'Ginekologiya', ru: 'Гинекология', tr: 'Jinekoloji', ar: 'أمراض النساء',
      de: 'Gynäkologie', fr: 'Gynécologie', es: 'Ginecología', zh: '妇产科', ko: '산부인과', ja: '産婦人科'
    },
    descriptions: {
      en: 'Dedicated women’s health, prenatal diagnostics, reproductive wellness, and gentle minimally invasive care.',
      uz: 'Ayollar salomatligi, homiladorlik kuzatuvi, 4D UTT va zamonaviy ginekologik parvarish.',
      ru: 'Женское здоровье, пренатальная диагностика, УЗИ 4D и щадящие методы лечения.',
      tr: 'Kadın sağlığı, doğum öncesi tanı, 4D ultrason ve minimal invaziv bakım.',
      ar: 'صحة المرأة الشاملة، متابعة الحمل، الموجات فوق الصوتية رباعية الأبعاد والرعاية اللطيفة.',
      de: 'Frauengesundheit, Pränataldiagnostik, 4D-Ultraschall und schonende Therapien.',
      fr: 'Santé de la femme, suivi prénatal, échographie 4D et soins mini-invasifs.',
      es: 'Salud femenina integral, diagnóstico prenatal, ecografía 4D y atención mínimamente invasiva.',
      zh: '提供女性全周期健康管理、产前筛查、四维超声及微创妇科诊疗。',
      ko: '여성 건강, 산전 진단, 4D 초음파 및 최소 침습 부인과 진료를 제공합니다.',
      ja: '女性の健康管理、出生前診断、4D超音波、低侵襲婦人科治療を行います。'
    }
  },
  {
    id: 'oncology',
    image: 'images/dept-oncology.svg',
    hours: 'Mon–Fri • 08:30–17:30',
    treatments: ['Multidisciplinary Tumor Board', 'Targeted Therapy', 'Early Cancer Screening', 'Palliative Support'],
    names: {
      en: 'Oncology', uz: 'Onkologiya', ru: 'Онкология', tr: 'Onkoloji', ar: 'طب الأورام',
      de: 'Onkologie', fr: 'Oncologie', es: 'Oncología', zh: '肿瘤科', ko: '종양내과', ja: '腫瘍内科'
    },
    descriptions: {
      en: 'Evidence-based cancer screening, molecular diagnostics, targeted therapies, and multidisciplinary care.',
      uz: 'Erta onkologik skrining, molekulyar diagnostika va ko‘p tarmoqli davolash konsiliumi.',
      ru: 'Ранняя диагностика, молекулярный профиль опухолей, таргетная терапия и онкоконсилиум.',
      tr: 'Erken kanser taraması, moleküler tanı, hedefe yönelik tedaviler ve çok disiplinli konsey.',
      ar: 'فحص مبكر للأورام، تشخيص جزيئي، علاجات موجهة ورعاية طبية متعددة التخصصات.',
      de: 'Krebsvorsorge, molekulare Diagnostik, zielgerichtete Therapien und Tumorboards.',
      fr: 'Dépistage précoce, diagnostic moléculaire, thérapies ciblées et réunions pluridisciplinaires.',
      es: 'Detección temprana, diagnóstico molecular, terapias dirigidas y comité multidisciplinario.',
      zh: '提供早期肿瘤筛查、分子病理诊断、精准靶向治疗及多学科联合会诊。',
      ko: '조기 암 검진, 분자 진단, 표적 치료 및 다학제 협진 프로그램을 운영합니다.',
      ja: 'がんの早期スクリーニング、分子診断、分子標的治療、多職種チーム医療を提供します。'
    }
  },
  {
    id: 'surgery',
    image: 'images/dept-surgery.svg',
    hours: 'Mon–Sat • 08:00–19:00',
    treatments: ['Laparoscopic Surgery', 'Robotic Procedures', 'Hernia & Gallbladder Repair', 'Post-Op Recovery'],
    names: {
      en: 'Surgery', uz: 'Jarrohlik', ru: 'Хирургия', tr: 'Genel Cerrahi', ar: 'الجراحة العامة',
      de: 'Chirurgie', fr: 'Chirurgie', es: 'Cirugía', zh: '外科', ko: '외과', ja: '外科'
    },
    descriptions: {
      en: 'Minimally invasive laparoscopic and robotic-assisted procedures focused on faster, safer recovery.',
      uz: 'Tez va xavfsiz tiklanishga yo‘naltirilgan kam invaziv laparoskopik va robotik jarrohlik.',
      ru: 'Малоинвазивная лапароскопическая и роботизированная хирургия с быстрым восстановлением.',
      tr: 'Daha hızlı ve güvenli iyileşme odaklı laparoskopik ve robotik cerrahi işlemler.',
      ar: 'جراحات طفيفة التوغل بالمنظار والروبوت لضمان تعافٍ أسرع وأكثر أماناً.',
      de: 'Minimalinvasive laparoskopische und robotergestützte Chirurgie für schnelle Genesung.',
      fr: 'Chirurgie laparoscopique et robotique mini-invasive pour une récupération rapide.',
      es: 'Cirugía laparoscópica y robótica mínimamente invasiva enfocada en una recuperación segura.',
      zh: '开展微创腹腔镜及机器人辅助手术，助力患者更安全、更快速地康复。',
      ko: '빠르고 안전한 회복을 위한 최소 침습 복강경 및 로봇 수술을 시행합니다.',
      ja: 'より早く安全な回復を目指した腹腔鏡下手術・ロボット支援手術を行います。'
    }
  },
  {
    id: 'emergency',
    image: 'images/dept-emergency.svg',
    hours: '24/7 • Open Always',
    treatments: ['24/7 Trauma Care', 'Cardiac Resuscitation', 'Ambulance Dispatch', 'Rapid Triage'],
    names: {
      en: 'Emergency Medicine', uz: 'Shoshilinch tibbiy yordam', ru: 'Неотложная медицина', tr: 'Acil Tıp', ar: 'طب الطوارئ',
      de: 'Notfallmedizin', fr: "Médecine d'urgence", es: 'Medicina de Emergencias', zh: '急诊医学科', ko: '응급의학과', ja: '救急科'
    },
    descriptions: {
      en: 'Round-the-clock rapid triage, trauma stabilization, and critical care response teams.',
      uz: 'Tun-u kun tezkor triaj, travmalarni barqarorlashtirish va shoshilinch reanimatsiya xizmati.',
      ru: 'Круглосуточная экстренная сортировка, помощь при травмах и интенсивная терапия.',
      tr: '7/24 hızlı triyaj, travma stabilizasyonu ve kritik bakım müdahale ekipleri.',
      ar: 'فرز طبي سريع على مدار الساعة، استقرار حالات الإصابات وفريق عناية حرجة متكامل.',
      de: 'Rund-um-die-Uhr-Triage, Traumaversorgung und akute Intensivmedizin.',
      fr: 'Tri rapide 24h/24, prise en charge des traumatismes et réanimation d’urgence.',
      es: 'Triaje rápido 24/7, estabilización de trauma y equipos de cuidados críticos.',
      zh: '全天候24小时快速分诊、创伤救治与危重症抢救响应。',
      ko: '24시간 신속 트리아지, 외상 안정화 및 중환자 응급 처치를 제공합니다.',
      ja: '24時間365日の迅速トリアージ、外傷初期治療、救命救急対応を行います。'
    }
  },
  {
    id: 'internal',
    image: 'images/dept-internal.svg',
    hours: 'Mon–Sat • 08:00–19:00',
    treatments: ['Comprehensive Checkups', 'Diabetes & Thyroid Care', 'Pulmonary Diagnostics', 'Chronic Disease Control'],
    names: {
      en: 'Internal Medicine', uz: 'Ichki kasalliklar', ru: 'Терапия (Внутренние болезни)', tr: 'Dahiliye (İç Hastalıkları)', ar: 'الطب الباطني',
      de: 'Innere Medizin', fr: 'Médecine Interne', es: 'Medicina Interna', zh: '内科', ko: '내과', ja: '総合内科'
    },
    descriptions: {
      en: 'Holistic adult medicine for metabolic, respiratory, gastrointestinal, and chronic conditions.',
      uz: 'Kattalar uchun metabolik, nafas olish va surunkali ichki kasalliklarni kompleks davolash.',
      ru: 'Комплексная терапия метаболических, дыхательных, ЖКТ и хронических заболеваний у взрослых.',
      tr: 'Metabolik, solunum, sindirim ve kronik rahatsızlıklar için bütüncül iç hastalıkları bakımı.',
      ar: 'طب باطني شامل للبالغين لأمراض التمثيل الغذائي والجهاز التنفسي والهضمي والمزمنة.',
      de: 'Ganzheitliche Erwachsenenmedizin für Stoffwechsel-, Atemwegs- und chronische Erkrankungen.',
      fr: 'Médecine adulte globale pour maladies métaboliques, respiratoires et chroniques.',
      es: 'Atención integral de adultos para enfermedades metabólicas, respiratorias y crónicas.',
      zh: '为成人提供代谢、呼吸、消化及慢性疾病的全面综合内科诊疗。',
      ko: '대사성, 호흡기, 소화기 및 만성 질환에 대한 포괄적 성인 내과 진료를 제공합니다.',
      ja: '代謝疾患、呼吸器・消化器疾患、慢性疾患に対する総合的な内科診療を行います。'
    }
  },
  {
    id: 'urology',
    image: 'images/dept-urology.svg',
    hours: 'Mon–Sat • 09:00–18:00',
    treatments: ['Kidney Stone Laser Care', 'Urodynamic Studies', 'Prostate Screening', 'Minimally Invasive Urology'],
    names: {
      en: 'Urology', uz: 'Urologiya', ru: 'Урология', tr: 'Üroloji', ar: 'جراحة المسالك البولية',
      de: 'Urologie', fr: 'Urologie', es: 'Urología', zh: '泌尿外科', ko: '비뇨의학과', ja: '泌尿器科'
    },
    descriptions: {
      en: 'Modern diagnostics and laser-assisted treatments for kidney, bladder, and urological health.',
      uz: 'Buyrak va siydik yo‘llari kasalliklarini zamonaviy lazer texnologiyalari bilan davolash.',
      ru: 'Современная диагностика и лазерное лечение заболеваний почек и мочевыводящих путей.',
      tr: 'Böbrek, mesane ve ürolojik sağlık için modern tanı ve lazer destekli tedaviler.',
      ar: 'تشخيص حديث وعلاج بالليزر لأمراض الكلى والمثانة والمسالك البولية.',
      de: 'Moderne Diagnostik und Lasertherapie für Nieren-, Blasen- und Prostataerkrankungen.',
      fr: 'Diagnostics modernes et traitements au laser des calculs rénaux et troubles urinaires.',
      es: 'Diagnóstico moderno y tratamiento láser para salud renal, vesical y urológica.',
      zh: '采用现代化检查及激光微创技术治疗肾结石、膀胱及泌尿系统疾病。',
      ko: '신장 결석 레이저 치료 및 비뇨기 질환의 현대적 진단·치료를 제공합니다.',
      ja: '腎結石のレーザー治療をはじめとする泌尿器疾患の先進医療を提供します。'
    }
  },
  {
    id: 'ent',
    image: 'images/dept-ent.svg',
    hours: 'Mon–Sat • 09:00–18:00',
    treatments: ['Endoscopic Sinus Care', 'Audiometry & Hearing Lab', 'Sleep Apnea Evaluation', 'Pediatric ENT'],
    names: {
      en: 'ENT', uz: 'LOR (Quloq-tomoq-burun)', ru: 'ЛОР (Оториноларингология)', tr: 'Kulak Burun Boğaz', ar: 'الأنف والأذن والحنجرة',
      de: 'HNO-Heilkunde', fr: 'ORL', es: 'Otorrinolaringología', zh: '耳鼻咽喉科', ko: '이비인후과', ja: '耳鼻咽喉科'
    },
    descriptions: {
      en: 'Endoscopic ear, nose, throat, sinus, and hearing diagnostics for adults and children.',
      uz: 'Kattalar va bolalar uchun quloq, burun va tomoq kasalliklarining endoskopik diagnostikasi.',
      ru: 'Эндоскопическая диагностика и лечение заболеваний уха, горла, носа и слуха.',
      tr: 'Yetişkinler ve çocuklar için endoskopik kulak, burun, boğaz ve işitme tanısı.',
      ar: 'تشخيص وعلاج أمراض الأذن والأنف والحنجرة والجيوب الأنفية بالمنظار للكبار والأطفال.',
      de: 'Endoskopische Hals-Nasen-Ohren-Heilkunde und Hördiagnostik für jedes Alter.',
      fr: 'Diagnostics endoscopiques ORL, des sinus et de l’audition pour adultes et enfants.',
      es: 'Diagnóstico endoscópico de oído, nariz, garganta y audición para todas las edades.',
      zh: '为成人及儿童提供内镜下耳、鼻、咽喉、鼻窦及听力专科诊疗。',
      ko: '성인 및 소아를 위한 내시경 이비인후과 및 정밀 청력 검사를 제공합니다.',
      ja: '成人・小児向けの耳・鼻・喉・副鼻腔の内視鏡診療と聴力検査を行います。'
    }
  },
  {
    id: 'radiology',
    image: 'images/dept-radiology.svg',
    hours: 'Mon–Sun • 07:30–21:00',
    treatments: ['3.0T MRI Scans', 'Low-Dose CT', 'Digital X-Ray & Mammography', 'Doppler Ultrasound'],
    names: {
      en: 'Radiology', uz: 'Radiologiya', ru: 'Радиология', tr: 'Radyoloji', ar: 'الأشعة التشخيصية',
      de: 'Radiologie', fr: 'Radiologie', es: 'Radiología', zh: '医学影像科', ko: '영상의학과', ja: '放射線科'
    },
    descriptions: {
      en: 'High-precision 3T MRI, low-dose CT, Doppler ultrasound, and rapid digital radiology reporting.',
      uz: '3T MRT, kam dozali KT, Doppler UTT va tezkor raqamli radiologik xulosalar.',
      ru: 'Высокоточная МРТ 3Т, низкодозная КТ, УЗИ с допплером и быстрые цифровые заключения.',
      tr: 'Yüksek hassasiyetli 3T MR, düşük doz BT, Doppler ultrason ve hızlı dijital raporlama.',
      ar: 'تصوير بالرنين المغناطيسي 3 تسلا، أشعة مقطعية منخفضة الجرعة وسونار دوبلر.',
      de: 'Hochpräzisions-3T-MRT, Niedrigdosis-CT, Doppler-Ultraschall und digitale Befundung.',
      fr: 'IRM 3T haute précision, scanner faible dose, écho-Doppler et comptes rendus rapides.',
      es: 'Resonancia 3T de alta precisión, TC de baja dosis y ecografía Doppler.',
      zh: '提供高精度3.0T核磁共振、低剂量CT、多普勒超声及快速数字化影像报告。',
      ko: '고해상도 3T MRI, 저선량 CT, 도플러 초음파 및 신속한 디지털 판독을 제공합니다.',
      ja: '高精度3T MRI、低線量CT、ドプラ超音波検査と迅速なデジタル読影を提供します。'
    }
  }
];

window.DEFAULT_DOCTORS = [
  {
    id: 'doc-1',
    name: 'Dr. Firdavs Karimov, MD, FESC',
    departmentId: 'cardiology',
    experienceYears: 18,
    image: 'images/doctor-1.svg',
    days: 'Mon, Tue, Thu, Sat',
    education: 'Tashkent Medical Academy • Charité Berlin Fellowship',
    languages: 'EN, UZ, RU, DE',
    specialty: {
      en: 'Senior Interventional Cardiologist', uz: 'Bosh interventsion kardiolog', ru: 'Ведущий интервенционный кардиолог',
      tr: 'Kıdemli Girişimsel Kardiyolog', ar: 'استشاري أول أمراض القلب التداخلية', de: 'Leitender Kardiologe',
      fr: 'Cardiologue interventionnel senior', es: 'Cardiólogo intervencionista sénior', zh: '高级介入心脏病专家',
      ko: '심장중재술 수석 전문의', ja: '循環器インターベンション上級専門医'
    },
    bio: {
      en: 'Specializes in complex coronary diagnostics, heart failure prevention, and personalized hypertension care.',
      uz: 'Murakkab yurak-qon tomir diagnostikasi va gipertoniyani individual davolash bo‘yicha yetakchi mutaxassis.',
      ru: 'Специализируется на комплексной диагностике коронарных артерий и профилактике сердечной недостаточности.',
      tr: 'Karmaşık koroner tanı ve kişiselleştirilmiş hipertansiyon tedavisinde uzmanlaşmıştır.',
      ar: 'متخصص في تشخيص الشرايين التاجية المعقدة والوقاية من قصور القلب وعلاج ضغط الدم.',
      de: 'Spezialisiert auf komplexe Koronardiagnostik und personalisierte Bluthochdrucktherapie.',
      fr: 'Spécialisé en diagnostic coronarien complexe et prise en charge de l’hypertension.',
      es: 'Especializado en diagnóstico coronario complejo y prevención de insuficiencia cardíaca.',
      zh: '专攻复杂冠脉诊断、心力衰竭预防及个性化高血压管理。',
      ko: '복합 관상동맥 진단 및 맞춤형 고혈압 치료 분야의 권위자입니다.',
      ja: '高度な冠動脈診断、心不全予防、個別化された高血圧治療を専門としています。'
    }
  },
  {
    id: 'doc-2',
    name: 'Dr. Elena Voronova, MD, PhD',
    departmentId: 'neurology',
    experienceYears: 15,
    image: 'images/doctor-2.svg',
    days: 'Mon, Wed, Fri',
    education: 'First Moscow State Medical University • Zurich Neuro Center',
    languages: 'EN, RU, DE',
    specialty: {
      en: 'Lead Neurologist & Stroke Specialist', uz: 'Yetakchi nevrolog va insult mutaxassisi', ru: 'Ведущий невролог-ангионевролог',
      tr: 'Baş Nörolog ve İnme Uzmanı', ar: 'استشارية طب الأعصاب والسكتات الدماغية', de: 'Chefärztin für Neurologie',
      fr: 'Neurologue chef de service', es: 'Neuróloga jefa especialista en ictus', zh: '神经内科主任医师',
      ko: '신경과 및 뇌졸중 전문의', ja: '脳神経内科・脳卒中主任専門医'
    },
    bio: {
      en: 'Focuses on cerebrovascular disease prevention, chronic migraine protocols, and neuro-rehabilitation.',
      uz: 'Miya qon aylanishi buzilishlarining oldini olish, surunkali migren va neyroreabilitatsiya bo‘yicha mutaxassis.',
      ru: 'Занимается профилактикой инсульта, лечением хронической мигрени и нейрореабилитацией.',
      tr: 'Serebrovasküler hastalıkların önlenmesi, kronik migren ve nöro-rehabilitasyon üzerine çalışır.',
      ar: 'تركز على الوقاية من السكتات الدماغية وعلاج الصداع النصفي المزمن وإعادة التأهيل العصبي.',
      de: 'Fokus auf Schlaganfallprävention, Migränetherapie und Neurorehabilitation.',
      fr: 'Spécialiste de la prévention des AVC, des migraines chroniques et de la neurorééducation.',
      es: 'Enfocada en prevención cerebrovascular, protocolos de migraña y neurorrehabilitación.',
      zh: '专注于脑血管疾病预防、慢性偏头痛规范诊疗及神经康复。',
      ko: '뇌혈관 질환 예방, 만성 편두통 프로토콜 및 신경 재활을 전문으로 합니다.',
      ja: '脳血管障害の予防、慢性片頭痛治療、神経リハビリテーションを専門としています。'
    }
  },
  {
    id: 'doc-3',
    name: 'Dr. Madina Azizova, MD',
    departmentId: 'pediatrics',
    experienceYears: 12,
    image: 'images/doctor-3.svg',
    days: 'Tue, Wed, Thu, Sat',
    education: 'Tashkent Pediatric Medical Institute • Istanbul Medipol',
    languages: 'EN, UZ, RU, TR',
    specialty: {
      en: 'Consultant Pediatrician', uz: 'Katta pediatr-konsultant', ru: 'Врач-педиатр высшей категории',
      tr: 'Uzman Pediatrist', ar: 'استشارية طب الأطفال', de: 'Fachärztin für Kinderheilkunde',
      fr: 'Pédiatre consultante', es: 'Pediatra consultora', zh: '儿科主任医师',
      ko: '소아청소년과 전문의', ja: '小児科コンサルタント医'
    },
    bio: {
      en: 'Dedicated to preventive child wellness, pediatric respiratory health, and family nutrition counseling.',
      uz: 'Bolalar salomatligi profilaktikasi, nafas yo‘llari parvarishi va ovqatlanish bo‘yicha maslahatchi.',
      ru: 'Специалист по профилактической педиатрии, здоровью дыхательных путей и детскому питанию.',
      tr: 'Koruyucu çocuk sağlığı, solunum yolu bakımı ve aile beslenme danışmanlığına adanmıştır.',
      ar: 'متخصصة في صحة الطفل الوقائية وصحة الجهاز التنفسي للأطفال والتغذية السليمة.',
      de: 'Engagiert in pädiatrischer Vorsorge, Atemwegsgesundheit und Ernährungsberatung.',
      fr: 'Dédiée au suivi préventif de l’enfant, à la santé respiratoire et à la nutrition.',
      es: 'Dedicada al bienestar infantil preventivo, salud respiratoria y nutrición familiar.',
      zh: '致力于儿童预防保健、小儿呼吸系统健康及家庭营养指导。',
      ko: '소아 예방 건강, 호흡기 질환 및 성장 영양 상담에 전념하고 있습니다.',
      ja: '小児の予防医療、呼吸器ケア、栄養相談に力を注いでいます。'
    }
  },
  {
    id: 'doc-4',
    name: 'Prof. Dr. Thomas Weber, MD',
    departmentId: 'surgery',
    experienceYears: 24,
    image: 'images/doctor-4.svg',
    days: 'Mon, Tue, Thu',
    education: 'LMU Munich • Heidelberg Surgical Hospital',
    languages: 'EN, DE, FR',
    specialty: {
      en: 'Chief of Minimally Invasive Surgery', uz: 'Kam invaziv jarrohlik bo‘limi boshlig‘i', ru: 'Руководитель центра малоинвазивной хирургии',
      tr: 'Minimal İnvaziv Cerrahi Şefi', ar: 'رئيس قسم الجراحة طفيفة التوغل', de: 'Chefarzt Minimalinvasive Chirurgie',
      fr: 'Chef de chirurgie mini-invasive', es: 'Jefe de Cirugía Mínimamente Invasiva', zh: '微创外科主任教授',
      ko: '최소 침습 외과 과장', ja: '低侵襲外科部長・教授'
    },
    bio: {
      en: 'Over 4,500 laparoscopic and robotic-assisted abdominal procedures with rapid-recovery clinical protocols.',
      uz: '4500 dan ortiq muvaffaqiyatli laparoskopik va robotik jarrohlik amaliyotlari muallifi.',
      ru: 'Более 4500 лапароскопических и роботизированных операций с протоколами быстрого восстановления.',
      tr: 'Hızlı iyileşme protokolleriyle 4.500’den fazla laparoskopik ve robotik ameliyat deneyimi.',
      ar: 'أكثر من 4500 عملية جراحية بالمنظار والروبوت وفق بروتوكولات التعافي السريع.',
      de: 'Über 4.500 laparoskopische und robotergestützte Eingriffe nach Fast-Track-Konzept.',
      fr: 'Plus de 4 500 interventions laparoscopiques et robotiques à récupération rapide.',
      es: 'Más de 4,500 cirugías laparoscópicas y robóticas con recuperación acelerada.',
      zh: '完成超过4500例腹腔镜及机器人辅助微创手术，推行加速康复外科理念。',
      ko: '4,500건 이상의 복강경 및 로봇 수술 경험을 보유한 외과 권위자입니다.',
      ja: '4,500件以上の腹腔鏡・ロボット手術実績を持つ外科の第一人者です。'
    }
  },
  {
    id: 'doc-5',
    name: 'Dr. Ji-Hye Park, MD',
    departmentId: 'ophthalmology',
    experienceYears: 14,
    image: 'images/doctor-5.svg',
    days: 'Mon, Wed, Fri, Sat',
    education: 'Seoul National University College of Medicine',
    languages: 'EN, KO, JA',
    specialty: {
      en: 'Retina & Cataract Microsurgeon', uz: 'To‘r parda va katarakta mikrojarrohi', ru: 'Офтальмохирург (сетчатка и катаракта)',
      tr: 'Retina ve Katarakt Mikrocerrahı', ar: 'جراحة الشبكية والمياه البيضاء', de: 'Netzhaut- und Kataraktchirurgin',
      fr: 'Chirurgienne rétine et cataracte', es: 'Microcirujana de retina y cataratas', zh: '眼底与白内障显微外科专家',
      ko: '망막·백내장 미세수술 전문의', ja: '網膜・白内障マイクロサージェリー専門医'
    },
    bio: {
      en: 'Expert in high-precision cataract extraction, diabetic retinopathy screening, and OCT diagnostics.',
      uz: 'Yuqori aniqlikdagi katarakta jarrohligi va diabetik retinopatiya skriningi bo‘yicha ekspert.',
      ru: 'Эксперт по микрохирургии катаракты, диагностике диабетической ретинопатии и ОКТ.',
      tr: 'Yüksek hassasiyetli katarakt cerrahisi ve diyabetik retinopati taraması uzmanı.',
      ar: 'خبيرة في جراحة الساد الدقيقة وفحص اعتلال الشبكية السكري والتصوير المقطعي.',
      de: 'Expertin für Kataraktoperationen, diabetische Retinopathie und OCT-Diagnostik.',
      fr: 'Experte en chirurgie de la cataracte, rétinopathie diabétique et imagerie OCT.',
      es: 'Experta en microcirugía de cataratas, retinopatía diabética y diagnóstico OCT.',
      zh: '擅长高精度白内障微创手术、糖尿病视网膜病变筛查及OCT诊断。',
      ko: '고정밀 백내장 수술, 당뇨망막병증 검진 및 OCT 정밀 진단 전문가입니다.',
      ja: '高精度白内障手術、糖尿病網膜症スクリーニング、OCT画像診断のエキスパートです。'
    }
  },
  {
    id: 'doc-6',
    name: 'Dr. Tariq Al-Mansoor, MD',
    departmentId: 'orthopedics',
    experienceYears: 16,
    image: 'images/doctor-6.svg',
    days: 'Tue, Thu, Fri, Sat',
    education: 'King Saud University • Royal Orthopaedic Hospital UK',
    languages: 'EN, AR',
    specialty: {
      en: 'Orthopedic & Sports Trauma Surgeon', uz: 'Ortoped va sport travmatologi', ru: 'Ортопед-травматолог, спортивный хирург',
      tr: 'Ortopedi ve Spor Travmatolojisi Uzmanı', ar: 'استشاري جراحة العظام وإصابات الملاعب', de: 'Facharzt für Orthopädie & Sportmedizin',
      fr: 'Chirurgien orthopédiste du sport', es: 'Cirujano ortopédico y trauma deportivo', zh: '骨科与运动创伤外科专家',
      ko: '정형외과 및 스포츠 외상 전문의', ja: '整形外科・スポーツ外傷専門医'
    },
    bio: {
      en: 'Performs knee/shoulder arthroscopy, cartilage preservation, and comprehensive joint rehabilitation.',
      uz: 'Tizza va yelka artroskopiyasi hamda bo‘g‘imlarni tiklash bo‘yicha yetakchi mutaxassis.',
      ru: 'Выполняет артроскопию колена и плеча, органосохраняющие операции на суставах.',
      tr: 'Diz ve omuz artroskopisi, kıkırdak koruma ve eklem rehabilitasyonu uygular.',
      ar: 'يجري جراحات مناظير الركبة والكتف والحفاظ على الغضاريف وبرامج تأهيل المفاصل.',
      de: 'Führt Knie- und Schulterarthroskopien sowie umfassende Gelenkrehabilitation durch.',
      fr: 'Réalise des arthroscopies du genou et de l’épaule et la rééducation articulaire.',
      es: 'Realiza artroscopia de rodilla y hombro y rehabilitación articular integral.',
      zh: '擅长膝关节和肩关节镜微创手术、软骨保护及系统性关节康复。',
      ko: '무릎·어깨 관절내시경, 연골 보존 및 체계적 관절 재활을 시행합니다.',
      ja: '膝・肩の関節鏡手術、軟骨温存治療、包括的な関節リハビリを担当します。'
    }
  },
  {
    id: 'doc-7',
    name: 'Dr. Claire Moreau, MD',
    departmentId: 'dermatology',
    experienceYears: 11,
    image: 'images/doctor-7.svg',
    days: 'Mon, Tue, Thu, Fri',
    education: 'Sorbonne Université Paris • Hôpital Saint-Louis',
    languages: 'EN, FR, ES',
    specialty: {
      en: 'Clinical Dermatologist', uz: 'Klinik dermatolog', ru: 'Врач-дерматолог',
      tr: 'Klinik Dermatoloji Uzmanı', ar: 'أخصائية الأمراض الجلدية', de: 'Fachärztin für Dermatologie',
      fr: 'Dermatologue clinicienne', es: 'Dermatóloga clínica', zh: '临床皮肤科医生',
      ko: '피부과 전문의', ja: '皮膚科専門医'
    },
    bio: {
      en: 'Treats atopic dermatitis, psoriasis, acne, and conducts preventive digital skin cancer screening.',
      uz: 'Atopik dermatit, psoriaz, akne va teri kasalliklarini raqamli diagnostika qilish bo‘yicha mutaxassis.',
      ru: 'Лечит атопический дерматит, псориаз, акне и проводит цифровой скрининг новообразований кожи.',
      tr: 'Atopik dermatit, sedef, akne tedavisi ve dijital ben taraması gerçekleştirir.',
      ar: 'تعالج التهاب الجلد التأتبي والصدفية وحب الشباب وتجري الفحص الرقمي للشامات.',
      de: 'Behandelt Neurodermitis, Psoriasis, Akne und führt digitales Hautscreening durch.',
      fr: 'Traite l’eczéma, le psoriasis, l’acné et réalise le dépistage cutané numérique.',
      es: 'Trata dermatitis atópica, psoriasis, acné y cribado cutáneo digital.',
      zh: '擅长特应性皮炎、银屑病、痤疮诊疗及数字化皮肤肿瘤早期筛查。',
      ko: '아토피 피부염, 건선, 여드름 치료 및 디지털 피부암 검진을 담당합니다.',
      ja: 'アトピー性皮膚炎、乾癬、ざ瘡の治療およびデジタル皮膚検診を行います。'
    }
  },
  {
    id: 'doc-8',
    name: 'Dr. Sofia Alvarez, DDS, MSc',
    departmentId: 'dentistry',
    experienceYears: 13,
    image: 'images/doctor-8.svg',
    days: 'Mon, Wed, Thu, Sat',
    education: 'Complutense University of Madrid',
    languages: 'EN, ES, FR',
    specialty: {
      en: 'Restorative & Implant Dentist', uz: 'Stomatolog-implantolog', ru: 'Стоматолог-имплантолог',
      tr: 'Restoratif ve İmplant Diş Hekimi', ar: 'أخصائية طب وزراعة الأسنان', de: 'Zahnärztin für Implantologie',
      fr: 'Chirurgienne-dentiste implantologue', es: 'Odontóloga restauradora e implantóloga', zh: '口腔修复与种植专家',
      ko: '치과 보철 및 임플란트 전문의', ja: '歯科補綴・インプラント専門医'
    },
    bio: {
      en: 'Specializes in gentle 3D-guided implant placement, ceramic restorations, and preventive family care.',
      uz: '3D yo‘naltirilgan implantatsiya va og‘riqsiz estetik stomatologiya mutaxassisi.',
      ru: 'Специализируется на 3D-навигационной имплантации и эстетической реставрации зубов.',
      tr: '3D rehberli implant yerleşimi ve koruyucu aile diş hekimliğinde uzmanlaşmıştır.',
      ar: 'متخصصة في زراعة الأسنان الموجهة ثلاثية الأبعاد والترميمات الخزفية بدون ألم.',
      de: 'Spezialisiert auf 3D-geführte Implantologie und schmerzfreie Ästhetik.',
      fr: 'Spécialisée en implantologie guidée 3D et restaurations céramiques douces.',
      es: 'Especializada en implantes guiados por 3D y odontología familiar sin dolor.',
      zh: '专注于3D数字化精准种植、全瓷美学修复及家庭口腔预防保健。',
      ko: '3D 가이드 임플란트, 세라믹 심미 보철 및 가족 예방 치과 진료를 제공합니다.',
      ja: '3Dガイド下インプラント埋入、セラミック修復、予防歯科を専門としています。'
    }
  },
  {
    id: 'doc-9',
    name: 'Dr. Dilnoza Rakhimova, MD',
    departmentId: 'gynecology',
    experienceYears: 14,
    image: 'images/doctor-3.svg',
    days: 'Mon, Tue, Wed, Fri',
    education: 'Tashkent Medical Academy • Vienna General Hospital',
    languages: 'EN, UZ, RU',
    specialty: {
      en: 'Obstetrician & Gynecologist', uz: 'Akusher-ginekolog', ru: 'Акушер-гинеколог',
      tr: 'Kadın Hastalıkları ve Doğum Uzmanı', ar: 'استشارية النساء والتوليد', de: 'Fachärztin für Gynäkologie',
      fr: 'Gynécologue-obstétricienne', es: 'Ginecóloga y obstetra', zh: '妇产科副主任医师',
      ko: '산부인과 전문의', ja: '産婦人科専門医'
    },
    bio: {
      en: 'Comprehensive prenatal monitoring, endocrine gynecology, and high-resolution ultrasound diagnostics.',
      uz: 'Homiladorlikni kuzatish, endokrin ginekologiya va yuqori aniqlikdagi UTT diagnostikasi.',
      ru: 'Ведение беременности, эндокринная гинекология и экспертная ультразвуковая диагностика.',
      tr: 'Kapsamlı doğum öncesi takip, endokrin jinekoloji ve ileri düzey ultrason.',
      ar: 'متابعة شاملة للحمل، طب الغدد النسائية والتشخيص الدقيق بالموجات فوق الصوتية.',
      de: 'Umfassende Schwangerschaftsbetreuung, Endokrinologie und Ultraschalldiagnostik.',
      fr: 'Suivi prénatal complet, gynécologie endocrinienne et échographie haute résolution.',
      es: 'Control prenatal integral, ginecología endocrina y ecografía de alta resolución.',
      zh: '提供系统孕期保健、妇科内分泌诊疗及高分辨率超声诊断。',
      ko: '체계적인 산전 관리, 부인 내분비학 및 고해상도 초음파 진단을 제공합니다.',
      ja: '周産期管理、婦人科内分泌診療、高精細超音波診断を担当しています。'
    }
  },
  {
    id: 'doc-10',
    name: 'Dr. Kenji Takahashi, MD, PhD',
    departmentId: 'oncology',
    experienceYears: 20,
    image: 'images/doctor-1.svg',
    days: 'Mon, Wed, Thu',
    education: 'University of Tokyo Faculty of Medicine',
    languages: 'EN, JA',
    specialty: {
      en: 'Medical Oncologist', uz: 'Klinik onkolog', ru: 'Клинический онколог',
      tr: 'Medikal Onkolog', ar: 'استشاري طب الأورام', de: 'Facharzt für Onkologie',
      fr: 'Oncologue médical', es: 'Oncólogo médico', zh: '肿瘤内科主任专家',
      ko: '종양내과 전문의', ja: '腫瘍内科上級専門医'
    },
    bio: {
      en: 'Leads precision oncology boards, biomarker-driven systemic therapies, and early detection programs.',
      uz: 'Aniq onkologiya konsiliumi, biomarkerlarga asoslangan terapiya va erta aniqlash dasturlari rahbari.',
      ru: 'Руководит онкологическими консилиумами, таргетной терапией и программами ранней диагностики.',
      tr: 'Hassas onkoloji konseyleri, biyobelirteç temelli tedaviler ve erken tanı programlarına liderlik eder.',
      ar: 'يقود مجالس الأورام الدقيقة والعلاجات الموجهة بالمؤشرات الحيوية وبرامج الكشف المبكر.',
      de: 'Leitet molekulare Tumorboards, zielgerichtete Systemtherapien und Früherkennung.',
      fr: 'Dirige les réunions d’oncologie de précision et les thérapies ciblées.',
      es: 'Lidera comités de oncología de precisión, terapias dirigidas y detección temprana.',
      zh: '主持精准肿瘤多学科会诊、生物标志物靶向治疗及癌症早筛项目。',
      ko: '정밀 종양 위원회, 바이오마커 기반 표적 치료 및 조기 발견 프로그램을 이끕니다.',
      ja: '精密腫瘍ボード、バイオマーカーに基づく薬物療法、早期発見プログラムを統括しています。'
    }
  },
  {
    id: 'doc-11',
    name: 'Dr. Ahmet Yilmaz, MD',
    departmentId: 'emergency',
    experienceYears: 15,
    image: 'images/doctor-6.svg',
    days: '24/7 Rotational Shift',
    education: 'Hacettepe University Faculty of Medicine',
    languages: 'EN, TR, AR',
    specialty: {
      en: 'Director of Emergency Medicine', uz: 'Shoshilinch tibbiyot bo‘limi boshlig‘i', ru: 'Заведующий отделением неотложной помощи',
      tr: 'Acil Tıp Direktörü', ar: 'مدير طب الطوارئ', de: 'Leiter der Notfallmedizin',
      fr: 'Directeur de la médecine d’urgence', es: 'Director de Medicina de Emergencias', zh: '急诊医学科主任',
      ko: '응급의학과 센터장', ja: '救命救急センター長'
    },
    bio: {
      en: 'Directs acute trauma triage, pre-hospital ambulance coordination, and rapid emergency stabilization.',
      uz: 'O‘tkir travma triaji, tez yordam muvofiqlashtiruvi va tezkor shoshilinch barqarorlashtirish rahbari.',
      ru: 'Координирует экстренный приём, работу скорой помощи и реанимационную стабилизацию.',
      tr: 'Akut travma triyajı, ambulans koordinasyonu ve acil stabilizasyonu yönetir.',
      ar: 'يدير فرز الإصابات الحادة وتنسيق سيارات الإسعاف والاستقرار السريع للحالات الطارئة.',
      de: 'Leitet Akut-Triage, Rettungsdienstkoordination und Schockraumversorgung.',
      fr: 'Dirige le tri des urgences vitales, la coordination SMUR et la stabilisation aiguë.',
      es: 'Dirige el triaje agudo, coordinación de ambulancias y estabilización de urgencias.',
      zh: '负责急性创伤分诊、院前急救调度及急诊危重患者快速稳定救治。',
      ko: '급성 외상 트리아지, 구급차 연계 및 신속한 응급 안정화 진료를 총괄합니다.',
      ja: '急性外傷トリアージ、救急車連携、迅速な初期安定化治療を統括しています。'
    }
  },
  {
    id: 'doc-12',
    name: 'Dr. Wei Chen, MD',
    departmentId: 'internal',
    experienceYears: 17,
    image: 'images/doctor-4.svg',
    days: 'Mon, Tue, Thu, Sat',
    education: 'Peking Union Medical College',
    languages: 'EN, ZH',
    specialty: {
      en: 'Senior Internist & Endocrinologist', uz: 'Katta terapevt va endokrinolog', ru: 'Ведущий терапевт-эндокринолог',
      tr: 'Kıdemli Dahiliye ve Endokrinoloji Uzmanı', ar: 'استشاري الباطنية والغدد الصماء', de: 'Oberarzt Innere Medizin',
      fr: 'Médecin interniste senior', es: 'Médico internista y endocrinólogo', zh: '资深内科与内分泌专家',
      ko: '내과 및 내분비내과 전문의', ja: '総合内科・内分泌上級専門医'
    },
    bio: {
      en: 'Manages diabetes, thyroid disorders, respiratory infections, and comprehensive preventive checkups.',
      uz: 'Qandli diabet, qalqonsimon bez kasalliklari va kompleks profilaktik tekshiruvlar mutaxassisi.',
      ru: 'Ведёт пациентов с диабетом, патологиями щитовидной железы и хроническими заболеваниями.',
      tr: 'Diyabet, tiroid hastalıkları, solunum enfeksiyonları ve kapsamlı check-up programlarını yönetir.',
      ar: 'يعالج السكري واضطرابات الغدة الدرقية والالتهابات التنفسية والفحوصات الشاملة.',
      de: 'Betreut Diabetes, Schilddrüsenerkrankungen und umfassende Vorsorgeuntersuchungen.',
      fr: 'Prend en charge le diabète, la thyroïde, les affections respiratoires et bilans complets.',
      es: 'Maneja diabetes, trastornos tiroideos, infecciones respiratorias y chequeos preventivos.',
      zh: '专注糖尿病、甲状腺疾病、呼吸系统感染及全面健康体检管理。',
      ko: '당뇨병, 갑상선 질환, 호흡기 감염 및 종합 건강검진을 전문으로 합니다.',
      ja: '糖尿病、甲状腺疾患、呼吸器感染症、総合健診を専門としています。'
    }
  },
  {
    id: 'doc-13',
    name: 'Dr. Sardorbek Tursunov, MD',
    departmentId: 'urology',
    experienceYears: 13,
    image: 'images/doctor-1.svg',
    days: 'Tue, Wed, Fri, Sat',
    education: 'Tashkent Medical Academy • Ankara Urology Clinic',
    languages: 'EN, UZ, RU, TR',
    specialty: {
      en: 'Consultant Urologist', uz: 'Urolog-konsultant', ru: 'Врач-уролог высшей категории',
      tr: 'Uzman Ürolog', ar: 'استشاري جراحة المسالك البولية', de: 'Facharzt für Urologie',
      fr: 'Urologue consultant', es: 'Urólogo consultor', zh: '泌尿外科主任医师',
      ko: '비뇨의학과 전문의', ja: '泌尿器科コンサルタント医'
    },
    bio: {
      en: 'Minimally invasive laser stone management, prostate health screening, and reconstructive urology.',
      uz: 'Buyrak toshlarini lazer bilan davolash va prostata salomatligi skriningi mutaxassisi.',
      ru: 'Лазерное удаление камней почек, профилактика заболеваний простаты и эндоурология.',
      tr: 'Minimal invaziv lazer taş tedavisi ve prostat sağlığı taraması uzmanı.',
      ar: 'علاج حصوات الكلى بالليزر طفيف التوغل وفحوصات صحة البروستاتا.',
      de: 'Minimalinvasive Laser-Steintherapie und urologische Vorsorgeuntersuchungen.',
      fr: 'Traitement laser des calculs rénaux et dépistage prostatique.',
      es: 'Manejo láser de cálculos renales y prevención prostática.',
      zh: '擅长微创激光碎石治疗、前列腺健康筛查及泌尿外科微创手术。',
      ko: '최소 침습 레이저 결석 치료 및 전립선 건강 검진 전문가입니다.',
      ja: '低侵襲レーザー結石治療および前立腺スクリーニングを専門としています。'
    }
  },
  {
    id: 'doc-14',
    name: 'Dr. Leyla Demir, MD',
    departmentId: 'ent',
    experienceYears: 10,
    image: 'images/doctor-2.svg',
    days: 'Mon, Wed, Thu, Sat',
    education: 'Istanbul University Cerrahpaşa',
    languages: 'EN, TR, DE',
    specialty: {
      en: 'ENT & Sinus Specialist', uz: 'LOR va sinus mutaxassisi', ru: 'Врач-оториноларинголог',
      tr: 'KBB ve Sinüs Uzmanı', ar: 'أخصائية الأنف والأذن والحنجرة', de: 'HNO-Fachärztin',
      fr: 'Médecin ORL', es: 'Otorrinolaringóloga', zh: '耳鼻咽喉科专家',
      ko: '이비인후과 전문의', ja: '耳鼻咽喉科専門医'
    },
    bio: {
      en: 'Endoscopic sinus therapy, pediatric ear infections, vertigo evaluation, and hearing care.',
      uz: 'Endoskopik sinus davolash, bolalar quloq infeksiyalari va eshitish muammolari mutaxassisi.',
      ru: 'Эндоскопическое лечение синуситов, детских отитов и нарушений слуха.',
      tr: 'Endoskopik sinüs tedavisi, çocuk kulak enfeksiyonları ve işitme değerlendirmesi.',
      ar: 'علاج الجيوب الأنفية بالمنظار والتهابات أذن الأطفال وتقييم السمع والدوار.',
      de: 'Endoskopische Nasennebenhöhlentherapie, Kinder-HNO und Hördiagnostik.',
      fr: 'Traitement endoscopique des sinus, otites pédiatriques et bilan auditif.',
      es: 'Terapia endoscópica sinusal, otitis infantil y evaluación auditiva.',
      zh: '擅长内镜鼻窦炎诊疗、儿童中耳炎、眩晕评估及听力保健。',
      ko: '내시경 부비동 치료, 소아 중이염, 어지럼증 및 청력 관리를 담당합니다.',
      ja: '内視鏡下副鼻腔治療、小児中耳炎、めまい・聴覚診療を行います。'
    }
  },
  {
    id: 'doc-15',
    name: 'Dr. Mikhail Sokolov, MD',
    departmentId: 'radiology',
    experienceYears: 16,
    image: 'images/doctor-4.svg',
    days: 'Mon–Sat • Morning & Afternoon',
    education: 'St. Petersburg Pavlov Medical University',
    languages: 'EN, RU',
    specialty: {
      en: 'Head of Diagnostic Radiology', uz: 'Radiologiya bo‘limi mudiri', ru: 'Заведующий отделением лучевой диагностики',
      tr: 'Tanısal Radyoloji Bölüm Başkanı', ar: 'رئيس قسم الأشعة التشخيصية', de: 'Chefarzt Diagnostische Radiologie',
      fr: 'Chef de radiologie diagnostique', es: 'Jefe de Radiología Diagnóstica', zh: '医学影像科主任',
      ko: '영상의학과 과장', ja: '放射線診断科部長'
    },
    bio: {
      en: 'Specializes in neuro-MRI, cardiac CT angiography, and high-resolution musculoskeletal imaging.',
      uz: 'Neyro-MRT, yurak KT angiografiyasi va tayanch-harakat tizimi tasvirlash mutaxassisi.',
      ru: 'Эксперт в области нейро-МРТ, КТ-коронарографии и визуализации суставов.',
      tr: 'Nöro-MR, kardiyak BT anjiyografi ve kas-iskelet görüntüleme uzmanı.',
      ar: 'متخصص في تصوير الدماغ بالرنين المغناطيسي وأشعة القلب المقطعية والمفاصل.',
      de: 'Spezialisiert auf Neuro-MRT, Kardio-CT und muskuloskelettale Bildgebung.',
      fr: 'Spécialisé en neuro-IRM, coroscanner et imagerie ostéo-articulaire.',
      es: 'Especializado en neuro-RM, angiotomografía cardíaca e imagen musculoesquelética.',
      zh: '专攻神经系统MRI、心脏CT血管成像及高精度骨肌影像诊断。',
      ko: '뇌신경 MRI, 심장 CT 혈관조영 및 근골격계 정밀 영상 판독을 담당합니다.',
      ja: '神経MRI、心臓CT血管造影、筋骨格系画像診断を専門としています。'
    }
  }
];

window.MED_TESTIMONIALS = [
  {
    initials: 'AZ',
    name: 'Aziza Zokirova',
    deptId: 'cardiology',
    quotes: {
      en: 'Booking my father’s cardiology checkup online took less than two minutes. Dr. Karimov explained every ECG result clearly and kindly.',
      uz: 'Otam uchun kardiologiya qabuliga onlayn yozilish ikki daqiqa vaqt oldi. Doktor Karimov har bir EKG natijasini tushunarli tushuntirib berdi.',
      ru: 'Запись отца к кардиологу заняла меньше двух минут. Доктор Каримов подробно и бережно объяснил результаты ЭКГ.',
      tr: 'Babam için online kardiyoloji randevusu almak iki dakika sürdü. Dr. Karimov her EKG sonucunu net bir şekilde açıkladı.',
      ar: 'لم يستغرق حجز موعد والدي في قسم القلب سوى دقيقتين. شرح الدكتور كريموف نتائج التخطيط بوضوح ولطف.',
      de: 'Die Online-Terminbuchung für meinen Vater dauerte keine zwei Minuten. Dr. Karimov erklärte jedes EKG verständlich.',
      fr: 'La prise de rendez-vous en cardiologie a pris moins de deux minutes. Le Dr Karimov a tout expliqué avec clarté.',
      es: 'Reservar la cita de cardiología de mi padre tomó menos de dos minutos. El Dr. Karimov explicó cada resultado con amabilidad.',
      zh: '在线为父亲预约心内科不到两分钟。Karimov医生非常耐心地解释了每一项心电图结果。',
      ko: '아버지 심장내과 온라인 예약이 2분도 채 걸리지 않았습니다. Karimov 선생님이 결과를 친절하게 설명해 주셨습니다.',
      ja: '父の循環器内科のオンライン予約は2分もかかりませんでした。カリモフ医師が心電図の結果を丁寧に説明してくれました。'
    }
  },
  {
    initials: 'MK',
    name: 'Marcus Keller',
    deptId: 'orthopedics',
    quotes: {
      en: 'As an international visitor, having German and English support made my knee arthroscopy and recovery completely stress-free.',
      uz: 'Chet ellik bemor sifatida nemis va ingliz tilida xizmat ko‘rsatilishi tizza operatsiyamni juda qulay qildi.',
      ru: 'Для иностранного пациента поддержка на немецком и английском сделала операцию на колене максимально комфортной.',
      tr: 'Yabancı bir hasta olarak Almanca ve İngilizce destek almak diz ameliyatı sürecimi çok rahatlattı.',
      ar: 'بصفتي زائراً دولياً، جعلني الدعم باللغتين الألمانية والإنجليزية أشعر بالاطمئنان التام خلال عملية الركبة.',
      de: 'Als internationaler Patient war die Betreuung auf Deutsch und Englisch bei meiner Knie-OP absolut beruhigend.',
      fr: 'En tant que patient international, l’accueil multilingue a rendu mon arthroscopie du genou très sereine.',
      es: 'Como paciente internacional, contar con atención multilingüe hizo mi recuperación de rodilla muy tranquila.',
      zh: '作为国际患者，多语言支持让我的膝关节镜手术和康复过程毫无压力。',
      ko: '해외 방문객으로서 다국어 지원 덕분에 무릎 관절경 수술과 회복 과정을 편안하게 마쳤습니다.',
      ja: '海外からの受診でしたが、多言語サポートのおかげで膝の手術とリハビリを安心して受けられました。'
    }
  },
  {
    initials: 'NA',
    name: 'Nadia Al-Harbi',
    deptId: 'pediatrics',
    quotes: {
      en: 'The pediatric suite feels bright and welcoming rather than clinical. My daughter smiled throughout her wellness checkup.',
      uz: 'Pediatriya bo‘limi juda yorug‘ va shinam. Qizim ko‘rik davomida tabassum qilib o‘tirdi.',
      ru: 'Педиатрическое отделение светлое и уютное. Дочь чувствовала себя спокойно на всём осмотре.',
      tr: 'Pediatri bölümü çok aydınlık ve sıcak. Kızım muayene boyunca gülümsedi.',
      ar: 'قسم الأطفال مشرق ومرحّب للغاية وليس مخيفاً. ابتسمت ابنتي طوال فترة الفحص.',
      de: 'Die Kinderabteilung ist hell und einladend. Meine Tochter hat während der gesamten Untersuchung gelächelt.',
      fr: 'Le service pédiatrique est lumineux et rassurant. Ma fille a souri tout au long de son bilan.',
      es: 'El área de pediatría es luminosa y acogedora. Mi hija estuvo tranquila durante toda la consulta.',
      zh: '儿科诊区明亮温馨，完全没有紧张感，女儿在体检过程中一直很开心。',
      ko: '소아과 공간이 밝고 따뜻해서 아이가 진료 내내 웃으며 편안해했습니다.',
      ja: '小児科は明るく温かみがあり、娘も診察中ずっと笑顔で過ごせました。'
    }
  }
];

/* ==========================================================================
   MedStore — localStorage Demo Persistence Layer
   ========================================================================== */
window.MedStore = {
  KEYS: {
    LANG: 'medfirdavs_v1_lang',
    DEPTS: 'medfirdavs_v1_departments',
    DOCTORS: 'medfirdavs_v1_doctors',
    APPOINTMENTS: 'medfirdavs_v1_appointments',
    PATIENTS: 'medfirdavs_v1_patients',
    SESSION_PATIENT: 'medfirdavs_v1_current_patient',
    SESSION_ADMIN: 'medfirdavs_v1_admin_logged_in',
    MESSAGES: 'medfirdavs_v1_contact_messages'
  },

  init() {
    if (!localStorage.getItem(this.KEYS.DEPTS)) {
      localStorage.setItem(this.KEYS.DEPTS, JSON.stringify(window.DEFAULT_DEPARTMENTS));
    }
    if (!localStorage.getItem(this.KEYS.DOCTORS)) {
      localStorage.setItem(this.KEYS.DOCTORS, JSON.stringify(window.DEFAULT_DOCTORS));
    }
    if (!localStorage.getItem(this.KEYS.PATIENTS)) {
      const samplePatients = [
        {
          id: 'PAT-1001',
          firstName: 'Jasur',
          lastName: 'Rakhimov',
          email: 'patient@medfirdavs.org',
          phone: '+998 90 123 45 67',
          dob: '1991-05-14',
          gender: 'male',
          password: 'Patient@2026'
        },
        {
          id: 'PAT-1002',
          firstName: 'Anna',
          lastName: 'Petrova',
          email: 'anna.petrova@example.com',
          phone: '+998 93 555 21 09',
          dob: '1986-11-02',
          gender: 'female',
          password: 'Patient@2026'
        }
      ];
      localStorage.setItem(this.KEYS.PATIENTS, JSON.stringify(samplePatients));
    }
    if (!localStorage.getItem(this.KEYS.APPOINTMENTS)) {
      const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
      const dayAfter = new Date(Date.now() + 172800000).toISOString().split('T')[0];
      const sampleAppts = [
        {
          id: 'MF-2026-1001',
          firstName: 'Jasur',
          lastName: 'Rakhimov',
          phone: '+998 90 123 45 67',
          email: 'patient@medfirdavs.org',
          dob: '1991-05-14',
          gender: 'male',
          departmentId: 'cardiology',
          doctorId: 'doc-1',
          date: tomorrow,
          time: '10:00',
          reason: 'Annual preventive cardiac checkup and ECG',
          message: 'Prefer morning appointment.',
          status: 'approved',
          createdAt: new Date().toISOString()
        },
        {
          id: 'MF-2026-1002',
          firstName: 'Anna',
          lastName: 'Petrova',
          phone: '+998 93 555 21 09',
          email: 'anna.petrova@example.com',
          dob: '1986-11-02',
          gender: 'female',
          departmentId: 'neurology',
          doctorId: 'doc-2',
          date: dayAfter,
          time: '14:00',
          reason: 'Recurring tension headaches consultation',
          message: '',
          status: 'pending',
          createdAt: new Date().toISOString()
        },
        {
          id: 'MF-2026-1003',
          firstName: 'Olim',
          lastName: 'Khodjaev',
          phone: '+998 97 701 88 12',
          email: 'olim.k@example.com',
          dob: '1979-03-22',
          gender: 'male',
          departmentId: 'orthopedics',
          doctorId: 'doc-6',
          date: tomorrow,
          time: '11:30',
          reason: 'Right knee sports injury follow-up',
          message: 'Bringing recent MRI scan.',
          status: 'approved',
          createdAt: new Date().toISOString()
        }
      ];
      localStorage.setItem(this.KEYS.APPOINTMENTS, JSON.stringify(sampleAppts));
    }
  },

  getLang() {
    return localStorage.getItem(this.KEYS.LANG) || 'en';
  },
  setLang(code) {
    localStorage.setItem(this.KEYS.LANG, code);
  },

  getDepartments() {
    this.init();
    return JSON.parse(localStorage.getItem(this.KEYS.DEPTS) || '[]');
  },
  saveDepartment(dept) {
    const list = this.getDepartments();
    const idx = list.findIndex(d => d.id === dept.id);
    if (idx >= 0) list[idx] = dept;
    else list.push(dept);
    localStorage.setItem(this.KEYS.DEPTS, JSON.stringify(list));
  },
  deleteDepartment(id) {
    const list = this.getDepartments().filter(d => d.id !== id);
    localStorage.setItem(this.KEYS.DEPTS, JSON.stringify(list));
  },

  getDoctors() {
    this.init();
    return JSON.parse(localStorage.getItem(this.KEYS.DOCTORS) || '[]');
  },
  saveDoctor(doc) {
    const list = this.getDoctors();
    const idx = list.findIndex(d => d.id === doc.id);
    if (idx >= 0) list[idx] = doc;
    else list.push(doc);
    localStorage.setItem(this.KEYS.DOCTORS, JSON.stringify(list));
  },
  deleteDoctor(id) {
    const list = this.getDoctors().filter(d => d.id !== id);
    localStorage.setItem(this.KEYS.DOCTORS, JSON.stringify(list));
  },

  getAppointments() {
    this.init();
    return JSON.parse(localStorage.getItem(this.KEYS.APPOINTMENTS) || '[]');
  },
  createAppointment(payload) {
    const list = this.getAppointments();
    const num = 1001 + list.length + Math.floor(Math.random() * 90);
    const id = `MF-2026-${num}`;
    const record = {
      ...payload,
      id,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    list.unshift(record);
    localStorage.setItem(this.KEYS.APPOINTMENTS, JSON.stringify(list));

    // Also auto-register patient email in demo patients directory if not present
    const patients = this.getPatients();
    if (!patients.some(p => p.email.toLowerCase() === payload.email.toLowerCase())) {
      patients.push({
        id: `PAT-${1001 + patients.length}`,
        firstName: payload.firstName,
        lastName: payload.lastName,
        email: payload.email,
        phone: payload.phone,
        dob: payload.dob,
        gender: payload.gender,
        password: 'Patient@2026'
      });
      localStorage.setItem(this.KEYS.PATIENTS, JSON.stringify(patients));
    }
    return record;
  },
  updateAppointmentStatus(id, status) {
    const list = this.getAppointments();
    const item = list.find(a => a.id === id);
    if (item) {
      item.status = status;
      localStorage.setItem(this.KEYS.APPOINTMENTS, JSON.stringify(list));
    }
    return item;
  },
  deleteAppointment(id) {
    const list = this.getAppointments().filter(a => a.id !== id);
    localStorage.setItem(this.KEYS.APPOINTMENTS, JSON.stringify(list));
  },
  getBookedSlots(doctorId, date) {
    return this.getAppointments()
      .filter(a => a.doctorId === doctorId && a.date === date && a.status !== 'rejected')
      .map(a => a.time);
  },

  getPatients() {
    this.init();
    return JSON.parse(localStorage.getItem(this.KEYS.PATIENTS) || '[]');
  },
  registerPatient(patient) {
    const list = this.getPatients();
    if (list.some(p => p.email.toLowerCase() === patient.email.toLowerCase())) {
      return { ok: false, error: 'Email already registered' };
    }
    const newPatient = {
      ...patient,
      id: `PAT-${1001 + list.length}`
    };
    list.push(newPatient);
    localStorage.setItem(this.KEYS.PATIENTS, JSON.stringify(list));
    localStorage.setItem(this.KEYS.SESSION_PATIENT, JSON.stringify(newPatient));
    return { ok: true, patient: newPatient };
  },
  loginPatient(email, password) {
    const p = this.getPatients().find(
      item => item.email.toLowerCase() === email.trim().toLowerCase() && item.password === password
    );
    if (!p) return null;
    localStorage.setItem(this.KEYS.SESSION_PATIENT, JSON.stringify(p));
    return p;
  },
  getCurrentPatient() {
    const raw = localStorage.getItem(this.KEYS.SESSION_PATIENT);
    return raw ? JSON.parse(raw) : null;
  },
  logoutPatient() {
    localStorage.removeItem(this.KEYS.SESSION_PATIENT);
  },

  isAdminLoggedIn() {
    return localStorage.getItem(this.KEYS.SESSION_ADMIN) === 'true';
  },
  loginAdmin(email, password) {
    if (email.trim().toLowerCase() === 'admin@medfirdavs.org' && password === 'Admin@2026') {
      localStorage.setItem(this.KEYS.SESSION_ADMIN, 'true');
      return true;
    }
    return false;
  },
  logoutAdmin() {
    localStorage.removeItem(this.KEYS.SESSION_ADMIN);
  },

  saveContactMessage(msg) {
    const list = JSON.parse(localStorage.getItem(this.KEYS.MESSAGES) || '[]');
    list.unshift({ ...msg, id: `MSG-${Date.now()}`, createdAt: new Date().toISOString() });
    localStorage.setItem(this.KEYS.MESSAGES, JSON.stringify(list));
  }
};

window.MedStore.init();

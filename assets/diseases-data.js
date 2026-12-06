/* ==========================================================================
   MedFirdavs International Hospital — Diseases & Conditions Educational Directory
   10 Medical Categories • 20 Medically Reviewed Educational Conditions
   All 11 Languages Supported
   ========================================================================== */

window.MED_DISEASE_CATEGORIES = [
  { id: 'heart', key: 'catHeart', deptId: 'cardiology', icon: 'heart' },
  { id: 'brain', key: 'catBrain', deptId: 'neurology', icon: 'brain' },
  { id: 'respiratory', key: 'catRespiratory', deptId: 'internal', icon: 'wind' },
  { id: 'digestive', key: 'catDigestive', deptId: 'internal', icon: 'activity' },
  { id: 'skin', key: 'catSkin', deptId: 'dermatology', icon: 'sun' },
  { id: 'bone', key: 'catBone', deptId: 'orthopedics', icon: 'bone' },
  { id: 'eye', key: 'catEye', deptId: 'ophthalmology', icon: 'eye' },
  { id: 'infectious', key: 'catInfectious', deptId: 'internal', icon: 'shield' },
  { id: 'children', key: 'catChildren', deptId: 'pediatrics', icon: 'smile' },
  { id: 'mental', key: 'catMental', deptId: 'neurology', icon: 'sparkles' }
];

window.MED_DISEASES = [
  /* 1. Heart Diseases */
  {
    id: 'coronary-artery-disease',
    categoryId: 'heart',
    departmentId: 'cardiology',
    image: 'images/dept-cardiology.svg',
    names: {
      en: 'Coronary Artery Disease', uz: 'Koronar arteriya kasalligi', ru: 'Ишемическая болезнь сердца',
      tr: 'Koroner Arter Hastalığı', ar: 'مرض الشريان التاجي', de: 'Koronare Herzkrankheit',
      fr: 'Maladie coronarienne', es: 'Enfermedad arterial coronaria', zh: '冠状动脉疾病', ko: '관상동맥 질환', ja: '冠動脈疾患'
    },
    descriptions: {
      en: 'Narrowing of the coronary arteries due to atherosclerotic plaque, reducing oxygen-rich blood flow to the heart muscle.',
      uz: 'Aterosklerotik pilakchalar tufayli yurak tomirlarining torayishi va yurak mushagiga qon oqimining kamayishi.',
      ru: 'Сужение коронарных артерий из-за атеросклеротических бляшек, снижающее кровоснабжение миокарда.',
      tr: 'Aterosklerotik plak birikimi nedeniyle kalp damarlarının daralması ve kalp kasına kan akışının azalması.',
      ar: 'تضيق الشرايين التاجية بسبب تراكم اللويحات الدهنية مما يقلل تدفق الدم الغني بالأكسجين إلى عضلة القلب.',
      de: 'Verengung der Herzkranzgefäße durch Ablagerungen, die die Durchblutung des Herzmuskels verringert.',
      fr: 'Rétrécissement des artères coronaires par des plaques d’athérome réduisant l’apport sanguin au cœur.',
      es: 'Estrechamiento de las arterias coronarias por placa aterosclerótica que reduce el flujo sanguíneo al corazón.',
      zh: '因动脉粥样硬化斑块导致冠状动脉狭窄，减少心肌供血供氧。',
      ko: '동맥경화반으로 관상동맥이 좁아져 심장 근육으로의 혈류가 감소하는 질환입니다.',
      ja: '動脈硬化プラークにより冠動脈が狭窄し、心筋への血流が減少する疾患です。'
    },
    symptoms: {
      en: ['Chest pressure (angina)', 'Shortness of breath', 'Fatigue on exertion'],
      uz: ['Ko‘krakda bosim (stenokardiya)', 'Nafas qisishi', 'Jismoniy yuklamada charchoq'],
      ru: ['Давление в груди (стенокардия)', 'Одышка при нагрузке', 'Повышенная утомляемость'],
      tr: ['Göğüste baskı (anjina)', 'Nefes darlığı', 'Eforla çabuk yorulma'],
      ar: ['ضغط في الصدر (ذبحة)', 'ضيق التنفس', 'إرهاق عند المجهود'],
      de: ['Brustenge (Angina)', 'Atemnot bei Belastung', 'Rasche Ermüdung'],
      fr: ['Oppression thoracique', 'Essoufflement à l’effort', 'Fatigue inhabituelle'],
      es: ['Presión en el pecho', 'Falta de aire', 'Fatiga al esfuerzo'],
      zh: ['胸闷胸痛（心绞痛）', '活动后气短', '体力下降'],
      ko: ['가슴 압박감(협심증)', '운동 시 호흡곤란', '피로감'],
      ja: ['胸部圧迫感（狭心症）', '労作時の息切れ', '易疲労感']
    },
    riskFactors: {
      en: 'High LDL cholesterol, hypertension, diabetes, smoking, and family history.',
      uz: 'Yuqori xolesterin, gipertoniya, diabet, chekish va irsiy moyillik.',
      ru: 'Высокий уровень ЛПНП-холестерина, гипертония, диабет, курение и наследственность.',
      tr: 'Yüksek LDL kolesterol, hipertansiyon, diyabet, sigara ve aile öyküsü.',
      ar: 'ارتفاع الكوليسترول، ارتفاع ضغط الدم، السكري، التدخين والتاريخ العائلي.',
      de: 'Hohes LDL-Cholesterin, Bluthochdruck, Diabetes, Rauchen und familiäre Vorbelastung.',
      fr: 'Cholestérol LDL élevé, hypertension, diabète, tabagisme et antécédents familiaux.',
      es: 'Colesterol LDL alto, hipertensión, diabetes, tabaquismo y antecedentes familiares.',
      zh: '高LDL胆固醇、高血压、糖尿病、吸烟及家族史。',
      ko: '높은 LDL 콜레스테롤, 고혈압, 당뇨병, 흡연 및 가족력.',
      ja: '高LDLコレステロール、高血圧、糖尿病、喫煙、家族歴。'
    },
    urgentCare: {
      en: 'Seek emergency care immediately for crushing chest pain radiating to the arm or jaw, cold sweats, or sudden fainting.',
      uz: 'Qo‘l yoki jag‘ga tarqaladigan kuchli ko‘krak og‘rig‘i, sovuq ter yoki hushdan ketishda darhol tez yordam chaqiring.',
      ru: 'Немедленно вызовите скорую при давящей боли в груди с отдачей в руку или челюсть, холодном поте или обмороке.',
      tr: 'Kola veya çeneye yayılan şiddetli göğüs ağrısı, soğuk terleme veya bayılmada derhal acil yardım alın.',
      ar: 'اطلب الطوارئ فوراً عند الشعور بألم ضاغط في الصدر يمتد للذراع أو الفك أو تعرق بارد أو إغماء.',
      de: 'Bei starken Brustschmerzen mit Ausstrahlung in Arm oder Kiefer, kaltem Schweiß oder Ohnmacht sofort Notarzt rufen.',
      fr: 'Appelez les urgences en cas de douleur thoracique irradiant vers le bras ou la mâchoire, sueurs froides ou malaise.',
      es: 'Busque atención de urgencia inmediata ante dolor torácico opresivo que irradia al brazo o mandíbula.',
      zh: '如出现向手臂或下颌放射的压榨性胸痛、冷汗或晕厥，请立即急救。',
      ko: '팔이나 턱으로 퍼지는 심한 흉통, 식은땀, 실신이 나타나면 즉시 응급실로 내원하세요.',
      ja: '腕や顎に放散する激しい胸痛、冷や汗、失神がある場合は直ちに救急受診してください。'
    }
  },
  {
    id: 'hypertension',
    categoryId: 'heart',
    departmentId: 'cardiology',
    image: 'images/dept-cardiology.svg',
    names: {
      en: 'Hypertension (High Blood Pressure)', uz: 'Arterial gipertoniya', ru: 'Артериальная гипертензия',
      tr: 'Hipertansiyon (Yüksek Tansiyon)', ar: 'ارتفاع ضغط الدم', de: 'Arterielle Hypertonie',
      fr: 'Hypertension artérielle', es: 'Hipertensión arterial', zh: '高血压', ko: '고혈압', ja: '高血圧症'
    },
    descriptions: {
      en: 'Persistently elevated arterial blood pressure (typically ≥140/90 mmHg) that increases strain on blood vessels and the heart.',
      uz: 'Qon tomirlari va yurakka tushadigan yuklamani oshiruvchi arterial bosimning doimiy ko‘tarilishi.',
      ru: 'Стойкое повышение артериального давления, увеличивающее нагрузку на сосуды, сердце и почки.',
      tr: 'Kan damarları ve kalp üzerindeki yükü artıran kronik yüksek kan basıncı.',
      ar: 'ارتفاع مستمر في ضغط الدم الشرياني يزيد العبء على الأوعية الدموية والقلب.',
      de: 'Dauerhaft erhöhter Blutdruck, der Gefäße, Herz und Nieren belastet.',
      fr: 'Élévation chronique de la pression artérielle sollicitant le cœur et les vaisseaux.',
      es: 'Elevación persistente de la presión arterial que sobrecarga el corazón y los vasos.',
      zh: '动脉血压持续升高，增加心脑血管与肾脏负担。',
      ko: '동맥 혈압이 지속적으로 높아 혈관과 심장에 부담을 주는 만성 상태입니다.',
      ja: '動脈血圧が持続的に高くなり、血管や心臓に負担がかかる状態です。'
    },
    symptoms: {
      en: ['Often asymptomatic', 'Morning occipital headache', 'Dizziness or blurred vision'],
      uz: ['Ko‘pincha alomatsiz kechadi', 'Ertalabki bosh og‘rig‘i', 'Bosh aylanishi'],
      ru: ['Часто протекает бессимптомно', 'Утренняя головная боль', 'Головокружение'],
      tr: ['Çoğunlukla belirtisiz', 'Sabah baş ağrısı', 'Baş dönmesi'],
      ar: ['غالباً بدون أعراض', 'صداع صباحي', 'دوخة أو تشوش رؤية'],
      de: ['Oft symptomlos', 'Morgendliche Kopfschmerzen', 'Schwindel'],
      fr: ['Souvent asymptomatique', 'Céphalées matinales', 'Vertiges'],
      es: ['A menudo asintomática', 'Dolor de cabeza matutino', 'Mareos'],
      zh: ['早期常无症状', '晨起枕部头痛', '头晕或视物模糊'],
      ko: ['무증상인 경우가 많음', '아침 두통', '어지러움'],
      ja: ['無症状が多い', '朝の頭痛', 'めまい・かすみ目']
    },
    riskFactors: {
      en: 'High sodium intake, sedentary lifestyle, excess weight, chronic stress, and kidney disease.',
      uz: 'Tuzni ko‘p iste’mol qilish, kamharakatlilik, ortiqcha vazn va stress.',
      ru: 'Избыток соли, низкая физическая активность, лишний вес, стресс и болезни почек.',
      tr: 'Aşırı tuz tüketimi, hareketsiz yaşam, fazla kilo ve kronik stres.',
      ar: 'الإفراط في الملح، قلة النشاط البدني، زيادة الوزن والتوتر المزمن.',
      de: 'Hoher Salzkonsum, Bewegungsmangel, Übergewicht und chronischer Stress.',
      fr: 'Excès de sel, sédentarité, surpoids et stress chronique.',
      es: 'Exceso de sodio, sedentarismo, sobrepeso y estrés crónico.',
      zh: '高盐饮食、缺乏运动、超重、长期精神压力及肾脏疾病。',
      ko: '과도한 나트륨 섭취, 운동 부족, 비만, 만성 스트레스.',
      ja: '塩分過多、運動不足、肥満、慢性ストレス、腎疾患。'
    },
    urgentCare: {
      en: 'Seek urgent care if blood pressure exceeds 180/120 mmHg with chest pain, confusion, numbness, or vision loss.',
      uz: 'Bosim 180/120 mm sim.ust.dan oshib, ko‘krak og‘rig‘i yoki nutq buzilishi kuzatilsa zudlik bilan murojaat qiling.',
      ru: 'Срочно обратитесь за помощью при давлении выше 180/120 мм рт. ст. с болью в груди или онемением.',
      tr: 'Tansiyon 180/120 mmHg üzerine çıkar ve göğüs ağrısı veya uyuşma eşlik ederse acile başvurun.',
      ar: 'اطلب الرعاية العاجلة إذا تجاوز الضغط 180/120 مع ألم صدر أو تنميل أو تشوش.',
      de: 'Bei Werten über 180/120 mmHg mit Brustschmerz oder Taubheitsgefühl sofort Notaufnahme aufsuchen.',
      fr: 'Consultez en urgence si la tension dépasse 180/120 mmHg avec douleur thoracique ou engourdissement.',
      es: 'Acuda a urgencias si supera 180/120 mmHg con dolor torácico o confusión.',
      zh: '若血压超过180/120 mmHg并伴胸痛、意识模糊或肢体麻木，请立即急诊。',
      ko: '혈압이 180/120 mmHg를 넘고 흉통이나 마비가 동반되면 즉시 응급 진료를 받으세요.',
      ja: '血圧が180/120 mmHgを超え、胸痛や意識障害・しびれを伴う場合は直ちに救急受診してください。'
    }
  },

  /* 2. Brain and Nervous System */
  {
    id: 'migraine',
    categoryId: 'brain',
    departmentId: 'neurology',
    image: 'images/dept-neurology.svg',
    names: {
      en: 'Migraine Disorder', uz: 'Migren', ru: 'Мигрень',
      tr: 'Migren', ar: 'الصداع النصفي (الشقيقة)', de: 'Migräne',
      fr: 'Migraine', es: 'Migraña', zh: '偏头痛', ko: '편두통', ja: '片頭痛'
    },
    descriptions: {
      en: 'A neurological condition causing recurrent moderate-to-severe throbbing headaches, often on one side, accompanied by sensory sensitivity.',
      uz: 'Odatda boshning bir tomonida takrorlanuvchi pulsatsiyali og‘riq va yorug‘likka sezgirlik bilan kechuvchi nevrologik holat.',
      ru: 'Неврологическое заболевание, проявляющееся приступами пульсирующей головной боли и повышенной чувствительностью к свету и звуку.',
      tr: 'Genellikle tek taraflı zonklayıcı baş ağrısı ve ışık/ses hassasiyetiyle seyreden nörolojik durum.',
      ar: 'اضطراب عصبي يسبب نوبات صداع نابض متكرر غالباً في جانب واحد مع حساسية للضوء والصوت.',
      de: 'Neurologische Erkrankung mit wiederkehrenden, meist einseitigen pulsierenden Kopfschmerzen.',
      fr: 'Affection neurologique provoquant des céphalées pulsatiles récurrentes et une sensibilité sensorielle.',
      es: 'Trastorno neurológico con dolores de cabeza pulsátiles recurrentes y sensibilidad sensorial.',
      zh: '以反复发作的单侧搏动性头痛伴畏光畏声为特征的神经系统疾病。',
      ko: '반복적인 편측 박동성 두통과 빛·소리 과민을 동반하는 신경계 질환입니다.',
      ja: '片側性の拍動性頭痛や光・音過敏を繰り返す神経疾患です。'
    },
    symptoms: {
      en: ['Throbbing one-sided headache', 'Light & sound sensitivity', 'Visual aura or nausea'],
      uz: ['Bir tomonlama pulsatsiyali og‘riq', 'Yorug‘lik va shovqinga sezgirlik', 'Ko‘rish aurasi yoki ko‘ngil aynishi'],
      ru: ['Пульсирующая боль с одной стороны', 'Свето- и звукобоязнь', 'Зрительная аура или тошнота'],
      tr: ['Tek taraflı zonklayıcı ağrı', 'Işık ve ses hassasiyeti', 'Görsel aura veya bulantı'],
      ar: ['ألم نابض في جانب واحد', 'حساسية للضوء والصوت', 'هالة بصرية أو غثيان'],
      de: ['Pulsierender einseitiger Schmerz', 'Licht- & Lärmempfindlichkeit', 'Sehstörungen (Aura) oder Übelkeit'],
      fr: ['Douleur pulsatile unilatérale', 'Photophobie et phonophobie', 'Aura visuelle ou nausées'],
      es: ['Dolor pulsátil unilateral', 'Sensibilidad a luz y sonido', 'Aura visual o náuseas'],
      zh: ['单侧搏动性头痛', '畏光畏声', '视觉先兆或恶心'],
      ko: ['한쪽 머리 박동성 통증', '빛·소리 과민', '시각 전조 또는 구역감'],
      ja: ['片側の拍動性頭痛', '光・音過敏', '視覚前兆や吐き気']
    },
    riskFactors: {
      en: 'Genetic predisposition, sleep irregularity, dehydration, hormonal shifts, and stress.',
      uz: 'Irsiy moyillik, uyqu buzilishi, suvsizlanish, gormonal o‘zgarishlar va stress.',
      ru: 'Наследственность, нарушение сна, обезвоживание, гормональные колебания и стресс.',
      tr: 'Genetik yatkınlık, uyku düzensizliği, susuzluk, hormonal değişimler ve stres.',
      ar: 'الاستعداد الوراثي، اضطراب النوم، الجفاف، التغيرات الهرمونية والتوتر.',
      de: 'Genetische Veranlagung, Schlafmangel, Dehydratation, Hormonschwankungen und Stress.',
      fr: 'Prédisposition génétique, troubles du sommeil, déshydratation et stress.',
      es: 'Predisposición genética, sueño irregular, deshidratación y estrés.',
      zh: '遗传因素、睡眠不规律、脱水、激素波动及精神压力。',
      ko: '유전적 요인, 수면 불규칙, 탈수, 호르몬 변화 및 스트레스.',
      ja: '遺伝的素因、睡眠不規則、脱水、ホルモン変動、ストレス。'
    },
    urgentCare: {
      en: 'Seek emergency care for a sudden "thunderclap" headache, fever with stiff neck, weakness, or slurred speech.',
      uz: 'To‘satdan boshlangan kuchli og‘riq, isitma, bo‘yin qotishi yoki nutq buzilishida darhol tez yordam chaqiring.',
      ru: 'Срочно обратитесь к врачу при внезапной «громоподобной» боли, лихорадке, слабости или нарушении речи.',
      tr: 'Ani gök gürültüsü tarzı baş ağrısı, ateş, ense sertliği veya konuşma bozukluğunda acile başvurun.',
      ar: 'اطلب الطوارئ لصداع مفاجئ شديد جداً أو حمى مع تيبس الرقبة أو ضعف أو تلعثم.',
      de: 'Bei plötzlich einsetzendem Vernichtungskopfschmerz, Fieber, Lähmung oder Sprachstörung sofort Notarzt rufen.',
      fr: 'Consultez en urgence en cas de céphalée brutale « en coup de tonnerre », fièvre ou déficit neurologique.',
      es: 'Acuda a urgencias ante dolor súbito intenso, fiebre con rigidez de cuello o debilidad.',
      zh: '若出现突发剧烈“雷击样”头痛、高热颈强直、肢体无力或言语不清，请立即急诊。',
      ko: '갑작스러운 벼락 두통, 발열·목 경직, 마비 또는 언어 장애 시 즉시 응급실로 가세요.',
      ja: '突然の激しい雷鳴頭痛、発熱と項部硬直、麻痺、構音障害がある場合は直ちに救急受診してください。'
    }
  },
  {
    id: 'ischemic-stroke',
    categoryId: 'brain',
    departmentId: 'neurology',
    image: 'images/dept-neurology.svg',
    names: {
      en: 'Ischemic Stroke Prevention & Awareness', uz: 'Ishemik insult profilaktikasi', ru: 'Ишемический инсульт',
      tr: 'İskemik İnme', ar: 'السكتة الدماغية الإقفارية', de: 'Ischämischer Schlaganfall',
      fr: 'AVC ischémique', es: 'Accidente cerebrovascular isquémico', zh: '缺血性脑卒中', ko: '허혈성 뇌졸중', ja: '虚血性脳卒中（脳梗塞）'
    },
    descriptions: {
      en: 'Occurs when a blood clot blocks a cerebral artery, interrupting oxygen delivery to brain tissue. Time-critical emergency care saves brain function.',
      uz: 'Miya arteriyasini tromb to‘sib qo‘yganda yuzaga keladigan shoshilinch holat. Tezkor yordam miya faoliyatini saqlab qoladi.',
      ru: 'Острое нарушение мозгового кровообращения из-за закупорки артерии тромбом. Экстренная помощь в первые часы критически важна.',
      tr: 'Beyin damarının pıhtı ile tıkanması sonucu oluşan acil durum; erken müdahale hayati önem taşır.',
      ar: 'يحدث عند انسداد شريان دماغي بجلطة مما يقطع الأكسجين عن أنسجة الدماغ، ويتطلب تدخلاً إسعافياً فورياً.',
      de: 'Akute Durchblutungsstörung des Gehirns durch ein Blutgerinnsel – jede Minute zählt.',
      fr: 'Obstruction d’une artère cérébrale par un caillot, nécessitant une prise en charge immédiate.',
      es: 'Obstrucción de una arteria cerebral por un coágulo; la atención inmediata preserva la función cerebral.',
      zh: '血栓阻塞脑动脉导致脑组织缺血缺氧，属于分秒必争的急症。',
      ko: '혈전이 뇌동맥을 막아 뇌 조직에 산소 공급이 중단되는 응급 질환입니다.',
      ja: '血栓が脳動脈を塞ぎ脳組織への酸素供給が絶たれる緊急疾患です。'
    },
    symptoms: {
      en: ['Face drooping (FAST)', 'Arm weakness on one side', 'Speech difficulty'],
      uz: ['Yuz assimetriyasi (FAST)', 'Bir tomonda qo‘l zaifligi', 'Nutqning buzilishi'],
      ru: ['Асимметрия лица', 'Слабость в одной руке', 'Нарушение речи'],
      tr: ['Yüzde kayma', 'Tek kolda güçsüzlük', 'Konuşma bozukluğu'],
      ar: ['تدلي الوجه', 'ضعف في أحد الذراعين', 'صعوبة في النطق'],
      de: ['Hängender Mundwinkel', 'Einseitige Armschwäche', 'Sprachstörung'],
      fr: ['Asymétrie du visage', 'Faiblesse d’un bras', 'Troubles de la parole'],
      es: ['Asimetría facial', 'Debilidad en un brazo', 'Dificultad para hablar'],
      zh: ['口角歪斜', '单侧肢体无力', '言语不清'],
      ko: ['안면 마비', '한쪽 팔 힘 빠짐', '말 어눌함'],
      ja: ['顔の片側のゆがみ', '片腕の脱力', 'ろれつが回らない']
    },
    riskFactors: {
      en: 'Uncontrolled hypertension, atrial fibrillation, diabetes, smoking, and carotid plaque.',
      uz: 'Nazoratsiz gipertoniya, yurak fibrilyatsiyasi, diabet va chekish.',
      ru: 'Неконтролируемая гипертония, фибрилляция предсердий, диабет и курение.',
      tr: 'Kontrolsüz hipertansiyon, atriyal fibrilasyon, diyabet ve sigara.',
      ar: 'ارتفاع ضغط الدم غير المنضبط، الرجفان الأذيني، السكري والتدخين.',
      de: 'Unkontrollierter Bluthochdruck, Vorhofflimmern, Diabetes und Rauchen.',
      fr: 'Hypertension non contrôlée, fibrillation auriculaire, diabète et tabagisme.',
      es: 'Hipertensión no controlada, fibrilación auricular, diabetes y tabaquismo.',
      zh: '未控制的高血压、房颤、糖尿病、吸烟及颈动脉斑块。',
      ko: '조절되지 않는 고혈압, 심방세동, 당뇨병, 흡연.',
      ja: '未治療の高血圧、心房細動、糖尿病、喫煙、頸動脈プラーク。'
    },
    urgentCare: {
      en: 'Call Emergency Services IMMEDIATELY at the first FAST sign—do not drive yourself or wait for symptoms to pass.',
      uz: 'FAST belgilarining birinchisidayoq DARHOL tez yordam chaqiring, kutib turmang.',
      ru: 'При первых признаках FAST НЕМЕДЛЕННО вызовите скорую помощь — нельзя ждать.',
      tr: 'İlk belirtide DERHAL acil ambulans çağırın, geçmesini beklemeyin.',
      ar: 'اتصل بالإسعاف فوراً عند ظهور أول علامة ولا تنتظر زوال الأعراض.',
      de: 'Beim ersten Anzeichen SOFORT den Notruf wählen – nicht abwarten!',
      fr: 'Appelez IMMEDIATEMENT les secours dès le premier signe, n’attendez pas.',
      es: 'Llame a emergencias DE INMEDIATO ante el primer signo, no espere.',
      zh: '一旦出现任何卒中迹象，请立即拨打急救电话，切勿等待。',
      ko: '초기 증상 발견 즉시 응급 구조를 요청하세요. 지체하지 마세요.',
      ja: '初期症状が見られたら様子を見ず、直ちに救急車を呼んでください。'
    }
  },

  /* 3. Respiratory Diseases */
  {
    id: 'asthma',
    categoryId: 'respiratory',
    departmentId: 'internal',
    image: 'images/dept-internal.svg',
    names: {
      en: 'Bronchial Asthma', uz: 'Bronxial astma', ru: 'Бронхиальная астма',
      tr: 'Bronşiyal Astım', ar: 'الربو القصبي', de: 'Asthma bronchiale',
      fr: 'Asthme bronchique', es: 'Asma bronquial', zh: '支气管哮喘', ko: '기관지 천식', ja: '気管支喘息'
    },
    descriptions: {
      en: 'A chronic inflammatory condition of the airways causing reversible narrowing, wheezing, and episodes of breathlessness.',
      uz: 'Nafas yo‘llarining surunkali yallig‘lanishi bo‘lib, xirillash va nafas qisishi xurujlariga olib keladi.',
      ru: 'Хроническое воспалительное заболевание дыхательных путей с обратимым бронхоспазмом и одышкой.',
      tr: 'Hava yollarının kronik iltihaplanması sonucu hırıltı ve nefes darlığı ataklarına yol açan durum.',
      ar: 'التهاب مزمن في الشعب الهوائية يسبب تضيقاً وندياً وصفير التنفس وضيق النفس.',
      de: 'Chronische Entzündung der Atemwege mit anfallsartiger Atemnot und Giemen.',
      fr: 'Inflammation chronique des bronches entraînant sifflements et gêne respiratoire.',
      es: 'Inflamación crónica de las vías respiratorias que causa sibilancias y dificultad para respirar.',
      zh: '气道慢性炎症性疾病，引起可逆性气道狭窄、喘息与呼吸困难。',
      ko: '기도의 만성 염증으로 인해 천명음과 호흡곤란 발작이 나타나는 질환입니다.',
      ja: '気道の慢性炎症により、喘鳴や呼吸困難の発作を繰り返す疾患です。'
    },
    symptoms: {
      en: ['Wheezing on exhale', 'Nighttime dry cough', 'Chest tightness'],
      uz: ['Nafas chiqarishda xirillash', 'Tungi quruq yo‘tal', 'Ko‘krak siqilishi'],
      ru: ['Свистящее дыхание', 'Ночной сухой кашель', 'Стеснение в груди'],
      tr: ['Nefes verirken hırıltı', 'Gece kuru öksürük', 'Göğüste sıkışma'],
      ar: ['صفير عند الزفير', 'سعال جاف ليلي', 'ضيق في الصدر'],
      de: ['Pfeifendes Atemgeräusch', 'Nächtlicher Husten', 'Brustenge'],
      fr: ['Sifflements respiratoires', 'Toux sèche nocturne', 'Oppression thoracique'],
      es: ['Sibilancias al exhalar', 'Tos seca nocturna', 'Opresión torácica'],
      zh: ['呼气相哮鸣音', '夜间干咳', '胸闷气紧'],
      ko: ['호기 시 쌕쌕거림', '야간 마른기침', '가슴 답답함'],
      ja: ['呼気時の喘鳴', '夜間の乾性咳嗽', '胸部絞扼感']
    },
    riskFactors: {
      en: 'Allergens (dust mites, pollen), viral respiratory infections, cold air, and air pollution.',
      uz: 'Allergenlar (chang, gulchang), virusli infeksiyalar, sovuq havo va havo ifloslanishi.',
      ru: 'Аллергены (пыль, пыльца), вирусные инфекции, холодный воздух и загрязнение воздуха.',
      tr: 'Alerjenler (toz, polen), viral enfeksiyonlar, soğuk hava ve hava kirliliği.',
      ar: 'مسببات الحساسية، الالتهابات الفيروسية، الهواء البارد وتلوث الهواء.',
      de: 'Allergene (Hausstaub, Pollen), Virusinfekte, kalte Luft und Luftschadstoffe.',
      fr: 'Allergènes (acariens, pollens), infections virales, air froid et pollution.',
      es: 'Alérgenos, infecciones virales, aire frío y contaminación.',
      zh: '过敏原（尘螨、花粉）、呼吸道病毒感染、冷空气及空气污染。',
      ko: '알레르겐(집먼지진드기, 꽃가루), 바이러스 감염, 찬 공기, 대기오염.',
      ja: 'アレルゲン（ダニ・花粉）、ウイルス感染、冷気、大気汚染。'
    },
    urgentCare: {
      en: 'Seek emergency help if rescue inhalers fail to relieve severe breathlessness or lips appear bluish.',
      uz: 'Ingalyator yordam bermasa yoki lablar ko‘karsa darhol shoshilinch tibbiy yordamga murojaat qiling.',
      ru: 'Срочно вызовите скорую, если ингалятор не снимает удушье или синеют губы.',
      tr: 'Kurtarıcı inhaler nefes darlığını açmazsa veya dudaklarda morarma olursa acile başvurun.',
      ar: 'اطلب الطوارئ إذا لم يخفف البخاخ ضيق التنفس الشديد أو ظهر ازرقاق في الشفاه.',
      de: 'Bei ausbleibender Besserung nach Notfallspray oder bläulichen Lippen sofort Notruf wählen.',
      fr: 'Appelez les urgences si le bronchodilatateur reste inefficace ou en cas de cyanose.',
      es: 'Busque urgencias si el inhalador de rescate no alivia la dificultad respiratoria.',
      zh: '若急救吸入剂无法缓解严重呼吸困难或口唇发绀，请立即急诊。',
      ko: '응급 흡입기로도 호흡곤란이 호전되지 않거나 입술이 파래지면 즉시 응급실로 가세요.',
      ja: '発作治療薬が効かない強い呼吸困難や唇のチアノーゼがある場合は直ちに救急受診してください。'
    }
  },
  {
    id: 'pneumonia',
    categoryId: 'respiratory',
    departmentId: 'internal',
    image: 'images/dept-internal.svg',
    names: {
      en: 'Community-Acquired Pneumonia', uz: 'Pnevmoniya (O‘pka yallig‘lanishi)', ru: 'Пневмония',
      tr: 'Pnömoni (Zatürre)', ar: 'الالتهاب الرئوي', de: 'Lungenentzündung (Pneumonie)',
      fr: 'Pneumonie', es: 'Neumonía', zh: '肺炎', ko: '폐렴', ja: '肺炎'
    },
    descriptions: {
      en: 'Acute infection of the lung alveoli caused by bacteria or viruses, leading to fluid buildup and impaired oxygen exchange.',
      uz: 'Bakteriya yoki viruslar tufayli o‘pka alveolalarining o‘tkir yallig‘lanishi.',
      ru: 'Острое инфекционное воспаление лёгочной ткани, нарушающее газообмен и требующее врачебного контроля.',
      tr: 'Bakteri veya virüslerin neden olduğu, akciğer keseciklerinde sıvı birikimine yol açan akut enfeksiyon.',
      ar: 'عدوى حادة في الحويصلات الرئوية تسبب تجمع السوائل وتؤثر على تبادل الأكسجين.',
      de: 'Akute Infektion des Lungengewebes durch Bakterien oder Viren.',
      fr: 'Infection aiguë des alvéoles pulmonaires nécessitant une évaluation médicale rapide.',
      es: 'Infección aguda de los alvéolos pulmonares por bacterias o virus.',
      zh: '由细菌或病毒引起的肺泡急性感染，可导致肺内渗出及氧合障碍。',
      ko: '세균 또는 바이러스에 의해 폐포에 급성 염증이 발생하는 감염성 호흡기 질환입니다.',
      ja: '細菌やウイルスによる肺胞の急性感染症で、酸素交換が妨げられます。'
    },
    symptoms: {
      en: ['High fever & chills', 'Productive cough', 'Sharp chest pain when breathing'],
      uz: ['Yuqori isitma va titroq', 'Balg‘amli yo‘tal', 'Nafas olganda ko‘krak og‘rig‘i'],
      ru: ['Высокая температура и озноб', 'Кашель с мокротой', 'Боль в груди при вдохе'],
      tr: ['Yüksek ateş ve titreme', 'Balgamlı öksürük', 'Nefes alırken göğüs ağrısı'],
      ar: ['حمى مرتفعة وقشعريرة', 'سعال مصحوب ببلغم', 'ألم صدري عند التنفس'],
      de: ['Hohes Fieber & Schüttelfrost', 'Produktiver Husten', 'Atemabhängige Brustschmerzen'],
      fr: ['Fièvre élevée et frissons', 'Toux productive', 'Douleur thoracique à l’inspiration'],
      es: ['Fiebre alta y escalofríos', 'Tos con flema', 'Dolor torácico al respirar'],
      zh: ['高热寒战', '咳嗽咳痰', '呼吸时胸痛'],
      ko: ['고열 및 오한', '가래 기침', '호흡 시 흉통'],
      ja: ['高熱と悪寒', '痰を伴う咳', '吸気時の胸痛']
    },
    riskFactors: {
      en: 'Older age, smoking, chronic lung or heart disease, and weakened immunity.',
      uz: 'Keksalik, chekish, surunkali o‘pka kasalliklari va immunitet pasayishi.',
      ru: 'Пожилой возраст, курение, хронические болезни лёгких и ослабленный иммунитет.',
      tr: 'İleri yaş, sigara, kronik akciğer hastalığı ve zayıf bağışıklık.',
      ar: 'تقدم العمر، التدخين، أمراض الرئة المزمنة وضعف المناعة.',
      de: 'Höheres Alter, Rauchen, chronische Lungenerkrankungen und Immunschwäche.',
      fr: 'Âge avancé, tabagisme, maladies pulmonaires chroniques et baisse d’immunité.',
      es: 'Edad avanzada, tabaquismo, enfermedad pulmonar crónica e inmunidad baja.',
      zh: '高龄、吸烟、慢性心肺疾病及免疫力低下。',
      ko: '고령, 흡연, 만성 폐·심장 질환 및 면역력 저하.',
      ja: '高齢、喫煙、慢性心肺疾患、免疫力低下。'
    },
    urgentCare: {
      en: 'Seek urgent care for rapid breathing, oxygen saturation <92%, confusion, or persistent high fever.',
      uz: 'Tez nafas olish, saturatsiya 92% dan tushishi yoki ong chalkashishida shoshilinch murojaat qiling.',
      ru: 'Срочно к врачу при одышке в покое, сатурации ниже 92% или спутанности сознания.',
      tr: 'Hızlı nefes alma, düşük oksijen veya bilinç bulanıklığında acile başvurun.',
      ar: 'اطلب الرعاية العاجلة عند تسارع التنفس أو انخفاض الأكسجين دون 92% أو التشوش الذهني.',
      de: 'Bei schneller Atmung, Sauerstoffsättigung <92% oder Verwirrtheit sofort ins Krankenhaus.',
      fr: 'Consultez en urgence en cas de polypnée, saturation <92% ou confusion.',
      es: 'Acuda a urgencias ante respiración rápida, saturación <92% o confusión.',
      zh: '若出现呼吸急促、血氧低于92%或意识改变，请立即急诊。',
      ko: '빠른 호흡, 산소포화도 92% 미만 또는 의식 저하 시 즉시 응급실로 내원하세요.',
      ja: '呼吸促拍、酸素飽和度92%未満、意識混濁がある場合は直ちに受診してください。'
    }
  },

  /* 4. Digestive System Diseases */
  {
    id: 'gerd',
    categoryId: 'digestive',
    departmentId: 'internal',
    image: 'images/dept-internal.svg',
    names: {
      en: 'Gastroesophageal Reflux Disease (GERD)', uz: 'Reflyuks kasalligi (GERD)', ru: 'Гастроэзофагеальная рефлюксная болезнь',
      tr: 'Reflü Hastalığı (GÖRH)', ar: 'الارتجاع المعدي المريئي', de: 'Refluxkrankheit (GERD)',
      fr: 'Reflux gastro-œsophagien (RGO)', es: 'Enfermedad por reflujo gastroesofágico', zh: '胃食管反流病', ko: '위식도 역류질환', ja: '胃食道逆流症（GERD）'
    },
    descriptions: {
      en: 'Chronic backward flow of stomach acid into the esophagus causing mucosal irritation and heartburn.',
      uz: 'Oshqozon kislotasining qizilo‘ngachga qaytib chiqishi natijasida jig‘ildon qaynashi va shilliq qavat ta’sirlanishi.',
      ru: 'Хронический заброс желудочного содержимого в пищевод, вызывающий изжогу и раздражение слизистой.',
      tr: 'Mide asidinin yemek borusuna geri kaçması sonucu yanma ve tahrişe yol açan kronik durum.',
      ar: 'ارتداد متكرر لحمض المعدة نحو المريء يسبب حرقة المعدة وتهيج البطانة.',
      de: 'Chronischer Rückfluss von Magensäure in die Speiseröhre mit Sodbrennen.',
      fr: 'Remontée chronique d’acide gastrique vers l’œsophage causant des brûlures d’estomac.',
      es: 'Flujo retrógrado crónico de ácido gástrico hacia el esófago causando acidez.',
      zh: '胃酸及胃内容物反复反流至食管，引起烧心及黏膜刺激。',
      ko: '위산이 식도로 반복 역류하여 속쓰림과 점막 자극을 유발하는 질환입니다.',
      ja: '胃酸が食道へ逆流し、胸やけや粘膜の炎症を引き起こす疾患です。'
    },
    symptoms: {
      en: ['Heartburn after meals', 'Acid regurgitation', 'Chronic throat clearing'],
      uz: ['Ovqatdan keyin jig‘ildon qaynashi', 'Nordon kekirish', 'Tomoq qichishishi'],
      ru: ['Изжога после еды', 'Кислая отрыжка', 'Першение в горле'],
      tr: ['Yemek sonrası mide yanması', 'Ağza acı su gelmesi', 'Boğazda takılma hissi'],
      ar: ['حرقة بعد الأكل', 'ارتجاع حمضي', 'نحنحة متكررة'],
      de: ['Sodbrennen nach Mahlzeiten', 'Saures Aufstoßen', 'Räusperzwang'],
      fr: ['Brûlures après les repas', 'Régurgitations acides', 'Toux ou raclement de gorge'],
      es: ['Acidez tras las comidas', 'Regurgitación ácida', 'Carraspeo crónico'],
      zh: ['餐后烧心', '反酸', '慢性清嗓或咽部不适'],
      ko: ['식후 속쓰림', '신물 역류', '만성 헛기침'],
      ja: ['食後の胸やけ', '呑酸（酸っぱいげっぷ）', '慢性の喉の違和感']
    },
    riskFactors: {
      en: 'Late-night meals, hiatal hernia, obesity, caffeine, and smoking.',
      uz: 'Kechki ovqatlanish, diafragma churrasi, ortiqcha vazn va chekish.',
      ru: 'Поздние ужины, грыжа пищеводного отверстия, лишний вес и курение.',
      tr: 'Geç saatte yemek, mide fıtığı, fazla kilo ve sigara.',
      ar: 'تناول الطعام ليلاً، فتق الحجاب الحاجز، السمنة والتدخين.',
      de: 'Späte Mahlzeiten, Zwerchfellbruch, Übergewicht und Rauchen.',
      fr: 'Repas tardifs, hernie hiatale, surpoids et tabac.',
      es: 'Cenas tardías, hernia hiatal, obesidad y tabaquismo.',
      zh: '睡前进食、食管裂孔疝、肥胖、咖啡因及吸烟。',
      ko: '야식, 식도열공탈장, 비만, 카페인 및 흡연.',
      ja: '就寝前の食事、食道裂孔ヘルニア、肥満、カフェイン、喫煙。'
    },
    urgentCare: {
      en: 'Seek prompt evaluation for difficulty swallowing, unintended weight loss, or black/tarry stools.',
      uz: 'Yutish qiyinlashishi, sababsiz vazn yo‘qotish yoki qora axlat bo‘lsa darhol shifokorga murojaat qiling.',
      ru: 'Срочно обратитесь к врачу при затруднении глотания, потере веса или чёрном стуле.',
      tr: 'Yutma güçlüğü, istemsiz kilo kaybı veya siyah dışkı durumunda hemen doktora başvurun.',
      ar: 'استشر الطبيب فوراً عند صعوبة البلع أو فقدان الوزن غير المبرر أو البراز الأسود.',
      de: 'Bei Schluckbeschwerden, Gewichtsverlust oder schwarzem Stuhl rasch ärztlich abklären lassen.',
      fr: 'Consultez rapidement en cas de dysphagie, perte de poids ou selles noires.',
      es: 'Busque evaluación pronta ante dificultad para tragar o pérdida de peso inexplicable.',
      zh: '若出现吞咽困难、不明原因体重下降或黑便，请立即就医。',
      ko: '삼킴 곤란, 원인 불명 체중 감소, 흑색변 시 즉시 진료를 받으세요.',
      ja: '嚥下困難、原因不明の体重減少、黒色便がある場合は速やかに受診してください。'
    }
  },
  {
    id: 'ibs',
    categoryId: 'digestive',
    departmentId: 'internal',
    image: 'images/dept-internal.svg',
    names: {
      en: 'Irritable Bowel Syndrome (IBS)', uz: 'Ta’sirlangan ichak sindromi (IBS)', ru: 'Синдром раздражённого кишечника',
      tr: 'İrritabl Bağırsak Sendromu (İBS)', ar: 'متلازمة القولون العصبي', de: 'Reizdarmsyndrom (RDS)',
      fr: 'Syndrome de l’intestin irritable', es: 'Síndrome del intestino irritable', zh: '肠易激综合征', ko: '과민성 대장 증후군', ja: '過敏性腸症候群（IBS）'
    },
    descriptions: {
      en: 'A common functional gastrointestinal disorder characterized by abdominal cramping, bloating, and altered bowel habits.',
      uz: 'Qorin dam bo‘lishi, sanchish va ich kelishi o‘zgarishlari bilan kechuvchi funksional ichak buzilishi.',
      ru: 'Распространённое функциональное расстройство кишечника со спазмами, вздутием и изменением стула.',
      tr: 'Karın ağrısı, şişkinlik ve dışkılama alışkanlığı değişikliğiyle seyreden fonksiyonel bağırsak bozukluğu.',
      ar: 'اضطراب وظيفي شائع في الأمعاء يتميز بتقلصات البطن والانتفاخ وتغير عادات الإخراج.',
      de: 'Häufige funktionelle Darmstörung mit Bauchkrämpfen, Blähungen und wechselndem Stuhlgang.',
      fr: 'Trouble fonctionnel fréquent associant douleurs abdominales, ballonnements et troubles du transit.',
      es: 'Trastorno funcional digestivo común con cólicos abdominales, hinchazón y cambios en el hábito intestinal.',
      zh: '常见的功能性肠病，表现为腹痛、腹胀及排便习惯改变。',
      ko: '복통, 복부 팽만감, 배변 습관 변화를 특징으로 하는 기능성 장 질환입니다.',
      ja: '腹痛、腹部膨満感、便通異常を特徴とする機能性消化管疾患です。'
    },
    symptoms: {
      en: ['Abdominal cramping', 'Bloating & gas', 'Alternating diarrhea or constipation'],
      uz: ['Qorin sanchishi', 'Qorin dam bo‘lishi', 'Ich ketishi yoki qabziyat'],
      ru: ['Спазмы в животе', 'Вздутие и газообразование', 'Чередование диареи и запора'],
      tr: ['Karın krampları', 'Şişkinlik ve gaz', 'İshal veya kabızlık atakları'],
      ar: ['تقلصات البطن', 'الانتفاخ والغازات', 'تقلب بين الإسهال والإمساك'],
      de: ['Bauchkrämpfe', 'Blähungen', 'Wechsel von Durchfall und Verstopfung'],
      fr: ['Crampes abdominales', 'Ballonnements', 'Alternance diarrhée/constipation'],
      es: ['Cólicos abdominales', 'Hinchazón y gases', 'Diarrea o estreñimiento alternante'],
      zh: ['腹部痉挛性疼痛', '腹胀排气增多', '腹泻与便秘交替'],
      ko: ['복부 경련통', '복부 팽만 및 가스', '설사 또는 변비 반복'],
      ja: ['腹痛・けいれん', '腹部膨満感', '下痢と便秘の交代']
    },
    riskFactors: {
      en: 'Gut-brain axis sensitivity, dietary triggers (FODMAPs), post-infectious recovery, and stress.',
      uz: 'Asab-ichak sezuvchanligi, ovqatlanish omillari va stress.',
      ru: 'Повышенная висцеральная чувствительность, пищевые триггеры и стресс.',
      tr: 'Bağırsak-beyin ekseni hassasiyeti, beslenme tetikleyicileri ve stres.',
      ar: 'حساسية محور الأمعاء والدماغ، بعض الأطعمة والتوتر النفسي.',
      de: 'Darm-Hirn-Sensitivität, Nahrungsmitteltrigger und Stress.',
      fr: 'Sensibilité intestin-cerveau, déclencheurs alimentaires et stress.',
      es: 'Sensibilidad intestino-cerebro, desencadenantes dietéticos y estrés.',
      zh: '脑-肠轴敏感、饮食诱因（如高FODMAP食物）、感染后及压力。',
      ko: '장-뇌 축 과민성, 식이 유발 요인, 스트레스.',
      ja: '脳腸相関の過敏性、食事性誘因、感染後変化、ストレス。'
    },
    urgentCare: {
      en: 'Consult promptly if symptoms appear after age 50 or include rectal bleeding, fever, or nocturnal pain.',
      uz: '50 yoshdan keyin boshlangan bo‘lsa yoki qon ketishi va isitma bo‘lsa shifokorga murojaat qiling.',
      ru: 'Обратитесь к врачу при появлении крови в стуле, лихорадки или ночных болей.',
      tr: 'Rektal kanama, ateş veya gece uyandıran ağrı varsa gecikmeden muayene olun.',
      ar: 'استشر الطبيب سريعاً في حال وجود دم في البراز أو حمى أو ألم ليلي.',
      de: 'Bei Blut im Stuhl, Fieber oder nächtlichen Schmerzen zeitnah ärztlich abklären.',
      fr: 'Consultez sans tarder en cas de sang dans les selles, fièvre ou douleurs nocturnes.',
      es: 'Consulte pronto si hay sangrado rectal, fiebre o dolor nocturno.',
      zh: '若50岁后新发或伴有便血、发热、夜间痛醒，请及时就医排查。',
      ko: '혈변, 발열, 야간 복통이 동반되면 즉시 전문의 진료를 받으세요.',
      ja: '血便、発熱、夜間の痛みがある場合は速やかに医師の診察を受けてください。'
    }
  },

  /* 5. Skin Diseases */
  {
    id: 'atopic-dermatitis',
    categoryId: 'skin',
    departmentId: 'dermatology',
    image: 'images/dept-dermatology.svg',
    names: {
      en: 'Atopic Dermatitis (Eczema)', uz: 'Atopik dermatit (Ekzema)', ru: 'Атопический дерматит (Экзема)',
      tr: 'Atopik Dermatit (Egzama)', ar: 'التهاب الجلد التأتبي (الإكزيما)', de: 'Neurodermitis (Atopisches Ekzem)',
      fr: 'Dermatite atopique (Eczéma)', es: 'Dermatitis atópica (Eccema)', zh: '特应性皮炎（湿疹）', ko: '아토피 피부염', ja: 'アトピー性皮膚炎'
    },
    descriptions: {
      en: 'A non-contagious inflammatory skin condition causing dry, itchy, and inflamed patches due to skin barrier dysfunction.',
      uz: 'Teri himoya to‘sig‘i zaiflashishi tufayli quruqlik, qichishish va qizarish bilan kechuvchi yuqumli bo‘lmagan holat.',
      ru: 'Незаразное воспалительное заболевание кожи с сухостью, зудом и нарушением защитного барьера.',
      tr: 'Cilt bariyeri zayıflığı nedeniyle kuruluk, kaşıntı ve kızarıklık yapan bulaşıcı olmayan cilt rahatsızlığı.',
      ar: 'حالة جلدية التهابية غير معدية تسبب جفافاً وحكة واحمراراً بسبب ضعف حاجز البشرة.',
      de: 'Nicht ansteckende Hautentzündung mit trockener, juckender Haut durch gestörte Hautbarriere.',
      fr: 'Affection cutanée inflammatoire non contagieuse causant sécheresse et démangeaisons.',
      es: 'Afección inflamatoria cutánea no contagiosa que causa sequedad, picazón y enrojecimiento.',
      zh: '因皮肤屏障功能障碍导致的非传染性炎症性皮肤病，表现为干燥、瘙痒与红斑。',
      ko: '피부 장벽 기능 약화로 건조감과 가려움증, 염증이 나타나는 비전염성 피부 질환입니다.',
      ja: '皮膚バリア機能の低下により乾燥や強いかゆみ・湿疹が生じる非感染性の皮膚疾患です。'
    },
    symptoms: {
      en: ['Dry, scaly patches', 'Intense itching', 'Redness in skin folds'],
      uz: ['Quruq va po‘stloqli dog‘lar', 'Kuchli qichishish', 'Burmalarda qizarish'],
      ru: ['Сухие шелушащиеся очаги', 'Сильный зуд', 'Покраснение в складках кожи'],
      tr: ['Kuru pullu plaklar', 'Şiddetli kaşıntı', 'Eklem kıvrımlarında kızarıklık'],
      ar: ['بقع جافة متقشرة', 'حكة شديدة', 'احمرار في ثنايا الجلد'],
      de: ['Trockene schuppende Stellen', 'Starker Juckreiz', 'Rötung in Gelenkbeugen'],
      fr: ['Plaques sèches et squameuses', 'Démangeaisons intenses', 'Rougeurs dans les plis'],
      es: ['Parches secos y escamosos', 'Picazón intensa', 'Enrojecimiento en pliegues'],
      zh: ['皮肤干燥脱屑', '剧烈瘙痒', '屈侧皮肤红斑'],
      ko: ['건조하고 각질이 일어나는 병변', '심한 가려움', '피부 접힘 부위 홍반'],
      ja: ['乾燥した鱗屑斑', '強いかゆみ', '関節屈側の発赤']
    },
    riskFactors: {
      en: 'Family history of allergies or asthma, dry climate, harsh soaps, and wool fabrics.',
      uz: 'Allergiyaga irsiy moyillik, quruq iqlim va qattiq sovunlar.',
      ru: 'Семейная склонность к аллергии, сухой воздух и раздражающие моющие средства.',
      tr: 'Ailede alerji öyküsü, kuru hava ve sert temizleyiciler.',
      ar: 'تاريخ عائلي للحساسية، الجو الجاف والمنظفات القاسية.',
      de: 'Familiäre Allergieneigung, trockene Luft und reizende Seifen.',
      fr: 'Terrain allergique familial, air sec et savons irritants.',
      es: 'Antecedentes familiares de alergia, clima seco y jabones agresivos.',
      zh: '过敏家族史、干燥气候、刺激性洗护用品及羊毛织物摩擦。',
      ko: '알레르기 가족력, 건조한 환경, 자극적인 세정제.',
      ja: 'アレルギー家族歴、乾燥気候、刺激の強い洗浄剤。'
    },
    urgentCare: {
      en: 'Seek medical care if skin develops yellow crusting, oozing pus, or spreading warmth and fever.',
      uz: 'Terida yiringli qobiq, suyuqlik ajralishi yoki isitma paydo bo‘lsa shifokorga murojaat qiling.',
      ru: 'Обратитесь к врачу при появлении жёлтых корочек, гноя или повышении температуры.',
      tr: 'Sarı kabuklanma, akıntı veya ateş gelişirse doktora başvurun.',
      ar: 'راجع الطبيب إذا ظهرت قشور صفراء أو إفرازات صديدية أو حمى.',
      de: 'Bei gelblichen Krusten, Nässen oder Fieber ärztlich behandeln lassen.',
      fr: 'Consultez en cas de croûtes jaunâtres, suintement purulent ou fièvre.',
      es: 'Acuda al médico si hay costras amarillas, pus o fiebre.',
      zh: '若皮损出现黄色结痂、渗脓、红肿热痛扩大或伴发热，请及时就医。',
      ko: '노란 딱지, 고름, 발열 등 이차 감염 징후가 있으면 진료를 받으세요.',
      ja: '黄色いかさぶた、膿、熱感の広がりや発熱がある場合は受診してください。'
    }
  },
  {
    id: 'psoriasis',
    categoryId: 'skin',
    departmentId: 'dermatology',
    image: 'images/dept-dermatology.svg',
    names: {
      en: 'Plaque Psoriasis', uz: 'Psoriaz', ru: 'Псориаз',
      tr: 'Sedef Hastalığı (Psoriasis)', ar: 'الصدفية', de: 'Schuppenflechte (Psoriasis)',
      fr: 'Psoriasis en plaques', es: 'Psoriasis en placas', zh: '银屑病', ko: '건선', ja: '尋常性乾癬'
    },
    descriptions: {
      en: 'An immune-mediated skin condition accelerating skin cell turnover, forming well-defined raised plaques with silvery scales.',
      uz: 'Teri hujayralari yangilanishini tezlashtiruvchi va kumushsimon tangachali pilakchalar hosil qiluvchi immun holat.',
      ru: 'Иммуноопосредованное неинфекционное заболевание с образованием чётких бляшек с серебристыми чешуйками.',
      tr: 'Cilt hücresi yenilenmesini hızlandıran, gümüş renkli pullu plaklarla seyreden bağışıklık temelli cilt durumu.',
      ar: 'حالة مناعية غير معدية تسرّع تجدد خلايا الجلد مكونة لويحات محددة بقشور فضية.',
      de: 'Immunvermittelte Hauterkrankung mit scharf begrenzten, silbrig schuppenden Plaques.',
      fr: 'Maladie inflammatoire immunitaire formant des plaques érythémato-squameuses.',
      es: 'Afección cutánea inmunomediada que forma placas elevadas con escamas plateadas.',
      zh: '免疫介导的慢性非传染性皮肤病，表现为边界清晰的红斑及银白色鳞屑。',
      ko: '면역 매개성 피부 질환으로 경계가 뚜렷한 붉은 반점과 은백색 인설이 형성됩니다.',
      ja: '免疫の関与により皮膚細胞のターンオーバーが亢進し、銀白色の鱗屑を伴う紅斑を生じます。'
    },
    symptoms: {
      en: ['Raised red plaques', 'Silvery-white scales', 'Nail pitting or joint stiffness'],
      uz: ['Qizil pilakchalar', 'Kumushrang tangachalar', 'Tirnoq o‘zgarishi'],
      ru: ['Приподнятые красные бляшки', 'Серебристые чешуйки', 'Изменения ногтей'],
      tr: ['Kabarık kırmızı plaklar', 'Gümüş beyazı pullanma', 'Tırnak çukurlaşması'],
      ar: ['لويحات حمراء بارزة', 'قشور فضية', 'تغيرات الأظافر أو تيبس المفاصل'],
      de: ['Gerötete Plaques', 'Silbrig-weiße Schuppen', 'Nagelveränderungen'],
      fr: ['Plaques rouges épaisses', 'Squames blanc argenté', 'Atteinte unguéale'],
      es: ['Placas rojas elevadas', 'Escamas plateadas', 'Cambios en las uñas'],
      zh: ['边界清楚的红色斑块', '银白色鳞屑', '指甲点状凹陷或关节僵硬'],
      ko: ['융기된 붉은 판', '은백색 각질', '손톱 함몰 또는 관절 뻣뻣함'],
      ja: ['境界明瞭な紅斑', '銀白色の鱗屑', '爪の点状陥凹・関節痛']
    },
    riskFactors: {
      en: 'Genetic susceptibility, streptococcal throat infections, skin trauma, and stress.',
      uz: 'Irsiyat, tomoq infeksiyalari, teri shikastlanishi va stress.',
      ru: 'Генетическая предрасположенность, инфекции, травмы кожи и стресс.',
      tr: 'Genetik yatkınlık, enfeksiyonlar, cilt travması ve stres.',
      ar: 'الاستعداد الجيني، التهابات الحلق، إصابات الجلد والتوتر.',
      de: 'Genetik, Infekte, Hautverletzungen und Stress.',
      fr: 'Prédisposition génétique, infections, traumatismes cutanés et stress.',
      es: 'Predisposición genética, infecciones, trauma cutáneo y estrés.',
      zh: '遗传易感性、链球菌感染、皮肤外伤及精神应激。',
      ko: '유전적 소인, 인후 감염, 피부 외상 및 스트레스.',
      ja: '遺伝的素因、感染症、皮膚への刺激、ストレス。'
    },
    urgentCare: {
      en: 'Seek prompt evaluation if joint swelling develops (psoriatic arthritis) or widespread skin redness occurs.',
      uz: 'Bo‘g‘imlar shishishi yoki keng qizarish paydo bo‘lsa shifokorga murojaat qiling.',
      ru: 'Обратитесь к врачу при опухании суставов или распространении покраснения на большую площадь тела.',
      tr: 'Eklem şişliği veya yaygın cilt kızarıklığı gelişirse uzman değerlendirmesi alın.',
      ar: 'اطلب التقييم الطبي عند تورم المفاصل أو احمرار الجلد الواسع.',
      de: 'Bei Gelenkschwellungen oder großflächiger Rötung rasch dermatologisch vorstellen.',
      fr: 'Consultez rapidement en cas de gonflement articulaire ou de rougeur généralisée.',
      es: 'Busque evaluación si aparece inflamación articular o enrojecimiento generalizado.',
      zh: '若出现关节肿痛或全身弥漫性红斑，请及时就诊。',
      ko: '관절 부종이 동반되거나 전신 홍반으로 번지면 즉시 진료를 받으세요.',
      ja: '関節の腫れや全身に広がる発赤がみられる場合は速やかに受診してください。'
    }
  },

  /* 6. Bone and Joint Diseases */
  {
    id: 'osteoarthritis',
    categoryId: 'bone',
    departmentId: 'orthopedics',
    image: 'images/dept-orthopedics.svg',
    names: {
      en: 'Knee & Hip Osteoarthritis', uz: 'Osteoartroz', ru: 'Остеоартроз суставов',
      tr: 'Osteoartrit (Eklem Kireçlenmesi)', ar: 'خشونة المفاصل (الفصال العظمي)', de: 'Arthrose (Gelenkverschleiß)',
      fr: 'Arthrose', es: 'Osteoartritis (Artrosis)', zh: '骨关节炎', ko: '골관절염', ja: '変形性関節症'
    },
    descriptions: {
      en: 'Progressive wear of protective joint cartilage leading to stiffness, discomfort during movement, and reduced mobility.',
      uz: 'Bo‘g‘im tog‘ayining asta-sekin yemirilishi oqibatida harakatda og‘riq va qotish kuzatilishi.',
      ru: 'Постепенное истончение суставного хряща, вызывающее скованность и боль при движении.',
      tr: 'Eklem kıkırdağının aşınması sonucu hareketle ağrı ve sertliğe yol açan dejeneratif eklem durumu.',
      ar: 'تآكل تدريجي في غضروف المفصل يؤدي إلى تيبس وألم أثناء الحركة.',
      de: 'Fortschreitender Knorpelabbau in Gelenken mit Steifigkeit und Bewegungsschmerz.',
      fr: 'Usure progressive du cartilage articulaire causant raideur et douleur mécanique.',
      es: 'Desgaste progresivo del cartílago articular que causa rigidez y dolor al moverse.',
      zh: '关节软骨退行性磨损导致关节僵硬、活动疼痛及活动度下降。',
      ko: '관절 연골이 점진적으로 마모되어 뻣뻣함과 움직임 시 통증을 유발하는 질환입니다.',
      ja: '関節軟骨の摩耗により、こわばりや動作時の痛みが生じる疾患です。'
    },
    symptoms: {
      en: ['Joint aching after activity', 'Morning stiffness (<30 min)', 'Crepitus or mild swelling'],
      uz: ['Yuklamadan keyin bo‘g‘im og‘rig‘i', 'Ertalabki qotish', 'Bo‘g‘im shishishi'],
      ru: ['Боль при нагрузке', 'Утренняя скованность до 30 мин', 'Хруст и умеренный отёк'],
      tr: ['Aktivite sonrası eklem ağrısı', 'Sabah sertliği', 'Eklemde ses veya şişlik'],
      ar: ['ألم المفصل بعد النشاط', 'تيبس صباحي قصير', 'طقطقة أو تورم خفيف'],
      de: ['Belastungsschmerz', 'Morgensteifigkeit (<30 Min.)', 'Gelenkreiben oder Schwellung'],
      fr: ['Douleur à l’effort', 'Raideur matinale brève', 'Craquements ou gonflement'],
      es: ['Dolor tras la actividad', 'Rigidez matutina breve', 'Chasquidos o hinchazón'],
      zh: ['活动后关节疼痛', '晨僵（通常小于30分钟）', '关节摩擦感或轻度肿胀'],
      ko: ['활동 후 관절통', '아침 뻣뻣함(30분 미만)', '관절 마찰음 또는 부종'],
      ja: ['動作後の関節痛', '短時間の朝のこわばり', '関節の軋轢音や腫れ']
    },
    riskFactors: {
      en: 'Advancing age, prior joint injury, excess body weight, and repetitive joint loading.',
      uz: 'Yosh o‘tishi, eski jarohatlar, ortiqcha vazn va og‘ir yuklamalar.',
      ru: 'Возраст, перенесённые травмы суставов, избыточный вес и чрезмерные нагрузки.',
      tr: 'İleri yaş, geçmiş eklem yaralanmaları ve fazla kilo.',
      ar: 'تقدم السن، إصابات المفاصل السابقة، زيادة الوزن والإجهاد المتكرر.',
      de: 'Alter, frühere Verletzungen, Übergewicht und mechanische Überlastung.',
      fr: 'Âge, antécédents traumatiques, surpoids et sollicitations répétées.',
      es: 'Edad, lesiones previas, sobrepeso y carga repetitiva.',
      zh: '年龄增长、既往关节外伤、超重及长期关节负重。',
      ko: '노화, 과거 관절 손상, 과체중 및 반복적인 관절 부하.',
      ja: '加齢、過去の関節外傷、肥満、反復的な関節負荷。'
    },
    urgentCare: {
      en: 'Seek prompt care for a hot, red, severely swollen joint with fever, or sudden inability to bear weight.',
      uz: 'Bo‘g‘im qizib qizarsa, isitma chiqsa yoki oyoqqa tura olmasangiz zudlik bilan murojaat qiling.',
      ru: 'Срочно к врачу при горячем красном суставе с температурой или невозможности опереться на ногу.',
      tr: 'Sıcak, kızarık, şiddetli şiş eklem ve ateş varsa acile başvurun.',
      ar: 'اطلب الرعاية العاجلة لمفصل ساخن ومحمر ومتورم مع حمى أو عدم القدرة على المشي.',
      de: 'Bei heißem, gerötetem Gelenk mit Fieber sofort ärztlich abklären.',
      fr: 'Consultez en urgence en cas d’articulation chaude, rouge et fébrile.',
      es: 'Acuda pronto si la articulación está caliente, roja y con fiebre.',
      zh: '若关节突发红肿热痛伴发热或无法负重，请立即就医。',
      ko: '관절이 붉고 뜨겁게 붓거나 발열, 체중 부하 불가가 나타나면 즉시 진료를 받으세요.',
      ja: '関節が赤く熱を持って腫れ発熱を伴う場合や体重をかけられない場合は直ちに受診してください。'
    }
  },
  {
    id: 'osteoporosis',
    categoryId: 'bone',
    departmentId: 'orthopedics',
    image: 'images/dept-orthopedics.svg',
    names: {
      en: 'Osteoporosis', uz: 'Osteoporoz', ru: 'Остеопороз',
      tr: 'Osteoporoz (Kemik Erimesi)', ar: 'هشاشة العظام', de: 'Osteoporose',
      fr: 'Ostéoporose', es: 'Osteoporosis', zh: '骨质疏松症', ko: '골다공증', ja: '骨粗鬆症'
    },
    descriptions: {
      en: 'A metabolic bone disorder marked by reduced bone mineral density, increasing susceptibility to fractures.',
      uz: 'Suyak mineral zichligining pasayishi va sinish xavfining ortishi bilan kechuvchi metabolik holat.',
      ru: 'Снижение минеральной плотности костной ткани, повышающее риск переломов даже при лёгких травмах.',
      tr: 'Kemik mineral yoğunluğunun azalması ve kırık riskinin artmasıyla karakterize kemik hastalığı.',
      ar: 'اضطراب في العظام يتميز بانخفاض كثافتها المعدنية مما يزيد خطر الكسور.',
      de: 'Stoffwechselerkrankung der Knochen mit verminderter Knochendichte und erhöhtem Frakturrisiko.',
      fr: 'Fragilité osseuse liée à une diminution de la densité minérale osseuse.',
      es: 'Trastorno óseo con disminución de densidad mineral que aumenta el riesgo de fracturas.',
      zh: '以骨矿物质密度降低、骨微结构破坏和骨折风险升高为特征的代谢性骨病。',
      ko: '골밀도가 감소하여 작은 충격에도 골절 위험이 높아지는 대사성 골질환입니다.',
      ja: '骨密度が低下し、骨折しやすくなる代謝性骨疾患です。'
    },
    symptoms: {
      en: ['Silent until a fracture occurs', 'Gradual height loss', 'Back pain from vertebral compression'],
      uz: ['Ko‘pincha sinishgacha belgisiz', 'Bo‘y qisqarishi', 'Umurtqa og‘rig‘i'],
      ru: ['Часто бессимптомно до перелома', 'Снижение роста', 'Боль в спине'],
      tr: ['Kırık olana dek sessiz seyir', 'Boy kısalması', 'Sırt ağrısı'],
      ar: ['صامتة حتى حدوث كسر', 'نقص تدريجي في الطول', 'ألم في الظهر'],
      de: ['Oft symptomlos bis zum Bruch', 'Größenverlust', 'Rückenschmerzen'],
      fr: ['Silencieuse jusqu’à la fracture', 'Perte de taille', 'Douleurs dorsales'],
      es: ['Silenciosa hasta una fractura', 'Pérdida de estatura', 'Dolor de espalda'],
      zh: ['早期常无症状', '身高逐渐变矮', '椎体压缩引起的腰背痛'],
      ko: ['골절 전까지 무증상', '점진적 키 감소', '척추 압박으로 인한 요통'],
      ja: ['骨折まで無症状が多い', '身長の低下', '圧迫骨折による背部痛']
    },
    riskFactors: {
      en: 'Post-menopausal estrogen decline, low vitamin D/calcium, sedentary lifestyle, and long-term steroids.',
      uz: 'Menopauza, D vitamini va kalsiy yetishmovchiligi, kamharakatlilik.',
      ru: 'Постменопауза, дефицит витамина D и кальция, низкая активность и длительный приём стероидов.',
      tr: 'Menopoz sonrası dönem, D vitamini eksikliği ve hareketsiz yaşam.',
      ar: 'انخفاض الإستروجين بعد انقطاع الطمث، نقص فيتامين د والكالسيوم وقلة الحركة.',
      de: 'Postmenopause, Vitamin-D-/Kalziummangel, Bewegungsmangel und Kortisontherapie.',
      fr: 'Ménopause, carence en vitamine D/calcium, sédentarité.',
      es: 'Posmenopausia, déficit de vitamina D y calcio, sedentarismo.',
      zh: '绝经后雌激素下降、维生素D与钙缺乏、缺乏运动及长期使用激素。',
      ko: '폐경 후 에스트로겐 감소, 비타민 D·칼슘 부족, 운동 부족.',
      ja: '閉経後のエストロゲン低下、ビタミンD・カルシウム不足、運動不足。'
    },
    urgentCare: {
      en: 'Seek immediate orthopedic care after any fall resulting in hip, wrist, or sudden severe spine pain.',
      uz: 'Yiqilishdan keyin son, bilak yoki umurtqada kuchli og‘riq bo‘lsa zudlik bilan travmatologga murojaat qiling.',
      ru: 'Срочно обратитесь к травматологу после падения с болью в бедре, запястье или позвоночнике.',
      tr: 'Düşme sonrası kalça, el bileği veya şiddetli sırt ağrısı gelişirse acile başvurun.',
      ar: 'اطلب الرعاية العاجلة بعد أي سقوط يسبب ألماً شديداً في الورك أو الرسغ أو الظهر.',
      de: 'Nach Stürzen mit Hüft-, Handgelenks- oder starken Rückenschmerzen sofort ärztlich abklären.',
      fr: 'Consultez immédiatement après une chute provoquant douleur de hanche, poignet ou dos.',
      es: 'Busque atención inmediata tras caídas con dolor en cadera, muñeca o columna.',
      zh: '跌倒后若出现髋部、腕部或脊柱剧痛，请立即骨科急诊。',
      ko: '낙상 후 고관절·손목·척추에 심한 통증이 생기면 즉시 정형외과 진료를 받으세요.',
      ja: '転倒後に股関節・手首・背骨に強い痛みが生じた場合は直ちに受診してください。'
    }
  },

  /* 7. Eye Diseases */
  {
    id: 'cataract',
    categoryId: 'eye',
    departmentId: 'ophthalmology',
    image: 'images/dept-ophthalmology.svg',
    names: {
      en: 'Cataract', uz: 'Katarakta', ru: 'Катаракта',
      tr: 'Katarakt', ar: 'إعتام عدسة العين (المياه البيضاء)', de: 'Grauer Star (Katarakt)',
      fr: 'Cataracte', es: 'Catarata', zh: '白内障', ko: '백내장', ja: '白内障'
    },
    descriptions: {
      en: 'Gradual clouding of the eye’s natural crystalline lens, causing blurred vision and glare sensitivity.',
      uz: 'Ko‘z gavharining asta-sekin xiralashishi natijasida ko‘rishning pasayishi va yorug‘likdan qamashish.',
      ru: 'Постепенное помутнение хрусталика глаза, приводящее к нечёткому зрению и бликам.',
      tr: 'Gözün doğal merceğinin bulanıklaşması sonucu görme bulanıklığı ve kamaşmaya yol açan durum.',
      ar: 'تعتم تدريجي في عدسة العين الطبيعية يسبب تشوش الرؤية وحساسية للوهج.',
      de: 'Zunehmende Eintrübung der Augenlinse mit verschwommenem Sehen und Blendempfindlichkeit.',
      fr: 'Opacification progressive du cristallin entraînant une baisse d’acuité visuelle.',
      es: 'Opacidad gradual del cristalino que causa visión borrosa y deslumbramiento.',
      zh: '晶状体逐渐混浊导致视物模糊、眩光及对比度下降。',
      ko: '눈의 수정체가 점차 혼탁해져 시야가 흐려지고 눈부심이 심해지는 질환입니다.',
      ja: '水晶体が徐々に濁り、視界のかすみやまぶしさを生じる疾患です。'
    },
    symptoms: {
      en: ['Cloudy or foggy vision', 'Halos around headlights at night', 'Faded color perception'],
      uz: ['Tumanli ko‘rish', 'Tunda chiroqlar atrofida halqa', 'Ranglar xiralashishi'],
      ru: ['Туман перед глазами', 'Ореолы вокруг фар ночью', 'Снижение яркости цветов'],
      tr: ['Bulanık görme', 'Gece ışık etrafında haleler', 'Renklerin soluklaşması'],
      ar: ['رؤية ضبابية', 'هالات حول الأضواء ليلاً', 'بهتان الألوان'],
      de: ['Verschwommenes Sehen', 'Lichthöfe bei Nacht', 'Verblasste Farben'],
      fr: ['Vision voilée', 'Halos nocturnes', 'Couleurs ternies'],
      es: ['Visión nublada', 'Halos alrededor de luces', 'Colores apagados'],
      zh: ['视物朦胧', '夜间车灯周围出现光晕', '色彩分辨减弱'],
      ko: ['안개 낀 듯한 시야', '야간 빛 번짐', '색감 저하'],
      ja: ['かすみ目', '夜間の光輪（ハロー）', '色の鮮やかさ低下']
    },
    riskFactors: {
      en: 'Aging, prolonged UV exposure, diabetes, smoking, and long-term corticosteroid use.',
      uz: 'Yosh o‘tishi, ultrabinafsha nurlar, qandli diabet va chekish.',
      ru: 'Возраст, ультрафиолетовое излучение, диабет, курение и приём кортикостероидов.',
      tr: 'Yaşlanma, UV maruziyeti, diyabet, sigara ve kortikosteroid kullanımı.',
      ar: 'التقدم في العمر، التعرض للأشعة فوق البنفسجية، السكري والتدخين.',
      de: 'Alter, UV-Strahlung, Diabetes, Rauchen und Kortison.',
      fr: 'Âge, rayons UV, diabète, tabac et corticoïdes.',
      es: 'Envejecimiento, exposición UV, diabetes y tabaquismo.',
      zh: '年龄增长、长期紫外线照射、糖尿病、吸烟及激素用药。',
      ko: '노화, 자외선 노출, 당뇨병, 흡연 및 스테로이드 사용.',
      ja: '加齢、紫外線曝露、糖尿病、喫煙、ステロイド長期使用。'
    },
    urgentCare: {
      en: 'Seek urgent eye care for sudden vision loss, flashes of light, floaters, or severe eye pain.',
      uz: 'Ko‘rishning to‘satdan yo‘qolishi, chaqnashlar yoki kuchli ko‘z og‘rig‘ida darhol oftalmologga murojaat qiling.',
      ru: 'Срочно к офтальмологу при внезапной потере зрения, вспышках или острой боли в глазу.',
      tr: 'Ani görme kaybı, ışık çakmaları veya şiddetli göz ağrısında acil göz muayenesi gerekir.',
      ar: 'اطلب رعاية عيون عاجلة عند فقدان البصر المفاجئ أو رؤية ومضات أو ألم شديد بالعين.',
      de: 'Bei plötzlichem Sehverlust, Lichtblitzen oder starken Augenschmerzen sofort Augenarzt aufsuchen.',
      fr: 'Consultez en urgence en cas de baisse brutale de vision, flashs ou douleur oculaire.',
      es: 'Acuda de urgencia ante pérdida súbita de visión, destellos o dolor ocular intenso.',
      zh: '若出现突发视力丧失、闪光感、大量飞蚊或剧烈眼痛，请立即眼科急诊。',
      ko: '갑작스러운 시력 상실, 광시증, 심한 안통이 있으면 즉시 안과 응급 진료를 받으세요.',
      ja: '急激な視力低下、光視症、激しい眼痛がある場合は直ちに眼科を受診してください。'
    }
  },
  {
    id: 'glaucoma',
    categoryId: 'eye',
    departmentId: 'ophthalmology',
    image: 'images/dept-ophthalmology.svg',
    names: {
      en: 'Glaucoma', uz: 'Glaukoma', ru: 'Глаукома',
      tr: 'Glokom (Göz Tansiyonu)', ar: 'الجلوكوما (المياه الزرقاء)', de: 'Grüner Star (Glaukom)',
      fr: 'Glaucome', es: 'Glaucoma', zh: '青光眼', ko: '녹내장', ja: '緑内障'
    },
    descriptions: {
      en: 'Optic nerve damage often associated with elevated intraocular pressure, gradually affecting peripheral vision.',
      uz: 'Ko‘pincha ko‘z ichki bosimining oshishi bilan bog‘liq bo‘lib, ko‘ruv nervini shikastlaydigan kasallik.',
      ru: 'Повреждение зрительного нерва, часто связанное с повышенным внутриглазным давлением и сужением поля зрения.',
      tr: 'Çoğunlukla yüksek göz içi basıncıyla ilişkili olarak görme sinirine zarar veren ilerleyici göz hastalığı.',
      ar: 'تلف العصب البصري المرتبط غالباً بارتفاع ضغط العين مما يؤثر تدريجياً على الرؤية المحيطية.',
      de: 'Schädigung des Sehnervs, meist durch erhöhten Augeninnendruck mit Gesichtsfeldausfällen.',
      fr: 'Atteinte du nerf optique liée à la pression intraoculaire réduisant le champ visuel.',
      es: 'Daño del nervio óptico asociado a presión intraocular elevada que afecta la visión periférica.',
      zh: '多与眼压升高相关的视神经损害，可逐渐损伤周边视野。',
      ko: '안압 상승 등으로 시신경이 손상되어 주변 시야가 점차 좁아지는 질환입니다.',
      ja: '主に眼圧上昇に伴い視神経が障害され、視野が徐々に欠けていく疾患です。'
    },
    symptoms: {
      en: ['Silent early peripheral loss', 'Tunnel vision in later stages', 'Sudden eye pain & nausea (acute type)'],
      uz: ['Erta bosqichda sezilmasdan chetki ko‘rish pasayishi', 'Tunnel ko‘rish', 'O‘tkir shaklda kuchli ko‘z og‘rig‘i'],
      ru: ['Незаметное сужение бокового зрения', 'Туннельное зрение', 'Острая боль и тошнота (острый приступ)'],
      tr: ['Sessiz çevresel görme kaybı', 'Tünel görüşü', 'Akut tipte şiddetli göz ağrısı'],
      ar: ['فقدان صامت للرؤية المحيطية', 'رؤية نفقية', 'ألم عين حاد وغثيان في النوع الحاد'],
      de: ['Unbemerkte Gesichtsfeldausfälle', 'Tunnelblick', 'Starker Augenschmerz (Glaukomanfall)'],
      fr: ['Perte silencieuse du champ périphérique', 'Vision tubulaire', 'Douleur aiguë (fermeture d’angle)'],
      es: ['Pérdida silenciosa periférica', 'Visión en túnel', 'Dolor ocular súbito (tipo agudo)'],
      zh: ['早期无症状视野缺损', '晚期管状视野', '急性期剧烈眼痛伴恶心'],
      ko: ['초기 무증상 주변 시야 결손', '터널 시야', '급성 발작 시 심한 안통·구역'],
      ja: ['自覚しにくい周辺視野欠損', '進行期の求心性視野狭窄', '急性発作時の激痛・悪心']
    },
    riskFactors: {
      en: 'Elevated eye pressure, age over 40, family history of glaucoma, diabetes, and high myopia.',
      uz: 'Yuqori ko‘z bosimi, 40 yoshdan oshish, irsiyat va diabet.',
      ru: 'Высокое внутриглазное давление, возраст старше 40 лет, наследственность и диабет.',
      tr: 'Yüksek göz tansiyonu, 40 yaş üzeri, aile öyküsü ve diyabet.',
      ar: 'ارتفاع ضغط العين، العمر فوق 40، التاريخ العائلي والسكري.',
      de: 'Erhöhter Augeninnendruck, Alter >40, Vererbung und Diabetes.',
      fr: 'Pression oculaire élevée, âge >40 ans, hérédité et diabète.',
      es: 'Presión ocular alta, edad >40, antecedentes familiares y diabetes.',
      zh: '高眼压、40岁以上、青光眼家族史、糖尿病及高度近视。',
      ko: '높은 안압, 40세 이상, 가족력, 당뇨병 및 고도근시.',
      ja: '高眼圧、40歳以上、家族歴、糖尿病、強度近視。'
    },
    urgentCare: {
      en: 'Sudden severe eye pain, headache, rainbow halos, and blurred vision require emergency ophthalmology care within hours.',
      uz: 'To‘satdan kuchli ko‘z og‘rig‘i va bosh og‘rig‘i paydo bo‘lsa bir necha soat ichida shoshilinch oftalmologga murojaat qiling.',
      ru: 'Острая боль в глазу, головная боль и радужные круги требуют экстренной помощи офтальмолога в ближайшие часы.',
      tr: 'Ani şiddetli göz ağrısı, baş ağrısı ve gökkuşağı haleleri acil müdahale gerektirir.',
      ar: 'ألم العين الحاد المفاجئ مع الصداع ورؤية هالات ملونة يتطلب طوارئ العيون خلال ساعات.',
      de: 'Plötzlicher starker Augenschmerz mit Übelkeit ist ein augenärztlicher Notfall!',
      fr: 'Douleur oculaire brutale avec nausées et halos : urgence ophtalmologique immédiate.',
      es: 'Dolor ocular súbito con halos y náuseas es emergencia oftalmológica inmediata.',
      zh: '突发剧烈眼痛、头痛、虹视及视力骤降属急性闭角型青光眼急症，需数小时内急救。',
      ko: '갑작스러운 심한 안통, 두통, 무지개 달무리 현상은 수 시간 내 응급 치료가 필요합니다.',
      ja: '突然の激しい眼痛・頭痛・虹視症は数時間以内の緊急治療が必要な急性発作です。'
    }
  },

  /* 8. Infectious Diseases */
  {
    id: 'influenza',
    categoryId: 'infectious',
    departmentId: 'internal',
    image: 'images/dept-internal.svg',
    names: {
      en: 'Seasonal Influenza (Flu)', uz: 'Mavsumiy gripp', ru: 'Сезонный грипп',
      tr: 'Mevsimsel Grip (İnfluenza)', ar: 'الإنفلونزا الموسمية', de: 'Saisonale Influenza (Grippe)',
      fr: 'Grippe saisonnière', es: 'Gripe estacional (Influenza)', zh: '季节性流行性感冒', ko: '계절성 인플루엔자(독감)', ja: '季節性インフルエンザ'
    },
    descriptions: {
      en: 'An acute contagious viral respiratory infection causing sudden fever, body aches, and fatigue, preventable through annual vaccination.',
      uz: 'To‘satdan isitma, tana og‘rig‘i va holsizlik bilan kechuvchi yuqumli virusli nafas yo‘li infeksiyasi.',
      ru: 'Острая вирусная инфекция дыхательных путей с внезапной лихорадкой, ломотой в теле и слабостью.',
      tr: 'Ani ateş, kas ağrısı ve halsizliğe yol açan bulaşıcı viral solunum yolu enfeksiyonu.',
      ar: 'عدوى فيروسية حادة في الجهاز التنفسي تسبب حمى مفاجئة وآلاماً في الجسم ويمكن الوقاية منها بالتطعيم السنوي.',
      de: 'Akute ansteckende Virusinfektion der Atemwege mit plötzlichem Fieber und Gliederschmerzen.',
      fr: 'Infection virale aiguë contagieuse provoquant fièvre brutale, courbatures et fatigue.',
      es: 'Infección viral respiratoria aguda contagiosa con fiebre súbita y dolores corporales.',
      zh: '由流感病毒引起的急性呼吸道传染病，起病急、高热乏力，可通过年度接种疫苗预防。',
      ko: '갑작스러운 발열과 근육통, 피로를 유발하는 전염성 호흡기 바이러스 감염병입니다.',
      ja: '突然の高熱や全身倦怠感を引き起こす感染力の高い呼吸器ウイルス感染症です。'
    },
    symptoms: {
      en: ['Sudden high fever', 'Muscle & joint aches', 'Dry cough & exhaustion'],
      uz: ['To‘satdan yuqori isitma', 'Mushak va bo‘g‘im og‘rig‘i', 'Quruq yo‘tal va holsizlik'],
      ru: ['Резкий подъём температуры', 'Ломота в мышцах', 'Сухой кашель и слабость'],
      tr: ['Ani yüksek ateş', 'Kas ve eklem ağrıları', 'Kuru öksürük ve bitkinlik'],
      ar: ['حمى مفاجئة', 'آلام العضلات والمفاصل', 'سعال جاف وإرهاق'],
      de: ['Plötzliches hohes Fieber', 'Gliederschmerzen', 'Trockener Husten & Abgeschlagenheit'],
      fr: ['Fièvre élevée brutale', 'Courbatures', 'Toux sèche et fatigue'],
      es: ['Fiebre alta repentina', 'Dolores musculares', 'Tos seca y agotamiento'],
      zh: ['突发高热', '全身肌肉酸痛', '干咳与明显乏力'],
      ko: ['갑작스러운 고열', '근육통 및 관절통', '마른기침과 심한 피로'],
      ja: ['突然の高熱', '筋肉痛・関節痛', '乾いた咳と強い倦怠感']
    },
    riskFactors: {
      en: 'Lack of annual vaccination, crowded indoor spaces, young children, elderly, and chronic conditions.',
      uz: 'Emlanmaslik, gavjum yopiq joylar va surunkali kasalliklar.',
      ru: 'Отсутствие вакцинации, тесные помещения, хронические заболевания.',
      tr: 'Aşı eksikliği, kalabalık kapalı alanlar ve kronik hastalıklar.',
      ar: 'عدم تلقي اللقاح السنوي، الأماكن المغلقة المزدحمة والأمراض المزمنة.',
      de: 'Fehlende Impfung, Menschenansammlungen und Vorerkrankungen.',
      fr: 'Absence de vaccination, lieux clos et fragilité chronique.',
      es: 'Falta de vacunación, espacios cerrados y enfermedades crónicas.',
      zh: '未接种流感疫苗、密闭拥挤环境、儿童老人及慢性病患者。',
      ko: '백신 미접종, 밀집된 실내 환경, 소아·고령자 및 만성질환.',
      ja: 'ワクチン未接種、混雑した屋内、小児・高齢者、基礎疾患。'
    },
    urgentCare: {
      en: 'Seek urgent care for breathing difficulty, persistent chest pain, severe dehydration, or symptom rebound after brief recovery.',
      uz: 'Nafas qisishi, ko‘krak og‘rig‘i yoki kuchli suvsizlanishda zudlik bilan shifokorga murojaat qiling.',
      ru: 'Срочно к врачу при одышке, боли в груди или повторном подъёме температуры после улучшения.',
      tr: 'Nefes darlığı, göğüs ağrısı veya şiddetli sıvı kaybında acile başvurun.',
      ar: 'اطلب الرعاية العاجلة عند صعوبة التنفس أو ألم الصدر أو الجفاف الشديد.',
      de: 'Bei Atemnot, Brustschmerzen oder erneutem Fieberanstieg sofort ärztlich vorstellen.',
      fr: 'Consultez en urgence en cas de dyspnée, douleur thoracique ou reprise fébrile.',
      es: 'Acuda a urgencias ante dificultad respiratoria, dolor torácico o deshidratación.',
      zh: '若出现呼吸困难、持续胸痛、严重脱水或症状好转后再次恶化，请立即就医。',
      ko: '호흡곤란, 지속적 흉통, 심한 탈수 또는 호전 후 재악화 시 즉시 진료를 받으세요.',
      ja: '呼吸困難、持続する胸痛、強い脱水、一度解熱後の再悪化時は直ちに受診してください。'
    }
  },
  {
    id: 'viral-hepatitis-b',
    categoryId: 'infectious',
    departmentId: 'internal',
    image: 'images/dept-internal.svg',
    names: {
      en: 'Viral Hepatitis B', uz: 'Virusli gepatit B', ru: 'Вирусный гепатит B',
      tr: 'Viral Hepatit B', ar: 'التهاب الكبد الفيروسي ب', de: 'Virushepatitis B',
      fr: 'Hépatite virale B', es: 'Hepatitis viral B', zh: '乙型病毒性肝炎', ko: 'B형 바이러스 간염', ja: 'B型ウイルス性肝炎'
    },
    descriptions: {
      en: 'A vaccine-preventable viral liver infection transmitted through blood or bodily fluids, monitorable with modern antiviral care.',
      uz: 'Qon va tana suyuqliklari orqali yuqadigan, emlash bilan oldi olinadigan jigar infeksiyasi.',
      ru: 'Вирусное заболевание печени, передающееся через кровь, эффективно предупреждаемое вакцинацией.',
      tr: 'Kan veya vücut sıvılarıyla bulaşan, aşı ile önlenebilen viral karaciğer enfeksiyonu.',
      ar: 'عدوى فيروسية تصيب الكبد وتنتقل عبر الدم ويمكن الوقاية منها باللقاح وإدارتها طبياً.',
      de: 'Durch Impfung vermeidbare Virusinfektion der Leber, übertragen über Blut und Körperflüssigkeiten.',
      fr: 'Infection virale du foie évitable par la vaccination et suivie par traitement antiviral.',
      es: 'Infección hepática viral prevenible por vacuna y controlable con seguimiento médico.',
      zh: '经血液或体液传播的肝脏病毒感染，可通过疫苗有效预防并接受规范抗病毒管理。',
      ko: '혈액이나 체액을 통해 전파되며 백신으로 예방 가능한 바이러스성 간 감염 질환입니다.',
      ja: '血液や体液を介して感染する肝臓のウイルス感染症で、ワクチンにより予防可能です。'
    },
    symptoms: {
      en: ['Often asymptomatic chronically', 'Fatigue & loss of appetite', 'Jaundice (yellowing of eyes/skin)'],
      uz: ['Surunkali shaklda ko‘pincha belgisiz', 'Holsizlik va ishtahasizlik', 'Sariqlik'],
      ru: ['Часто бессимптомно', 'Слабость и потеря аппетита', 'Желтушность склер и кожи'],
      tr: ['Çoğunlukla sessiz seyir', 'Halsizlik ve iştahsızlık', 'Sarılık'],
      ar: ['غالباً بدون أعراض مزمنة', 'إرهاق وفقدان شهية', 'اصفرار العينين والجلد'],
      de: ['Oft lange symptomlos', 'Müdigkeit & Appetitverlust', 'Gelbfärbung von Haut/Augen'],
      fr: ['Souvent silencieuse', 'Fatigue et perte d’appétit', 'Ictère (jaunisse)'],
      es: ['A menudo asintomática', 'Fatiga y falta de apetito', 'Ictericia'],
      zh: ['慢性期常无明显症状', '乏力与食欲减退', '皮肤或巩膜黄染'],
      ko: ['만성 시 무증상인 경우가 많음', '피로 및 식욕부진', '황달'],
      ja: ['慢性期は無症状が多い', '倦怠感・食欲不振', '黄疸（皮膚や白目の黄染）']
    },
    riskFactors: {
      en: 'Unvaccinated exposure to unsterile needles, blood products, or vertical transmission.',
      uz: 'Emlanmaslik, steril bo‘lmagan tibbiy asboblar.',
      ru: 'Отсутствие прививки, нестерильные инструменты и контакт с инфицированной кровью.',
      tr: 'Aşısız temas, steril olmayan tıbbi aletler.',
      ar: 'عدم التطعيم، استخدام أدوات غير معقمة أو نقل دم غير مفحوص.',
      de: 'Fehlender Impfschutz und unsterile Instrumente.',
      fr: 'Absence de vaccination et matériel non stérile.',
      es: 'Falta de vacunación y exposición a material no estéril.',
      zh: '未接种疫苗、不洁注射或器械接触、血液暴露及母婴传播。',
      ko: '백신 미접종, 비멸균 기구 노출, 혈액 접촉.',
      ja: 'ワクチン未接種、不衛生な針・器具、血液曝露、母子感染。'
    },
    urgentCare: {
      en: 'Seek prompt care for sudden jaundice, severe abdominal pain, dark urine, or confusion.',
      uz: 'To‘satdan sariqlik, qorinda kuchli og‘riq yoki siydik qorayishida zudlik bilan shifokorga murojaat qiling.',
      ru: 'Срочно к врачу при резкой желтухе, сильной боли в животе или потемнении мочи.',
      tr: 'Ani sarılık, şiddetli karın ağrısı veya koyu idrar durumunda acilen başvurun.',
      ar: 'اطلب الرعاية الفورية عند اليرقان المفاجئ أو ألم البطن الحاد أو البول الداكن.',
      de: 'Bei akuter Gelbsucht, starken Bauchschmerzen oder Verwirrtheit sofort zum Arzt.',
      fr: 'Consultez rapidement en cas d’ictère aigu, douleur abdominale ou confusion.',
      es: 'Consulte pronto ante ictericia súbita, dolor abdominal intenso o confusión.',
      zh: '若出现急性黄疸、剧烈腹痛、浓茶样尿或意识改变，请立即就医。',
      ko: '급성 황달, 심한 복통, 짙은 소변 또는 의식 저하 시 즉시 진료를 받으세요.',
      ja: '急な黄疸、強い腹痛、褐色尿、意識障害がある場合は速やかに受診してください。'
    }
  },

  /* 9. Children's Health */
  {
    id: 'pediatric-otitis',
    categoryId: 'children',
    departmentId: 'pediatrics',
    image: 'images/dept-pediatrics.svg',
    names: {
      en: 'Pediatric Acute Otitis Media (Ear Infection)', uz: 'Bolalarda o‘tkir o‘rta otit', ru: 'Острый средний отит у детей',
      tr: 'Çocuklarda Akut Orta Kulak İltihabı', ar: 'التهاب الأذن الوسطى الحاد عند الأطفال', de: 'Mittelohrentzündung bei Kindern',
      fr: 'Otite moyenne aiguë de l’enfant', es: 'Otitis media aguda pediátrica', zh: '儿童急性中耳炎', ko: '소아 급성 중이염', ja: '小児急性中耳炎'
    },
    descriptions: {
      en: 'Common childhood middle-ear inflammation behind the eardrum, often following a viral cold or nasal congestion.',
      uz: 'Ko‘pincha shamollashdan keyin bolalarda nog‘ora parda ortidagi o‘rta quloq yallig‘lanishi.',
      ru: 'Распространённое у детей воспаление среднего уха, часто возникающее после ОРВИ.',
      tr: 'Çoğunlukla soğuk algınlığı sonrası gelişen yaygın çocukluk çağı orta kulak iltihabı.',
      ar: 'التهاب شائع في الأذن الوسطى خلف الطبلة لدى الأطفال، غالباً بعد نزلات البرد.',
      de: 'Häufige Entzündung des Mittelohrs bei Kindern, meist nach einem Atemwegsinfekt.',
      fr: 'Inflammation fréquente de l’oreille moyenne chez l’enfant, souvent après un rhume.',
      es: 'Inflamación frecuente del oído medio infantil, común tras un resfriado.',
      zh: '儿童常见中耳炎症，常继发于上呼吸道感冒或鼻塞之后。',
      ko: '감기 등 상기도 감염 후 소아에게 흔히 발생하는 중이 내 염증입니다.',
      ja: '風邪などの後に小児によくみられる鼓膜の奥（中耳）の炎症です。'
    },
    symptoms: {
      en: ['Ear tugging or ear pain', 'Fever & irritability', 'Restless sleep'],
      uz: ['Quloq og‘rig‘i yoki quloqni ushlash', 'Isitma va bezovtalik', 'Uyqu buzilishi'],
      ru: ['Боль в ухе, ребёнок тянется к уху', 'Температура и капризность', 'Беспокойный сон'],
      tr: ['Kulak ağrısı veya kulağı çekme', 'Ateş ve huzursuzluk', 'Uyku düzensizliği'],
      ar: ['شد الأذن أو ألم الأذن', 'حمى وتهيج', 'اضطراب النوم'],
      de: ['Ohrenschmerzen / ans Ohr fassen', 'Fieber & Unruhe', 'Schlechter Schlaf'],
      fr: ['Douleur à l’oreille', 'Fièvre et pleurs', 'Sommeil agité'],
      es: ['Dolor o tirón de oreja', 'Fiebre e irritabilidad', 'Sueño inquieto'],
      zh: ['耳痛或抓耳哭闹', '发热与烦躁', '夜间睡眠不安'],
      ko: ['귀 통증 또는 귀를 잡아당김', '발열 및 보챔', '수면 방해'],
      ja: ['耳痛・耳を触る仕草', '発熱・不機嫌', '夜間の不眠']
    },
    riskFactors: {
      en: 'Recent upper respiratory cold, shorter pediatric Eustachian tube, and daycare exposure.',
      uz: 'Yaqinda o‘tkazilgan shamollash va bolalar anatomik xususiyati.',
      ru: 'Недавняя простуда, анатомия слуховой трубы у малышей и посещение детского сада.',
      tr: 'Yakın zamanda geçirilen soğuk algınlığı ve kreş ortamı.',
      ar: 'نزلات البرد الحديثة وقصر قناة استاكيوس عند الأطفال.',
      de: 'Vorausgegangener Schnupfen und kindliche Anatomie der Ohrtrompete.',
      fr: 'Rhume récent et anatomie de la trompe d’Eustache chez l’enfant.',
      es: 'Resfriado reciente y trompa de Eustaquio corta en niños.',
      zh: '近期感冒、儿童咽鼓管较短平及托幼机构集体生活。',
      ko: '최근 감기, 소아의 짧은 이관 구조 및 어린이집 노출.',
      ja: '直近の風邪、小児特有の耳管構造、集団生活。'
    },
    urgentCare: {
      en: 'Seek prompt pediatric care for infants under 6 months, fluid/pus draining from the ear, or swelling behind the ear.',
      uz: '6 oylikdan kichik chaqaloqlarda, quloqdan suyuqlik oqsa yoki quloq orqasi shishsa darhol pediatrga ko‘rsating.',
      ru: 'Срочно к педиатру, если малышу меньше 6 месяцев, есть выделения из уха или отёк за ухом.',
      tr: '6 aydan küçük bebeklerde, kulaktan akıntı veya kulak arkasında şişlik varsa hemen doktora başvurun.',
      ar: 'اطلب رعاية عاجلة للرضع دون 6 أشهر أو عند خروج سوائل من الأذن أو تورم خلفها.',
      de: 'Bei Säuglingen unter 6 Monaten, Ausfluss aus dem Ohr oder Schwellung hinter dem Ohr sofort zum Arzt.',
      fr: 'Consultez rapidement si l’enfant a moins de 6 mois, un écoulement ou un gonflement rétro-auriculaire.',
      es: 'Acuda pronto si el bebé es menor de 6 meses, hay secreción o inflamación detrás de la oreja.',
      zh: '6月龄以下婴儿、耳道流液流脓或耳后红肿，请立即儿科/耳鼻喉科就诊。',
      ko: '6개월 미만 영아, 귀 분비물, 귀 뒤 부종이 있으면 즉시 소아과 진료를 받으세요.',
      ja: '生後6か月未満、耳だれ、耳の後ろの腫れがある場合は直ちに受診してください。'
    }
  },
  {
    id: 'childhood-anemia',
    categoryId: 'children',
    departmentId: 'pediatrics',
    image: 'images/dept-pediatrics.svg',
    names: {
      en: 'Iron-Deficiency Anemia in Children', uz: 'Bolalarda temir tanqisligi anemiyasi', ru: 'Железодефицитная анемия у детей',
      tr: 'Çocuklarda Demir Eksikliği Anemisi', ar: 'فقر الدم بعوز الحديد عند الأطفال', de: 'Eisenmangelanämie bei Kindern',
      fr: 'Anémie ferriprive chez l’enfant', es: 'Anemia ferropénica infantil', zh: '儿童缺铁性贫血', ko: '소아 철결핍성 빈혈', ja: '小児鉄欠乏性貧血'
    },
    descriptions: {
      en: 'Reduced hemoglobin levels due to insufficient iron for rapid childhood growth, affecting energy, immunity, and learning.',
      uz: 'Tez o‘sayotgan bolalarda temir yetishmasligi tufayli gemoglobin pasayishi va quvvat kamayishi.',
      ru: 'Снижение гемоглобина из-за нехватки железа в период активного роста ребёнка.',
      tr: 'Hızlı büyüme döneminde yetersiz demir alımına bağlı hemoglobin düşüklüğü.',
      ar: 'انخفاض الهيموجلوبين بسبب نقص الحديد اللازم للنمو السريع، مما يؤثر على النشاط والتركيز.',
      de: 'Verminderter Hämoglobinwert durch Eisenmangel im Wachstum.',
      fr: 'Baisse d’hémoglobine liée à un manque de fer durant la croissance de l’enfant.',
      es: 'Disminución de hemoglobina por falta de hierro durante el crecimiento infantil.',
      zh: '儿童快速生长期铁摄入不足或需求增加引起的血红蛋白下降，影响精力与注意力。',
      ko: '성장기 아동에게 철분이 부족해 혈색소가 감소하고 피로·집중력 저하를 유발하는 상태입니다.',
      ja: '成長期に必要な鉄分が不足し、ヘモグロビン値が低下する状態です。'
    },
    symptoms: {
      en: ['Pale skin & inner eyelids', 'Fatigue or reduced playfulness', 'Poor appetite or concentration'],
      uz: ['Teri va ko‘z ichining oqarishi', 'Tez charchash', 'Ishtaha va diqqat pasayishi'],
      ru: ['Бледность кожи', 'Быстрая утомляемость', 'Снижение аппетита и внимания'],
      tr: ['Soluk cilt', 'Halsizlik ve oyun isteksizliği', 'İştahsızlık ve dikkat dağınıklığı'],
      ar: ['شحوب الجلد', 'التعب وقلة النشاط', 'ضعف الشهية والتركيز'],
      de: ['Blasse Haut', 'Müdigkeit & Antriebslosigkeit', 'Appetitlosigkeit'],
      fr: ['Pâleur cutanée', 'Fatigue', 'Manque d’appétit et de concentration'],
      es: ['Palidez en piel', 'Cansancio', 'Poco apetito o concentración'],
      zh: ['面色或睑结膜苍白', '易疲倦活动减少', '食欲减退或注意力不集中'],
      ko: ['창백한 피부 및 눈꺼풀 안쪽', '피로감·활동량 감소', '식욕 및 집중력 저하'],
      ja: ['顔色や眼瞼結膜の蒼白', '疲れやすさ', '食欲不振・集中力低下']
    },
    riskFactors: {
      en: 'Rapid growth spurts, low dietary iron, excessive cow’s milk intake before age 2, and picky eating.',
      uz: 'Tez o‘sish davri, temirga boy ovqatlar kamligi.',
      ru: 'Быстрый рост, недостаток железа в рационе и избыток коровьего молока у малышей.',
      tr: 'Hızlı büyüme dönemleri ve yetersiz demir içeren beslenme.',
      ar: 'طفرات النمو السريعة، نقص الحديد الغذائي والإفراط في حليب البقر المبكر.',
      de: 'Wachstumsschübe und eisenarme Ernährung.',
      fr: 'Poussées de croissance et alimentation pauvre en fer.',
      es: 'Estirones de crecimiento y dieta baja en hierro.',
      zh: '快速生长发育期、膳食铁摄入不足、过早过量饮用牛奶及挑食。',
      ko: '급성장기, 철분 섭취 부족, 과도한 생우유 섭취.',
      ja: '急成長期、鉄分不足の食事、乳幼児期の牛乳過多。'
    },
    urgentCare: {
      en: 'Seek prompt evaluation for rapid heartbeat, shortness of breath at rest, dizziness, or fainting.',
      uz: 'Yurak tez urishi, nafas qisishi yoki bosh aylanishi bo‘lsa darhol pediatrga ko‘rsating.',
      ru: 'Обратитесь к врачу при учащённом сердцебиении, одышке или головокружении у ребёнка.',
      tr: 'Çarpıntı, istirahatte nefes darlığı veya bayılma durumunda acilen değerlendirilmelidir.',
      ar: 'اطلب التقييم الفوري عند تسارع نبض القلب أو ضيق التنفس أو الدوار.',
      de: 'Bei Herzrasen, Atemnot oder Schwindel rasch ärztlich vorstellen.',
      fr: 'Consultez rapidement en cas de tachycardie, essoufflement ou vertiges.',
      es: 'Busque evaluación si hay palpitaciones, falta de aire o mareos.',
      zh: '若出现心跳过速、静息呼吸困难、头晕或晕厥，请立即就医。',
      ko: '빈맥, 안정 시 호흡곤란, 어지럼증, 실신이 나타나면 즉시 진료를 받으세요.',
      ja: '動悸、安静時の息切れ、めまい、失神がある場合は速やかに受診してください。'
    }
  },

  /* 10. Mental Health */
  {
    id: 'anxiety-disorder',
    categoryId: 'mental',
    departmentId: 'neurology',
    image: 'images/dept-neurology.svg',
    names: {
      en: 'Generalized Anxiety Disorder', uz: 'Tarqalgan xavotir buzilishi', ru: 'Генерализованное тревожное расстройство',
      tr: 'Yaygın Anksiyete Bozukluğu', ar: 'اضطراب القلق العام', de: 'Generalisierte Angststörung',
      fr: 'Trouble anxieux généralisé', es: 'Trastorno de ansiedad generalizada', zh: '广泛性焦虑障碍', ko: '범불안장애', ja: '全般性不安障害'
    },
    descriptions: {
      en: 'Persistent, difficult-to-control worry lasting months, accompanied by physical tension and sleep disruption—highly treatable with therapy and medical care.',
      uz: 'Oylar davomida saqlanadigan va jismoniy zo‘riqish hamda uyqu buzilishi bilan kechuvchi doimiy xavotir holati.',
      ru: 'Длительная трудноконтролируемая тревога с мышечным напряжением и нарушением сна, хорошо поддающаяся терапии.',
      tr: 'Aylarca süren, fiziksel gerginlik ve uyku bozukluğunun eşlik ettiği kontrolü zor sürekli kaygı durumu.',
      ar: 'قلق مستمر يصعب السيطرة عليه يصاحبه توتر جسدي واضطراب في النوم، وهو قابل للعلاج بفعالية.',
      de: 'Anhaltende, schwer kontrollierbare Sorgen mit körperlicher Anspannung und Schlafstörungen.',
      fr: 'Inquiétude persistante accompagnée de tension musculaire et troubles du sommeil, très bien prise en charge.',
      es: 'Preocupación persistente difícil de controlar con tensión física y alteración del sueño.',
      zh: '持续数月难以控制的过度担忧，常伴躯体紧张和睡眠障碍，通过规范治疗可显著改善。',
      ko: '수개월 이상 조절하기 어려운 지속적 걱정과 신체 긴장, 수면 장애가 동반되는 치료 가능한 질환입니다.',
      ja: '数か月にわたりコントロールが難しい過剰な不安が続き、身体的緊張や不眠を伴う状態です。'
    },
    symptoms: {
      en: ['Persistent restlessness & worry', 'Muscle tension & fatigue', 'Difficulty concentrating or sleeping'],
      uz: ['Doimiy bezovtalik va xavotir', 'Mushak tarangligi va charchoq', 'Uyqu va diqqat buzilishi'],
      ru: ['Постоянное внутреннее напряжение', 'Мышечный зажим и усталость', 'Нарушение сна и концентрации'],
      tr: ['Sürekli huzursuzluk ve kaygı', 'Kas gerginliği ve yorgunluk', 'Odaklanma veya uyku güçlüğü'],
      ar: ['قلق وتوتر مستمر', 'شد عضلي وإرهاق', 'صعوبة التركيز أو النوم'],
      de: ['Anhaltende Unruhe & Sorgen', 'Muskelverspannung', 'Konzentrations- & Schlafstörungen'],
      fr: ['Inquiétude permanente', 'Tension musculaire', 'Troubles du sommeil et concentration'],
      es: ['Inquietud y preocupación continua', 'Tensión muscular', 'Dificultad para dormir o concentrarse'],
      zh: ['持续坐立不安与担忧', '肌肉紧张与易疲劳', '注意力不集中或失眠'],
      ko: ['지속적인 안절부절못함·걱정', '근육 긴장 및 피로', '집중력·수면 장애'],
      ja: ['持続する落ち着かなさ・不安', '筋緊張と疲労感', '集中困難・不眠']
    },
    riskFactors: {
      en: 'Chronic life stress, trauma history, genetic vulnerability, thyroid imbalance, and excess caffeine.',
      uz: 'Surunkali stress, irsiy moyillik, qalqonsimon bez buzilishi.',
      ru: 'Хронический стресс, генетические факторы, дисбаланс щитовидной железы и избыток кофеина.',
      tr: 'Kronik stres, genetik yatkınlık, tiroid dengesizliği ve aşırı kafein.',
      ar: 'التوتر المزمن، الصدمات النفسية، العوامل الوراثية واضطراب الغدة الدرقية.',
      de: 'Chronischer Stress, Genetik, Schilddrüsenstörungen und Koffein.',
      fr: 'Stress chronique, vulnérabilité génétique, troubles thyroïdiens.',
      es: 'Estrés crónico, vulnerabilidad genética y alteración tiroidea.',
      zh: '长期生活压力、创伤经历、遗传易感性、甲状腺功能异常及过量咖啡因。',
      ko: '만성 스트레스, 유전적 취약성, 갑상선 이상, 과도한 카페인.',
      ja: '慢性ストレス、トラウマ、遺伝的素因、甲状腺機能異常、カフェイン過剰。'
    },
    urgentCare: {
      en: 'Seek immediate crisis support or emergency care if experiencing panic chest pain or thoughts of self-harm.',
      uz: 'Vahima bilan ko‘krak og‘rig‘i yoki o‘ziga zarar yetkazish fikrlari bo‘lsa darhol shoshilinch yordamga murojaat qiling.',
      ru: 'Немедленно обратитесь за экстренной помощью при панических болях в груди или мыслях о самоповреждении.',
      tr: 'Panik kaynaklı göğüs ağrısı veya kendine zarar verme düşüncelerinde derhal acil destek alın.',
      ar: 'اطلب الدعم الإسعافي فوراً عند ألم الصدر المصاحب للهلع أو أفكار إيذاء النفس.',
      de: 'Bei Panik-Brustschmerzen oder Gedanken an Selbstverletzung sofort Krisenhilfe oder Notruf kontaktieren.',
      fr: 'Contactez immédiatement les urgences en cas de douleur thoracique ou d’idées suicidaires.',
      es: 'Busque ayuda de crisis inmediata si hay dolor torácico por pánico o pensamientos de autolesión.',
      zh: '若出现惊恐伴胸痛或自伤念头，请立即联系紧急医疗或心理危机热线。',
      ko: '공황 발작 흉통이나 자해 충동이 있으면 즉시 응급실 또는 위기 상담 센터에 연락하세요.',
      ja: 'パニックによる胸痛や自傷念慮がある場合は、直ちに救急または危機相談窓口へ連絡してください。'
    }
  },
  {
    id: 'insomnia-disorder',
    categoryId: 'mental',
    departmentId: 'neurology',
    image: 'images/dept-neurology.svg',
    names: {
      en: 'Chronic Insomnia Disorder', uz: 'Surunkali uyqusizlik (Insomniya)', ru: 'Хроническая бессонница (Инсомния)',
      tr: 'Kronik Uykusuzluk (İnsomni)', ar: 'الأرق المزمن', de: 'Chronische Schlafstörung (Insomnie)',
      fr: 'Insomnie chronique', es: 'Trastorno de insomnio crónico', zh: '慢性失眠障碍', ko: '만성 불면증', ja: '慢性不眠症'
    },
    descriptions: {
      en: 'Persistent difficulty falling asleep, staying asleep, or waking too early, causing daytime fatigue despite adequate opportunity for sleep.',
      uz: 'Yetarli sharoit bo‘lishiga qaramay uxlash yoki uyquni saqlash qiyinlashib, kunduzgi charchoqqa olib keluvchi holat.',
      ru: 'Стойкое нарушение засыпания или поддержания сна, вызывающее дневную усталость и снижение работоспособности.',
      tr: 'Yeterli uyku fırsatına rağmen uykuya dalma veya sürdürmede kalıcı güçlük ve gündüz yorgunluğu.',
      ar: 'صعوبة مستمرة في بدء النوم أو الاستمرار فيه مما يسبب إرهاقاً نهارياً رغم توفر وقت النوم.',
      de: 'Anhaltende Ein- oder Durchschlafstörungen mit Tagesmüdigkeit trotz ausreichender Schlafgelegenheit.',
      fr: 'Difficulté persistante d’endormissement ou de maintien du sommeil entraînant une fatigue diurne.',
      es: 'Dificultad persistente para conciliar o mantener el sueño que provoca fatiga diurna.',
      zh: '在有充足睡眠机会的情况下仍持续存在入睡困难、易醒或早醒，并影响日间功能。',
      ko: '충분한 수면 기회에도 불구하고 잠들기 어렵거나 자주 깨어 낮 동안 피로를 유발하는 수면 장애입니다.',
      ja: '十分な睡眠機会があるにもかかわらず、入眠困難や中途覚醒が続き日中の不調をきたす状態です。'
    },
    symptoms: {
      en: ['Difficulty falling asleep (>30 min)', 'Frequent nighttime awakenings', 'Daytime fatigue & irritability'],
      uz: ['Uxlash qiyinligi (30 daqiqadan ko‘p)', 'Tunda tez-tez uyg‘onish', 'Kunduzgi charchoq'],
      ru: ['Трудности засыпания (>30 мин)', 'Частые ночные пробуждения', 'Дневная сонливость и раздражительность'],
      tr: ['Uykuya dalma güçlüğü', 'Gece sık uyanma', 'Gündüz yorgunluk ve sinirlilik'],
      ar: ['صعوبة في بدء النوم', 'استيقاظ ليلي متكرر', 'إرهاق وتوتر نهاري'],
      de: ['Einschlafprobleme (>30 Min.)', 'Häufiges nächtliches Erwachen', 'Tagesmüdigkeit'],
      fr: ['Difficulté d’endormissement', 'Réveils nocturnes fréquents', 'Fatigue diurne'],
      es: ['Dificultad para dormir', 'Despertares nocturnos frecuentes', 'Fatiga diurna'],
      zh: ['入睡困难（超过30分钟）', '夜间频繁觉醒', '日间疲乏与情绪易怒'],
      ko: ['입면 지연(30분 이상)', '잦은 야간 각성', '주간 피로 및 예민함'],
      ja: ['入眠困難（30分以上）', '頻回の中途覚醒', '日中の倦怠感とイライラ']
    },
    riskFactors: {
      en: 'Irregular sleep schedule, evening screen blue light, anxiety, sleep apnea, and shift work.',
      uz: 'Tartibsiz uyqu jadvali, kechki ekran nurlari, xavotir va smenali ish.',
      ru: 'Нерегулярный режим сна, экраны перед сном, тревожность и сменный график.',
      tr: 'Düzensiz uyku saatleri, akşam ekran kullanımı, kaygı ve vardiyalı çalışma.',
      ar: 'عدم انتظام مواعيد النوم، شاشات المساء، القلق والعمل بنظام الورديات.',
      de: 'Unregelmäßige Schlafzeiten, Bildschirme am Abend, Angst und Schichtarbeit.',
      fr: 'Horaires irréguliers, écrans le soir, anxiété et travail posté.',
      es: 'Horarios irregulares, pantallas nocturnas, ansiedad y trabajo por turnos.',
      zh: '作息不规律、睡前使用电子屏幕、焦虑、睡眠呼吸暂停及倒班工作。',
      ko: '불규칙한 수면 습관, 취침 전 스마트폰 사용, 불안, 교대 근무.',
      ja: '不規則な睡眠習慣、就寝前のスクリーン視聴、不安、交代勤務。'
    },
    urgentCare: {
      en: 'Consult promptly if insomnia is accompanied by loud gasping/choking during sleep or severe depressive symptoms.',
      uz: 'Uyquda nafas to‘xtashi yoki og‘ir tushkunlik belgilari bo‘lsa shifokorga murojaat qiling.',
      ru: 'Обратитесь к врачу при остановках дыхания во сне (апноэ) или выраженной депрессии.',
      tr: 'Uykuda nefes durması veya ağır depresif belirtiler eşlik ediyorsa hemen başvurun.',
      ar: 'استشر الطبيب سريعاً إذا ترافق الأرق مع اختناق ليلي أثناء النوم أو أعراض اكتئاب شديدة.',
      de: 'Bei Atemaussetzern im Schlaf oder schweren depressiven Symptomen rasch ärztlich abklären.',
      fr: 'Consultez rapidement en cas de pauses respiratoires nocturnes ou de dépression sévère.',
      es: 'Consulte pronto si hay pausas respiratorias al dormir o depresión severa.',
      zh: '若失眠伴随睡眠中憋醒喘息或严重情绪低落，请及时就医评估。',
      ko: '수면 중 호흡 정지나 심한 우울 증상이 동반되면 즉시 전문의 진료를 받으세요.',
      ja: '睡眠中の無呼吸・あえぎや重度の抑うつ症状を伴う場合は速やかに受診してください。'
    }
  }
];

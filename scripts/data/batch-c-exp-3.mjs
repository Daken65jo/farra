/**
 * Batch C — Expansion Pack 3
 * 7 Original Packs × 15 Brand-New Verified Arabic Questions = 105 Questions
 * Packs: player-career, clubs-stadiums-legends, anime-general, one-piece,
 *        spacetoon-classics, classic-gaming, modern-gaming
 * Each pack has exact 5×200, 5×400, 5×600.
 * - player-career: 15× hint_ladder (all distinct from original 15)
 * - anime-general: 6 live-verified AniList visuals (2×blur, 2×zoom, 2×pixelate) + 9 trivia
 * - one-piece: 6 live-verified AniList visuals (2×blur, 2×zoom, 2×pixelate) + 9 lore
 * - 100% halal & family-safe (zero music/songs/singers/drama actors)
 */

export const expansions = {
  // =========================================================================
  // 1. مسيرة لاعب (player-career) — ALL 15 MUST USE mode: 'hint_ladder'
  // =========================================================================
  'player-career': [
    // --- 200 ---
    {
      slug: 'player-career-c-kylian-mbappe',
      difficulty: 200,
      mode: 'hint_ladder',
      promptAr:
        'مسيرة لاعب: موناكو (2015-2017) ← باريس سان جيرمان (2017-2024) ← انضم إلى ريال مدريد عام 2024. من هو؟',
      answerAr: 'كيليان مبابي',
      acceptedAnswers: ['كيليان مبابي', 'مبابي', 'Kylian Mbappe', 'Mbappe'],
      choicesAr: ['كيليان مبابي', 'عثمان ديمبيلي', 'أنطوان غريزمان', 'أوليفييه جيرو'],
      hintsAr: [
        'مهاجم فرنسي سريع تُوِّج بكأس العالم 2018 وحصد جائزة أفضل لاعب شاب في تلك البطولة.',
        'فاز بالحذاء الذهبي لمونديال قطر 2022 وسجّل «هاتريك» تاريخياً في المباراة النهائية أمام الأرجنتين.',
      ],
      source: 'FIFA & Club Career Archives',
    },
    {
      slug: 'player-career-c-erling-haaland',
      difficulty: 200,
      mode: 'hint_ladder',
      promptAr:
        'مسيرة لاعب: برينه (2016) ← مولده النرويجي (2017-2018) ← ريد بول سالزبورغ (2019) ← بوروسيا دورتموند (2020-2022) ← انضم إلى مانشستر سيتي عام 2022. من هو؟',
      answerAr: 'إيرلينغ هالاند',
      acceptedAnswers: ['إيرلينغ هالاند', 'هالاند', 'ارلينغ هالاند', 'Erling Haaland', 'Haaland'],
      choicesAr: ['مارتن أوديغارد', 'إيرلينغ هالاند', 'ألكسندر سورلوث', 'أولي غونار سولشار'],
      hintsAr: [
        'مهاجم نرويجي فارع الطول تُوِّج بالثلاثية التاريخية (الدوري والكأس ودوري الأبطال) في أول موسم له بإنجلترا.',
        'حطّم الرقم القياسي لأكبر عدد من الأهداف في موسم واحد من البريميرليغ برصيد 36 هدفاً موسم 2022-2023.',
      ],
      source: 'Premier League & UEFA Career Archives',
    },
    {
      slug: 'player-career-c-ronaldinho',
      difficulty: 200,
      mode: 'hint_ladder',
      promptAr:
        'مسيرة لاعب: غريميو البرازيلي (1998-2001) ← باريس سان جيرمان (2001-2003) ← برشلونة (2003-2008) ← إيه سي ميلان (2008-2011) ← فلامنغو وأتلتيكو مينيرو. من هو؟',
      answerAr: 'رونالدينيو',
      acceptedAnswers: ['رونالدينيو', 'رونالدينيو غاوتشو', 'Ronaldinho'],
      choicesAr: ['ريفالدو', 'روبينيو', 'رونالدينيو', 'أدريانو'],
      hintsAr: [
        'صانع ألعاب وجناح برازيلي تُوِّج بكأس العالم 2002 ودوري أبطال أوروبا 2006 والكرة الذهبية عام 2005.',
        'اشتهر بابتسامته الدائمة ومهاراته الساحرة، وصفّقت له جماهير سانتياغو برنابيو في كلاسيكو 2005.',
      ],
      source: 'FIFA & Ballon dOr Historical Archives',
    },
    {
      slug: 'player-career-c-andres-iniesta',
      difficulty: 200,
      mode: 'hint_ladder',
      promptAr:
        'مسيرة لاعب: برشلونة (2002-2018) ← فيسيل كوبي الياباني (2018-2023) ← نادي الإمارات (2023-2024). من هو هذا النجم؟',
      answerAr: 'أندريس إنييستا',
      acceptedAnswers: ['أندريس إنييستا', 'إنييستا', 'انييستا', 'Andres Iniesta', 'Iniesta'],
      choicesAr: ['تشافي هيرنانديز', 'سيرجيو بوسكيتس', 'دافيد سيلفا', 'أندريس إنييستا'],
      hintsAr: [
        'لاعب وسط إسباني تُوِّج بكأس العالم 2010 وببطولتي يورو 2008 و2012 وأربعة ألقاب دوري أبطال أوروبا.',
        'سجّل هدف الفوز التاريخي الوحيد لإسبانيا في الوقت الإضافي لنهائي مونديال جنوب إفريقيا 2010 أمام هولندا.',
      ],
      source: 'FIFA & RFEF Historical Archives',
    },
    {
      slug: 'player-career-c-robert-lewandowski',
      difficulty: 200,
      mode: 'hint_ladder',
      promptAr:
        'مسيرة لاعب: ليخ بوزنان (2008-2010) ← بوروسيا دورتموند (2010-2014) ← بايرن ميونخ (2014-2022) ← انضم إلى برشلونة عام 2022. من هو؟',
      answerAr: 'روبرت ليفاندوفسكي',
      acceptedAnswers: ['روبرت ليفاندوفسكي', 'ليفاندوفسكي', 'Robert Lewandowski', 'Lewandowski'],
      choicesAr: ['روبرت ليفاندوفسكي', 'أركاديوش ميليك', 'ميروسلاف كلوزه', 'إيرلينغ هالاند'],
      hintsAr: [
        'مهاجم بولندي تُوِّج بدوري أبطال أوروبا 2020 وبجائزة «ذا بيست» لأفضل لاعب في العالم مرتين (2020 و2021).',
        'دخل موسوعة غينيس بتسجيل 5 أهداف خلال 9 دقائق فقط أمام فولفسبورغ، وسجّل 41 هدفاً في موسم بوندسليغا واحد.',
      ],
      source: 'Bundesliga & FIFA Career Archives',
    },

    // --- 400 ---
    {
      slug: 'player-career-c-sadio-mane',
      difficulty: 400,
      mode: 'hint_ladder',
      promptAr:
        'مسيرة لاعب: ميتز الفرنسي (2011-2012) ← ريد بول سالزبورغ (2012-2014) ← ساوثهامبتون (2014-2016) ← ليفربول (2016-2022) ← بايرن ميونخ (2022-2023) ← انضم إلى النصر السعودي عام 2023. من هو؟',
      answerAr: 'ساديو ماني',
      acceptedAnswers: ['ساديو ماني', 'ماني', 'Sadio Mane', 'Mane'],
      choicesAr: ['إدوارد ميندي', 'ساديو ماني', 'إسماعيلا سار', 'خاليدو كوليبالي'],
      hintsAr: [
        'جناح سنغالي قاد منتخب بلاده لأول لقب في كأس أمم إفريقيا 2021 وتوّج بأفضل لاعب في إفريقيا مرتين.',
        'سجّل أسرع «هاتريك» في تاريخ الدوري الإنجليزي الممتاز خلال دقيقتين و56 ثانية فقط عام 2015.',
      ],
      source: 'Premier League & CAF Career Archives',
    },
    {
      slug: 'player-career-c-xavi-hernandez',
      difficulty: 400,
      mode: 'hint_ladder',
      promptAr:
        'مسيرة لاعب: برشلونة (1998-2015) ← السد القطري (2015-2019) قبل اعتزاله اللعب وتوجهه للتدريب. من هو هذا الأسطورة؟',
      answerAr: 'تشافي هيرنانديز',
      acceptedAnswers: ['تشافي هيرنانديز', 'تشافي', 'Xavi Hernandez', 'Xavi'],
      choicesAr: ['أندريس إنييستا', 'سيسك فابريغاس', 'تشافي هيرنانديز', 'تشابي ألونسو'],
      hintsAr: [
        'لاعب وسط إسباني أسطوري تُوِّج بكأس العالم 2010 ويورو 2008 و2012 وأربعة ألقاب دوري أبطال أوروبا.',
        'ارتدى القميص رقم 6 واشتهر بكونه العقل المدبّر لأسلوب «التيكي تاكا»، ثم عاد لاحقاً لتدريب ناديه الأم.',
      ],
      source: 'UEFA & FIFA Historical Archives',
    },
    {
      slug: 'player-career-c-jude-bellingham',
      difficulty: 400,
      mode: 'hint_ladder',
      promptAr:
        'مسيرة لاعب: برمنغهام سيتي (2019-2020) ← بوروسيا دورتموند (2020-2023) ← انضم إلى ريال مدريد عام 2023. من هو؟',
      answerAr: 'جود بيلينغهام',
      acceptedAnswers: ['جود بيلينغهام', 'بيلينغهام', 'بيلينجهام', 'Jude Bellingham', 'Bellingham'],
      choicesAr: ['فيل فودين', 'بوكايو ساكا', 'ديكلان رايس', 'جود بيلينغهام'],
      hintsAr: [
        'لاعب وسط إنجليزي شاب تُوِّج بجائزة «الفتى الذهبي» 2023 وحصد الدوري الإسباني ودوري أبطال أوروبا في موسمه الأول بمدريد.',
        'يرتدي القميص رقم 5 في ريال مدريد، واشتهر باحتفاليته المميزة بفتح ذراعيه أمام المدرجات.',
      ],
      source: 'UEFA & Club Career Archives',
    },
    {
      slug: 'player-career-c-harry-kane',
      difficulty: 400,
      mode: 'hint_ladder',
      promptAr:
        'مسيرة لاعب: توتنهام هوتسبير (2009-2023، مع إعارات لليتون أورينت وميلوول ونورويتش وليستر) ← انضم إلى بايرن ميونخ عام 2023. من هو؟',
      answerAr: 'هاري كين',
      acceptedAnswers: ['هاري كين', 'كين', 'Harry Kane', 'Kane'],
      choicesAr: ['هاري كين', 'واين روني', 'جيمي فاردي', 'آلان شيرر'],
      hintsAr: [
        'قائد المنتخب الإنجليزي وهدّافه التاريخي، وتوّج بالحذاء الذهبي في كأس العالم 2018 برصيد 6 أهداف.',
        'الهداف التاريخي لنادي توتنهام، وحصد الحذاء الذهبي الأوروبي في موسمه الأول بالدوري الألماني برصيد 36 هدفاً.',
      ],
      source: 'FA & Bundesliga Official Records',
    },
    {
      slug: 'player-career-c-vinicius-junior',
      difficulty: 400,
      mode: 'hint_ladder',
      promptAr:
        'مسيرة لاعب: فلامنغو البرازيلي (2017-2018) ← انضم إلى ريال مدريد عام 2018 ليصبح أحد أبرز نجومه. من هو؟',
      answerAr: 'فينيسيوس جونيور',
      acceptedAnswers: ['فينيسيوس جونيور', 'فينيسيوس', 'فيني', 'Vinicius Junior', 'Vinicius Jr'],
      choicesAr: ['رودريغو غوس', 'فينيسيوس جونيور', 'رافينيا', 'غابرييل مارتينيلي'],
      hintsAr: [
        'جناح أيسر برازيلي تُوِّج بدوري أبطال أوروبا مرتين (2022 و2024) وحصد جائزة «ذا بيست» لأفضل لاعب في العالم 2024.',
        'سجّل هدف الفوز في نهائي دوري الأبطال 2022 أمام ليفربول وهدفاً ثانياً في نهائي 2024 أمام دورتموند، ويرتدي القميص رقم 7.',
      ],
      source: 'FIFA The Best & UEFA Archives',
    },

    // --- 600 ---
    {
      slug: 'player-career-c-didier-drogba',
      difficulty: 600,
      mode: 'hint_ladder',
      promptAr:
        'مسيرة لاعب: لومان ← غانغون ← أولمبيك مارسيليا (2003-2004) ← تشيلسي (2004-2012) ← شنغهاي شينهوا ← غلطة سراي ← عاد إلى تشيلسي (2014-2015). من هو؟',
      answerAr: 'ديدييه دروغبا',
      acceptedAnswers: ['ديدييه دروغبا', 'دروغبا', 'دروجبا', 'Didier Drogba', 'Drogba'],
      choicesAr: ['صامويل إيتو', 'يايا توريه', 'ديدييه دروغبا', 'جورج ويا'],
      hintsAr: [
        'مهاجم إيفواري أسطوري تُوِّج بجائزة أفضل لاعب في إفريقيا مرتين وبأربعة ألقاب دوري إنجليزي مع «البلوز».',
        'سجّل رأسية التعادل وركلة الترجيح الحاسمة التي منحت تشيلسي أول لقب دوري أبطال أوروبا عام 2012 في ميونخ.',
      ],
      source: 'Premier League Hall of Fame & CAF',
    },
    {
      slug: 'player-career-c-steven-gerrard',
      difficulty: 600,
      mode: 'hint_ladder',
      promptAr:
        'مسيرة لاعب: ليفربول (1998-2015) ← لوس أنجلوس غالاكسي الأمريكي (2015-2016). من هو هذا القائد التاريخي؟',
      answerAr: 'ستيفن جيرارد',
      acceptedAnswers: ['ستيفن جيرارد', 'جيرارد', 'Steven Gerrard', 'Gerrard'],
      choicesAr: ['فرانك لامبارد', 'بول سكولز', 'مايكل أوين', 'ستيفن جيرارد'],
      hintsAr: [
        'لاعب وسط وقائد إنجليزي أمضى 17 موسماً في ملعب أنفيلد وتوّج بدوري أبطال أوروبا 2005.',
        'ارتدى القميص رقم 8 وكان صاحب الرأسية الأولى التي أشعلت شرارة «معجزة إسطنبول» أمام إيه سي ميلان.',
      ],
      source: 'Premier League Hall of Fame',
    },
    {
      slug: 'player-career-c-sami-al-jaber',
      difficulty: 600,
      mode: 'hint_ladder',
      promptAr:
        'مسيرة لاعب: الهلال السعودي (1989-2007) ← تخلّلتها تجربة إعارة قصيرة مع وولفرهامبتون الإنجليزي (2000-2001). من هو؟',
      answerAr: 'سامي الجابر',
      acceptedAnswers: ['سامي الجابر', 'الجابر', 'Sami Al-Jaber'],
      choicesAr: ['سامي الجابر', 'ماجد عبد الله', 'ياسر القحطاني', 'يوسف الثنيان'],
      hintsAr: [
        'مهاجم وقائد سعودي سابق شارك مع المنتخب السعودي في أربع نسخ متتالية من كأس العالم (1994 حتى 2006).',
        'يُلقّب بـ«الذئب» وارتدى القميص رقم 9، وهو أول لاعب عربي يسجّل في ثلاث نسخ مختلفة من المونديال.',
      ],
      source: 'FIFA & Saudi Football Federation Archives',
    },
    {
      slug: 'player-career-c-yasser-al-qahtani',
      difficulty: 600,
      mode: 'hint_ladder',
      promptAr:
        'مسيرة لاعب: القادسية السعودي (2000-2005) ← الهلال السعودي (2005-2018) ← تخلّلتها إعارة إلى العين الإماراتي (2011-2012). من هو؟',
      answerAr: 'ياسر القحطاني',
      acceptedAnswers: ['ياسر القحطاني', 'القحطاني', 'الكاسر', 'Yasser Al-Qahtani'],
      choicesAr: ['ناصر الشمراني', 'ياسر القحطاني', 'محمد الشلهوب', 'سعد الحارثي'],
      hintsAr: [
        'مهاجم سعودي تُوِّج بجائزة أفضل لاعب في آسيا عام 2007 وقاد الأخضر إلى نهائي كأس آسيا في العام نفسه.',
        'يُلقّب بـ«الكاسر» واشتهر بالقميص رقم 20 وباحتفاليته المميزة برمي السهم بعد تسجيل الأهداف.',
      ],
      source: 'AFC & Saudi Pro League Archives',
    },
    {
      slug: 'player-career-c-gianluigi-buffon',
      difficulty: 600,
      mode: 'hint_ladder',
      promptAr:
        'مسيرة لاعب: بارما (1995-2001) ← يوفنتوس (2001-2018) ← باريس سان جيرمان (2018-2019) ← يوفنتوس (2019-2021) ← بارما (2021-2023). من هو؟',
      answerAr: 'جيانلويجي بوفون',
      acceptedAnswers: ['جيانلويجي بوفون', 'بوفون', 'جانلويجي بوفون', 'Gianluigi Buffon', 'Buffon'],
      choicesAr: ['دينو زوف', 'إيكر كاسياس', 'جيانلويجي بوفون', 'مانويل نوير'],
      hintsAr: [
        'حارس مرمى إيطالي أسطوري تُوِّج بكأس العالم 2006 وبعشرة ألقاب في الدوري الإيطالي.',
        'أكثر لاعب مشاركةً في تاريخ الدوري الإيطالي (657 مباراة) وفي تاريخ منتخب «الآزوري» (176 مباراة).',
      ],
      source: 'FIGC & Lega Serie A Official Records',
    },
  ],

  // =========================================================================
  // 2. الأندية والملاعب والأساطير (clubs-stadiums-legends)
  // =========================================================================
  'clubs-stadiums-legends': [
    // --- 200 ---
    {
      slug: 'clubs-stadiums-legends-c-wembley-stadium',
      difficulty: 200,
      mode: 'direct',
      promptAr:
        'ما اسم الملعب الوطني الشهير في العاصمة البريطانية لندن الذي يستضيف نهائي كأس الاتحاد الإنجليزي ومباريات منتخب إنجلترا؟',
      answerAr: 'ويمبلي',
      acceptedAnswers: ['ويمبلي', 'ملعب ويمبلي', 'Wembley', 'Wembley Stadium'],
      choicesAr: ['ويمبلي', 'ستامفورد بريدج', 'ملعب الإمارات', 'توتنهام هوتسبير'],
      hintsAr: [
        'يشتهر بقوسه الفولاذي الضخم الذي يرتفع فوق مدرجاته ويتسع لـ90 ألف متفرج.',
        'شهد تتويج إنجلترا بكأس العالم 1966 بنسخته القديمة، واستضاف نهائي يورو 2020 ودوري الأبطال 2024 بحلّته الجديدة.',
      ],
      source: 'The Football Association (FA)',
    },
    {
      slug: 'clubs-stadiums-legends-c-allianz-arena',
      difficulty: 200,
      mode: 'multiple_choice',
      promptAr:
        'ما اسم الملعب الحديث لنادي بايرن ميونخ الألماني، المعروف بواجهته الخارجية المضيئة القابلة لتغيير الألوان؟',
      answerAr: 'أليانز أرينا',
      acceptedAnswers: ['أليانز أرينا', 'اليانز ارينا', 'ملعب أليانز أرينا', 'Allianz Arena'],
      choicesAr: ['الملعب الأولمبي', 'أليانز أرينا', 'ريد بول أرينا', 'فولكسبارك'],
      hintsAr: [
        'افتُتح عام 2005 في مدينة ميونخ وتُضاء واجهته باللون الأحمر عند مباريات النادي البافاري.',
        'استضاف المباراة الافتتاحية لكأس العالم 2006 ونهائي دوري أبطال أوروبا 2012.',
      ],
      source: 'FC Bayern Munich Official History',
    },
    {
      slug: 'clubs-stadiums-legends-c-alnassr-nickname',
      difficulty: 200,
      mode: 'direct',
      promptAr:
        'أي نادٍ سعودي يُلقّب بـ«العالمي» كونه أول نادٍ من قارة آسيا يشارك في النسخة الأولى من كأس العالم للأندية عام 2000؟',
      answerAr: 'النصر',
      acceptedAnswers: ['النصر', 'نادي النصر', 'النصر السعودي', 'Al-Nassr'],
      choicesAr: ['الشباب', 'الاتحاد', 'النصر', 'الأهلي'],
      hintsAr: [
        'تأسس عام 1955 في العاصمة الرياض ويشتهر بقميصه الأصفر والأزرق.',
        'تأهل إلى مونديال الأندية 2000 في البرازيل بعد تتويجه بكأس السوبر الآسيوي 1998.',
      ],
      source: 'FIFA Club World Cup 2000 Archive',
    },
    {
      slug: 'clubs-stadiums-legends-c-michael-jordan',
      difficulty: 200,
      mode: 'direct',
      promptAr:
        'من هو أسطورة كرة السلة الأمريكية الذي قاد فريق «شيكاغو بولز» للتتويج بستة ألقاب في دوري NBA واشتهر بالقميص رقم 23؟',
      answerAr: 'مايكل جوردان',
      acceptedAnswers: ['مايكل جوردان', 'جوردان', 'Michael Jordan'],
      choicesAr: ['ليبرون جيمس', 'كوبي براينت', 'ماجيك جونسون', 'مايكل جوردان'],
      hintsAr: [
        'فاز بجائزة أفضل لاعب في نهائيات الـNBA ست مرات كاملة دون خسارة أي نهائي خاضه.',
        'يُلقّب بـ«إير» لقدرته الفائقة على القفز، وارتبطت باسمه علامة أحذية رياضية شهيرة.',
      ],
      source: 'Naismith Memorial Basketball Hall of Fame',
    },
    {
      slug: 'clubs-stadiums-legends-c-parc-des-princes',
      difficulty: 200,
      mode: 'multiple_choice',
      promptAr: 'ما اسم الملعب الرسمي لنادي باريس سان جيرمان في العاصمة الفرنسية؟',
      answerAr: 'حديقة الأمراء',
      acceptedAnswers: ['حديقة الأمراء', 'بارك دي برانس', 'ملعب حديقة الأمراء', 'Parc des Princes'],
      choicesAr: ['حديقة الأمراء', 'ستاد دو فرانس', 'فيلودروم', 'بارك أولمبيك ليون'],
      hintsAr: [
        'يقع في الدائرة السادسة عشرة غرب العاصمة باريس قرب غابة بولونيا، وكانت أرضه قديماً متنزهاً ملكياً.',
        'يُعد معقل النادي الباريسي منذ عام 1974 ويتسع لنحو 48 ألف متفرج.',
      ],
      source: 'Paris Saint-Germain Official Archive',
    },

    // --- 400 ---
    {
      slug: 'clubs-stadiums-legends-c-lusail-stadium',
      difficulty: 400,
      mode: 'direct',
      promptAr:
        'ما اسم الملعب القطري الضخم ذي التصميم المستوحى من الفانوس والأوعية التراثية العربية والذي استضاف نهائي كأس العالم 2022؟',
      answerAr: 'ملعب لوسيل',
      acceptedAnswers: ['ملعب لوسيل', 'لوسيل', 'استاد لوسيل', 'Lusail Stadium'],
      choicesAr: ['ملعب البيت', 'ملعب لوسيل', 'ملعب خليفة الدولي', 'ملعب 974'],
      hintsAr: [
        'أكبر ملاعب مونديال قطر 2022 بطاقة استيعابية بلغت نحو 88,966 متفرجاً.',
        'شهد أيضاً الفوز التاريخي للسعودية على الأرجنتين ونهائي كأس آسيا 2023.',
      ],
      source: 'FIFA World Cup Qatar 2022',
    },
    {
      slug: 'clubs-stadiums-legends-c-francesco-totti',
      difficulty: 400,
      mode: 'hint_ladder',
      promptAr:
        'من هو القائد والأسطورة الإيطالية الذي أمضى مسيرته الاحترافية الكاملة (25 موسماً) في صفوف نادي روما وحده ولم يرتدِ قميص أي نادٍ آخر؟',
      answerAr: 'فرانشيسكو توتي',
      acceptedAnswers: ['فرانشيسكو توتي', 'توتي', 'Francesco Totti', 'Totti'],
      choicesAr: ['دانييلي دي روسي', 'أليساندرو ديل بييرو', 'فرانشيسكو توتي', 'روبرتو باجيو'],
      hintsAr: [
        'تُوِّج بكأس العالم 2006 مع إيطاليا وقاد «الذئاب» للفوز بلقب الدوري الإيطالي موسم 2000-2001.',
        'ارتدى القميص رقم 10 وسجل 307 أهداف بقميص نادي العاصمة الإيطالية قبل اعتزاله عام 2017.',
      ],
      source: 'AS Roma & Serie A Official Records',
    },
    {
      slug: 'clubs-stadiums-legends-c-alex-ferguson',
      difficulty: 400,
      mode: 'direct',
      promptAr:
        'من هو المدرب الاسكتلندي الأسطوري الذي قاد مانشستر يونايتد لأكثر من 26 عاماً وتوّج معه بـ13 لقباً في الدوري الإنجليزي الممتاز؟',
      answerAr: 'أليكس فيرغسون',
      acceptedAnswers: ['أليكس فيرغسون', 'السير أليكس فيرغسون', 'فيرغسون', 'Alex Ferguson'],
      choicesAr: ['أرسين فينغر', 'مات بازبي', 'جوزيه مورينيو', 'أليكس فيرغسون'],
      hintsAr: [
        'تولّى تدريب النادي من عام 1986 حتى اعتزاله عام 2013 وحقق معه ثلاثية 1999 التاريخية.',
        'حمل لقب «السير» وسُمّي أحد مدرجات أولد ترافورد باسمه تكريماً لمسيرته.',
      ],
      source: 'Premier League Hall of Fame',
    },
    {
      slug: 'clubs-stadiums-legends-c-novak-djokovic-slams',
      difficulty: 400,
      mode: 'closest_wins',
      promptAr:
        'كم عدد ألقاب البطولات الأربع الكبرى «الغراند سلام» في فردي الرجال التي حققها أسطورة التنس الصربي نوفاك ديوكوفيتش حتى نهاية عام 2024؟',
      answerAr: '24',
      acceptedAnswers: ['24', '24 لقباً', '24 لقب', 'أربعة وعشرون'],
      choicesAr: ['24', '22', '20', '26'],
      numericAnswer: 24,
      numericUnitAr: 'لقباً',
      hintsAr: [
        'تجاوز الرقم القياسي للإسباني رافائيل نادال (22) والسويسري روجر فيدرر (20).',
        'حقق 10 ألقاب منها في بطولة أستراليا المفتوحة وحدها، وبلغ هذا الرقم بعد فوزه بأمريكا المفتوحة 2023.',
      ],
      source: 'ATP Tour Official Records',
    },
    {
      slug: 'clubs-stadiums-legends-c-king-abdullah-jawhara',
      difficulty: 400,
      mode: 'multiple_choice',
      promptAr:
        'ما اللقب الشعبي الشهير لملعب مدينة الملك عبد الله الرياضية في جدة الذي افتُتح عام 2014 ويستضيف مباريات الاتحاد والأهلي؟',
      answerAr: 'الجوهرة المشعة',
      acceptedAnswers: ['الجوهرة المشعة', 'ملعب الجوهرة', 'الجوهرة'],
      choicesAr: ['درة الملاعب', 'الجوهرة المشعة', 'عرين الأسود', 'لؤلؤة الخليج'],
      hintsAr: [
        'يقع شمال مدينة جدة ويتسع لأكثر من 62 ألف متفرج، وسُمّي بهذا اللقب لجمال إضاءته وتصميمه.',
        'استضاف نهائي كأس العالم للأندية 2023 ونهائيات كأس السوبر الإسباني والإيطالي.',
      ],
      source: 'Saudi Ministry of Sport',
    },

    // --- 600 ---
    {
      slug: 'clubs-stadiums-legends-c-la-bombonera',
      difficulty: 600,
      mode: 'direct',
      promptAr:
        'ما اللقب الشهير لملعب «ألبرتو أرماندو» معقل نادي بوكا جونيورز الأرجنتيني في بوينس آيرس، والذي يعني «علبة الشوكولاتة»؟',
      answerAr: 'لا بومبونيرا',
      acceptedAnswers: ['لا بومبونيرا', 'بومبونيرا', 'ملعب لا بومبونيرا', 'La Bombonera'],
      choicesAr: ['المونومنتال', 'الماراكانا', 'لا بومبونيرا', 'السنتيناريو'],
      hintsAr: [
        'يشتهر بمدرجاته شديدة الانحدار وأجوائه الصاخبة وتصميمه الفريد على شكل حرف D.',
        'افتُتح عام 1940 في حي «لا بوكا» ويُعد من أعرق ملاعب قارة أمريكا الجنوبية.',
      ],
      source: 'CONMEBOL & Boca Juniors Archive',
    },
    {
      slug: 'clubs-stadiums-legends-c-johan-cruyff',
      difficulty: 600,
      mode: 'hint_ladder',
      promptAr:
        'من هو الأسطورة الهولندية الفائز بالكرة الذهبية 3 مرات، والرمز الأبرز لفلسفة «الكرة الشاملة» مع أياكس ومنتخب هولندا وبرشلونة لاعباً ومدرباً؟',
      answerAr: 'يوهان كرويف',
      acceptedAnswers: ['يوهان كرويف', 'كرويف', 'Johan Cruyff', 'Cruyff'],
      choicesAr: ['ماركو فان باستن', 'رود خوليت', 'دينيس بيركامب', 'يوهان كرويف'],
      hintsAr: [
        'ارتدى القميص رقم 14 واشتهر بحركة المراوغة الشهيرة التي سُمّيت باسمه في مونديال 1974.',
        'أُطلق اسمه على ملعب نادي أياكس أمستردام في هولندا تكريماً لإرثه الكروي.',
      ],
      source: 'FIFA & AFC Ajax Official History',
    },
    {
      slug: 'clubs-stadiums-legends-c-franz-beckenbauer',
      difficulty: 600,
      mode: 'direct',
      promptAr:
        'من هو الأسطورة الألمانية الملقّب بـ«القيصر» الذي يُعد من القلائل الذين تُوِّجوا بكأس العالم لاعباً (1974) ومدرباً (1990)؟',
      answerAr: 'فرانز بيكنباور',
      acceptedAnswers: ['فرانز بيكنباور', 'بيكنباور', 'القيصر', 'Franz Beckenbauer'],
      choicesAr: ['فرانز بيكنباور', 'غيرد مولر', 'لوتار ماتيوس', 'كارل هاينز رومينيغه'],
      hintsAr: [
        'أحدث ثورة في مركز «الليبرو» (المدافع الحر) وفاز بالكرة الذهبية مرتين (1972 و1976).',
        'تُوِّج بدوري أبطال أوروبا ثلاث مرات متتالية مع بايرن ميونخ بين عامي 1974 و1976.',
      ],
      source: 'FIFA & DFB Historical Archive',
    },
    {
      slug: 'clubs-stadiums-legends-c-santiago-bernabeu-1947',
      difficulty: 600,
      mode: 'closest_wins',
      promptAr:
        'في أي عام ميلادي افتُتح ملعب «سانتياغو برنابيو» معقل نادي ريال مدريد في العاصمة الإسبانية (وعُرف عند افتتاحه باسم نويفو تشامارتين)؟',
      answerAr: '1947',
      acceptedAnswers: ['1947', '1947م', 'عام 1947'],
      choicesAr: ['1935', '1947', '1957', '1962'],
      numericAnswer: 1947,
      numericUnitAr: 'م',
      hintsAr: [
        'افتُتح بعد عامين فقط من نهاية الحرب العالمية الثانية بمباراة ودية أمام بيلينينسش البرتغالي.',
        'حمل اسم رئيس النادي الشهير لاحقاً عام 1955، وسبق افتتاح ملعب «كامب نو» بعشر سنوات بالضبط.',
      ],
      source: 'Real Madrid CF Official History',
    },
    {
      slug: 'clubs-stadiums-legends-c-michael-phelps-golds',
      difficulty: 600,
      mode: 'multiple_choice',
      promptAr:
        'من هو السبّاح الأمريكي الأكثر تتويجاً بالميداليات الذهبية في تاريخ الألعاب الأولمبية برصيد 23 ميدالية ذهبية؟',
      answerAr: 'مايكل فيلبس',
      acceptedAnswers: ['مايكل فيلبس', 'فيلبس', 'Michael Phelps'],
      choicesAr: ['مارك سبيتز', 'إيان ثورب', 'مايكل فيلبس', 'كاليب دريسيل'],
      hintsAr: [
        'حطّم الرقم القياسي في أولمبياد بكين 2008 عندما حصد 8 ميداليات ذهبية في دورة واحدة.',
        'يُلقّب بـ«رصاصة بالتيمور» وحصد في مسيرته 28 ميدالية أولمبية إجمالاً.',
      ],
      source: 'International Olympic Committee (IOC)',
    },
  ],

  // =========================================================================
  // 3. أنمي عام (anime-general) — 6 verified AniList visuals + 9 fresh trivia
  // =========================================================================
  'anime-general': [
    // --- 200 (2 visual + 3 trivia) ---
    {
      slug: 'anime-general-c-visual-gojo',
      difficulty: 200,
      mode: 'visual',
      promptAr: 'من هي شخصية أنمي «جوجوتسو كايسن» الظاهرة في الصورة؟',
      answerAr: 'ساتورو غوجو',
      acceptedAnswers: ['ساتورو غوجو', 'غوجو', 'غوجو ساتورو', 'Satoru Gojo', 'Gojo'],
      choicesAr: ['ساتورو غوجو', 'سوغورو غيتو', 'كينتو نانامي', 'ميغومي فوشيغورو'],
      media: {
        type: 'image',
        src: 'https://s4.anilist.co/file/anilistcdn/character/large/b127691-9zqh1xpIubn7.png',
        altAr: 'شخصية من أنمي جوجوتسو كايسن',
        effect: 'blur',
        isTransparent: false,
        focusPoint: { x: 50, y: 30 },
      },
      hintsAr: [
        'يُعد أقوى ساحر جوجوتسو في العصر الحديث ويعمل معلّماً في ثانوية طوكيو للجوجوتسو.',
        'يتميّز بشعره الأبيض وغطاء العين الأسود الذي يخفي عينيه الزرقاوين الساطعتين.',
      ],
      source: 'AniList / Jujutsu Kaisen',
    },
    {
      slug: 'anime-general-c-visual-light',
      difficulty: 200,
      mode: 'visual',
      promptAr: 'من هي شخصية أنمي «مذكرة الموت» (Death Note) الظاهرة في الصورة؟',
      answerAr: 'لايت ياغامي',
      acceptedAnswers: ['لايت ياغامي', 'لايت', 'ياغامي لايت', 'كيرا', 'Light Yagami'],
      choicesAr: ['تيرو ميكامي', 'لايت ياغامي', 'نيير', 'ميلو'],
      media: {
        type: 'image',
        src: 'https://s4.anilist.co/file/anilistcdn/character/large/b80-26EhwSsSqQ50.png',
        altAr: 'شخصية من أنمي مذكرة الموت',
        effect: 'zoom',
        isTransparent: false,
        focusPoint: { x: 50, y: 30 },
      },
      hintsAr: [
        'طالب ثانوي متفوّق يعثر على دفتر غامض سقط في فناء مدرسته ويقرر تغيير العالم به.',
        'خاض صراعاً فكرياً معقّداً ضد المحقق العبقري «إل» لإخفاء هويته الحقيقية.',
      ],
      source: 'AniList / Death Note',
    },
    {
      slug: 'anime-general-c-opm-saitama',
      difficulty: 200,
      mode: 'direct',
      promptAr:
        'في أنمي «ون بانش مان» (One-Punch Man)، ما اسم البطل الأصلع الذي يهزم جميع خصومه بلكمة واحدة فقط؟',
      answerAr: 'سايتاما',
      acceptedAnswers: ['سايتاما', 'Saitama'],
      choicesAr: ['جينوس', 'غارو', 'سايتاما', 'كينغ'],
      hintsAr: [
        'يرتدي بذلة صفراء مع عباءة بيضاء وقفازات حمراء ويعيش في المدينة Z.',
        'يقول إن سر قوته الخارقة هو تمرين يومي بسيط يتضمن 100 ضغط و100 بطن و10 كيلومترات جرياً.',
      ],
      source: 'One-Punch Man Official Guide',
    },
    {
      slug: 'anime-general-c-death-note-ryuk',
      difficulty: 200,
      mode: 'multiple_choice',
      promptAr:
        'في أنمي «مذكرة الموت» (Death Note)، ما هي الفاكهة التي يعشقها الكائن الغامض «ريوك» ويكاد لا يتوقف عن أكلها؟',
      answerAr: 'التفاح',
      acceptedAnswers: ['التفاح', 'تفاح', 'التفاح الأحمر', 'Apples'],
      choicesAr: ['البرتقال', 'الموز', 'العنب', 'التفاح'],
      hintsAr: [
        'فاكهة حمراء شهيرة يشعر ريوك بأعراض انسحاب طريفة إذا انقطع عنها.',
        'يستغلها بطل القصة أحياناً لإقناع ريوك بالبحث عن كاميرات المراقبة المخفية في غرفته.',
      ],
      source: 'Death Note Manga Vol. 1',
    },
    {
      slug: 'anime-general-c-spyxfamily-anya',
      difficulty: 200,
      mode: 'direct',
      promptAr:
        'في أنمي «سباي × فاميلي» (Spy x Family)، ما اسم الطفلة ذات الشعر الوردي القادرة على قراءة أفكار الآخرين والتي يتبناها الجاسوس «لويد»؟',
      answerAr: 'أنيا فورجر',
      acceptedAnswers: ['أنيا فورجر', 'أنيا', 'انيا فورجر', 'انيا', 'Anya Forger', 'Anya'],
      choicesAr: ['أنيا فورجر', 'يور فورجر', 'بيكي بلاكبيل', 'فيونا فروست'],
      hintsAr: [
        'تعشق الفول السوداني وتتابع بحماس كرتون الجواسيس «سباي وورز» وتتمنى مساعدة والدها سراً.',
        'التحقت بأكاديمية «إيدن» المرموقة ضمن خطة عملية «ستريكس».',
      ],
      source: 'Spy x Family Official Guide',
    },

    // --- 400 (2 visual + 3 trivia) ---
    {
      slug: 'anime-general-c-visual-edward',
      difficulty: 400,
      mode: 'visual',
      promptAr: 'من هي شخصية أنمي «الخيميائي الفولاذي» (Fullmetal Alchemist) الظاهرة في الصورة؟',
      answerAr: 'إدوارد إلريك',
      acceptedAnswers: ['إدوارد إلريك', 'إدوارد', 'ادوارد الريك', 'Edward Elric', 'Edward'],
      choicesAr: ['روي موستانغ', 'إدوارد إلريك', 'سكار', 'لينغ ياو'],
      media: {
        type: 'image',
        src: 'https://s4.anilist.co/file/anilistcdn/character/large/b11-TA5Nuk7EDUZG.jpg',
        altAr: 'شخصية من أنمي الخيميائي الفولاذي',
        effect: 'pixelate',
        isTransparent: false,
        focusPoint: { x: 50, y: 30 },
      },
      hintsAr: [
        'أصغر خيميائي دولة في تاريخ أمتريس ويبحث مع شقيقه عن حجر الفلاسفة لاستعادة جسديهما.',
        'يرتدي معطفاً أحمر طويلاً ويمتلك أطرافاً آلية معدنية، ويغضب بشدة إذا سخر أحد من قِصر قامته.',
      ],
      source: 'AniList / Fullmetal Alchemist: Brotherhood',
    },
    {
      slug: 'anime-general-c-visual-todoroki',
      difficulty: 400,
      mode: 'visual',
      promptAr: 'من هي شخصية أنمي «أكاديمية بطلي» (My Hero Academia) الظاهرة في الصورة؟',
      answerAr: 'شوتو تودوروكي',
      acceptedAnswers: ['شوتو تودوروكي', 'تودوروكي', 'شوتو', 'Shoto Todoroki', 'Todoroki'],
      choicesAr: ['إيزوكو ميدوريا', 'كاتسوكي باكوغو', 'شوتو تودوروكي', 'تينيا إيدا'],
      media: {
        type: 'image',
        src: 'https://s4.anilist.co/file/anilistcdn/character/large/b89220-KNBwaVFAR8FD.png',
        altAr: 'شخصية من أنمي أكاديمية بطلي',
        effect: 'blur',
        isTransparent: false,
        focusPoint: { x: 50, y: 30 },
      },
      hintsAr: [
        'طالب موهوب في الفصل 1-A يمتلك قدرة مزدوجة تجمع بين الجليد والنار.',
        'يتميّز بشعر مقسوم بلونين أبيض وأحمر وبندبة حول عينه اليسرى.',
      ],
      source: 'AniList / My Hero Academia',
    },
    {
      slug: 'anime-general-c-jjk-sukuna-fingers',
      difficulty: 400,
      mode: 'closest_wins',
      promptAr:
        'في أنمي «جوجوتسو كايسن» (Jujutsu Kaisen)، كم يبلغ إجمالي عدد أصابع «ريومين سوكونا» الملعونة التي يسعى أبطال القصة لجمعها؟',
      answerAr: '20',
      acceptedAnswers: ['20', '20 إصبعاً', '20 اصبع', 'عشرون'],
      choicesAr: ['10', '12', '16', '20'],
      numericAnswer: 20,
      numericUnitAr: 'إصبعاً',
      hintsAr: [
        'تعود هذه الأصابع إلى «ملك اللعنات» الذي امتلك في هيئته الأصلية أربع أذرع.',
        'ابتلع البطل يوجي إيتادوري أول إصبع منها في الحلقة الأولى لإنقاذ أصدقائه.',
      ],
      source: 'Jujutsu Kaisen Manga Vol. 1',
    },
    {
      slug: 'anime-general-c-mha-ua-academy',
      difficulty: 400,
      mode: 'direct',
      promptAr:
        'ما اسم الثانوية المرموقة لتدريب الأبطال في أنمي «أكاديمية بطلي» (My Hero Academia) التي يلتحق بها إيزوكو ميدوريا وزملاؤه؟',
      answerAr: 'أكاديمية يو إيه',
      acceptedAnswers: ['أكاديمية يو إيه', 'يو إيه', 'ثانوية يو إيه', 'U.A.', 'UA', 'UA High'],
      choicesAr: ['أكاديمية يو إيه', 'ثانوية شيكيتسو', 'ثانوية كيتسوبوتسو', 'أكاديمية إيدن'],
      hintsAr: [
        'تُعرف اختصاراً بحرفين إنجليزيين وتضم الفصل الشهير (1-A) بإشراف المعلم شوتا أيزاوا.',
        'شعارها الشهير هو «بلاس ألترا» (Plus Ultra) وتخرّج منها البطل الأسطوري أول مايت.',
      ],
      source: 'My Hero Academia Official Guide',
    },
    {
      slug: 'anime-general-c-ghibli-totoro-studio',
      difficulty: 400,
      mode: 'multiple_choice',
      promptAr:
        'أي فيلم شهير من إنتاج «استوديو غيبلي» عام 1988 أصبحت شخصيته الودودة الضخمة شعاراً رسمياً للاستوديو؟',
      answerAr: 'جاري توتورو',
      acceptedAnswers: ['جاري توتورو', 'توتورو', 'My Neighbor Totoro'],
      choicesAr: ['قلعة هاول المتحركة', 'جاري توتورو', 'الأميرة مونونوكي', 'بونيو'],
      hintsAr: [
        'يروي قصة الشقيقتين «ساتسوكي» و«ماي» بعد انتقالهما مع والدهما إلى منزل ريفي قديم.',
        'تضم أحداثه حافلة خيالية على هيئة قط ضخم ومشهداً شهيراً للانتظار تحت المطر بالمظلة.',
      ],
      source: 'Studio Ghibli Official Archive',
    },

    // --- 600 (2 visual + 3 trivia) ---
    {
      slug: 'anime-general-c-visual-lelouch',
      difficulty: 600,
      mode: 'visual',
      promptAr: 'من هي شخصية أنمي «كود غياس» (Code Geass) الظاهرة في الصورة؟',
      answerAr: 'لولوش لامبيروج',
      acceptedAnswers: ['لولوش لامبيروج', 'لولوش', 'لولوش في بريطانيا', 'Lelouch Lamperouge', 'Lelouch'],
      choicesAr: ['سوزاكو كوروروجي', 'شنايزل إل بريطانيا', 'لولوش لامبيروج', 'رولو لامبيروج'],
      media: {
        type: 'image',
        src: 'https://s4.anilist.co/file/anilistcdn/character/large/b417-gVLmIJu9phcK.png',
        altAr: 'شخصية من أنمي كود غياس',
        effect: 'zoom',
        isTransparent: false,
        focusPoint: { x: 50, y: 30 },
      },
      hintsAr: [
        'أمير منفي وبارع في الشطرنج، يقود حركة التمرّد «الفرسان السود» متخفياً بقناع «زيرو».',
        'تمنحه قدرة «الغياس» في عينه اليسرى إمكانية إصدار أمر مطلق لا يُعصى مرة واحدة لكل شخص.',
      ],
      source: 'AniList / Code Geass',
    },
    {
      slug: 'anime-general-c-visual-okabe',
      difficulty: 600,
      mode: 'visual',
      promptAr: 'من هي شخصية أنمي «شتاينز غيت» (Steins;Gate) الظاهرة في الصورة؟',
      answerAr: 'رينتارو أوكابي',
      acceptedAnswers: ['رينتارو أوكابي', 'أوكابي', 'أوكابي رينتارو', 'هوين كيوما', 'Rintarou Okabe'],
      choicesAr: ['إيتارو هاشيدا', 'يوجو تينوجي', 'مايوري شينا', 'رينتارو أوكابي'],
      media: {
        type: 'image',
        src: 'https://s4.anilist.co/file/anilistcdn/character/large/b35252-DY9TW6pusqeh.png',
        altAr: 'شخصية من أنمي شتاينز غيت',
        effect: 'pixelate',
        isTransparent: false,
        focusPoint: { x: 50, y: 30 },
      },
      hintsAr: [
        'طالب جامعي يرتدي معطف مختبر أبيض ويصف نفسه بـ«العالم المجنون» ويتحدث كثيراً بهاتفه المغلق.',
        'يؤسس مختبر الأدوات المستقبلية في حي أكيهابارا ويكتشف وسيلة لإرسال رسائل إلى الماضي.',
      ],
      source: 'AniList / Steins;Gate',
    },
    {
      slug: 'anime-general-c-fma-equivalent-exchange',
      difficulty: 600,
      mode: 'direct',
      promptAr:
        'ما اسم القانون الأساسي الأهم في علم الخيمياء داخل عالم «الخيميائي الفولاذي»، والذي ينص على أنك لن تحصل على شيء إلا بتقديم ما يعادله قيمةً؟',
      answerAr: 'التبادل المتكافئ',
      acceptedAnswers: ['التبادل المتكافئ', 'قانون التبادل المتكافئ', 'Equivalent Exchange'],
      choicesAr: ['التبادل المتكافئ', 'التحويل البشري', 'قانون الطاقة المطلقة', 'مبدأ الحجر الفلسفي'],
      hintsAr: [
        'يتكرر هذا المبدأ في بداية معظم الحلقات كقاعدة ذهبية لا يجوز للخيميائي كسرها.',
        'تهدف مادة «حجر الفلاسفة» الأسطورية إلى تجاوز قيود هذا القانون الخيميائي الصارم.',
      ],
      source: 'Fullmetal Alchemist: Brotherhood',
    },
    {
      slug: 'anime-general-c-vinland-saga-thorfinn',
      difficulty: 600,
      mode: 'multiple_choice',
      promptAr:
        'في أنمي «ملحمة فينلاند» (Vinland Saga)، ما اسم البطل الشاب ابن المحارب «ثورز» الذي يخوض رحلة طويلة من الانتقام نحو السلام؟',
      answerAr: 'ثورفين',
      acceptedAnswers: ['ثورفين', 'ثورفين كارلسيفني', 'Thorfinn'],
      choicesAr: ['أسكيلاد', 'ثورفين', 'كانوت', 'ثوركيل'],
      hintsAr: [
        'نشأ في أيسلندا ورافق فرقة «أسكيلاد» لسنوات طوال قبل أن تتبدل حياته كلياً في المزرعة.',
        'يستلهم اسمه من المستكشف التاريخي الذي سعى للوصول إلى أرض «فينلاند» البعيدة.',
      ],
      source: 'Vinland Saga Official Guide',
    },
    {
      slug: 'anime-general-c-mob-psycho-one',
      difficulty: 600,
      mode: 'direct',
      promptAr:
        'ما الاسم المستعار لمؤلف مانغا «موب سايكو 100» (Mob Psycho 100)، وهو نفسه مبتكر القصة الأصلية لأنمي «ون بانش مان»؟',
      answerAr: 'ون (ONE)',
      acceptedAnswers: ['ون (ONE)', 'ون', 'ONE', 'وان'],
      choicesAr: ['يوسوكي موراتا', 'غيجي أكوتامي', 'ون (ONE)', 'كوهي هوريكوشي'],
      hintsAr: [
        'نشر أعماله الأولى كقصص ويب مرسومة بأسلوب بسيط قبل أن تحقق شهرة عالمية هائلة.',
        'اسمه المستعار هو كلمة إنجليزية تعني الرقم «واحد».',
      ],
      source: 'Shogakukan / Ura Sunday',
    },
  ],

  // =========================================================================
  // 4. ون بيس (one-piece) — 6 verified AniList visuals + 9 fresh lore
  // =========================================================================
  'one-piece': [
    // --- 200 (2 visual + 3 lore) ---
    {
      slug: 'one-piece-c-visual-luffy',
      difficulty: 200,
      mode: 'visual',
      promptAr: 'من هي شخصية «ون بيس» الظاهرة في الصورة؟',
      answerAr: 'مونكي دي لوفي',
      acceptedAnswers: ['مونكي دي لوفي', 'لوفي', 'Monkey D. Luffy', 'Luffy'],
      choicesAr: ['مونكي دي لوفي', 'بورتغاس دي إيس', 'سابو', 'شانكس'],
      media: {
        type: 'image',
        src: 'https://s4.anilist.co/file/anilistcdn/character/large/b40-MNypXsxSRb1R.png',
        altAr: 'شخصية من أنمي ون بيس',
        effect: 'blur',
        isTransparent: false,
        focusPoint: { x: 50, y: 30 },
      },
      hintsAr: [
        'قائد طاقم قبعة القش صاحب الندبة الصغيرة تحت عينه اليسرى والابتسامة العريضة.',
        'يمتلك جسماً مطاطياً بعد تناوله فاكهة شيطان في طفولته بقريته فوشيا.',
      ],
      source: 'AniList / One Piece',
    },
    {
      slug: 'one-piece-c-visual-nami',
      difficulty: 200,
      mode: 'visual',
      promptAr: 'من هي شخصية «ون بيس» الظاهرة في الصورة؟',
      answerAr: 'نامي',
      acceptedAnswers: ['نامي', 'Nami'],
      choicesAr: ['نيكو روبين', 'نامي', 'نفرتاري فيفي', 'بوا هانكوك'],
      media: {
        type: 'image',
        src: 'https://s4.anilist.co/file/anilistcdn/character/large/b723-vp5hPptgnNEC.png',
        altAr: 'شخصية من أنمي ون بيس',
        effect: 'zoom',
        isTransparent: false,
        focusPoint: { x: 50, y: 30 },
      },
      hintsAr: [
        'ملاّحة طاقم قبعة القش البارعة في رسم الخرائط وتوقّع تغيرات الطقس البحري.',
        'تقاتل بعصا الطقس «كليما تاكت» وتحلم برسم خريطة كاملة للعالم.',
      ],
      source: 'AniList / One Piece',
    },
    {
      slug: 'one-piece-c-gomu-gomu-fruit',
      difficulty: 200,
      mode: 'direct',
      promptAr:
        'ما الاسم الذي عُرفت به فاكهة الشيطان التي تناولها لوفي في بداية القصة ومنحت جسده خصائص المطاط؟',
      answerAr: 'غومو غومو نو مي',
      acceptedAnswers: ['غومو غومو نو مي', 'فاكهة المطاط', 'جومو جومو نو مي', 'Gomu Gomu no Mi'],
      choicesAr: ['ميرا ميرا نو مي', 'بارا بارا نو مي', 'غومو غومو نو مي', 'غورا غورا نو مي'],
      hintsAr: [
        'أُحضرت أصلاً على سفينة قراصنة الشعر الأحمر وتناولها لوفي بالخطأ وهو صغير في حانة ماكينو.',
        'تُصنّف ظاهرياً كباراميسيا قبل الكشف عن حقيقتها الأسطورية لاحقاً في آرك وانو.',
      ],
      source: 'One Piece Manga Ch. 1',
    },
    {
      slug: 'one-piece-c-devil-fruit-weakness',
      difficulty: 200,
      mode: 'multiple_choice',
      promptAr:
        'ما القدرة الطبيعية التي يفقدها كل من يتناول «فاكهة الشيطان» في عالم «ون بيس» للأبد؟',
      answerAr: 'السباحة',
      acceptedAnswers: ['السباحة', 'سباحة', 'القدرة على السباحة', 'Swimming'],
      choicesAr: ['الرؤية ليلاً', 'الجري السريع', 'التنفس على اليابسة', 'السباحة'],
      hintsAr: [
        'يُقال في عالم القصة إن البحر يمقت آكلي فواكه الشيطان ويسلبهم قواهم.',
        'يسقط آكل الفاكهة في الماء كالمطرقة ويُضعفه أيضاً حجر «الكايروسيكي» البحري.',
      ],
      source: 'One Piece World Rules',
    },
    {
      slug: 'one-piece-c-grand-line-sea',
      difficulty: 200,
      mode: 'direct',
      promptAr:
        'ما اسم التيار البحري الخطير الذي يطوّق العالم في «ون بيس» ويُعرف بـ«مقبرة القراصنة» وتدور فيه مغامرات الطاقم بعد البحر الشرقي؟',
      answerAr: 'الغراند لاين',
      acceptedAnswers: ['الغراند لاين', 'غراند لاين', 'الخط العظيم', 'Grand Line'],
      choicesAr: ['الغراند لاين', 'البحر الأزرق الشرقي', 'الحزام الهادئ', 'الريد لاين'],
      hintsAr: [
        'يُقسم إلى نصفين هما «الجنة» و«العالم الجديد»، ولا تعمل فيه البوصلة العادية بل «اللوغ بوس».',
        'يُحيط به الحزام الهادئ المليء بملوك البحر، ويبدأ الدخول إليه عبر الجبل المقلوب.',
      ],
      source: 'One Piece Manga Vol. 12',
    },

    // --- 400 (2 visual + 3 lore) ---
    {
      slug: 'one-piece-c-visual-sanji',
      difficulty: 400,
      mode: 'visual',
      promptAr: 'من هي شخصية «ون بيس» الظاهرة في الصورة؟',
      answerAr: 'سانجي',
      acceptedAnswers: ['سانجي', 'فينسموك سانجي', 'Sanji', 'Vinsmoke Sanji'],
      choicesAr: ['رورونوا زورو', 'سانجي', 'سابو', 'كافنديش'],
      media: {
        type: 'image',
        src: 'https://s4.anilist.co/file/anilistcdn/character/large/b305-6lisPmHtCnLT.png',
        altAr: 'شخصية من أنمي ون بيس',
        effect: 'pixelate',
        isTransparent: false,
        focusPoint: { x: 50, y: 30 },
      },
      hintsAr: [
        'طباخ طاقم قبعة القش الشهير بأناقته وببدلته الرسمية وشعره الأشقر.',
        'يعتمد في القتال على ركلات ساقيه فقط حفاظاً على يديه للطبخ، وتعلّم في مطعم «باراتي».',
      ],
      source: 'AniList / One Piece',
    },
    {
      slug: 'one-piece-c-visual-usopp',
      difficulty: 400,
      mode: 'visual',
      promptAr: 'من هي شخصية «ون بيس» الظاهرة في الصورة؟',
      answerAr: 'أوسوب',
      acceptedAnswers: ['أوسوب', 'اوسوب', 'سوغيكينغ', 'Usopp'],
      choicesAr: ['فرانكي', 'باغي', 'أوسوب', 'كروكودايل'],
      media: {
        type: 'image',
        src: 'https://s4.anilist.co/file/anilistcdn/character/large/b724-GFGgI9AJQkfy.jpg',
        altAr: 'شخصية من أنمي ون بيس',
        effect: 'blur',
        isTransparent: false,
        focusPoint: { x: 50, y: 30 },
      },
      hintsAr: [
        'قنّاص طاقم قبعة القش الماهر بالمقلاع، وينحدر من قرية «سيروب» في البحر الشرقي.',
        'انضم إلى الطاقم بعد الدفاع عن قريته وصديقته «كايا»، ويحلم بأن يصبح محارب بحر شجاعاً.',
      ],
      source: 'AniList / One Piece',
    },
    {
      slug: 'one-piece-c-ace-mera-mera',
      difficulty: 400,
      mode: 'direct',
      promptAr:
        'ما اسم فاكهة الشيطان من نوع «لوغيا» التي امتلكها «بورتغاس دي إيس» (ثم ورثها «سابو» لاحقاً) وتمنح مستخدمها التحكم الكامل بالنار؟',
      answerAr: 'ميرا ميرا نو مي',
      acceptedAnswers: ['ميرا ميرا نو مي', 'فاكهة النار', 'فاكهة اللهب', 'Mera Mera no Mi'],
      choicesAr: ['ماغو ماغو نو مي', 'بيكا بيكا نو مي', 'غورو غورو نو مي', 'ميرا ميرا نو مي'],
      hintsAr: [
        'بفضلها لُقّب إيس بـ«قبضة النار»، وأصبحت الجائزة الكبرى في حلبة الكولوسيوم في دريسروزا.',
        'اسمها الياباني مأخوذ من صوت اشتعال اللهب وتوهّجه، وتُعد من أشهر فواكه اللوغيا.',
      ],
      source: 'One Piece Manga Vol. 18 & Vol. 74',
    },
    {
      slug: 'one-piece-c-haki-three-types',
      difficulty: 400,
      mode: 'multiple_choice',
      promptAr:
        'ينقسم نظام «الهاكي» في «ون بيس» إلى ثلاثة أنواع: التنبؤ والتسلح، ونوع ثالث نادر جداً لا يُكتسب بالتدريب بل يولد به نخبة من أصحاب العزيمة؛ ما اسمه؟',
      answerAr: 'الهاكي الملكي',
      acceptedAnswers: [
        'الهاكي الملكي',
        'هاكي الملكي',
        'هاكي الملوك',
        'هاكي الفاتح',
        'Haoshoku Haki',
      ],
      choicesAr: ['الهاكي الملكي', 'هاكي العاصفة', 'هاكي البرق', 'هاكي الروح'],
      hintsAr: [
        'يُعرف باليابانية بـ«هاوشوكو هاكي» ويُتيح لصاحبه إسقاط الخصوم ذوي الإرادة الضعيفة بمجرد هالته.',
        'يمتلكه قادة عظام مثل شانكس ولوفي وروجر واللحية البيضاء.',
      ],
      source: 'One Piece Manga Ch. 597',
    },
    {
      slug: 'one-piece-c-marineford-war',
      difficulty: 400,
      mode: 'direct',
      promptAr:
        'ما اسم مقر البحرية السابق الذي شهد «حرب القمة» الكبرى التي خاضها قراصنة اللحية البيضاء ولوفي لإنقاذ إيس؟',
      answerAr: 'مارينفورد',
      acceptedAnswers: ['مارينفورد', 'جزيرة مارينفورد', 'Marineford'],
      choicesAr: ['إيمبل داون', 'مارينفورد', 'إينيس لوبي', 'سابودي'],
      hintsAr: [
        'جزيرة على شكل هلال كانت تمثّل أحد أضلاع مثلث العدالة التابع لحكومة العالم.',
        'بعد الدمار الهائل فيها نقل الأدميرال أكاينو مقر البحرية إلى العالم الجديد.',
      ],
      source: 'One Piece Manga Vol. 56-59',
    },

    // --- 600 (2 visual + 3 lore) ---
    {
      slug: 'one-piece-c-visual-law',
      difficulty: 600,
      mode: 'visual',
      promptAr: 'من هي شخصية «ون بيس» الظاهرة في الصورة؟',
      answerAr: 'ترافالغار لاو',
      acceptedAnswers: ['ترافالغار لاو', 'لاو', 'ترافالغار دي ووتر لاو', 'Trafalgar Law', 'Law'],
      choicesAr: ['يوستاس كيد', 'كيلر', 'ترافالغار لاو', 'إكس دريك'],
      media: {
        type: 'image',
        src: 'https://s4.anilist.co/file/anilistcdn/character/large/b13767-U604OJN9dxCn.jpg',
        altAr: 'شخصية من أنمي ون بيس',
        effect: 'zoom',
        isTransparent: false,
        focusPoint: { x: 50, y: 30 },
      },
      hintsAr: [
        'قائد «قراصنة القلب» وأحد أفراد «الجيل الأسوأ»، ويُلقّب بـ«جرّاح الموت».',
        'تحالف مع لوفي في بانك هازارد ودريسروزا ووانو، ويحمل سيفاً طويلاً يُدعى «كيكوكو».',
      ],
      source: 'AniList / One Piece',
    },
    {
      slug: 'one-piece-c-visual-ace',
      difficulty: 600,
      mode: 'visual',
      promptAr: 'من هي شخصية «ون بيس» الظاهرة في الصورة؟',
      answerAr: 'بورتغاس دي إيس',
      acceptedAnswers: ['بورتغاس دي إيس', 'إيس', 'ايس', 'Portgas D. Ace', 'Ace'],
      choicesAr: ['سابو', 'ماركو', 'شانكس', 'بورتغاس دي إيس'],
      media: {
        type: 'image',
        src: 'https://s4.anilist.co/file/anilistcdn/character/large/b2072-Lc6jEdsueJUK.jpg',
        altAr: 'شخصية من أنمي ون بيس',
        effect: 'pixelate',
        isTransparent: false,
        focusPoint: { x: 50, y: 30 },
      },
      hintsAr: [
        'الأخ الأكبر بالتبني للوفي وقائد الفرقة الثانية في أسطول قراصنة اللحية البيضاء.',
        'يرتدي قبعة برتقالية مميزة بوجوه مبتسمة وحزينة وقلادة خرز حمراء حول عنقه.',
      ],
      source: 'AniList / One Piece',
    },
    {
      slug: 'one-piece-c-gol-d-roger-ship',
      difficulty: 600,
      mode: 'direct',
      promptAr:
        'ما اسم السفينة الأسطورية التي أبحر بها ملك القراصنة «غول دي روجر» إلى نهاية العالم، والتي بناها النجّار «توم» في ووتر سيفن؟',
      answerAr: 'أورو جاكسون',
      acceptedAnswers: ['أورو جاكسون', 'اورو جاكسون', 'Oro Jackson'],
      choicesAr: ['أورو جاكسون', 'ريد فورس', 'ثاوزند ساني', 'بولار تانغ'],
      hintsAr: [
        'صُنعت من خشب «شجرة الكنز آدم» النادر، تماماً مثل سفينة طاقم قبعة القش الثانية.',
        'كانت السفينة الوحيدة في العصر الحديث التي وصلت إلى جزيرة لاف تيل.',
      ],
      source: 'One Piece Manga Vol. 37 & Vol. 96',
    },
    {
      slug: 'one-piece-c-zoro-enma-sword',
      difficulty: 600,
      mode: 'multiple_choice',
      promptAr:
        'ما اسم السيف الأسطوري في بلاد «وانو» الذي كان يخص الساموراي «كوزوكي أودين» وحصل عليه «رورونوا زورو» قبل معركة أونيغاشيما؟',
      answerAr: 'إنما',
      acceptedAnswers: ['إنما', 'انما', 'سيف إنما', 'Enma'],
      choicesAr: ['شوسوي', 'إنما', 'وادو إيتشيمونجي', 'سانداي كيتيتسو'],
      hintsAr: [
        'أحد السيفين الوحيدين اللذين تمكّنا من ترك ندبة دائمة على جسد الإمبراطور كايدو.',
        'يمتص هذا السيف «هاكي التسلح» من حامله بقوة مفرطة ما لم ينجح السيّاف في ترويضه.',
      ],
      source: 'One Piece Manga Ch. 953-955',
    },
    {
      slug: 'one-piece-c-impel-down-levels',
      difficulty: 600,
      mode: 'closest_wins',
      promptAr:
        'كم عدد الطوابق الرئيسية تحت الماء في سجن حكومة العالم الحصين «إيمبل داون» (بما فيها الطابق السري الأخير «الجحيم الأبدي»)?',
      answerAr: '6',
      acceptedAnswers: ['6', '6 طوابق', 'ستة طوابق', 'ستة'],
      choicesAr: ['4', '5', '6', '8'],
      numericAnswer: 6,
      numericUnitAr: 'طوابق',
      hintsAr: [
        'تزداد قسوة الطوابق كلما نزلت أعمق تحت سطح البحر، بدءاً من «الجحيم القرمزي» الأول.',
        'يضم الطابق الأخير السري أخطر المجرمين الذين تريد الحكومة محو وجودهم، وقد سُجن فيه إيس وجينبي وكروكودايل.',
      ],
      source: 'One Piece Manga Vol. 54-56',
    },
  ],

  // =========================================================================
  // 5. كلاسيكيات سبيستون والجيل الذهبي (spacetoon-classics) — ZERO MUSIC
  // =========================================================================
  'spacetoon-classics': [
    // --- 200 ---
    {
      slug: 'spacetoon-classics-c-adnan-absi',
      difficulty: 200,
      mode: 'direct',
      promptAr:
        'في المسلسل الكلاسيكي الشهير «عدنان ولينا»، ما اسم صديق عدنان المقرّب ذي الشعر المنكوش الذي يلتقيه على جزيرة الضفادع ويرافقه في مغامراته؟',
      answerAr: 'عبسي',
      acceptedAnswers: ['عبسي', 'جيمسي', 'Jimsy'],
      choicesAr: ['عبسي', 'علام', 'نامق', 'سميرة'],
      hintsAr: [
        'يشتهر بشراهته الشديدة للطعام وبولائه الكبير لعدنان طوال الرحلة.',
        'كان يعيش بمفرده ويصطاد في الجزيرة قبل أن يصبح أفضل صديق للبطل.',
      ],
      source: 'Future Boy Conan Arabic Dub',
    },
    {
      slug: 'spacetoon-classics-c-spacetoon-sport-planet',
      difficulty: 200,
      mode: 'multiple_choice',
      promptAr:
        'على أي كوكب من كواكب قناة «سبيستون» تُعرض مسلسلات الملاعب والتحدي مثل «الكابتن ماجد» و«سلام دانك» و«أبطال الكرة»؟',
      answerAr: 'كوكب رياضة',
      acceptedAnswers: ['كوكب رياضة', 'رياضة', 'كوكب الرياضة'],
      choicesAr: ['كوكب مغامرات', 'كوكب رياضة', 'كوكب كوميديا', 'كوكب تاريخ'],
      hintsAr: [
        'يُقدّم نفسه في فواصل القناة بوصفه «كوكب التحدي والقوة».',
        'يضم أعمال كرة القدم وكرة السلة وسباقات السيارات المصغّرة مثل «سابق ولاحق».',
      ],
      source: 'Spacetoon Channel Planets',
    },
    {
      slug: 'spacetoon-classics-c-ana-wa-akhi-waseem',
      difficulty: 200,
      mode: 'direct',
      promptAr:
        'في مسلسل «أنا وأخي» الذي عُرض على سبيستون، ما اسم الطفل الصغير الذي يعتني به شقيقه الأكبر «سامي» بحب ومسؤولية بعد رحيل والدتهما؟',
      answerAr: 'وسيم',
      acceptedAnswers: ['وسيم', 'وسيم الصغير'],
      choicesAr: ['حسان', 'أمجد', 'وسيم', 'كريم'],
      hintsAr: [
        'طفل صغير لطيف يذهب إلى الحضانة ويرتبط بشقيقه الأكبر ارتباطاً وثيقاً.',
        'تُظهر القصة الترابط الأسري والرحمة بين الأخوين ووالدهما عادل.',
      ],
      source: 'Baby & Me Arabic Dub',
    },
    {
      slug: 'spacetoon-classics-c-inazuma-amer',
      difficulty: 200,
      mode: 'direct',
      promptAr:
        'في الدبلجة العربية لمسلسل «أبطال الكرة» (Inazuma Eleven)، ما اسم قائد فريق «النسور» وحارس المرمى المتحمّس صاحب تقنية «يد الطيف»؟',
      answerAr: 'عامر',
      acceptedAnswers: ['عامر', 'إندو مامورو', 'Endou Mamoru'],
      choicesAr: ['زين', 'جهاد', 'سد', 'عامر'],
      hintsAr: [
        'يرتدي عصابة برتقالية على رأسه ويعشق كرة القدم منذ طفولته متأثراً بجده الحارس القديم.',
        'يجمع اللاعبين لإحياء نادي كرة القدم في مدرسته والمنافسة في البطولة الوطنية.',
      ],
      source: 'Inazuma Eleven Arabic Dub',
    },
    {
      slug: 'spacetoon-classics-c-beyblade-mansour',
      difficulty: 200,
      mode: 'multiple_choice',
      promptAr:
        'في الدبلجة العربية للجزء الأول الكلاسيكي من «بي بليد» (Beyblade)، ما اسم بطل فريق «الصاعقة» صاحب البلبل ذي الوحش الأسطوري «التنين الأزرق»؟',
      answerAr: 'منصور',
      acceptedAnswers: ['منصور', 'تاكاو', 'تيسون', 'Tyson'],
      choicesAr: ['منصور', 'يمان', 'راي', 'علاء'],
      hintsAr: [
        'فتى مندفع يرتدي قبعة زرقاء ويسافر مع أصدقائه حول العالم لخوض بطولات البلابل.',
        'ينافسه في الفريق والمباريات صديقه الهادئ «كاي» صاحب وحش العنقاء الحمراء.',
      ],
      source: 'Beyblade (2001) Arabic Dub',
    },

    // --- 400 ---
    {
      slug: 'spacetoon-classics-c-tsubasa-yassin',
      difficulty: 400,
      mode: 'direct',
      promptAr:
        'في الدبلجة العربية لـ«الكابتن ماجد»، من هو اللاعب المهاري الذي شكّل مع ماجد «الثنائي الذهبي» في فريق المجد قبل أن ينتقل مع والده الرسام؟',
      answerAr: 'ياسين',
      acceptedAnswers: ['ياسين', 'تارو ميساكي', 'Taro Misaki'],
      choicesAr: ['عمر', 'ياسين', 'مازن', 'رعد'],
      hintsAr: [
        'يرتدي القميص رقم 11 واشتهر بتناغمه المذهل وتبادل التمريرات السريعة مع ماجد.',
        'يتنقل بين المدن كثيراً بسبب عمل والده، ثم يعود لاحقاً للعب مع المنتخب.',
      ],
      source: 'Captain Tsubasa Arabic Dub',
    },
    {
      slug: 'spacetoon-classics-c-slamdunk-fadi',
      difficulty: 400,
      mode: 'direct',
      promptAr:
        'في الدبلجة العربية لأنمي «سلام دانك»، من هو اللاعب الهادئ فائق الموهبة ذو الشعر الأسود والقميص رقم 11 الذي ينافس «حسان» داخل فريق الصقور؟',
      answerAr: 'فادي',
      acceptedAnswers: ['فادي', 'كايدي روكاوا', 'Kaede Rukawa'],
      choicesAr: ['سعد', 'جواد', 'فادي', 'بدر'],
      hintsAr: [
        'يعشق النوم في أوقات فراغه ويركب دراجته الهوائية إلى المدرسة كل صباح.',
        'يُعد أبرز هدّاف في فريق الصقور ومنافساً قوياً للاعب «سامي» من فريق الشعلة.',
      ],
      source: 'Slam Dunk Arabic Dub',
    },
    {
      slug: 'spacetoon-classics-c-sali-miss-minchin',
      difficulty: 400,
      mode: 'multiple_choice',
      promptAr:
        'في مسلسل «سالي» الكلاسيكي، ما اسم مديرة المدرسة الداخلية الصارمة التي تعامل سالي بقسوة وتجبرها على العمل خادمةً بعد أن تفقد ثروتها؟',
      answerAr: 'الآنسة منشن',
      acceptedAnswers: ['الآنسة منشن', 'منشن', 'الانسة منشن', 'Miss Minchin'],
      choicesAr: ['الآنسة إيميليا', 'السيدة ماري', 'الآنسة لافينيا', 'الآنسة منشن'],
      hintsAr: [
        'تدير المدرسة في العاصمة البريطانية لندن مع شقيقتها الطيبة «إيميليا».',
        'كانت تبالغ في مجاملة سالي أيام ثرائها ثم انقلبت عليها تماماً فور سماع خبر إفلاس والدها.',
      ],
      source: 'Princess Sara Arabic Dub',
    },
    {
      slug: 'spacetoon-classics-c-digimon-yamen',
      difficulty: 400,
      mode: 'direct',
      promptAr:
        'في الجزء الأول من «أبطال الديجيتال»، من هو الفتى الذي يمتلك «قلادة الصداقة» الزرقاء ويرافقه المرافق الرقمي «كاسر» الذي يتطور إلى «رماح»؟',
      answerAr: 'يامن',
      acceptedAnswers: ['يامن', 'ياماتو', 'Yamato Ishida'],
      choicesAr: ['يامن', 'شادي', 'زين', 'وسيم'],
      hintsAr: [
        'الأخ الأكبر للطفل «وسيم» وأقرب رفيق ومنافس للقائد «أمجد» داخل المجموعة.',
        'يُعرف بهدوئه واهتمامه الشديد بحماية أخيه الصغير طوال رحلتهم في العالم الرقمي.',
      ],
      source: 'Digimon Adventure Arabic Dub',
    },
    {
      slug: 'spacetoon-classics-c-spacetoon-ten-planets',
      difficulty: 400,
      mode: 'closest_wins',
      promptAr:
        'كم عدد الكواكب الأساسية الكلاسيكية التي اشتهرت بها قناة «سبيستون» لتصنيف برامجها (مثل أكشن ومغامرات ورياضة وزمردة وغيرها)؟',
      answerAr: '10',
      acceptedAnswers: ['10', '10 كواكب', 'عشرة كواكب', 'عشرة'],
      choicesAr: ['8', '10', '12', '7'],
      numericAnswer: 10,
      numericUnitAr: 'كواكب',
      hintsAr: [
        'تضم القائمة أيضاً كواكب بونبون وكوميديا وتاريخ وعلوم وأبجد وأفلام.',
        'يُعد هذا العدد الكامل للمنظومة الفضائية التي بُنيت عليها هوية القناة منذ انطلاقها.',
      ],
      source: 'Spacetoon Official Identity Archive',
    },

    // --- 600 ---
    {
      slug: 'spacetoon-classics-c-grendizer-daisuke',
      difficulty: 600,
      mode: 'direct',
      promptAr:
        'في المسلسل الكلاسيكي «مغامرات الفضاء غريندايزر»، ما الاسم الأرضي الذي يتخفى به الأمير «دوق فليد» ويعمل به في مزرعة الدكتور آمون؟',
      answerAr: 'دايسكي',
      acceptedAnswers: ['دايسكي', 'دايسكي آمون', 'Daisuke Umon'],
      choicesAr: ['كوجي', 'هيكارو', 'دايسكي', 'غورو'],
      hintsAr: [
        'ينحدر في الأصل من كوكب «فليد» الذي دمّرته قوات فيغا الشريرة بقيادة فيغا الكبير.',
        'يقود الآلي العملاق للدفاع عن كوكب الأرض ويُرافقه في المعارك «كوجي كابوتو».',
      ],
      source: 'UFO Robot Grendizer Arabic Dub',
    },
    {
      slug: 'spacetoon-classics-c-tsubasa-roberto',
      difficulty: 600,
      mode: 'hint_ladder',
      promptAr:
        'في «الكابتن ماجد»، من هو اللاعب البرازيلي السابق الذي أصيب في عينه فأشرف على تدريب ماجد الصغير وعلمه أساسيات كرة القدم ووعده بالسفر إلى البرازيل؟',
      answerAr: 'روبرتو',
      acceptedAnswers: ['روبرتو', 'روبرتو هونغو', 'فواز', 'Roberto Hongo'],
      choicesAr: ['مأمون', 'مازن', 'كامل', 'روبرتو'],
      hintsAr: [
        'صديق قديم لوالد ماجد، أقام في منزل العائلة وترك لماجد دفتر ملاحظات كروية قيّماً.',
        'كان لاعباً سابقاً في منتخب البرازيل، وأشرف لاحقاً على احتراف ماجد في نادي ساو باولو.',
      ],
      source: 'Captain Tsubasa Arabic Dub',
    },
    {
      slug: 'spacetoon-classics-c-romeo-bianca',
      difficulty: 600,
      mode: 'multiple_choice',
      promptAr:
        'في المسلسل الكلاسيكي «عهد الأصدقاء»، ما اسم الشقيقة الصغرى لـ«ألفريدو» التي يقاتل لحمايتها وتصبح لاحقاً ممرضة وزوجة لـ«روميو»؟',
      answerAr: 'بيانكا',
      acceptedAnswers: ['بيانكا', 'Bianca'],
      choicesAr: ['بيانكا', 'أنجيليتا', 'نيكيتا', 'إيزابيلا'],
      hintsAr: [
        'افترقت عن شقيقها ألفريدو بعد مأساة عائلتهما النبيلة قبل أن يجمعها القدر بروميو في ميلانو.',
        'ظلّت وفية لذكرى أخيها ورافقت روميو في تحقيق حلمه بأن يصبح معلماً.',
      ],
      source: 'Romeos Blue Skies Arabic Dub',
    },
    {
      slug: 'spacetoon-classics-c-les-miserables-valjean',
      difficulty: 600,
      mode: 'direct',
      promptAr:
        'في المسلسل الكلاسيكي «البؤساء» الذي عُرض على سبيستون، ما اسم الرجل الشهم الذي يتبنّى الطفلة اليتيمة «كوزيت» ويحميها من مطاردة المفتش «جافير»؟',
      answerAr: 'جان فالجان',
      acceptedAnswers: ['جان فالجان', 'فالجان', 'Jean Valjean'],
      choicesAr: ['ماريوس', 'جان فالجان', 'تيناردييه', 'غافروش'],
      hintsAr: [
        'سُجن في شبابه 19 عاماً بسبب سرقة رغيف خبز لإطعام أبناء أخته الجياع، ثم تغيّرت حياته بالكامل.',
        'أصبح لاحقاً عمدة محبوباً لمدينة «مونتروي» باسم مستعار هو السيد «مادلين».',
      ],
      source: 'Les Miserables: Shoujo Cosette Arabic Dub',
    },
    {
      slug: 'spacetoon-classics-c-adnan-doctor-rami',
      difficulty: 600,
      mode: 'direct',
      promptAr:
        'في مسلسل «عدنان ولينا»، ما اسم جد «لينا» العالم العبقري المختص بـ«الطاقة الشمسية» والذي تطارده قلعة «علام» طمعاً في علمه؟',
      answerAr: 'الدكتور رامي',
      acceptedAnswers: ['الدكتور رامي', 'رامي', 'دكتور رامي', 'الدكتور لاو'],
      choicesAr: ['القبطان نامق', 'العم فارس', 'الدكتور رامي', 'الدكتور بدر'],
      hintsAr: [
        'نجا من الحرب الكارثية وعاش متخفياً لحماية سر تشغيل الطاقة الشمسية من أيدي الأشرار.',
        'رفض تسليم أسراره العلمية لـ«علام» وساعد عدنان ولينا في حماية «أرض الأمل».',
      ],
      source: 'Future Boy Conan Arabic Dub',
    },
  ],

  // =========================================================================
  // 6. ألعاب الفيديو الكلاسيكية (classic-gaming)
  // =========================================================================
  'classic-gaming': [
    // --- 200 ---
    {
      slug: 'classic-gaming-c-mario-bowser',
      difficulty: 200,
      mode: 'direct',
      promptAr:
        'في سلسلة ألعاب «سوبر ماريو» الكلاسيكية، ما اسم ملك «الكوبا» الضخم الشبيه بالسلحفاة الذي يُعد الخصم الرئيسي لماريو؟',
      answerAr: 'باوزر',
      acceptedAnswers: ['باوزر', 'الملك كوبا', 'Bowser'],
      choicesAr: ['باوزر', 'واريو', 'يوشي', 'دونكي كونغ'],
      hintsAr: [
        'يتميّز بدرعه الشائك وقدرته على نفث النار، ويحاول باستمرار اختطاف أميرة مملكة الفطر.',
        'يُعرف في النسخة اليابانية الأصلية بلقب «كوبا» (Koopa).',
      ],
      source: 'Nintendo Super Mario Encyclopedia',
    },
    {
      slug: 'classic-gaming-c-sonic-gold-rings',
      difficulty: 200,
      mode: 'multiple_choice',
      promptAr:
        'في ألعاب «سونيك القنفذ» (Sonic the Hedgehog) الكلاسيكية، ما العنصر اللامع الذي يجمعه سونيك طوال المراحل ويحميه من الخسارة عند اصطدامه بالعدو؟',
      answerAr: 'الحلقات الذهبية',
      acceptedAnswers: ['الحلقات الذهبية', 'الحلقات', 'حلقات ذهبية', 'Gold Rings', 'Rings'],
      choicesAr: ['العملات الفضية', 'الحلقات الذهبية', 'النجوم الزرقاء', 'التفاح الأحمر'],
      hintsAr: [
        'تتناثر حول سونيك في كل اتجاه عند تلقّيه ضربة بدلاً من خسارة حياته مباشرة.',
        'جمع مئة منها يمنح اللاعب حياة إضافية في الأجزاء الكلاسيكية على جهاز سيغا ميغا درايف.',
      ],
      source: 'SEGA Sonic the Hedgehog (1991)',
    },
    {
      slug: 'classic-gaming-c-mario-yoshi',
      difficulty: 200,
      mode: 'direct',
      promptAr:
        'في سلسلة «سوبر ماريو»، ما اسم الديناصور الأخضر الودود الذي يمتطيه ماريو ويستخدم لسانه الطويل لابتلاع الأعداء؟',
      answerAr: 'يوشي',
      acceptedAnswers: ['يوشي', 'Yoshi'],
      choicesAr: ['تود', 'كوبا', 'يوشي', 'كيربي'],
      hintsAr: [
        'ظهر لأول مرة عام 1990 في لعبة «سوبر ماريو وورلد» على جهاز سوبر نينتندو.',
        'يضع بيضاً منقطاً بالأخضر والأبيض ويحمل سرجاً أحمر على ظهره.',
      ],
      source: 'Nintendo Super Mario World (1990)',
    },
    {
      slug: 'classic-gaming-c-sonic-dr-eggman',
      difficulty: 200,
      mode: 'direct',
      promptAr:
        'من هو العالِم الشرير العبقري ذو الشارب الطويل والخصم الأبرز لـ«سونيك» في سلسلة ألعاب سيغا الكلاسيكية؟',
      answerAr: 'الدكتور إغمان',
      acceptedAnswers: [
        'الدكتور إغمان',
        'إغمان',
        'دكتور إغمان',
        'روبوتنيك',
        'الدكتور روبوتنيك',
        'Dr. Eggman',
        'Dr. Robotnik',
      ],
      choicesAr: ['الدكتور وايلي', 'الدكتور كورتيكس', 'الدكتور أوك', 'الدكتور إغمان'],
      hintsAr: [
        'يرتدي معطفاً أحمر ونظارة مستديرة، ويبتكر جيوشاً من الروبوتات للسيطرة على العالم.',
        'يسعى دائماً للاستيلاء على «زمردات الفوضى» السبع لبناء إمبراطوريته.',
      ],
      source: 'SEGA Sonic Encyclopedia',
    },
    {
      slug: 'classic-gaming-c-crash-wumpa-fruit',
      difficulty: 200,
      mode: 'multiple_choice',
      promptAr:
        'في ألعاب «كراش بانديكوت» (Crash Bandicoot) الكلاسيكية، ما اسم الثمرة الشهيرة التي يجمعها كراش ليحصل على حياة إضافية عند جمع 100 منها؟',
      answerAr: 'فاكهة الومبا',
      acceptedAnswers: ['فاكهة الومبا', 'الومبا', 'ومبا', 'تفاح الومبا', 'Wumpa Fruit'],
      choicesAr: ['فاكهة الومبا', 'الموز الذهبي', 'توت الفطر', 'ثمار الكوكو'],
      hintsAr: [
        'فاكهة خيالية برتقالية وحمراء تشبه التفاح وتوجد بكثرة داخل الصناديق الخشبية.',
        'تُعد الطعام المفضل لدى كراش وشقيقته كوكو في الجزر الاستوائية.',
      ],
      source: 'Crash Bandicoot (1996) Official Manual',
    },

    // --- 400 ---
    {
      slug: 'classic-gaming-c-crash-aku-aku',
      difficulty: 400,
      mode: 'direct',
      promptAr:
        'في ثلاثية «كراش بانديكوت» الكلاسيكية، ما اسم القناع الخشبي العائم ذو الريش الملون الذي يحمي كراش من هجمات الأعداء ويمنحه مناعة مؤقتة عند جمع ثلاثة منه؟',
      answerAr: 'أكو أكو',
      acceptedAnswers: ['أكو أكو', 'اكو اكو', 'Aku Aku'],
      choicesAr: ['أوكا أوكا', 'أكو أكو', 'كورتيكس', 'تايني'],
      hintsAr: [
        'شقيقه التوأم الشرير هو القناع المظلم «أوكا أوكا» الحليف للدكتور نيو كورتيكس.',
        'يظهر فور تحطيم صندوق يحمل رسم وجهه ويصدر صيحة مميزة لا ينساها اللاعبون.',
      ],
      source: 'Crash Bandicoot Official Lore',
    },
    {
      slug: 'classic-gaming-c-spyro-dragon',
      difficulty: 400,
      mode: 'direct',
      promptAr:
        'ما اسم التنين الصغير البنفسجي الذي كان أحد أشهر أيقونات جهاز بلايستيشن 1 في أواخر التسعينيات وتطوّرت ثلاثيته الأولى في استوديو «إنسومنياك غيمز»؟',
      answerAr: 'سبايرو',
      acceptedAnswers: ['سبايرو', 'التنين سبايرو', 'Spyro'],
      choicesAr: ['كراش', 'رايمان', 'سبايرو', 'بانجو'],
      hintsAr: [
        'يرافقه دائماً يعسوب ذهبي صغير يُدعى «سباركس» يعكس مستوى صحته بلونه.',
        'يشتهر بجمع الجواهر الملونة وإنقاذ التنانين المحوّلة إلى كريستال ونفث اللهب.',
      ],
      source: 'Insomniac Games / Spyro the Dragon (1998)',
    },
    {
      slug: 'classic-gaming-c-megaman-capcom',
      difficulty: 400,
      mode: 'multiple_choice',
      promptAr:
        'ما اسم الشركة اليابانية العريقة التي ابتكرت سلسلة ألعاب «ميغا مان» (Mega Man) وسلسلة «ستريت فايتر» و«ريزدنت إيفل»؟',
      answerAr: 'كابكوم',
      acceptedAnswers: ['كابكوم', 'شركة كابكوم', 'Capcom'],
      choicesAr: ['كونامي', 'سكوير إينكس', 'نامكو', 'كابكوم'],
      hintsAr: [
        'تأسست في أوساكا باليابان ويعود إليها أيضاً تطوير سلسلة «مونستر هنتر».',
        'يُعرف بطلها الأزرق «ميغا مان» في اليابان باسم «روكمان» منذ عام 1987.',
      ],
      source: 'Capcom Corporate History',
    },
    {
      slug: 'classic-gaming-c-mgs-solid-snake',
      difficulty: 400,
      mode: 'direct',
      promptAr:
        'في لعبة التجسس والتخفّي الكلاسيكية «ميتال غير سوليد» (Metal Gear Solid) عام 1998 من إخراج هيديو كوجيما، ما الاسم الحركي للبطل الجاسوس الشهير؟',
      answerAr: 'سوليد سنيك',
      acceptedAnswers: ['سوليد سنيك', 'سنيك', 'Solid Snake', 'Snake'],
      choicesAr: ['سوليد سنيك', 'سام فيشر', 'العميل 47', 'ليون كينيدي'],
      hintsAr: [
        'يتسلل إلى جزيرة «شادو موسيس» لإيقاف منظمة «فوكس هاوند» وسلاح الميتال غير.',
        'اشتهر بالاختباء داخل صندوق كرتوني لتضليل الحراس وبعصابة رأسه المميزة.',
      ],
      source: 'Konami / Metal Gear Solid (1998)',
    },
    {
      slug: 'classic-gaming-c-xbox-release-2001',
      difficulty: 400,
      mode: 'closest_wins',
      promptAr:
        'في أي عام ميلادي أطلقت شركة مايكروسوفت أول جهاز ألعاب منزلي لها «إكس بوكس» (Xbox) الأصلي في أمريكا الشمالية مترافقاً مع لعبة «هيلو»؟',
      answerAr: '2001',
      acceptedAnswers: ['2001', '2001م', 'عام 2001'],
      choicesAr: ['1999', '2001', '2003', '2005'],
      numericAnswer: 2001,
      numericUnitAr: 'م',
      hintsAr: [
        'صدر بعد عام واحد من إطلاق سوني لجهاز بلايستيشن 2، وفي العام نفسه الذي أطلقت فيه نينتندو «غيم كيوب».',
        'كان أول جهاز ألعاب منزلي مزوّد بقرص صلب داخلي ومنفذ إنترنت مدمج بشكل قياسي.',
      ],
      source: 'Microsoft Xbox Official History',
    },

    // --- 600 ---
    {
      slug: 'classic-gaming-c-tetris-tetrominoes',
      difficulty: 600,
      mode: 'closest_wins',
      promptAr:
        'كم عدد الأشكال الأساسية المختلفة للقطع الهندسية (التترومينو المكوّنة من 4 مربعات) التي تتساقط في لعبة «تيتريس» (Tetris) الكلاسيكية؟',
      answerAr: '7',
      acceptedAnswers: ['7', '7 أشكال', 'سبعة أشكال', 'سبعة'],
      choicesAr: ['5', '6', '7', '9'],
      numericAnswer: 7,
      numericUnitAr: 'أشكال',
      hintsAr: [
        'تُعرف هذه القطع بأسماء الحروف الإنجليزية التي تشبهها: I وO وT وS وZ وJ وL.',
        'تتكوّن كل قطعة منها من أربعة مربعات متصلة تماماً، ولذلك سُمّيت اللعبة اشتقاقاً من كلمة «تيترا» اليونانية.',
      ],
      source: 'The Tetris Company Official Guide',
    },
    {
      slug: 'classic-gaming-c-zelda-triforce',
      difficulty: 600,
      mode: 'direct',
      promptAr:
        'في سلسلة ألعاب «أسطورة زيلدا» الكلاسيكية، ما اسم الأثر الذهبي الأسطوري المكوّن من ثلاثة مثلثات متساوية الأضلاع تمثّل القوة والحكمة والشجاعة؟',
      answerAr: 'الترايفورس',
      acceptedAnswers: ['الترايفورس', 'ترايفورس', 'المثلث الذهبي', 'Triforce'],
      choicesAr: ['السيف الأسطوري', 'الأوكارينا', 'الروبي', 'الترايفورس'],
      hintsAr: [
        'يحمل البطل «لينك» قطعة الشجاعة منه، وتحمل الأميرة زيلدا الحكمة، بينما يسعى غانون للقوة.',
        'يُعد الشعار الأيقوني الأبرز لعالم «هايرول» منذ الجزء الأول عام 1986.',
      ],
      source: 'Nintendo Hyrule Historia',
    },
    {
      slug: 'classic-gaming-c-resident-evil-umbrella',
      difficulty: 600,
      mode: 'direct',
      promptAr:
        'في سلسلة ألعاب البقاء الكلاسيكية «ريزدنت إيفل» (Resident Evil)، ما اسم الشركة الدوائية الضخمة ذات شعار المظلة الحمراء والبيضاء المسؤولة عن تفشّي الفيروس في مدينة راكون؟',
      answerAr: 'شركة أمبريلا',
      acceptedAnswers: ['شركة أمبريلا', 'أمبريلا', 'امبريلا', 'Umbrella', 'Umbrella Corporation'],
      choicesAr: ['شركة أمبريلا', 'شركة شينرا', 'شركة أبستيرغو', 'شركة أبرتشر'],
      hintsAr: [
        'أُسّست في ستينيات القرن العشرين على يد أوزويل سبينسر وجيمس ماركوس وإدوارد آشفورد.',
        'تخفي وراء واجهتها الطبية مختبرات سرية تحت الأرض لتطوير الأسلحة البيولوجية مثل فيروس T.',
      ],
      source: 'Capcom / Resident Evil (1996)',
    },
    {
      slug: 'classic-gaming-c-pong-atari-1972',
      difficulty: 600,
      mode: 'multiple_choice',
      promptAr:
        'ما اسم لعبة الأركيد الكلاسيكية فائقة البساطة المستوحاة من تنس الطاولة والتي أطلقتها شركة «أتاري» عام 1972 لتصبح أول نجاح تجاري عالمي في تاريخ ألعاب الفيديو؟',
      answerAr: 'بونغ',
      acceptedAnswers: ['بونغ', 'بونج', 'Pong'],
      choicesAr: ['سبيس إنفيدرز', 'بونغ', 'بريك أوت', 'أسترويدز'],
      hintsAr: [
        'تتكوّن رسومياتها من مضربين عموديين وكرة مربعة بيضاء تتحرك ذهاباً وإياباً على خلفية سوداء.',
        'صممها المهندس آلان ألكورن كمشروع تدريبي بطلب من مؤسس أتاري نولان بوشنيل.',
      ],
      source: 'Atari Historical Archive (1972)',
    },
    {
      slug: 'classic-gaming-c-pacman-namco',
      difficulty: 600,
      mode: 'direct',
      promptAr:
        'ما اسم الشركة اليابانية التي طوّرت وأطلقت لعبة الأركيد الأسطورية «باك-مان» (Pac-Man) عام 1980 بتصميم تورو إيواتاني؟',
      answerAr: 'نامكو',
      acceptedAnswers: ['نامكو', 'بانداي نامكو', 'Namco', 'Bandai Namco'],
      choicesAr: ['تايتو', 'سيغا', 'نامكو', 'كونامي'],
      hintsAr: [
        'استلهم مصمم اللعبة شكل البطل الأصفر من بيتزا نُزعت منها شريحة واحدة.',
        'اندمجت هذه الشركة اليابانية لاحقاً عام 2005 مع شركة «بانداي» لتشكيل أحد عمالقة الألعاب في العالم.',
      ],
      source: 'Bandai Namco Official History (1980)',
    },
  ],

  // =========================================================================
  // 7. ألعاب الجيل الحديث (modern-gaming)
  // =========================================================================
  'modern-gaming': [
    // --- 200 ---
    {
      slug: 'modern-gaming-c-ps5-dualsense',
      difficulty: 200,
      mode: 'direct',
      promptAr:
        'ما الاسم الرسمي لوحدة التحكم اللاسلكية الخاصة بجهاز «بلايستيشن 5» (PS5)، والتي اشتهرت بالاهتزاز اللمسي والأزرار التكيفية؟',
      answerAr: 'دوال سينس',
      acceptedAnswers: ['دوال سينس', 'ديوال سينس', 'DualSense'],
      choicesAr: ['دوال سينس', 'دوال شوك', 'جوي كون', 'إيليت'],
      hintsAr: [
        'استبدلت سوني بها اسم «دوال شوك» (DualShock) الذي استمر من بلايستيشن 1 حتى بلايستيشن 4.',
        'تضم ميكروفوناً مدمجاً وأزرار كتف تُبدي مقاومة متغيّرة حسب أحداث اللعبة.',
      ],
      source: 'Sony Interactive Entertainment (PS5)',
    },
    {
      slug: 'modern-gaming-c-switch-joycon',
      difficulty: 200,
      mode: 'multiple_choice',
      promptAr:
        'ما اسم وحدتَي التحكم الصغيرتين القابلتين للفصل والتركيب على جانبَي جهاز «نينتندو سويتش» (Nintendo Switch)؟',
      answerAr: 'جوي كون',
      acceptedAnswers: ['جوي كون', 'Joy-Con', 'JoyCon'],
      choicesAr: ['وي موت', 'جوي كون', 'برو كونترولر', 'غيم باد'],
      hintsAr: [
        'يمكن استخدام كل واحدة منهما كذراع تحكم مستقلة في الألعاب الجماعية السريعة.',
        'اشتهرت بألوانها المتعددة الزاهية مثل الأزرق والأحمر النيون.',
      ],
      source: 'Nintendo Switch Official Manual',
    },
    {
      slug: 'modern-gaming-c-steam-valve',
      difficulty: 200,
      mode: 'direct',
      promptAr:
        'ما اسم أشهر متجر ومنصة رقمية لألعاب الحاسوب الشخصي (PC) في العالم، والذي تملكه وتديره شركة «فالف» (Valve)؟',
      answerAr: 'ستيم',
      acceptedAnswers: ['ستيم', 'منصة ستيم', 'Steam'],
      choicesAr: ['أوريجين', 'يوبيسوفت كونيكت', 'ستيم', 'باتل نت'],
      hintsAr: [
        'يعني اسمه بالإنجليزية «البخار»، وأطلقت شركته المطوّرة للعبة «هاف لايف» جهازاً محمولاً باسمه عام 2022.',
        'يشتهر بتخفيضاته الموسمية الضخمة ويدعم عشرات الآلاف من الألعاب.',
      ],
      source: 'Valve Corporation',
    },
    {
      slug: 'modern-gaming-c-valorant-riot',
      difficulty: 200,
      mode: 'direct',
      promptAr:
        'ما اسم الشركة الأمريكية المطوّرة للعبة التصويب التكتيكية «فالورانت» (Valorant) ولعبة «ليغ أوف ليجندز» (League of Legends)؟',
      answerAr: 'رايوت غيمز',
      acceptedAnswers: ['رايوت غيمز', 'رايوت', 'Riot Games', 'Riot'],
      choicesAr: ['بليزارد', 'فالف', 'ريسباون', 'رايوت غيمز'],
      hintsAr: [
        'تأسست عام 2006 في لوس أنجلوس ويحمل شعارها قبضة حمراء.',
        'أطلقت أيضاً مسلسل الأنميشن الشهير «أركين» (Arcane) المستوحى من عالم ألعابها.',
      ],
      source: 'Riot Games Official History',
    },
    {
      slug: 'modern-gaming-c-mario-kart-8-deluxe',
      difficulty: 200,
      mode: 'multiple_choice',
      promptAr:
        'ما هي اللعبة الأكثر مبيعاً في تاريخ جهاز «نينتندو سويتش» بأكثر من 60 مليون نسخة، وتجمع شخصيات نينتندو في سباقات سيارات حماسية؟',
      answerAr: 'ماريو كارت 8 ديلوكس',
      acceptedAnswers: [
        'ماريو كارت 8 ديلوكس',
        'ماريو كارت 8',
        'ماريو كارت',
        'Mario Kart 8 Deluxe',
        'Mario Kart 8',
      ],
      choicesAr: ['ماريو كارت 8 ديلوكس', 'سوبر ماريو أوديسي', 'أنيمل كروسينغ', 'سوبر سماش برذرز'],
      hintsAr: [
        'تشتهر بـ«الصدفة الزرقاء» التي تطارد المتسابق الأول وتقلب موازين السباق في اللحظات الأخيرة.',
        'هي النسخة المحسّنة لجهاز سويتش من لعبة سباقات السيارات الصادرة أصلاً على Wii U.',
      ],
      source: 'Nintendo Official Sales Data',
    },

    // --- 400 ---
    {
      slug: 'modern-gaming-c-ps5-release-2020',
      difficulty: 400,
      mode: 'closest_wins',
      promptAr:
        'في أي عام ميلادي أطلقت شركتا سوني ومايكروسوفت جهازَي الجيل التاسع «بلايستيشن 5» و«إكس بوكس سيريس إكس» في الأسواق العالمية؟',
      answerAr: '2020',
      acceptedAnswers: ['2020', '2020م', 'عام 2020'],
      choicesAr: ['2019', '2020', '2021', '2022'],
      numericAnswer: 2020,
      numericUnitAr: 'م',
      hintsAr: [
        'صدر الجهازان في شهر نوفمبر من العام نفسه، بعد سبع سنوات كاملة من إطلاق بلايستيشن 4 وإكس بوكس ون.',
        'تزامن إطلاقهما مع ذروة الإقبال العالمي على الألعاب المنزلية خلال جائحة كورونا.',
      ],
      source: 'Sony & Microsoft Launch Archives (2020)',
    },
    {
      slug: 'modern-gaming-c-overwatch-goty-2016',
      difficulty: 400,
      mode: 'direct',
      promptAr:
        'ما اسم لعبة التصويب الجماعية للأبطال من تطوير شركة «بليزارد» والتي فازت بجائزة لعبة العام (GOTY) في حفل The Game Awards 2016؟',
      answerAr: 'أوفرواتش',
      acceptedAnswers: ['أوفرواتش', 'اوفر واتش', 'أوفر واتش', 'Overwatch'],
      choicesAr: ['أبيكس ليجندز', 'تيم فورترس 2', 'أوفرواتش', 'بالادينز'],
      hintsAr: [
        'تضم شخصيات شهيرة مثل «تريسر» و«غينجي» و«راينهارت» و«ميرسي» ضمن فرق تتنافس على الأهداف.',
        'صدر لها لاحقاً جزء ثانٍ مجاني اللعب بنظام 5 ضد 5 عام 2022.',
      ],
      source: 'The Game Awards 2016 Archive',
    },
    {
      slug: 'modern-gaming-c-it-takes-two-goty',
      difficulty: 400,
      mode: 'direct',
      promptAr:
        'ما اسم لعبة المغامرات التعاونية الإلزامية للاعبين اثنين (من إخراج جوزيف فارس واستوديو Hazelight) التي فازت بجائزة لعبة العام 2021؟',
      answerAr: 'إت تيكس تو',
      acceptedAnswers: ['إت تيكس تو', 'ات تيكس تو', 'It Takes Two'],
      choicesAr: ['أو واي أوت', 'أوفر كوكد', 'سبليت فيكشن', 'إت تيكس تو'],
      hintsAr: [
        'تحكي قصة زوجين يتحولان إلى دميتين صغيرتين ويجب عليهما التعاون معاً للعودة إلى طبيعتهما.',
        'لا يمكن لعبها منفرداً وتتيح ميزة «تذكرة الصديق» لدعوة صديق للعب مجاناً بنسخة واحدة.',
      ],
      source: 'The Game Awards 2021 Archive',
    },
    {
      slug: 'modern-gaming-c-portal-glados',
      difficulty: 400,
      mode: 'multiple_choice',
      promptAr:
        'في لعبتَي الألغاز الشهيرتين «بورتال» (Portal) و«بورتال 2» من شركة فالف، ما اسم الذكاء الاصطناعي الساخر الذي يدير مختبرات «أبرتشر ساينس» ويعد البطلة بـ«الكعكة»؟',
      answerAr: 'غلادوس',
      acceptedAnswers: ['غلادوس', 'جلادوس', 'GLaDOS'],
      choicesAr: ['غلادوس', 'كورتانا', 'فيغا', 'شيبرد'],
      hintsAr: [
        'تخوض البطلة «شيل» اختبارات غرف البوابات تحت مراقبة هذا النظام الذكي الطريف والخطير.',
        'أصبحت عبارة «الكعكة كذبة» (The cake is a lie) من أشهر العبارات في ثقافة الألعاب.',
      ],
      source: 'Valve / Portal (2007)',
    },
    {
      slug: 'modern-gaming-c-ghost-of-tsushima-jin',
      difficulty: 400,
      mode: 'direct',
      promptAr:
        'في لعبة الساموراي الشهيرة «شبح تسوشيما» (Ghost of Tsushima) الصادرة عام 2020، ما اسم البطل الساموراي الذي يدافع عن جزيرته ضد الغزو المغولي؟',
      answerAr: 'جين ساكاي',
      acceptedAnswers: ['جين ساكاي', 'جين', 'Jin Sakai'],
      choicesAr: ['اللورد شيمورا', 'جين ساكاي', 'وليام آدامز', 'توموي'],
      hintsAr: [
        'يطوّر أسلوب «الشبح» القائم على التخفي لإنقاذ شعبه حتى لو تعارض مع تقاليد عمه اللورد شيمورا.',
        'ترشده «الرياح المرشدة» عبر الجزيرة بدلاً من الخريطة المصغرة التقليدية على الشاشة.',
      ],
      source: 'Sucker Punch Productions / Ghost of Tsushima (2020)',
    },

    // --- 600 ---
    {
      slug: 'modern-gaming-c-hollow-knight-team-cherry',
      difficulty: 600,
      mode: 'direct',
      promptAr:
        'ما اسم الاستوديو الأسترالي المستقل الصغير المكوّن من ثلاثة مطورين فقط والذي ابتكر تحفة الميترويدفينيا الشهيرة «هولو نايت» (Hollow Knight)؟',
      answerAr: 'تيم تشيري',
      acceptedAnswers: ['تيم تشيري', 'Team Cherry'],
      choicesAr: ['سوبرجاينت غيمز', 'مون ستوديوز', 'تيم تشيري', 'موشن توين'],
      hintsAr: [
        'مقره في مدينة أديلايد بأستراليا ويستلهم اسمه من ثمرة الكرز الحمراء.',
        'تدور أحداث لعبته الشهيرة في مملكة الحشرات المتداعية «هالونيست» (Hallownest).',
      ],
      source: 'Team Cherry / Hollow Knight (2017)',
    },
    {
      slug: 'modern-gaming-c-cuphead-studio-mdhr',
      difficulty: 600,
      mode: 'multiple_choice',
      promptAr:
        'ما اسم لعبة المنصات والتصويب المستقلة التي طوّرها الشقيقان مولدنهور في «ستوديو MDHR» واشتهرت برسومها المرسومة يدوياً بأسلوب رسوم الثلاثينيات الكرتونية؟',
      answerAr: 'كاب هيد',
      acceptedAnswers: ['كاب هيد', 'كوب هيد', 'Cuphead'],
      choicesAr: ['هولو نايت', 'أوري', 'سيليست', 'كاب هيد'],
      hintsAr: [
        'يخوض فيها البطل وشقيقه «ماغ مان» معارك زعماء صعبة للغاية بملامح تشبه الأكواب.',
        'صدرت لأول مرة عام 2017 وحصدت جائزة أفضل توجيه فني في حفل The Game Awards.',
      ],
      source: 'Studio MDHR / The Game Awards 2017',
    },
    {
      slug: 'modern-gaming-c-rocket-league-psyonix',
      difficulty: 600,
      mode: 'direct',
      promptAr:
        'ما اسم الاستوديو الأمريكي الذي طوّر لعبة «روكيت ليغ» (Rocket League) وأطلقها عام 2015 قبل استحواذ «إيبك غيمز» عليه عام 2019؟',
      answerAr: 'سايونيكس',
      acceptedAnswers: ['سايونيكس', 'بسايونيكس', 'Psyonix'],
      choicesAr: ['سايونيكس', 'ميدياتونيك', 'إنرسلوث', 'ريسباون'],
      hintsAr: [
        'مقره في مدينة سان دييغو بكاليفورنيا، وسبق له تطوير لعبة مشابهة على PS3 عام 2008.',
        'تحوّلت لعبته لاحقاً إلى نموذج اللعب المجاني عام 2020 وأصبحت من أكبر الرياضات الإلكترونية.',
      ],
      source: 'Psyonix / Rocket League Official History',
    },
    {
      slug: 'modern-gaming-c-among-us-innersloth',
      difficulty: 600,
      mode: 'multiple_choice',
      promptAr:
        'ما اسم الاستوديو المستقل الصغير الذي طوّر لعبة «أمونغ أس» (Among Us) وأطلقها عام 2018 قبل أن تنفجر شعبيتها عالمياً عام 2020؟',
      answerAr: 'إنرسلوث',
      acceptedAnswers: ['إنرسلوث', 'انرسلوث', 'Innersloth'],
      choicesAr: ['ري-لوجيك', 'إنرسلوث', 'ميدياتونيك', 'فريق تشيري'],
      hintsAr: [
        'يتخذ من حيوان «الكسلان» (Sloth) جزءاً من اسمه وشعاره، وبدأ بثلاثة مطورين فقط.',
        'طوّر أيضاً سلسلة الألعاب الساخرة الشهيرة «مجموعة هنري ستيكمين».',
      ],
      source: 'Innersloth Official Archive',
    },
    {
      slug: 'modern-gaming-c-smash-bros-sakurai',
      difficulty: 600,
      mode: 'direct',
      promptAr:
        'من هو المصمم والمخرج الياباني الشهير مبتكر سلسلة «سوبر سماش برذرز» (Super Smash Bros.) وشخصية «كيربي» لدى نينتندو؟',
      answerAr: 'ماساهيرو ساكوراي',
      acceptedAnswers: ['ماساهيرو ساكوراي', 'ساكوراي', 'Masahiro Sakurai'],
      choicesAr: ['إيجي أونوما', 'يوشياكي كويزومي', 'ماساهيرو ساكوراي', 'ساتورو إيواتا'],
      hintsAr: [
        'أخرج جزء «سوبر سماش برذرز ألتيميت» على سويتش الذي جمع أكثر من 80 مقاتلاً من تاريخ الألعاب.',
        'أطلق لاحقاً قناة تعليمية شهيرة على يوتيوب يشرح فيها أسرار وفن تصميم ألعاب الفيديو.',
      ],
      source: 'Nintendo / Sora Ltd.',
    },
  ],
};

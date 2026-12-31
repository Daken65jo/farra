export const packs = [
  // =========================================================================
  // 1. طقم ألعاب (gaming-outfits) — 30 questions (10x200, 10x400, 10x600)
  // =========================================================================
  {
    schemaVersion: 1,
    category: {
      id: 'gaming-outfits',
      groupId: 'gaming',
      groupTitleAr: 'ألعاب فيديو',
      titleAr: 'طقم ألعاب',
      descriptionAr: 'تعرّف على أبطال ألعاب الفيديو من دروعهم وخوذاتهم وأطقمهم القتالية المميزة فقط',
      icon: 'Shield',
      accentColor: '#14B8A6',
    },
    questions: [
      // --- 200 (10) ---
      {
        slug: 'gaming-outfits-mario',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'من بطل ألعاب الفيديو الذي يرتدي قبعة حمراء تحمل حرف «M» وأفرولاً أزرق فوق قميص أحمر وقفازات بيضاء؟',
        answerAr: 'ماريو',
        acceptedAnswers: ['ماريو', 'سوبر ماريو', 'Mario', 'Super Mario'],
        choicesAr: ['لويجي', 'ماريو', 'واريو', 'تود'],
        hintsAr: [
          'يعمل سباكاً ويقفز لإنقاذ أميرة مملكة الفطر برفقة شقيقه الأخضر لويجي.',
          'هو الشخصية الأيقونية الأشهر في تاريخ شركة نينتندو.',
        ],
        source: 'Nintendo / Super Mario',
      },
      {
        slug: 'gaming-outfits-link',
        difficulty: 200,
        mode: 'multiple_choice',
        promptAr:
          'من البطل الذي اشتهر بسترته الخضراء الكلاسيكية وقبعته الخضراء المدبّبة (أو سترة الأبطال الزرقاء)، حاملاً درع «هايليان» وسيف «ماستر سورد»؟',
        answerAr: 'لينك',
        acceptedAnswers: ['لينك', 'Link'],
        choicesAr: ['لينك', 'غانون', 'زيلدا', 'مارث'],
        hintsAr: [
          'محارب صامت ينتمي إلى شعب الهايليان ويدافع عن مملكة هايرول.',
          'هو بطل سلسلة «أسطورة زيلدا» (The Legend of Zelda) لكنه لا يحمل اسم الأميرة.',
        ],
        source: 'Nintendo / The Legend of Zelda',
      },
      {
        slug: 'gaming-outfits-master-chief',
        difficulty: 200,
        mode: 'hint_ladder',
        promptAr:
          'من الجندي الفضائي الذي يرتدي درع «ميولنير» (Mjolnir) الأخضر الزيتوني وخوذة تغطي وجهه بالكامل بواقي ذهبي عاكس؟',
        answerAr: 'ماستر شيف',
        acceptedAnswers: ['ماستر شيف', 'جون 117', 'سبارتان 117', 'Master Chief', 'John-117'],
        choicesAr: ['دوم سلاير', 'القائد شيبرد', 'ماستر شيف', 'ماركوس فينيكس'],
        hintsAr: [
          'جندي خارق من برنامج «سبارتان» يحمل رقم الخدمة العسكري 117.',
          'يقود الدفاع عن البشرية في سلسلة ألعاب «هالو» (Halo) الشهيرة على أجهزة إكس بوكس.',
        ],
        source: 'Halo Studios / Xbox Game Studios',
      },
      {
        slug: 'gaming-outfits-kratos',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'من المحارب ذو البشرة الرمادية البيضاء والوشم الأحمر الملتف حول جسده ووجهه، والمجهز بنصلَي الفوضى المربوطين بسلاسل حول ساعديه؟',
        answerAr: 'كريتوس',
        acceptedAnswers: ['كريتوس', 'كراتوس', 'Kratos'],
        choicesAr: ['دانتي', 'كريتوس', 'رايدن', 'سيفيروث'],
        hintsAr: [
          'محارب إسبارطي عُرف بلقب «شبح إسبرطة» وانتقل لاحقاً إلى الأراضي الإسكندنافية مع ابنه أتريوس.',
          'هو بطل سلسلة ألعاب «God of War» الحصرية الشهيرة من استوديو سانتا مونيكا.',
        ],
        source: 'Santa Monica Studio / God of War',
      },
      {
        slug: 'gaming-outfits-steve',
        difficulty: 200,
        mode: 'multiple_choice',
        promptAr:
          'من الشخصية التي ترتدي قميصاً فيروزياً سماوياً بسيطاً وبنطالاً أزرق داكناً، ويمتاز جسدها بالكامل بتصميم مكعّب؟',
        answerAr: 'ستيف',
        acceptedAnswers: ['ستيف', 'Steve'],
        choicesAr: ['أليكس', 'ستيف', 'كريبر', 'هيروبراين'],
        hintsAr: [
          'يحمل عادةً معولاً أو فأساً للتعدين وبناء الهياكل من الكتل في عالم مفتوح واسع.',
          'هو الشخصية الافتراضية الأشهر في لعبة «ماينكرافت» (Minecraft).',
        ],
        source: 'Mojang / Minecraft',
      },
      {
        slug: 'gaming-outfits-sonic',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'من بطل الألعاب الذي لا يرتدي سوى حذاء رياضي أحمر بشريط أبيض وإبزيم ذهبي مع قفازات بيضاء فقط دون أي ملابس أخرى؟',
        answerAr: 'سونيك',
        acceptedAnswers: ['سونيك', 'سونيك القنفذ', 'Sonic', 'Sonic the Hedgehog'],
        choicesAr: ['تيلز', 'ناكلز', 'شادو', 'سونيك'],
        hintsAr: [
          'قنفذ أزرق يشتهر بسرعته الخارقة وجمع الحلقات الذهبية في مراحل سريعة.',
          'هو الشخصية الأيقونية الأولى لشركة «سيجا» (SEGA) وخصم الدكتور إيغمان.',
        ],
        source: 'SEGA / Sonic the Hedgehog',
      },
      {
        slug: 'gaming-outfits-ezio-auditore',
        difficulty: 200,
        mode: 'hint_ladder',
        promptAr:
          'من الشخصية التي ترتدي رداء «أساسن» أبيض بغطاء رأس مدبّب مع وشاح أحمر حول الخصر ونصل خفي مثبت أسفل المعصم؟',
        answerAr: 'إيزيو أوديتوري',
        acceptedAnswers: ['إيزيو أوديتوري', 'ايزيو اوديتوري', 'إيزيو', 'ايزيو', 'Ezio', 'Ezio Auditore'],
        choicesAr: ['إيزيو أوديتوري', 'الطائر بن لا أحد', 'إدوارد كينواي', 'كونور كينواي'],
        hintsAr: [
          'نبيل إيطالي من مدينة فلورنسا في عصر النهضة خاض ثلاثية شهيرة كاملة من الأجزاء.',
          'يُعد أشهر أبطال سلسلة «أساسنز كريد» (Assassin\'s Creed) من شركة يوبيسوفت.',
        ],
        source: 'Ubisoft / Assassin\'s Creed II',
      },
      {
        slug: 'gaming-outfits-ghost-riley',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'من الجندي التكتيكي الذي يُعرف بقناع الجمجمة الأبيض والأسود الذي يغطي وجهه بالكامل، مع نظارات داكنة وسماعات اتصال عسكرية؟',
        answerAr: 'غوست',
        acceptedAnswers: [
          'غوست',
          'قوست',
          'الشبح',
          'سايمون رايلي',
          'سايمون غوست رايلي',
          'Ghost',
          'Simon Riley',
          'Simon "Ghost" Riley',
        ],
        choicesAr: ['كابتن برايس', 'سوب ماكتافيش', 'غوست', 'أليكس ماسون'],
        hintsAr: [
          'ملازم بريطاني غامض يقاتل ضمن فرقة «تاسك فورس 141» بجانب الكابتن برايس.',
          'اسمه الحقيقي سايمون رايلي في سلسلة «كول أوف ديوتي: مودرن وورفير».',
        ],
        source: 'Infinity Ward / Call of Duty: Modern Warfare',
      },
      {
        slug: 'gaming-outfits-ryu',
        difficulty: 200,
        mode: 'multiple_choice',
        promptAr:
          'من المقاتل الذي يرتدي كيمونو كاراتيه أبيض مقطوع الأكمام وحزاماً أسود، مع عصابة رأس حمراء وقفازات قتال حمراء وهو حافي القدمين؟',
        answerAr: 'ريو',
        acceptedAnswers: ['ريو', 'Ryu'],
        choicesAr: ['كين ماسترز', 'ريو', 'أكوما', 'كازويا ميشيما'],
        hintsAr: [
          'مقاتل ياباني جوّال يشتهر بحركات «هادوكين» و«شوريوكين».',
          'هو الوجه الأبرز لسلسلة ألعاب القتال الكلاسيكية «ستريت فايتر» (Street Fighter).',
        ],
        source: 'Capcom / Street Fighter',
      },
      {
        slug: 'gaming-outfits-scorpion',
        difficulty: 200,
        mode: 'hint_ladder',
        promptAr:
          'من المقاتل الذي يرتدي زي نينجا باللونين الأصفر والأسود مع قناع وجه، ويقاتل بسلاح «الكوناي» المربوط بسلسلة حديدية؟',
        answerAr: 'سكوربيون',
        acceptedAnswers: ['سكوربيون', 'هانزو هاساشي', 'Scorpion', 'Hanzo Hasashi'],
        choicesAr: ['ساب زيرو', 'نوب سايبوت', 'رايدن', 'سكوربيون'],
        hintsAr: [
          'ينتمي لعشيرة «شيراي ريو» ويشتهر بعبارته الأيقونية عند جذب خصومه «Get Over Here!».',
          'هو المنافس الأبدي لـ«ساب زيرو» في سلسلة «مورتال كومبات» (Mortal Kombat).',
        ],
        source: 'NetherRealm Studios / Mortal Kombat',
      },

      // --- 400 (10) ---
      {
        slug: 'gaming-outfits-samus-aran',
        difficulty: 400,
        mode: 'direct',
        promptAr:
          'من صائدة الجوائز الفضائية التي ترتدي درع طاقة برتقالياً وأحمر بالكامل مع خوذة بواقي أخضر ومدفع طاقة مدمج في ذراعها اليمنى؟',
        answerAr: 'ساموس آران',
        acceptedAnswers: ['ساموس آران', 'ساموس اران', 'ساموس', 'Samus', 'Samus Aran'],
        choicesAr: ['ساموس آران', 'لارا كروفت', 'تشيل', 'أليكس فانس'],
        hintsAr: [
          'تستطيع بدلتها الفضائية الانطواء إلى كرة معدنية متدحرجة للمرور عبر الأنفاق الضيقة.',
          'هي بطلة سلسلة «ميترويد» (Metroid) الكلاسيكية من شركة نينتندو.',
        ],
        source: 'Nintendo / Metroid',
      },
      {
        slug: 'gaming-outfits-doom-slayer',
        difficulty: 400,
        mode: 'multiple_choice',
        promptAr:
          'من المقاتل الفضائي الذي يرتدي درع «بريتور» (Praetor) الأخضر الداكن الثقيل وخوذة قتالية كاملة، ومجهز بنصل ذراع وقاذف كتف مدمج؟',
        answerAr: 'دوم سلاير',
        acceptedAnswers: ['دوم سلاير', 'دوم غاي', 'Doom Slayer', 'Doomguy'],
        choicesAr: ['ماستر شيف', 'دوم سلاير', 'دوك نوكيم', 'بلازكوفيتش'],
        hintsAr: [
          'محارب صامت يواجه موجات الوحوش على المريخ والأرض بأسلحة ثقيلة ومنشار كهربائي.',
          'هو بطل سلسلة التصويب العريقة التي أطلقها استوديو «id Software» لأول مرة عام 1993.',
        ],
        source: 'id Software / DOOM Eternal',
      },
      {
        slug: 'gaming-outfits-gordon-freeman',
        difficulty: 400,
        mode: 'hint_ladder',
        promptAr:
          'من البطل الذي يرتدي بدلة الحماية «HEV» البرتقالية والرمادية وعليها شعار حرف «اللامدا» (λ)، مع نظارات طبية وعتلة حديدية؟',
        answerAr: 'غوردون فريمان',
        acceptedAnswers: ['غوردون فريمان', 'جوردون فريمان', 'فريمان', 'Gordon Freeman'],
        choicesAr: ['أليكس فانس', 'إسحاق كلارك', 'غوردون فريمان', 'ماكس باين'],
        hintsAr: [
          'عالم فيزياء نظرية صامت نجا من كارثة منشأة أبحاث «بلاك ميسا» (Black Mesa).',
          'هو بطل سلسلة «هاف لايف» (Half-Life) الشهيرة من شركة فالف.',
        ],
        source: 'Valve / Half-Life',
      },
      {
        slug: 'gaming-outfits-cloud-strife',
        difficulty: 400,
        mode: 'direct',
        promptAr:
          'من البطل الذي يرتدي زي الجندي الكحلي الداكن بحمالات وقطعة درع معدنية على كتفه الأيسر، ويحمل سيف «باستر سورد» (Buster Sword) العملاق؟',
        answerAr: 'كلاود سترايف',
        acceptedAnswers: ['كلاود سترايف', 'كلاود', 'Cloud', 'Cloud Strife'],
        choicesAr: ['سكوال ليونهارت', 'نوكتيس لوسيس', 'سيفيروث', 'كلاود سترايف'],
        hintsAr: [
          'مرتزق سابق ذو شعر أشقر شائك يحارب شركة «شينرا» في مدينة ميدغار.',
          'هو بطل الجزء السابع الأيقوني من سلسلة «فاينل فانتسي» (Final Fantasy VII).',
        ],
        source: 'Square Enix / Final Fantasy VII',
      },
      {
        slug: 'gaming-outfits-leon-kennedy',
        difficulty: 400,
        mode: 'multiple_choice',
        promptAr:
          'من البطل الذي اشتهر بزي شرطة مدينة «راكون» الأزرق (RPD) في أول ظهور له، ثم بسترة طيران جلدية بنية بياقة من الفرو في مهمته الأوروبية؟',
        answerAr: 'ليون إس كينيدي',
        acceptedAnswers: [
          'ليون إس كينيدي',
          'ليون اس كينيدي',
          'ليون كينيدي',
          'ليون',
          'Leon Kennedy',
          'Leon S. Kennedy',
        ],
        choicesAr: ['ليون إس كينيدي', 'كريس ريدفيلد', 'إيثان وينترز', 'ألبرت ويسكر'],
        hintsAr: [
          'بدأ مسيرته ضابط شرطة مبتدئاً ثم أصبح عميلاً حكومياً أُرسل لإنقاذ ابنة الرئيس.',
          'هو أحد أبرز أبطال سلسلة «ريزدنت إيفل» (Resident Evil 2 وResident Evil 4).',
        ],
        source: 'Capcom / Resident Evil 2 & 4',
      },
      {
        slug: 'gaming-outfits-geralt-of-rivia',
        difficulty: 400,
        mode: 'direct',
        promptAr:
          'من صائد الوحوش الذي يرتدي درع «مدرسة الذئب» الجلدي الأسود والرمادي مع ميدالية رأس الذئب الفضية، ويحمل سيفين على ظهره: فولاذياً وفضياً؟',
        answerAr: 'غيرالت من ريفيا',
        acceptedAnswers: ['غيرالت من ريفيا', 'جيرالت من ريفيا', 'غيرالت', 'جيرالت', 'Geralt', 'Geralt of Rivia'],
        choicesAr: ['دوفاكين', 'غيرالت من ريفيا', 'القائد شيبرد', 'كلاود سترايف'],
        hintsAr: [
          'يتميز بشعره الأبيض وعينيه الصفراوين ويمتطي حصانه المعروف باسم «روتش».',
          'هو بطل ثلاثية ألعاب تقمّص الأدوار الشهيرة «ذا ويتشر» (The Witcher).',
        ],
        source: 'CD Projekt Red / The Witcher 3',
      },
      {
        slug: 'gaming-outfits-solid-snake',
        difficulty: 400,
        mode: 'hint_ladder',
        promptAr:
          'من عميل التسلل الذي يرتدي بدلة تجسس ضيقة رمادية وداكنة مع عصابة رأس طويلة تتطاير خلفه ويستخدم جهاز اتصال «كوديك» (Codec)؟',
        answerAr: 'سوليد سنيك',
        acceptedAnswers: ['سوليد سنيك', 'سنيك', 'Solid Snake', 'Snake'],
        choicesAr: ['سام فيشر', 'رايدن', 'سوليد سنيك', 'العميل 47'],
        hintsAr: [
          'جندي تسلل أسطوري اشتهر بحيلة الاختباء داخل صندوق كرتوني لتفادي الحراس.',
          'هو البطل الأيقوني لسلسلة «ميتال جير سوليد» (Metal Gear Solid) من هيديو كوجيما.',
        ],
        source: 'Konami / Metal Gear Solid',
      },
      {
        slug: 'gaming-outfits-arthur-morgan',
        difficulty: 400,
        mode: 'multiple_choice',
        promptAr:
          'من راعي البقر الذي يرتدي قبعة جلدية سوداء بحبل مضفور وقميصاً أزرق فاتحاً مع حقيبة جلدية جانبية يحفظ فيها دفتر يومياته؟',
        answerAr: 'آرثر مورغان',
        acceptedAnswers: ['آرثر مورغان', 'ارثر مورغان', 'ارثر مورجان', 'آرثر مورجان', 'Arthur Morgan'],
        choicesAr: ['جون مارستون', 'داتش فان دير ليند', 'مايكا بيل', 'آرثر مورغان'],
        hintsAr: [
          'عضو بارز في عصابة «فان دير ليند» خلال أفول حقبة الغرب الأمريكي عام 1899.',
          'هو بطل الجزء الثاني الشهير من لعبة «ريد ديد ريدمبشن» (Red Dead Redemption 2).',
        ],
        source: 'Rockstar Games / Red Dead Redemption 2',
      },
      {
        slug: 'gaming-outfits-vault-dweller',
        difficulty: 400,
        mode: 'hint_ladder',
        promptAr:
          'ما اللقب الشهير للشخصية التي ترتدي بدلة زرقاء ضيقة بخطوط صفراء ورقم ملجأ كبير على الظهر، مع جهاز «بيب بوي» (Pip-Boy) على معصمها الأيسر؟',
        answerAr: 'ساكن الملجأ',
        acceptedAnswers: ['ساكن الملجأ', 'ساكن الملجا', 'فولت دويلر', 'بطل فول أوت', 'Vault Dweller'],
        choicesAr: ['ساكن الملجأ', 'أرتيوم', 'دوفاكين', 'غوردون فريمان'],
        hintsAr: [
          'يغادر ملاجئ شركة «فولت-تيك» (Vault-Tec) المحصنة تحت الأرض لاستكشاف الأرض القاحلة.',
          'هو المظهر الأيقوني لأبطال سلسلة تقمّص الأدوار «فول أوت» (Fallout).',
        ],
        source: 'Bethesda / Interplay — Fallout',
      },
      {
        slug: 'gaming-outfits-mega-man',
        difficulty: 400,
        mode: 'direct',
        promptAr:
          'من الروبوت المقاتل الذي يغطي جسده درع أزرق فاتح وأزرق داكن بالكامل مع خوذة زرقاء ومدفع «ميغا باستر» (Mega Buster) في ذراعه؟',
        answerAr: 'ميغا مان',
        acceptedAnswers: ['ميغا مان', 'ميجا مان', 'روك مان', 'Mega Man', 'Rockman'],
        choicesAr: ['ميغا مان', 'زيرو', 'سونيك', 'كلاود سترايف'],
        hintsAr: [
          'ابتكره الدكتور لايت لمواجهة روبوتات الدكتور وايلي، ويكتسب قدرات الزعماء بعد هزيمتهم.',
          'يُعرف في اليابان باسم «روك مان» (Rockman) وهو من أيقونات شركة كابكوم.',
        ],
        source: 'Capcom / Mega Man',
      },

      // --- 600 (10) ---
      {
        slug: 'gaming-outfits-the-knight',
        difficulty: 600,
        mode: 'hint_ladder',
        promptAr:
          'من البطل الصامت الذي يرتدي عباءة رثة رمادية مزرقة وقناعاً أبيض مجوّفاً بقرنين صغيرين، ويقاتل باستخدام «مسمار قديم» كسيف؟',
        answerAr: 'الفارس',
        acceptedAnswers: ['الفارس', 'ذا نايت', 'بطل هولو نايت', 'هولو نايت', 'The Knight', 'Hollow Knight'],
        choicesAr: ['هورنت', 'الفارس', 'أوري', 'شوفل نايت'],
        hintsAr: [
          'يستكشف أطلال مملكة الحشرات المتداعية «هالونيست» (Hallownest) تحت الأرض.',
          'هو الشخصية القابلة للعب في لعبة ميترويدفينيا مستقلة شهيرة من تطوير استوديو «تيم تشيري» (Team Cherry) عام 2017.',
        ],
        source: 'Team Cherry / Hollow Knight',
      },
      {
        slug: 'gaming-outfits-isaac-clarke',
        difficulty: 600,
        mode: 'direct',
        promptAr:
          'من المهندس الفضائي الذي يرتدي بدلة «RIG» المدرّعة وعلى ظهرها عمود فقري مضيء يعرض مستوى الصحة، وخوذة بشرائح أفقية زرقاء متوهجة؟',
        answerAr: 'إسحاق كلارك',
        acceptedAnswers: ['إسحاق كلارك', 'اسحاق كلارك', 'آيزاك كلارك', 'ايزاك كلارك', 'Isaac Clarke'],
        choicesAr: ['غوردون فريمان', 'ماستر شيف', 'إسحاق كلارك', 'القائد شيبرد'],
        hintsAr: [
          'أُرسل في مهمة إصلاح إلى سفينة التعدين الفضائية المنكوبة «إيشيمورا» مستخدماً قاطع البلازما.',
          'هو بطل سلسلة البقاء والخيال العلمي «ديد سبيس» (Dead Space).',
        ],
        source: 'EA Motive / Visceral Games — Dead Space',
      },
      {
        slug: 'gaming-outfits-jin-sakai',
        difficulty: 600,
        mode: 'multiple_choice',
        promptAr:
          'من المحارب الياباني الذي يرتدي درع الساموراي الداكن أو درع الشبح الأسود مع قناع «مينبو» (Menpo) أسود، ويحمل كاتانا وتانتو على خصره؟',
        answerAr: 'جين ساكاي',
        acceptedAnswers: ['جين ساكاي', 'Jin Sakai'],
        choicesAr: ['سيكيرو', 'ويليام آدامز', 'ريو هايابوسا', 'جين ساكاي'],
        hintsAr: [
          'يدافع عن جزيرته اليابانية ضد الغزو المغولي في القرن الثالث عشر متبعاً أساليب التخفي.',
          'هو بطل لعبة العالم المفتوح «شبح تسوشيما» (Ghost of Tsushima).',
        ],
        source: 'Sucker Punch Productions / Ghost of Tsushima',
      },
      {
        slug: 'gaming-outfits-aloy',
        difficulty: 600,
        mode: 'direct',
        promptAr:
          'من الصائدة التي ترتدي أزياء قبائلية من الجلود والفرو مطّعمة بقطع معدنية من الآلات، وتثبت جهاز «فوكس» (Focus) المثلث المضيء على أذنها اليمنى؟',
        answerAr: 'إيلوي',
        acceptedAnswers: ['إيلوي', 'ايلوي', 'آلوي', 'الوي', 'Aloy'],
        choicesAr: ['إيلوي', 'إيلي', 'لارا كروفت', 'سيناوا'],
        hintsAr: [
          'تقاتل بالقوس والرمح مخلوقات آلية ضخمة في عالم مستقبلي استعادته الطبيعة.',
          'هي بطلة سلسلتي «Horizon Zero Dawn» و«Horizon Forbidden West».',
        ],
        source: 'Guerrilla Games / Horizon',
      },
      {
        slug: 'gaming-outfits-tracer',
        difficulty: 600,
        mode: 'multiple_choice',
        promptAr:
          'من البطلة التي ترتدي سترة طيار بنية قصيرة بياقة فرو وسروالاً برتقالياً ضيقاً، ويثبت على صدرها جهاز «المسرّع الزمني» المضيء؟',
        answerAr: 'تريسر',
        acceptedAnswers: ['تريسر', 'لينا أوكستون', 'Tracer', 'Lena Oxton'],
        choicesAr: ['مرسي', 'تريسر', 'ديفا', 'فرح'],
        hintsAr: [
          'طيّارة بريطانية سابقة تحمل مسدسي نبض وتنتقل عبر الومضات الزمنية السريعة.',
          'هي الوجه الأبرز على غلاف الجزء الأول من لعبة «أوفرواتش» (Overwatch).',
        ],
        source: 'Blizzard Entertainment / Overwatch',
      },
      {
        slug: 'gaming-outfits-sora',
        difficulty: 600,
        mode: 'hint_ladder',
        promptAr:
          'من المغامر الذي يرتدي سترة سوداء وحمراء مليئة بالأشرطة والسحابات الضخمة وحذاءً أصفر ضخماً، ويحمل سلاح «كي بليد» (Keyblade)؟',
        answerAr: 'سورا',
        acceptedAnswers: ['سورا', 'Sora'],
        choicesAr: ['ريكو', 'روكساس', 'سورا', 'كلاود سترايف'],
        hintsAr: [
          'يرتحل بين عوالم ديزني المختلفة برفقة بطوط وبندق بسلاحه الذي يشبه المفتاح العملاق.',
          'هو البطل الرئيسي لسلسلة تقمّص الأدوار «كينغدوم هارتس» (Kingdom Hearts).',
        ],
        source: 'Square Enix / Kingdom Hearts',
      },
      {
        slug: 'gaming-outfits-dante',
        difficulty: 600,
        mode: 'direct',
        promptAr:
          'من المقاتل الذي يرتدي معطفاً جلدياً أحمر طويلاً وقفازات سوداء، ويحمل سيف «ريبيليون» (Rebellion) ومسدسي «إيبوني وآيفوري»؟',
        answerAr: 'دانتي',
        acceptedAnswers: ['دانتي', 'Dante'],
        choicesAr: ['فيرجل', 'نيرو', 'ألوكارد', 'دانتي'],
        hintsAr: [
          'مقاتل ذو شعر أبيض وأسلوب قتالي استعراضي يشتهر بحبه للبيتزا وله شقيق توأم يُدعى فيرجل.',
          'هو بطل سلسلة الأكشن الشهيرة «ديفل ماي كراي» (Devil May Cry) من كابكوم.',
        ],
        source: 'Capcom / Devil May Cry',
      },
      {
        slug: 'gaming-outfits-commander-shepard',
        difficulty: 600,
        mode: 'multiple_choice',
        promptAr:
          'من القائد الفضائي الذي يرتدي درعاً قتالياً أسود ورمادياً يميّزه شريط أحمر وأبيض ورمز «N7» البارز على الصدر؟',
        answerAr: 'القائد شيبرد',
        acceptedAnswers: ['القائد شيبرد', 'كوماندر شيبرد', 'شيبرد', 'Commander Shepard', 'Shepard'],
        choicesAr: ['القائد شيبرد', 'ماستر شيف', 'إسحاق كلارك', 'جاك كوبر'],
        hintsAr: [
          'قبطان السفينة الفضائية «نورماندي» (Normandy) الذي يوحّد أعراق المجرة ضد خطر «الريبرز».',
          'هو بطل ثلاثية الخيال العلمي وتقمّص الأدوار «ماس إيفيكت» (Mass Effect).',
        ],
        source: 'BioWare / Mass Effect',
      },
      {
        slug: 'gaming-outfits-agent-47',
        difficulty: 600,
        mode: 'direct',
        promptAr:
          'من العميل الذي يرتدي بدلة سوداء رسمية مفصّلة فوق قميص أبيض وربطة عنق حمراء، ويحمل رمز «باركود» مطبوعاً خلف رأسه الحليق؟',
        answerAr: 'العميل 47',
        acceptedAnswers: ['العميل 47', 'العميل ٤٧', '47', 'Agent 47', 'Hitman'],
        choicesAr: ['سام فيشر', 'العميل 47', 'ماكس باين', 'سوليد سنيك'],
        hintsAr: [
          'يعمل لصالح وكالة العقود الدولية (ICA) ويتقن التخفي والتنكر بأزياء الشخصيات الأخرى.',
          'هو بطل سلسلة ألعاب التسلل الشهيرة من تطوير استوديو «IO Interactive».',
        ],
        source: 'IO Interactive / Hitman',
      },
      {
        slug: 'gaming-outfits-big-daddy',
        difficulty: 600,
        mode: 'hint_ladder',
        promptAr:
          'من الحارس الضخم الذي يرتدي بدلة غوص نحاسية عملاقة ثقيلة وخوذة كروية بنوافذ مضيئة، ويحمل مثقاباً صناعياً ضخماً في ذراعه اليمنى؟',
        answerAr: 'بيغ دادي',
        acceptedAnswers: ['بيغ دادي', 'بيج دادي', 'Big Daddy'],
        choicesAr: ['إسحاق كلارك', 'نيميسيس', 'بيغ دادي', 'دوم سلاير'],
        hintsAr: [
          'يجوب ممرات مدينة «رابتشر» (Rapture) الغارقة تحت المحيط لحماية الفتيات الصغيرات.',
          'يُعد الرمز الأيقوني الأشهر لسلسلة ألعاب «بايوشوك» (BioShock).',
        ],
        source: 'Irrational Games / 2K — BioShock',
      },
    ],
  },

  // =========================================================================
  // 2. أوفرواتش (overwatch) — 30 questions (10x200, 10x400, 10x600)
  // =========================================================================
  {
    schemaVersion: 1,
    category: {
      id: 'overwatch',
      groupId: 'gaming',
      groupTitleAr: 'ألعاب فيديو',
      titleAr: 'أوفرواتش',
      descriptionAr: 'أبطال أوفرواتش وقدراتهم القصوى وأدوارهم وخرائطهم الشهيرة وقصص عالم اللعبة',
      icon: 'Rocket',
      accentColor: '#F97316',
    },
    questions: [
      // --- 200 (10) ---
      {
        slug: 'overwatch-developer-blizzard',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'ما الشركة المطوّرة والناشرة للعبة التصويب الجماعية «أوفرواتش» (Overwatch) وجزئها الثاني؟',
        answerAr: 'بليزارد إنترتينمنت',
        acceptedAnswers: ['بليزارد إنترتينمنت', 'بليزارد انترتينمنت', 'بليزارد', 'Blizzard', 'Blizzard Entertainment'],
        choicesAr: ['رايوت غيمز', 'بليزارد إنترتينمنت', 'فالف', 'إيبك غيمز'],
        hintsAr: [
          'شركة ألعاب أمريكية تقع في كاليفورنيا وتشتهر أيضاً بسلسلتَي «ووركرافت» و«ستاركرافت».',
          'أصدرت الجزء الأول من «أوفرواتش» في مايو عام 2016.',
        ],
        source: 'Blizzard Entertainment / Overwatch',
      },
      {
        slug: 'overwatch-ow2-team-size',
        difficulty: 200,
        mode: 'closest_wins',
        promptAr:
          'بعد الانتقال من نظام «6 ضد 6» في الجزء الأول، كم عدد اللاعبين في كل فريق داخل المباريات القياسية في «أوفرواتش 2»؟',
        answerAr: '5',
        acceptedAnswers: ['5', '٥', 'خمسة', '5 لاعبين', '5 ضد 5', '5v5'],
        choicesAr: ['4', '5', '6', '7'],
        numericAnswer: 5,
        numericUnitAr: 'لاعبين',
        hintsAr: [
          'قلّص الجزء الثاني عدد أبطال «التانك» في كل فريق إلى بطل واحد فقط بدلاً من بطلين.',
          'يتكون الفريق القياسي من تانك واحد وبطلَي ضرر وبطلَي دعم.',
        ],
        source: 'Blizzard Entertainment / Overwatch 2',
      },
      {
        slug: 'overwatch-three-roles',
        difficulty: 200,
        mode: 'multiple_choice',
        promptAr:
          'في نظام اختيار الأدوار (Role Queue) في «أوفرواتش»، تنقسم جميع شخصيات اللعبة إلى ثلاثة أدوار رئيسية، فما هي؟',
        answerAr: 'تانك ودمج وسبورت',
        acceptedAnswers: [
          'تانك ودمج وسبورت',
          'تانك، دمج، سبورت',
          'تانك وضرر ودعم',
          'Tank Damage Support',
          'Tank, Damage, Support',
        ],
        choicesAr: [
          'تانك ودمج وسبورت',
          'هجومي ودفاعي وتسلل',
          'قناص ومدفعجي وطبيب',
          'قائد ومساعد وحارس',
        ],
        hintsAr: [
          'الدور الأول يحمي الفريق ويفتح المساحة، والثاني يلحق الضرر، والثالث يعالج الحلفاء ويساندهم.',
          'تُعرف الأدوار الثلاثة بالإنجليزية باسم Tank وDamage وSupport.',
        ],
        source: 'Blizzard Entertainment / Overwatch 2',
      },
      {
        slug: 'overwatch-tracer-cover-hero',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'من البطلة البريطانية التي تصدّرت غلاف الجزء الأول من «أوفرواتش»، وتستخدم قدرات «Blink» و«Recall» وقدرتها القصوى «Pulse Bomb»؟',
        answerAr: 'تريسر',
        acceptedAnswers: ['تريسر', 'لينا أوكستون', 'Tracer', 'Lena Oxton'],
        choicesAr: ['سوجورن', 'فرح', 'تريسر', 'سومبرا'],
        hintsAr: [
          'اسمها الحقيقي لينا أوكستون وتتحكم بوقتها بفضل جهاز المسرّع الزمني على صدرها.',
          'تقاتل بمسدسَي نبض سريعَين وتشتهر بعبارتها «Cheers, love! The cavalry\'s here!».',
        ],
        source: 'Blizzard Entertainment / Overwatch',
      },
      {
        slug: 'overwatch-reinhardt-tank',
        difficulty: 200,
        mode: 'hint_ladder',
        promptAr:
          'من بطل «التانك» الألماني المخضرم في «أوفرواتش» الذي يحمل درع طاقة ضخماً ومطرقة صاروخية، وقدرته القصوى «Earthshatter»؟',
        answerAr: 'راينهارت',
        acceptedAnswers: ['راينهارت', 'راينهاردت', 'راينهارت فيلهلم', 'Reinhardt', 'Reinhardt Wilhelm'],
        choicesAr: ['راينهارت', 'وينستون', 'رودهوغ', 'زاريا'],
        hintsAr: [
          'يرتدي درعاً صليبياً ضخماً ويندفع نحو الخصوم بقدرة «Charge» ليصطدم بهم بالحائط.',
          'رافقته مهندسة الدروع «بريغيت» في رحلاته بعد حلّ منظمة أوفرواتش.',
        ],
        source: 'Blizzard Entertainment / Overwatch',
      },
      {
        slug: 'overwatch-mercy-support',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'من الطبيبة السويسرية (أنجيلا زيغلر) في فئة الدعم التي تعيد إحياء الحلفاء بقدرة «Resurrect» وتحلّق بقدرتها القصوى «Valkyrie»؟',
        answerAr: 'مرسي',
        acceptedAnswers: ['مرسي', 'ميرسي', 'Mercy'],
        choicesAr: ['مويرا', 'آنا', 'مرسي', 'كيريكو'],
        hintsAr: [
          'ترتدي بدلة مزودة بأجنحة مضيئة تتيح لها الطيران السريع نحو حلفائها بقدرة «Guardian Angel».',
          'تحمل عصا «كادوسيوس» للتبديل بين شعاع العلاج الأصفر وشعاع تعزيز الضرر الأزرق.',
        ],
        source: 'Blizzard Entertainment / Overwatch',
      },
      {
        slug: 'overwatch-genji-dragonblade',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'من الشينوبي السايبورغ الياباني في «أوفرواتش» الذي يرمي نجوم الشوريكن ويعكس طلقات الخصوم بـ«Deflect»، وقدرته القصوى «Dragonblade»؟',
        answerAr: 'غينجي',
        acceptedAnswers: ['غينجي', 'قينجي', 'جينجي', 'غينجي شيمادا', 'Genji', 'Genji Shimada'],
        choicesAr: ['هانزو', 'غينجي', 'كيريكو', 'ريبر'],
        hintsAr: [
          'ينتمي لعشيرة «شيمادا» اليابانية وساعده الراهب «زينياتا» على تقبّل جسده الآلي.',
          'يستل سيفاً أخضر مضيئاً بطاقة التنين عند تفعيل قدرته القصوى.',
        ],
        source: 'Blizzard Entertainment / Overwatch',
      },
      {
        slug: 'overwatch-dva-meka',
        difficulty: 200,
        mode: 'multiple_choice',
        promptAr:
          'من بطلة «التانك» الكورية الجنوبية (هانا سونغ) التي تقود مركبتها الآلية «MEKA» وتطلقها لتنفجر بقدرتها القصوى «Self-Destruct»؟',
        answerAr: 'ديفا',
        acceptedAnswers: ['ديفا', 'دي فا', 'دي.فا', 'D.Va', 'DVa'],
        choicesAr: ['ديفا', 'أوريسا', 'جونو', 'سيميترا'],
        hintsAr: [
          'كانت بطلة رياضات إلكترونية قبل تجنيدها في وحدة الدفاع الآلي الكورية.',
          'تستطيع القتال خارج مركبتها الآلية بمسدس خفيف بعد تدميرها حتى تستدعي مركبة جديدة.',
        ],
        source: 'Blizzard Entertainment / Overwatch',
      },
      {
        slug: 'overwatch-winston-horizon',
        difficulty: 200,
        mode: 'hint_ladder',
        promptAr:
          'من الغوريلا العالم الذكي الذي نشأ في «مستعمرة القمر هورايزن» (Horizon Lunar Colony) وأطلق نداء إعادة تجميع أبطال «أوفرواتش»؟',
        answerAr: 'وينستون',
        acceptedAnswers: ['وينستون', 'ونستون', 'Winston'],
        choicesAr: ['هاموند', 'توربيورن', 'وينستون', 'سيغما'],
        hintsAr: [
          'يرتدي نظارات طبية ويقاتل بمدفع «تيسلا» الكهربائي ويضع حاجزاً قُبّياً واقياً.',
          'قدرته القصوى هي «Primal Rage» التي تضاعف صحته وتمنحه قفزات وضربات مدمّرة.',
        ],
        source: 'Blizzard Entertainment / Overwatch',
      },
      {
        slug: 'overwatch-soldier-76-visor',
        difficulty: 200,
        mode: 'multiple_choice',
        promptAr:
          'ما الاسم القتالي الذي اشتهر به «جاك موريسون» القائد السابق لأوفرواتش، وتتيح قدرته القصوى «Tactical Visor» تصويباً تلقائياً على الأعداء؟',
        answerAr: 'سولجر 76',
        acceptedAnswers: ['سولجر 76', 'سولدجر 76', 'الجندي 76', 'سولجر ٧٦', 'Soldier: 76', 'Soldier 76'],
        choicesAr: ['كاسيدي', 'ريبر', 'سولجر 76', 'سوجورن'],
        hintsAr: [
          'يحمل بندقية نبض ثقيلة ويستطيع الركض السريع ووضع حقل علاجي «Biotic Field».',
          'يرتدي قناعاً مضيئاً يغطي عينيه وسترة زرقاء عليها رقمه من الخلف.',
        ],
        source: 'Blizzard Entertainment / Overwatch',
      },

      // --- 400 (10) ---
      {
        slug: 'overwatch-ana-amari-support',
        difficulty: 400,
        mode: 'direct',
        promptAr:
          'من القناصة المصرية في فئة الدعم «Support» ووالدة البطلة «فرح»، والتي تشتهر بسهم النوم «Sleep Dart» وقدرتها القصوى «Nano Boost»؟',
        answerAr: 'آنا',
        acceptedAnswers: ['آنا', 'انا', 'آنا عماري', 'انا عماري', 'Ana', 'Ana Amari'],
        choicesAr: ['آنا', 'ويدوميكر', 'إيلاري', 'آش'],
        hintsAr: [
          'تُعد من الأعضاء المؤسِّسين لمنظمة «أوفرواتش» وتحمل بندقية حيوية تعالج الحلفاء وتصيب الخصوم.',
          'تلقي قنبلة «Biotic Grenade» التي تضاعف علاج حلفائها وتمنع شفاء الأعداء مؤقتاً.',
        ],
        source: 'Blizzard Entertainment / Overwatch',
      },
      {
        slug: 'overwatch-pharah-barrage',
        difficulty: 400,
        mode: 'direct',
        promptAr:
          'من البطلة المصرية في «أوفرواتش» التي تحلّق في الجو بدرع الطيران القتالي «Raptora» وتطلق وابلاً متواصلاً من الصواريخ بقدرتها القصوى «Barrage»؟',
        answerAr: 'فرح',
        acceptedAnswers: ['فرح', 'فارة', 'فرح عماري', 'فريحة عماري', 'Pharah', 'Fareeha Amari'],
        choicesAr: ['إيكو', 'فرح', 'مرسي', 'سوجورن'],
        hintsAr: [
          'هي ابنة القناصة «آنا عماري» وتعمل قائدة أمنية في شركة «هيليكس» في مصر.',
          'تشتهر عند تفعيل قدرتها القصوى بصيحة «Justice rains from above!».',
        ],
        source: 'Blizzard Entertainment / Overwatch',
      },
      {
        slug: 'overwatch-hanzo-dragonstrike',
        difficulty: 400,
        mode: 'direct',
        promptAr:
          'من الشقيق الأكبر لـ«غينجي» في «أوفرواتش» الذي يقاتل بالقوس والسهام ويطلق تنّينَين يخترقان الجدران بقدرته القصوى «Dragonstrike»؟',
        answerAr: 'هانزو',
        acceptedAnswers: ['هانزو', 'هانزو شيمادا', 'Hanzo', 'Hanzo Shimada'],
        choicesAr: ['هانزو', 'كيريكو', 'كاسيدي', 'آش'],
        hintsAr: [
          'كان الوريث الأكبر لعشيرة «شيمادا» اليابانية قبل أن يهجرها نادماً على مواجهته مع شقيقه.',
          'يمتلك سهم «Sonic Arrow» الذي يكشف تحركات الأعداء خلف الجدران.',
        ],
        source: 'Blizzard Entertainment / Overwatch',
      },
      {
        slug: 'overwatch-reaper-blackwatch',
        difficulty: 400,
        mode: 'hint_ladder',
        promptAr:
          'من القائد السابق لوحدة «بلاكواتش» السرية (غابرييل رييس) الذي يقاتل ببندقيتَي «Hellfire» وقدرته القصوى الدوّارة «Death Blossom»؟',
        answerAr: 'ريبر',
        acceptedAnswers: ['ريبر', 'Reaper'],
        choicesAr: ['دومفيست', 'ريبر', 'سولجر 76', 'راماترا'],
        hintsAr: [
          'يرتدي قناعاً أبيض ومعطفاً أسود ويتحول إلى هيئة شبحية غير قابلة للإصابة بـ«Wraith Form».',
          'انضم لاحقاً إلى صفوف مجلس قيادة منظمة «تالون» المعادية لأوفرواتش.',
        ],
        source: 'Blizzard Entertainment / Overwatch',
      },
      {
        slug: 'overwatch-zenyatta-transcendence',
        difficulty: 400,
        mode: 'multiple_choice',
        promptAr:
          'من الراهب الأومنيك الطافي الذي يستخدم كرات التناغم «Harmony» والانشقاق «Discord»، وتجعله قدرته القصوى «Transcendence» منيعاً ويعالج فريقه؟',
        answerAr: 'زينياتا',
        acceptedAnswers: ['زينياتا', 'زنياتا', 'تيكارثا زينياتا', 'Zenyatta', 'Tekhartha Zenyatta'],
        choicesAr: ['راماترا', 'باستيون', 'زينياتا', 'إيكو'],
        hintsAr: [
          'كان من رهبان «شامبالي» في جبال نيبال ودرّب «غينجي» على تحقيق التوازن الداخلي.',
          'تظهر له أذرع مضيئة متعددة عند تفعيل قدرته القصوى ويهتف «Experience tranquility».',
        ],
        source: 'Blizzard Entertainment / Overwatch',
      },
      {
        slug: 'overwatch-mei-blizzard',
        difficulty: 400,
        mode: 'direct',
        promptAr:
          'من عالمة المناخ الصينية التي تستخدم مدفع التجميد وتطلق روبوتها الطائر «سنوبول» (Snowball) لتجميد الأعداء بقدرتها القصوى «Blizzard»؟',
        answerAr: 'ماي',
        acceptedAnswers: ['ماي', 'مي', 'ماي لينغ تشو', 'Mei', 'Mei-Ling Zhou'],
        choicesAr: ['سيميترا', 'زاريا', 'ماي', 'إيكو'],
        hintsAr: [
          'نجت وحدها من محطة الأبحاث القطبية «Ecopoint: Antarctica» بعد نوم تبريدي دام تسع سنوات.',
          'تستطيع بناء جدار جليدي وإحاطة نفسها بكتلة ثلجية علاجية بقدرة «Cryo-Freeze».',
        ],
        source: 'Blizzard Entertainment / Overwatch',
      },
      {
        slug: 'overwatch-widowmaker-talon',
        difficulty: 400,
        mode: 'multiple_choice',
        promptAr:
          'من القناصة الفرنسية (أميلي لاكروا) التابعة لمنظمة «تالون» التي تتنقل بخطّافها التسلقّي وتكشف الأعداء عبر الجدران بقدرتها «Infra-Sight»؟',
        answerAr: 'ويدوميكر',
        acceptedAnswers: ['ويدوميكر', 'ويدو ميكر', 'Widowmaker'],
        choicesAr: ['آش', 'سومبرا', 'ويدوميكر', 'آنا'],
        hintsAr: [
          'أبطأت منظمة «تالون» نبض قلبها فأصبحت بشرتها مزرقة وتصويبها شديد الدقة.',
          'تستخدم بندقية «Widow\'s Kiss» وتزرع لغم السم «Venom Mine» لتنبيهها بموقع الخصوم.',
        ],
        source: 'Blizzard Entertainment / Overwatch',
      },
      {
        slug: 'overwatch-cassidy-deadeye',
        difficulty: 400,
        mode: 'direct',
        promptAr:
          'ما الاسم الحالي لبطل راعي البقر الأمريكي حامل المسدس الدوّار «Peacekeeper» وصاحب القدرة القصوى «Deadeye» (عُرف سابقاً باسم McCree)؟',
        answerAr: 'كاسيدي',
        acceptedAnswers: ['كاسيدي', 'كول كاسيدي', 'Cassidy', 'Cole Cassidy'],
        choicesAr: ['كاسيدي', 'آش', 'بوب', 'سولجر 76'],
        hintsAr: [
          'بدأ عضواً في عصابة «ديدلوك» ثم عمل في وحدة «بلاكواتش» قبل أن يصبح حارساً متجولاً.',
          'يُعرف اسمه الكامل بـ«كول ...» واشتهر عند إطلاق قدرته القصوى بعبارة «It\'s high noon».',
        ],
        source: 'Blizzard Entertainment / Overwatch 2',
      },
      {
        slug: 'overwatch-bastion-ganymede',
        difficulty: 400,
        mode: 'hint_ladder',
        promptAr:
          'من الروبوت الأومنيك المقاتل الذي يتحول إلى هيئة المدفع الرشاش الثقيل، ويرافقه طائر أصفر صغير يُدعى «غانيميد» (Ganymede)؟',
        answerAr: 'باستيون',
        acceptedAnswers: ['باستيون', 'بستيون', 'Bastion'],
        choicesAr: ['أوريسا', 'زينياتا', 'باستيون', 'راماترا'],
        hintsAr: [
          'بقي خاملاً لعقد من الزمن وسط غابة ألمانية بعد أزمة الأومنيك حتى أيقظه طائره الصغير.',
          'في «أوفرواتش 2» أصبحت قدرته القصوى «Configuration: Artillery» لإطلاق ثلاث قذائف مدفعية.',
        ],
        source: 'Blizzard Entertainment / Overwatch',
      },
      {
        slug: 'overwatch-kings-row-london',
        difficulty: 400,
        mode: 'multiple_choice',
        promptAr:
          'ما اسم خريطة «أوفرواتش» الشهيرة من نوع «Hybrid» التي تدور أحداثها ليلاً في شوارع العاصمة البريطانية لندن؟',
        answerAr: 'كينغز رو',
        acceptedAnswers: ['كينغز رو', 'كينجز رو', "King's Row", 'Kings Row'],
        choicesAr: ['هوليوود', 'أيشنفالد', 'نومباني', 'كينغز رو'],
        hintsAr: [
          'تبدأ بالاستيلاء على نقطة أمام تمثال «مونداتا» ثم مرافقة الحمولة نحو مدينة الأومنيك السفلية.',
          'تظهر في خلفيتها ساعة تشبه «بيغ بن» وحافلات لندن الحمراء بطابقين.',
        ],
        source: 'Blizzard Entertainment / Overwatch',
      },

      // --- 600 (10) ---
      {
        slug: 'overwatch-kiriko-kitsune-rush',
        difficulty: 600,
        mode: 'direct',
        promptAr:
          'من بطلة الدعم اليابانية القادمة من بلدة «كانيزاكا» (Kanezaka) التي تستدعي ثعلباً روحياً يسرّع حلفاءها بقدرة «Kitsune Rush»؟',
        answerAr: 'كيريكو',
        acceptedAnswers: ['كيريكو', 'كيريكو كاموري', 'Kiriko', 'Kiriko Kamori'],
        choicesAr: ['كيريكو', 'جونو', 'مرسي', 'إيلاري'],
        hintsAr: [
          'تدرّبت في طفولتها مع «غينجي» و«هانزو» وتستطيع الانتقال عبر الجدران نحو حليف بـ«Swift Step».',
          'تعالج بأوراق «أوفودا» وترمي خناجر «كوناي» وجرس «Protection Suzu» لإزالة التأثيرات السلبية.',
        ],
        source: 'Blizzard Entertainment / Overwatch 2',
      },
      {
        slug: 'overwatch-ramattra-null-sector',
        difficulty: 600,
        mode: 'hint_ladder',
        promptAr:
          'من قائد منظمة «نال سيكتور» (Null Sector) في «أوفرواتش 2» الذي يبدّل بين هيئة الأومنيك وهيئة «Nemesis Form» القتالية المدرّعة؟',
        answerAr: 'راماترا',
        acceptedAnswers: ['راماترا', 'راماتر', 'Ramattra'],
        choicesAr: ['دومفيست', 'راماترا', 'سيغما', 'ماوغا'],
        hintsAr: [
          'كان سابقاً أحد رهبان «شامبالي» وزميلاً لـ«زينياتا» قبل أن يختار القتال لحماية الأومنيك.',
          'قدرته القصوى هي «Annihilation» التي تطلق سرب طاقة يستمر ما دام الأعداء ضمن نطاقه.',
        ],
        source: 'Blizzard Entertainment / Overwatch 2',
      },
      {
        slug: 'overwatch-oasis-iraq-map',
        difficulty: 600,
        mode: 'multiple_choice',
        promptAr:
          'ما اسم خريطة السيطرة «Control» العلمية المستقبلية في عالم «أوفرواتش» والتي تقع في صحراء العراق؟',
        answerAr: 'أواسيس',
        acceptedAnswers: ['أواسيس', 'اواسيس', 'الواحة', 'Oasis'],
        choicesAr: ['أواسيس', 'إليوس', 'نيبال', 'بترا'],
        hintsAr: [
          'تتألف من ثلاث ساحات لعب هي: مركز المدينة (City Center)، والحدائق (Gardens)، والجامعة (University).',
          'تُعد مقراً لأبرز العلماء في عالم اللعبة ومنهم «مويرا» وزيرة الجينات، وتشتهر بشارع السيارات المسرعة.',
        ],
        source: 'Blizzard Entertainment / Overwatch',
      },
      {
        slug: 'overwatch-temple-of-anubis',
        difficulty: 600,
        mode: 'direct',
        promptAr:
          'ما اسم الخريطة المصرية الكلاسيكية في «أوفرواتش» الواقعة على هضبة الجيزة، والتي تضم منشأة محروسة تحتوي على ذكاء اصطناعي خطير؟',
        answerAr: 'معبد أنوبيس',
        acceptedAnswers: ['معبد أنوبيس', 'معبد انوبيس', 'أنوبيس', 'Temple of Anubis', 'Anubis'],
        choicesAr: ['معبد أنوبيس', 'بترا', 'نيكروبوليس', 'أواسيس'],
        hintsAr: [
          'كانت من خرائط طور الهجوم الكلاسيكي (Assault) وتشتهر ببوابتها الحجرية الأولى الضيقة.',
          'تتولى شركة «هيليكس» الأمنية التي تعمل بها «فرح» حماية المنشأة السرية داخلها.',
        ],
        source: 'Blizzard Entertainment / Overwatch',
      },
      {
        slug: 'overwatch-watchpoint-gibraltar',
        difficulty: 600,
        mode: 'hint_ladder',
        promptAr:
          'ما اسم قاعدة «أوفرواتش» الساحلية التي أطلق منها «وينستون» نداء عودة الأبطال، وتُعد إحدى خرائط «Escort» الكلاسيكية الشهيرة؟',
        answerAr: 'نقطة المراقبة: جبل طارق',
        acceptedAnswers: [
          'نقطة المراقبة: جبل طارق',
          'نقطة المراقبة جبل طارق',
          'جبل طارق',
          'Watchpoint: Gibraltar',
          'Watchpoint Gibraltar',
          'Gibraltar',
        ],
        choicesAr: ['دورادو', 'روت 66', 'نقطة المراقبة: جبل طارق', 'ريالتو'],
        hintsAr: [
          'يرافق الفريق المهاجم فيها مكوك قمر صناعي عبر القاعدة حتى منصة الإطلاق الفضائية.',
          'تقع على المضيق الجغرافي الشهير عند المدخل الغربي للبحر الأبيض المتوسط.',
        ],
        source: 'Blizzard Entertainment / Overwatch',
      },
      {
        slug: 'overwatch-talon-organization',
        difficulty: 600,
        mode: 'direct',
        promptAr:
          'ما اسم المنظمة الشريرة السرية المنافسة لـ«أوفرواتش»، والتي يضم مجلس قيادتها كلاً من «دومفيست» و«مويرا» و«ريبر»؟',
        answerAr: 'تالون',
        acceptedAnswers: ['تالون', 'منظمة تالون', 'Talon'],
        choicesAr: ['بلاكواتش', 'نال سيكتور', 'تالون', 'فيشكار'],
        hintsAr: [
          'تضم في صفوفها أيضاً القناصة «ويدوميكر» والقرصانة «سومبرا» والعالم الهولندي «سيغما».',
          'يرى زعيمها «دومفيست» أن البشرية لا تصبح أقوى إلا من خلال الصراعات الكبرى.',
        ],
        source: 'Blizzard Entertainment / Overwatch',
      },
      {
        slug: 'overwatch-omnic-crisis',
        difficulty: 600,
        mode: 'multiple_choice',
        promptAr:
          'ما اسم الحرب العالمية الكبرى بين البشر والروبوتات الذكية التي تأسّست منظمة «أوفرواتش» الدولية خصيصاً لإيقافها؟',
        answerAr: 'أزمة الأومنيك',
        acceptedAnswers: ['أزمة الأومنيك', 'ازمة الاومنيك', 'حرب الأومنيك', 'Omnic Crisis', 'The Omnic Crisis'],
        choicesAr: ['أزمة الأومنيك', 'حرب تالون', 'انقلاب بلاكواتش', 'سقوط هورايزن'],
        hintsAr: [
          'اندلعت حين عادت مصانع «الأومنيوم» المعطلة للعمل وأنتجت جيوشاً آلية هاجمت دول العالم.',
          'شكّلت الأمم المتحدة على إثرها فريقاً نخبوياً ضمّ جاك موريسون وغابرييل رييس وراينهارت وآنا.',
        ],
        source: 'Blizzard Entertainment / Overwatch',
      },
      {
        slug: 'overwatch-ana-nano-boost-stats',
        difficulty: 600,
        mode: 'closest_wins',
        promptAr:
          'عند تفعيل «آنا» لقدرتها القصوى «Nano Boost» على حليف، ما النسبة المئوية لكلٍّ من تضخيم الضرر الذي يُلحقه وتقليل الضرر الذي يتلقّاه؟',
        answerAr: '50%',
        acceptedAnswers: ['50%', '50', '٥٠٪', '٥٠', '50 بالمئة', 'خمسون بالمئة'],
        choicesAr: ['25%', '35%', '50%', '75%'],
        numericAnswer: 50,
        numericUnitAr: '%',
        hintsAr: [
          'إلى جانب هذين التأثيرين، تمنح القدرة علاجاً فورياً بمقدار 250 نقطة صحة للحليف المستهدف.',
          'تساوي هذه النسبة نصف القيمة الكاملة تماماً، فتجعل الحليف أخطر وأصعب في الإقصاء.',
        ],
        source: 'Blizzard Entertainment / Overwatch 2',
      },
      {
        slug: 'overwatch-brigitte-lindholm',
        difficulty: 600,
        mode: 'direct',
        promptAr:
          'من بطلة الدعم السويدية ابنة المهندس «توربيورن» ومرافقة «راينهارت»، والتي تقاتل بمضرب صاروخي ودرع وتفعل قدرتها القصوى «Rally»؟',
        answerAr: 'بريغيت',
        acceptedAnswers: ['بريغيت', 'بريجيت', 'بريغيت ليندهولم', 'بريجيت ليندهولم', 'Brigitte', 'Brigitte Lindholm'],
        choicesAr: ['بريغيت', 'مرسي', 'مويرا', 'زاريا'],
        hintsAr: [
          'تمنح حلفاءها القريبين علاجاً تلقائياً عند ضرب الأعداء بفضل خاصيتها «Inspire».',
          'راينهارت هو من اختار لها اسمها وتولت صيانة دروعه خلال رحلاته قبل انضمامها للقتال.',
        ],
        source: 'Blizzard Entertainment / Overwatch',
      },
      {
        slug: 'overwatch-sigma-gravitic-flux',
        difficulty: 600,
        mode: 'hint_ladder',
        promptAr:
          'من عالم الفيزياء الفلكية الهولندي (سيبيرن دي كويبر) في فئة «التانك» الذي يتحكم بالجاذبية وقدرته القصوى «Gravitic Flux»؟',
        answerAr: 'سيغما',
        acceptedAnswers: ['سيغما', 'سيجما', 'Sigma'],
        choicesAr: ['وينستون', 'راماترا', 'أوريسا', 'سيغما'],
        hintsAr: [
          'أُصيب باضطراب ذهني بعد تجربة ثقب أسود فاشلة في محطة فضائية واستغلته منظمة «تالون».',
          'يمتص قذائف الخصوم بقدرة «Kinetic Grasp» ويطلق كرتين ارتداديتين ويضع حاجزاً متحركاً.',
        ],
        source: 'Blizzard Entertainment / Overwatch',
      },
    ],
  },
];

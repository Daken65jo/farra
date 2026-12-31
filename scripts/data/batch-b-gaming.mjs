export const packs = [
  // =========================================================================
  // 1. ماينكرافت (minecraft) — 30 questions (10x200, 10x400, 10x600)
  // =========================================================================
  {
    schemaVersion: 1,
    category: {
      id: 'minecraft',
      groupId: 'gaming',
      groupTitleAr: 'ألعاب فيديو',
      titleAr: 'ماينكرافت',
      descriptionAr: 'المخلوقات والبيئات والصناعة والريدستون والأبعاد',
      icon: 'Gamepad2',
      accentColor: '#22C55E',
    },
    questions: [
      // --- 200 (10) ---
      {
        slug: 'minecraft-stack-max-size',
        difficulty: 200,
        mode: 'closest_wins',
        promptAr:
          'ما الحد الأقصى لعدد الكتل أو العناصر القياسية التي يمكن تكديسها في خانة واحدة (Stack) داخل حقيبة اللاعب في ماينكرافت؟',
        answerAr: '64',
        acceptedAnswers: ['64', '٦٤', '64 عنصر', '64 كتلة', 'أربعة وستون'],
        choicesAr: ['64', '32', '99', '100'],
        numericAnswer: 64,
        numericUnitAr: 'عنصر',
        hintsAr: [
          'هو عدد يساوي حاصل ضرب 8 في 8، ويُعد الرقم الأشهر في إدارة المخزون باللعبة.',
          'بعض العناصر الخاصة مثل اللآلئ والبيض تتكدس حتى 16 فقط، أي ربع هذا العدد.',
        ],
        source: 'Mojang / Minecraft Official Wiki',
      },
      {
        slug: 'minecraft-creeper-cat-fear',
        difficulty: 200,
        mode: 'multiple_choice',
        promptAr:
          'أي حيوان أليف يمكن ترويضه بالسمك النيء في ماينكرافت ويخاف منه «الكريبر» ويهرب بعيداً فور الاقتراب منه؟',
        answerAr: 'القط',
        acceptedAnswers: ['القط', 'قط', 'القطط', 'القطة', 'Cat'],
        choicesAr: ['الذئب', 'القط', 'الحصان', 'الببغاء'],
        hintsAr: [
          'يظهر عادةً متجولاً في القرى، ولا يتعرض لضرر السقوط من المرتفعات.',
          'يُبعد أيضاً مخلوقات «الفانتوم» الطائرة ليلاً ويحب النوم على الأسرّة والصناديق.',
        ],
        source: 'Mojang / Minecraft Official Wiki',
      },
      {
        slug: 'minecraft-crafting-table-grid',
        difficulty: 200,
        mode: 'multiple_choice',
        promptAr:
          'كم تبلغ أبعاد شبكة الصناعة داخل «طاولة الصناعة» (Crafting Table) في ماينكرافت؟',
        answerAr: '3×3',
        acceptedAnswers: ['3×3', '3x3', '٣×٣', '3 في 3', 'ثلاثة في ثلاثة'],
        choicesAr: ['2×2', '4×4', '3×3', '5×5'],
        hintsAr: [
          'أكبر من شبكة الصناعة المصغّرة الموجودة في حقيبة اللاعب التي تتكون من 4 خانات فقط.',
          'تضم تسع خانات مربعة تتيح صناعة الأدوات والدروع والأسلحة كافة.',
        ],
        source: 'Mojang / Minecraft',
      },
      {
        slug: 'minecraft-enderman-water-weakness',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'ما العنصر الطبيعي الذي يُلحق الضرر بـ«الإندرمان» (Enderman) في ماينكرافت ويجعله ينتقل فورياً بعيداً عند ملامسته؟',
        answerAr: 'الماء',
        acceptedAnswers: ['الماء', 'ماء', 'المياه', 'المطر', 'Water'],
        choicesAr: ['الرمل', 'الثلج', 'الخشب', 'الماء'],
        hintsAr: [
          'يلجأ اللاعبون للوقوف داخله أو سكب دلو منه على الأرض لحماية أنفسهم من هذا المخلوق الطويل.',
          'حتى هطول المطر من السماء يزعجه ويجعله يتنقل عشوائياً بحثاً عن مأوى جاف.',
        ],
        source: 'Mojang / Minecraft Official Wiki',
      },
      {
        slug: 'minecraft-bedrock-unbreakable',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'ما اسم الكتلة الصخرية الداكنة في قاع عالم ماينكرافت التي لا يمكن تكسيرها بأي أداة في طور البقاء (Survival)؟',
        answerAr: 'البيدروك',
        acceptedAnswers: ['البيدروك', 'بيدروك', 'صخر الأساس', 'Bedrock'],
        choicesAr: ['البيدروك', 'الأوبسيديان', 'الديبسليت', 'النذراك'],
        hintsAr: [
          'تشكّل الحد السفلي للعالم العلوي والحدين السفلي والعلوي لعالم النذر.',
          'تحمل إحدى نسختي اللعبة الرسميتين عبر الأجهزة والهواتف الاسم نفسه.',
        ],
        source: 'Mojang / Minecraft',
      },
      {
        slug: 'minecraft-sheep-wool-bed',
        difficulty: 200,
        mode: 'multiple_choice',
        promptAr:
          'إلى جانب ثلاثة ألواح خشبية، ما المادة الأساسية التي يحتاجها اللاعب لصناعة السرير في ماينكرافت؟',
        answerAr: 'الصوف',
        acceptedAnswers: ['الصوف', 'صوف', 'Wool'],
        choicesAr: ['القطن', 'الصوف', 'الجلد', 'القش'],
        hintsAr: [
          'يمكن جمعه من الخراف باستخدام المقص أو عند صيدها، ويحدد لونه لون السرير المصنوع.',
          'تحتاج ثلاث كتل منه متطابقة اللون توضع في الصف الأوسط فوق الألواح الخشبية.',
        ],
        source: 'Mojang / Minecraft',
      },
      {
        slug: 'minecraft-flint-steel-portal',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'ما الأداة الأساسية التي تُستخدم عادةً لإشعال إطار الأوبسيديان وفتح بوابة عالم «النذر» (The Nether)؟',
        answerAr: 'الصوان والفولاذ',
        acceptedAnswers: [
          'الصوان والفولاذ',
          'الولاعة',
          'القداحة',
          'فلينت آند ستيل',
          'Flint and Steel',
        ],
        choicesAr: ['الفأس الماسي', 'البوصلة', 'الصوان والفولاذ', 'عصا البليز'],
        hintsAr: [
          'تُستخدم لإشعال النار على الكتل ولتفجير كتل TNT عن قرب.',
          'يُستخرج أحد مكوّنيها من تكسير الحصى (Gravel) والآخر من صهر خام الحديد.',
        ],
        source: 'Mojang / Minecraft Official Wiki',
      },
      {
        slug: 'minecraft-villager-currency',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'ما الحجر الكريم الأخضر الذي يعتمده القرويون (Villagers) عملةً رسمية للمقايضة والبيع والشراء في ماينكرافت؟',
        answerAr: 'الزمرد',
        acceptedAnswers: ['الزمرد', 'زمرد', 'إميرالد', 'اميرالد', 'Emerald'],
        choicesAr: ['الألماس', 'اللازورد', 'الكوارتز', 'الزمرد'],
        hintsAr: [
          'يوجد خامه بشكل نادر طبيعياً في المناطق الجبلية المرتفعة فقط.',
          'يُعد الوسيلة الأساسية لشراء الكتب المطوّرة والأدوات من التجار القرويين.',
        ],
        source: 'Mojang / Minecraft',
      },
      {
        slug: 'minecraft-iron-golem-protector',
        difficulty: 200,
        mode: 'hint_ladder',
        promptAr:
          'ما اسم المخلوق الضخم القوي الذي يحمي القرى والقرويين من الوحوش المعادية ويمكن بناؤه بأربع كتل معدنية ويقطينة منحوتة؟',
        answerAr: 'غولم الحديد',
        acceptedAnswers: ['غولم الحديد', 'آيرون غولم', 'أيرون غولم', 'جولم الحديد', 'Iron Golem'],
        choicesAr: ['غولم الحديد', 'غولم الثلج', 'الواردِن', 'الرافجر'],
        hintsAr: [
          'يُهدي أحياناً زهرة الخشخاش الحمراء للأطفال القرويين، ويقذف الوحوش عالياً في الهواء.',
          'يتشكل في القرى تلقائياً، ويُصنع بوضع أربع كتل معدنية فضية على شكل حرف T وفوقها يقطينة.',
        ],
        source: 'Mojang / Minecraft Official Wiki',
      },
      {
        slug: 'minecraft-torches-craft-recipe',
        difficulty: 200,
        mode: 'multiple_choice',
        promptAr:
          'إلى جانب العصا الخشبية، ما المادة الأساسية التي توضع فوقها في شبكة الصناعة لإنتاج «الشعلة» (Torch) العادية؟',
        answerAr: 'الفحم',
        acceptedAnswers: ['الفحم', 'فحم', 'الفحم النباتي', 'Coal', 'Charcoal'],
        choicesAr: ['الريدستون', 'الفحم', 'الذهب', 'الحجر'],
        hintsAr: [
          'يُعد من أوائل الخامات التي يستخرجها اللاعب من الكهوف ويُستخدم أيضاً وقوداً للأفران.',
          'يمكن استخدام نوعه المعدني أو النوع النباتي المستخرج من حرق جذوع الأشجار لإنتاج 4 شعلات.',
        ],
        source: 'Mojang / Minecraft',
      },
      // --- 400 (10) ---
      {
        slug: 'minecraft-netherite-ancient-debris',
        difficulty: 400,
        mode: 'direct',
        promptAr:
          'ما اسم الكتلة النادرة الموجودة في أعماق عالم «النذر» والتي يُستخرج من صهرها «خردة النذرايت» (Netherite Scrap)؟',
        answerAr: 'الحطام القديم',
        acceptedAnswers: ['الحطام القديم', 'أنشنت ديبريس', 'انشنت ديبريس', 'Ancient Debris'],
        choicesAr: ['الكوارتز الأسود', 'الحجر البازلتي', 'الحطام القديم', 'الذهب النذري'],
        hintsAr: [
          'لا تحترق في الحمم البركانية وتقاوم الانفجارات، لذلك يبحث عنها اللاعبون بتفجير الأسرّة أو الـ TNT.',
          'تتولد غالباً حول الارتفاع Y=15 في البُعد الناري وتحتاج لفأس ماسي لاستخراجها.',
        ],
        source: 'Mojang / Minecraft 1.16 Nether Update',
      },
      {
        slug: 'minecraft-wither-boss-summon',
        difficulty: 400,
        mode: 'hint_ladder',
        promptAr:
          'ما اسم الزعيم الطائر ذي الرؤوس الثلاثة الذي يستدعيه اللاعب بنفسه باستخدام رمل الأرواح وثلاث جماجم سوداء؟',
        answerAr: 'الويذر',
        acceptedAnswers: ['الويذر', 'ويذر', 'الوذِر', 'Wither'],
        choicesAr: ['الحارس الأعظم', 'الواردِن', 'تنين الإندر', 'الويذر'],
        hintsAr: [
          'يطلق جماجم متفجرة تُصيب اللاعب بتأثير التآكل الأسود ويدمّر الكتل من حوله.',
          'هو الزعيم الوحيد الذي يبني اللاعب هيكله بنفسه على شكل حرف T لاستدعائه.',
        ],
        source: 'Mojang / Minecraft Official Wiki',
      },
      {
        slug: 'minecraft-elytra-end-ship',
        difficulty: 400,
        mode: 'direct',
        promptAr:
          'ما اسم الأجنحة القابلة للارتداء التي تتيح للاعب الطيران الانزلاقي في ماينكرافت وتوجد داخل سفن مدن «النهاية» (End Ships)؟',
        answerAr: 'الإليترا',
        acceptedAnswers: ['الإليترا', 'إليترا', 'أجنحة الإليترا', 'اليترا', 'Elytra'],
        choicesAr: ['الإليترا', 'الترايدنت', 'الشلكر', 'الكوندويت'],
        hintsAr: [
          'تُرتدى في خانة الدرع الصدري، ويمكن زيادة سرعتها في الجو باستخدام الألعاب النارية.',
          'تُصلح متانتها باستخدام «أغشية الفانتوم» (Phantom Membranes) أو تطوير الإصلاح.',
        ],
        source: 'Mojang / Minecraft Official Wiki',
      },
      {
        slug: 'minecraft-totem-of-undying',
        difficulty: 400,
        mode: 'multiple_choice',
        promptAr:
          'أي أداة ذهبية نادرة تمنع موت اللاعب فوراً عند حملها في إحدى يديه وتُسقطها شخصية «الإيفوكر» (Evoker) عند هزيمتها؟',
        answerAr: 'تميمة الخلود',
        acceptedAnswers: [
          'تميمة الخلود',
          'توتم الخلود',
          'توتم أوف أندايينغ',
          'توتم',
          'Totem of Undying',
        ],
        choicesAr: ['التفاحة الذهبية', 'تميمة الخلود', 'قلب البحر', 'نجمة النذر'],
        hintsAr: [
          'تُفعَّل تلقائياً لحظة تلقي ضربة قاتلة وتمنح اللاعب تجديداً ومقاومة للنار.',
          'يحصل عليها اللاعبون غالباً من قصور الغابات (Woodland Mansions) أو غارات القرى.',
        ],
        source: 'Mojang / Minecraft',
      },
      {
        slug: 'minecraft-piglin-gold-peace',
        difficulty: 400,
        mode: 'direct',
        promptAr:
          'ما المعدن الذي يكفي ارتداء قطعة درع واحدة منه على الأقل لمنع مخلوقات «البيغلين» (Piglins) العادية من مهاجمتك في عالم النذر؟',
        answerAr: 'الذهب',
        acceptedAnswers: ['الذهب', 'ذهب', 'الدرع الذهبي', 'Gold'],
        choicesAr: ['الحديد', 'النحاس', 'الذهب', 'الألماس'],
        hintsAr: [
          'تُقبل هذه المخلوقات على مقايضة سبائكه مقابل عناصر مفيدة مثل لآلئ الإندر والجرعات.',
          'يميل لونه إلى الأصفر اللامع وتُعد أدواته سريعة لكنها قليلة المتانة.',
        ],
        source: 'Mojang / Minecraft Nether Update',
      },
      {
        slug: 'minecraft-redstone-signal-length',
        difficulty: 400,
        mode: 'closest_wins',
        promptAr:
          'كم أقصى مسافة بالكتل يمكن لإشارة «الريدستون» (Redstone) أن تنتقل عبر مسحوق الريدستون قبل أن تضعف تماماً وتحتاج إلى مكرّر (Repeater)؟',
        answerAr: '15',
        acceptedAnswers: ['15', '١٥', '15 كتلة', 'خمس عشرة', 'خمسة عشر'],
        choicesAr: ['10', '20', '32', '15'],
        numericAnswer: 15,
        numericUnitAr: 'كتلة',
        hintsAr: [
          'تتناقص قوة الإشارة بمقدار درجة واحدة عند كل كتلة تقطعها حتى تصل إلى الصفر.',
          'هو الرقم نفسه المطلوب لعدد أرفف الكتب حول طاولة التطوير لبلوغ أعلى مستوى.',
        ],
        source: 'Mojang / Minecraft Redstone Guide',
      },
      {
        slug: 'minecraft-eye-of-ender-stronghold',
        difficulty: 400,
        mode: 'direct',
        promptAr:
          'ما العنصر الذي يُصنع بدمج «لؤلؤة الإندر» مع «مسحوق البليز» ويُستخدم لتحديد موقع المعقل (Stronghold) وتفعيل بوابة النهاية؟',
        answerAr: 'عين الإندر',
        acceptedAnswers: ['عين الإندر', 'عين الاندر', 'آي أوف إندر', 'Eye of Ender'],
        choicesAr: ['عين الإندر', 'بلورة النهاية', 'نجمة النذر', 'كرة الصهارة'],
        hintsAr: [
          'عند رميها في الهواء تطير لمسافة قصيرة نحو موقع البوابة ثم تسقط أو تتحطم.',
          'يحتاج إطار بوابة البُعد الأخير إلى ما يصل إلى 12 قطعة منها لفتحه.',
        ],
        source: 'Mojang / Minecraft Official Wiki',
      },
      {
        slug: 'minecraft-warden-deep-dark',
        difficulty: 400,
        mode: 'hint_ladder',
        promptAr:
          'ما اسم الوحش الأعمى فائق القوة الذي يظهر في بيئة «الظلام العميق» (Deep Dark) ويعتمد على الاهتزازات الصوتية وحاسة الشمّ لتتبع اللاعب؟',
        answerAr: 'الواردِن',
        acceptedAnswers: ['الواردِن', 'الواردن', 'واردن', 'Warden'],
        choicesAr: ['الرافجر', 'الواردِن', 'الإيفوكر', 'البريز'],
        hintsAr: [
          'ينبثق من الأرض بعد تفعيل «مستشعرات وصارخات السكولك» (Sculk Shriekers) عدة مرات.',
          'يمكن تشتيته برمي كرات الثلج أو السهام بعيداً والمشي فوق الصوف لكتم خطواتك.',
        ],
        source: 'Mojang / Minecraft 1.19 The Wild Update',
      },
      {
        slug: 'minecraft-shulker-box-storage',
        difficulty: 400,
        mode: 'multiple_choice',
        promptAr:
          'ما الميزة الفريدة التي يتمتع بها «صندوق الشلكر» (Shulker Box) مقارنةً بالصندوق الخشبي العادي عند تكسيره والتقاطه؟',
        answerAr: 'يحتفظ بمحتوياته داخله',
        acceptedAnswers: [
          'يحتفظ بمحتوياته داخله',
          'يحفظ الأغراض داخله',
          'يبقي محتوياته داخله',
          'Retains its items',
        ],
        choicesAr: [
          'يضاعف عدد العناصر المخزنة',
          'يحتوي على 54 خانة تخزين',
          'يحتفظ بمحتوياته داخله',
          'يفتح تلقائياً عن بُعد',
        ],
        hintsAr: [
          'يجعله هذا أشبه بحقيبة ظهر متنقلة يمكن تلوينها بجميع الأصباغ وحملها داخل المخزون.',
          'بخلاف الصناديق التقليدية، لا تتناثر الأغراض على الأرض عند كسره بالفأس.',
        ],
        source: 'Mojang / Minecraft Official Wiki',
      },
      {
        slug: 'minecraft-enchanting-max-bookshelves',
        difficulty: 400,
        mode: 'multiple_choice',
        promptAr:
          'كم عدد أرفف الكتب (Bookshelves) اللازم وضعها حول طاولة التطوير (Enchanting Table) للوصول إلى أقصى مستوى تطوير وهو المستوى 30؟',
        answerAr: '15 رفاً',
        acceptedAnswers: ['15 رفاً', '15', '١٥', '15 رف', 'خمسة عشر رفاً'],
        choicesAr: ['10 أرفف', '12 رفاً', '20 رفاً', '15 رفاً'],
        hintsAr: [
          'يجب ترك فراغ هوائي بمقدار كتلة واحدة بين الطاولة وهذه الأرفف دون أي عوائق.',
          'يمثّل نصف الرقم 30 بالضبط، حيث يضيف كل رف مستويين إلى الحد الأقصى.',
        ],
        source: 'Mojang / Minecraft Enchanting Mechanics',
      },
      // --- 600 (10) ---
      {
        slug: 'minecraft-nether-overworld-ratio',
        difficulty: 600,
        mode: 'multiple_choice',
        promptAr:
          'عند السفر عبر البوابات بين العالمين، كم كتلة في العالم العلوي (Overworld) تعادلها كل كتلة واحدة يقطعها اللاعب أفقياً داخل عالم «النذر» (The Nether)؟',
        answerAr: '8 كتل',
        acceptedAnswers: ['8 كتل', '8', '٨', 'ثماني كتل', 'ثمانية'],
        choicesAr: ['8 كتل', '4 كتل', '10 كتل', '16 كتلة'],
        hintsAr: [
          'يستغل اللاعبون هذه النسبة لبناء شبكات أنفاق جليدية تختصر المسافات الشاسعة.',
          'السير لمسافة 100 كتلة في البُعد الناري يساوي السير لمسافة 800 كتلة في العالم العادي.',
        ],
        source: 'Mojang / Minecraft Coordinate Mechanics',
      },
      {
        slug: 'minecraft-mending-enchantment',
        difficulty: 600,
        mode: 'direct',
        promptAr:
          'ما اسم التطوير الكنزي (Treasure Enchantment) الشهير الذي يُصلح متانة الأدوات والدروع تلقائياً باستخدام نقاط الخبرة (XP) التي يجمعها اللاعب؟',
        answerAr: 'ميندينغ (الإصلاح)',
        acceptedAnswers: ['ميندينغ (الإصلاح)', 'ميندينغ', 'ميندنج', 'الإصلاح', 'Mending'],
        choicesAr: [
          'أنبريكنغ (عدم الكسر)',
          'ميندينغ (الإصلاح)',
          'فورتشن (الحظ)',
          'سيلك تاتش (اللمسة الحريرية)',
        ],
        hintsAr: [
          'لا يمكن الحصول عليه مباشرة من طاولة التطوير، بل عبر المقايضة مع القروي أمين المكتبة أو الصيد والكنوز.',
          'يتعارض في القوس مع تطوير «اللانهاية» (Infinity)، ولا يمكن الجمع بينهما في قوس واحد.',
        ],
        source: 'Mojang / Minecraft Official Wiki',
      },
      {
        slug: 'minecraft-charged-creeper-lightning',
        difficulty: 600,
        mode: 'direct',
        promptAr:
          'ماذا يحدث لـ«الكريبر» في ماينكرافت عندما تصيبه صاعقة برق على مسافة قريبة؟',
        answerAr: 'يتحول إلى كريبر مشحون',
        acceptedAnswers: [
          'يتحول إلى كريبر مشحون',
          'كريبر مشحون',
          'يصبح مشحوناً',
          'Charged Creeper',
        ],
        choicesAr: [
          'يموت فوراً ويسقط ألماساً',
          'يتحول إلى إندرمان سريع',
          'يتحول إلى كريبر مشحون',
          'يتجمد في مكانه دون انفجار',
        ],
        hintsAr: [
          'تحيط بجسده هالة كهربائية زرقاء لامعة وتصبح قوة انفجاره مضاعفة تقريباً.',
          'يُعد الوسيلة الأساسية للحصول على رؤوس الوحوش (Mob Heads) مثل رأس الزومبي والهيكل العظمي.',
        ],
        source: 'Mojang / Minecraft Official Wiki',
      },
      {
        slug: 'minecraft-mooshroom-biome',
        difficulty: 600,
        mode: 'hint_ladder',
        promptAr:
          'ما اسم البيئة الجزرية النادرة جداً في ماينكرافت التي لا تتولد فيها الوحوش المعادية ليلاً على سطحها وتعيش فيها أبقار «موشروم» (Mooshrooms) الحمراء؟',
        answerAr: 'حقول الفطر',
        acceptedAnswers: ['حقول الفطر', 'جزيرة الفطر', 'Mushroom Fields', 'Mushroom Island'],
        choicesAr: ['الغابة الداكنة', 'القمم الجليدية', 'مستنقع المانغروف', 'حقول الفطر'],
        hintsAr: [
          'تغطي تربتها كتلة «الميسيليوم» (Mycelium) الرمادية الأرجوانية وسط المحيطات الواسعة.',
          'يمكن حلب أبقارها بوعاء خشبي للحصول على حساء دافئ لا ينفد.',
        ],
        source: 'Mojang / Minecraft Biomes Reference',
      },
      {
        slug: 'minecraft-beacon-nether-star',
        difficulty: 600,
        mode: 'direct',
        promptAr:
          'ما العنصر النادر الذي يسقطه زعيم «الويذر» بعد هزيمته ويُستخدم مع الزجاج والأوبسيديان لصناعة «المنارة» (Beacon)؟',
        answerAr: 'نجمة النذر',
        acceptedAnswers: ['نجمة النذر', 'نيذر ستار', 'نذر ستار', 'Nether Star'],
        choicesAr: ['نجمة النذر', 'قلب البحر', 'بيضة التنين', 'شظية الإيكو'],
        hintsAr: [
          'عنصر أبيض متلألئ لا يتأثر بالانفجارات عند سقوطه على الأرض.',
          'يوضع في وسط شبكة الصناعة لمنح اللاعب تأثيرات دائمة مثل السرعة والتعدين السريع (Haste).',
        ],
        source: 'Mojang / Minecraft Official Wiki',
      },
      {
        slug: 'minecraft-piston-push-limit',
        difficulty: 600,
        mode: 'multiple_choice',
        promptAr:
          'في آليات «الريدستون»، ما الحد الأقصى لعدد الكتل التي يستطيع «المكبس» (Piston) دفعها في خط مستقيم دفعةً واحدة؟',
        answerAr: '12 كتلة',
        acceptedAnswers: ['12 كتلة', '12', '١٢', 'اثنتا عشرة كتلة', 'اثنا عشر'],
        choicesAr: ['8 كتل', '12 كتلة', '15 كتلة', '16 كتلة'],
        hintsAr: [
          'إذا تجاوز عدد الكتل أمامه هذا الحد فلن يتحرك ذراع المكبس أبداً.',
          'يساوي العدد نفسه لشهور السنة الميلادية ويُستخدم في حساب تصميم المزارع التلقائية.',
        ],
        source: 'Mojang / Minecraft Redstone Mechanics',
      },
      {
        slug: 'minecraft-silk-touch-enchantment',
        difficulty: 600,
        mode: 'direct',
        promptAr:
          'ما اسم التطوير الذي يسمح للاعب باستخراج كتل حساسة مثل الزجاج والجليد وخامات المعادن كما هي دون تكسيرها أو تفتيتها؟',
        answerAr: 'سيلك تاتش (اللمسة الحريرية)',
        acceptedAnswers: [
          'سيلك تاتش (اللمسة الحريرية)',
          'اللمسة الحريرية',
          'سيلك تاتش',
          'Silk Touch',
        ],
        choicesAr: [
          'فورتشن (الحظ)',
          'إفيشنسي (الكفاءة)',
          'سيلك تاتش (اللمسة الحريرية)',
          'لوتينغ (الغنائم)',
        ],
        hintsAr: [
          'لا يمكن الجمع بينه وبين تطوير «الحظ» (Fortune) على نفس الفأس.',
          'يُعد ضرورياً لنقل خلايا النحل المليئة بالنحل أو التقاط كتل العشب الأخضر مباشرة.',
        ],
        source: 'Mojang / Minecraft Official Wiki',
      },
      {
        slug: 'minecraft-trial-chambers-mace',
        difficulty: 600,
        mode: 'multiple_choice',
        promptAr:
          'في تحديث «Tricky Trials» (الإصدار 1.21 عام 2024)، ما السلاح الجديد الذي يزداد ضرره كلما سقط اللاعب من ارتفاع أعلى قبل ضرب الخصم؟',
        answerAr: 'الصولجان (Mace)',
        acceptedAnswers: ['الصولجان (Mace)', 'الصولجان', 'الميس', 'ميس', 'Mace'],
        choicesAr: [
          'الرمح الثلاثي (Trident)',
          'القوس المستعرض (Crossbow)',
          'فأس النذرايت (Netherite Axe)',
          'الصولجان (Mace)',
        ],
        hintsAr: [
          'يُصنع من دمج «النواة الثقيلة» (Heavy Core) مع «عصا البريز» (Breeze Rod) من غرف التحدي.',
          'يلغي ضرر السقوط عن اللاعب إذا نجح في توجيه الضربة الساحقة بدقة للهدف.',
        ],
        source: 'Mojang / Minecraft 1.21 Tricky Trials',
      },
      {
        slug: 'minecraft-ghast-fireball-achievement',
        difficulty: 600,
        mode: 'hint_ladder',
        promptAr:
          'أي مخلوق أبيض ضخم وطائر في عالم «النذر» يطلق كرات نارية يمكن للاعب ضربها وإعادتها إليه لإنجاز تحدي «الرد إلى المرسل»؟',
        answerAr: 'الغاست',
        acceptedAnswers: ['الغاست', 'غاست', 'جاست', 'الجاست', 'Ghast'],
        choicesAr: ['الغاست', 'البليز', 'الفانتوم', 'الفيكس'],
        hintsAr: [
          'يشبه قنديل بحر مكعب الشكل ذا مجسات متدلية ويُصدر أصواتاً حزينة في سماء النذر.',
          'عند هزيمته قد يُسقط «دمعة» نادرة تُستخدم في تحضير جرعة التجديد وإعادة استدعاء التنين.',
        ],
        source: 'Mojang / Minecraft Official Wiki',
      },
      {
        slug: 'minecraft-comparator-redstone',
        difficulty: 600,
        mode: 'multiple_choice',
        promptAr:
          'أي مكوّن في «الريدستون» يُستخدم لقياس مستوى امتلاء الصناديق والأفران أو لمقارنة وطرح قوة إشارتين كهربائيتين؟',
        answerAr: 'المقارِن (Comparator)',
        acceptedAnswers: [
          'المقارِن (Comparator)',
          'المقارن',
          'كومباراتور',
          'Redstone Comparator',
          'Comparator',
        ],
        choicesAr: [
          'المكرّر (Repeater)',
          'المقارِن (Comparator)',
          'المراقب (Observer)',
          'القمع (Hopper)',
        ],
        hintsAr: [
          'يحتوي على ثلاث شعلات ريدستون صغيرة ويُستخدم في بناء أنظمة فرز الصناديق التلقائية.',
          'يُصنع من ثلاث شعلات ريدستون وقطعة كوارتز نذري وثلاث كتل حجرية.',
        ],
        source: 'Mojang / Minecraft Redstone Guide',
      },
    ],
  },

  // =========================================================================
  // 2. فورتنايت (fortnite) — 30 questions (10x200, 10x400, 10x600)
  // =========================================================================
  {
    schemaVersion: 1,
    category: {
      id: 'fortnite',
      groupId: 'gaming',
      groupTitleAr: 'ألعاب فيديو',
      titleAr: 'فورتنايت',
      descriptionAr: 'المواسم والمناطق الشهيرة والأسلحة وآليات البناء والأحداث',
      icon: 'Rocket',
      accentColor: '#3B82F6',
    },
    questions: [
      // --- 200 (10) ---
      {
        slug: 'fortnite-lobby-players-count',
        difficulty: 200,
        mode: 'closest_wins',
        promptAr:
          'كم يبلغ العدد القياسي للاعبين الذين ينطلقون معاً في مباراة «باتل رويال» (Battle Royale) عادية في فورتنايت؟',
        answerAr: '100',
        acceptedAnswers: ['100', '١٠٠', '100 لاعب', 'مئة', 'مائة'],
        choicesAr: ['60', '80', '100', '150'],
        numericAnswer: 100,
        numericUnitAr: 'لاعب',
        hintsAr: [
          'هو الرقم الكلاسيكي لمعظم ألعاب الباتل رويال ويساوي عدد السنتيمترات في المتر الواحد.',
          'يبدأ الجميع على جزيرة الانتظار ثم يقفزون نحو الجزيرة الرئيسية حتى يبقى فائز واحد.',
        ],
        source: 'Epic Games / Fortnite',
      },
      {
        slug: 'fortnite-battle-bus',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'ما اسم المركبة الزرقاء الطائرة المعلّقة بمنطاد التي يقفز منها اللاعبون إلى الجزيرة في بداية كل مباراة بفورتنايت؟',
        answerAr: 'حافلة المعركة (Battle Bus)',
        acceptedAnswers: [
          'حافلة المعركة (Battle Bus)',
          'حافلة المعركة',
          'باص المعركة',
          'الباتل باس',
          'Battle Bus',
        ],
        choicesAr: [
          'طائرة الشحن (Cargo Plane)',
          'السفينة السماوية (Sky Ship)',
          'القطار الطائر (Air Train)',
          'حافلة المعركة (Battle Bus)',
        ],
        hintsAr: [
          'تعبر الجزيرة في مسار مستقيم مختلف في كل مباراة قبل أن ينطلق اللاعبون بمظلاتهم.',
          'يمكن للاعبين توجيه الشكر لسائقها بضغطة زر قبل القفز منها.',
        ],
        source: 'Epic Games / Fortnite',
      },
      {
        slug: 'fortnite-vbucks-currency',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'ما اسم العملة الافتراضية الرسمية داخل لعبة فورتنايت المستخدمة لشراء الأزياء وتذكرة المعركة (Battle Pass)؟',
        answerAr: 'في-باكس (V-Bucks)',
        acceptedAnswers: ['في-باكس (V-Bucks)', 'في باكس', 'فيباكس', 'V-Bucks', 'VBucks'],
        choicesAr: [
          'في-باكس (V-Bucks)',
          'روبوكس (Robux)',
          'فورت كوينز (FortCoins)',
          'سي-بي (CP)',
        ],
        hintsAr: [
          'يرمز الحرف الأول في اسمها إلى «فينديرتيك» (Vindertech) من قصة اللعبة الأصلية.',
          'تُكسب كميات منها مجاناً عند التقدم في مستويات تذكرة المعركة كل موسم.',
        ],
        source: 'Epic Games / Fortnite',
      },
      {
        slug: 'fortnite-storm-shrinking-circle',
        difficulty: 200,
        mode: 'multiple_choice',
        promptAr:
          'ما اسم الظاهرة البنفسجية المتقلصة التي تُجبر اللاعبين في فورتنايت على التجمع في منطقة آمنة أصغر فأصغر وتُلحق الضرر بمن يبقى خارجها؟',
        answerAr: 'العاصفة (The Storm)',
        acceptedAnswers: ['العاصفة (The Storm)', 'العاصفة', 'ستورم', 'الزون', 'The Storm', 'Storm'],
        choicesAr: [
          'الضباب السام (Toxic Fog)',
          'العاصفة (The Storm)',
          'الجدار الليزري (Laser Wall)',
          'الإعصار الأحمر (Red Cyclone)',
        ],
        hintsAr: [
          'يزداد مقدار الضرر الذي تُلحقه باللاعب في كل مرحلة متقدمة من المباراة.',
          'تظهر على الخريطة المصغّرة بلون بنفسجي يحيط بالدائرة البيضاء الآمنة.',
        ],
        source: 'Epic Games / Fortnite',
      },
      {
        slug: 'fortnite-building-materials-count',
        difficulty: 200,
        mode: 'multiple_choice',
        promptAr:
          'كم عدد أنواع مواد البناء الأساسية (الخشب، الطوب، المعدن) التي يجمعها اللاعب لبناء الجدران والمنحدرات في فورتنايت؟',
        answerAr: '3 مواد',
        acceptedAnswers: ['3 مواد', '3', '٣', 'ثلاث مواد', 'ثلاثة'],
        choicesAr: ['مادتان', '4 مواد', '3 مواد', '5 مواد'],
        hintsAr: [
          'تُجمع من تكسير الأشجار والصخور والسيارات المنتشرة في أرجاء الجزيرة.',
          'لكل منها سرعة بناء مختلفة وقدرة تحمّل مميزة ضد طلقات الخصوم.',
        ],
        source: 'Epic Games / Fortnite',
      },
      {
        slug: 'fortnite-victory-royale-phrase',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'ما العبارة الإنجليزية الشهيرة التي تتصدر الشاشة عند تحقيق المركز الأول والفوز بمباراة فورتنايت باتل رويال؟',
        answerAr: 'Victory Royale',
        acceptedAnswers: ['Victory Royale', 'فيكتوري رويال', 'فكتوري رويال'],
        choicesAr: ['Chicken Dinner', 'Champion Squad', 'First Place', 'Victory Royale'],
        hintsAr: [
          'تتكوّن من كلمتين وتظهر داخل شريط أزرق وذهبي لامع فور إقصاء آخر منافس.',
          'يحصل الفائز معها في المواسم الحديثة على «تاج الفوز» الذهبي للمباراة التالية.',
        ],
        source: 'Epic Games / Fortnite',
      },
      {
        slug: 'fortnite-starting-harvest-tool',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'ما الأداة الأساسية التي يحملها كل لاعب منذ بداية المباراة في فورتنايت لتكسير الأشجار والمباني وجمع الموارد؟',
        answerAr: 'الفأس (Pickaxe)',
        acceptedAnswers: ['الفأس (Pickaxe)', 'الفأس', 'بيك أكس', 'بيكاكس', 'Pickaxe'],
        choicesAr: [
          'الفأس (Pickaxe)',
          'المنشار (Chainsaw)',
          'المجرفة (Shovel)',
          'المطرقة (Hammer)',
        ],
        hintsAr: [
          'تشغل الخانة الأولى دائماً في شريط المعدات ولا تستهلك أي ذخيرة.',
          'تصيب نقاط الضعف الدائرية الزرقاء على الجدران لتسريع جمع الموارد بمقدار الضعف.',
        ],
        source: 'Epic Games / Fortnite',
      },
      {
        slug: 'fortnite-mini-shield-cap',
        difficulty: 200,
        mode: 'multiple_choice',
        promptAr:
          'عند استخدام «جرعات الدرع الصغيرة» (Small Shield Potions) في فورتنايت، ما الحد الأقصى لنقاط الدرع الذي يمكن الوصول إليه بواسطتها وحدها؟',
        answerAr: '50 درعاً',
        acceptedAnswers: ['50 درعاً', '50', '٥٠', 'خمسون', '50 درع'],
        choicesAr: ['25 درعاً', '50 درعاً', '75 درعاً', '100 درع'],
        hintsAr: [
          'تمنح الجرعة الواحدة 25 نقطة فقط، لذلك يشرب اللاعبون اثنتين منها قبل استخدام الجرعة الكبيرة.',
          'يمثّل هذا الرقم نصف شريط الدرع الكامل للاعب.',
        ],
        source: 'Epic Games / Fortnite Mechanics',
      },
      {
        slug: 'fortnite-tilted-towers-poi',
        difficulty: 200,
        mode: 'hint_ladder',
        promptAr:
          'ما اسم المدينة الحضرية الشهيرة ذات الأبراج العالية في الفصل الأول من فورتنايت والتي كانت الوجهة الأكثر ازدحاماً عند الهبوط؟',
        answerAr: 'تيلتد تاورز (Tilted Towers)',
        acceptedAnswers: [
          'تيلتد تاورز (Tilted Towers)',
          'تيلتد تاورز',
          'تلتد تاورز',
          'Tilted Towers',
        ],
        choicesAr: [
          'بليزنت بارك (Pleasant Park)',
          'ريتيل رو (Retail Row)',
          'تيلتد تاورز (Tilted Towers)',
          'لوت ليك (Loot Lake)',
        ],
        hintsAr: [
          'أُضيفت في تحديث يناير 2018 واشتهرت ببرج الساعة ومبانيها المتعددة الطوابق.',
          'تعرّض أحد مبانيها الوسطى للتدمير وإعادة البناء مراراً خلال مواسم الفصل الأول.',
        ],
        source: 'Epic Games / Fortnite Chapter 1',
      },
      {
        slug: 'fortnite-max-health-shield',
        difficulty: 200,
        mode: 'multiple_choice',
        promptAr:
          'في الوضع القياسي (البناء) بفورتنايت، كم يبلغ المجموع الكامل لنقاط الصحة (100) مع نقاط الدرع الكاملة (100) للاعب الواحد؟',
        answerAr: '200 نقطة',
        acceptedAnswers: ['200 نقطة', '200', '٢٠٠', 'مئتان', 'مائتان'],
        choicesAr: ['150 نقطة', '250 نقطة', '300 نقطة', '200 نقطة'],
        hintsAr: [
          'يظهر الشريط الأخضر للصحة بحد أقصى 100، وفوقه الشريط الأزرق بالحد نفسه.',
          'يزيد هذا المجموع بـ 50 نقطة إضافية فقط عند اللعب في طور «بلا بناء» (Zero Build).',
        ],
        source: 'Epic Games / Fortnite',
      },
      // --- 400 (10) ---
      {
        slug: 'fortnite-rarities-legendary-color',
        difficulty: 400,
        mode: 'multiple_choice',
        promptAr:
          'في نظام ندرة الأسلحة الكلاسيكي بفورتنايت، أي لون يمثّل فئة الأسلحة «الأسطورية» (Legendary) التي تعلو مباشرة الفئة الملحمية البنفسجية (Epic)؟',
        answerAr: 'البرتقالي',
        acceptedAnswers: ['البرتقالي', 'برتقالي', 'الذهبي', 'Orange', 'Gold'],
        choicesAr: ['البرتقالي', 'الأزرق', 'الأخضر', 'الرمادي'],
        hintsAr: [
          'يتدرج نظام الندرة الأساسي من الرمادي ثم الأخضر ثم الأزرق ثم البنفسجي وصولاً إلى هذا اللون.',
          'تشتهر بندقية SCAR الهجومية بهذا اللون وتُعد من أكثر الأسلحة المحبوبة في تاريخ اللعبة.',
        ],
        source: 'Epic Games / Fortnite',
      },
      {
        slug: 'fortnite-zero-build-overshield',
        difficulty: 400,
        mode: 'direct',
        promptAr:
          'في طور «بلا بناء» (Zero Build) الذي أُضيف رسمياً عام 2022، كم تبلغ قيمة «الدرع الإضافي المتجدد» (Overshield) الذي يحصل عليه اللاعب لتعويض غياب البناء؟',
        answerAr: '50 نقطة',
        acceptedAnswers: ['50 نقطة', '50', '٥٠', 'خمسون نقطة', 'خمسون'],
        choicesAr: ['25 نقطة', '50 نقطة', '75 نقطة', '100 نقطة'],
        hintsAr: [
          'يمتص هذا الدرع الإضافي الضرر أولاً قبل الدرع الأزرق، ويعيد شحن نفسه تلقائياً بعد لحظات دون تلقي ضرر.',
          'يعادل تماماً الحد الأقصى للدرع الذي تمنحه جرعتا الدرع الصغيرتان معاً.',
        ],
        source: 'Epic Games / Fortnite Zero Build',
      },
      {
        slug: 'fortnite-reboot-van-revive',
        difficulty: 400,
        mode: 'direct',
        promptAr:
          'ما اسم المركبة الزرقاء المنتشرة في المدن والمواقع بفورتنايت والتي تتيح إعادة زملائك المستبعدين للمباراة بعد التقاط بطاقتهم؟',
        answerAr: 'شاحنة الإحياء (Reboot Van)',
        acceptedAnswers: [
          'شاحنة الإحياء (Reboot Van)',
          'شاحنة الإحياء',
          'ريبوت فان',
          'فان الإحياء',
          'Reboot Van',
        ],
        choicesAr: [
          'محطة الإسعاف (Med Station)',
          'بوابة العودة (Return Portal)',
          'شاحنة الإحياء (Reboot Van)',
          'حافلة الإنقاذ (Rescue Bus)',
        ],
        hintsAr: [
          'تُصدر ضوءاً ساطعاً وصوتاً مسموعاً للخصوم القريبين عند تفعيلها لمدة عشر ثوانٍ.',
          'أُضيفت لأول مرة في الفصل الأول الموسم الثامن لتمنح الفرق فرصة ثانية للعودة.',
        ],
        source: 'Epic Games / Fortnite',
      },
      {
        slug: 'fortnite-chug-jug-effect',
        difficulty: 400,
        mode: 'hint_ladder',
        promptAr:
          'ما اسم العنصر العلاجي الأسطوري الكلاسيكي في فورتنايت الذي يستغرق 15 ثانية لاستخدامه ويعيد الصحة والدرع معاً إلى 100% بالكامل؟',
        answerAr: 'تشاغ جاغ (Chug Jug)',
        acceptedAnswers: ['تشاغ جاغ (Chug Jug)', 'تشاغ جاغ', 'شق جق', 'Chug Jug'],
        choicesAr: [
          'عصير السلايرب (Slurp Juice)',
          'حقيبة الإسعاف (Medkit)',
          'الضمادات (Bandages)',
          'تشاغ جاغ (Chug Jug)',
        ],
        hintsAr: [
          'يظهر على هيئة برميل معدني صغير مملوء بسائل أزرق متوهج.',
          'يتطلب وقوف اللاعب ثابتاً طوال مدة الاستخدام دون مقاطعة، وإلا أُلغي مفعوله.',
        ],
        source: 'Epic Games / Fortnite Chapter 1',
      },
      {
        slug: 'fortnite-save-the-world-original',
        difficulty: 400,
        mode: 'multiple_choice',
        promptAr:
          'قبل إطلاق طور «باتل رويال» المجاني في سبتمبر 2017، ما اسم الطور التعاوني الأصلي ضد الوحوش (PvE) الذي صدرت به فورتنايت في يوليو 2017؟',
        answerAr: 'إنقاذ العالم (Save the World)',
        acceptedAnswers: [
          'إنقاذ العالم (Save the World)',
          'إنقاذ العالم',
          'سيف ذا وورلد',
          'Save the World',
        ],
        choicesAr: [
          'إنقاذ العالم (Save the World)',
          'الدفاع عن الحصن (Defend the Fort)',
          'البقاء الأخير (Last Stand)',
          'هجوم العاصفة (Storm Assault)',
        ],
        hintsAr: [
          'يتعاون فيه حتى 4 لاعبين لبناء التحصينات والفخاخ ومواجهة موجات مخلوقات «الهاسكس» (Husks).',
          'منه استُعيرت آليات البناء والأدوات واللاما التي انتقلت لاحقاً لطور الباتل رويال.',
        ],
        source: 'Epic Games / Fortnite History',
      },
      {
        slug: 'fortnite-pleasant-park-poi',
        difficulty: 400,
        mode: 'direct',
        promptAr:
          'ما اسم الحي السكني الكلاسيكي الشهير في فورتنايت الذي يتميز بمنازله المرتبة حول ملعب كرة قدم وحديقة خضراء في المنتصف؟',
        answerAr: 'بليزنت بارك (Pleasant Park)',
        acceptedAnswers: [
          'بليزنت بارك (Pleasant Park)',
          'بليزنت بارك',
          'بليزانت بارك',
          'Pleasant Park',
        ],
        choicesAr: [
          'سالتي سبرينغز (Salty Springs)',
          'بليزنت بارك (Pleasant Park)',
          'فاتال فيلدز (Fatal Fields)',
          'غريسي غروف (Greasy Grove)',
        ],
        hintsAr: [
          'يُعد من المواقع القليلة التي صمدت طوال الفصل الأول وعادت في الفصل الثاني وموسم Fortnite OG.',
          'تتوسطه ساحة خضراء محاطة بشوارع منظمة ومنازل ذات قبو ومرائب سيارات.',
        ],
        source: 'Epic Games / Fortnite',
      },
      {
        slug: 'fortnite-supply-llama-loot',
        difficulty: 400,
        mode: 'direct',
        promptAr:
          'ما الحيوان الملوّن الشهير المصمم على هيئة «بنياتا» والذي يظهر عشوائياً في خريطة فورتنايت ويحوي ذخائر وموارد علاجية وفيرة؟',
        answerAr: 'اللاما (Supply Llama)',
        acceptedAnswers: [
          'اللاما (Supply Llama)',
          'اللاما',
          'لاما',
          'لوت لاما',
          'Supply Llama',
          'Loot Llama',
          'Llama',
        ],
        choicesAr: [
          'الدب (Supply Bear)',
          'الجمل (Supply Camel)',
          'اللاما (Supply Llama)',
          'الحصان (Supply Horse)',
        ],
        hintsAr: [
          'يتميز بلونه البنفسجي والأزرق اللامع وأصبح أحد أبرز الرموز التسويقية للعبة.',
          'في بعض الفصول اللاحقة أصبح يهرب ويركض بعيداً عن اللاعب عند الاقتراب منه.',
        ],
        source: 'Epic Games / Fortnite',
      },
      {
        slug: 'fortnite-building-metal-strongest',
        difficulty: 400,
        mode: 'multiple_choice',
        promptAr:
          'أي مادة من مواد البناء الثلاث في فورتنايت تمتلك أعلى قدرة تحمّل (500 نقطة صحة للجدار) بعد اكتمال بنائها رغم أنها الأبطأ في الوصول لقوتها الكاملة؟',
        answerAr: 'المعدن (Metal)',
        acceptedAnswers: ['المعدن (Metal)', 'المعدن', 'معدن', 'الحديد', 'Metal'],
        choicesAr: [
          'الخشب (Wood)',
          'الطوب (Brick)',
          'الخرسانة (Concrete)',
          'المعدن (Metal)',
        ],
        hintsAr: [
          'يُجمع بشكل أساسي من تكسير السيارات والحاويات والأسوار الصناعية.',
          'يعتمد عليه المحترفون بكثرة في الدوائر الأخيرة لبناء صناديق دفاعية متينة.',
        ],
        source: 'Epic Games / Fortnite Building Mechanics',
      },
      {
        slug: 'fortnite-battle-royale-release-year',
        difficulty: 400,
        mode: 'closest_wins',
        promptAr:
          'في أي عام أطلقت شركة «إيبك غيمز» طور «فورتنايت باتل رويال» (Fortnite Battle Royale) المجاني لأول مرة؟',
        answerAr: '2017',
        acceptedAnswers: ['2017', '٢٠١٧', 'عام 2017'],
        choicesAr: ['2017', '2015', '2016', '2018'],
        numericAnswer: 2017,
        numericUnitAr: 'عام',
        hintsAr: [
          'صدر الطور المجاني في شهر سبتمبر، بعد شهرين فقط من الإطلاق المبكر لطور «إنقاذ العالم».',
          'تزامن العام نفسه مع إطلاق جهاز نينتندو سويتش وانتشار ألعاب الباتل رويال عالمياً.',
        ],
        source: 'Epic Games / Fortnite Release History',
      },
      {
        slug: 'fortnite-squads-team-size',
        difficulty: 400,
        mode: 'multiple_choice',
        promptAr:
          'كم يبلغ الحد الأقصى لعدد اللاعبين في الفريق الواحد ضمن طور «الفرق» (Squads) القياسي في فورتنايت؟',
        answerAr: '4 لاعبين',
        acceptedAnswers: ['4 لاعبين', '4', '٤', 'أربعة لاعبين', 'أربعة'],
        choicesAr: ['لاعبان', '4 لاعبين', '3 لاعبين', '6 لاعبين'],
        hintsAr: [
          'يأتي بعد أطوار الفردي (Solo) والثنائي (Duos) والثلاثي (Trios).',
          'يمكن للفريق الكامل أن يشكل 25 فريقاً بالضبط في مباراة من 100 لاعب.',
        ],
        source: 'Epic Games / Fortnite',
      },
      // --- 600 (10) ---
      {
        slug: 'fortnite-black-hole-event',
        difficulty: 600,
        mode: 'hint_ladder',
        promptAr:
          'في أكتوبر 2019، ما الحدث الحي الشهير الذي ابتلع جزيرة الفصل الأول من فورتنايت وأوقف اللعبة تماماً لنحو يومين قبل إطلاق الفصل الثاني؟',
        answerAr: 'الثقب الأسود (The Black Hole)',
        acceptedAnswers: [
          'الثقب الأسود (The Black Hole)',
          'الثقب الأسود',
          'بلاك هول',
          'The Black Hole',
          'Black Hole',
          'The End',
        ],
        choicesAr: [
          'انفجار البركان (The Volcano)',
          'سقوط النيزك (The Meteor)',
          'الثقب الأسود (The Black Hole)',
          'عاصفة الجليد (The Ice Storm)',
        ],
        hintsAr: [
          'شاهد الملايين شاشة مظلمة يتوسطها دوامة زرقاء صامتة على البث المباشر لساعات طويلة.',
          'أُعيدت اللعبة للعمل بعدها مباشرة بخريطة جديدة بالكامل حملت اسم الفصل الثاني (Chapter 2).',
        ],
        source: 'Epic Games / Fortnite Chapter 1 Finale',
      },
      {
        slug: 'fortnite-kevin-the-cube',
        difficulty: 600,
        mode: 'direct',
        promptAr:
          'ما الاسم الذي أطلقه مجتمع لاعبي فورتنايت واعتمدته «إيبك غيمز» لاحقاً على المكعب البنفسجي الغامض الذي ظهر في الموسم الخامس وتدحرج عبر الجزيرة؟',
        answerAr: 'كيفن (Kevin)',
        acceptedAnswers: ['كيفن (Kevin)', 'كيفن', 'كيفين', 'المكعب كيفن', 'Kevin', 'Kevin the Cube'],
        choicesAr: ['مايداس (Midas)', 'جونزي (Jonesy)', 'بيلي (Peely)', 'كيفن (Kevin)'],
        hintsAr: [
          'انبثق من صدع في السماء فوق الصحراء، وكان يطبع رموزاً غامضة على الأرض أينما توقف.',
          'انتهى به المطاف في بحيرة «لوت ليك» (Loot Lake) فحوّلها إلى سطح مرتدّ يقفز فوقه اللاعبون.',
        ],
        source: 'Epic Games / Fortnite Lore',
      },
      {
        slug: 'fortnite-uefn-meaning',
        difficulty: 600,
        mode: 'multiple_choice',
        promptAr:
          'ما الاسم الكامل لأداة التصميم المتقدمة «UEFN» التي أطلقتها إيبك غيمز عام 2023 لتمكين المطورين من بناء جزر وألعاب كاملة داخل فورتنايت؟',
        answerAr: 'Unreal Editor for Fortnite',
        acceptedAnswers: ['Unreal Editor for Fortnite', 'محرر أنريل لفورتنايت'],
        choicesAr: [
          'Unreal Editor for Fortnite',
          'Ultimate Engine for Fortnite',
          'Universal Esports for Fortnite',
          'Unified Environment for Fortnite',
        ],
        hintsAr: [
          'تستخدم لغة البرمجة الجديدة «Verse» وتربط محرك إيبك الشهير مباشرة بطور الإبداع (Creative).',
          'تبدأ الكلمة الأولى باسم محرك الألعاب الأشهر لدى الشركة وتليها كلمة تعني «محرّر».',
        ],
        source: 'Epic Games / UEFN Official Documentation',
      },
      {
        slug: 'fortnite-world-cup-bugha',
        difficulty: 600,
        mode: 'direct',
        promptAr:
          'من هو اللاعب الأمريكي الشاب الذي تُوّج بلقب البطولة الفردية في «كأس العالم لفورتنايت» (Fortnite World Cup) عام 2019 وفاز بجائزة 3 ملايين دولار؟',
        answerAr: 'بوغا (Bugha)',
        acceptedAnswers: ['بوغا (Bugha)', 'بوغا', 'كايل غيرسدورف', 'Bugha', 'Kyle Giersdorf'],
        choicesAr: [
          'نينجا (Ninja)',
          'بوغا (Bugha)',
          'تيفو (Tfue)',
          'مونغرال (Mongraal)',
        ],
        hintsAr: [
          'كان يبلغ من العمر 16 عاماً فقط عند فوزه في ملعب «آرثر آش» بمدينة نيويورك.',
          'أصدرت له إيبك غيمز لاحقاً زياً رسمياً خاصاً به داخل اللعبة يحمل كأس البطولة.',
        ],
        source: 'Epic Games / Fortnite World Cup 2019',
      },
      {
        slug: 'fortnite-jonesy-mascot',
        difficulty: 600,
        mode: 'hint_ladder',
        promptAr:
          'ما اسم الشخصية الافتراضية الأشهر في قصة فورتنايت والذي عمل سابقاً عميلاً لمنظمة «IO» وظهرت منه عشرات النسخ والأزياء عبر الفصول؟',
        answerAr: 'جونزي (Jonesy)',
        acceptedAnswers: ['جونزي (Jonesy)', 'جونزي', 'العميل جونز', 'Jonesy', 'Agent Jones'],
        choicesAr: [
          'راميريز (Ramirez)',
          'فاوندشن (The Foundation)',
          'جونزي (Jonesy)',
          'دريفت (Drift)',
        ],
        hintsAr: [
          'جندي أشقر الشعر كان من أوائل الوجوه الافتراضية (Default Skins) منذ عام 2017.',
          'أدى دوراً رئيسياً في محاولة تثبيت «نقطة الصفر» (Zero Point) خلال الفصل الثاني.',
        ],
        source: 'Epic Games / Fortnite Lore',
      },
      {
        slug: 'fortnite-midas-golden-touch',
        difficulty: 600,
        mode: 'direct',
        promptAr:
          'في الفصل الثاني الموسم الثاني (الجواسيس)، ما اسم زعيم منظمة «Ghost» الذي يتميز بقدرة تحويل أي سلاح يمسكه إلى ذهب خالص؟',
        answerAr: 'مايداس (Midas)',
        acceptedAnswers: ['مايداس (Midas)', 'مايداس', 'ميداس', 'Midas'],
        choicesAr: [
          'بروتوس (Brutus)',
          'ميوسكلز (Meowscles)',
          'سكاي (Skye)',
          'مايداس (Midas)',
        ],
        hintsAr: [
          'يُستوحى اسمه وقدرته من الملك الأسطوري القديم صاحب «اللمسة الذهبية».',
          'اتخذ من مبنى «الوكالة» (The Agency) وسط الخريطة مقراً له وكان يحمل رشاش Drum Gun أسطورياً.',
        ],
        source: 'Epic Games / Fortnite Chapter 2 Season 2',
      },
      {
        slug: 'fortnite-thank-bus-driver',
        difficulty: 600,
        mode: 'multiple_choice',
        promptAr:
          'ما الإجراء الطريف الشهير الذي أضافته إيبك غيمز استجابةً لطلب اللاعبين ويمكن تنفيذه بضغطة زر قبل القفز من حافلة المعركة؟',
        answerAr: 'شكر سائق الحافلة',
        acceptedAnswers: ['شكر سائق الحافلة', 'Thank the Bus Driver'],
        choicesAr: [
          'شكر سائق الحافلة',
          'قرع جرس الحافلة',
          'تغيير مسار الحافلة',
          'إطلاق الألعاب النارية داخل الحافلة',
        ],
        hintsAr: [
          'يظهر إشعار نصي باسم اللاعب في قائمة الإقصاءات أسفل يسار الشاشة فور تنفيذه.',
          'أصبح يظهر أحياناً ضمن المهام اليومية البسيطة لكسب نقاط الخبرة (XP).',
        ],
        source: 'Epic Games / Fortnite',
      },
      {
        slug: 'fortnite-og-nov-2023',
        difficulty: 600,
        mode: 'multiple_choice',
        promptAr:
          'في نوفمبر 2023، ما اسم الموسم الاستثنائي الذي أعاد خريطة الفصل الأول الكلاسيكية وسجّل رقماً قياسياً تاريخياً تجاوز 44 مليون لاعب في يوم واحد؟',
        answerAr: 'Fortnite OG',
        acceptedAnswers: ['Fortnite OG', 'فورتنايت أو جي', 'أو جي', 'OG'],
        choicesAr: [
          'Fortnite Classic',
          'Fortnite OG',
          'Fortnite Rewind',
          'Fortnite Retro',
        ],
        hintsAr: [
          'استمر لمدة شهر واحد واستعرض أسلحة ومواقع المواسم الكلاسيكية من الخامس حتى العاشر أسبوعاً بعد أسبوع.',
          'يرمز الحرفان في اسمه بالإنجليزية إلى «الأصلي» (Original).',
        ],
        source: 'Epic Games / Fortnite Official Announcement (Nov 2023)',
      },
      {
        slug: 'fortnite-peely-banana',
        difficulty: 600,
        mode: 'direct',
        promptAr:
          'ما اسم شخصية «الموزة» المرحة الشهيرة في فورتنايت التي ظهرت لأول مرة في تذكرة معركة الفصل الأول الموسم الثامن وأصبحت رمزاً محبوباً للعبة؟',
        answerAr: 'بيلي (Peely)',
        acceptedAnswers: ['بيلي (Peely)', 'بيلي', 'الموزة بيلي', 'Peely'],
        choicesAr: [
          'فيشستيك (Fishstick)',
          'ميوسكلز (Meowscles)',
          'بيلي (Peely)',
          'بوش رينجر (Bushranger)',
        ],
        hintsAr: [
          'يتغيّر لون قشرته تدريجياً خلال المباراة من الأخضر إلى الأصفر الناضج.',
          'ظهرت له عشرات النسخ مثل العميل السري والموزة الآلية والموزة المتجمدة.',
        ],
        source: 'Epic Games / Fortnite',
      },
      {
        slug: 'fortnite-pump-shotgun-weapon',
        difficulty: 600,
        mode: 'hint_ladder',
        promptAr:
          'ما اسم بندقية الصيد (Shotgun) الكلاسيكية الأيقونية في فورتنايت المعروفة بضررها الهائل عن قرب وبطء معدل إطلاقها بين كل طلقة وأخرى؟',
        answerAr: 'بامب شوتغن (Pump Shotgun)',
        acceptedAnswers: [
          'بامب شوتغن (Pump Shotgun)',
          'بامب شوتغن',
          'البامب',
          'بامب',
          'Pump Shotgun',
          'Pump',
        ],
        choicesAr: [
          'تاكتيكال شوتغن (Tactical Shotgun)',
          'كومبات شوتغن (Combat Shotgun)',
          'تشارج شوتغن (Charge Shotgun)',
          'بامب شوتغن (Pump Shotgun)',
        ],
        hintsAr: [
          'اشتُهرت في بدايات اللعبة باستراتيجية «الدبل» قبل أن توقف إيبك غيمز التبديل الفوري بين اثنتين منها.',
          'تُعد السلاح المفضّل في معارك البناء القريبة (Box Fights) لتوجيه طلقة واحدة حاسمة.',
        ],
        source: 'Epic Games / Fortnite Weapons Archive',
      },
    ],
  },

  // =========================================================================
  // 3. فيفا و EA FC (fifa-eafc) — 30 questions (10x200, 10x400, 10x600)
  // =========================================================================
  {
    schemaVersion: 1,
    category: {
      id: 'fifa-eafc',
      groupId: 'gaming',
      groupTitleAr: 'ألعاب فيديو',
      titleAr: 'فيفا و EA FC',
      descriptionAr: 'تاريخ السلسلة والتقييمات وأطوار اللعب والبطولات',
      icon: 'Trophy',
      accentColor: '#10B981',
    },
    questions: [
      // --- 200 (10) ---
      {
        slug: 'fifa-eafc-rebrand-first-title',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'ما الاسم الرسمي لأول إصدار من سلسلة كرة القدم الشهيرة لشركة EA Sports بعد انتهاء شراكتها مع الاتحاد الدولي «فيفا» عام 2023؟',
        answerAr: 'EA SPORTS FC 24',
        acceptedAnswers: ['EA SPORTS FC 24', 'EA FC 24', 'FC 24', 'إف سي 24'],
        choicesAr: ['EA SPORTS FC 24', 'EA SPORTS FC 23', 'EA Football 24', 'FIFA FC 24'],
        hintsAr: [
          'أُطلق في سبتمبر 2023 حاملاً شعار المثلث الجديد للسلسلة.',
          'احتفظ برقم الموسم الكروي 2023-2024 مع استبدال كلمة FIFA بحرفي FC.',
        ],
        source: 'EA Sports',
      },
      {
        slug: 'fifa-eafc-fut-abbreviation',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'إلى ماذا يرمز الاختصار الشهير «FUT» (أو UT حالياً) الذي يُعد الطور الأكثر شعبية لبناء فريق الأحلام عبر البطاقات في سلسلة فيفا و EA FC؟',
        answerAr: 'ألتيميت تيم (Ultimate Team)',
        acceptedAnswers: [
          'ألتيميت تيم (Ultimate Team)',
          'ألتيميت تيم',
          'الالتميت تيم',
          'Ultimate Team',
          'FIFA Ultimate Team',
        ],
        choicesAr: [
          'البطولة الموحدة (United Tournament)',
          'ألتيميت تيم (Ultimate Team)',
          'دوري الأصدقاء (Friends United Tour)',
          'التشكيلة الحرة (Free Union Team)',
        ],
        hintsAr: [
          'يجمع فيه اللاعب بطاقات نجوم من مختلف الدوريات ويشتريهم ويبيعهم عبر سوق الانتقالات.',
          'تعني كلمتاه الإنجليزيتان حرفياً «الفريق الأسمى» أو «الفريق المثالي».',
        ],
        source: 'EA Sports',
      },
      {
        slug: 'fifa-eafc-career-mode-roles',
        difficulty: 200,
        mode: 'multiple_choice',
        promptAr:
          'في طور «المهنة» (Career Mode) بسلسلة فيفا و EA FC، ما الدورَان الرئيسيان اللذان يمكن للاعب اختيار أحدهما لخوض المسيرة الكروية؟',
        answerAr: 'مدرب أو لاعب',
        acceptedAnswers: ['مدرب أو لاعب', 'مسيرة مدرب أو مسيرة لاعب', 'Manager or Player'],
        choicesAr: [
          'حكم أو معلق',
          'رئيس نادٍ أو كشاف',
          'مدرب أو لاعب',
          'وكيل أعمال أو محلل',
        ],
        hintsAr: [
          'في الدور الأول تدير الانتقالات والتكتيكات والميزانية، وفي الثاني تركز على تطوير مسيرة نجم واحد داخل الملعب.',
          'يتيح كلاهما قيادة الأندية للفوز بالدوريات والبطولات القارية عبر مواسم متتالية.',
        ],
        source: 'EA Sports',
      },
      {
        slug: 'fifa-eafc-fc24-cover-star',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'من هو المهاجم النرويجي نجم مانشستر سيتي الذي تصدّر الغلاف الرسمي للإصدار القياسي من لعبة «EA SPORTS FC 24»؟',
        answerAr: 'إيرلينغ هالاند',
        acceptedAnswers: ['إيرلينغ هالاند', 'إرلينغ هالاند', 'هالاند', 'Erling Haaland', 'Haaland'],
        choicesAr: ['كيليان مبابي', 'فينيسيوس جونيور', 'جود بيلينغهام', 'إيرلينغ هالاند'],
        hintsAr: [
          'تُوّج مع ناديه الإنجليزي بالثلاثية التاريخية في موسم 2022-2023 وحطم الرقم القياسي لأهداف البريميرليغ.',
          'ظهر على الغلاف وهو يحتفل بقميص مانشستر سيتي السماوي في دوري أبطال أوروبا.',
        ],
        source: 'EA Sports / EA SPORTS FC 24',
      },
      {
        slug: 'fifa-eafc-fc25-cover-star',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'من هو لاعب خط الوسط الإنجليزي نجم ريال مدريد الذي اختير ليتصدر الغلاف الرسمي للإصدار القياسي من لعبة «EA SPORTS FC 25»؟',
        answerAr: 'جود بيلينغهام',
        acceptedAnswers: ['جود بيلينغهام', 'بيلينغهام', 'بلينجهام', 'Jude Bellingham', 'Bellingham'],
        choicesAr: ['جود بيلينغهام', 'فيل فودين', 'بوكايو ساكا', 'لامين يامال'],
        hintsAr: [
          'أصبح أصغر نجم عالمي يتصدر غلاف السلسلة، وظهر بوقفته الاحتفالية الشهيرة فاتحاً ذراعيه.',
          'التُقطت صورة غلافه خلال مباراة الكلاسيكو ضد برشلونة على ملعب سانتياغو برنابيو عام 2024.',
        ],
        source: 'EA Sports / EA SPORTS FC 25',
      },
      {
        slug: 'fifa-eafc-icon-cards-meaning',
        difficulty: 200,
        mode: 'multiple_choice',
        promptAr:
          'في طور «ألتيميت تيم» (Ultimate Team)، ماذا تمثّل بطاقات «الأيقونات» (Icons) الشهيرة ذات اللون الأبيض والذهبي؟',
        answerAr: 'أساطير كرة القدم المعتزلين',
        acceptedAnswers: ['أساطير كرة القدم المعتزلين', 'الأساطير المعتزلين', 'الأساطير', 'Icons'],
        choicesAr: [
          'أفضل اللاعبين تحت 21 عاماً',
          'أساطير كرة القدم المعتزلين',
          'لاعبي الأسبوع المتألقين',
          'مدربي الأندية الأوروبية',
        ],
        hintsAr: [
          'تشمل أسماء تاريخية مثل بيليه وزين الدين زيدان ورونالدو البرازيلي ومالديني.',
          'تمنح ميزة ربط كيميائي قوية مع جميع الدوريات في تشكيلتك.',
        ],
        source: 'EA Sports / Ultimate Team',
      },
      {
        slug: 'fifa-eafc-skill-moves-max-stars',
        difficulty: 200,
        mode: 'closest_wins',
        promptAr:
          'ما الحد الأقصى لعدد النجوم في تقييم «المهارات» (Skill Moves) أو «القدم الضعيفة» (Weak Foot) للاعب الواحد في فيفا و EA FC؟',
        answerAr: '5',
        acceptedAnswers: ['5', '٥', '5 نجوم', 'خمس نجوم', 'خمسة'],
        choicesAr: ['3', '4', '5', '6'],
        numericAnswer: 5,
        numericUnitAr: 'نجوم',
        hintsAr: [
          'يتيح بلوغ هذا الحد تنفيذ أصعب الحركات الاستعراضية مثل «إيلاستيكو» (Elastico) و«راينبو فليك».',
          'يساوي عدد أصابع اليد الواحدة.',
        ],
        source: 'EA Sports',
      },
      {
        slug: 'fifa-eafc-toty-abbreviation',
        difficulty: 200,
        mode: 'multiple_choice',
        promptAr:
          'ما المقصود بالحدث السنوي الشهير «TOTY» في طور ألتيميت تيم الذي تصدر فيه بطاقات زرقاء بتقييمات عالية جداً في شهر يناير من كل عام؟',
        answerAr: 'فريق السنة (Team of the Year)',
        acceptedAnswers: [
          'فريق السنة (Team of the Year)',
          'فريق السنة',
          'تشكيلة العام',
          'Team of the Year',
        ],
        choicesAr: [
          'فريق الموسم (Team of the Season)',
          'فريق الأسبوع (Team of the Week)',
          'فريق البطولة (Team of the Tournament)',
          'فريق السنة (Team of the Year)',
        ],
        hintsAr: [
          'يُختار نجومه بتصويت جماهيري عالمي لأفضل 11 لاعباً خلال العام الميلادي المنصرم.',
          'تصل تقييمات أبرز بطاقاته عادةً إلى 96 و97 وأحياناً 98.',
        ],
        source: 'EA Sports / Ultimate Team',
      },
      {
        slug: 'fifa-eafc-pro-clubs-mode',
        difficulty: 200,
        mode: 'hint_ladder',
        promptAr:
          'ما اسم الطور الجماعي الشهير في فيفا و EA FC الذي يتحكم فيه كل لاعب بشخصيته الافتراضية الخاصة (Virtual Pro) ضمن فريق يصل إلى 11 ضد 11؟',
        answerAr: 'الأندية (Clubs / Pro Clubs)',
        acceptedAnswers: [
          'الأندية (Clubs / Pro Clubs)',
          'الأندية',
          'برو كلوبس',
          'برو كلوب',
          'Pro Clubs',
          'Clubs',
        ],
        choicesAr: [
          'الأندية (Clubs / Pro Clubs)',
          'المواسم التعاونية (Co-op Seasons)',
          'الركلة الافتتاحية (Kick Off)',
          'تحدي الدرافت (FUT Draft)',
        ],
        hintsAr: [
          'ينشئ فيه الأصدقاء نادياً مشتركاً بشعار وأطقم مخصصة ويتدرجون عبر الدرجات التنافسية.',
          'شهد في EA SPORTS FC 24 إضافة اللعب المشترك بين المنصات (Cross-Play) وبطولات تصفيات موسمية.',
        ],
        source: 'EA Sports',
      },
      {
        slug: 'fifa-eafc-finesse-shot',
        difficulty: 200,
        mode: 'multiple_choice',
        promptAr:
          'ما الاسم الشائع في ألعاب فيفا و EA FC للتسديدة المقوّسة الدقيقة بباطن القدم نحو الزاوية البعيدة (باستخدام زر R1 أو RB مع التسديد)؟',
        answerAr: 'تسديدة الفينيس (Finesse Shot)',
        acceptedAnswers: [
          'تسديدة الفينيس (Finesse Shot)',
          'تسديدة الفينيس',
          'الفينيس',
          'فينيس',
          'Finesse Shot',
        ],
        choicesAr: [
          'التسديدة الصاروخية (Power Shot)',
          'تسديدة الفينيس (Finesse Shot)',
          'التسديدة الساقطة (Chip Shot)',
          'التسديدة الأرضية (Low Driven)',
        ],
        hintsAr: [
          'تشتهر بفاعليتها الكبيرة من حافة منطقة الجزاء عند التسديد بالقدم المعاكسة لجهة الجناح.',
          'يمتلك نجوم مثل محمد صلاح وسون هيونغ مين أسلوب اللعب الذهبي الخاص بها.',
        ],
        source: 'EA Sports',
      },
      // --- 400 (10) ---
      {
        slug: 'fifa-eafc-fc25-rush-mode',
        difficulty: 400,
        mode: 'direct',
        promptAr:
          'ما اسم طور اللعب السريع الجديد بنظام 5 ضد 5 على ملعب مصغّر والذي أُضيف في «EA SPORTS FC 25» بدلاً من طور «فولتا» (VOLTA)؟',
        answerAr: 'راش (Rush)',
        acceptedAnswers: ['راش (Rush)', 'راش', 'Rush'],
        choicesAr: [
          'فولتا (VOLTA)',
          'ستريت (Street)',
          'راش (Rush)',
          'بليتز (Blitz)',
        ],
        hintsAr: [
          'يتحكم فيه 4 لاعبين بشخصياتهم مع حارس مرمى بالذكاء الاصطناعي وتستمر المباراة 7 دقائق متواصلة.',
          'يعتمد البطاقة الزرقاء بدلاً من الحمراء لإبعاد اللاعب المخالف لمدة دقيقة واحدة فقط.',
        ],
        source: 'EA Sports / EA SPORTS FC 25',
      },
      {
        slug: 'fifa-eafc-playstyles-feature',
        difficulty: 400,
        mode: 'multiple_choice',
        promptAr:
          'في «EA SPORTS FC 24»، ما اسم الميزة الجديدة المدعومة ببيانات «Opta» التي استبدلت نظام «السمات» القديم وتمنح اللاعبين قدرات مميزة مثل «Quick Step+»؟',
        answerAr: 'أساليب اللعب (PlayStyles)',
        acceptedAnswers: ['أساليب اللعب (PlayStyles)', 'أساليب اللعب', 'بلاي ستايلز', 'PlayStyles'],
        choicesAr: [
          'الكيمياء الفائقة (Super Chemistry)',
          'التكتيك الذكي (Smart Tactics)',
          'القدرات القصوى (Max Traits)',
          'أساليب اللعب (PlayStyles)',
        ],
        hintsAr: [
          'تنقسم إلى مستويين: عادي فضي، ومستوى فائق ذهبي يحمل علامة الزائد (+).',
          'تُبرز السمات الواقعية لكل نجم في التمرير والتسديد والدفاع والسرعة بعيداً عن الرقم الإجمالي فقط.',
        ],
        source: 'EA Sports / EA SPORTS FC 24',
      },
      {
        slug: 'fifa-eafc-hypermotion-tech',
        difficulty: 400,
        mode: 'hint_ladder',
        promptAr:
          'ما اسم تقنية التقاط الحركة الواقعية من مباريات حقيقية التي طورتها EA Sports وظهرت لأول مرة في FIFA 22 ثم تطورت إلى نسخة V في FC 24 وFC 25؟',
        answerAr: 'هايبر موشن (HyperMotion)',
        acceptedAnswers: [
          'هايبر موشن (HyperMotion)',
          'هايبر موشن',
          'HyperMotion',
          'HyperMotionV',
        ],
        choicesAr: [
          'هايبر موشن (HyperMotion)',
          'فروستبايت (Frostbite)',
          'إغنايت (Ignite)',
          'موشن برو (MotionPro)',
        ],
        hintsAr: [
          'اعتمدت في نسختها الأحدث على بيانات حجمية مسجلة من أكثر من 180 مباراة احترافية حقيقية.',
          'تجمع الكلمة الأولى منها معنى «الفائق» والثانية تعني «الحركة» بالإنجليزية.',
        ],
        source: 'EA Sports',
      },
      {
        slug: 'fifa-eafc-mbappe-three-covers',
        difficulty: 400,
        mode: 'direct',
        promptAr:
          'من هو النجم الفرنسي الذي تصدّر الغلاف الرسمي لثلاثة إصدارات متتالية من اللعبة وهي FIFA 21 وFIFA 22 وFIFA 23؟',
        answerAr: 'كيليان مبابي',
        acceptedAnswers: ['كيليان مبابي', 'مبابي', 'Kylian Mbappe', 'Mbappe'],
        choicesAr: ['كريم بنزيما', 'كيليان مبابي', 'أنطوان غريزمان', 'نغولو كانتي'],
        hintsAr: [
          'كان يلعب بقميص باريس سان جيرمان خلال تلك الإصدارات الثلاثة المتتالية.',
          'تشارك غلاف النسخة العالمية الأخيرة من FIFA 23 مع المهاجمة الأسترالية سام كير.',
        ],
        source: 'EA Sports Cover History',
      },
      {
        slug: 'fifa-eafc-hero-al-owairan',
        difficulty: 400,
        mode: 'direct',
        promptAr:
          'من هو النجم السعودي الأسطوري صاحب الهدف التاريخي في مونديال 1994 الذي ظهر ببطاقة «بطل» (Hero) فائقة السرعة في ألتيميت تيم منذ FIFA 23؟',
        answerAr: 'سعيد العويران',
        acceptedAnswers: ['سعيد العويران', 'العويران', 'Saeed Al-Owairan', 'Al-Owairan', 'Al Owairan'],
        choicesAr: ['ماجد عبد الله', 'سامي الجابر', 'سعيد العويران', 'ياسر القحطاني'],
        hintsAr: [
          'حملت بطاقته الخاصة بكأس العالم تقييم سرعة 99 لتصبح من أكثر البطاقات استخداماً في المباريات التنافسية.',
          'يمثّل دوري روشن السعودي في فئة بطاقات الأبطال (Heroes) ضمن اللعبة.',
        ],
        source: 'EA Sports / Ultimate Team Heroes',
      },
      {
        slug: 'fifa-eafc-fut-champions-weekend',
        difficulty: 400,
        mode: 'multiple_choice',
        promptAr:
          'ما الاسم الرسمي لمسابقة نهاية الأسبوع التنافسية الأعلى مستوى في طور «ألتيميت تيم» (Ultimate Team)؟',
        answerAr: 'فوت تشامبيونز (Champions)',
        acceptedAnswers: [
          'فوت تشامبيونز (Champions)',
          'فوت تشامبيونز',
          'تشامبيونز',
          'Weekend League',
          'FUT Champions',
          'Champions',
        ],
        choicesAr: [
          'ديفيجن رايفلز (Division Rivals)',
          'سكواد باتلز (Squad Battles)',
          'فوت درافت (Draft)',
          'فوت تشامبيونز (Champions)',
        ],
        hintsAr: [
          'يتأهل إليها اللاعبون عبر جمع نقاط التصفيات من مباريات «رايفلز» ثم خوض التصفيات الأولية.',
          'تُعرف أيضاً بين اللاعبين باسم «دوري نهاية الأسبوع» (Weekend League).',
        ],
        source: 'EA Sports / Ultimate Team',
      },
      {
        slug: 'fifa-eafc-sbc-meaning',
        difficulty: 400,
        mode: 'multiple_choice',
        promptAr:
          'في طور ألتيميت تيم، إلى ماذا يرمز الاختصار الشهير «SBC» الذي يتيح تسليم تشكيلات بشروط محددة للحصول على بطاقات خاصة وحزم؟',
        answerAr: 'تحديات بناء التشكيلة (Squad Building Challenges)',
        acceptedAnswers: [
          'تحديات بناء التشكيلة (Squad Building Challenges)',
          'تحديات بناء التشكيلة',
          'Squad Building Challenges',
        ],
        choicesAr: [
          'تحديات بناء التشكيلة (Squad Building Challenges)',
          'بطولات الأندية الموسمية (Seasonal Club Battles)',
          'عقود اللاعبين الخاصة (Special Bonus Contracts)',
          'مباريات الكشافة الأساسية (Scouting Base Cup)',
        ],
        hintsAr: [
          'تُقدّم عبرها بطاقات لاعب الشهر (POTM) وبطاقات الفلاشباك والأيقونات.',
          'تتطلب عادةً تقييماً إجمالياً معيناً وعدداً محدداً من نقاط الكيمياء أو الدوريات.',
        ],
        source: 'EA Sports / Ultimate Team',
      },
      {
        slug: 'fifa-eafc-first-fifa-year',
        difficulty: 400,
        mode: 'closest_wins',
        promptAr:
          'في أي عام صدر أول جزء في تاريخ سلسلة كرة القدم من EA Sports بعنوان «FIFA International Soccer»؟',
        answerAr: '1993',
        acceptedAnswers: ['1993', '١٩٩٣', 'عام 1993'],
        choicesAr: ['1990', '1993', '1995', '1998'],
        numericAnswer: 1993,
        numericUnitAr: 'عام',
        hintsAr: [
          'طُرح في شهر ديسمبر على جهاز «سيغا ميغا درايف» قبل انطلاق مونديال أمريكا بشهور.',
          'سبقت هذه النسخة إصدار FIFA 95 بعام واحد وتميزت بزاوية كاميرا مائلة (Isometric).',
        ],
        source: 'EA Sports Official History',
      },
      {
        slug: 'fifa-eafc-frostbite-engine',
        difficulty: 400,
        mode: 'direct',
        promptAr:
          'ما اسم محرّك الرسوميات التابع لشركة EA الذي انتقلت إليه سلسلة فيفا بدءاً من إصدار «FIFA 17» ولا يزال يُستخدم حتى «EA SPORTS FC 25»؟',
        answerAr: 'فروستبايت (Frostbite)',
        acceptedAnswers: ['فروستبايت (Frostbite)', 'فروستبايت', 'Frostbite'],
        choicesAr: [
          'أنريل إنجن (Unreal Engine)',
          'فوكس إنجن (Fox Engine)',
          'فروستبايت (Frostbite)',
          'يونيتي (Unity)',
        ],
        hintsAr: [
          'طوّره استوديو DICE السويدي أصلاً لسلسلة Battlefield ثم اعتمدته معظم ألعاب EA.',
          'يعني اسمه بالإنجليزية «عضّة الصقيع» ويظهر شعاره على شكل كف جليدي في شاشة البداية.',
        ],
        source: 'EA Sports',
      },
      {
        slug: 'fifa-eafc-volta-debut',
        difficulty: 400,
        mode: 'multiple_choice',
        promptAr:
          'في أي إصدار ظهر طور كرة القدم الشارعية «فولتا» (VOLTA Football) لأول مرة في سلسلة فيفا؟',
        answerAr: 'FIFA 20',
        acceptedAnswers: ['FIFA 20', 'فيفا 20', 'فيفا 2020'],
        choicesAr: ['FIFA 18', 'FIFA 19', 'FIFA 21', 'FIFA 20'],
        hintsAr: [
          'استلهم فكرته من سلسلة «FIFA Street» الكلاسيكية وقدم مباريات 3 ضد 3 و4 ضد 4 و5 ضد 5.',
          'صدر هذا الجزء في سبتمبر 2019 وتصدّر غلافه النجم البلجيكي إيدن هازارد.',
        ],
        source: 'EA Sports / FIFA 20',
      },
      // --- 600 (10) ---
      {
        slug: 'fifa-eafc-alex-hunter-journey',
        difficulty: 600,
        mode: 'hint_ladder',
        promptAr:
          'ما اسم اللاعب الإنجليزي الشاب الذي كان بطل طور القصة السينمائي «الرحلة» (The Journey) عبر ثلاثة أجزاء من FIFA 17 حتى FIFA 19؟',
        answerAr: 'أليكس هانتر',
        acceptedAnswers: ['أليكس هانتر', 'اليكس هانتر', 'هانتر', 'Alex Hunter'],
        choicesAr: ['أليكس هانتر', 'داني ويليامز', 'غاريث ووكر', 'كيم هانتر'],
        hintsAr: [
          'بدأت مسيرته في الدوري الإنجليزي الممتاز وانتهت بقميص ريال مدريد في دوري أبطال أوروبا.',
          'يرتدي عادةً القميص رقم 29 وكان صديقه ومنافسه في الأكاديمية يُدعى غاريث ووكر.',
        ],
        source: 'EA Sports / The Journey Trilogy',
      },
      {
        slug: 'fifa-eafc-fut-debut-fifa09',
        difficulty: 600,
        mode: 'multiple_choice',
        promptAr:
          'في أي إصدار ظهر طور «ألتيميت تيم» (Ultimate Team) لأول مرة في تاريخ سلسلة فيفا (بدايةً كإضافة قابلة للتحميل عام 2009)؟',
        answerAr: 'FIFA 09',
        acceptedAnswers: ['FIFA 09', 'فيفا 09', 'فيفا 2009'],
        choicesAr: ['FIFA 07', 'FIFA 09', 'FIFA 11', 'FIFA 13'],
        hintsAr: [
          'لم يكن الطور مجانياً في بدايته، بل طُرح كإضافة مدفوعة في مارس 2009 قبل دمجه مجاناً في الإصدارات التالية.',
          'تصدّر غلاف هذا الجزء واين روني ورونالدينيو في العديد من الأسواق العالمية.',
        ],
        source: 'EA Sports Official History',
      },
      {
        slug: 'fifa-eafc-fifa23-final-title',
        difficulty: 600,
        mode: 'direct',
        promptAr:
          'ما آخر إصدار حمل اسم «FIFA» رسمياً من تطوير شركة EA Sports قبل التحوّل إلى العلامة التجارية «EA SPORTS FC»؟',
        answerAr: 'FIFA 23',
        acceptedAnswers: ['FIFA 23', 'فيفا 23', 'فيفا 2023'],
        choicesAr: ['FIFA 21', 'FIFA 22', 'FIFA 23', 'FIFA 24'],
        hintsAr: [
          'صدر في سبتمبر 2022 وتضمّن تحديثات بطولتي كأس العالم 2022 وكأس العالم للسيدات 2023.',
          'اختتم شراكة تاريخية استمرت ثلاثين عاماً بين شركة EA والاتحاد الدولي لكرة القدم.',
        ],
        source: 'EA Sports',
      },
      {
        slug: 'fifa-eafc-msdossary-champion',
        difficulty: 600,
        mode: 'hint_ladder',
        promptAr:
          'من هو البطل السعودي المحترف الذي تُوّج بلقب «كأس العالم للعبة فيفا» (FIFA eWorld Cup) عام 2018 في لندن؟',
        answerAr: 'مساعد الدوسري',
        acceptedAnswers: [
          'مساعد الدوسري',
          'الدوسري',
          'Msdossary',
          'Mossad Aldossary',
          'Mosaad Aldossary',
        ],
        choicesAr: ['عبد العزيز الشهري', 'أحمد المجاهد', 'راشد العتيبي', 'مساعد الدوسري'],
        hintsAr: [
          'حقق الفوز في النهائي الكبير عام 2018 بمدينة لندن ورفع اسم السعودية في المحافل العالمية.',
          'تولى لاحقاً قيادة وإدارة منظمة «فالكونز» (Team Falcons) السعودية للرياضات الإلكترونية.',
        ],
        source: 'FIFA eWorld Cup 2018 Official Records',
      },
      {
        slug: 'fifa-eafc-fc24-evolutions',
        difficulty: 600,
        mode: 'multiple_choice',
        promptAr:
          'ما اسم الميزة الجديدة التي قُدّمت لأول مرة في طور ألتيميت تيم بلعبة «EA SPORTS FC 24» وتتيح ترقية بطاقات ناديك عبر إكمال مهام داخل الملعب؟',
        answerAr: 'التطويرات (Evolutions)',
        acceptedAnswers: [
          'التطويرات (Evolutions)',
          'التطويرات',
          'إيفولوشنز',
          'Evolutions',
        ],
        choicesAr: [
          'التطويرات (Evolutions)',
          'الإعارة الذكية (Smart Loans)',
          'التدريب الحر (Pro Training)',
          'الاستكشاف الفوري (Instant Scout)',
        ],
        hintsAr: [
          'مكّنت اللاعبين من رفع تقييمات بطاقات برونزية وفضية وذهبية وتغيير تصميمها اللوني وإضافة مهارات لها.',
          'تُختصر بين اللاعبين بكلمة «EVO».',
        ],
        source: 'EA Sports / EA SPORTS FC 24',
      },
      {
        slug: 'fifa-eafc-rooney-most-covers',
        difficulty: 600,
        mode: 'direct',
        promptAr:
          'من هو المهاجم الإنجليزي المعتزل نجم مانشستر يونايتد الذي يحمل الرقم القياسي لأكثر لاعب ظهوراً على أغلفة سلسلة فيفا بسبعة إصدارات متتالية (FIFA 06 حتى FIFA 12)؟',
        answerAr: 'واين روني',
        acceptedAnswers: ['واين روني', 'روني', 'Wayne Rooney', 'Rooney'],
        choicesAr: ['ليونيل ميسي', 'واين روني', 'كريستيانو رونالدو', 'رونالدينيو'],
        hintsAr: [
          'الهداف التاريخي السابق لنادي مانشستر يونايتد ومنتخب إنجلترا قبل هاري كين.',
          'تصدّر الأغلفة البريطانية والعالمية لسبعة أعوام متواصلة قبل أن يخلفه ليونيل ميسي بدءاً من FIFA 13.',
        ],
        source: 'EA Sports Cover Archive',
      },
      {
        slug: 'fifa-eafc-fciq-fc25',
        difficulty: 600,
        mode: 'multiple_choice',
        promptAr:
          'ما اسم النظام التكتيكي الجديد القائم على «أدوار اللاعبين» (Player Roles) والذكاء الجماعي والذي أُطلق كأبرز تحديث في «EA SPORTS FC 25»؟',
        answerAr: 'FC IQ',
        acceptedAnswers: ['FC IQ', 'إف سي آي كيو'],
        choicesAr: ['EA Tactics', 'Pro Vision', 'FC IQ', 'Smart Pitch'],
        hintsAr: [
          'يستبدل نظام «معدلات العمل» (Work Rates) القديم بأدوار دقيقة مثل + و++ لكل مركز.',
          'يرمز الحرفان الأخيران في اسمه إلى «معدل الذكاء».',
        ],
        source: 'EA Sports / EA SPORTS FC 25',
      },
      {
        slug: 'fifa-eafc-fc24-women-in-ut',
        difficulty: 600,
        mode: 'multiple_choice',
        promptAr:
          'ما التغيير التاريخي الأول من نوعه الذي شهدته تشكيلات طور «ألتيميت تيم» (Ultimate Team) بدءاً من إصدار «EA SPORTS FC 24»؟',
        answerAr: 'إدماج لاعبات كرة القدم في نفس التشكيلات مع اللاعبين',
        acceptedAnswers: [
          'إدماج لاعبات كرة القدم في نفس التشكيلات مع اللاعبين',
          'إضافة اللاعبات في ألتيميت تيم',
          'دخول كرة القدم النسائية إلى ألتيميت تيم',
        ],
        choicesAr: [
          'إلغاء نظام الكيمياء بالكامل',
          'السماح بـ 12 لاعباً في الملعب',
          'إزالة سوق الانتقالات بين اللاعبين',
          'إدماج لاعبات كرة القدم في نفس التشكيلات مع اللاعبين',
        ],
        hintsAr: [
          'أضاف هذا التغيير دوريات جديدة كبرى إلى البطاقات مثل الدوري الإنجليزي والإسباني والأمريكي للسيدات.',
          'أصبح بالإمكان ربط بطاقات نجوم ونجمات النادي الواحد مثل برشلونة أو تشيلسي كيميائياً في التشكيلة نفسها.',
        ],
        source: 'EA Sports / EA SPORTS FC 24',
      },
      {
        slug: 'fifa-eafc-chemistry-diamonds-max',
        difficulty: 600,
        mode: 'multiple_choice',
        promptAr:
          'في نظام الكيمياء الحديث المعتمد منذ FIFA 23 وحتى FC 25 (القائم على الماسات بدلاً من الخطوط)، ما الحد الأقصى لإجمالي نقاط الكيمياء للتشكيلة الأساسية؟',
        answerAr: '33 نقطة',
        acceptedAnswers: ['33 نقطة', '33', '٣٣', 'ثلاث وثلاثون نقطة', 'ثلاث وثلاثون'],
        choicesAr: ['33 نقطة', '30 نقطة', '99 نقطة', '100 نقطة'],
        hintsAr: [
          'يستطيع كل لاعب من الأساسيين الأحد عشر الحصول على 3 ماسات كيمياء كحد أقصى.',
          'ينتج هذا الرقم مباشرة من ضرب عدد لاعبي التشكيلة الأساسية في 3.',
        ],
        source: 'EA Sports / Ultimate Team Chemistry Guide',
      },
      {
        slug: 'fifa-eafc-vancouver-studio',
        difficulty: 600,
        mode: 'hint_ladder',
        promptAr:
          'في أي مدينة كندية يقع المقر الرئيسي لاستوديو EA Sports الذي يتولى تطوير سلسلة ألعاب فيفا و EA FC منذ التسعينيات؟',
        answerAr: 'فانكوفر',
        acceptedAnswers: ['فانكوفر', 'برنابي', 'Vancouver', 'Burnaby'],
        choicesAr: ['تورونتو', 'فانكوفر', 'مونتريال', 'أوتاوا'],
        hintsAr: [
          'تقع هذه المدينة الساحلية في مقاطعة كولومبيا البريطانية أقصى غرب كندا.',
          'يحمل الاستوديو الكندي المطوّر للسلسلة اسمها مباشرة بعد اختصار EA.',
        ],
        source: 'EA Sports Studio Profile',
      },
    ],
  },

  // =========================================================================
  // 4. كول أوف ديوتي (call-of-duty) — 30 questions (10x200, 10x400, 10x600)
  // =========================================================================
  {
    schemaVersion: 1,
    category: {
      id: 'call-of-duty',
      groupId: 'gaming',
      groupTitleAr: 'ألعاب فيديو',
      titleAr: 'كول أوف ديوتي',
      descriptionAr: 'الخرائط الكلاسيكية وطور الزومبي والأسلحة وقصص السلسلة',
      icon: 'ShieldCheck',
      accentColor: '#EF4444',
    },
    questions: [
      // --- 200 (10) ---
      {
        slug: 'call-of-duty-publisher-activision',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'ما اسم الشركة الأمريكية الناشرة لسلسلة ألعاب «كول أوف ديوتي» (Call of Duty) منذ إطلاق جزئها الأول عام 2003؟',
        answerAr: 'أكتيفيجن (Activision)',
        acceptedAnswers: ['أكتيفيجن (Activision)', 'أكتيفيجن', 'أكتيفجن', 'Activision'],
        choicesAr: [
          'إلكترونيك آرتس (EA)',
          'يوبيسوفت (Ubisoft)',
          'أكتيفيجن (Activision)',
          'تيك-تو (Take-Two)',
        ],
        hintsAr: [
          'اندمجت في عام 2008 مع «بليزارد» قبل أن تستحوذ عليها مايكروسوفت في عام 2023.',
          'تشرف على نشر أجزاء مودرن وارفير وبلاك أوبس ووارزون وكول أوف ديوتي موبايل.',
        ],
        source: 'Activision / Call of Duty',
      },
      {
        slug: 'call-of-duty-captain-price',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'من هو القائد البريطاني الشهير ذو الشارب والقبعة العسكرية الذي يُعد الشخصية الأيقونية الأبرز في سلسلة «مودرن وارفير» (Modern Warfare)؟',
        answerAr: 'الكابتن برايس',
        acceptedAnswers: ['الكابتن برايس', 'كابتن برايس', 'جون برايس', 'برايس', 'Captain Price', 'Price'],
        choicesAr: ['أليكس ميسون', 'فرانك وودز', 'فيكتور ريزنوف', 'الكابتن برايس'],
        hintsAr: [
          'يقود فرقة النخبة «Task Force 141» واشتهر بمهمة التسلل الكلاسيكية في بريبيات.',
          'اسمه الأول «جون» وظهر في الثلاثية الأصلية وكذلك في سلسلة الريبوت الحديثة.',
        ],
        source: 'Activision / Infinity Ward',
      },
      {
        slug: 'call-of-duty-ghost-mask',
        difficulty: 200,
        mode: 'hint_ladder',
        promptAr:
          'ما اللقب الحربي الشهير للملازم البريطاني «سايمون رايلي» في سلسلة مودرن وارفير، والذي يشتهر بارتداء قناع عليه رسمة جمجمة؟',
        answerAr: 'غوست (Ghost)',
        acceptedAnswers: ['غوست (Ghost)', 'غوست', 'جوست', 'الشبح', 'Ghost'],
        choicesAr: ['غوست (Ghost)', 'سوب (Soap)', 'غاز (Gaz)', 'روتش (Roach)'],
        hintsAr: [
          'ظهر لأول مرة في «Modern Warfare 2» عام 2009 واكتسب شعبية هائلة بين اللاعبين.',
          'يعني لقبه الحربي بالإنجليزية «الشبح» ويلبسه دائماً مع نظارة شمسية أو قناع أسود.',
        ],
        source: 'Activision / Infinity Ward',
      },
      {
        slug: 'call-of-duty-nuketown-map',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'ما اسم الخريطة الصغيرة الشهيرة في سلسلة «بلاك أوبس» (Black Ops) المصممة على هيئة حي سكني من الخمسينيات مخصّص لتجارب الانفجارات النووية؟',
        answerAr: 'نيوكتاون (Nuketown)',
        acceptedAnswers: ['نيوكتاون (Nuketown)', 'نيوكتاون', 'نيوك تاون', 'Nuketown'],
        choicesAr: [
          'رست (Rust)',
          'نيوكتاون (Nuketown)',
          'شيبمنت (Shipment)',
          'تيرمينال (Terminal)',
        ],
        hintsAr: [
          'تضم منزلين متقابلين تتوسطهما حافلة وشاحنة وتنتشر فيها دُمى عرض بشرية (Mannequins).',
          'أُعيد تصميمها وظهرت في كل جزء تقريباً من سلسلة Black Ops منذ عام 2010.',
        ],
        source: 'Activision / Treyarch',
      },
      {
        slug: 'call-of-duty-warzone-br',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'ما اسم لعبة «باتل رويال» (Battle Royale) المجانية الشهيرة التابعة لسلسلة كول أوف ديوتي والتي أُطلقت عام 2020؟',
        answerAr: 'وارزون (Warzone)',
        acceptedAnswers: ['وارزون (Warzone)', 'وارزون', 'وورزون', 'Warzone', 'Call of Duty Warzone'],
        choicesAr: [
          'بلاك أوت (Blackout)',
          'فايرستورم (Firestorm)',
          'وارزون (Warzone)',
          'غراوند وار (Ground War)',
        ],
        hintsAr: [
          'تدعم اللعب المشترك بين الحاسوب والكونسول وقدمت لأول مرة فكرة العودة للمباراة عبر «الغولاغ».',
          'تعني ترجمة اسمها بالإنجليزية «منطقة الحرب».',
        ],
        source: 'Activision / Call of Duty',
      },
      {
        slug: 'call-of-duty-shipment-map',
        difficulty: 200,
        mode: 'multiple_choice',
        promptAr:
          'ما اسم الخريطة المصغّرة والفوضوية الشهيرة في سلسلة مودرن وارفير التي تتكوّن من حاويات شحن متراصة داخل ساحة مربعة ضيقة؟',
        answerAr: 'شيبمنت (Shipment)',
        acceptedAnswers: ['شيبمنت (Shipment)', 'شيبمنت', 'شيبمينت', 'Shipment'],
        choicesAr: [
          'كراش (Crash)',
          'هاي جاكد (Hijacked)',
          'فايرينغ رينج (Firing Range)',
          'شيبمنت (Shipment)',
        ],
        hintsAr: [
          'تُعد الخيار المفضّل للاعبين لرفع مستويات الأسلحة وفتح ألوان التمويه (Camos) بسرعة قياسية.',
          'ظهرت لأول مرة في Call of Duty 4 عام 2007 وأُعيدت في عدة إصدارات لاحقة.',
        ],
        source: 'Activision / Infinity Ward',
      },
      {
        slug: 'call-of-duty-soap-mactavish',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'ما اللقب الحربي الشهير للجندي الإسكتلندي «جون ماكتافيش» بطل سلسلة مودرن وارفير ورفيق الكابتن برايس المقرّب؟',
        answerAr: 'سوب (Soap)',
        acceptedAnswers: ['سوب (Soap)', 'سوب', 'صابون', 'Soap', 'Soap MacTavish'],
        choicesAr: ['سوب (Soap)', 'غوست (Ghost)', 'يوري (Yuri)', 'ساندمان (Sandman)'],
        hintsAr: [
          'بدأ مجنّداً جديداً في Call of Duty 4 وسخر منه الكابتن برايس عند سماعه لقبه لأول مرة.',
          'يتميز بقصّة شعر «الموهوك» وتعني ترجمة لقبه الحربي بالإنجليزية «الصابون».',
        ],
        source: 'Activision / Infinity Ward',
      },
      {
        slug: 'call-of-duty-domination-flags',
        difficulty: 200,
        mode: 'closest_wins',
        promptAr:
          'في طور اللعب الجماعي الكلاسيكي «السيطرة» (Domination) بكول أوف ديوتي، كم عدد الأعلام (النقاط) التي يتنافس الفريقان على احتلالها في الخريطة؟',
        answerAr: '3',
        acceptedAnswers: ['3', '٣', '3 أعلام', 'ثلاثة أعلام', 'ثلاثة'],
        choicesAr: ['2', '3', '4', '5'],
        numericAnswer: 3,
        numericUnitAr: 'أعلام',
        hintsAr: [
          'تُرمز لها بالحروف اللاتينية الأولى المتتالية: A وB وC.',
          'غالباً ما تدور أعنف المواجهات حول العلم الأوسط لضمان كسب نقطتين كل ثانية.',
        ],
        source: 'Activision / Call of Duty',
      },
      {
        slug: 'call-of-duty-rust-1v1',
        difficulty: 200,
        mode: 'multiple_choice',
        promptAr:
          'أي خريطة صحراوية صغيرة تتوسطها منصة برج نفطي معدني في «Modern Warfare 2» (2009) أصبحت الرمز الأشهر لتحديات 1 ضد 1؟',
        answerAr: 'رست (Rust)',
        acceptedAnswers: ['رست (Rust)', 'رست', 'راست', 'Rust'],
        choicesAr: [
          'كراش (Crash)',
          'هاي رايز (Highrise)',
          'رست (Rust)',
          'سكراب يارد (Scrapyard)',
        ],
        hintsAr: [
          'اشتُهرت بعبارة «1v1 me on ...» بين لاعبي القناصة وتحديات الـ Quickscope.',
          'يعني اسمها بالإنجليزية «الصدأ» وتتميز بلونها الرملي البرتقالي.',
        ],
        source: 'Activision / Infinity Ward',
      },
      {
        slug: 'call-of-duty-search-and-destroy',
        difficulty: 200,
        mode: 'multiple_choice',
        promptAr:
          'في أي طور لعب جماعي تكتيكي بكول أوف ديوتي لا يوجد إعادة ظهور (Respawn) خلال الجولة الواحدة، ويتنافس الفريقان على زرع قنبلة أو إبطالها؟',
        answerAr: 'البحث والتدمير (Search & Destroy)',
        acceptedAnswers: [
          'البحث والتدمير (Search & Destroy)',
          'البحث والتدمير',
          'سيرش آند ديستروي',
          'سيرش',
          'Search & Destroy',
          'Search and Destroy',
          'S&D',
        ],
        choicesAr: [
          'مباراة الموت الجماعية (Team Deathmatch)',
          'النقطة الحصينة (Hardpoint)',
          'تأكيد القتل (Kill Confirmed)',
          'البحث والتدمير (Search & Destroy)',
        ],
        hintsAr: [
          'يُعد من الأركان الأساسية في بطولات الرياضات الإلكترونية الرسمية لـ Call of Duty League.',
          'يتبادل الفريقان أدوار الهجوم والدفاع على موقعين هما A وB حتى يفوز أحدهما بست جولات.',
        ],
        source: 'Activision / Call of Duty',
      },
      // --- 400 (10) ---
      {
        slug: 'call-of-duty-treyarch-zombies',
        difficulty: 400,
        mode: 'direct',
        promptAr:
          'ما اسم الاستوديو المطوّر لسلسلة «بلاك أوبس» (Black Ops) والذي ابتكر طور «الزومبي» (Zombies) لأول مرة في لعبة «World at War» عام 2008؟',
        answerAr: 'تريارك (Treyarch)',
        acceptedAnswers: ['تريارك (Treyarch)', 'تريارك', 'تريآرك', 'Treyarch'],
        choicesAr: [
          'تريارك (Treyarch)',
          'إنفينيتي وارد (Infinity Ward)',
          'سليدجهامر (Sledgehammer)',
          'رايفن سوفتوير (Raven Software)',
        ],
        hintsAr: [
          'يقع مقره في سانتا مونيكا بولاية كاليفورنيا وصمّم خريطة «نيوكتاون» الشهيرة.',
          'بدأ طور الزومبي فيه كمشروع جانبي صغير لفريق محدود قبل أن يصبح من أشهر أطوار الألعاب.',
        ],
        source: 'Activision / Treyarch',
      },
      {
        slug: 'call-of-duty-infinity-ward-mw',
        difficulty: 400,
        mode: 'direct',
        promptAr:
          'ما اسم الاستوديو الذي أسّس سلسلة كول أوف ديوتي بإطلاق الجزء الأول عام 2003 وطوّر ثلاثية «مودرن وارفير» (Modern Warfare) الأصلية؟',
        answerAr: 'إنفينيتي وارد (Infinity Ward)',
        acceptedAnswers: [
          'إنفينيتي وارد (Infinity Ward)',
          'إنفينيتي وارد',
          'انفينيتي وارد',
          'Infinity Ward',
        ],
        choicesAr: [
          'تريارك (Treyarch)',
          'إنفينيتي وارد (Infinity Ward)',
          'سليدجهامر (Sledgehammer)',
          'هاي مون (High Moon)',
        ],
        hintsAr: [
          'طوّر أيضاً نسخة Modern Warfare (2019) التي قدّمت محرك السلسلة الجديد ولعبة Warzone.',
          'تتضمن كلمته الأولى معنى «اللانهاية» بالإنجليزية.',
        ],
        source: 'Activision / Infinity Ward',
      },
      {
        slug: 'call-of-duty-pack-a-punch',
        difficulty: 400,
        mode: 'direct',
        promptAr:
          'في طور «الزومبي» (Zombies)، ما اسم الآلة الشهيرة التي يضع فيها اللاعب سلاحه مقابل 5000 نقطة لترقيته وزيادة قوته وذخيرته وتغيير اسمه؟',
        answerAr: 'باك-آ-بانتش (Pack-a-Punch)',
        acceptedAnswers: [
          'باك-آ-بانتش (Pack-a-Punch)',
          'باك آ بانتش',
          'باك ابانش',
          'باك بانش',
          'Pack-a-Punch',
          'Pack a Punch',
        ],
        choicesAr: [
          'الصندوق الغامض (Mystery Box)',
          'محطة الصياغة (Crafting Table)',
          'باك-آ-بانتش (Pack-a-Punch)',
          'آلة الدرع (Armor Station)',
        ],
        hintsAr: [
          'ظهرت لأول مرة في خريطة «دير ريزه» (Der Riese) بلعبة World at War عام 2009.',
          'تمنح السلاح تمويهاً لامعاً متوهجاً وتضاعف ضرره لمواجهة الجولات العالية.',
        ],
        source: 'Activision / Treyarch Zombies',
      },
      {
        slug: 'call-of-duty-ray-gun-wonder',
        difficulty: 400,
        mode: 'hint_ladder',
        promptAr:
          'ما اسم «السلاح العجيب» (Wonder Weapon) الأيقوني ذي التصميم الفضائي الكلاسيكي الذي يطلق أشعة خضراء متفجرة ويظهر في معظم خرائط طور الزومبي؟',
        answerAr: 'راي غن (Ray Gun)',
        acceptedAnswers: ['راي غن (Ray Gun)', 'راي غن', 'راي قن', 'Ray Gun'],
        choicesAr: [
          'ثندر غن (Thundergun)',
          'وندر وافي (Wunderwaffe)',
          'آيس ستاف (Ice Staff)',
          'راي غن (Ray Gun)',
        ],
        hintsAr: [
          'لونه أحمر ورمادي ويُحصل عليه غالباً من «الصندوق الغامض» (Mystery Box) بالحظ.',
          'يجب الحذر عند إطلاقه من مسافة قريبة جداً لأن انفجاره قد يُلحق ضرراً باللاعب نفسه.',
        ],
        source: 'Activision / Treyarch Zombies',
      },
      {
        slug: 'call-of-duty-juggernog-perk',
        difficulty: 400,
        mode: 'multiple_choice',
        promptAr:
          'في طور الزومبي بكول أوف ديوتي، أي ميزة (Perk) حمراء شهيرة ترفع قدرة تحمّل اللاعب وصحته القصوى بشكل كبير لتجنب السقوط السريع؟',
        answerAr: 'جاغرنوغ (Juggernog)',
        acceptedAnswers: ['جاغرنوغ (Juggernog)', 'جاغرنوغ', 'جقرنوق', 'جغرنوغ', 'Juggernog'],
        choicesAr: [
          'جاغرنوغ (Juggernog)',
          'سبيد كولا (Speed Cola)',
          'كويك ريفايف (Quick Revive)',
          'ستامين-أب (Stamin-Up)',
        ],
        hintsAr: [
          'تُعد عادةً أول ميزة يسارع اللاعبون لشرائها (بتكلفة 2500 نقطة في الأجزاء الكلاسيكية).',
          'تحمل أيقونتها الحمراء رمز رصاصة بيضاء داخل علامة زائد.',
        ],
        source: 'Activision / Treyarch Zombies',
      },
      {
        slug: 'call-of-duty-terminal-airport',
        difficulty: 400,
        mode: 'multiple_choice',
        promptAr:
          'في أي موقع تدور أحداث الخريطة الكلاسيكية الشهيرة «تيرمينال» (Terminal) التي ظهرت لأول مرة في «Modern Warfare 2» عام 2009؟',
        answerAr: 'مطار مدني وطائرة ركاب',
        acceptedAnswers: ['مطار مدني وطائرة ركاب', 'مطار مدني', 'مطار', 'المطار', 'Airport'],
        choicesAr: [
          'حاملة طائرات حربية',
          'مطار مدني وطائرة ركاب',
          'محطة قطارات جبلية',
          'سفينة سياحية فاخرة',
        ],
        hintsAr: [
          'تضم بوابات صعود وممرات تفتيش أمني ومتجر كتب وساحة مدرّج مفتوح خارج الصالة.',
          'أُعيدت الخريطة بتصميم محدث في Modern Warfare 3 (2011) وModern Warfare III (2023).',
        ],
        source: 'Activision / Infinity Ward',
      },
      {
        slug: 'call-of-duty-hijacked-yacht',
        difficulty: 400,
        mode: 'direct',
        promptAr:
          'ما اسم الخريطة الشهيرة في «Black Ops II» التي تدور أحداثها بالكامل على متن يخت بحري فاخر وسط المحيط؟',
        answerAr: 'هاي جاكد (Hijacked)',
        acceptedAnswers: ['هاي جاكد (Hijacked)', 'هاي جاكد', 'هايجاكد', 'Hijacked'],
        choicesAr: [
          'ستاند أوف (Standoff)',
          'ريد (Raid)',
          'هاي جاكد (Hijacked)',
          'إكسبرس (Express)',
        ],
        hintsAr: [
          'تتميز بتصميم متناظر تماماً يضم مسبحاً وحوض جاكوزي وممراً سفلياً يربط طرفي السفينة.',
          'ظهرت أيضاً في لعبة كول أوف ديوتي: موبايل وأعيدت في Black Ops Cold War.',
        ],
        source: 'Activision / Treyarch',
      },
      {
        slug: 'call-of-duty-warzone-gulag',
        difficulty: 400,
        mode: 'hint_ladder',
        promptAr:
          'في لعبة «وارزون» (Warzone)، ما اسم الساحة القتالية الفردية (1 ضد 1) التي يُنقل إليها اللاعب بعد إقصائه لأول مرة ليفوز بفرصة العودة مجاناً للخريطة؟',
        answerAr: 'الغولاغ (The Gulag)',
        acceptedAnswers: ['الغولاغ (The Gulag)', 'الغولاغ', 'غولاغ', 'جولاغ', 'The Gulag', 'Gulag'],
        choicesAr: [
          'محطة الشراء (Buy Station)',
          'القفص الحديدي (Iron Cage)',
          'برج المراقبة (Watchtower)',
          'الغولاغ (The Gulag)',
        ],
        hintsAr: [
          'ينتظر فيها اللاعبون المقصيّون دورهم في الأعلى، ويمكنهم رمي الحجارة على المتبارين بالأسفل.',
          'فكرة مبتكرة ميّزت باتل رويال كول أوف ديوتي عن منافسيها منذ إطلاقها عام 2020.',
        ],
        source: 'Activision / Call of Duty Warzone',
      },
      {
        slug: 'call-of-duty-gun-game-mode',
        difficulty: 400,
        mode: 'multiple_choice',
        promptAr:
          'في أي طور لعب جماعي ترفيهي بكول أوف ديوتي يبدأ الجميع بمسدس بسيط، ثم يتغيّر سلاح اللاعب تلقائياً إلى السلاح التالي في قائمة محددة مع كل إقصاء يحققه؟',
        answerAr: 'لعبة الأسلحة (Gun Game)',
        acceptedAnswers: [
          'لعبة الأسلحة (Gun Game)',
          'لعبة الأسلحة',
          'غن غيم',
          'جن جيم',
          'Gun Game',
        ],
        choicesAr: [
          'لعبة الأسلحة (Gun Game)',
          'الكل ضد الكل (Free-for-All)',
          'العصي والحجارة (Sticks and Stones)',
          'طلقة في الحجرة (One in the Chamber)',
        ],
        hintsAr: [
          'يُرجع الضرب بالسكين (Melee) خصمك درجة واحدة إلى الوراء في ترتيب القائمة.',
          'يفوز بالمباراة أول لاعب ينجح في الإقصاء بالسلاح الأخير في القائمة (عادةً سكين الرمي أو القتالي).',
        ],
        source: 'Activision / Call of Duty',
      },
      {
        slug: 'call-of-duty-task-force-141',
        difficulty: 400,
        mode: 'direct',
        promptAr:
          'ما الرقم الشهير الذي تحمله وحدة النخبة العسكرية «Task Force ...» التي تضم الكابتن برايس وسوب وغوست في سلسلة مودرن وارفير؟',
        answerAr: '141',
        acceptedAnswers: ['141', '١٤١', 'Task Force 141', 'فرقة المهام 141'],
        choicesAr: ['101', '141', '404', '711'],
        hintsAr: [
          'رقم متناظر من ثلاث خانات يقرأ من اليمين واليسار بالطريقة نفسها.',
          'أسّس هذه الفرقة الدولية الكابتن برايس والجنرال شيبرد في قصة Modern Warfare 2.',
        ],
        source: 'Activision / Infinity Ward',
      },
      // --- 600 (10) ---
      {
        slug: 'call-of-duty-first-game-year',
        difficulty: 600,
        mode: 'closest_wins',
        promptAr:
          'في أي عام صدر الجزء الأول الأصلي من سلسلة «كول أوف ديوتي» (Call of Duty) على الحاسوب الشخصي؟',
        answerAr: '2003',
        acceptedAnswers: ['2003', '٢٠٠٣', 'عام 2003'],
        choicesAr: ['2001', '2005', '2003', '2007'],
        numericAnswer: 2003,
        numericUnitAr: 'عام',
        hintsAr: [
          'طوّره استوديو إنفينيتي وارد وتناول ثلاث حملات من الحرب العالمية الثانية (أمريكية وبريطانية وسوفيتية).',
          'صدر قبل الجزء الرابع «Modern Warfare» (2007) بأربع سنوات بالضبط.',
        ],
        source: 'Activision Official History',
      },
      {
        slug: 'call-of-duty-alex-mason-numbers',
        difficulty: 600,
        mode: 'direct',
        promptAr:
          'من هو بطل الجزء الأول من «Call of Duty: Black Ops» (2010) الذي يُستجوب طوال القصة داخل غرفة مغلقة حول «الأرقام الغامضة» في ذاكرته؟',
        answerAr: 'أليكس ميسون',
        acceptedAnswers: ['أليكس ميسون', 'اليكس ميسون', 'ميسون', 'Alex Mason', 'Mason'],
        choicesAr: ['فرانك وودز', 'جيسون هدسون', 'راسل أدلر', 'أليكس ميسون'],
        hintsAr: [
          'كان ضابطاً في وكالة الاستخبارات الأمريكية، وتناول الجزء الثاني من السلسلة قصة ابنه «ديفيد».',
          'تتكرر في اللعبة العبارة الشهيرة: «ما معنى الأرقام؟».',
        ],
        source: 'Activision / Treyarch Black Ops',
      },
      {
        slug: 'call-of-duty-verdansk-original-map',
        difficulty: 600,
        mode: 'direct',
        promptAr:
          'ما اسم المدينة الخيالية التي كانت الخريطة الأولى والأشهر عند إطلاق «كول أوف ديوتي: وارزون» (Warzone) في مارس 2020؟',
        answerAr: 'فيردانسك (Verdansk)',
        acceptedAnswers: ['فيردانسك (Verdansk)', 'فيردانسك', 'فردانسك', 'Verdansk'],
        choicesAr: [
          'فيردانسك (Verdansk)',
          'كالديرا (Caldera)',
          'المزرة (Al Mazrah)',
          'أورزيكستان (Urzikstan)',
        ],
        hintsAr: [
          'اشتهرت بمواقع لا تُنسى مثل «سوبرستور» (Superstore) والملعب (Stadium) والمطار والسد.',
          'بقيت الخريطة الأساسية لأكثر من عام ونصف وحظيت بشعبية جارفة خلال عام 2020.',
        ],
        source: 'Activision / Call of Duty Warzone',
      },
      {
        slug: 'call-of-duty-nacht-der-untoten',
        difficulty: 600,
        mode: 'multiple_choice',
        promptAr:
          'ما اسم أول خريطة في تاريخ طور «الزومبي» بكول أوف ديوتي والتي فُتحت كمفاجأة للاعبين بعد إنهاء طور القصة في «World at War» عام 2008؟',
        answerAr: 'ناخت دير أونتوتن (Nacht der Untoten)',
        acceptedAnswers: [
          'ناخت دير أونتوتن (Nacht der Untoten)',
          'ناخت دير أونتوتن',
          'Nacht der Untoten',
        ],
        choicesAr: [
          'كينو دير توتن (Kino der Toten)',
          'ناخت دير أونتوتن (Nacht der Untoten)',
          'دير ريزه (Der Riese)',
          'أوريجينز (Origins)',
        ],
        hintsAr: [
          'تدور داخل مبنى مهجور صغير من طابقين دون آلات ميزات (Perks) أو آلة ترقية.',
          'تعني ترجمة اسمها بالألمانية «ليلة الموتى الأحياء».',
        ],
        source: 'Activision / Treyarch Zombies',
      },
      {
        slug: 'call-of-duty-sledgehammer-aw',
        difficulty: 600,
        mode: 'multiple_choice',
        promptAr:
          'ما اسم الاستوديو الثالث الرئيسي في دورة تطوير كول أوف ديوتي والذي قاد تطوير أجزاء مثل «Advanced Warfare» و«WWII» و«Vanguard»؟',
        answerAr: 'سليدجهامر غيمز (Sledgehammer Games)',
        acceptedAnswers: [
          'سليدجهامر غيمز (Sledgehammer Games)',
          'سليدجهامر غيمز',
          'سليدجهامر',
          'Sledgehammer Games',
          'Sledgehammer',
        ],
        choicesAr: [
          'رايفن سوفتوير (Raven Software)',
          'بينوكس (Beenox)',
          'سليدجهامر غيمز (Sledgehammer Games)',
          'نيفرسوفت (Neversoft)',
        ],
        hintsAr: [
          'شارك سابقاً مع إنفينيتي وارد في تطوير Modern Warfare 3 عام 2011 ثم تولّى Modern Warfare III عام 2023.',
          'يحمل شعاره صورة مطرقة ثقيلة، وهو معنى اسمه بالإنجليزية.',
        ],
        source: 'Activision / Sledgehammer Games',
      },
      {
        slug: 'call-of-duty-tactical-nuke-streak',
        difficulty: 600,
        mode: 'multiple_choice',
        promptAr:
          'في لعبة «Modern Warfare 2» الأصلية عام 2009، كم عدد الإقصاءات المتتالية (Killstreak) المطلوب لإطلاق «القنبلة النووية التكتيكية» (Tactical Nuke) وإنهاء المباراة فوراً؟',
        answerAr: '25 إقصاءً متتالياً',
        acceptedAnswers: ['25 إقصاءً متتالياً', '25', '٢٥', 'خمس وعشرون', 'خمسة وعشرون'],
        choicesAr: [
          '15 إقصاءً متتالياً',
          '20 إقصاءً متتالياً',
          '30 إقصاءً متتالياً',
          '25 إقصاءً متتالياً',
        ],
        hintsAr: [
          'يمكن فيها أن تُحتسب إقصاءات الطائرات والمروحيات مثل Harrier وChopper Gunner نحو هذا الرقم.',
          'يبدأ بعدها عدّ تنازلي مدته 10 ثوانٍ ثم يُعلن فوز فريق اللاعب فوراً مهما كانت النتيجة.',
        ],
        source: 'Activision / Infinity Ward (MW2 2009)',
      },
      {
        slug: 'call-of-duty-crash-helicopter',
        difficulty: 600,
        mode: 'hint_ladder',
        promptAr:
          'ما اسم الخريطة الكلاسيكية في «Call of Duty 4: Modern Warfare» التي تدور في بلدة صحراوية يتوسطها حطام مروحية عسكرية ساقطة؟',
        answerAr: 'كراش (Crash)',
        acceptedAnswers: ['كراش (Crash)', 'كراش', 'Crash'],
        choicesAr: [
          'كراش (Crash)',
          'باك لوت (Backlot)',
          'كروس فاير (Crossfire)',
          'فيكانت (Vacant)',
        ],
        hintsAr: [
          'تشتهر بمبنى من ثلاثة طوابق يطل على الساحة الوسطى ويشهد معارك حامية للسيطرة على السطح.',
          'يعني اسمها بالإنجليزية «التحطّم» في إشارة مباشرة إلى المروحية الساقطة في وسطها.',
        ],
        source: 'Activision / Infinity Ward',
      },
      {
        slug: 'call-of-duty-speed-cola-effect',
        difficulty: 600,
        mode: 'multiple_choice',
        promptAr:
          'في طور الزومبي بكول أوف ديوتي، ما الفائدة الأساسية لميزة «سبيد كولا» (Speed Cola) ذات اللون الأخضر؟',
        answerAr: 'تسريع إعادة تعبئة السلاح (Reload)',
        acceptedAnswers: [
          'تسريع إعادة تعبئة السلاح (Reload)',
          'تسريع إعادة التعبئة',
          'تسريع التعمير',
          'Faster Reload',
        ],
        choicesAr: [
          'زيادة سرعة الركض',
          'تسريع إعادة تعبئة السلاح (Reload)',
          'مضاعفة نقاط القتل',
          'تقليل ضرر الانفجارات',
        ],
        hintsAr: [
          'تُعرف أيضاً في الأجزاء الأقدم باسم «خفة اليد» (Sleight of Hand) وتحمل أيقونة مخزن رصاص أخضر.',
          'تساعد أيضاً على إصلاح الألواح الخشبية للنوافذ بسرعة مضاعفة في الأجزاء الكلاسيكية.',
        ],
        source: 'Activision / Treyarch Zombies',
      },
      {
        slug: 'call-of-duty-frank-woods',
        difficulty: 600,
        mode: 'direct',
        promptAr:
          'من هو الجندي الأمريكي الصلب والرفيق المقرّب لأليكس ميسون في سلسلة «بلاك أوبس»، والذي يظهر بمظهره الشهير رابطاً عصابة حول رأسه؟',
        answerAr: 'فرانك وودز',
        acceptedAnswers: ['فرانك وودز', 'وودز', 'الرقيب وودز', 'Frank Woods', 'Woods'],
        choicesAr: ['فيكتور ريزنوف', 'ديفيد ميسون', 'فرانك وودز', 'غريغوري ويفر'],
        hintsAr: [
          'ظهر في Black Ops الأولى والثانية وCold War وBlack Ops 6.',
          'تولى رعاية «ديفيد» ابن صديقه المقرب بعد الأحداث الدرامية في بنما.',
        ],
        source: 'Activision / Treyarch Black Ops',
      },
      {
        slug: 'call-of-duty-cod-mobile-timi',
        difficulty: 600,
        mode: 'hint_ladder',
        promptAr:
          'في عام 2019، ما اسم الاستوديو الصيني التابع لشركة «تنسنت» (Tencent) الذي طوّر لعبة «كول أوف ديوتي: موبايل» (Call of Duty: Mobile)؟',
        answerAr: 'تيمي ستوديو غروب (TiMi Studio Group)',
        acceptedAnswers: [
          'تيمي ستوديو غروب (TiMi Studio Group)',
          'تيمي ستوديوز',
          'تيمي',
          'TiMi Studio Group',
          'TiMi',
        ],
        choicesAr: [
          'لايتسبيد (Lightspeed)',
          'ميهويو (miHoYo)',
          'نيت إيز (NetEase)',
          'تيمي ستوديو غروب (TiMi Studio Group)',
        ],
        hintsAr: [
          'طوّر الاستوديو نفسه ألعاب هواتف عالمية كبرى مثل Honor of Kings وPokémon UNITE.',
          'تجاوزت لعبته على الهواتف مئات الملايين من التحميلات منذ إطلاقها في أكتوبر 2019.',
        ],
        source: 'Activision / TiMi Studio Group',
      },
    ],
  },

  // =========================================================================
  // 5. ألعاب السولز والعالم المفتوح (souls-openworld) — 30 questions (10x200, 10x400, 10x600)
  // =========================================================================
  {
    schemaVersion: 1,
    category: {
      id: 'souls-openworld',
      groupId: 'gaming',
      groupTitleAr: 'ألعاب فيديو',
      titleAr: 'ألعاب السولز والعالم المفتوح',
      descriptionAr: 'إلدن رينغ ودارك سولز وزيلدا وريد ديد وويتشر',
      icon: 'Compass',
      accentColor: '#A855F7',
    },
    questions: [
      // --- 200 (10) ---
      {
        slug: 'souls-openworld-elden-ring-torrent',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'في لعبة «إلدن رينغ» (Elden Ring)، ما اسم الجواد الطيفي الوفي الذي يستدعيه اللاعب بصفّارة للتنقل السريع والقفز المزدوج عبر العالم المفتوح؟',
        answerAr: 'تورنت (Torrent)',
        acceptedAnswers: ['تورنت (Torrent)', 'تورنت', 'Torrent'],
        choicesAr: ['تورنت (Torrent)', 'روتش (Roach)', 'إيبونا (Epona)', 'أغرو (Agro)'],
        hintsAr: [
          'تُهدي «ميلينا» خاتم استدعائه للاعب في بدايات المغامرة عند أول لقاء قرب البوابة.',
          'يستطيع القفز لارتفاعات شاهقة عند استخدام تيارات الهواء الروحية (Spiritsprings).',
        ],
        source: 'FromSoftware / Elden Ring',
      },
      {
        slug: 'souls-openworld-elden-ring-year',
        difficulty: 200,
        mode: 'closest_wins',
        promptAr:
          'في أي عام صدرت لعبة «إلدن رينغ» (Elden Ring) وحصدت فيه جائزة لعبة العام (Game of the Year)؟',
        answerAr: '2022',
        acceptedAnswers: ['2022', '٢٠٢٢', 'عام 2022'],
        choicesAr: ['2020', '2022', '2021', '2023'],
        numericAnswer: 2022,
        numericUnitAr: 'عام',
        hintsAr: [
          'أُطلقت يوم 25 فبراير وتنافست على جائزة العام مع لعبة «God of War Ragnarök».',
          'صدر لها بعد عامين توسعة ضخمة بعنوان «Shadow of the Erdtree» في يونيو 2024.',
        ],
        source: 'FromSoftware / Bandai Namco',
      },
      {
        slug: 'souls-openworld-dark-souls-bonfire',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'في سلسلة «دارك سولز» (Dark Souls)، ما اسم نقطة الاستراحة والحفظ الأيقونية ذات السيف المغروس فيها، والتي يستعيد اللاعب عندها صحته وتُعيد إحياء الأعداء العاديين؟',
        answerAr: 'مخيم النار (Bonfire)',
        acceptedAnswers: ['مخيم النار (Bonfire)', 'مخيم النار', 'بونفاير', 'البونفاير', 'Bonfire'],
        choicesAr: [
          'موقع النعمة (Site of Grace)',
          'الفانوس (Lantern)',
          'مخيم النار (Bonfire)',
          'تمثال النحات (Sculptor Idol)',
        ],
        hintsAr: [
          'يُعد إشعالها بعد رحلة شاقة لحظة الارتياح الأشهر في ألعاب السولز، وتُستخدم للسفر السريع لاحقاً.',
          'تلتف حول السيف اللولبي المغروس في منتصفها ألسنة لهب دافئة.',
        ],
        source: 'FromSoftware / Dark Souls',
      },
      {
        slug: 'souls-openworld-zelda-master-sword',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'في سلسلة «أسطورة زيلدا» (The Legend of Zelda)، ما اسم السلاح الأسطوري الذي يختار البطل «لينك» ويُعرف بلقب سيف طرد الشر؟',
        answerAr: 'سيف الماستر (Master Sword)',
        acceptedAnswers: [
          'سيف الماستر (Master Sword)',
          'سيف الماستر',
          'ماستر سورد',
          'السيف الأعظم',
          'Master Sword',
        ],
        choicesAr: [
          'سيف الترايفورس (Triforce Blade)',
          'سيف هايرول (Hyrule Sword)',
          'سيف الشيكاه (Sheikah Blade)',
          'سيف الماستر (Master Sword)',
        ],
        hintsAr: [
          'يتميز بمقبض أزرق مائل للبنفسجي ورموز ذهبية، ويُنتزع من قاعدته الحجرية في غابة الكوروك.',
          'في Breath of the Wild يتطلب انتزاعه امتلاك 13 قلباً كاملاً على الأقل.',
        ],
        source: 'Nintendo / The Legend of Zelda',
      },
      {
        slug: 'souls-openworld-rdr2-arthur-morgan',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'من هو بطل لعبة العالم المفتوح الشهيرة «ريد ديد ريدمبشن 2» (Red Dead Redemption 2) وعضو عصابة «فان دير ليند»؟',
        answerAr: 'آرثر مورغان',
        acceptedAnswers: ['آرثر مورغان', 'أرثر مورغان', 'آرثر مورجان', 'ارثر مورقن', 'Arthur Morgan'],
        choicesAr: ['آرثر مورغان', 'جون مارستون', 'داتش فان دير ليند', 'مايكا بيل'],
        hintsAr: [
          'يحمل دفتر يوميات يرسم فيه الحيوانات والمناظر الطبيعية التي يكتشفها خلال رحلاته.',
          'أدّى صوته وحركته الممثل روجر كلارك وفاز بجائزة أفضل أداء في حفل The Game Awards 2018.',
        ],
        source: 'Rockstar Games / Red Dead Redemption 2',
      },
      {
        slug: 'souls-openworld-rdr2-rockstar',
        difficulty: 200,
        mode: 'multiple_choice',
        promptAr:
          'ما اسم الشركة المطوّرة للعبة العالم المفتوح الشهيرة «ريد ديد ريدمبشن 2» الصادرة عام 2018؟',
        answerAr: 'روكستار غيمز (Rockstar Games)',
        acceptedAnswers: [
          'روكستار غيمز (Rockstar Games)',
          'روكستار غيمز',
          'روكستار',
          'Rockstar Games',
          'Rockstar',
        ],
        choicesAr: [
          'سي دي بروجكت ريد (CD Projekt Red)',
          'روكستار غيمز (Rockstar Games)',
          'بيثيسدا (Bethesda)',
          'يوبيسوفت (Ubisoft)',
        ],
        hintsAr: [
          'تُعد من أشهر شركات ألعاب العالم المفتوح ويحمل شعارها حرف R مع نجمة بارزة.',
          'استغرقت نحو ثماني سنوات في تطوير الجزء الثاني من ريد ديد بمشاركة استوديوهاتها حول العالم.',
        ],
        source: 'Rockstar Games',
      },
      {
        slug: 'souls-openworld-witcher3-geralt',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'ما اسم البطل الرئيسي في لعبة «ذا ويتشر 3: وايلد هانت» (The Witcher 3) المعروف بلقب «الذئب الأبيض» وصائد الوحوش المحترف؟',
        answerAr: 'غيرالت من ريفيا',
        acceptedAnswers: [
          'غيرالت من ريفيا',
          'جيرالت من ريفيا',
          'غيرالت',
          'جيرالت',
          'Geralt of Rivia',
          'Geralt',
        ],
        choicesAr: ['فيسمير', 'إيسكيل', 'غيرالت من ريفيا', 'لامبرت'],
        hintsAr: [
          'ينتمي إلى «مدرسة الذئب» ويجوب القارة باحثاً عن ابنته بالتبنّي «سيري».',
          'يتميز بشعره الأبيض الطويل وقلادة رأس الذئب المعدنية التي تهتز عند اقتراب السحر أو الوحوش.',
        ],
        source: 'CD Projekt Red / The Witcher 3',
      },
      {
        slug: 'souls-openworld-witcher3-cdpr',
        difficulty: 200,
        mode: 'multiple_choice',
        promptAr:
          'ما اسم الاستوديو البولندي الذي طوّر ثلاثية ألعاب «ذا ويتشر» (The Witcher) بما فيها الجزء الثالث الفائز بجائزة لعبة العام 2015؟',
        answerAr: 'سي دي بروجكت ريد (CD Projekt Red)',
        acceptedAnswers: [
          'سي دي بروجكت ريد (CD Projekt Red)',
          'سي دي بروجكت ريد',
          'سي دي بروجكت',
          'CD Projekt Red',
          'CDPR',
        ],
        choicesAr: [
          'فروم سوفتوير (FromSoftware)',
          'لاريان ستوديوز (Larian Studios)',
          'غوريلا غيمز (Guerrilla Games)',
          'سي دي بروجكت ريد (CD Projekt Red)',
        ],
        hintsAr: [
          'يقع مقره في العاصمة البولندية وارسو ويحمل شعاره طائراً أحمر اللون.',
          'اقتبس عالم لعبته الشهيرة من روايات الكاتب البولندي أندريه سابكوسكي.',
        ],
        source: 'CD Projekt Red',
      },
      {
        slug: 'souls-openworld-elden-ring-tarnished',
        difficulty: 200,
        mode: 'hint_ladder',
        promptAr:
          'في لعبة «إلدن رينغ» (Elden Ring)، ما اللقب الذي يُطلق على المنفيين العائدين بتوجيه من «النعمة»، ومن بينهم شخصية اللاعب نفسه؟',
        answerAr: 'المشوّهون (Tarnished)',
        acceptedAnswers: ['المشوّهون (Tarnished)', 'المشوهون', 'تارنشد', 'Tarnished'],
        choicesAr: [
          'المشوّهون (Tarnished)',
          'الصيادون (Hunters)',
          'الرماديون (Ashen One)',
          'الحراس (Wardens)',
        ],
        hintsAr: [
          'يسعى اللاعب بصفته واحداً منهم إلى جمع الشظايا الكبرى وترميم «خاتم إلدن».',
          'تُوجه إليهم الشخصيات في اللعبة دائماً بالنداء الشهير باللغة الإنجليزية عند كل حوار.',
        ],
        source: 'FromSoftware / Elden Ring',
      },
      {
        slug: 'souls-openworld-sekiro-wolf',
        difficulty: 200,
        mode: 'direct',
        promptAr:
          'ما اللقب الحركي الذي يُعرف به محارب «الشينوبي» ذو الذراع الاصطناعية بطل لعبة «سيكيرو: الظلال تموت مرتين» (Sekiro: Shadows Die Twice)؟',
        answerAr: 'الذئب (Wolf)',
        acceptedAnswers: ['الذئب (Wolf)', 'الذئب', 'وولف', 'أوكامي', 'Wolf', 'Okami'],
        choicesAr: ['النسر (Eagle)', 'الذئب (Wolf)', 'النمر (Tiger)', 'البومة (Owl)'],
        hintsAr: [
          'يُقسم على حماية سيده الصغير «كورو» في حقبة «سينغوكو» اليابانية الخيالية.',
          'يعني اسمه باليابانية «أوكامي»، وأطلق عليه إيشين لقب «سيكيرو» أي الحيوان ذو الذراع الواحدة.',
        ],
        source: 'FromSoftware / Sekiro',
      },
      // --- 400 (10) ---
      {
        slug: 'souls-openworld-elden-ring-lands-between',
        difficulty: 400,
        mode: 'direct',
        promptAr:
          'ما اسم العالم المفتوح الخيالي الشاسع الذي تدور فيه أحداث لعبة «إلدن رينغ» وتتوسطه الشجرة الذهبية العملاقة (Erdtree)؟',
        answerAr: 'الأراضي الوسطى (The Lands Between)',
        acceptedAnswers: [
          'الأراضي الوسطى (The Lands Between)',
          'الأراضي الوسطى',
          'لاندز بيتوين',
          'The Lands Between',
          'Lands Between',
        ],
        choicesAr: [
          'لوردان (Lordran)',
          'يارنام (Yharnam)',
          'الأراضي الوسطى (The Lands Between)',
          'لوثريك (Lothric)',
        ],
        hintsAr: [
          'تضم أقاليم شهيرة مثل «ليمغريف» و«ليورنيا البحيرات» و«كيليد» و«هضبة ألتوس».',
          'ساهم الروائي العالمي جورج آر. آر. مارتن في كتابة خلفيتها التاريخية وأساطيرها.',
        ],
        source: 'FromSoftware / Elden Ring',
      },
      {
        slug: 'souls-openworld-dark-souls-estus',
        difficulty: 400,
        mode: 'direct',
        promptAr:
          'في سلسلة «دارك سولز»، ما اسم القارورة الذهبية الشهيرة التي يشرب منها اللاعب لاستعادة نقاط صحته وتُعاد تعبئتها عند الاستراحة في مخيم النار؟',
        answerAr: 'قارورة الإيستوس (Estus Flask)',
        acceptedAnswers: [
          'قارورة الإيستوس (Estus Flask)',
          'قارورة الإيستوس',
          'إيستوس',
          'إستوس',
          'Estus Flask',
          'Estus',
        ],
        choicesAr: [
          'قارورة الدموع القرمزية (Crimson Tears)',
          'قنينة الشفاء (Healing Vial)',
          'قرع الشفاء (Healing Gourd)',
          'قارورة الإيستوس (Estus Flask)',
        ],
        hintsAr: [
          'يُسلّمها الفارس «أوسكار من أستورا» للاعب في بدايات الجزء الأول داخل المصحّة.',
          'تمتلئ بضوء اللهب الدافئ ويمكن رفع عدد شحناتها وقوتها خلال التقدم في اللعبة.',
        ],
        source: 'FromSoftware / Dark Souls',
      },
      {
        slug: 'souls-openworld-sekiro-posture',
        difficulty: 400,
        mode: 'multiple_choice',
        promptAr:
          'ما الآلية القتالية المحورية التي تميّز لعبة «سيكيرو» عن ألعاب السولز التقليدية، حيث يهدف اللاعب لملء شريط الخصم عبر الصدّ الدقيق (Deflect) لتوجيه ضربة حاسمة؟',
        answerAr: 'مقياس التوازن (Posture)',
        acceptedAnswers: ['مقياس التوازن (Posture)', 'مقياس التوازن', 'التوازن', 'بوستشر', 'Posture'],
        choicesAr: [
          'مقياس التوازن (Posture)',
          'مقياس اللياقة (Stamina)',
          'مقياس البصيرة (Insight)',
          'مقياس الغضب (Rage)',
        ],
        hintsAr: [
          'يظهر شريطه البرتقالي أعلى الشاشة للزعماء، وبمجرد امتلائه تنكسر دفاعات الخصم وتظهر نقطة حمراء.',
          'يُغني نظام القتال في سيكيرو عن شريط اللياقة التقليدي ويركز بالكامل على إيقاع السيوف والصدّ.',
        ],
        source: 'FromSoftware / Sekiro',
      },
      {
        slug: 'souls-openworld-zelda-totk-ultrahand',
        difficulty: 400,
        mode: 'multiple_choice',
        promptAr:
          'في لعبة «أسطورة زيلدا: دموع المملكة» (Tears of the Kingdom)، ما اسم القدرة الجديدة التي تتيح للينك إلصاق الأشياء معاً وبناء مركبات وآلات مبتكرة؟',
        answerAr: 'ألترا هاند (Ultrahand)',
        acceptedAnswers: ['ألترا هاند (Ultrahand)', 'ألترا هاند', 'اليد الخارقة', 'Ultrahand'],
        choicesAr: [
          'ماجنيسيس (Magnesis)',
          'ألترا هاند (Ultrahand)',
          'ستيسيس (Stasis)',
          'ريكول (Recall)',
        ],
        hintsAr: [
          'استوحت نينتندو اسمها من لعبة أطفال ميكانيكية حقيقية ابتكرها مهندسها «غونبي يوكوي» عام 1966.',
          'تستخدم غراءً أخضر متوهجاً لربط الجذوع والعجلات والمراوح لبناء طائرات وقوارب وعربات.',
        ],
        source: 'Nintendo / Tears of the Kingdom',
      },
      {
        slug: 'souls-openworld-zelda-korok-seeds',
        difficulty: 400,
        mode: 'hint_ladder',
        promptAr:
          'في لعبتي Breath of the Wild وTears of the Kingdom، ما المخلوقات الحرجية الصغيرة المختبئة بالمئات في أنحاء هايرول والتي تمنحك بذوراً لتوسيع سعة حقيبة أسلحتك؟',
        answerAr: 'الكوروك (Koroks)',
        acceptedAnswers: ['الكوروك (Koroks)', 'الكوروك', 'كوروك', 'Koroks', 'Korok'],
        choicesAr: [
          'البوكوبلين (Bokoblins)',
          'الغورون (Gorons)',
          'الكوروك (Koroks)',
          'الزورا (Zora)',
        ],
        hintsAr: [
          'تُغطي وجوهها أوراق شجر خضراء وتظهر بعبارتها المرحة «Yahaha!» عند حل ألغازها الصغيرة.',
          'يوجد منها 900 لغز مخفي في Breath of the Wild و1000 بذرة في Tears of the Kingdom.',
        ],
        source: 'Nintendo / The Legend of Zelda',
      },
      {
        slug: 'souls-openworld-rdr2-dutch-leader',
        difficulty: 400,
        mode: 'direct',
        promptAr:
          'في «ريد ديد ريدمبشن 2»، من هو الزعيم الكاريزمي للعصابة التي ينتمي إليها آرثر مورغان، والذي يكرّر دائماً أن لديه «خطة» للنجاة وبداية حياة جديدة؟',
        answerAr: 'داتش فان دير ليند',
        acceptedAnswers: ['داتش فان دير ليند', 'داتش', 'Dutch van der Linde', 'Dutch'],
        choicesAr: ['هوسيا ماثيوز', 'بيل ويليامسون', 'خافيير إسكويلا', 'داتش فان دير ليند'],
        hintsAr: [
          'تحمل العصابة بأكملها اسم عائلته، وكان يحلم بجمع ما يكفي من المال للسفر إلى جزيرة تاهيتي.',
          'أسس العصابة قبل سنوات طويلة بمساعدة رفيقه الحكيم هوسيا ماثيوز.',
        ],
        source: 'Rockstar Games / Red Dead Redemption 2',
      },
      {
        slug: 'souls-openworld-rdr2-dead-eye',
        difficulty: 400,
        mode: 'multiple_choice',
        promptAr:
          'ما اسم آلية إبطاء الزمن القتالية الشهيرة في «ريد ديد ريدمبشن 2» التي تتيح للاعب تحديد عدة أهداف بسرعة قبل إطلاق النار بدقة عالية؟',
        answerAr: 'عين الموت (Dead Eye)',
        acceptedAnswers: ['عين الموت (Dead Eye)', 'عين الموت', 'ديد آي', 'Dead Eye'],
        choicesAr: [
          'عين الموت (Dead Eye)',
          'عين النسر (Eagle Eye)',
          'رصاصة الزمن (Bullet Time)',
          'التصويب السريع (Quick Draw)',
        ],
        hintsAr: [
          'تتطور عبر مراحل القصة لتكشف نقاط الضعف الحيوية وتسمح بوضع علامات «X» حمراء على الأهداف.',
          'تختلف عن آلية التتبع البصري (Eagle Eye) التي تُستخدم للصيد واقتفاء آثار الحيوانات.',
        ],
        source: 'Rockstar Games / Red Dead Redemption 2',
      },
      {
        slug: 'souls-openworld-witcher3-roach',
        difficulty: 400,
        mode: 'direct',
        promptAr:
          'في لعبة «ذا ويتشر 3»، ما الاسم الثابت الذي يطلقه «غيرالت من ريفيا» على أي جواد يمتطيه خلال مغامراته؟',
        answerAr: 'روتش (Roach)',
        acceptedAnswers: ['روتش (Roach)', 'روتش', 'روش', 'Roach'],
        choicesAr: ['كيلبي (Kelpie)', 'روتش (Roach)', 'تورنت (Torrent)', 'شادومير (Shadowmere)'],
        hintsAr: [
          'يمكن استدعاؤه بالصفير في أي مكان تقريباً، واشتهر أحياناً بظهوره الطريف فوق أسطح المنازل.',
          'يرجع أصل اسمه في البولندية (Płotka) إلى نوع من الأسماك الصغيرة.',
        ],
        source: 'CD Projekt Red / The Witcher 3',
      },
      {
        slug: 'souls-openworld-witcher3-gwent',
        difficulty: 400,
        mode: 'hint_ladder',
        promptAr:
          'ما اسم لعبة البطاقات الاستراتيجية المصغّرة الشهيرة داخل «ذا ويتشر 3» التي حققت شعبية واسعة حتى أصدرت لها الشركة لعبة مستقلة قائمة بذاتها؟',
        answerAr: 'غوينت (Gwent)',
        acceptedAnswers: ['غوينت (Gwent)', 'غوينت', 'جوينت', 'Gwent'],
        choicesAr: [
          'هيرثستون (Hearthstone)',
          'تريبل ترياد (Triple Triad)',
          'غوينت (Gwent)',
          'أورلوغ (Orlog)',
        ],
        hintsAr: [
          'تُلعب عبر ثلاث جولات وتعتمد على جمع بطاقات فصائل القارة مثل الممالك الشمالية ونيلفغارد والوحوش.',
          'يمكن للاعب تحدي التجار والحدّادين والشخصيات الرئيسية فيها لبناء مجموعته الخاصة.',
        ],
        source: 'CD Projekt Red / The Witcher 3',
      },
      {
        slug: 'souls-openworld-witcher3-two-swords',
        difficulty: 400,
        mode: 'multiple_choice',
        promptAr:
          'يحمل «غيرالت» في «ذا ويتشر 3» سيفين على ظهره، أحدهما فولاذي للبشر والحيوانات العادية، فمِن أي معدن يُصنع السيف الثاني المخصّص للوحوش؟',
        answerAr: 'الفضة',
        acceptedAnswers: ['الفضة', 'فضة', 'السيف الفضي', 'Silver'],
        choicesAr: ['البرونز', 'الذهب', 'التيتانيوم', 'الفضة'],
        hintsAr: [
          'معدن أبيض لامع تُعرف به الأساطير القديمة كسلاح فعّال ضد المخلوقات الخارقة والوحوش.',
          'يمثّله شريط صحة أبيض للوحوش في اللعبة مقابل الشريط الأحمر الذي يناسبه السيف الفولاذي.',
        ],
        source: 'CD Projekt Red / The Witcher 3',
      },
      // --- 600 (10) ---
      {
        slug: 'souls-openworld-elden-ring-malenia',
        difficulty: 600,
        mode: 'hint_ladder',
        promptAr:
          'من هي الزعيمة الاختيارية الأسطورية في «إلدن رينغ» المعروفة بصعوبتها الفائقة وهجومها الدائري الشهير «Waterfowl Dance» وبعبارتها «أنا نصل ميكيلا»؟',
        answerAr: 'مالينيا (Malenia)',
        acceptedAnswers: ['مالينيا (Malenia)', 'مالينيا', 'Malenia', 'Malenia Blade of Miquella'],
        choicesAr: ['مالينيا (Malenia)', 'راني (Ranni)', 'ميلينا (Melina)', 'رينالا (Rennala)'],
        hintsAr: [
          'تختبئ في أعماق شجرة «هاليغتري» (Haligtree) وتستعيد جزءاً من صحتها مع كل ضربة تصيبك حتى لو صددتها بالدرع.',
          'اشتهر لاعب أسطوري بلقب «Let Me Solo Her» بمساعدة آلاف اللاعبين على هزيمتها.',
        ],
        source: 'FromSoftware / Elden Ring',
      },
      {
        slug: 'souls-openworld-miyazaki-director',
        difficulty: 600,
        mode: 'direct',
        promptAr:
          'من هو المخرج الياباني ورئيس استوديو «فروم سوفتوير» الذي أخرج ألعاب «دارك سولز» و«بلودبورن» و«سيكيرو» و«إلدن رينغ»؟',
        answerAr: 'هيديتاكا ميازاكي',
        acceptedAnswers: ['هيديتاكا ميازاكي', 'ميازاكي', 'Hidetaka Miyazaki', 'Miyazaki'],
        choicesAr: ['هيديو كوجيما', 'هيديتاكا ميازاكي', 'شينجي ميكامي', 'يوكو تارو'],
        hintsAr: [
          'بدأ مسيرته كمخرج بإنقاذ مشروع «ديمونز سولز» (Demon\'s Souls) عام 2009 فأطلق نوع ألعاب السولزلايك.',
          'اختارته مجلة «تايم» عام 2023 ضمن قائمة أكثر 100 شخصية تأثيراً في العالم.',
        ],
        source: 'FromSoftware Official Biography',
      },
      {
        slug: 'souls-openworld-dark-souls-anor-londo',
        difficulty: 600,
        mode: 'direct',
        promptAr:
          'في «دارك سولز»، ما اسم المدينة الذهبية الشاهقة الشهيرة بكاتدرائيتها العظيمة وبمعركة الزعيمين الثنائيين «أورنستاين وسموغ»؟',
        answerAr: 'أنور لوندو (Anor Londo)',
        acceptedAnswers: ['أنور لوندو (Anor Londo)', 'أنور لوندو', 'انور لوندو', 'Anor Londo'],
        choicesAr: [
          'بلايت تاون (Blighttown)',
          'فايرلينك شراين (Firelink Shrine)',
          'أنور لوندو (Anor Londo)',
          'سينز فورترس (Sen\'s Fortress)',
        ],
        hintsAr: [
          'يصل إليها اللاعب محمولاً بأجنحة مخلوقات مجنّحة بعد تجاوز قلعة «سين» وتجاوز رماة السهام الفضيين.',
          'عادت للظهور مغطاة بالثلوج والظلام لاحقاً في الجزء الثالث Dark Souls III.',
        ],
        source: 'FromSoftware / Dark Souls',
      },
      {
        slug: 'souls-openworld-dark-souls-solaire',
        difficulty: 600,
        mode: 'hint_ladder',
        promptAr:
          'في الجزء الأول من «دارك سولز»، من هو الفارس المحبوب ذو الدرع المزين برسمة الشمس والذي يشتهر بتحيته الأيقونية في عالم الألعاب (Praise the Sun)؟',
        answerAr: 'سولير من أستورا (Solaire)',
        acceptedAnswers: [
          'سولير من أستورا (Solaire)',
          'سولير من أستورا',
          'سولير',
          'Solaire',
          'Solaire of Astora',
        ],
        choicesAr: [
          'سيغماير من كاتارينا (Siegmeyer)',
          'أرتورياس (Artorias)',
          'أندريه من أستورا (Andre)',
          'سولير من أستورا (Solaire)',
        ],
        hintsAr: [
          'يمنح اللاعب «حجر الإشارة الأبيض» للاستدعاء التعاوني ويساعده في معارك زعماء شهيرة مثل الغارغويلز.',
          'اشتق اسمه من الكلمة اللاتينية والفرنسية المرتبطة بالشمس.',
        ],
        source: 'FromSoftware / Dark Souls',
      },
      {
        slug: 'souls-openworld-dark-souls-gwyn',
        difficulty: 600,
        mode: 'multiple_choice',
        promptAr:
          'من هو الزعيم النهائي في الجزء الأول من «دارك سولز» (2011) والذي يُلقّب بـ«حاكم الرماد» (Lord of Cinder)؟',
        answerAr: 'غوين (Gwyn)',
        acceptedAnswers: ['غوين (Gwyn)', 'غوين', 'جوين', 'Gwyn', 'Gwyn Lord of Cinder'],
        choicesAr: ['غوين (Gwyn)', 'نيتو (Nito)', 'سيث (Seath)', 'مانوس (Manus)'],
        hintsAr: [
          'يواجهه اللاعب في «فرن الشعلة الأولى» (Kiln of the First Flame) حاملاً سيفاً مشتعلاً ضخماً.',
          'تشتهر معركته بأن هجماته قابلة للصدّ والرد (Parry) على خلاف معظم زعماء الجزء الأول.',
        ],
        source: 'FromSoftware / Dark Souls',
      },
      {
        slug: 'souls-openworld-bloodborne-yharnam',
        difficulty: 600,
        mode: 'direct',
        promptAr:
          'ما اسم المدينة القوطية المظلمة التي تدور فيها أحداث لعبة «بلودبورن» (Bloodborne) الحصرية لجهاز بلايستيشن 4 من تطوير فروم سوفتوير؟',
        answerAr: 'يارنام (Yharnam)',
        acceptedAnswers: ['يارنام (Yharnam)', 'يارنام', 'Yharnam'],
        choicesAr: [
          'بوليتاريا (Boletaria)',
          'يارنام (Yharnam)',
          'أشينا (Ashina)',
          'درانغليك (Drangleic)',
        ],
        hintsAr: [
          'استُلهمت عمارتها الفيكتورية وأبراجها الحجرية وجسورها من مدن أوروبية تاريخية مثل براغ وإدنبرة.',
          'يبدأ فيها اللاعب رحلته ليلة «الصيد» مسلحاً بأسلحة متحوّلة (Trick Weapons) ومسدس للصدّ.',
        ],
        source: 'FromSoftware / Bloodborne',
      },
      {
        slug: 'souls-openworld-sekiro-goty-2019',
        difficulty: 600,
        mode: 'closest_wins',
        promptAr:
          'في أي عام صدرت لعبة «سيكيرو: الظلال تموت مرتين» (Sekiro: Shadows Die Twice) وفازت فيه بجائزة لعبة العام في حفل The Game Awards؟',
        answerAr: '2019',
        acceptedAnswers: ['2019', '٢٠١٩', 'عام 2019'],
        choicesAr: ['2017', '2018', '2019', '2020'],
        numericAnswer: 2019,
        numericUnitAr: 'عام',
        hintsAr: [
          'أُطلقت يوم 22 مارس من نشر أكتيفيجن، وجاءت بعد ثلاث سنوات من إصدار Dark Souls III.',
          'تفوّقت على ألعاب كبرى في ذلك العام مثل Death Stranding وControl وResident Evil 2 Remake.',
        ],
        source: 'FromSoftware / The Game Awards 2019',
      },
      {
        slug: 'souls-openworld-zelda-zonai-civilization',
        difficulty: 600,
        mode: 'multiple_choice',
        promptAr:
          'في «أسطورة زيلدا: دموع المملكة» (2023)، ما اسم الحضارة السماوية القديمة التي تنتمي إليها الأجهزة الميكانيكية والبطاريات التي يستخدمها لينك لبناء الآلات؟',
        answerAr: 'الزوناي (Zonai)',
        acceptedAnswers: ['الزوناي (Zonai)', 'الزوناي', 'زوناي', 'Zonai'],
        choicesAr: [
          'الشيكاه (Sheikah)',
          'الهيليان (Hylians)',
          'الغيرودو (Gerudo)',
          'الزوناي (Zonai)',
        ],
        hintsAr: [
          'كان «راورو» (Rauru) أول ملك لمملكة هايرول ينتمي إلى هذه الحضارة ويمنح لينك ذراعه اليمنى.',
          'تنتشر أجهزتها مثل المراوح والصواريخ والعجلات داخل موزّعات كروية على الجزر السماوية.',
        ],
        source: 'Nintendo / Tears of the Kingdom',
      },
      {
        slug: 'souls-openworld-witcher3-kaer-morhen',
        difficulty: 600,
        mode: 'direct',
        promptAr:
          'في «ذا ويتشر 3»، ما اسم القلعة الجبلية القديمة التي تُعد معقل «مدرسة الذئب» ومكان تدريب غيرالت وسيري؟',
        answerAr: 'كاير مورين (Kaer Morhen)',
        acceptedAnswers: ['كاير مورين (Kaer Morhen)', 'كاير مورين', 'كير مورهن', 'Kaer Morhen'],
        choicesAr: [
          'كاير مورين (Kaer Morhen)',
          'نوفيغراد (Novigrad)',
          'فيزيما (Vizima)',
          'بوكلير (Beauclair)',
        ],
        hintsAr: [
          'يشرف على إدارتها المعلم المخضرم «فيسمير» وتقع في أعالي جبال مملكة كايدوين.',
          'تشهد أسوارها إحدى أعظم المعارك الدفاعية في القصة ضد «الصيد البري» (Wild Hunt).',
        ],
        source: 'CD Projekt Red / The Witcher 3',
      },
      {
        slug: 'souls-openworld-rdr2-john-marston',
        difficulty: 600,
        mode: 'multiple_choice',
        promptAr:
          'في «ريد ديد ريدمبشن 2» التي تدور أحداثها زمنياً قبل الجزء الأول، من هو بطل الجزء الأول (2010) الذي يرافق آرثر مورغان ثم يتحكم به اللاعب في الخاتمة (Epilogue)؟',
        answerAr: 'جون مارستون',
        acceptedAnswers: ['جون مارستون', 'مارستون', 'John Marston', 'Marston'],
        choicesAr: ['جاك مارستون', 'جون مارستون', 'تشارلز سميث', 'سادي أدلر'],
        hintsAr: [
          'يحمل ندبتين مميزتين على خده الأيمن إثر هجوم ذئاب في الجبال الثلجية بداية القصة.',
          'يبني في خاتمة اللعبة مزرعته الشهيرة «بيتشرز هوب» (Beecher\'s Hope) ليعيش فيها مع زوجته أبيغيل وابنه جاك.',
        ],
        source: 'Rockstar Games / Red Dead Redemption 2',
      },
    ],
  },
];

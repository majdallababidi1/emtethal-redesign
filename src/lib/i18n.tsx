import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "ar" | "en";
type Dict = Record<string, string>;

const AR: Dict = {
  // Nav
  "nav.home": "الرئيسية",
  "nav.how": "كيف يعمل",
  "nav.sectors": "القطاعات",
  "nav.pricing": "أسعارنا",
  "nav.about": "من نحن",
  "nav.contact": "تواصل معنا",
  "nav.cta": "احجز عرضك التجريبي",

  // Hero
  "hero.eyebrow": "لقطاع الأغذية والضيافة",
  "hero.title": "حلول ذكية لإدارة الجودة والإمتثال في قطاع الضيافة",
  "hero.desc":
    "كاميرات، حساسات، وذكاء اصطناعي يراقبون فروعك على مدار الساعة نيابةً عنك، مع تنبيهات فورية وتقارير ذكية لتبقى مطلعًا وتتحكم بالعمليات في منشأتك بسهولة من أي مكان",
  "hero.cta": "احجز عرضك التجريبي",

  // Features
  "features.eyebrow": "الميزات",
  "features.title": "كل ما تحتاجه لإدارة الامتثال",
  "features.desc": "أدوات متكاملة تساعدك على تنفيذ ومتابعة عمليات التفتيش بكفاءة عالية",
  "features.1.t": "إدارة الزيارات",
  "features.1.d": "جدولة وتوزيع الزيارات التفتيشية تلقائياً على المفتشين مع متابعة لحظية لحالة الزيارة و التنفيذ.",
  "features.2.t": "قوائم تفتيش مخصصة",
  "features.2.d": "أنشئ قوائم فحص مخصصة لكل نوع منشأة كيفما شئت — مطاعم، مصانع أغذية، أو خدمات تموين —",
  "features.3.t": "توثيق بالصور",
  "features.3.d": "التقط صور المخالفات من الموقع مباشرة واربطها بعناصر قائمة الفحص مع طابع زمني وموقع تلقائي.",
  "features.4.t": "إدارة المخالفات",
  "features.4.d": "رصد المخالفات تلقائياً وتصنيفها حسب الخطورة مع تعيين إجراءات تصحيحية ومتابعة الإغلاق.",
  "features.5.t": "تقارير وتحليلات",
  "features.5.d": "تقارير تلقائية بدرجة الامتثال مع تحليلات تكشف أنماط المخالفات المتكررة وفرص التحسين.",
  "features.6.t": "تنبيهات فورية",
  "features.6.d": "إشعارات تلقائية بالمخالفات الحرجة والمهام المتأخرة تصل للمسؤول فوراً قبل تفاقم المشكلة.",

  // Consulting
  "consult.eyebrow": "للشركات الاستشارية",
  "consult.title": "منصة واحدة تُغنيك عن الأوراق وملفات الإكسل",
  "consult.desc":
    "أدِر عمليات التفتيش والامتثال لجميع عملائك من نظام رقمي واحد — بقوائم فحص جاهزة، وتقارير مخصصة، ولوحات تحكم مصممة لطبيعة عملك الاستشاري.",
  "consult.1.t": "تقارير ولوحات تحكم مخصصة",
  "consult.1.d": "خصّص لوحة التحكم والتقارير بعلامتك التجارية — والذكاء الاصطناعي يلخّص ويترجم تلقائياً.",
  "consult.2.t": "وصول العملاء والتكاملات",
  "consult.2.d": "امنح عملاءك وصولاً مباشراً للتقارير، واربط كاميراتهم وحساساتهم بالمنصة لحظياً.",
  "consult.3.t": "مكتبة قوائم الفحص",
  "consult.3.d": "ستخدم قوائم المنصة الجاهزة أو ارفع قوائمك الخاصة — مع تحديثات مستمرة",

  // CTA
  "cta.eyebrow": "جاهز للبدء؟",
  "cta.title": "ابدأ إدارة التفتيش والامتثال بشكل أسهل",
  "cta.desc": "نُمكّنك من تنفيذ التفتيش، متابعة المخالفات، وإصدار التقارير من نظام واحد يساعدك على العمل بكفاءة أعلى.",
  "cta.btn": "تحدّث مع فريق المبيعات",
  "cta.b1": "إعداد سريع",
  "cta.b2": "دون بطاقة ائتمان",
  "cta.b3": "تجربة مجانية لمدة 14 يوم",

  // Mobile
  "mobile.eyebrow": "تطبيق الموبايل",
  "mobile.title": "التفتيش من أرض الواقع",
  "mobile.desc": "نُمكّن فرقك من تنفيذ التفتيش بالكامل من الموبايل، بدون أوراق، مع مزامنة فورية للنظام.",
  "mobile.gplay": "حمل من Google Play",
  "mobile.appstore": "حمل من the App Store",
  "mobile.1.t": "يعمل بدون إنترنت",
  "mobile.1.d": "يمكن تنفيذ التفتيش في أي وقت، وتتم مزامنة البيانات تلقائيًا عند الاتصال.",
  "mobile.2.t": "توثيق بالصور والملاحظات",
  "mobile.2.d": "التقاط الصور وربطها مباشرة بعناصر التفتيش داخل التقرير.",
  "mobile.3.t": "تواصل مباشر من داخل النظام",
  "mobile.3.d": "ناقش المخالفات وتابع الإجراءات التصحيحية مع فريقك عبر شات مدمج",
  "mobile.4.t": "تحديد الموقع تلقائيًا",
  "mobile.4.d": "تسجيل موقع كل زيارة عبر GPS لضمان التواجد الفعلي ودقة تنفيذ التفتيش.",

  // FAQ
  "faq.eyebrow": "الأسئلة الشائعة",
  "faq.title": "كل ما تحتاج معرفته قبل البدء",
  "faq.desc": "أجوبة مباشرة تساعدك على اتخاذ القرار بثقة.",
  "faq.q1": "هل أحتاج إلى الدخول المستمر للمنصة لمراقبة قياسات الحساسات؟",
  "faq.q2": "هل احتاج تغيير الكاميرات التي لدي لاستخدام قدرات المراقبة بالذكاء الصناعي؟",
  "faq.q3": "ما الذي يميز نظام الكاميرات الذكية عن التفتيش التقليدي؟",
  "faq.q4": "كيف تحافظ المنصة على أمن البيانات والخصوصية؟",
  "faq.q5": "هل امتثال مرتبطة مباشرة بوزارة البلديات بحيث إذا رصدت مخالفة يتم تسجيل غرامة رسمية؟",
  "faq.q6": "هل النظام متوافق مع اشتراطات هيئة الغذاء والدواء السعودية (SFDA)؟",

  // Partners / Testimonials
  "partners.title": "شركاؤنا",
  "test.eyebrow": "موثوق به من قبل فرق التشغيل",
  "test.title": "نتائج حقيقية على أرض الواقع",
  "test.quote":
    "موقع احترافي و خدمة عملاء راقية, استخدام المنصة والمعلومات و النتائج التي تظهر سهلة و واضحة جدا و لديهم سرعة و استجابة في الدعم و خدمات جيدة و ميزات مدعومة بالذكاء الصناعي",
  "test.name": "الدكتور أحمد راضي",
  "test.role": "مستشار جودة",

  // Footer
  "foot.brand": "منصة متكاملة لإدارة التفتيش والامتثال",
  "foot.tag": "حلول ذكية لإدارة الجودة والامتثال في قطاع الضيافة",
  "foot.links": "روابط",
  "foot.demo": "احجز نسختك التجربية",
  "foot.pricing": "اسعارنا",
  "foot.legal": "قانوني",
  "foot.privacy": "الخصوصية",
  "foot.terms": "سياسة الاستخدام",
  "foot.contact": "التواصل",
  "foot.addr": "حي الربيع، شارع المشرقة، مبنى رقم 8479، وحدة رقم 12، الرياض",
  "foot.compliant": "مسجل ومتوافق",
  "foot.rights": "جميع الحقوق محفوظة © ٢٠٢٦ امتثال",

  // Pricing page
  "price.eyebrow": "عروض أسعار مخصصة",
  "price.title": "احصل على عرض سعر",
  "price.desc":
    "لا تدفع مقابل باقة لا تحتاجها. كل مشروع له احتياجه الخاص، لذلك نجهز لك عرض سعر مخصص بناءً على أهدافك، حجم العمل، والخدمات المطلوبة فعليًا. شاركنا التفاصيل، وسنقترح لك الحل الأنسب مع عرض واضح يشمل التكلفة، نطاق العمل، والمدة المتوقعة — بدون تكاليف مخفية أو التزام مسبق.",
  "price.how.eyebrow": "كيف يعمل",
  "price.how.title": "كيف نجهّز عرضك؟",
  "price.how.desc": "ثلاث خطوات واضحة من لحظة تواصلك معنا حتى تسلّم عرضك المخصص.",
  "price.step1.n": "٠١",
  "price.step1.t": "نفهم احتياجك",
  "price.step1.d": "نراجع تفاصيل مشروعك والخدمة المطلوبة بعناية لفهم التحديات التي تواجهها.",
  "price.step2.n": "٠٢",
  "price.step2.t": "نحدد الحل الأنسب",
  "price.step2.d": "نقترح ما تحتاجه فعلاً بدون إضافات غير ضرورية أو تكاليف زائدة.",
  "price.step3.n": "٠٣",
  "price.step3.t": "نرسل عرضاً واضحاً",
  "price.step3.d": "تحصل على تكلفة مفصلة، نطاق عمل واضح، ومدة تنفيذ متوقعة دون أي غموض.",
  "price.why.eyebrow": "لماذا تختارنا",
  "price.why.title": "لماذا تطلب عرض سعر معنا؟",
  "price.why.1.t": "عرض مخصص لاحتياجك",
  "price.why.1.d": "لا قوالب جاهزة. كل عرض يُصمم خصيصًا بناءً على حجم مشروعك، قطاعك، وأهدافك.",
  "price.why.2.t": "بدون تكاليف مخفية",
  "price.why.2.d": "ما تراه هو ما تدفعه. نؤمن بالشفافية الكاملة في كل بنود التسعير.",
  "price.why.3.t": "بدون التزام مسبق",
  "price.why.3.d": "طلب العرض لا يعني الالتزام. أنت حر في اتخاذ قرارك بعد الاطلاع على التفاصيل.",
  "price.why.4.t": "توضيح كامل لما يشمله السعر",
  "price.why.4.d": "كل بند في العرض موضح ومفصل حتى تعرف بالضبط ما الذي تحصل عليه.",
  "price.why.5.t": "توصية بالحل الأنسب، وليس الأغلى",
  "price.why.5.d": "هدفنا مصلحتك على المدى البعيد، لذلك نوصي بما يناسبك حقًا.",

  // Form
  "form.name": "الاسم بالكامل",
  "form.phone": "رقم الجوال",
  "form.email": "البريد الالكتروني",
  "form.job": "المسمي الوظيفي",
  "form.company": "اسم المنشأة",
  "form.msg": "خلّينا نفهم احتياجك…",
  "form.submit": "إرسال الطلب",
  "form.contactus": "تواصل معنا",

  // About page
  "about.eyebrow": "من نحن",
  "about.title": "نُعيد تعريف الامتثال الغذائي بالتقنية والبيانات",
  "about.desc":
    "امتثال منصة سعودية متخصصة في حلول المراقبة الذكية وإدارة الامتثال لقطاع الأغذية والضيافة، تجمع بين الكاميرات، الحساسات، والذكاء الاصطناعي لمساعدة المنشآت على مراقبة الفروع، توثيق المخالفات، وتحسين جودة التشغيل لحظيًا.",
  "about.vision.t": "رؤية السعودية ٢٠٣٠",
  "about.vision.p1":
    "ندعم التحول الرقمي لقطاع الضيافة بما يتوافق مع مستهدفات رؤية السعودية 2030، التي ترتكز على تنويع الاقتصاد، وتمكين القطاع الخاص، وتعزيز الاستدامة، ورفع جودة الحياة — من خلال تطوير معايير السلامة الغذائية، وتحسين كفاءة العمليات التشغيلية، ورفع مستوى الامتثال والرقابة.",
  "about.vision.p2":
    "كما نعمل على تمكين المنشآت الوطنية ببيانات لحظية دقيقة تدعم اتخاذ القرار بشكل أسرع وأكثر فاعلية، وتفتح آفاقًا جديدة للنمو والتوسع وفق أفضل الممارسات العالمية.",
  "about.vision.p3":
    "ونسهم في بناء منظومة رقمية متكاملة تعزز الشفافية، وتدعم الابتكار، وترفع من جاهزية القطاع لمواكبة التغيرات المتسارعة، بما يعزز تنافسية قطاع الضيافة، ويدعم مكانة المملكة كوجهة سياحية واستثمارية رائدة على المستوى الإقليمي والعالمي.",
  "about.story.t": "كيف بدأت امتثال",
  "about.story.d":
    "في قطاع الأغذية والضيافة، الاعتماد على التفتيش التقليدي وحده لا يكفي لضمان جودة التشغيل. كثير من المخالفات تحدث بين الزيارات، وبعضها لا يتم توثيقه في الوقت المناسب. من هنا جاءت امتثال: منصة سعودية انطلقت من الرياض عام 2024 لتحويل الامتثال من عبء تشغيلي يومي إلى نظام ذكي يساعد الفرق على الرصد، التوثيق، التنبيه، والمتابعة من مكان واحد.",
  "about.mission.t": "رسالتنا",
  "about.mission.d":
    "تمكين منشآت الأغذية والضيافة من مراقبة الامتثال والجودة بشكل لحظي، من خلال حلول تقنية تقلل الأخطاء البشرية، تسرّع اكتشاف المخالفات، وتحوّل البيانات التشغيلية إلى قرارات واضحة وقابلة للتنفيذ.",
  "about.vision2.t": "رؤيتنا",
  "about.vision2.d":
    "أن نكون المنصة السعودية الرائدة في رقمنة الامتثال التشغيلي وسلامة الغذاء، ودعم المنشآت في بناء بيئات تشغيل أكثر أمانًا، كفاءة، واستعدادًا للرقابة.",
  "about.join.t": "انضم إلى فريق امتثال",
  "about.join.d":
    "هل أنت شغوف بالابتكار وترغب في إحداث فرق حقيقي؟ نحن في امتثال نبحث عن مواهب مميزة للانضمام إلى فريقنا والمساهمة في تطوير حلول ذكية لمراقبة الامتثال والجودة في قطاع الأغذية والضيافة",
  "about.join.cta": "أرسل سيرتك الذاتية",
  "about.perk.1.t": "تطوير مستمر",
  "about.perk.1.d": "ندعم التعلم والتطور لنحقق إمكاناتك.",
  "about.perk.2.t": "فريق ملهم",
  "about.perk.2.d": "نعمل معًا بروح واحدة لتحقيق أهداف مشتركة.",
  "about.perk.3.t": "فرص متنوعة",
  "about.perk.3.d": "فرص وظيفية في مجالات متعددة وتحديات جديدة.",
  "about.perk.4.t": "ثقافة التقدير",
  "about.perk.4.d": "نقدر إنجازاتك ونحتفي بنجاحاتك.",

  // Contact page
  "contact.eyebrow": "احجز عرضك التجريبي",
  "contact.title": "احجز عرضك التجريبي واكتشف مستقبل الامتثال الذكي",
  "contact.desc":
    "شاهد كيف تساعدك منصة امتثال على مراقبة منشأتك عبر الحساسات الذكية، الكاميرات المدعومة بالذكاء الاصطناعي، والتقارير الفورية — كل ذلك في تجربة عملية مصممة لتحسين الامتثال وتقليل المخاطر التشغيلية.",

  // Privacy page
  "priv.eyebrow": "سياسة الخصوصية",
  "priv.title": "سياسة الخصوصية",
  "priv.desc":
    "في امتثال، نلتزم بحماية خصوصية عملائنا وضمان أمن جميع البيانات التشغيلية والمعلومات الحساسة الخاصة بمنشآتهم. تم تصميم أنظمتنا وفق أعلى معايير الحماية لضمان استخدام آمن وموثوق.",
  "priv.s1.t": "تعريف الشركة ونطاق السياسة",
  "priv.s1.p1":
    "تُصدر هذه السياسة عن شركة امتثال، المسجّلة في المملكة العربية السعودية ومقرّها الرياض، والمتخصصة في تقديم حلول المراقبة الذكية وإدارة الامتثال لقطاع الأغذية والضيافة.",
  "priv.s1.p2":
    "تسري هذه السياسة على جميع المستخدمين الذين يتفاعلون مع منصتنا الرقمية، وتطبيق الجوال، والأجهزة المتصلة (الكاميرات والحساسات البيئية)، وموقعنا الإلكتروني. باستخدامك لخدماتنا، فإنك توافق على الشروط الواردة في هذه السياسة.",
  "priv.s2.t": "البيانات التي نجمعها",
  "priv.s2.1.t": "بيانات الحساب",
  "priv.s2.1.d": "الاسم، البريد الإلكتروني، رقم الجوال، الجهة المنتسب إليها، وبيانات تسجيل الدخول",
  "priv.s2.2.t": "رصد المخالفات وتحليلها",
  "priv.s2.2.d": "بيانات المخالفات المرصودة وتحليلها لتوليد تقارير ولوحات متابعة الامتثال.",
  "priv.s2.3.t": "بيانات الموقع (GPS)",
  "priv.s2.3.d": "يُسجّل تطبيق الجوال موقع المفتش لحظة تنفيذ الزيارة الميدانية للتحقق من التواجد الفعلي.",
  "priv.s2.4.t": "الصور والتوثيق",
  "priv.s2.4.d": "صور المخالفات الملتقطة أثناء التفتيش، مرفقة بطابع زمني وبيانات الموقع.",
  "priv.s2.5.t": "بيانات الحساسات",
  "priv.s2.5.d": "قراءات درجات الحرارة والرطوبة في مناطق التخزين والتحضير على مدار الساعة.",
  "priv.s2.6.t": "لقطات الكاميرات",
  "priv.s2.6.d": "مقاطع الفيديو وصور الرصد الآلي للمخالفات داخل المنشآت المشتركة في المنصة.",
  "priv.s3.t": "أغراض استخدام البيانات",
  "priv.s3.1": "تشغيل منصة إدارة التفتيش والامتثال وتقديم وظائفها كاملة.",
  "priv.s3.2": "جدولة الزيارات التفتيشية وتوزيعها على المفتشين بشكل آلي.",
  "priv.s3.3": "توليد تقارير الامتثال وتلخيصها بواسطة الذكاء الاصطناعي.",
  "priv.s3.4": "رصد المخالفات تلقائيًا وإرسال التنبيهات الفورية للمسؤولين",
  "priv.s3.5": "تحليل أنماط المخالفات لتقديم توصيات تحسين استباقية.",
  "priv.s3.6": "التواصل معك بشأن الحساب والخدمة والتحديثات التقنية.",
  "priv.s4.t": "الكاميرات الذكية والحساسات البيئية",
  "priv.s4.1": "تُسجَّل اللقطات المرئية داخل المنشآت الخاضعة للرقابة وتُحفظ على خوادم آمنة مُشفَّرة.",
  "priv.s4.2": "لا تستهدف الكاميرات أفرادًا بعينهم لأغراض شخصية، بل تُركّز على رصد مخالفات السلامة الغذائية والتشغيلية.",
  "priv.s4.3": "تُبلَّغ المنشآت المشتركة بوجود الكاميرات وأغراض تشغيلها ضمن اتفاقية الخدمة.",
  "priv.s4.4": "قراءات الحساسات (حرارة، رطوبة) هي بيانات بيئية غير شخصية وتُستخدم لأغراض السلامة الغذائية حصرًا.",
  "priv.s4.5": "لا تُنقَل لقطات الكاميرات خارج المنصة إلا لأغراض الجهات الرقابية عند الطلب الرسمي.",
  "priv.s5.t": "أمان البيانات وحمايتها",
  "priv.s5.1.t": "تشفير البيانات",
  "priv.s5.1.d": "تشفير TLS 1.3 لجميع البيانات أثناء النقل، وتشفير AES-256 للبيانات المخزّنة.",
  "priv.s5.2.t": "التحكم بالوصول",
  "priv.s5.2.d": "نظام صلاحيات دقيق يضمن وصول كل مستخدم إلى بيانات منشأته فقط.",
  "priv.s5.3.t": "مراقبة الأنظمة",
  "priv.s5.3.d": "مراقبة مستمرة على مدار الساعة للكشف المبكر عن أي نشاط غير مصرّح به.",
  "priv.s5.4.t": "النسخ الاحتياطي",
  "priv.s5.4.d": "نسخ احتياطية منتظمة ومشفَّرة لضمان استمرارية الخدمة وعدم ضياع البيانات.",
  "priv.s6.t": "حقوقك كمستخدم",
  "priv.s6.1.t": "حق الاطلاع",
  "priv.s6.1.d": "طلب الاطلاع على بياناتك المحفوظة لدينا.",
  "priv.s6.2.t": "حق التصحيح",
  "priv.s6.2.d": "طلب تصحيح أي بيانات غير دقيقة أو مكتملة.",
  "priv.s6.3.t": "حق الحذف",
  "priv.s6.3.d": "طلب حذف بياناتك وفق الشروط والاستثناءات النظامية.",
  "priv.s6.4.t": "حق النقل",
  "priv.s6.4.d": "استلام نسخة من بياناتك بصيغة قابلة للقراءة الآلية.",
  "priv.s6.5.t": "حق الاعتراض",
  "priv.s6.5.d": "الاعتراض على معالجة بياناتك في حالات معينة.",
  "priv.s6.6.t": "حق التقييد",
  "priv.s6.6.d": "طلب تقييد معالجة بياناتك في حالات بعينها.",
  "priv.s7.t": "التحديثات على السياسة",
  "priv.s7.1": "نُبلّغك بالتحديثات عبر البريد الإلكتروني المسجّل لديك.",
  "priv.s7.2": "نعرض إشعارًا واضحًا داخل المنصة لمدة لا تقل عن أسبوعين.",
  "priv.s7.3": "نُحدّث تاريخ \"آخر تحديث\" في أعلى هذه الصفحة.",
};

const EN: Dict = {
  "nav.home": "Home",
  "nav.how": "How it works",
  "nav.sectors": "Sectors",
  "nav.pricing": "Pricing",
  "nav.about": "About",
  "nav.contact": "Contact",
  "nav.cta": "Book a demo",

  "hero.eyebrow": "For the Food & Hospitality sector",
  "hero.title": "Smart solutions for quality and compliance management in hospitality",
  "hero.desc":
    "Cameras, sensors, and AI monitor your branches 24/7 on your behalf, with instant alerts and smart reports so you stay informed and control operations from anywhere.",
  "hero.cta": "Book a demo",

  "features.eyebrow": "Features",
  "features.title": "Everything you need to manage compliance",
  "features.desc": "Integrated tools that help you run and track inspections with high efficiency.",
  "features.1.t": "Visit management",
  "features.1.d":
    "Automatically schedule and assign inspection visits to inspectors with live tracking of visit status and execution.",
  "features.2.t": "Custom checklists",
  "features.2.d":
    "Create custom checklists for every facility type as you wish — restaurants, food factories, or catering services.",
  "features.3.t": "Photo documentation",
  "features.3.d":
    "Capture violation photos on-site and link them to checklist items with automatic timestamp and location.",
  "features.4.t": "Violation management",
  "features.4.d":
    "Automatically detect violations, classify by severity, assign corrective actions, and track closure.",
  "features.5.t": "Reports & analytics",
  "features.5.d":
    "Automatic compliance-score reports with analytics that reveal recurring violation patterns and improvement opportunities.",
  "features.6.t": "Instant alerts",
  "features.6.d":
    "Automatic notifications for critical violations and overdue tasks reach the responsible person instantly before the problem escalates.",

  "consult.eyebrow": "For consulting firms",
  "consult.title": "One platform that replaces paperwork and Excel files",
  "consult.desc":
    "Manage inspection and compliance operations for all your clients from a single digital system — with ready checklists, custom reports, and dashboards designed for your consulting practice.",
  "consult.1.t": "Custom reports & dashboards",
  "consult.1.d":
    "Customize the dashboard and reports with your brand — AI summarizes and translates automatically.",
  "consult.2.t": "Client access & integrations",
  "consult.2.d":
    "Give your clients direct access to reports, and connect their cameras and sensors to the platform in real time.",
  "consult.3.t": "Checklist library",
  "consult.3.d": "Use the platform's ready checklists or upload your own — with continuous updates.",

  "cta.eyebrow": "Ready to start?",
  "cta.title": "Start managing inspection and compliance more easily",
  "cta.desc":
    "We enable you to run inspections, follow up on violations, and issue reports from one system that helps you work with higher efficiency.",
  "cta.btn": "Talk to sales",
  "cta.b1": "Quick setup",
  "cta.b2": "No credit card",
  "cta.b3": "14-day free trial",

  "mobile.eyebrow": "Mobile app",
  "mobile.title": "Inspection from the ground",
  "mobile.desc":
    "We enable your teams to run inspections entirely from mobile — paperless — with instant sync to the system.",
  "mobile.gplay": "Get it on Google Play",
  "mobile.appstore": "Download on the App Store",
  "mobile.1.t": "Works offline",
  "mobile.1.d": "Inspections can be executed anytime, and data syncs automatically once online.",
  "mobile.2.t": "Photo & notes documentation",
  "mobile.2.d": "Capture photos and link them directly to inspection items inside the report.",
  "mobile.3.t": "Direct in-app communication",
  "mobile.3.d": "Discuss violations and follow up on corrective actions with your team via built-in chat.",
  "mobile.4.t": "Automatic location",
  "mobile.4.d":
    "Log every visit's location via GPS to ensure real presence and accurate inspection execution.",

  "faq.eyebrow": "FAQ",
  "faq.title": "Everything you need to know before starting",
  "faq.desc": "Direct answers to help you decide with confidence.",
  "faq.q1": "Do I need to be constantly logged in to monitor sensor readings?",
  "faq.q2": "Do I need to replace my existing cameras to use the AI monitoring capabilities?",
  "faq.q3": "What sets the smart camera system apart from traditional inspection?",
  "faq.q4": "How does the platform protect data security and privacy?",
  "faq.q5":
    "Is Emtethal directly connected to the Ministry of Municipalities so that a detected violation results in an official fine?",
  "faq.q6": "Is the system compliant with Saudi Food and Drug Authority (SFDA) requirements?",

  "partners.title": "Our partners",
  "test.eyebrow": "Trusted by operations teams",
  "test.title": "Real results on the ground",
  "test.quote":
    "Professional website and top-tier customer service. The platform, information, and results shown are very easy and clear, and they have quick, responsive support with great services and AI-powered features.",
  "test.name": "Dr. Ahmed Radi",
  "test.role": "Quality consultant",

  "foot.brand": "An integrated platform for inspection & compliance management",
  "foot.tag": "Smart solutions for quality and compliance management in hospitality",
  "foot.links": "Links",
  "foot.demo": "Book a demo",
  "foot.pricing": "Pricing",
  "foot.legal": "Legal",
  "foot.privacy": "Privacy",
  "foot.terms": "Terms of use",
  "foot.contact": "Contact",
  "foot.addr": "Al Rabi District, Al Mashraqah Street, Building 8479, Unit 12, Riyadh",
  "foot.compliant": "Registered & compliant",
  "foot.rights": "All rights reserved © 2026 Emtethal",

  "price.eyebrow": "Custom quotes",
  "price.title": "Get a quote",
  "price.desc":
    "Don't pay for a package you don't need. Every project has its own requirements, so we prepare a custom quote based on your goals, workload, and the services actually needed. Share the details, and we'll suggest the most suitable solution with a clear quote covering cost, scope, and expected timeline — with no hidden fees or upfront commitment.",
  "price.how.eyebrow": "How it works",
  "price.how.title": "How we prepare your quote",
  "price.how.desc": "Three clear steps from the moment you contact us to receiving your custom quote.",
  "price.step1.n": "01",
  "price.step1.t": "We understand your need",
  "price.step1.d": "We carefully review your project details and the requested service to understand the challenges you face.",
  "price.step2.n": "02",
  "price.step2.t": "We identify the best fit",
  "price.step2.d": "We propose what you actually need, without unnecessary additions or extra costs.",
  "price.step3.n": "03",
  "price.step3.t": "We send a clear quote",
  "price.step3.d": "You receive detailed pricing, a clear scope of work, and an expected timeline — with no ambiguity.",
  "price.why.eyebrow": "Why us",
  "price.why.title": "Why request a quote from us?",
  "price.why.1.t": "A quote tailored to your need",
  "price.why.1.d": "No cookie-cutter templates. Every quote is designed specifically based on your project size, sector, and goals.",
  "price.why.2.t": "No hidden costs",
  "price.why.2.d": "What you see is what you pay. We believe in full transparency across every pricing item.",
  "price.why.3.t": "No upfront commitment",
  "price.why.3.d": "Requesting a quote doesn't mean committing. You're free to decide after reviewing the details.",
  "price.why.4.t": "Full clarity on what's included",
  "price.why.4.d": "Every item in the quote is explained and detailed so you know exactly what you get.",
  "price.why.5.t": "Recommendation of the best fit, not the most expensive",
  "price.why.5.d": "Our goal is your long-term interest, so we recommend what actually fits you.",

  "form.name": "Full name",
  "form.phone": "Phone number",
  "form.email": "Email",
  "form.job": "Job title",
  "form.company": "Company name",
  "form.msg": "Tell us about your need…",
  "form.submit": "Send request",
  "form.contactus": "Contact us",

  "about.eyebrow": "About us",
  "about.title": "Redefining food compliance with technology and data",
  "about.desc":
    "Emtethal is a Saudi platform specialized in smart monitoring and compliance-management solutions for the food & hospitality sector — combining cameras, sensors, and AI to help facilities monitor branches, document violations, and improve operational quality in real time.",
  "about.vision.t": "Saudi Vision 2030",
  "about.vision.p1":
    "We support the digital transformation of the hospitality sector in line with the goals of Saudi Vision 2030 — which focuses on diversifying the economy, empowering the private sector, promoting sustainability, and improving quality of life — by developing food-safety standards, enhancing operational efficiency, and raising compliance and monitoring levels.",
  "about.vision.p2":
    "We also empower national facilities with accurate real-time data that supports faster and more effective decision-making, and opens new horizons for growth and expansion aligned with global best practices.",
  "about.vision.p3":
    "We contribute to building an integrated digital ecosystem that enhances transparency, supports innovation, and raises the sector's readiness for rapid change — boosting the competitiveness of hospitality and supporting the Kingdom's position as a leading tourism and investment destination regionally and globally.",
  "about.story.t": "How Emtethal started",
  "about.story.d":
    "In the food & hospitality sector, traditional inspection alone isn't enough to guarantee operational quality. Many violations occur between visits, and some aren't documented in time. That's where Emtethal came in: a Saudi platform launched from Riyadh in 2024 to turn compliance from a daily operational burden into a smart system that helps teams detect, document, alert, and follow up from one place.",
  "about.mission.t": "Our mission",
  "about.mission.d":
    "Empowering food & hospitality facilities to monitor compliance and quality in real time through tech solutions that reduce human error, accelerate violation detection, and turn operational data into clear, actionable decisions.",
  "about.vision2.t": "Our vision",
  "about.vision2.d":
    "To be the leading Saudi platform for digitizing operational compliance and food safety, supporting facilities in building safer, more efficient, and inspection-ready environments.",
  "about.join.t": "Join the Emtethal team",
  "about.join.d":
    "Are you passionate about innovation and want to make a real difference? At Emtethal we look for outstanding talents to join our team and contribute to developing smart solutions for compliance and quality monitoring in the food & hospitality sector.",
  "about.join.cta": "Send your CV",
  "about.perk.1.t": "Continuous development",
  "about.perk.1.d": "We support learning and growth to help you reach your potential.",
  "about.perk.2.t": "Inspiring team",
  "about.perk.2.d": "We work together with one spirit toward shared goals.",
  "about.perk.3.t": "Diverse opportunities",
  "about.perk.3.d": "Career opportunities across multiple fields and new challenges.",
  "about.perk.4.t": "Culture of recognition",
  "about.perk.4.d": "We value your achievements and celebrate your successes.",

  "contact.eyebrow": "Book a demo",
  "contact.title": "Book your demo and discover the future of smart compliance",
  "contact.desc":
    "See how Emtethal helps you monitor your facility through smart sensors, AI-powered cameras, and instant reports — all in a practical experience designed to improve compliance and reduce operational risks.",

  "priv.eyebrow": "Privacy policy",
  "priv.title": "Privacy policy",
  "priv.desc":
    "At Emtethal, we're committed to protecting our customers' privacy and ensuring the security of all operational data and sensitive information related to their facilities. Our systems are designed to the highest protection standards for safe and reliable use.",
  "priv.s1.t": "Company definition and policy scope",
  "priv.s1.p1":
    "This policy is issued by Emtethal, registered in the Kingdom of Saudi Arabia and headquartered in Riyadh, specialized in providing smart monitoring and compliance-management solutions for the food & hospitality sector.",
  "priv.s1.p2":
    "This policy applies to all users who interact with our digital platform, mobile app, connected devices (cameras and environmental sensors), and our website. By using our services, you agree to the terms outlined in this policy.",
  "priv.s2.t": "The data we collect",
  "priv.s2.1.t": "Account data",
  "priv.s2.1.d": "Name, email, phone number, affiliated entity, and login credentials.",
  "priv.s2.2.t": "Violation detection and analysis",
  "priv.s2.2.d": "Detected violation data and analysis used to generate compliance reports and dashboards.",
  "priv.s2.3.t": "Location data (GPS)",
  "priv.s2.3.d": "The mobile app records the inspector's location at the moment of a field visit to verify actual presence.",
  "priv.s2.4.t": "Photos and documentation",
  "priv.s2.4.d": "Violation photos captured during inspection, attached with timestamp and location data.",
  "priv.s2.5.t": "Sensor data",
  "priv.s2.5.d": "24/7 temperature and humidity readings in storage and preparation areas.",
  "priv.s2.6.t": "Camera footage",
  "priv.s2.6.d": "Video clips and automatic detection images of violations inside facilities subscribed to the platform.",
  "priv.s3.t": "Purposes of data use",
  "priv.s3.1": "Operating the inspection and compliance management platform and delivering its full functionality.",
  "priv.s3.2": "Scheduling inspection visits and distributing them to inspectors automatically.",
  "priv.s3.3": "Generating compliance reports and summarizing them via AI.",
  "priv.s3.4": "Automatically detecting violations and sending instant alerts to responsible parties.",
  "priv.s3.5": "Analyzing violation patterns to provide proactive improvement recommendations.",
  "priv.s3.6": "Communicating with you about your account, service, and technical updates.",
  "priv.s4.t": "Smart cameras and environmental sensors",
  "priv.s4.1": "Video footage inside monitored facilities is recorded and stored on secure, encrypted servers.",
  "priv.s4.2": "Cameras do not target specific individuals for personal purposes; they focus on detecting food-safety and operational violations.",
  "priv.s4.3": "Subscribed facilities are informed of the cameras' presence and operational purposes within the service agreement.",
  "priv.s4.4": "Sensor readings (temperature, humidity) are non-personal environmental data and are used exclusively for food safety.",
  "priv.s4.5": "Camera footage is not transferred outside the platform except for regulatory bodies upon official request.",
  "priv.s5.t": "Data security and protection",
  "priv.s5.1.t": "Data encryption",
  "priv.s5.1.d": "TLS 1.3 encryption for all data in transit, and AES-256 encryption for stored data.",
  "priv.s5.2.t": "Access control",
  "priv.s5.2.d": "A fine-grained permissions system ensures each user only accesses their facility's data.",
  "priv.s5.3.t": "System monitoring",
  "priv.s5.3.d": "Continuous 24/7 monitoring for early detection of any unauthorized activity.",
  "priv.s5.4.t": "Backups",
  "priv.s5.4.d": "Regular, encrypted backups to ensure service continuity and prevent data loss.",
  "priv.s6.t": "Your rights as a user",
  "priv.s6.1.t": "Right to access",
  "priv.s6.1.d": "Request access to your data stored with us.",
  "priv.s6.2.t": "Right to rectification",
  "priv.s6.2.d": "Request correction of any inaccurate or incomplete data.",
  "priv.s6.3.t": "Right to erasure",
  "priv.s6.3.d": "Request deletion of your data subject to statutory conditions and exceptions.",
  "priv.s6.4.t": "Right to portability",
  "priv.s6.4.d": "Receive a copy of your data in a machine-readable format.",
  "priv.s6.5.t": "Right to object",
  "priv.s6.5.d": "Object to processing of your data in certain cases.",
  "priv.s6.6.t": "Right to restriction",
  "priv.s6.6.d": "Request restriction of your data processing in certain cases.",
  "priv.s7.t": "Policy updates",
  "priv.s7.1": "We notify you of updates via your registered email.",
  "priv.s7.2": "We display a clear in-platform notice for at least two weeks.",
  "priv.s7.3": "We update the \"last updated\" date at the top of this page.",
};

const DICTS: Record<Lang, Dict> = { ar: AR, en: EN };

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: string) => string; dir: "rtl" | "ltr" };
const LangContext = createContext<Ctx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ar");

  useEffect(() => {
    const saved = (typeof window !== "undefined" && (localStorage.getItem("emt_lang") as Lang)) || "ar";
    setLangState(saved);
  }, []);

  useEffect(() => {
    const dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.dir = dir;
    document.documentElement.lang = lang === "ar" ? "ar-SA" : "en";
    try {
      localStorage.setItem("emt_lang", lang);
    } catch {}
  }, [lang]);

  const value: Ctx = {
    lang,
    setLang: setLangState,
    t: (k) => DICTS[lang][k] ?? k,
    dir: lang === "ar" ? "rtl" : "ltr",
  };

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
}

/* Cloud Route: content. Every text is [English, Arabic]. Facts checked against AWS and Saudi government pages on 4 Dec 2026. */

const MODULES = [
  { n: 1, t: ["Job roles in the cloud", "الأدوار الوظيفية في السحابة"] },
  { n: 2, t: ["AWS Cloud Practitioner Essentials", "أساسيات AWS Cloud Practitioner"] },
  { n: 3, t: ["Getting started with cloud acquisition", "البدء في الاستحواذ على السحابة"] },
  { n: 4, t: ["Introduction to AWS billing and cost management", "مقدمة في الفوترة وإدارة التكاليف في AWS"] },
  { n: 5, t: ["AWS Well-Architected foundations", "أساسيات AWS Well-Architected"] },
  { n: 6, t: ["AWS Cloud Essentials", "أساسيات AWS السحابية"] },
  { n: 7, t: ["AWS Cloud Adoption Framework", "إطار AWS لتبنّي السحابة"] }
];

const DOMAINS = {
  1: { t: ["Cloud concepts", "مفاهيم السحابة"], w: 24 },
  2: { t: ["Security and compliance", "الأمن والامتثال"], w: 30 },
  3: { t: ["Cloud technology and services", "تقنيات وخدمات السحابة"], w: 34 },
  4: { t: ["Billing, pricing and support", "الفوترة والتسعير والدعم"], w: 12 }
};

/* Q(domain, question, options with the correct one first, why) */
const Q = (d, q, o, w) => ({ d, q, o, w });

const LESSONS = [
/* ============ MODULE 1 ============ */
{ id: "1-1", m: 1, d: 0, min: 4,
  t: ["Classic roles, cloud roles", "من الأدوار التقليدية إلى أدوار السحابة"],
  idea: ["Moving to the cloud does not delete IT jobs. It changes them: less time racking servers, more time automating, securing and controlling cost.",
         "الانتقال للسحابة ما يلغي وظائف تقنية المعلومات، لكنه يغيّرها: وقت أقل في تركيب الخوادم، ووقت أكثر في الأتمتة والحماية وضبط التكلفة."],
  ex: { f: ["a hospital group in Riyadh", "مجموعة مستشفيات في الرياض"],
        x: ["The hospital's server administrator used to spend weekends replacing failed disks. After the move to AWS, the same person writes scripts that build test environments for the patient-records team in minutes, and watches the monthly bill.",
            "كان مسؤول الخوادم في المستشفى يقضي إجازة نهاية الأسبوع في تبديل الأقراص التالفة. بعد الانتقال إلى AWS صار نفس الشخص يكتب سكربتات تجهّز بيئات اختبار لفريق السجلات الطبية خلال دقائق، ويتابع الفاتورة الشهرية."] },
  fig: { type: "pick", prompt: ["Pick a classic IT role to see what it becomes.", "اختر دوراً تقليدياً وشوف وش يصير في السحابة."], items: [
    { l: ["Server administrator", "مسؤول الخوادم"], h: ["Becomes a cloud operations engineer", "يصير مهندس عمليات سحابية"], b: ["Runs systems on AWS, automates patching and recovery, and watches health and cost.", "يشغّل الأنظمة على AWS، ويؤتمت التحديثات والاستعادة، ويراقب الأداء والتكلفة."] },
    { l: ["Network engineer", "مهندس الشبكات"], h: ["Becomes a cloud network engineer", "يصير مهندس شبكات سحابية"], b: ["Designs virtual networks (VPCs), subnets and private links to offices instead of cabling racks.", "يصمم الشبكات الافتراضية (VPC) والشبكات الفرعية والربط الخاص مع المكاتب بدل تمديد الكابلات."] },
    { l: ["Security officer", "مسؤول الأمن"], h: ["Becomes a cloud security engineer", "يصير مهندس أمن سحابي"], b: ["Writes IAM permissions, turns on threat detection and proves compliance with logs.", "يكتب صلاحيات IAM، ويفعّل كشف التهديدات، ويثبت الامتثال بالسجلات."] },
    { l: ["Systems architect", "مصمم الأنظمة"], h: ["Becomes a solutions architect", "يصير معماري حلول"], b: ["Chooses which services fit the problem and how they connect, with cost in mind.", "يختار الخدمات المناسبة للمشكلة وكيف ترتبط ببعض، مع مراعاة التكلفة."] },
    { l: ["Developer", "المطوّر"], h: ["Becomes a cloud developer or DevOps engineer", "يصير مطوّراً سحابياً أو مهندس DevOps"], b: ["Builds the app and the automated pipeline that tests and releases it.", "يبني التطبيق والخط الآلي اللي يختبره وينشره."] },
    { l: ["Finance analyst", "المحلل المالي"], h: ["Becomes a FinOps practitioner", "يصير مختص FinOps"], b: ["Tracks cloud spend by team, forecasts it and finds savings.", "يتابع الإنفاق السحابي لكل فريق، ويتوقعه، ويكتشف فرص التوفير."] }
  ]},
  biz: ["Plan training before the move. The people who know your systems today are usually the best people to run them on AWS.",
        "خطّط للتدريب قبل الانتقال. الموظفون اللي يعرفون أنظمتك اليوم هم غالباً الأنسب لتشغيلها على AWS."],
  tech: ["Daily work shifts from hardware to APIs and code. The skills that grow in value are scripting, networking basics, identity and access, monitoring and cost awareness.",
         "العمل اليومي ينتقل من العتاد إلى الواجهات البرمجية والكود. والمهارات اللي تزيد قيمتها: البرمجة النصية، وأساسيات الشبكات، والهويات والصلاحيات، والمراقبة، والوعي بالتكلفة."],
  words: [
    [["FinOps", "FinOps"], ["Managing cloud spending as a shared job between finance, technology and business teams.", "إدارة الإنفاق السحابي كمسؤولية مشتركة بين المالية والتقنية والأعمال."]],
    [["Undifferentiated heavy lifting", "الأعمال الثقيلة غير المميِّزة"], ["Work every company must do that gives it no edge, such as racking servers. AWS takes it over.", "شغل لازم كل شركة تسويه لكنه ما يميزها، مثل تركيب الخوادم، و AWS تتولاه عنك."]]
  ],
  q: [
    Q(0, ["After moving to the cloud, which task takes up LESS of a server administrator's time?", "بعد الانتقال للسحابة، أي مهمة يقل وقت مسؤول الخوادم فيها؟"],
      [["Replacing failed hardware in the data centre", "تبديل الأجهزة التالفة في مركز البيانات"], ["Automating recovery with scripts", "أتمتة الاستعادة بالسكربتات"], ["Watching system health", "مراقبة صحة الأنظمة"], ["Reviewing monthly cost", "مراجعة التكلفة الشهرية"]],
      ["AWS takes over the physical hardware, so the administrator's time moves to automation, monitoring and cost.", "AWS تتولى الأجهزة الفعلية، فوقت المسؤول ينتقل للأتمتة والمراقبة والتكلفة."]),
    Q(0, ["Which role tracks cloud spending by team and looks for savings?", "أي دور يتابع الإنفاق السحابي لكل فريق ويدوّر على فرص التوفير؟"],
      [["FinOps practitioner", "مختص FinOps"], ["Network engineer", "مهندس الشبكات"], ["Solutions architect", "معماري الحلول"], ["Cloud developer", "المطوّر السحابي"]],
      ["FinOps brings finance and technology together around cloud cost.", "FinOps يجمع المالية والتقنية حول تكلفة السحابة."])
  ]},

{ id: "1-2", m: 1, d: 3, min: 4,
  t: ["Infrastructure as code", "البنية التحتية ككود"],
  idea: ["With infrastructure as code (IaC), you describe servers, networks and databases in a text file, and a tool builds them the same way every time.",
         "مع البنية التحتية ككود (IaC) توصف الخوادم والشبكات وقواعد البيانات في ملف نصي، وأداة تبنيها لك بنفس الطريقة في كل مرة."],
  ex: { f: ["a university in Dammam", "جامعة في الدمام"],
        x: ["Every semester the university needs a fresh copy of its registration system for testing. It used to take three teams and two weeks of tickets. Now one template creates the whole environment in about twenty minutes and deletes it when testing ends.",
            "كل فصل دراسي تحتاج الجامعة نسخة جديدة من نظام التسجيل للاختبار. قبل كانت تاخذ ثلاث فرق وأسبوعين من الطلبات. الحين قالب واحد يبني البيئة كاملة في حوالي عشرين دقيقة، ويحذفها لما يخلص الاختبار."] },
  fig: { type: "toggle", cols: [["Step", "الخطوة"], ["Who does it, and how long", "مين ينفذها وكم تاخذ"]], states: [
    { l: ["By hand", "يدوياً"], cap: ["Each team owns one layer, and work waits in queues between them.", "كل فريق مسؤول عن طبقة، والشغل ينتظر في طوابير بينهم."], rows: [
      [["Request a server", "طلب خادم"], ["Ticket to the server team, 3 days", "طلب لفريق الخوادم، 3 أيام"]],
      [["Open network ports", "فتح منافذ الشبكة"], ["Ticket to the network team, 2 days", "طلب لفريق الشبكات، يومين"]],
      [["Create the database", "إنشاء قاعدة البيانات"], ["Ticket to the database team, 4 days", "طلب لفريق قواعد البيانات، 4 أيام"]],
      [["Build the next environment", "بناء البيئة التالية"], ["Start again, and small differences creep in", "من جديد، وتدخل فروقات صغيرة"]]
    ]},
    { l: ["With IaC", "مع IaC"], cap: ["Teams agree the rules once and write them into the template. Reviews replace tickets.", "الفرق تتفق على القواعد مرة وحدة وتكتبها في القالب، والمراجعة تحل محل الطلبات."], rows: [
      [["Request a server", "طلب خادم"], ["A line in the template, reviewed like code", "سطر في القالب، يُراجع مثل الكود"]],
      [["Open network ports", "فتح منافذ الشبكة"], ["Same template", "نفس القالب"]],
      [["Create the database", "إنشاء قاعدة البيانات"], ["Same template", "نفس القالب"]],
      [["Build the next environment", "بناء البيئة التالية"], ["Run the template again, identical result in minutes", "تشغيل القالب مرة ثانية، ونفس النتيجة بالضبط خلال دقائق"]]
    ]}
  ]},
  biz: ["IaC cuts waiting time and mistakes, and gives auditors a written record of exactly what was built.",
        "IaC يقلل وقت الانتظار والأخطاء، ويعطي المدققين سجلاً مكتوباً لكل شيء انبنى."],
  tech: ["AWS's own IaC service is AWS CloudFormation. Templates live in version control, so every change is reviewed and tested, and can be rolled back.",
         "خدمة IaC الأساسية في AWS اسمها AWS CloudFormation. القوالب تُحفظ في نظام إدارة الإصدارات، فأي تغيير يُراجع ويُختبر ويمكن التراجع عنه."],
  words: [
    [["Template", "القالب"], ["A text file (JSON or YAML) that lists the resources to create.", "ملف نصي (JSON أو YAML) يحدد الموارد اللي بتنبني."]],
    [["DevOps", "DevOps"], ["A way of working where development and operations share tools and goals, often using IaC.", "أسلوب عمل يشترك فيه فريق التطوير وفريق التشغيل بنفس الأدوات والأهداف، وغالباً يستخدم IaC."]]
  ],
  exam: ["“Repeatable deployment from a template” points to AWS CloudFormation.", "عبارة «نشر متكرر من قالب» تعني AWS CloudFormation."],
  q: [
    Q(3, ["Which AWS service creates a whole environment repeatedly from a template?", "أي خدمة في AWS تبني بيئة كاملة بشكل متكرر من قالب؟"],
      [["AWS CloudFormation", "AWS CloudFormation"], ["Amazon CloudWatch", "Amazon CloudWatch"], ["AWS Config", "AWS Config"], ["AWS Trusted Advisor", "AWS Trusted Advisor"]],
      ["CloudFormation is AWS's infrastructure as code service.", "CloudFormation هي خدمة البنية التحتية ككود في AWS."]),
    Q(1, ["What is the main benefit of infrastructure as code?", "وش الفائدة الأساسية من البنية التحتية ككود؟"],
      [["Environments are built the same way every time, with fewer manual mistakes", "البيئات تنبني بنفس الطريقة كل مرة، وبأخطاء يدوية أقل"], ["Servers no longer need an operating system", "الخوادم ما تحتاج نظام تشغيل"], ["Cloud costs become fixed each month", "تكلفة السحابة تصير ثابتة كل شهر"], ["Security responsibility moves fully to AWS", "مسؤولية الأمن تنتقل كاملة لـ AWS"]],
      ["IaC makes builds repeatable and reviewable. It changes neither pricing nor the shared responsibility model.", "IaC يخلي البناء قابل للتكرار والمراجعة، وما يغيّر التسعير ولا نموذج المسؤولية المشتركة."])
  ]},

{ id: "1-3", m: 1, d: 0, min: 3,
  t: ["Certification paths", "مسارات الشهادات"],
  idea: ["AWS certifications go from foundational to associate to professional, with specialty exams for deep topics. Cloud Practitioner is the first step and needs no technical background.",
         "شهادات AWS تتدرج من المستوى التأسيسي إلى المشارك ثم الاحترافي، وفيه شهادات تخصصية للمواضيع العميقة. وشهادة Cloud Practitioner هي أول خطوة وما تحتاج خلفية تقنية."],
  ex: { f: ["an environmental consultancy", "شركة استشارات بيئية"],
        x: ["A GIS analyst wants to process satellite images on AWS. She starts with Cloud Practitioner to learn the language, then aims for Solutions Architect Associate so she can design the processing pipeline herself.",
            "محللة نظم معلومات جغرافية تبغى تعالج صور الأقمار الصناعية على AWS. تبدأ بشهادة Cloud Practitioner عشان تفهم المصطلحات، وبعدها تستهدف Solutions Architect Associate عشان تصمم خط المعالجة بنفسها."] },
  fig: { type: "pick", seq: true, prompt: ["Pick a level.", "اختر المستوى."], items: [
    { l: ["Foundational", "تأسيسي"], b: ["Cloud Practitioner and AI Practitioner. No experience needed, for technical and non-technical people alike.", "Cloud Practitioner و AI Practitioner. ما تحتاج خبرة سابقة، ومناسبة للتقني وغير التقني."] },
    { l: ["Associate", "مشارك"], b: ["Solutions Architect, Developer, CloudOps Engineer, Data Engineer and Machine Learning Engineer. Each is built around a job role, and some cloud or IT experience helps.", "معماري حلول، ومطوّر، ومهندس عمليات سحابية، ومهندس بيانات، ومهندس تعلم آلة. كل وحدة مبنية على دور وظيفي، ويفيد وجود خبرة سابقة في السحابة أو تقنية المعلومات."] },
    { l: ["Professional", "احترافي"], b: ["Solutions Architect, DevOps Engineer and Generative AI Developer. For people with about two years of hands-on AWS work.", "معماري حلول، ومهندس DevOps، ومطوّر ذكاء اصطناعي توليدي. لأصحاب خبرة عملية في AWS تقارب سنتين."] },
    { l: ["Specialty", "تخصصي"], b: ["Security, and Advanced Networking until it retires on 31 December 2026. Deep knowledge of one area.", "الأمن، والشبكات المتقدمة إلى أن تتقاعد في 31 ديسمبر 2026. معرفة عميقة في مجال واحد."] }
  ]},
  biz: ["A foundational certificate shows that a manager, salesperson or buyer can talk about cloud with technical teams.",
        "الشهادة التأسيسية تثبت إن المدير أو البائع أو مسؤول المشتريات يقدر يتكلم عن السحابة مع الفرق التقنية."],
  tech: ["Pick the associate exam that matches the work you want: architect for design, developer for building apps, CloudOps for running systems, data engineer for pipelines.",
         "اختر شهادة المشارك اللي تناسب الشغل اللي تبغاه: معماري للتصميم، ومطوّر لبناء التطبيقات، و CloudOps لتشغيل الأنظمة، ومهندس بيانات لخطوط البيانات."],
  words: [
    [["Recertification", "تجديد الشهادة"], ["AWS certificates last three years. You renew by passing the current exam again or a higher-level one.", "شهادات AWS صالحة ثلاث سنوات، وتجددها باجتياز الاختبار الحالي مرة ثانية أو اختبار بمستوى أعلى."]]
  ],
  q: [
    Q(0, ["Which level is AWS Certified Cloud Practitioner?", "في أي مستوى شهادة AWS Certified Cloud Practitioner؟"],
      [["Foundational", "تأسيسي"], ["Associate", "مشارك"], ["Professional", "احترافي"], ["Specialty", "تخصصي"]],
      ["Cloud Practitioner is foundational and needs no prior experience.", "Cloud Practitioner شهادة تأسيسية وما تحتاج خبرة سابقة."]),
    Q(0, ["A developer wants a certificate about building and deploying applications. Which fits?", "مطوّر يبغى شهادة عن بناء التطبيقات ونشرها. وش يناسبه؟"],
      [["Developer Associate", "Developer Associate"], ["Cloud Practitioner", "Cloud Practitioner"], ["Security Specialty", "Security Specialty"], ["AI Practitioner", "AI Practitioner"]],
      ["Associate exams are built around job roles, and Developer Associate covers building, testing and deploying apps.", "شهادات المشارك مبنية على الأدوار الوظيفية، و Developer Associate تغطي بناء التطبيقات واختبارها ونشرها."])
  ]},

/* ============ MODULE 2 ============ */
{ id: "2-1", m: 2, d: 1, min: 4,
  t: ["What the cloud changes", "وش تغيّر السحابة"],
  idea: ["Cloud computing is IT resources delivered over the internet on demand, with pay-as-you-go pricing. Instead of buying capacity in advance, you rent what you use.",
         "الحوسبة السحابية هي موارد تقنية تُقدَّم عبر الإنترنت عند الطلب، وتدفع حسب الاستخدام. يعني بدل ما تشتري السعة مقدماً، تستأجر اللي تستخدمه فعلاً."],
  ex: { f: ["an online perfume shop in Jeddah", "متجر عطور إلكتروني في جدة"],
        x: ["Sales triple in the last ten days of Ramadan and on White Friday, then drop. With its own servers the shop must buy for the peak and leave most of them idle for the rest of the year. On AWS it adds servers for the busy days and returns them afterwards.",
            "مبيعات المتجر تتضاعف ثلاث مرات في العشر الأواخر من رمضان وفي الجمعة البيضاء، وبعدها تنزل. لو عنده خوادم خاصة لازم يشتري على قد الذروة، وتبقى أغلبها عاطلة بقية السنة. على AWS يضيف خوادم في الأيام المزدحمة ويرجعها بعدها."] },
  fig: { type: "capacity" },
  biz: ["Money moves from a large up-front purchase (capital expense) to a monthly bill that follows use (operating expense).",
        "المال ينتقل من شراء كبير مقدماً (نفقات رأسمالية) إلى فاتورة شهرية تتبع الاستخدام (نفقات تشغيلية)."],
  tech: ["Scalability means a system can grow. Elasticity means it grows and shrinks automatically with demand. High availability means it keeps working when a part fails.",
         "قابلية التوسع (Scalability) تعني إن النظام يقدر يكبر. والمرونة (Elasticity) تعني إنه يكبر ويصغر تلقائياً حسب الطلب. والتوفر العالي (High availability) يعني إنه يستمر يشتغل لو تعطل جزء منه."],
  words: [
    [["CapEx", "النفقات الرأسمالية"], ["Money spent up front on assets such as servers and buildings.", "مبالغ تُدفع مقدماً على أصول مثل الخوادم والمباني."]],
    [["OpEx", "النفقات التشغيلية"], ["Ongoing costs such as a monthly cloud bill.", "تكاليف مستمرة مثل فاتورة السحابة الشهرية."]],
    [["Elasticity", "المرونة"], ["Adding and removing capacity automatically as demand changes.", "إضافة السعة وإزالتها تلقائياً حسب تغيّر الطلب."]]
  ],
  exam: ["Demand that rises and falls points to elasticity.", "الطلب اللي يرتفع وينخفض يعني المرونة (Elasticity)."],
  q: [
    Q(1, ["Traffic to a shop triples during a sale and falls back afterwards. Which property lets capacity follow it automatically?", "زيارات متجر تتضاعف ثلاث مرات وقت التخفيضات وترجع بعدها. أي خاصية تخلي السعة تتبعها تلقائياً؟"],
      [["Elasticity", "المرونة (Elasticity)"], ["Durability", "المتانة (Durability)"], ["Fault tolerance", "تحمّل الأعطال (Fault tolerance)"], ["Agility", "الرشاقة (Agility)"]],
      ["Elasticity is growing and shrinking with demand. Durability is about not losing stored data.", "المرونة يعني يكبر ويصغر مع الطلب. أما المتانة فتخص عدم ضياع البيانات المخزّنة."]),
    Q(1, ["Which of these is an operating expense?", "أي وحدة من هذي نفقات تشغيلية؟"],
      [["A monthly bill for Amazon EC2 usage", "فاتورة شهرية لاستخدام Amazon EC2"], ["Buying servers for a data centre", "شراء خوادم لمركز بيانات"], ["Building a server room", "بناء غرفة خوادم"], ["Buying network switches up front", "شراء محولات شبكة مقدماً"]],
      ["Usage-based monthly charges are operating expense. Assets bought up front are capital expense.", "الرسوم الشهرية حسب الاستخدام نفقات تشغيلية، والأصول اللي تنشرى مقدماً نفقات رأسمالية."]),
    Q(1, ["Which phrase is part of AWS's definition of cloud computing?", "أي عبارة جزء من تعريف AWS للحوسبة السحابية؟"],
      [["On-demand delivery of IT resources with pay-as-you-go pricing", "تقديم موارد تقنية عند الطلب مع الدفع حسب الاستخدام"], ["Hardware leased for a fixed three-year term", "أجهزة مستأجرة لمدة ثابتة ثلاث سنوات"], ["Servers installed in the customer's office", "خوادم مركّبة في مكتب العميل"], ["Software sold on physical media", "برمجيات تُباع على وسائط مادية"]],
      ["AWS defines the cloud as on-demand delivery of IT resources over the internet with pay-as-you-go pricing.", "AWS تعرّف السحابة بأنها تقديم موارد تقنية عند الطلب عبر الإنترنت مع الدفع حسب الاستخدام."])
  ]},

{ id: "2-2", m: 2, d: 1, min: 4,
  t: ["The six advantages", "المزايا الست"],
  idea: ["AWS lists six advantages of cloud computing. The exam describes a situation and asks which advantage it shows.",
         "AWS تذكر ست مزايا للحوسبة السحابية، والاختبار يوصف لك موقف ويسألك أي ميزة يمثّل."],
  ex: { f: ["a payments startup", "شركة ناشئة في المدفوعات"],
        x: ["A payments startup launches in Riyadh, tests a new feature in a week instead of a quarter, then expands abroad by deploying to another Region. Three of the six advantages appear in that one story.",
            "شركة ناشئة في المدفوعات تطلق خدمتها في الرياض، وتجرب ميزة جديدة في أسبوع بدل ربع سنة، وبعدها تتوسع برا بالنشر في منطقة ثانية. ثلاث من المزايا الست موجودة في هالقصة."] },
  fig: { type: "match", prompt: ["Match each situation to its advantage.", "اربط كل موقف بالميزة المناسبة."],
    opts: [["Trade fixed expense for variable expense", "استبدال النفقات الثابتة بنفقات متغيرة"], ["Benefit from massive economies of scale", "الاستفادة من وفورات الحجم الضخمة"], ["Stop guessing capacity", "التوقف عن تخمين السعة"], ["Increase speed and agility", "زيادة السرعة والرشاقة"], ["Stop spending money running data centres", "التوقف عن الصرف على تشغيل مراكز البيانات"], ["Go global in minutes", "الانتشار عالمياً في دقائق"]],
    items: [
      { q: ["A clinic pays only for the hours its booking system runs instead of buying a server.", "عيادة تدفع بس على الساعات اللي يشتغل فيها نظام الحجز بدل ما تشتري خادم."], a: 0, why: ["Paying as you use, instead of up front, is variable expense.", "الدفع حسب الاستخدام بدل الدفع مقدماً هو النفقات المتغيرة."] },
      { q: ["Prices keep falling because AWS buys hardware for millions of customers.", "الأسعار تنزل باستمرار لأن AWS تشتري الأجهزة لملايين العملاء."], a: 1, why: ["Pooled demand lowers AWS's costs, and it passes them on.", "تجميع الطلب يخفّض تكاليف AWS وتنعكس على أسعارها."] },
      { q: ["An events app adds servers on concert night without forecasting a year ahead.", "تطبيق فعاليات يضيف خوادم ليلة الحفل بدون ما يتوقع الطلب قبلها بسنة."], a: 2, why: ["You scale when demand arrives, so there is no forecast to get wrong.", "تتوسع لما يجي الطلب، فما فيه توقع ممكن تغلط فيه."] },
      { q: ["A team tries three ideas in a week because new servers take minutes.", "فريق يجرب ثلاث أفكار في أسبوع لأن الخوادم الجديدة تجهز في دقائق."], a: 3, why: ["Fast access to resources means faster experiments.", "سرعة الحصول على الموارد تعني تجارب أسرع."] },
      { q: ["A bank's IT staff stop maintaining cooling units and focus on the mobile app.", "موظفو التقنية في بنك يوقفون صيانة أجهزة التبريد ويركزون على تطبيق الجوال."], a: 4, why: ["AWS runs the facilities, so your people work on what customers see.", "AWS تشغّل المرافق، وفريقك يشتغل على اللي يشوفه العميل."] },
      { q: ["A game studio launches in Europe and Asia on the same day.", "استوديو ألعاب يطلق لعبته في أوروبا وآسيا في نفس اليوم."], a: 5, why: ["Regions around the world let you deploy close to users quickly.", "المناطق حول العالم تخليك تنشر قريب من المستخدمين بسرعة."] }
    ]},
  biz: ["Each advantage answers a question managers ask: how much cash is tied up, how fast can we try ideas, how do we reach new markets.",
        "كل ميزة تجاوب سؤال يطرحه المدير: كم من السيولة محجوز، وكم بسرعة نجرب الأفكار، وكيف نوصل لأسواق جديدة."],
  tech: ["Behind each advantage is a mechanism: metered billing, shared infrastructure, auto scaling, self-service APIs, facilities run by AWS, and Regions worldwide.",
         "ورا كل ميزة آلية: فوترة حسب القياس، وبنية تحتية مشتركة، وتوسّع تلقائي، وواجهات برمجية بالخدمة الذاتية، ومرافق تديرها AWS، ومناطق حول العالم."],
  words: [
    [["Economies of scale", "وفورات الحجم"], ["Cost per unit falls as volume grows.", "التكلفة لكل وحدة تنزل كل ما زاد الحجم."]],
    [["Agility", "الرشاقة"], ["How quickly an organisation can try and change things.", "سرعة المنظمة في التجربة والتغيير."]]
  ],
  exam: ["Learn the six names as AWS writes them. Questions often quote them word for word.", "احفظ أسماء المزايا الست بصياغة AWS، لأن الأسئلة غالباً تنقلها حرفياً."],
  q: [
    Q(1, ["Why can AWS offer lower pay-as-you-go prices over time?", "ليش تقدر AWS تقدّم أسعار أقل مع الوقت؟"],
      [["Usage from many customers is pooled, giving economies of scale", "استخدام عملاء كثيرين يتجمّع، فتتحقق وفورات الحجم"], ["Customers sign multi-year contracts by default", "العملاء يوقّعون عقود لسنوات بشكل افتراضي"], ["AWS limits each customer to one Region", "AWS تحصر كل عميل في منطقة وحدة"], ["Customers maintain the hardware themselves", "العملاء يصونون الأجهزة بأنفسهم"]],
      ["Pooling demand from a huge customer base lowers AWS's costs.", "تجميع الطلب من قاعدة عملاء ضخمة يخفّض تكاليف AWS."]),
    Q(1, ["A company deploys its app on three continents in one afternoon. Which advantage is this?", "شركة تنشر تطبيقها في ثلاث قارات في عصرية وحدة. أي ميزة هذي؟"],
      [["Go global in minutes", "الانتشار عالمياً في دقائق"], ["Stop guessing capacity", "التوقف عن تخمين السعة"], ["Trade fixed expense for variable expense", "استبدال النفقات الثابتة بنفقات متغيرة"], ["Benefit from massive economies of scale", "الاستفادة من وفورات الحجم الضخمة"]],
      ["Reaching users worldwide quickly through several Regions is going global in minutes.", "الوصول لمستخدمين حول العالم بسرعة عبر عدة مناطق هو الانتشار عالمياً في دقائق."])
  ]},

{ id: "2-3", m: 2, d: 1, min: 4,
  t: ["Service and deployment models", "نماذج الخدمة والنشر"],
  idea: ["Service models (IaaS, PaaS, SaaS) say how much the provider manages for you. Deployment models (cloud, hybrid, on-premises) say where your systems run.",
         "نماذج الخدمة (IaaS و PaaS و SaaS) تحدد كم يدير المزوّد عنك، ونماذج النشر (سحابي، هجين، محلي) تحدد وين تشتغل أنظمتك."],
  ex: { f: ["a government agency", "جهة حكومية"],
        x: ["An agency keeps a classified archive on its own servers, runs its public website on AWS and uses hosted email. That is a hybrid deployment using IaaS and SaaS at once. Saudi Arabia's Cloud First Policy asks government entities to prefer SaaS first, then PaaS, then IaaS.",
            "جهة حكومية تحتفظ بأرشيف سري على خوادمها، وتشغّل موقعها العام على AWS، وتستخدم بريد إلكتروني جاهز كخدمة. هذا نشر هجين يستخدم IaaS و SaaS في نفس الوقت. وسياسة الحوسبة السحابية أولاً في المملكة تطلب من الجهات الحكومية تفضيل SaaS أولاً، ثم PaaS، ثم IaaS."] },
  fig: { type: "stack", you: ["You", "أنت"], them: ["Provider", "المزوّد"],
    rows: [["Your data and user access", "بياناتك وصلاحيات المستخدمين"], ["Application", "التطبيق"], ["Runtime and middleware", "بيئة التشغيل"], ["Operating system", "نظام التشغيل"], ["Virtualisation", "المحاكاة الافتراضية"], ["Servers, storage and network", "الخوادم والتخزين والشبكة"], ["Building and power", "المبنى والكهرباء"]],
    states: [
      { l: ["On-premises", "محلي"], own: [1, 1, 1, 1, 1, 1, 1], cap: ["You run everything, down to the electricity.", "أنت تدير كل شيء، حتى الكهرباء."] },
      { l: ["IaaS (Amazon EC2)", "IaaS (Amazon EC2)"], own: [1, 1, 1, 1, 0, 0, 0], cap: ["You rent servers and manage the operating system upward.", "تستأجر الخوادم وتدير من نظام التشغيل وفوق."] },
      { l: ["PaaS (Elastic Beanstalk)", "PaaS (Elastic Beanstalk)"], own: [1, 1, 0, 0, 0, 0, 0], cap: ["You bring code and the platform runs it.", "تجيب الكود والمنصة تشغّله."] },
      { l: ["SaaS (hosted email)", "SaaS (بريد جاهز)"], own: [1, 0, 0, 0, 0, 0, 0], cap: ["You only use the product. Your data and who can see it stay yours.", "تستخدم المنتج بس، وبياناتك ومين يشوفها تبقى مسؤوليتك."] }
    ]},
  biz: ["The closer you get to SaaS, the less staff time goes on running systems and the less freedom you have to customise.",
        "كل ما اتجهت لـ SaaS قل وقت فريقك في تشغيل الأنظمة، وقلّت حرية التخصيص."],
  tech: ["Hybrid connects AWS to your data centre through a VPN or AWS Direct Connect. AWS Outposts puts AWS hardware inside your own building.",
         "النشر الهجين يربط AWS بمركز بياناتك عبر VPN أو AWS Direct Connect، و AWS Outposts تحط أجهزة AWS داخل مبناك."],
  words: [
    [["IaaS", "IaaS"], ["Infrastructure as a service. You rent servers and manage the operating system upward.", "البنية التحتية كخدمة: تستأجر الخوادم وتدير من نظام التشغيل وفوق."]],
    [["PaaS", "PaaS"], ["Platform as a service. You bring code and the platform runs it.", "المنصة كخدمة: تجيب الكود والمنصة تشغّله."]],
    [["SaaS", "SaaS"], ["Software as a service. A finished product you just use.", "البرمجيات كخدمة: منتج جاهز تستخدمه بس."]]
  ],
  exam: ["“Most control over the operating system” means IaaS.", "عبارة «أكبر تحكم في نظام التشغيل» تعني IaaS."],
  q: [
    Q(1, ["A company keeps a mainframe in its own building while new apps run on AWS over a private connection. Which deployment model is this?", "شركة تحتفظ بحاسب مركزي في مبناها، وتطبيقاتها الجديدة على AWS عبر اتصال خاص. أي نموذج نشر هذا؟"],
      [["Hybrid", "هجين"], ["Cloud", "سحابي"], ["On-premises", "محلي"], ["Multi-tenant", "متعدد المستأجرين"]],
      ["Hybrid connects cloud resources with existing on-premises systems.", "الهجين يربط موارد السحابة بالأنظمة المحلية الموجودة."]),
    Q(1, ["Which service model gives you the most control over the operating system?", "أي نموذج خدمة يعطيك أكبر تحكم في نظام التشغيل؟"],
      [["Infrastructure as a service (IaaS)", "البنية التحتية كخدمة (IaaS)"], ["Platform as a service (PaaS)", "المنصة كخدمة (PaaS)"], ["Software as a service (SaaS)", "البرمجيات كخدمة (SaaS)"], ["Function as a service", "الدوال كخدمة"]],
      ["With IaaS, such as Amazon EC2, you manage the operating system and everything above it.", "مع IaaS مثل Amazon EC2 أنت تدير نظام التشغيل وكل شيء فوقه."])
  ]},

{ id: "2-4", m: 2, d: 3, min: 5,
  t: ["Regions and Availability Zones", "المناطق ومناطق التوفر"],
  idea: ["AWS is built from Regions. Each Region has several isolated Availability Zones, and each zone has one or more data centres. Spreading an app across zones keeps it running when one zone fails.",
         "AWS مبنية من مناطق (Regions). كل منطقة فيها عدة مناطق توفر (Availability Zones) معزولة عن بعض، وكل منطقة توفر فيها مركز بيانات أو أكثر. توزيع التطبيق على أكثر من منطقة توفر يخليه شغال لو تعطلت وحدة."],
  ex: { f: ["a news website", "موقع إخباري"],
        x: ["A news site runs in one zone of the Bahrain Region. A power fault takes that zone down during breaking news, and the site goes dark. Two zones would have kept it online. AWS says its first Region in Saudi Arabia is on track to launch in December 2026 with three zones.",
            "موقع إخباري يشتغل في منطقة توفر وحدة في منطقة البحرين. انقطاع كهرباء يوقف هالمنطقة وقت خبر عاجل، والموقع يطفي. لو كان في منطقتي توفر كان بقي متاح. و AWS تقول إن أول منطقة لها في السعودية في طريقها للإطلاق في ديسمبر 2026 بثلاث مناطق توفر."] },
  fig: { type: "region" },
  biz: ["Several zones cost a little more than one server in one building, and far less than an outage at the worst moment.",
        "تعدد مناطق التوفر يكلف أكثر شوي من خادم واحد في مبنى واحد، لكنه أرخص بكثير من توقف في أسوأ وقت."],
  tech: ["Choose a Region by compliance first, then latency, service availability and price. Edge locations, used by Amazon CloudFront, cache content close to users in many more cities.",
         "اختر المنطقة حسب الامتثال أولاً، ثم زمن الاستجابة، وتوفر الخدمات، والسعر. ومواقع الحافة (Edge locations) اللي تستخدمها Amazon CloudFront تخزّن المحتوى قريب من المستخدمين في مدن أكثر بكثير."],
  words: [
    [["Region", "المنطقة (Region)"], ["A geographic area with several Availability Zones.", "منطقة جغرافية فيها عدة مناطق توفر."]],
    [["Availability Zone", "منطقة التوفر"], ["One or more data centres with separate power and networking inside a Region.", "مركز بيانات أو أكثر بكهرباء وشبكة مستقلة داخل المنطقة."]],
    [["Latency", "زمن الاستجابة"], ["The delay before data arrives. Shorter distance, lower latency.", "التأخير قبل وصول البيانات، وكل ما قصرت المسافة قل التأخير."]]
  ],
  exam: ["High availability inside a Region means multiple Availability Zones.", "التوفر العالي داخل المنطقة يعني استخدام أكثر من منطقة توفر."],
  q: [
    Q(3, ["What is the standard way to make an application highly available within one Region?", "وش الطريقة المعتادة عشان يكون التطبيق عالي التوفر داخل منطقة وحدة؟"],
      [["Deploy it across multiple Availability Zones", "نشره على أكثر من منطقة توفر"], ["Use one larger instance", "استخدام خادم واحد أكبر"], ["Add more edge locations", "إضافة مواقع حافة أكثر"], ["Use one Availability Zone with backups", "منطقة توفر وحدة مع نسخ احتياطية"]],
      ["Availability Zones are isolated, so spreading across them survives the loss of one.", "مناطق التوفر معزولة عن بعض، فالتوزيع عليها يتحمل سقوط وحدة."]),
    Q(3, ["A bank must keep customer data inside its own country. What decides its choice of Region first?", "بنك لازم يحفظ بيانات عملائه داخل بلده. وش أول شيء يحدد اختياره للمنطقة؟"],
      [["Data residency and compliance requirements", "متطلبات إقامة البيانات والامتثال"], ["The lowest price", "أقل سعر"], ["The number of edge locations", "عدد مواقع الحافة"], ["The language of the console", "لغة الكونسول"]],
      ["Legal and compliance needs come before price and latency.", "المتطلبات النظامية والامتثال تجي قبل السعر وزمن الاستجابة."]),
    Q(3, ["Which service caches content at edge locations close to users?", "أي خدمة تخزّن المحتوى في مواقع الحافة القريبة من المستخدمين؟"],
      [["Amazon CloudFront", "Amazon CloudFront"], ["AWS Direct Connect", "AWS Direct Connect"], ["Amazon VPC", "Amazon VPC"], ["AWS Outposts", "AWS Outposts"]],
      ["CloudFront is AWS's content delivery network.", "CloudFront هي شبكة توصيل المحتوى في AWS."])
  ]},

{ id: "2-5", m: 2, d: 3, min: 5,
  t: ["Compute: where code runs", "الحوسبة: وين يشتغل الكود"],
  idea: ["AWS offers several ways to run code. The right one depends on how much control you need and how steady the work is.",
         "AWS تقدم أكثر من طريقة لتشغيل الكود، والاختيار يعتمد على كم تحتاج تحكم، وهل الشغل مستمر أو متقطع."],
  ex: { f: ["a food delivery app", "تطبيق توصيل طعام"],
        x: ["The app's main backend runs all day on Amazon EC2 behind a load balancer, and Auto Scaling adds servers before iftar. A Lambda function resizes each restaurant photo the moment it is uploaded and costs nothing when no one uploads.",
            "الخادم الرئيسي للتطبيق يشتغل طول اليوم على Amazon EC2 خلف موازن أحمال، و Auto Scaling يضيف خوادم قبل الإفطار. ودالة Lambda تصغّر صورة كل مطعم أول ما تنرفع، وما تكلف شيء لما ما فيه رفع."] },
  fig: { type: "match", prompt: ["Pick the compute option for each job.", "اختر خيار الحوسبة المناسب لكل مهمة."],
    opts: [["Amazon EC2", "Amazon EC2"], ["AWS Lambda", "AWS Lambda"], ["AWS Fargate", "AWS Fargate"], ["AWS Elastic Beanstalk", "AWS Elastic Beanstalk"], ["Amazon Lightsail", "Amazon Lightsail"]],
    items: [
      { q: ["Move an existing app and keep full control of the operating system.", "نقل تطبيق موجود مع تحكم كامل في نظام التشغيل."], a: 0, why: ["EC2 gives you virtual servers that you manage.", "EC2 يعطيك خوادم افتراضية تديرها بنفسك."] },
      { q: ["Run a short task each time a file is uploaded, with no servers.", "تشغيل مهمة قصيرة كل ما انرفع ملف، بدون خوادم."], a: 1, why: ["Lambda runs code in response to events and bills per request.", "Lambda يشغّل الكود استجابة للأحداث ويحاسبك على كل طلب."] },
      { q: ["Run containers without managing any servers.", "تشغيل حاويات بدون إدارة أي خوادم."], a: 2, why: ["Fargate is the serverless engine for ECS and EKS containers.", "Fargate هو محرك تشغيل الحاويات بدون خوادم لـ ECS و EKS."] },
      { q: ["Upload code and let AWS set up servers, load balancing and scaling.", "ترفع الكود و AWS تجهّز الخوادم وتوزيع الأحمال والتوسع."], a: 3, why: ["Elastic Beanstalk is the platform-as-a-service option.", "Elastic Beanstalk هو خيار المنصة كخدمة."] },
      { q: ["A small business website for a simple fixed monthly price.", "موقع لمنشأة صغيرة بسعر شهري ثابت وبسيط."], a: 4, why: ["Lightsail bundles a server, storage and data transfer at a fixed price.", "Lightsail يجمع الخادم والتخزين ونقل البيانات بسعر ثابت."] }
    ]},
  biz: ["Lambda and Fargate bill only while work runs, which suits irregular work. EC2 suits steady, long-running systems and can be discounted with Savings Plans.",
        "Lambda و Fargate تحاسبك بس وقت التشغيل، وهذا يناسب الشغل المتقطع. و EC2 يناسب الأنظمة المستمرة ويقدر ينخفض سعره بـ Savings Plans."],
  tech: ["EC2 Auto Scaling adds and removes instances. Elastic Load Balancing spreads requests across healthy instances in several zones. Scaling out means more servers. Scaling up means a bigger one.",
         "EC2 Auto Scaling يضيف ويحذف الخوادم، و Elastic Load Balancing يوزع الطلبات على الخوادم السليمة في أكثر من منطقة توفر. التوسع الأفقي يعني خوادم أكثر، والرأسي يعني خادم أكبر."],
  words: [
    [["Instance", "الخادم الافتراضي (Instance)"], ["A virtual server on Amazon EC2.", "خادم افتراضي على Amazon EC2."]],
    [["Serverless", "بدون خوادم (Serverless)"], ["You run code without managing servers, and AWS handles capacity.", "تشغّل الكود بدون ما تدير خوادم، و AWS تتولى السعة."]],
    [["Container", "الحاوية (Container)"], ["A package of an app and everything it needs, so it runs the same anywhere.", "حزمة فيها التطبيق وكل اللي يحتاجه، فيشتغل بنفس الشكل في أي مكان."]]
  ],
  exam: ["“Run code without provisioning servers” points to AWS Lambda.", "عبارة «تشغيل كود بدون تجهيز خوادم» تعني AWS Lambda."],
  q: [
    Q(3, ["Code must run each time a file is uploaded, with no servers to manage. Each run takes seconds. Which service fits?", "كود لازم يشتغل كل ما انرفع ملف، بدون خوادم تديرها، وكل تشغيل ياخذ ثواني. وش الخدمة المناسبة؟"],
      [["AWS Lambda", "AWS Lambda"], ["Amazon EC2", "Amazon EC2"], ["Amazon Lightsail", "Amazon Lightsail"], ["AWS Outposts", "AWS Outposts"]],
      ["Lambda runs event-driven code with no servers to manage.", "Lambda يشغّل الكود المرتبط بالأحداث بدون خوادم تديرها."]),
    Q(3, ["Which service spreads incoming traffic across several EC2 instances?", "أي خدمة توزّع الطلبات الواردة على عدة خوادم EC2؟"],
      [["Elastic Load Balancing", "Elastic Load Balancing"], ["EC2 Auto Scaling", "EC2 Auto Scaling"], ["Amazon Route 53", "Amazon Route 53"], ["AWS Global Accelerator", "AWS Global Accelerator"]],
      ["A load balancer distributes requests. Auto Scaling changes how many instances there are.", "موازن الأحمال يوزّع الطلبات، و Auto Scaling يغيّر عدد الخوادم."]),
    Q(3, ["A developer wants to upload code and have AWS handle servers, load balancing and scaling. Which service fits?", "مطوّر يبغى يرفع الكود و AWS تتولى الخوادم وتوزيع الأحمال والتوسع. وش يناسبه؟"],
      [["AWS Elastic Beanstalk", "AWS Elastic Beanstalk"], ["AWS CloudFormation", "AWS CloudFormation"], ["Amazon EC2", "Amazon EC2"], ["AWS Batch", "AWS Batch"]],
      ["Elastic Beanstalk is the platform-as-a-service option.", "Elastic Beanstalk هو خيار المنصة كخدمة."])
  ]},

{ id: "2-6", m: 2, d: 3, min: 5,
  t: ["Storage", "التخزين"],
  idea: ["Storage comes in three shapes: block (a disk), file (a shared folder) and object (files in buckets over the web). Amazon S3 storage classes let you pay less for data you rarely read.",
         "التخزين له ثلاث أشكال: كتلي (قرص)، وملفات (مجلد مشترك)، وكائنات (ملفات في حاويات عبر الويب). وفئات التخزين في Amazon S3 تخليك تدفع أقل على البيانات اللي نادراً تقرأها."],
  ex: { f: ["an environmental monitoring team", "فريق رصد بيئي"],
        x: ["The team downloads satellite images every week. New images are analysed for a month, checked a few times a year after that, and kept for ten years for reports. One S3 lifecycle rule moves each image to cheaper classes as it ages.",
            "الفريق ينزل صور أقمار صناعية كل أسبوع. الصور الجديدة تتحلل لمدة شهر، وبعدها يرجعون لها كم مرة في السنة، وتنحفظ عشر سنين للتقارير. قاعدة دورة حياة وحدة في S3 تنقل كل صورة لفئة أرخص مع تقدّم عمرها."] },
  fig: { type: "s3" },
  biz: ["Most data is written once and rarely read. Moving it to cheaper classes cuts the bill without deleting anything.",
        "أغلب البيانات تنكتب مرة وتنقرأ نادراً، ونقلها لفئات أرخص يقلل الفاتورة بدون ما تحذف شيء."],
  tech: ["Amazon EBS is a block disk for one EC2 instance. Amazon EFS is a shared file system for many Linux instances. Amazon S3 stores objects with eleven nines of durability.",
         "Amazon EBS قرص كتلي لخادم EC2 واحد، و Amazon EFS نظام ملفات مشترك لعدة خوادم Linux، و Amazon S3 يخزن الكائنات بمتانة إحدى عشر تسعة (99.999999999%)."],
  words: [
    [["Durability", "المتانة"], ["How unlikely it is that stored data is lost.", "مدى استبعاد ضياع البيانات المخزّنة."]],
    [["Lifecycle rule", "قاعدة دورة الحياة"], ["A rule that moves or deletes objects automatically by age.", "قاعدة تنقل الكائنات أو تحذفها تلقائياً حسب عمرها."]]
  ],
  exam: ["Unknown access pattern: S3 Intelligent-Tiering. Cheapest archive: S3 Glacier Deep Archive.", "نمط وصول غير معروف: S3 Intelligent-Tiering. وأرخص أرشيف: S3 Glacier Deep Archive."],
  q: [
    Q(3, ["Records must be kept for ten years and are almost never read. Retrieval within 12 hours is fine. Which class costs least?", "سجلات لازم تنحفظ عشر سنين ونادراً تنقرأ، والاسترجاع خلال 12 ساعة مقبول. أي فئة أرخص؟"],
      [["S3 Glacier Deep Archive", "S3 Glacier Deep Archive"], ["S3 Standard", "S3 Standard"], ["S3 Standard-IA", "S3 Standard-IA"], ["S3 One Zone-IA", "S3 One Zone-IA"]],
      ["Deep Archive is the lowest-cost class, built for data read once or twice a year.", "Deep Archive أرخص فئة، ومصممة لبيانات تنقرأ مرة أو مرتين في السنة."]),
    Q(3, ["Several Linux EC2 instances in different zones need the same shared file system. Which service fits?", "عدة خوادم Linux على EC2 في مناطق توفر مختلفة تحتاج نفس نظام الملفات المشترك. وش يناسب؟"],
      [["Amazon EFS", "Amazon EFS"], ["Amazon EBS", "Amazon EBS"], ["S3 Glacier", "S3 Glacier"], ["EC2 instance store", "EC2 instance store"]],
      ["EFS is shared file storage across instances and zones. An EBS volume serves one instance in one zone.", "EFS تخزين ملفات مشترك بين الخوادم والمناطق، بينما قرص EBS يخدم خادم واحد في منطقة وحدة."])
  ]},

{ id: "2-7", m: 2, d: 3, min: 4,
  t: ["Databases", "قواعد البيانات"],
  idea: ["AWS has a managed database for each shape of data. AWS handles patching, backups and failover. You keep control of your data and who can reach it.",
         "AWS عندها قاعدة بيانات مُدارة لكل نوع من البيانات. AWS تتولى التحديثات والنسخ الاحتياطي والتحويل عند العطل، وأنت تتحكم في بياناتك ومين يوصل لها."],
  ex: { f: ["a football club's fan app", "تطبيق جماهير نادي كرة قدم"],
        x: ["The club keeps ticket orders in Amazon RDS because orders need tables and transactions. Live reactions from thousands of fans during a match go to DynamoDB, which handles huge bursts of writes. Season statistics go to Redshift for analysis.",
            "النادي يحفظ طلبات التذاكر في Amazon RDS لأن الطلبات تحتاج جداول ومعاملات. وتفاعلات آلاف الجماهير وقت المباراة تروح لـ DynamoDB لأنها تتحمل دفعات كتابة ضخمة. وإحصائيات الموسم تروح لـ Redshift للتحليل."] },
  fig: { type: "pick", prompt: ["What does the data look like?", "وش شكل البيانات؟"], items: [
    { l: ["Tables, SQL, an engine you know", "جداول و SQL ومحرك تعرفه"], h: ["Amazon RDS", "Amazon RDS"], b: ["Managed MySQL, PostgreSQL, MariaDB, Oracle, SQL Server and Db2. AWS handles backups, patching and failover.", "قواعد MySQL و PostgreSQL و MariaDB و Oracle و SQL Server و Db2 مُدارة، و AWS تتولى النسخ الاحتياطي والتحديثات والتحويل عند العطل."] },
    { l: ["Relational, built for the cloud", "علائقية ومبنية للسحابة"], h: ["Amazon Aurora", "Amazon Aurora"], b: ["Compatible with MySQL and PostgreSQL, with storage copied across three Availability Zones.", "متوافقة مع MySQL و PostgreSQL، والتخزين منسوخ على ثلاث مناطق توفر."] },
    { l: ["Key and value at huge scale", "مفتاح وقيمة بحجم ضخم"], h: ["Amazon DynamoDB", "Amazon DynamoDB"], b: ["Serverless NoSQL with single-digit millisecond responses at any scale.", "قاعدة NoSQL بدون خوادم، وتستجيب في أجزاء قليلة من الثانية بأي حجم."] },
    { l: ["Answers in microseconds", "إجابات في أجزاء من المليون من الثانية"], h: ["Amazon ElastiCache", "Amazon ElastiCache"], b: ["An in-memory cache in front of a database that speeds up repeated reads.", "ذاكرة تخزين مؤقت قدّام قاعدة البيانات تسرّع القراءات المتكررة."] },
    { l: ["Analytics over billions of rows", "تحليلات على مليارات الصفوف"], h: ["Amazon Redshift", "Amazon Redshift"], b: ["A data warehouse for reporting and analysis over very large datasets.", "مستودع بيانات للتقارير والتحليل على بيانات ضخمة جداً."] },
    { l: ["JSON documents", "مستندات JSON"], h: ["Amazon DocumentDB", "Amazon DocumentDB"], b: ["A document database compatible with MongoDB.", "قاعدة بيانات مستندات متوافقة مع MongoDB."] },
    { l: ["Relationships between things", "علاقات بين الأشياء"], h: ["Amazon Neptune", "Amazon Neptune"], b: ["A graph database for social links, recommendations and fraud rings.", "قاعدة بيانات رسومية للعلاقات الاجتماعية والتوصيات وشبكات الاحتيال."] }
  ]},
  biz: ["Managed databases take patching, backups and recovery off your team's list.",
        "قواعد البيانات المُدارة تشيل عن فريقك التحديثات والنسخ الاحتياطي والاستعادة."],
  tech: ["RDS Multi-AZ keeps a standby copy in another zone for automatic failover. Read replicas spread read traffic. Aurora is AWS's own relational engine.",
         "خاصية Multi-AZ في RDS تحتفظ بنسخة احتياطية في منطقة توفر ثانية للتحويل التلقائي، والنسخ للقراءة (Read replicas) توزع طلبات القراءة، و Aurora محرك علائقي من AWS نفسها."],
  words: [
    [["Relational database", "قاعدة بيانات علائقية"], ["Data in tables of rows and columns, queried with SQL.", "بيانات في جداول بصفوف وأعمدة، وتُستعلم بـ SQL."]],
    [["NoSQL", "NoSQL"], ["Databases that store key-value pairs or documents instead of fixed tables.", "قواعد بيانات تخزن مفتاح وقيمة أو مستندات بدل الجداول الثابتة."]]
  ],
  exam: ["Relational with SQL: RDS or Aurora. Key-value at any scale: DynamoDB. Analytics: Redshift.", "علائقية مع SQL: RDS أو Aurora. مفتاح وقيمة بأي حجم: DynamoDB. تحليلات: Redshift."],
  q: [
    Q(3, ["Which database is a serverless key-value store with single-digit millisecond performance at any scale?", "أي قاعدة بيانات تخزن مفتاح وقيمة بدون خوادم، وتستجيب في أجزاء قليلة من الثانية بأي حجم؟"],
      [["Amazon DynamoDB", "Amazon DynamoDB"], ["Amazon RDS", "Amazon RDS"], ["Amazon Neptune", "Amazon Neptune"], ["Amazon Aurora", "Amazon Aurora"]],
      ["That description belongs to DynamoDB.", "هذا الوصف حق DynamoDB."]),
    Q(3, ["Which service is a data warehouse for analytics on very large datasets?", "أي خدمة هي مستودع بيانات للتحليل على بيانات ضخمة؟"],
      [["Amazon Redshift", "Amazon Redshift"], ["Amazon RDS", "Amazon RDS"], ["Amazon DynamoDB", "Amazon DynamoDB"], ["Amazon ElastiCache", "Amazon ElastiCache"]],
      ["Redshift is built for analytical queries over huge tables.", "Redshift مصمم للاستعلامات التحليلية على جداول ضخمة."])
  ]},

{ id: "2-8", m: 2, d: 3, min: 5,
  t: ["Networking", "الشبكات"],
  idea: ["Amazon VPC is your own private network inside a Region. Public subnets face the internet, and private subnets hide what must stay inside.",
         "Amazon VPC شبكتك الخاصة داخل منطقة AWS. الشبكات الفرعية العامة تواجه الإنترنت، والخاصة تخبّي اللي لازم يبقى داخل."],
  ex: { f: ["a logistics company at Jeddah port", "شركة لوجستية في ميناء جدة"],
        x: ["The shipment-tracking website sits in a public subnet. The database with customer addresses sits in a private subnet that the internet cannot reach. The head office connects to the VPC through a Site-to-Site VPN.",
            "موقع تتبع الشحنات في شبكة فرعية عامة، وقاعدة البيانات اللي فيها عناوين العملاء في شبكة فرعية خاصة ما يوصلها الإنترنت، والمقر الرئيسي يتصل بالـ VPC عن طريق Site-to-Site VPN."] },
  fig: { type: "vpc" },
  biz: ["Network layout decides what an attacker can reach. Keeping data in private subnets is a cheap and strong control.",
        "تصميم الشبكة يحدد وش يقدر يوصله المهاجم، وحفظ البيانات في شبكات فرعية خاصة حماية قوية وتكلفتها قليلة."],
  tech: ["Security groups are stateful firewalls around instances, with allow rules only. Network ACLs are stateless and sit at the subnet edge. AWS Direct Connect is a dedicated private line, while a VPN runs encrypted over the internet. Amazon Route 53 is DNS.",
         "مجموعات الأمان (Security groups) جدران حماية حول الخوادم، تتذكر الاتصال وفيها قواعد سماح بس. وقوائم التحكم (Network ACLs) على حدود الشبكة الفرعية ولا تتذكر الاتصال. و AWS Direct Connect خط خاص مخصص، بينما الـ VPN مشفّر عبر الإنترنت. و Amazon Route 53 خدمة DNS."],
  words: [
    [["Subnet", "الشبكة الفرعية"], ["A slice of a VPC's address range, placed in one Availability Zone.", "جزء من عناوين الـ VPC، موجود في منطقة توفر وحدة."]],
    [["Stateful", "تتذكر الاتصال (Stateful)"], ["Reply traffic is allowed back automatically.", "الرد على الاتصال يُسمح له تلقائياً."]]
  ],
  exam: ["Instance level and stateful: security group. Subnet level and stateless: network ACL.", "على مستوى الخادم وتتذكر الاتصال: Security group. على مستوى الشبكة الفرعية ولا تتذكر: Network ACL."],
  q: [
    Q(2, ["Which statement about security groups is true?", "أي عبارة صحيحة عن مجموعات الأمان (Security groups)؟"],
      [["They are stateful and act at the instance level", "تتذكر الاتصال وتعمل على مستوى الخادم"], ["They are stateless and act at the subnet level", "ما تتذكر الاتصال وتعمل على مستوى الشبكة الفرعية"], ["They support explicit deny rules", "فيها قواعد منع صريحة"], ["They only filter outbound traffic", "تفلتر الاتصالات الصادرة بس"]],
      ["Security groups are stateful, attach to instances and have allow rules only.", "مجموعات الأمان تتذكر الاتصال، وترتبط بالخوادم، وفيها قواعد سماح بس."]),
    Q(3, ["Which service gives a dedicated private connection from a data centre to AWS without using the internet?", "أي خدمة تعطي اتصال خاص مخصص من مركز البيانات إلى AWS بدون الإنترنت؟"],
      [["AWS Direct Connect", "AWS Direct Connect"], ["AWS Site-to-Site VPN", "AWS Site-to-Site VPN"], ["Amazon CloudFront", "Amazon CloudFront"], ["Internet gateway", "بوابة الإنترنت"]],
      ["Direct Connect is a private physical link. A VPN is encrypted but travels over the internet.", "Direct Connect رابط فعلي خاص، والـ VPN مشفّر لكنه يمر عبر الإنترنت."]),
    Q(3, ["Which service registers domain names and routes users with DNS?", "أي خدمة تسجّل أسماء النطاقات وتوجّه المستخدمين بالـ DNS؟"],
      [["Amazon Route 53", "Amazon Route 53"], ["Amazon CloudFront", "Amazon CloudFront"], ["Amazon API Gateway", "Amazon API Gateway"], ["AWS Transit Gateway", "AWS Transit Gateway"]],
      ["Route 53 is AWS's DNS and domain registration service.", "Route 53 خدمة DNS وتسجيل النطاقات في AWS."])
  ]},

{ id: "2-9", m: 2, d: 2, min: 5,
  t: ["Shared responsibility and IAM", "المسؤولية المشتركة و IAM"],
  idea: ["AWS secures the cloud itself. You secure what you put in it: your data, your users and your settings. IAM is where you decide who can do what.",
         "AWS تحمي السحابة نفسها، وأنت تحمي اللي تحطه فيها: بياناتك ومستخدميك وإعداداتك. و IAM هي المكان اللي تحدد فيه مين يقدر يسوي وش."],
  ex: { f: ["a private school group", "مجموعة مدارس أهلية"],
        x: ["The schools move their grading system to AWS. AWS guards the data-centre doors and the hardware. The schools still decide which teachers can see which grades, turn on multi-factor sign-in and encrypt student records.",
            "المدارس تنقل نظام الدرجات إلى AWS. و AWS تحمي أبواب مركز البيانات والأجهزة، والمدارس هي اللي تحدد أي معلم يشوف أي درجات، وتفعّل التحقق متعدد العوامل، وتشفّر سجلات الطلاب."] },
  fig: { type: "stack", you: ["You", "أنت"], them: ["AWS", "AWS"],
    rows: [["Customer data", "بيانات العميل"], ["Identities and permissions (IAM, MFA)", "الهويات والصلاحيات (IAM و MFA)"], ["Encryption choices", "خيارات التشفير"], ["Application code", "كود التطبيق"], ["Firewall settings (security groups, bucket policies)", "إعدادات الحماية (Security groups وسياسات الحاويات)"], ["Platform and runtime", "المنصة وبيئة التشغيل"], ["Guest operating system and patches", "نظام التشغيل وتحديثاته"], ["Virtualisation layer", "طبقة المحاكاة الافتراضية"], ["Servers, storage and network hardware", "أجهزة الخوادم والتخزين والشبكة"], ["Regions, zones, buildings and guards", "المناطق ومراكز البيانات والمباني والحراسة"]],
    states: [
      { l: ["Amazon EC2", "Amazon EC2"], own: [1, 1, 1, 1, 1, 1, 1, 0, 0, 0], cap: ["Infrastructure service. You patch the operating system yourself.", "خدمة بنية تحتية، وأنت تحدّث نظام التشغيل بنفسك."] },
      { l: ["Amazon RDS", "Amazon RDS"], own: [1, 1, 1, 1, 1, 0, 0, 0, 0, 0], cap: ["Managed service. AWS runs the database engine and the operating system.", "خدمة مُدارة، و AWS تشغّل محرك قاعدة البيانات ونظام التشغيل."] },
      { l: ["Lambda, S3, DynamoDB", "Lambda و S3 و DynamoDB"], own: [1, 1, 1, 1, 1, 0, 0, 0, 0, 0], cap: ["Serverless. The top five layers stay yours whatever the service.", "بدون خوادم، والطبقات الخمس العليا تبقى عليك مهما كانت الخدمة."] }
    ]},
  biz: ["Moving to AWS does not move accountability for your data. Managed services shift more work to AWS, a good reason to prefer them when your team is small.",
        "الانتقال لـ AWS ما ينقل مسؤوليتك عن بياناتك. والخدمات المُدارة تنقل شغل أكثر على AWS، وهذا سبب منطقي لتفضيلها لو فريقك صغير."],
  tech: ["In IAM, a user is a person or app with long-term credentials, a group bundles users, a policy is a JSON document of permissions, and a role gives temporary credentials. Protect the root user with MFA and grant least privilege.",
         "في IAM: المستخدم شخص أو تطبيق ببيانات دخول دائمة، والمجموعة تجمع المستخدمين، والسياسة مستند JSON فيه الصلاحيات، والدور (Role) يعطي صلاحيات مؤقتة. احمِ حساب الجذر بالتحقق متعدد العوامل، وأعطِ أقل صلاحية لازمة."],
  words: [
    [["Root user", "حساب الجذر (Root)"], ["The email that created the account. It can do everything, so keep it locked away.", "البريد اللي أنشأ الحساب، ويقدر يسوي كل شيء، فخلّه مقفول."]],
    [["Least privilege", "أقل صلاحية"], ["Give only the permissions a task needs.", "تعطي فقط الصلاحيات اللي تحتاجها المهمة."]],
    [["MFA", "التحقق متعدد العوامل"], ["A second proof at sign-in, such as a code from a phone app.", "إثبات ثاني عند الدخول، مثل رمز من تطبيق في الجوال."]]
  ],
  exam: ["AWS: security of the cloud. Customer: security in the cloud.", "AWS مسؤولة عن أمن السحابة، والعميل مسؤول عن الأمن داخل السحابة."],
  q: [
    Q(2, ["Who patches the guest operating system on an Amazon EC2 instance?", "مين يحدّث نظام التشغيل على خادم Amazon EC2؟"],
      [["The customer", "العميل"], ["AWS", "AWS"], ["AWS Support", "دعم AWS"], ["The AWS Partner Network", "شبكة شركاء AWS"]],
      ["EC2 is infrastructure as a service, so the customer manages the operating system and above.", "EC2 بنية تحتية كخدمة، فالعميل يدير نظام التشغيل وفوق."]),
    Q(2, ["An application on EC2 must read files from S3. What is the most secure way to grant access?", "تطبيق على EC2 يحتاج يقرأ ملفات من S3. وش أأمن طريقة لإعطائه الصلاحية؟"],
      [["Attach an IAM role to the instance", "ربط دور IAM بالخادم"], ["Store access keys in the code", "حفظ مفاتيح الوصول في الكود"], ["Use the root user's keys", "استخدام مفاتيح حساب الجذر"], ["Make the bucket public", "جعل الحاوية عامة"]],
      ["A role gives the instance temporary credentials, with no keys to store or leak.", "الدور يعطي الخادم صلاحيات مؤقتة، بدون مفاتيح ممكن تتسرب."]),
    Q(2, ["Which task is always AWS's responsibility?", "أي مهمة دائماً على AWS؟"],
      [["Physical security of the data centres", "الأمن المادي لمراكز البيانات"], ["Classifying customer data", "تصنيف بيانات العميل"], ["Writing IAM policies", "كتابة سياسات IAM"], ["Configuring security group rules", "إعداد قواعد مجموعات الأمان"]],
      ["AWS secures facilities and hardware. The rest of the list is security in the cloud.", "AWS تحمي المرافق والأجهزة، والباقي من مسؤولية العميل داخل السحابة."])
  ]},

{ id: "2-10", m: 2, d: 2, min: 4,
  t: ["Security and monitoring tools", "أدوات الأمن والمراقبة"],
  idea: ["Each AWS security service answers one worry. Learn the worry, and the service name follows.",
         "كل خدمة أمن في AWS تجاوب على قلق معيّن. اعرف القلق، وبتعرف اسم الخدمة."],
  ex: { f: ["a bank's security team", "فريق الأمن في بنك"],
        x: ["The team gets three alerts in one morning: a sign-in from an unusual country, a storage bucket holding national ID numbers, and a flood of traffic on the mobile banking site. Each alert comes from a different AWS service.",
            "الفريق يستلم ثلاث تنبيهات في صباح واحد: دخول من دولة غير معتادة، وحاوية تخزين فيها أرقام هويات، وسيل من الطلبات على موقع البنك. كل تنبيه جاي من خدمة مختلفة في AWS."] },
  fig: { type: "pick", prompt: ["What is the worry?", "وش القلق؟"], items: [
    { l: ["A flood of traffic takes the site down", "سيل من الطلبات يوقف الموقع"], h: ["AWS Shield", "AWS Shield"], b: ["Protection against DDoS attacks. Shield Standard is on for every customer at no charge. Shield Advanced adds detection, a response team and cost protection.", "حماية من هجمات حجب الخدمة الموزعة (DDoS). نسخة Standard مفعّلة لكل العملاء مجاناً، و Advanced تضيف كشف أدق وفريق استجابة وحماية من التكاليف."] },
    { l: ["SQL injection or bad bots hit the web app", "حقن SQL أو روبوتات ضارة تهاجم التطبيق"], h: ["AWS WAF", "AWS WAF"], b: ["A web application firewall. Rules block or allow web requests in front of CloudFront, a load balancer or API Gateway.", "جدار حماية لتطبيقات الويب، وقواعده تمنع أو تسمح بالطلبات قدّام CloudFront أو موازن الأحمال أو API Gateway."] },
    { l: ["Someone is using stolen credentials", "أحد يستخدم بيانات دخول مسروقة"], h: ["Amazon GuardDuty", "Amazon GuardDuty"], b: ["Threat detection that reads CloudTrail events, VPC Flow Logs and DNS logs and raises findings.", "كشف تهديدات يقرأ أحداث CloudTrail وسجلات VPC Flow Logs وسجلات DNS ويطلع تنبيهات."] },
    { l: ["Servers run software with known holes", "خوادم تشغّل برامج فيها ثغرات معروفة"], h: ["Amazon Inspector", "Amazon Inspector"], b: ["Automated vulnerability scanning for EC2, container images and Lambda.", "فحص تلقائي للثغرات في EC2 وصور الحاويات و Lambda."] },
    { l: ["Personal data may be sitting in S3", "ممكن فيه بيانات شخصية في S3"], h: ["Amazon Macie", "Amazon Macie"], b: ["Uses machine learning to find and classify sensitive data in S3 buckets.", "يستخدم تعلم الآلة عشان يلقى البيانات الحساسة في حاويات S3 ويصنّفها."] },
    { l: ["We need to know who did what", "نبغى نعرف مين سوّى وش"], h: ["AWS CloudTrail", "AWS CloudTrail"], b: ["Records API activity: who made each call, when and from where.", "يسجل نشاط الواجهات البرمجية: مين سوّى كل طلب، ومتى، ومن وين."] },
    { l: ["A resource drifted from the approved setup", "مورد تغيّر عن الإعداد المعتمد"], h: ["AWS Config", "AWS Config"], b: ["Tracks resource settings over time and checks them against your rules.", "يتابع إعدادات الموارد عبر الوقت ويقارنها بقواعدك."] },
    { l: ["CPU is high and we want an alarm", "المعالج مرتفع ونبغى تنبيه"], h: ["Amazon CloudWatch", "Amazon CloudWatch"], b: ["Collects metrics and logs, draws dashboards and raises alarms.", "يجمع المقاييس والسجلات، ويعرض لوحات متابعة، ويطلق التنبيهات."] }
  ]},
  biz: ["Auditors ask three questions: who did it, what was the effect, and was the setup allowed. CloudTrail, CloudWatch and AWS Config answer them.",
        "المدققون يسألون ثلاث أسئلة: مين سوّاها، ووش كان أثرها، وهل الإعداد مسموح. و CloudTrail و CloudWatch و AWS Config تجاوب عليها."],
  tech: ["AWS Security Hub gathers findings from GuardDuty, Inspector and Macie in one place. AWS Artifact gives you AWS's own compliance reports.",
         "AWS Security Hub يجمع نتائج GuardDuty و Inspector و Macie في مكان واحد، و AWS Artifact يعطيك تقارير امتثال AWS نفسها."],
  words: [
    [["DDoS", "هجوم حجب الخدمة الموزع (DDoS)"], ["A flood of traffic from many machines meant to knock a service offline.", "سيل من الطلبات من أجهزة كثيرة هدفه إيقاف الخدمة."]],
    [["Finding", "نتيجة (Finding)"], ["An alert a security service raises about a possible problem.", "تنبيه تطلعه خدمة أمن عن مشكلة محتملة."]]
  ],
  exam: ["Who deleted it: CloudTrail. CPU above 80%: CloudWatch. Was the bucket ever public: Config.", "مين حذفها: CloudTrail. المعالج فوق 80%: CloudWatch. هل كانت الحاوية عامة في يوم: Config."],
  q: [
    Q(2, ["Which service records API calls, showing who did what and when?", "أي خدمة تسجّل استدعاءات الواجهات البرمجية وتوضح مين سوّى وش ومتى؟"],
      [["AWS CloudTrail", "AWS CloudTrail"], ["Amazon CloudWatch", "Amazon CloudWatch"], ["AWS Config", "AWS Config"], ["Amazon Inspector", "Amazon Inspector"]],
      ["CloudTrail is the audit log of API activity. CloudWatch watches performance.", "CloudTrail سجل تدقيق لنشاط الواجهات البرمجية، و CloudWatch يراقب الأداء."]),
    Q(2, ["Which service finds sensitive data such as personal information in Amazon S3?", "أي خدمة تكتشف البيانات الحساسة مثل المعلومات الشخصية في Amazon S3؟"],
      [["Amazon Macie", "Amazon Macie"], ["Amazon GuardDuty", "Amazon GuardDuty"], ["Amazon Inspector", "Amazon Inspector"], ["AWS Shield", "AWS Shield"]],
      ["Macie classifies sensitive data in S3. GuardDuty detects threats and Inspector finds vulnerabilities.", "Macie يصنّف البيانات الحساسة في S3، و GuardDuty يكشف التهديدات، و Inspector يلقى الثغرات."]),
    Q(2, ["Which service protects a web application from SQL injection?", "أي خدمة تحمي تطبيق الويب من حقن SQL؟"],
      [["AWS WAF", "AWS WAF"], ["AWS Shield Standard", "AWS Shield Standard"], ["Amazon GuardDuty", "Amazon GuardDuty"], ["Network ACLs", "Network ACLs"]],
      ["AWS WAF inspects web requests. Shield handles DDoS, and network ACLs filter only by address and port.", "AWS WAF يفحص طلبات الويب، و Shield للـ DDoS، و Network ACLs تفلتر بالعنوان والمنفذ بس."])
  ]},

/* ============ MODULE 3 (follows the course outline) ============ */
{ id: "3-1", m: 3, d: 0, min: 4,
  t: ["Cloud adoption is more than technology", "تبنّي السحابة أكبر من التقنية"],
  idea: ["Adopting cloud changes how an organisation plans, buys, secures and pays for IT. Buying it well needs finance, legal, security and IT at the same table from the start.",
         "تبنّي السحابة يغيّر طريقة تخطيط المنظمة لتقنية المعلومات وشرائها وحمايتها والدفع عليها. وعشان تشتريها صح، لازم المالية والقانونية والأمن والتقنية يكونون على نفس الطاولة من البداية."],
  ex: { f: ["a municipality", "بلدية"],
        x: ["A municipality wants to move its permits system to the cloud. Procurement writes the tender alone, using the template for buying servers. Six months later legal objects to the terms, security asks where the data will be stored, and finance cannot budget for a variable bill. The project starts over.",
            "بلدية تبغى تنقل نظام التصاريح للسحابة. إدارة المشتريات كتبت المنافسة لحالها باستخدام نموذج شراء الخوادم. بعد ستة شهور اعترضت القانونية على الشروط، وسأل الأمن وين بتنحفظ البيانات، والمالية ما قدرت تعتمد ميزانية لفاتورة متغيرة، ورجع المشروع من الصفر."] },
  fig: { type: "pick", prompt: ["Pick a stakeholder to see their question and a short answer.", "اختر صاحب مصلحة وشوف سؤاله والجواب المختصر."], items: [
    { l: ["Finance", "المالية"], h: ["How do we budget for a bill that changes every month?", "كيف نعتمد ميزانية لفاتورة تتغير كل شهر؟"], b: ["Estimate the usage, set a yearly ceiling, and track spending with budgets and alerts.", "نقدّر الاستخدام، ونحدد سقف سنوي، ونتابع الصرف بالميزانيات والتنبيهات."] },
    { l: ["Legal", "القانونية"], h: ["Can we accept the standard terms?", "هل نقدر نقبل الشروط القياسية؟"], b: ["Cloud is sold on commercial terms that are the same for every customer. Review them early instead of drafting new ones.", "السحابة تُباع بشروط تجارية موحّدة لكل العملاء، فراجعها بدري بدل ما تكتب شروط جديدة."] },
    { l: ["Security", "الأمن"], h: ["Who protects what?", "مين يحمي وش؟"], b: ["The shared responsibility model splits it. Independent audit reports prove AWS's side.", "نموذج المسؤولية المشتركة يقسمها، وتقارير التدقيق المستقلة تثبت جانب AWS."] },
    { l: ["IT", "التقنية"], h: ["What changes in our daily work?", "وش يتغير في شغلنا اليومي؟"], b: ["Less hardware care, more automation, monitoring and cost control.", "عناية أقل بالأجهزة، وأتمتة ومراقبة وضبط تكلفة أكثر."] },
    { l: ["Procurement", "المشتريات"], h: ["What exactly are we buying?", "وش اللي نشتريه بالضبط؟"], b: ["Access to services at published prices, plus any people hired to help. Buy those two separately.", "وصول لخدمات بأسعار معلنة، ومعه أي خبرات تستعين فيها، واشترِ كل واحد لحاله."] },
    { l: ["Leadership", "القيادة"], h: ["Why now?", "ليش الحين؟"], b: ["Faster delivery, less risk of buying the wrong size, and national direction such as the Cloud First Policy.", "تسليم أسرع، ومخاطر أقل في شراء حجم غلط، وتوجّه وطني مثل سياسة الحوسبة السحابية أولاً."] }
  ]},
  biz: ["Bring stakeholders in before the tender is written. Most cloud deals stall on a question someone could have answered in the first meeting.",
        "اجمع أصحاب المصلحة قبل كتابة المنافسة. أغلب صفقات السحابة تتعطل بسبب سؤال كان ممكن يتجاوب عليه في أول اجتماع."],
  tech: ["Technical teams supply three facts that shape the contract: the usage estimate, the security design and the list of data that must stay in the country.",
         "الفرق التقنية تقدّم ثلاث معلومات تشكّل العقد: تقدير الاستخدام، وتصميم الأمن، وقائمة البيانات اللي لازم تبقى داخل المملكة."],
  words: [
    [["Acquisition", "الاستحواذ"], ["The whole process of planning, buying and then managing a service.", "العملية كاملة من التخطيط والشراء إلى إدارة الخدمة."]],
    [["Stakeholder", "صاحب المصلحة"], ["Anyone affected by the decision or needed to approve it.", "أي شخص يتأثر بالقرار أو لازم يعتمده."]]
  ],
  q: [
    Q(0, ["Why should finance, legal and security join a cloud purchase early?", "ليش لازم المالية والقانونية والأمن يدخلون في شراء السحابة من بدري؟"],
      [["Their questions on budget, terms and data can block the deal later", "أسئلتهم عن الميزانية والشروط والبيانات ممكن توقف الصفقة لاحقاً"], ["AWS requires them to sign the account", "AWS تشترط توقيعهم على الحساب"], ["They must configure the servers", "لازم يجهّزون الخوادم"], ["Cloud contracts need three signatures", "عقود السحابة تحتاج ثلاث توقيعات"]],
      ["Each of them has a question the contract must answer, so the answers belong in the plan from day one.", "كل واحد منهم عنده سؤال لازم العقد يجاوب عليه، فالإجابات مكانها الخطة من أول يوم."]),
    Q(0, ["Finance asks how to budget for a bill that changes monthly. What is the best short answer?", "المالية تسأل كيف نعتمد ميزانية لفاتورة تتغير شهرياً. وش أفضل جواب مختصر؟"],
      [["Estimate usage, set a ceiling and track it with budgets and alerts", "نقدّر الاستخدام ونحط سقف ونتابعه بالميزانيات والتنبيهات"], ["Pay for three years of servers up front", "ندفع لثلاث سنين خوادم مقدماً"], ["Wait until cloud prices are fixed", "ننتظر لين تثبت أسعار السحابة"], ["Ask AWS for a fixed invoice", "نطلب من AWS فاتورة ثابتة"]],
      ["A ceiling plus monitoring gives finance control without fixing a number in advance.", "السقف مع المتابعة يعطي المالية تحكم بدون تثبيت رقم مقدماً."])
  ]},

{ id: "3-2", m: 3, d: 1, min: 4,
  t: ["Rethinking procurement", "إعادة النظر في الشراء"],
  idea: ["Traditional IT buying assumes you know the exact quantity years ahead. Cloud is bought like a utility: you agree the terms and prices, then pay for what you use.",
         "الشراء التقليدي يفترض إنك تعرف الكمية بالضبط لسنين قدّام. أما السحابة فتنشرى مثل الكهرباء: تتفق على الشروط والأسعار، وتدفع على قد استخدامك."],
  ex: { f: ["a water utility", "شركة مياه"],
        x: ["The utility used to buy servers through a five-year tender with a fixed parts list. By year three the parts were outdated and the capacity too small for smart meters. With cloud, the contract fixes the terms and the price list, and the quantity follows the meters.",
            "الشركة كانت تشتري الخوادم بمنافسة لخمس سنين بقائمة قطع ثابتة. في السنة الثالثة صارت القطع قديمة والسعة ما تكفي للعدادات الذكية. مع السحابة، العقد يثبّت الشروط وقائمة الأسعار، والكمية تمشي مع العدادات."] },
  fig: { type: "toggle", cols: [["Question", "السؤال"], ["Answer", "الجواب"]], states: [
    { l: ["Traditional", "التقليدي"], cap: ["Built for physical goods delivered once.", "مصمم لسلع ملموسة تُسلَّم مرة وحدة."], rows: [
      [["What do we specify?", "وش نحدد؟"], ["Exact hardware models and quantities", "موديلات الأجهزة وكمياتها بالضبط"]],
      [["How is the price set?", "كيف يتحدد السعر؟"], ["Negotiated once for the whole term", "يتفاوض عليه مرة لكامل المدة"]],
      [["When do we pay?", "متى ندفع؟"], ["Mostly up front", "غالباً مقدماً"]],
      [["What if needs change?", "وش لو تغيرت الاحتياجات؟"], ["A new tender", "منافسة جديدة"]],
      [["Who carries the risk of the wrong size?", "مين يتحمل خطر الحجم الغلط؟"], ["The buyer", "المشتري"]]
    ]},
    { l: ["Cloud", "السحابة"], cap: ["Built for a service whose use goes up and down.", "مصمم لخدمة استخدامها يرتفع وينخفض."], rows: [
      [["What do we specify?", "وش نحدد؟"], ["Outcomes, security needs and data location", "النتائج المطلوبة ومتطلبات الأمن وموقع البيانات"]],
      [["How is the price set?", "كيف يتحدد السعر؟"], ["Published per-unit prices, which often fall over time", "أسعار معلنة لكل وحدة، وغالباً تنخفض مع الوقت"]],
      [["When do we pay?", "متى ندفع؟"], ["Monthly, after use, for what was used", "شهرياً، بعد الاستخدام، على قد اللي استخدمته"]],
      [["What if needs change?", "وش لو تغيرت الاحتياجات؟"], ["Use more or less under the same contract", "تستخدم أكثر أو أقل تحت نفس العقد"]],
      [["Who carries the risk of the wrong size?", "مين يتحمل خطر الحجم الغلط؟"], ["Much less risk, because capacity is not bought in advance", "خطر أقل بكثير، لأن السعة ما تنشرى مقدماً"]]
    ]}
  ]},
  biz: ["Judge cloud bids on the price list, the terms, the security evidence and the support, not on one total that assumes fixed use.",
        "قيّم عروض السحابة على قائمة الأسعار والشروط وأدلة الأمن والدعم، مو على رقم إجمالي يفترض استخدام ثابت."],
  tech: ["Give procurement a realistic usage estimate. The AWS Pricing Calculator turns a planned architecture into a monthly estimate that a budget can be built on.",
         "أعطِ المشتريات تقدير استخدام واقعي. و AWS Pricing Calculator يحوّل التصميم المخطط لتقدير شهري تنبني عليه الميزانية."],
  words: [
    [["Pay-as-you-go", "الدفع حسب الاستخدام"], ["Paying for actual use at published rates, with no long-term commitment required.", "تدفع على الاستخدام الفعلي بأسعار معلنة، بدون التزام طويل."]],
    [["Tender", "المنافسة"], ["A formal request for bids from suppliers.", "طلب رسمي لعروض الموردين."]]
  ],
  q: [
    Q(1, ["How does buying cloud differ from buying servers?", "وش الفرق بين شراء السحابة وشراء الخوادم؟"],
      [["You agree terms and prices, then pay for actual use", "تتفق على الشروط والأسعار، وبعدها تدفع على الاستخدام الفعلي"], ["You specify every hardware model in advance", "تحدد كل موديل أجهزة مقدماً"], ["You pay the full contract value on day one", "تدفع قيمة العقد كاملة في أول يوم"], ["Quantities cannot change during the contract", "الكميات ما تتغير خلال العقد"]],
      ["Cloud is consumed like a utility, so quantity is not fixed up front.", "السحابة تُستهلك مثل الخدمات العامة، فالكمية ما تتحدد مقدماً."]),
    Q(4, ["Which AWS tool turns a planned architecture into a monthly cost estimate?", "أي أداة في AWS تحوّل التصميم المخطط لتقدير تكلفة شهري؟"],
      [["AWS Pricing Calculator", "AWS Pricing Calculator"], ["AWS Cost Explorer", "AWS Cost Explorer"], ["AWS Budgets", "AWS Budgets"], ["AWS Artifact", "AWS Artifact"]],
      ["The Pricing Calculator models a workload before it is built. Cost Explorer looks at past spend.", "Pricing Calculator يقدّر تكلفة النظام قبل بنائه، و Cost Explorer يحلل الصرف السابق."])
  ]},

{ id: "3-3", m: 3, d: 0, min: 4,
  t: ["Separate infrastructure from services and labour", "فصل البنية التحتية عن الخدمات والعمالة"],
  idea: ["A cloud project buys two different things: the cloud services, billed by use, and the people who design, migrate and run them, billed by effort. Put them on separate lines.",
         "مشروع السحابة يشتري شيئين مختلفين: خدمات السحابة وتُحاسب حسب الاستخدام، والأشخاص اللي يصممون وينقلون ويشغّلون وتُحاسب حسب الجهد. حط كل واحد في بند مستقل."],
  ex: { f: ["a ministry", "وزارة"],
        x: ["A ministry bundles AWS usage and a partner's migration team into one fixed-price contract. When usage grows, the partner cannot add servers without a contract change, and the ministry cannot tell how much it pays for cloud and how much for people. Two lines would have avoided both problems.",
            "وزارة جمعت استخدام AWS وفريق الترحيل من شريك في عقد واحد بسعر ثابت. لما زاد الاستخدام ما قدر الشريك يضيف خوادم بدون تعديل العقد، والوزارة ما عرفت كم تدفع على السحابة وكم على الأشخاص. بندين منفصلين كانوا بيتجنبون المشكلتين."] },
  fig: { type: "match", prompt: ["Sort each item onto the right line.", "حط كل بند في المكان الصح."],
    opts: [["Infrastructure (cloud services)", "البنية التحتية (خدمات السحابة)"], ["Services and labour", "الخدمات والعمالة"]],
    items: [
      { q: ["Amazon EC2 hours for the permits system", "ساعات Amazon EC2 لنظام التصاريح"], a: 0, why: ["Metered usage at published prices.", "استخدام يُقاس بأسعار معلنة."] },
      { q: ["A partner team migrating 40 servers", "فريق شريك ينقل 40 خادم"], a: 1, why: ["People and effort, priced by the job or by time.", "أشخاص وجهد، يُسعّر بالمهمة أو بالوقت."] },
      { q: ["Amazon S3 storage for scanned documents", "تخزين Amazon S3 للمستندات الممسوحة"], a: 0, why: ["Storage is billed per gigabyte per month.", "التخزين يُحاسب بالجيجابايت شهرياً."] },
      { q: ["Training staff on AWS", "تدريب الموظفين على AWS"], a: 1, why: ["Training is a service delivered by people.", "التدريب خدمة يقدمها أشخاص."] },
      { q: ["A managed service provider running systems at night", "مزوّد خدمات مُدارة يشغّل الأنظمة بالليل"], a: 1, why: ["Operations staff are labour, even when the work is in the cloud.", "فريق التشغيل عمالة، حتى لو الشغل في السحابة."] },
      { q: ["Data transfer out to citizens", "نقل البيانات للمواطنين"], a: 0, why: ["Data transfer out is a metered cloud charge.", "نقل البيانات للخارج رسوم سحابية تُقاس."] }
    ]},
  biz: ["Separate lines let each part be priced the right way: usage at published rates under a ceiling, and labour as a fixed price or as time and materials.",
        "البنود المنفصلة تخلي كل جزء يتسعّر بالطريقة الصح: الاستخدام بالأسعار المعلنة تحت سقف، والعمالة بسعر ثابت أو حسب الوقت والمواد."],
  tech: ["Keep the cloud account in the organisation's own name even when a partner does the work. Access can then be handed over or removed without moving any system.",
         "خلّ حساب السحابة باسم المنظمة حتى لو الشريك هو اللي يشتغل، وكذا تقدر تسلّم الصلاحيات أو تسحبها بدون ما تنقل أي نظام."],
  words: [
    [["Time and materials", "الوقت والمواد"], ["Paying for labour by the hours worked plus costs.", "الدفع على العمالة حسب ساعات العمل والتكاليف."]],
    [["Managed service provider", "مزوّد خدمات مُدارة"], ["A company that runs your cloud systems for you.", "شركة تشغّل أنظمتك السحابية بالنيابة عنك."]]
  ],
  q: [
    Q(0, ["Why separate cloud infrastructure from labour in a contract?", "ليش نفصل البنية التحتية السحابية عن العمالة في العقد؟"],
      [["Usage changes month to month while labour is priced by effort, so each needs its own pricing", "الاستخدام يتغير كل شهر والعمالة تتسعّر بالجهد، فكل واحد يحتاج تسعير خاص"], ["AWS does not allow partners to bill for labour", "AWS ما تسمح للشركاء يحاسبون على العمالة"], ["Labour must always be paid up front", "العمالة لازم تندفع مقدماً دائماً"], ["Infrastructure can only be bought through a tender", "البنية التحتية ما تنشرى إلا بمنافسة"]],
      ["The two follow different cost patterns, so mixing them hides both.", "الاثنين لهم نمط تكلفة مختلف، وخلطهم يخفي الاثنين."]),
    Q(0, ["Which item belongs on the infrastructure line?", "أي بند مكانه خط البنية التحتية؟"],
      [["Amazon S3 storage", "تخزين Amazon S3"], ["A migration team", "فريق ترحيل"], ["Staff training", "تدريب الموظفين"], ["A project manager", "مدير مشروع"]],
      ["S3 storage is a metered cloud service. The others are people.", "تخزين S3 خدمة سحابية تُقاس، والباقي أشخاص."])
  ]},

{ id: "3-4", m: 3, d: 4, min: 4,
  t: ["Pricing in a cloud contract", "التسعير في عقد السحابة"],
  idea: ["Cloud prices are published per unit and the total changes with use. A good contract funds an estimate and sets a ceiling, instead of fixing a total for capacity you may never use.",
         "أسعار السحابة معلنة لكل وحدة، والإجمالي يتغير مع الاستخدام. العقد الجيد يموّل تقدير ويحط سقف، بدل ما يثبّت مبلغ إجمالي على سعة يمكن ما تستخدمها."],
  ex: { f: ["an events ticketing platform", "منصة تذاكر فعاليات"],
        x: ["The platform's use jumps in festival months and is quiet the rest of the year. A fixed yearly payment sized for the festival peak would pay for idle capacity most of the year. Pay-as-you-go under a ceiling follows the real pattern.",
            "استخدام المنصة يقفز في أشهر المواسم ويهدأ بقية السنة. دفعة سنوية ثابتة محسوبة على ذروة الموسم بتدفع على سعة عاطلة أغلب السنة، والدفع حسب الاستخدام تحت سقف يمشي مع النمط الحقيقي."] },
  fig: { type: "spend", mode: "procure" },
  biz: ["Set a yearly not-to-exceed ceiling, review spend every month, and raise the ceiling through a simple amendment if use grows.",
        "حط سقف سنوي ما يتجاوزه الصرف، وراجع الإنفاق كل شهر، وارفع السقف بتعديل بسيط لو زاد الاستخدام."],
  tech: ["Volume discounts and Savings Plans can lower unit prices for steady use. The ceiling still protects against surprises from spiky workloads.",
         "خصومات الكميات و Savings Plans تخفّض سعر الوحدة للاستخدام المستمر، والسقف يحمي من المفاجآت في الأحمال المتذبذبة."],
  words: [
    [["Not-to-exceed ceiling", "السقف الأعلى"], ["The most the organisation will spend in a period without a new approval.", "أعلى مبلغ تصرفه المنظمة في فترة بدون موافقة جديدة."]],
    [["In arrears", "الدفع بعد الاستخدام"], ["Paying after use, at the end of each month.", "الدفع بعد الاستخدام، في نهاية كل شهر."]]
  ],
  q: [
    Q(4, ["Why is a fixed yearly payment a poor fit for spiky cloud use?", "ليش الدفعة السنوية الثابتة ما تناسب الاستخدام المتذبذب؟"],
      [["It pays for peak capacity all year, even in quiet months", "تدفع على سعة الذروة طول السنة، حتى في الأشهر الهادية"], ["Cloud prices are never published", "أسعار السحابة ما تنعلن أبداً"], ["AWS does not accept yearly payments", "AWS ما تقبل الدفع السنوي"], ["It removes the shared responsibility model", "تلغي نموذج المسؤولية المشتركة"]],
      ["A fixed payment sized for the peak wastes money in every quiet month.", "الدفعة الثابتة المحسوبة على الذروة تهدر المال في كل شهر هادي."]),
    Q(0, ["What does a not-to-exceed ceiling do in a cloud contract?", "وش دور السقف الأعلى في عقد السحابة؟"],
      [["Caps spending for a period while use stays flexible below it", "يحدد حد للصرف في فترة، والاستخدام يبقى مرن تحته"], ["Fixes the exact monthly bill", "يثبّت الفاتورة الشهرية بالضبط"], ["Guarantees a discount from AWS", "يضمن خصم من AWS"], ["Limits the number of Regions", "يحدد عدد المناطق"]],
      ["The ceiling is a limit, not a forecast. Spend below it can rise and fall.", "السقف حد أعلى وليس توقع، والصرف تحته يرتفع وينخفض."])
  ]},

{ id: "3-5", m: 3, d: 2, min: 5,
  t: ["Security, data sovereignty and residency", "الأمان وسيادة البيانات وإقامة البيانات"],
  idea: ["Data residency is where your data is physically stored. Data sovereignty is which country's laws apply to it and who controls access. On AWS you choose the Region, and your content stays there unless you move it.",
         "إقامة البيانات تعني وين تنحفظ بياناتك فعلياً، وسيادة البيانات تعني أي قوانين دولة تنطبق عليها ومين يتحكم في الوصول لها. في AWS أنت تختار المنطقة، وبياناتك تبقى فيها إلا إذا نقلتها أنت."],
  ex: { f: ["a health insurer", "شركة تأمين صحي"],
        x: ["A Saudi health insurer must keep member records under Saudi rules. It lists which data is personal, picks a Region that meets the rules, encrypts the records with keys it controls in AWS KMS, and downloads AWS's audit reports from AWS Artifact instead of asking for a site visit.",
            "شركة تأمين صحي سعودية لازم تحفظ سجلات المشتركين حسب الأنظمة السعودية. تحدد البيانات الشخصية، وتختار منطقة تحقق المتطلبات، وتشفّر السجلات بمفاتيح تتحكم فيها في AWS KMS، وتنزّل تقارير تدقيق AWS من AWS Artifact بدل ما تطلب زيارة ميدانية."] },
  fig: { type: "match", prompt: ["Which idea does each statement describe?", "أي مفهوم توصفه كل عبارة؟"],
    opts: [["Data residency", "إقامة البيانات"], ["Data sovereignty", "سيادة البيانات"], ["Shared responsibility", "المسؤولية المشتركة"]],
    items: [
      { q: ["“Our backups must be stored in data centres inside the Kingdom.”", "«النسخ الاحتياطية لازم تنحفظ في مراكز بيانات داخل المملكة.»"], a: 0, why: ["It is about physical location.", "العبارة عن الموقع الفعلي."] },
      { q: ["“Only Saudi law should govern who may access this data.”", "«القانون السعودي فقط هو اللي يحدد مين يحق له الوصول لهالبيانات.»"], a: 1, why: ["It is about which laws apply and who has authority.", "العبارة عن القوانين المطبّقة ومين له الصلاحية."] },
      { q: ["“AWS protects the buildings, and we protect our user accounts.”", "«AWS تحمي المباني، ونحن نحمي حسابات مستخدمينا.»"], a: 2, why: ["That is the split between AWS and the customer.", "هذا تقسيم المسؤولية بين AWS والعميل."] },
      { q: ["“We choose the Region where each workload runs.”", "«نحن نختار المنطقة اللي يشتغل فيها كل نظام.»"], a: 0, why: ["Choosing the Region sets where data lives.", "اختيار المنطقة يحدد وين تعيش البيانات."] },
      { q: ["“We hold the encryption keys, so no one reads the data without our permission.”", "«المفاتيح عندنا، فما أحد يقرأ البيانات بدون إذننا.»"], a: 1, why: ["Controlling access through your own keys is a sovereignty measure.", "التحكم في الوصول بمفاتيحك أنت إجراء من إجراءات السيادة."] },
      { q: ["“We patch the operating system on our EC2 servers.”", "«نحن نحدّث نظام التشغيل على خوادم EC2.»"], a: 2, why: ["That task is the customer's side of the model.", "هالمهمة من جانب العميل في النموذج."] }
    ]},
  biz: ["Write security needs as outcomes and ask for recognised audit reports, which usually answer the same questions faster than a custom questionnaire. In Saudi Arabia, check the NCA Cloud Cybersecurity Controls, the Personal Data Protection Law and your sector regulator before choosing a Region.",
        "اكتب متطلبات الأمن كنتائج مطلوبة، واطلب تقارير تدقيق معترف فيها، لأنها غالباً تجاوب نفس الأسئلة أسرع من الاستبيانات الخاصة. وفي المملكة راجع ضوابط الأمن السيبراني للحوسبة السحابية من الهيئة الوطنية للأمن السيبراني، ونظام حماية البيانات الشخصية، ومتطلبات الجهة المنظمة لقطاعك قبل اختيار المنطقة."],
  tech: ["Control sovereignty with encryption keys you manage in AWS KMS, IAM policies, and service control policies that block Regions you do not allow.",
         "تتحكم في السيادة بمفاتيح تشفير تديرها في AWS KMS، وسياسات IAM، وسياسات التحكم بالخدمات (SCP) اللي تمنع المناطق غير المسموحة."],
  words: [
    [["Data residency", "إقامة البيانات"], ["The physical location where data is stored.", "الموقع الفعلي اللي تنحفظ فيه البيانات."]],
    [["Data sovereignty", "سيادة البيانات"], ["Data being subject to a country's laws, and the owner's control over who can access it.", "خضوع البيانات لقوانين دولة، وتحكم المالك في مين يوصل لها."]],
    [["Attestation", "شهادة تدقيق"], ["A report from an independent auditor confirming that controls work, such as SOC or ISO.", "تقرير من مدقق مستقل يثبت إن الضوابط شغالة، مثل SOC أو ISO."]]
  ],
  exam: ["Where to get AWS's compliance reports: AWS Artifact.", "وين تلقى تقارير امتثال AWS: في AWS Artifact."],
  q: [
    Q(2, ["Where can a customer download AWS's SOC and ISO compliance reports?", "من وين يقدر العميل ينزّل تقارير امتثال AWS مثل SOC و ISO؟"],
      [["AWS Artifact", "AWS Artifact"], ["AWS Config", "AWS Config"], ["AWS Trusted Advisor", "AWS Trusted Advisor"], ["Amazon Detective", "Amazon Detective"]],
      ["AWS Artifact is the self-service portal for AWS's compliance reports and agreements.", "AWS Artifact بوابة ذاتية لتقارير امتثال AWS واتفاقياتها."]),
    Q(2, ["Which statement describes data residency?", "أي عبارة توصف إقامة البيانات؟"],
      [["The physical location where data is stored", "الموقع الفعلي لحفظ البيانات"], ["Which users have read access", "المستخدمين اللي لهم صلاحية قراءة"], ["How data is encrypted in transit", "طريقة تشفير البيانات أثناء النقل"], ["How long backups are kept", "مدة الاحتفاظ بالنسخ الاحتياطية"]],
      ["Residency is about location. Sovereignty is about law and control.", "الإقامة عن الموقع، والسيادة عن القانون والتحكم."]),
    Q(2, ["Which service creates and controls the encryption keys that protect your data?", "أي خدمة تنشئ مفاتيح التشفير اللي تحمي بياناتك وتتحكم فيها؟"],
      [["AWS KMS", "AWS KMS"], ["AWS Secrets Manager", "AWS Secrets Manager"], ["AWS Artifact", "AWS Artifact"], ["Amazon Inspector", "Amazon Inspector"]],
      ["KMS manages keys. Secrets Manager stores and rotates passwords and API keys.", "KMS يدير المفاتيح، و Secrets Manager يحفظ كلمات المرور ومفاتيح الواجهات ويغيّرها دورياً."])
  ]},

{ id: "3-6", m: 3, d: 1, min: 5,
  t: ["Sustainability, governance and terms", "الاستدامة والحوكمة والشروط"],
  idea: ["Every cloud purchase answers three more questions: what is the environmental impact, how will use be governed, and which terms apply.",
         "كل عملية شراء سحابية تجاوب على ثلاث أسئلة إضافية: وش الأثر البيئي، وكيف بنحوكم الاستخدام، وأي شروط تنطبق."],
  ex: { f: ["an energy company", "شركة طاقة"],
        x: ["The company reports its emissions every year. Procurement asks how moving servers to AWS changes that number, which rules will stop staff opening resources in unapproved Regions, and whether the standard AWS Customer Agreement can be accepted as it is.",
            "الشركة ترفع تقرير انبعاثاتها كل سنة. والمشتريات تسأل: كيف يأثر نقل الخوادم لـ AWS على هالرقم؟ وأي قواعد تمنع الموظفين من فتح موارد في مناطق غير معتمدة؟ وهل نقدر نقبل اتفاقية عميل AWS القياسية مثل ما هي؟"] },
  fig: { type: "pick", prompt: ["Pick a topic.", "اختر موضوعاً."], items: [
    { l: ["Sustainability", "الاستدامة"], b: ["Amazon reports that in 2025 it matched 100% of the electricity used by its operations with renewable energy, and that its data centres averaged a power usage effectiveness of 1.14. The Customer Carbon Footprint Tool estimates the emissions of your own AWS use.", "أمازون تقول إنها في 2025 غطّت 100% من الكهرباء اللي استهلكتها عملياتها بطاقة متجددة، وإن متوسط كفاءة استخدام الطاقة في مراكز بياناتها كان 1.14. وأداة Customer Carbon Footprint Tool تقدّر انبعاثات استخدامك أنت."] },
    { l: ["Governance", "الحوكمة"], b: ["AWS Organizations, service control policies, tags and AWS Budgets enforce who can create what, where, and at what cost.", "AWS Organizations وسياسات التحكم بالخدمات والوسوم و AWS Budgets تفرض مين يقدر ينشئ وش، ووين، وبأي تكلفة."] },
    { l: ["Compliance evidence", "أدلة الامتثال"], b: ["AWS Artifact gives AWS's audit reports. AWS Config and CloudTrail give evidence about your own setup.", "AWS Artifact يعطيك تقارير تدقيق AWS، و AWS Config و CloudTrail يعطونك أدلة عن إعداداتك أنت."] },
    { l: ["Terms", "الشروط"], b: ["The AWS Customer Agreement, the service terms and the acceptable use policy apply to every customer. Large buyers may add a negotiated pricing agreement on top.", "اتفاقية عميل AWS وشروط الخدمات وسياسة الاستخدام المقبول تنطبق على كل العملاء، والمشترين الكبار ممكن يضيفون اتفاقية أسعار متفاوض عليها."] },
    { l: ["Service level agreements", "اتفاقيات مستوى الخدمة"], b: ["Each service publishes its availability commitment and the service credits paid if AWS misses it.", "كل خدمة تعلن التزامها بنسبة التوفر، والرصيد اللي يُعوَّض لو ما حققته AWS."] }
  ]},
  biz: ["Standard commercial terms speed up buying, and changing them for one customer usually takes months. Check early which clauses truly need negotiation.",
        "الشروط التجارية القياسية تسرّع الشراء، وتعديلها لعميل واحد غالباً ياخذ شهور، فتأكد بدري أي البنود تحتاج تفاوض فعلاً."],
  tech: ["Governance in the cloud is mostly configuration: policies that block actions, tags that name owners and budgets that alert. It applies from the moment an account exists.",
         "الحوكمة في السحابة أغلبها إعدادات: سياسات تمنع إجراءات، ووسوم تحدد المالك، وميزانيات تنبّه، وتبدأ تشتغل من لحظة إنشاء الحساب."],
  words: [
    [["PUE", "كفاءة استخدام الطاقة (PUE)"], ["Total data-centre energy divided by the energy used by computing. 1.0 would be perfect.", "إجمالي طاقة مركز البيانات مقسوم على طاقة الحوسبة، والرقم 1.0 يعني كفاءة كاملة."]],
    [["SLA", "اتفاقية مستوى الخدمة (SLA)"], ["A written availability commitment, with credits if it is missed.", "التزام مكتوب بنسبة التوفر، مع تعويض لو ما تحقق."]],
    [["Tag", "الوسم (Tag)"], ["A label such as project=permits added to a resource.", "ملصق مثل project=permits يُضاف للمورد."]]
  ],
  q: [
    Q(1, ["Which Well-Architected pillar matches a buyer's question about environmental impact?", "أي ركيزة في Well-Architected تناسب سؤال المشتري عن الأثر البيئي؟"],
      [["Sustainability", "الاستدامة"], ["Reliability", "الاعتمادية"], ["Cost optimization", "تحسين التكلفة"], ["Operational excellence", "التميز التشغيلي"]],
      ["Sustainability is the pillar about environmental impact.", "الاستدامة هي الركيزة الخاصة بالأثر البيئي."]),
    Q(2, ["A company wants to stop every account from using unapproved Regions. What should it use?", "شركة تبغى تمنع كل حساباتها من استخدام مناطق غير معتمدة. وش تستخدم؟"],
      [["Service control policies in AWS Organizations", "سياسات التحكم بالخدمات في AWS Organizations"], ["IAM groups", "مجموعات IAM"], ["Amazon Cognito", "Amazon Cognito"], ["Cost allocation tags", "وسوم توزيع التكاليف"]],
      ["Service control policies set the most any account in the organisation may do.", "سياسات التحكم بالخدمات تحدد أقصى ما يقدر يسويه أي حساب في المنظمة."])
  ]},

{ id: "3-7", m: 3, d: 4, min: 4,
  t: ["Working with the AWS Partner Network", "العمل مع شبكة شركاء AWS"],
  idea: ["You can buy and run AWS yourself, or with help from AWS Partners: consulting firms, resellers and software sellers. AWS Marketplace puts partner software on your AWS bill.",
         "تقدر تشتري AWS وتشغّلها بنفسك، أو بمساعدة شركاء AWS: شركات استشارية، وموزعين، وبائعي برمجيات. و AWS Marketplace يحط برمجيات الشركاء على نفس فاتورة AWS."],
  ex: { f: ["a supermarket chain", "سلسلة سوبرماركت"],
        x: ["The chain has no cloud team. It hires an AWS Partner with migration experience to move its systems, buys a security product through AWS Marketplace so it appears on the same bill, and pays in riyals through a local reseller.",
            "السلسلة ما عندها فريق سحابة. تتعاقد مع شريك AWS عنده خبرة في الترحيل ينقل أنظمتها، وتشتري منتج أمني من AWS Marketplace عشان يطلع على نفس الفاتورة، وتدفع بالريال عن طريق موزّع محلي."] },
  fig: { type: "pick", prompt: ["Pick a way to buy.", "اختر طريقة الشراء."], items: [
    { l: ["Directly from AWS", "مباشرة من AWS"], b: ["Sign up, pay by card or invoice and use the standard terms. Fits teams that already have the skills.", "تسجّل، وتدفع بالبطاقة أو بالفاتورة، وتستخدم الشروط القياسية. يناسب الفرق اللي عندها خبرة."] },
    { l: ["Through a reseller", "عن طريق موزّع"], b: ["A partner resells AWS and may bill in local currency, add support and fit your purchasing rules.", "شريك يعيد بيع AWS، وممكن يفوترك بالعملة المحلية ويضيف دعم ويتماشى مع أنظمة الشراء عندك."] },
    { l: ["With a consulting partner", "مع شريك استشاري"], b: ["Partners design, migrate or run workloads. AWS validates their expertise through competencies such as migration or security.", "الشركاء يصممون أو ينقلون أو يشغّلون الأنظمة، و AWS تعتمد خبرتهم بشهادات تخصص مثل الترحيل أو الأمن."] },
    { l: ["AWS Marketplace", "AWS Marketplace"], b: ["A catalogue of third-party software and services, billed through your AWS account.", "كتالوج برمجيات وخدمات من أطراف ثالثة، تُفوتر عن طريق حساب AWS."] },
    { l: ["AWS Professional Services", "AWS Professional Services"], b: ["AWS's own consulting team for large projects, often working alongside partners.", "فريق الاستشارات التابع لـ AWS نفسها للمشاريع الكبيرة، وغالباً يشتغل مع الشركاء."] }
  ]},
  biz: ["A partner adds people and local presence. Check the partner's competencies and references, and how the account comes back to you if you change provider.",
        "الشريك يضيف خبرات وتواجد محلي. تأكد من شهادات تخصصه ومراجعه، وكيف يرجع لك الحساب لو غيّرت المزوّد."],
  tech: ["Partners usually work inside your account through IAM roles you grant and can revoke, so ownership of the systems stays with you.",
         "الشركاء غالباً يشتغلون داخل حسابك عن طريق أدوار IAM تعطيها لهم وتقدر تسحبها، فتبقى ملكية الأنظمة عندك."],
  words: [
    [["AWS Partner Network (APN)", "شبكة شركاء AWS (APN)"], ["AWS's programme for companies that build, sell or deliver services on AWS.", "برنامج AWS للشركات اللي تبني أو تبيع أو تقدّم خدمات على AWS."]],
    [["Competency", "شهادة تخصص (Competency)"], ["AWS's validation that a partner has proven expertise in an area.", "اعتماد من AWS إن الشريك أثبت خبرته في مجال معيّن."]]
  ],
  exam: ["“Find, buy and deploy third-party software, billed through AWS” is AWS Marketplace.", "عبارة «ابحث واشترِ وانشر برمجيات طرف ثالث وتُفوتر عن طريق AWS» تعني AWS Marketplace."],
  q: [
    Q(4, ["Where can a company find, buy and deploy third-party software billed through its AWS account?", "وين تقدر الشركة تلقى وتشتري وتنشر برمجيات طرف ثالث تُفوتر على حساب AWS؟"],
      [["AWS Marketplace", "AWS Marketplace"], ["AWS Artifact", "AWS Artifact"], ["AWS Organizations", "AWS Organizations"], ["AWS Service Catalog", "AWS Service Catalog"]],
      ["Marketplace lists third-party products and bills them through AWS.", "Marketplace يعرض منتجات الأطراف الثالثة ويفوترها عن طريق AWS."]),
    Q(4, ["A company has no in-house cloud skills and needs help migrating. Where should it look first?", "شركة ما عندها خبرة سحابية داخلية وتحتاج مساعدة في الترحيل. وين تدوّر أول؟"],
      [["An AWS Partner with migration expertise", "شريك AWS عنده خبرة في الترحيل"], ["AWS Trusted Advisor", "AWS Trusted Advisor"], ["The AWS Free Tier", "الفئة المجانية في AWS"], ["Amazon Inspector", "Amazon Inspector"]],
      ["Partners supply people and proven experience. The other options are tools.", "الشركاء يقدّمون أشخاص وخبرة مثبتة، والخيارات الثانية أدوات."])
  ]},

{ id: "3-8", m: 3, d: 1, min: 5,
  t: ["Realizing the vision", "تحقيق الرؤية"],
  idea: ["Cloud buying goes best through contract routes built for it, clear answers to the usual questions, and a migration plan in phases.",
         "شراء السحابة ينجح أكثر لما يمشي عبر قنوات تعاقد مصممة له، وإجابات واضحة على الأسئلة المتكررة، وخطة ترحيل على مراحل."],
  ex: { f: ["governments around the world", "حكومات حول العالم"],
        x: ["The UK government buys cloud through its G-Cloud framework, and US agencies often use GSA schedules. Frameworks like these let agencies buy without a new tender each time. Saudi Arabia's Cloud First Policy tells civilian government entities to consider cloud for new IT and not to build new data centres except in specific cases.",
            "الحكومة البريطانية تشتري السحابة عن طريق إطار G-Cloud، والجهات الأمريكية تستخدم غالباً جداول GSA، وهالأطر تخلي الجهات تشتري بدون منافسة جديدة كل مرة. وسياسة الحوسبة السحابية أولاً في المملكة توجّه الجهات الحكومية المدنية للتفكير في السحابة لأي استثمار تقني جديد، وما تبني مراكز بيانات جديدة إلا في حالات محددة."] },
  fig: { type: "pick", prompt: ["Pick a question procurement teams hear often.", "اختر سؤالاً تسمعه فرق المشتريات كثير."], items: [
    { l: ["How do we know the final cost?", "كيف نعرف التكلفة النهائية؟"], b: ["You estimate it, set a ceiling and watch actual spend daily. The bill lists every unit used.", "تقدّرها، وتحط سقف، وتتابع الصرف الفعلي يومياً، والفاتورة توضح كل وحدة استخدمتها."] },
    { l: ["Who owns our data?", "مين يملك بياناتنا؟"], b: ["You do. You choose where it is stored and can export or delete it.", "أنت. أنت تختار وين تنحفظ، وتقدر تصدّرها أو تحذفها."] },
    { l: ["What if we want to leave?", "وش لو بغينا نطلع؟"], b: ["Plan the exit in the contract: export formats, timing and who moves the data.", "خطّط للخروج في العقد: صيغ التصدير، والتوقيت، ومين ينقل البيانات."] },
    { l: ["Is the cloud secure enough for us?", "هل السحابة آمنة بما يكفي لنا؟"], b: ["Compare AWS's audit reports in AWS Artifact with your rules, then secure your own side of the shared model.", "قارن تقارير تدقيق AWS في AWS Artifact بمتطلباتك، وبعدها أمّن الجزء اللي عليك في النموذج المشترك."] },
    { l: ["Do we need a new tender for every change?", "هل نحتاج منافسة جديدة مع كل تغيير؟"], b: ["No, if the contract buys services at published prices under a ceiling. Use rises and falls inside it.", "لا، إذا كان العقد يشتري الخدمات بأسعار معلنة تحت سقف، والاستخدام يرتفع وينخفض داخله."] }
  ]},
  biz: ["Talk about migration in phases. AWS's Migration Acceleration Program uses three: assess (build the business case), mobilize (plan and prepare people), and migrate and modernize.",
        "تكلّم عن الترحيل كمراحل. برنامج AWS لتسريع الترحيل (MAP) يستخدم ثلاث مراحل: التقييم (بناء دراسة الجدوى)، والتجهيز (التخطيط وتهيئة الفريق)، ثم الترحيل والتحديث."],
  tech: ["Each application gets a migration decision, from rehost (move it as it is) to refactor (rebuild it for the cloud). The plan groups applications into waves.",
         "كل تطبيق ياخذ قرار ترحيل، من إعادة الاستضافة (Rehost: ينتقل مثل ما هو) إلى إعادة البناء (Refactor: يُبنى من جديد للسحابة)، والخطة تقسم التطبيقات على دفعات."],
  words: [
    [["Framework agreement", "اتفاقية إطارية"], ["A pre-approved contract that many agencies can buy from.", "عقد معتمد مسبقاً تقدر جهات كثيرة تشتري منه."]],
    [["Rehost", "إعادة الاستضافة (Rehost)"], ["Moving an application to the cloud with no code changes, also called lift and shift.", "نقل التطبيق للسحابة بدون تغيير الكود، ويسمى «ارفع وانقل»."]],
    [["Refactor", "إعادة البناء (Refactor)"], ["Rewriting an application to use cloud-native services.", "إعادة كتابة التطبيق ليستخدم خدمات سحابية أصيلة."]]
  ],
  q: [
    Q(1, ["A company moves an application to Amazon EC2 with no code changes. Which migration strategy is this?", "شركة تنقل تطبيق إلى Amazon EC2 بدون تغيير الكود. أي استراتيجية ترحيل هذي؟"],
      [["Rehost", "إعادة الاستضافة (Rehost)"], ["Refactor", "إعادة البناء (Refactor)"], ["Repurchase", "إعادة الشراء (Repurchase)"], ["Retire", "الإيقاف (Retire)"]],
      ["Rehost is lift and shift: same application, new host.", "إعادة الاستضافة يعني ارفع وانقل: نفس التطبيق على مستضيف جديد."]),
    Q(0, ["What are the three phases of AWS's Migration Acceleration Program?", "وش المراحل الثلاث في برنامج AWS لتسريع الترحيل؟"],
      [["Assess, mobilize, migrate and modernize", "التقييم، والتجهيز، والترحيل والتحديث"], ["Plan, buy, install", "التخطيط، والشراء، والتركيب"], ["Design, build, test", "التصميم، والبناء، والاختبار"], ["Envision, align, launch", "التصوّر، والمواءمة، والإطلاق"]],
      ["MAP works in three phases: assess, mobilize, and migrate and modernize.", "برنامج MAP يمشي على ثلاث مراحل: التقييم، والتجهيز، والترحيل والتحديث."]),
    Q(1, ["A company replaces its self-hosted CRM with a SaaS product. Which migration strategy is this?", "شركة تستبدل نظام إدارة العملاء اللي تستضيفه بنفسها بمنتج SaaS. أي استراتيجية هذي؟"],
      [["Repurchase", "إعادة الشراء (Repurchase)"], ["Replatform", "تغيير المنصة (Replatform)"], ["Relocate", "النقل (Relocate)"], ["Retain", "الإبقاء (Retain)"]],
      ["Repurchase means dropping the old product and buying a different one, usually SaaS.", "إعادة الشراء يعني تترك المنتج القديم وتشتري منتج ثاني، غالباً SaaS."])
  ]},

/* ============ MODULE 4 ============ */
{ id: "4-1", m: 4, d: 4, min: 4,
  t: ["Pricing models", "نماذج التسعير"],
  idea: ["The same server has several prices. You trade commitment and flexibility for a discount.",
         "نفس الخادم له أكثر من سعر، وأنت تبادل الالتزام والمرونة مقابل الخصم."],
  ex: { f: ["a university", "جامعة"],
        x: ["The student portal runs all year, so it sits on a three-year Savings Plan. Research simulations can pause and restart, so they run on Spot Instances at a deep discount. A new pilot app runs On-Demand until the team knows what it needs.",
            "بوابة الطلاب تشتغل طول السنة، فتستخدم Savings Plan لثلاث سنين. والمحاكاة البحثية تقدر توقف وتكمل، فتشتغل على Spot Instances بخصم كبير. وتطبيق تجريبي جديد يشتغل On-Demand لين يعرف الفريق احتياجه."] },
  fig: { type: "pricing" },
  biz: ["Commit only to the base load you are sure of, and leave the uncertain part on demand.",
        "التزم بس بالحمل الأساسي اللي متأكد منه، وخلّ الجزء غير المؤكد على الطلب."],
  tech: ["AWS can reclaim Spot capacity with a two-minute warning. Reserved Instances commit to a configuration, Savings Plans to an hourly spend. Data transfer into AWS is free, and data out is charged.",
         "AWS تقدر تسحب سعة Spot بتنبيه قبل دقيقتين. و Reserved Instances التزام بإعداد محدد، و Savings Plans التزام بمبلغ بالساعة. ونقل البيانات لداخل AWS مجاني، وللخارج مدفوع."],
  words: [
    [["On-Demand", "On-Demand"], ["Pay by the second or hour with no commitment.", "تدفع بالثانية أو بالساعة بدون التزام."]],
    [["Spot Instance", "Spot"], ["Spare capacity at a large discount that AWS can take back.", "سعة فائضة بخصم كبير، و AWS تقدر تسحبها."]]
  ],
  exam: ["Steady for years: Savings Plans or Reserved Instances. Can be interrupted: Spot.", "مستمر لسنين: Savings Plans أو Reserved Instances. يتحمل الانقطاع: Spot."],
  q: [
    Q(4, ["A workload runs steadily for three years and may change instance family. Which option costs least?", "نظام يشتغل باستمرار ثلاث سنين وممكن يغيّر نوع الخادم. أي خيار أرخص؟"],
      [["Compute Savings Plans", "Compute Savings Plans"], ["On-Demand", "On-Demand"], ["Dedicated Hosts", "Dedicated Hosts"], ["On-Demand Capacity Reservations", "On-Demand Capacity Reservations"]],
      ["Savings Plans trade a one- or three-year commitment for a big discount and stay flexible across instance families.", "Savings Plans تعطيك خصم كبير مقابل التزام سنة أو ثلاث، وتبقى مرنة بين أنواع الخوادم."]),
    Q(4, ["A fault-tolerant batch job can be interrupted and restarted. Which option is cheapest?", "مهمة دفعية تتحمل الانقطاع وتقدر تبدأ من جديد. أي خيار أرخص؟"],
      [["Spot Instances", "Spot Instances"], ["On-Demand", "On-Demand"], ["Reserved Instances", "Reserved Instances"], ["Dedicated Instances", "Dedicated Instances"]],
      ["Spot gives the deepest discount in exchange for possible interruption.", "Spot يعطي أكبر خصم مقابل احتمال الانقطاع."]),
    Q(4, ["Which kind of data transfer is generally free?", "أي نوع من نقل البيانات مجاني بشكل عام؟"],
      [["Data into AWS from the internet", "البيانات الداخلة لـ AWS من الإنترنت"], ["Data out to the internet", "البيانات الخارجة للإنترنت"], ["Data between Regions", "البيانات بين المناطق"], ["Data from CloudFront to users", "البيانات من CloudFront للمستخدمين"]],
      ["Inbound transfer is free. Outbound and cross-Region transfer are charged.", "النقل للداخل مجاني، والنقل للخارج وبين المناطق مدفوع."])
  ]},

{ id: "4-2", m: 4, d: 4, min: 5,
  t: ["Reading a cloud bill", "قراءة فاتورة السحابة"],
  idea: ["A cloud bill lists every service and the units it used. Tags let you split the same bill by project or team.",
         "فاتورة السحابة توضح كل خدمة والوحدات اللي استخدمتها، والوسوم (Tags) تخليك تقسم نفس الفاتورة حسب المشروع أو الفريق."],
  ex: { f: ["a media production company", "شركة إنتاج إعلامي"],
        x: ["The company gets a bill of about USD 3,800 and cannot tell which show caused it. After tagging every resource with its project, the same bill shows that video rendering for one series is more than half the total.",
            "الشركة جتها فاتورة حوالي 3,800 دولار وما عرفت أي برنامج سببها. بعد ما وسمت كل مورد باسم مشروعه، نفس الفاتورة بيّنت إن معالجة الفيديو لمسلسل واحد أكثر من نص المبلغ."] },
  fig: { type: "bill" },
  biz: ["Turn on cost allocation tags early. An untagged bill tells you what was spent, but not who spent it.",
        "فعّل وسوم توزيع التكاليف من البداية. الفاتورة بدون وسوم تقولك كم صرفت، لكن ما تقولك مين صرف."],
  tech: ["The AWS Cost and Usage Report is the most detailed record and is delivered to S3 for analysis. Cost Explorer charts the same data.",
         "تقرير التكلفة والاستخدام (Cost and Usage Report) هو السجل الأكثر تفصيلاً ويوصلك على S3 للتحليل، و Cost Explorer يعرض نفس البيانات برسوم بيانية."],
  words: [
    [["Cost allocation tag", "وسم توزيع التكاليف"], ["A tag activated in billing so costs can be grouped by it.", "وسم يُفعَّل في الفوترة عشان تتجمع التكاليف حسبه."]],
    [["Consolidated billing", "الفوترة الموحدة"], ["One bill for many accounts in AWS Organizations, with shared volume discounts.", "فاتورة وحدة لعدة حسابات في AWS Organizations، مع مشاركة خصومات الكمية."]]
  ],
  q: [
    Q(4, ["How can a company see its AWS costs split by project?", "كيف تقدر الشركة تشوف تكاليف AWS مقسمة حسب المشروع؟"],
      [["Apply cost allocation tags to resources", "تحط وسوم توزيع التكاليف على الموارد"], ["Create one IAM user per project", "تنشئ مستخدم IAM لكل مشروع"], ["Use a separate Region per project", "تستخدم منطقة مختلفة لكل مشروع"], ["Turn on AWS Shield Advanced", "تفعّل AWS Shield Advanced"]],
      ["Activated cost allocation tags appear in billing reports and Cost Explorer.", "الوسوم المفعّلة تظهر في تقارير الفوترة وفي Cost Explorer."]),
    Q(4, ["Which report gives the most detailed line items of AWS cost and usage?", "أي تقرير يعطي أدق تفاصيل التكلفة والاستخدام في AWS؟"],
      [["AWS Cost and Usage Report", "AWS Cost and Usage Report"], ["AWS Budgets", "AWS Budgets"], ["AWS Pricing Calculator", "AWS Pricing Calculator"], ["AWS Health Dashboard", "AWS Health Dashboard"]],
      ["The Cost and Usage Report has the most granular data.", "تقرير التكلفة والاستخدام فيه أدق البيانات."]),
    Q(4, ["What gives one bill for many accounts and shares volume discounts?", "وش اللي يعطي فاتورة وحدة لعدة حسابات ويشارك خصومات الكمية؟"],
      [["Consolidated billing in AWS Organizations", "الفوترة الموحدة في AWS Organizations"], ["Cost allocation tags", "وسوم توزيع التكاليف"], ["AWS Budgets", "AWS Budgets"], ["AWS Marketplace", "AWS Marketplace"]],
      ["Consolidated billing combines usage across the organisation's accounts.", "الفوترة الموحدة تجمع استخدام حسابات المنظمة."])
  ]},

{ id: "4-3", m: 4, d: 4, min: 4,
  t: ["Budgets and alerts", "الميزانيات والتنبيهات"],
  idea: ["AWS Budgets watches spend against an amount you set and alerts you before or after you cross it. Cost Explorer shows the history and a forecast.",
         "AWS Budgets يراقب الصرف مقابل مبلغ تحدده، وينبّهك قبل أو بعد ما تتجاوزه. و Cost Explorer يعرض الصرف السابق وتوقّع للقادم."],
  ex: { f: ["a charity", "جمعية خيرية"],
        x: ["The charity runs its donation site on AWS, and donations and traffic peak in Ramadan. It sets a monthly budget with an alert at 80%, so the finance officer hears about a spike while there is still time to act.",
            "الجمعية تشغّل موقع التبرعات على AWS، والتبرعات والزيارات تبلغ ذروتها في رمضان. حدّدت ميزانية شهرية مع تنبيه عند 80%، عشان يعرف المسؤول المالي عن أي ارتفاع وفيه وقت يتصرف."] },
  fig: { type: "spend", mode: "budget" },
  biz: ["Alerts only help if someone owns them. Name a person for each budget and agree in advance what they will do.",
        "التنبيهات ما تفيد إلا إذا فيه أحد مسؤول عنها. حدد شخص لكل ميزانية، واتفقوا مسبقاً وش بيسوي."],
  tech: ["Budgets can alert on actual or forecast cost, on usage or on Savings Plans coverage, and can trigger actions such as applying a restrictive policy.",
         "الميزانيات تقدر تنبّه على التكلفة الفعلية أو المتوقعة، أو الاستخدام، أو تغطية Savings Plans، وتقدر تشغّل إجراءات مثل تطبيق سياسة تقييد."],
  words: [
    [["Forecast alert", "تنبيه التوقع"], ["An alert sent when spend is predicted to cross the budget by the end of the month.", "تنبيه ينرسل لما يُتوقع إن الصرف بيتجاوز الميزانية قبل نهاية الشهر."]],
    [["Cost Anomaly Detection", "كشف التكاليف غير الطبيعية"], ["A service that uses machine learning to flag unusual spend.", "خدمة تستخدم تعلم الآلة عشان تنبّه على صرف غير معتاد."]]
  ],
  exam: ["Estimate: Pricing Calculator. Alert: Budgets. Analyse: Cost Explorer.", "التقدير: Pricing Calculator. التنبيه: Budgets. التحليل: Cost Explorer."],
  q: [
    Q(4, ["Which tool alerts you when forecast spend is about to exceed an amount you set?", "أي أداة تنبّهك لما الصرف المتوقع قرب يتجاوز مبلغ حددته؟"],
      [["AWS Budgets", "AWS Budgets"], ["AWS Cost Explorer", "AWS Cost Explorer"], ["AWS Pricing Calculator", "AWS Pricing Calculator"], ["Cost and Usage Report", "Cost and Usage Report"]],
      ["Budgets watches thresholds and alerts. Cost Explorer is for analysis.", "Budgets يراقب الحدود وينبّه، و Cost Explorer للتحليل."]),
    Q(4, ["Which tool charts the last twelve months of spending with a forecast?", "أي أداة تعرض صرف آخر 12 شهر برسوم بيانية مع توقع؟"],
      [["AWS Cost Explorer", "AWS Cost Explorer"], ["AWS Pricing Calculator", "AWS Pricing Calculator"], ["AWS Artifact", "AWS Artifact"], ["AWS Health Dashboard", "AWS Health Dashboard"]],
      ["Cost Explorer visualises past cost and usage and forecasts ahead.", "Cost Explorer يعرض التكلفة والاستخدام السابق ويتوقع القادم."])
  ]},

{ id: "4-4", m: 4, d: 4, min: 5,
  t: ["Saving money and getting help", "توفير المال والحصول على الدعم"],
  idea: ["Most savings come from a few habits: right-size, switch off what is idle, commit to steady use and review often. Support plans and Trusted Advisor help you find them.",
         "أغلب التوفير يجي من عادات بسيطة: اختيار الحجم المناسب، وإطفاء الموارد العاطلة، والالتزام بالاستخدام المستمر، والمراجعة الدورية. وخطط الدعم و Trusted Advisor تساعدك تلقاها."],
  ex: { f: ["a software company", "شركة برمجيات"],
        x: ["The company finds that its test servers run all weekend with no one using them, and its main database is twice the size it needs. Scheduling the test servers and downsizing the database cuts the monthly bill by a third.",
            "الشركة اكتشفت إن خوادم الاختبار شغالة طول الويكند وما أحد يستخدمها، وإن قاعدة بياناتها الرئيسية ضعف الحجم اللي تحتاجه. جدولة خوادم الاختبار وتصغير القاعدة خفّضت الفاتورة الشهرية بمقدار الثلث."] },
  fig: { type: "toggle", cols: [["Plan", "الخطة"], ["Fastest response target", "أسرع وقت استجابة"], ["What marks it out", "وش يميزها"]], states: [
    { l: ["Plans on sale today", "الخطط المتاحة اليوم"], cap: ["AWS introduced these plans in December 2025. Prices are the published monthly minimums.", "AWS أطلقت هالخطط في ديسمبر 2025، والأسعار هي الحد الأدنى الشهري المعلن."], rows: [
      [["Basic", "Basic"], ["Included", "مضمّنة"], ["For every customer. Core Trusted Advisor checks and the AWS Health Dashboard.", "لكل العملاء، مع الفحوصات الأساسية في Trusted Advisor ولوحة AWS Health."]],
      [["Business Support+", "Business Support+"], ["Critical system down: within 30 minutes", "نظام حرج متوقف: خلال 30 دقيقة"], ["From USD 29 a month. AI-assisted help and the full set of Trusted Advisor checks.", "من 29 دولار شهرياً، مع مساعدة بالذكاء الاصطناعي وكل فحوصات Trusted Advisor."]],
      [["Enterprise Support", "Enterprise Support"], ["Critical system down: within 15 minutes", "نظام حرج متوقف: خلال 15 دقيقة"], ["From USD 5,000 a month. A designated Technical Account Manager.", "من 5,000 دولار شهرياً، مع مدير حساب تقني مخصص."]],
      [["Unified Operations", "Unified Operations"], ["Critical system down: within 5 minutes", "نظام حرج متوقف: خلال 5 دقائق"], ["From USD 50,000 a month. A dedicated core team for mission-critical work.", "من 50,000 دولار شهرياً، مع فريق أساسي مخصص للأنظمة الحرجة جداً."]]
    ]},
    { l: ["Classic plans in study material", "الخطط القديمة في مواد الدراسة"], cap: ["Developer, classic Business and Enterprise On-Ramp end on 1 January 2027. Practice questions written earlier still use these names.", "خطط Developer و Business القديمة و Enterprise On-Ramp تنتهي في 1 يناير 2027، والأسئلة التدريبية القديمة لسا تستخدم هالأسماء."], rows: [
      [["Basic", "Basic"], ["Included", "مضمّنة"], ["Customer service, documentation, AWS re:Post and core Trusted Advisor checks.", "خدمة العملاء، والتوثيق، و AWS re:Post، والفحوصات الأساسية في Trusted Advisor."]],
      [["Developer", "Developer"], ["General guidance: within 24 business hours", "إرشاد عام: خلال 24 ساعة عمل"], ["Email support in business hours, for testing and early development.", "دعم بالبريد في ساعات العمل، للاختبار والتطوير المبكر."]],
      [["Business", "Business"], ["Production system down: within 1 hour", "نظام إنتاجي متوقف: خلال ساعة"], ["Phone, chat and email at any hour, and full Trusted Advisor checks.", "هاتف ومحادثة وبريد على مدار الساعة، وكل فحوصات Trusted Advisor."]],
      [["Enterprise On-Ramp", "Enterprise On-Ramp"], ["Business-critical system down: within 30 minutes", "نظام حرج للأعمال متوقف: خلال 30 دقيقة"], ["A pool of Technical Account Managers.", "مجموعة مشتركة من مديري الحسابات التقنية."]],
      [["Enterprise", "Enterprise"], ["Business-critical system down: within 15 minutes", "نظام حرج للأعمال متوقف: خلال 15 دقيقة"], ["A designated Technical Account Manager.", "مدير حساب تقني مخصص."]]
    ]}
  ]},
  biz: ["A support plan works like insurance, priced by how fast AWS must answer when production is down. Pick the plan that matches what an outage would cost you.",
        "خطة الدعم مثل التأمين، وسعرها حسب سرعة رد AWS لما يتعطل نظامك الإنتاجي. اختر الخطة اللي تناسب تكلفة التوقف عليك."],
  tech: ["AWS Trusted Advisor checks cost, performance, security, fault tolerance, service quotas and operational excellence. AWS Compute Optimizer recommends right sizes from real usage.",
         "AWS Trusted Advisor يفحص التكلفة والأداء والأمن وتحمّل الأعطال وحدود الخدمات والتميز التشغيلي، و AWS Compute Optimizer يقترح الأحجام المناسبة من الاستخدام الفعلي."],
  words: [
    [["Rightsizing", "اختيار الحجم المناسب"], ["Matching a resource's size to its real load.", "مطابقة حجم المورد مع حمله الفعلي."]],
    [["Technical Account Manager", "مدير الحساب التقني (TAM)"], ["A named AWS expert who guides an enterprise customer.", "خبير من AWS مخصص يوجّه عميل المؤسسات."]]
  ],
  exam: ["A designated Technical Account Manager means Enterprise.", "مدير حساب تقني مخصص يعني خطة Enterprise."],
  q: [
    Q(4, ["Which support plan includes a designated Technical Account Manager?", "أي خطة دعم فيها مدير حساب تقني مخصص؟"],
      [["Enterprise", "Enterprise"], ["Basic", "Basic"], ["Developer", "Developer"], ["Business", "Business"]],
      ["A designated TAM comes with Enterprise Support, in the classic line-up and in the current one.", "مدير الحساب التقني المخصص يجي مع Enterprise Support في الخطط القديمة والحالية."]),
    Q(4, ["Which service checks an account for cost, security, fault tolerance, performance and service quotas?", "أي خدمة تفحص الحساب في التكلفة والأمن وتحمّل الأعطال والأداء وحدود الخدمات؟"],
      [["AWS Trusted Advisor", "AWS Trusted Advisor"], ["Amazon Inspector", "Amazon Inspector"], ["AWS Config", "AWS Config"], ["Amazon CloudWatch", "Amazon CloudWatch"]],
      ["Those are Trusted Advisor's check categories.", "هذي فئات الفحص في Trusted Advisor."])
  ]},

/* ============ MODULE 5 ============ */
{ id: "5-1", m: 5, d: 1, min: 4,
  t: ["The six pillars", "الركائز الست"],
  idea: ["The Well-Architected Framework reviews a workload against six pillars. Each pillar asks whether the system is built well from one angle.",
         "إطار Well-Architected يراجع النظام مقابل ست ركائز، وكل ركيزة تسأل: هل النظام مبني صح من هالزاوية؟"],
  ex: { f: ["an airline", "شركة طيران"],
        x: ["Before Hajj season, an airline reviews its booking system pillar by pillar. It finds a database in one zone (reliability), administrators sharing one login (security), and servers sized for last year's peak running all year (cost).",
            "قبل موسم الحج، شركة طيران راجعت نظام الحجوزات ركيزة ركيزة. لقت قاعدة بيانات في منطقة توفر وحدة (الاعتمادية)، ومسؤولين يتشاركون حساب دخول واحد (الأمن)، وخوادم محسوبة على ذروة السنة الماضية شغالة طول السنة (التكلفة)."] },
  fig: { type: "pick", prompt: ["Pick a pillar.", "اختر ركيزة."], items: [
    { l: ["Operational excellence", "التميز التشغيلي"], b: ["Run and monitor systems and keep improving how you work: operations as code, small reversible changes. Services: CloudFormation, CloudWatch, Systems Manager.", "تشغيل الأنظمة ومراقبتها وتحسين طريقة العمل باستمرار: التشغيل ككود، وتغييرات صغيرة يمكن التراجع عنها. الخدمات: CloudFormation و CloudWatch و Systems Manager."] },
    { l: ["Security", "الأمن"], b: ["Protect data and systems: least privilege, traceability, encryption everywhere. Services: IAM, KMS, GuardDuty, CloudTrail.", "حماية البيانات والأنظمة: أقل صلاحية، وتتبع كل إجراء، والتشفير في كل مكان. الخدمات: IAM و KMS و GuardDuty و CloudTrail."] },
    { l: ["Reliability", "الاعتمادية"], b: ["Recover from failure and meet demand: several zones, automatic recovery, tested backups. Services: Auto Scaling, RDS Multi-AZ, Route 53, AWS Backup.", "التعافي من الأعطال وتلبية الطلب: عدة مناطق توفر، واستعادة تلقائية، ونسخ احتياطية مُختبرة. الخدمات: Auto Scaling و RDS Multi-AZ و Route 53 و AWS Backup."] },
    { l: ["Performance efficiency", "كفاءة الأداء"], b: ["Use resources efficiently as needs change: the right instance type, serverless, caching. Services: Lambda, CloudFront, ElastiCache.", "استخدام الموارد بكفاءة مع تغير الاحتياج: نوع الخادم المناسب، وبدون خوادم، والتخزين المؤقت. الخدمات: Lambda و CloudFront و ElastiCache."] },
    { l: ["Cost optimization", "تحسين التكلفة"], b: ["Avoid unnecessary cost: rightsizing, switching off idle resources, commitment discounts. Services: Cost Explorer, Budgets, Savings Plans, Compute Optimizer.", "تجنّب التكاليف غير الضرورية: الحجم المناسب، وإطفاء الموارد العاطلة، وخصومات الالتزام. الخدمات: Cost Explorer و Budgets و Savings Plans و Compute Optimizer."] },
    { l: ["Sustainability", "الاستدامة"], b: ["Reduce the environmental impact of workloads: do the same work with less hardware, and prefer managed services. Tool: Customer Carbon Footprint Tool.", "تقليل الأثر البيئي للأنظمة: نفس الشغل بأجهزة أقل، وتفضيل الخدمات المُدارة. الأداة: Customer Carbon Footprint Tool."] }
  ]},
  biz: ["A review gives leaders one ranked list of risks before an outage or an audit finds them.",
        "المراجعة تعطي القيادة قائمة مخاطر وحدة ومرتبة، قبل ما يكشفها عطل أو تدقيق."],
  tech: ["The AWS Well-Architected Tool in the console asks questions for each pillar and lists high-risk issues with steps to improve.",
         "أداة AWS Well-Architected Tool في الكونسول تطرح أسئلة لكل ركيزة، وتطلع المشاكل عالية الخطورة مع خطوات التحسين."],
  words: [
    [["Workload", "النظام (Workload)"], ["A set of resources and code that delivers one business function.", "مجموعة موارد وكود تقدّم وظيفة عمل وحدة."]]
  ],
  exam: ["There are six pillars, and sustainability is the newest. Older notes list five.", "الركائز ست، والاستدامة هي الأحدث، والملاحظات القديمة تذكر خمس."],
  q: [
    Q(1, ["Which pillar covers recovering from failure and meeting demand?", "أي ركيزة تخص التعافي من الأعطال وتلبية الطلب؟"],
      [["Reliability", "الاعتمادية"], ["Performance efficiency", "كفاءة الأداء"], ["Operational excellence", "التميز التشغيلي"], ["Sustainability", "الاستدامة"]],
      ["Reliability is about working correctly and recovering from failure.", "الاعتمادية عن العمل الصحيح والتعافي من الأعطال."]),
    Q(1, ["How many pillars does the AWS Well-Architected Framework have?", "كم ركيزة في إطار AWS Well-Architected؟"],
      [["Six", "ست"], ["Four", "أربع"], ["Five", "خمس"], ["Seven", "سبع"]],
      ["Six, since sustainability was added in 2021.", "ست، من بعد إضافة الاستدامة في 2021."])
  ]},

{ id: "5-2", m: 5, d: 1, min: 4,
  t: ["Which pillar is it?", "أي ركيزة هذي؟"],
  idea: ["Real problems arrive without labels. Naming the pillar tells you who should fix it and which AWS tools help.",
         "المشاكل الحقيقية توصلك بدون عناوين، ولما تحدد الركيزة تعرف مين المفروض يصلحها وأي أدوات AWS تساعد."],
  ex: { f: ["six organisations", "ست جهات"],
        x: ["The six cases below come from a hospital, a bank, a game studio, a delivery app, a university and a news site. Each has one main problem.",
            "الحالات الست تحت من مستشفى، وبنك، واستوديو ألعاب، وتطبيق توصيل، وجامعة، وموقع إخباري، وكل وحدة فيها مشكلة رئيسية."] },
  fig: { type: "match", prompt: ["Name the pillar for each problem.", "حدد الركيزة لكل مشكلة."],
    opts: [["Operational excellence", "التميز التشغيلي"], ["Security", "الأمن"], ["Reliability", "الاعتمادية"], ["Performance efficiency", "كفاءة الأداء"], ["Cost optimization", "تحسين التكلفة"], ["Sustainability", "الاستدامة"]],
    items: [
      { q: ["A hospital's records system stops when one Availability Zone fails.", "نظام السجلات في مستشفى يتوقف لما تتعطل منطقة توفر وحدة."], a: 2, why: ["Surviving failure is reliability.", "تحمّل الأعطال من الاعتمادية."] },
      { q: ["A bank's developers all share one administrator login.", "مطوّرو بنك كلهم يتشاركون حساب مدير واحد."], a: 1, why: ["Shared credentials break traceability and least privilege.", "مشاركة بيانات الدخول تكسر التتبع ومبدأ أقل صلاحية."] },
      { q: ["A game studio pays for large servers that run at 5% CPU.", "استوديو ألعاب يدفع على خوادم كبيرة تشتغل بنسبة 5% من المعالج."], a: 4, why: ["Oversized, idle resources are a cost problem.", "الموارد الكبيرة العاطلة مشكلة تكلفة."] },
      { q: ["A delivery app is slow because images are not cached near users.", "تطبيق توصيل بطيء لأن الصور ما تنحفظ قريب من المستخدمين."], a: 3, why: ["Choosing caching and the right delivery is performance efficiency.", "اختيار التخزين المؤقت والتوصيل المناسب من كفاءة الأداء."] },
      { q: ["A university deploys by hand, and each release breaks something.", "جامعة تنشر التحديثات يدوياً وكل إصدار يخرّب شيء."], a: 0, why: ["Automated, small, reversible changes are operational excellence.", "التغييرات الصغيرة الآلية القابلة للتراجع من التميز التشغيلي."] },
      { q: ["A news site wants to cut the carbon footprint of its servers.", "موقع إخباري يبغى يقلل البصمة الكربونية لخوادمه."], a: 5, why: ["Environmental impact is the sustainability pillar.", "الأثر البيئي هو ركيزة الاستدامة."] }
    ]},
  biz: ["Pillars sometimes pull against each other: more zones raise reliability and cost together. A review makes those trade-offs visible.",
        "الركائز أحياناً تتعارض: مناطق توفر أكثر ترفع الاعتمادية والتكلفة مع بعض، والمراجعة توضح هالمفاضلات."],
  tech: ["Design principles repeat across pillars: automate, design for failure, scale out with small parts, test recovery and measure before you optimise.",
         "مبادئ التصميم تتكرر بين الركائز: أتمت، وصمم مع توقع العطل، وتوسّع بأجزاء صغيرة، واختبر الاستعادة، وقِس قبل ما تحسّن."],
  words: [
    [["Single point of failure", "نقطة فشل وحيدة"], ["One part whose failure stops the whole system.", "جزء واحد إذا تعطل يوقف النظام كله."]]
  ],
  q: [
    Q(1, ["Which design choice best follows AWS design principles?", "أي قرار تصميم يتماشى أكثر مع مبادئ AWS؟"],
      [["Replace a failed server automatically instead of repairing it by hand", "استبدال الخادم المعطّل تلقائياً بدل إصلاحه يدوياً"], ["Run everything on one very large server", "تشغيل كل شيء على خادم واحد كبير جداً"], ["Size the system for the busiest day, permanently", "تجهيز النظام على أعلى يوم ضغط بشكل دائم"], ["Connect components so each depends directly on the next", "ربط المكونات بحيث كل واحد يعتمد مباشرة على اللي بعده"]],
      ["Design for failure and automate recovery. Avoid single points of failure and tight coupling.", "صمم مع توقع العطل وأتمت الاستعادة، وتجنب نقاط الفشل الوحيدة والترابط الشديد."]),
    Q(1, ["Developers share one administrator login. Which pillar does this break?", "مطوّرون يتشاركون حساب مدير واحد. أي ركيزة ينكسر؟"],
      [["Security", "الأمن"], ["Reliability", "الاعتمادية"], ["Cost optimization", "تحسين التكلفة"], ["Sustainability", "الاستدامة"]],
      ["Shared credentials break least privilege and traceability.", "مشاركة بيانات الدخول تكسر أقل صلاحية والتتبع."])
  ]},

/* ============ MODULE 6 ============ */
{ id: "6-1", m: 6, d: 3, min: 4,
  t: ["Follow one request", "تتبّع طلب واحد"],
  idea: ["A single page load passes through several AWS services in order. Following one request shows how they fit together.",
         "تحميل صفحة وحدة يمر على عدة خدمات من AWS بالترتيب، ولما تتتبع طلب واحد تفهم كيف تترابط مع بعض."],
  ex: { f: ["a university registration site", "موقع تسجيل جامعي"],
        x: ["At 8 a.m. on registration day, thousands of students open the course page at once. Follow one student's click from the browser to the database and back.",
            "الساعة 8 الصبح في يوم التسجيل، آلاف الطلاب يفتحون صفحة المقررات في نفس اللحظة. تتبّع ضغطة طالب واحد من المتصفح إلى قاعدة البيانات ورجوع."] },
  fig: { type: "route", steps: [
    { l: ["Student's browser", "متصفح الطالب"], b: ["The student types the address. Nothing in AWS has run yet.", "الطالب يكتب العنوان، وما اشتغل شيء في AWS للحين."] },
    { l: ["Amazon Route 53", "Amazon Route 53"], b: ["DNS turns the name into an address that points to CloudFront.", "الـ DNS يحوّل الاسم لعنوان يوجّه الطلب إلى CloudFront."] },
    { l: ["Amazon CloudFront", "Amazon CloudFront"], b: ["Images and style files come from a nearby edge location. Only the request for live data continues.", "الصور وملفات التنسيق تجي من موقع حافة قريب، وطلب البيانات الحية بس هو اللي يكمل."] },
    { l: ["AWS WAF", "AWS WAF"], b: ["The request is checked for attacks before it goes any further.", "الطلب ينفحص من الهجمات قبل ما يكمل."] },
    { l: ["Elastic Load Balancing", "Elastic Load Balancing"], b: ["The request goes to a healthy server in one of two Availability Zones.", "الطلب يروح لخادم سليم في وحدة من منطقتي التوفر."] },
    { l: ["Amazon EC2 with Auto Scaling", "Amazon EC2 مع Auto Scaling"], b: ["The registration app runs here. Auto Scaling added servers at 7:45 for the rush.", "تطبيق التسجيل يشتغل هنا، و Auto Scaling أضاف خوادم الساعة 7:45 استعداداً للزحمة."] },
    { l: ["Amazon RDS", "Amazon RDS"], b: ["Checks seat availability and saves the enrolment. A standby copy waits in the other zone.", "يتحقق من المقاعد المتاحة ويحفظ التسجيل، ونسخة احتياطية تنتظر في المنطقة الثانية."] },
    { l: ["Amazon S3", "Amazon S3"], b: ["Stores the PDF timetable the student downloads.", "يخزّن جدول الطالب بصيغة PDF اللي ينزّله."] },
    { l: ["Amazon CloudWatch and AWS CloudTrail", "Amazon CloudWatch و AWS CloudTrail"], b: ["Record performance, and every administrator action, for the operations team.", "يسجّلون الأداء وكل إجراء إداري لفريق التشغيل."] }
  ]},
  biz: ["Each step maps to a cost line and an owner. That is how you read a bill or an outage report.",
        "كل خطوة لها بند تكلفة ومسؤول، وبهالطريقة تقرأ الفاتورة أو تقرير العطل."],
  tech: ["The pattern is common: DNS, content delivery, a firewall, a load balancer, scaled compute in two zones, a managed database with a standby, object storage and monitoring.",
         "هذا نمط شائع: DNS، ثم توصيل المحتوى، ثم جدار حماية، ثم موازن أحمال، ثم حوسبة قابلة للتوسع في منطقتين، ثم قاعدة بيانات مُدارة مع نسخة احتياطية، وتخزين كائنات، ومراقبة."],
  words: [
    [["CDN", "شبكة توصيل المحتوى (CDN)"], ["Servers worldwide that keep copies of content close to users.", "خوادم حول العالم تحفظ نسخ من المحتوى قريب من المستخدمين."]]
  ],
  q: [
    Q(3, ["In a typical web app, which service sends each request to a healthy server?", "في تطبيق ويب معتاد، أي خدمة ترسل كل طلب لخادم سليم؟"],
      [["Elastic Load Balancing", "Elastic Load Balancing"], ["Amazon Route 53", "Amazon Route 53"], ["Amazon S3", "Amazon S3"], ["AWS CloudTrail", "AWS CloudTrail"]],
      ["The load balancer checks health and spreads requests.", "موازن الأحمال يفحص صحة الخوادم ويوزّع الطلبات."]),
    Q(3, ["Which service turns a domain name into an address that browsers can reach?", "أي خدمة تحوّل اسم النطاق لعنوان يقدر المتصفح يوصله؟"],
      [["Amazon Route 53", "Amazon Route 53"], ["Amazon CloudFront", "Amazon CloudFront"], ["Amazon EC2", "Amazon EC2"], ["AWS WAF", "AWS WAF"]],
      ["Route 53 is DNS.", "Route 53 هي خدمة DNS."])
  ]},

{ id: "6-2", m: 6, d: 3, min: 5,
  t: ["Build it yourself", "ابنها بنفسك"],
  idea: ["Choosing a service means matching a need to a description. Try it on a small app.",
         "اختيار الخدمة يعني إنك تطابق الاحتياج مع الوصف. جرّبها على تطبيق صغير."],
  ex: { f: ["dental clinics in Abha", "عيادات أسنان في أبها"],
        x: ["A group of dental clinics wants online booking. Patients book from their phones, staff upload X-ray images, and the owner wants an alert when monthly cost passes a set amount. Pick a service for each need.",
            "مجموعة عيادات أسنان تبغى حجز إلكتروني. المرضى يحجزون من جوالاتهم، والموظفين يرفعون صور الأشعة، والمالك يبغى تنبيه لما تتجاوز التكلفة الشهرية مبلغ محدد. اختر خدمة لكل احتياج."] },
  fig: { type: "match", prompt: ["Pick a service for each need.", "اختر خدمة لكل احتياج."], items: [
    { q: ["Store X-ray images safely and cheaply", "تخزين صور الأشعة بأمان وبتكلفة قليلة"], opts: [["Amazon S3", "Amazon S3"], ["Amazon EBS", "Amazon EBS"], ["Amazon ElastiCache", "Amazon ElastiCache"]], a: 0, why: ["S3 is durable object storage for files of any size.", "S3 تخزين كائنات متين لملفات بأي حجم."] },
    { q: ["Keep appointments in tables and query them with SQL", "حفظ المواعيد في جداول والاستعلام عنها بـ SQL"], opts: [["Amazon RDS", "Amazon RDS"], ["S3 Glacier", "S3 Glacier"], ["Amazon Kinesis", "Amazon Kinesis"]], a: 0, why: ["Appointments are relational data, so a managed SQL database fits.", "المواعيد بيانات علائقية، فقاعدة SQL مُدارة تناسبها."] },
    { q: ["Send a reminder each time a booking is made, without servers", "إرسال تذكير مع كل حجز بدون خوادم"], opts: [["AWS Lambda with Amazon SNS", "AWS Lambda مع Amazon SNS"], ["An EC2 Dedicated Host", "EC2 Dedicated Host"], ["AWS Direct Connect", "AWS Direct Connect"]], a: 0, why: ["Lambda reacts to the booking event, and SNS sends the message.", "Lambda يستجيب لحدث الحجز، و SNS يرسل الرسالة."] },
    { q: ["Let patients sign up and sign in to the app", "تسجيل المرضى ودخولهم للتطبيق"], opts: [["Amazon Cognito", "Amazon Cognito"], ["IAM Identity Center", "IAM Identity Center"], ["AWS KMS", "AWS KMS"]], a: 0, why: ["Cognito handles sign-in for an app's own users. Identity Center is for staff.", "Cognito يدير دخول مستخدمي التطبيق، و Identity Center للموظفين."] },
    { q: ["Warn the owner when monthly cost passes a set amount", "تنبيه المالك لما تتجاوز التكلفة الشهرية مبلغ محدد"], opts: [["AWS Budgets", "AWS Budgets"], ["AWS Cost Explorer", "AWS Cost Explorer"], ["AWS Pricing Calculator", "AWS Pricing Calculator"]], a: 0, why: ["Budgets sends alerts. Cost Explorer is for analysis.", "Budgets يرسل التنبيهات، و Cost Explorer للتحليل."] },
    { q: ["Keep booking online if one data centre fails", "يبقى الحجز شغال لو تعطل مركز بيانات"], opts: [["Run in two Availability Zones", "التشغيل في منطقتي توفر"], ["Use a bigger instance", "استخدام خادم أكبر"], ["Add an edge location", "إضافة موقع حافة"]], a: 0, why: ["Two zones survive the loss of one.", "منطقتا توفر تتحملان سقوط وحدة."] }
  ]},
  biz: ["Every choice here is managed or serverless where possible, so a small clinic needs no full-time server administrator.",
        "كل اختيار هنا مُدار أو بدون خوادم قدر الإمكان، عشان العيادة الصغيرة ما تحتاج مسؤول خوادم بدوام كامل."],
  tech: ["The same thinking scales up: start with managed services, spread across zones, keep secrets out of code and watch cost from the first day.",
         "نفس التفكير ينفع للمشاريع الكبيرة: ابدأ بالخدمات المُدارة، ووزّع على مناطق توفر، وخلّ الأسرار برا الكود، وراقب التكلفة من أول يوم."],
  words: [
    [["Amazon SNS", "Amazon SNS"], ["Publish a message once and push it to many subscribers by email, SMS or code.", "تنشر رسالة مرة وحدة وتنرسل لمشتركين كثير بالبريد أو الرسائل أو الكود."]],
    [["Amazon SQS", "Amazon SQS"], ["A queue that holds messages until another part of the app picks them up.", "طابور يحفظ الرسائل لين يسحبها جزء ثاني من التطبيق."]]
  ],
  q: [
    Q(2, ["Patients need to sign up and sign in to a clinic's app. Which service fits?", "المرضى يحتاجون يسجّلون ويدخلون لتطبيق العيادة. وش الخدمة المناسبة؟"],
      [["Amazon Cognito", "Amazon Cognito"], ["IAM Identity Center", "IAM Identity Center"], ["AWS KMS", "AWS KMS"], ["AWS Organizations", "AWS Organizations"]],
      ["Cognito is for an app's end users. IAM Identity Center is for the workforce.", "Cognito لمستخدمي التطبيق، و IAM Identity Center للموظفين."]),
    Q(3, ["Which service decouples parts of an app with a message queue?", "أي خدمة تفصل أجزاء التطبيق عن بعض بطابور رسائل؟"],
      [["Amazon SQS", "Amazon SQS"], ["Amazon SNS", "Amazon SNS"], ["Amazon Kinesis", "Amazon Kinesis"], ["AWS Step Functions", "AWS Step Functions"]],
      ["SQS is a queue that consumers pull from. SNS pushes notifications to subscribers.", "SQS طابور تسحب منه الأجزاء، و SNS يدفع الإشعارات للمشتركين."])
  ]},

/* ============ MODULE 7 ============ */
{ id: "7-1", m: 7, d: 1, min: 4,
  t: ["The six perspectives", "المنظورات الست"],
  idea: ["The AWS Cloud Adoption Framework (CAF) groups cloud readiness into six perspectives: three about business capabilities and three about technical ones.",
         "إطار AWS لتبنّي السحابة (CAF) يقسم الجاهزية للسحابة إلى ست منظورات: ثلاث عن قدرات الأعمال، وثلاث عن القدرات التقنية."],
  ex: { f: ["a telecom operator", "شركة اتصالات"],
        x: ["The operator plans to move its billing platform. The board wants a business case, HR wants a training plan, risk wants governance rules, architects want a landing zone, security wants controls and operations want monitoring. All six perspectives turn up in one meeting.",
            "الشركة تخطط تنقل منصة الفوترة. مجلس الإدارة يبغى دراسة جدوى، والموارد البشرية تبغى خطة تدريب، وإدارة المخاطر تبغى قواعد حوكمة، والمعماريين يبغون بيئة أساسية، والأمن يبغى ضوابط، والتشغيل يبغى مراقبة. المنظورات الست كلها حضرت في اجتماع واحد."] },
  fig: { type: "pick", split: [["Business capabilities", "قدرات الأعمال"], ["Technical capabilities", "القدرات التقنية"]], prompt: ["Pick a perspective.", "اختر منظوراً."], items: [
    { l: ["Business", "الأعمال"], b: ["Makes sure cloud investment speeds up business outcomes. Usually owned by the CEO, CFO, COO, CIO and CTO.", "يتأكد إن الاستثمار في السحابة يسرّع نتائج الأعمال. وغالباً يملكه الرئيس التنفيذي والمدير المالي ومدير العمليات ومدير التقنية."] },
    { l: ["People", "الأشخاص"], b: ["Culture, structure, leadership and skills. The bridge between technology and business. Usually owned by HR and leaders across the organisation.", "الثقافة والهيكل والقيادة والمهارات، وهو الجسر بين التقنية والأعمال. وغالباً تملكه الموارد البشرية والقيادات."] },
    { l: ["Governance", "الحوكمة"], b: ["Orchestrates cloud initiatives while managing benefit and risk: portfolios, budgets, risk and data. Usually owned by the CFO, chief risk officer and chief data officer.", "ينسّق مبادرات السحابة ويدير المنافع والمخاطر: المحافظ والميزانيات والمخاطر والبيانات. وغالباً يملكه المدير المالي ومدير المخاطر ومدير البيانات."] },
    { l: ["Platform", "المنصة"], b: ["Builds a scalable hybrid cloud platform and modernises workloads. Usually owned by the CTO, architects and engineers.", "يبني منصة سحابية هجينة قابلة للتوسع ويحدّث الأنظمة. وغالباً يملكه مدير التقنية والمعماريين والمهندسين."] },
    { l: ["Security", "الأمن"], b: ["Confidentiality, integrity and availability of data and workloads. Usually owned by the CISO and security engineers.", "سرية البيانات والأنظمة وسلامتها وتوفرها. وغالباً يملكه مدير أمن المعلومات ومهندسي الأمن."] },
    { l: ["Operations", "التشغيل"], b: ["Delivers cloud services at the level the business agreed. Usually owned by infrastructure and operations leaders.", "يقدّم خدمات السحابة بالمستوى اللي اتفقت عليه الأعمال. وغالباً يملكه قادة البنية التحتية والتشغيل."] }
  ]},
  biz: ["Business, People and Governance belong to executives, HR, finance and risk owners.",
        "منظورات الأعمال والأشخاص والحوكمة تخص التنفيذيين والموارد البشرية والمالية وأصحاب المخاطر."],
  tech: ["Platform, Security and Operations belong to architects, security engineers and the people who run systems.",
         "منظورات المنصة والأمن والتشغيل تخص المعماريين ومهندسي الأمن والفرق اللي تشغّل الأنظمة."],
  words: [
    [["Landing zone", "البيئة الأساسية (Landing zone)"], ["A ready, secure multi-account setup to build on. AWS Control Tower can create one.", "إعداد جاهز وآمن لعدة حسابات تبني عليه، و AWS Control Tower يقدر ينشئه."]]
  ],
  exam: ["Training and culture: People. Budget and risk: Governance. Architecture: Platform.", "التدريب والثقافة: الأشخاص. الميزانية والمخاطر: الحوكمة. التصميم المعماري: المنصة."],
  q: [
    Q(1, ["Which CAF perspective covers training, culture and organisational change?", "أي منظور في CAF يغطي التدريب والثقافة والتغيير المؤسسي؟"],
      [["People", "الأشخاص"], ["Platform", "المنصة"], ["Governance", "الحوكمة"], ["Operations", "التشغيل"]],
      ["The People perspective bridges technology and business through culture and skills.", "منظور الأشخاص يربط التقنية بالأعمال عن طريق الثقافة والمهارات."]),
    Q(1, ["Which CAF perspective is usually owned by the CFO and the chief risk officer?", "أي منظور في CAF يملكه غالباً المدير المالي ومدير المخاطر؟"],
      [["Governance", "الحوكمة"], ["Platform", "المنصة"], ["Security", "الأمن"], ["Operations", "التشغيل"]],
      ["Governance manages benefit and risk, including budgets.", "الحوكمة تدير المنافع والمخاطر، ومنها الميزانيات."])
  ]},

{ id: "7-2", m: 7, d: 1, min: 4,
  t: ["Whose job is it?", "شغل مين؟"],
  idea: ["Every adoption task belongs to one perspective. AWS also describes the journey in four phases: envision, align, launch and scale.",
         "كل مهمة في التبنّي تنتمي لمنظور واحد. و AWS توصف الرحلة بأربع مراحل: التصوّر، والمواءمة، والإطلاق، والتوسّع."],
  ex: { f: ["a port authority", "هيئة موانئ"],
        x: ["The authority has a list of adoption tasks and no owner for half of them. Matching each task to a perspective gives every task an owner.",
            "الهيئة عندها قائمة مهام للتبنّي ونصها بدون مسؤول. لما تربط كل مهمة بمنظور، كل مهمة يصير لها مسؤول."] },
  fig: { type: "match", prompt: ["Match each task to its perspective.", "اربط كل مهمة بالمنظور المناسب."],
    opts: [["Business", "الأعمال"], ["People", "الأشخاص"], ["Governance", "الحوكمة"], ["Platform", "المنصة"], ["Security", "الأمن"], ["Operations", "التشغيل"]],
    items: [
      { q: ["Write the business case and measure the benefits.", "كتابة دراسة الجدوى وقياس المنافع."], a: 0, why: ["Outcomes and value belong to Business.", "النتائج والقيمة من منظور الأعمال."] },
      { q: ["Run AWS training for 200 staff.", "تنفيذ تدريب AWS لـ 200 موظف."], a: 1, why: ["Skills and culture belong to People.", "المهارات والثقافة من منظور الأشخاص."] },
      { q: ["Set budgets and risk limits for cloud spend.", "وضع ميزانيات وحدود مخاطر للإنفاق السحابي."], a: 2, why: ["Budgets and risk belong to Governance.", "الميزانيات والمخاطر من منظور الحوكمة."] },
      { q: ["Design the network and the multi-account setup.", "تصميم الشبكة وإعداد الحسابات المتعددة."], a: 3, why: ["Architecture belongs to Platform.", "التصميم المعماري من منظور المنصة."] },
      { q: ["Decide who can access patient data, and encrypt it.", "تحديد مين يوصل لبيانات المرضى، وتشفيرها."], a: 4, why: ["Access and encryption belong to Security.", "الوصول والتشفير من منظور الأمن."] },
      { q: ["Set up monitoring, incident response and backups.", "تجهيز المراقبة والاستجابة للحوادث والنسخ الاحتياطي."], a: 5, why: ["Running services day to day belongs to Operations.", "تشغيل الخدمات يومياً من منظور التشغيل."] }
    ]},
  biz: ["Envision the outcomes, align stakeholders, launch pilots that deliver value, then scale what worked.",
        "تصوّر النتائج، واجمع أصحاب المصلحة على رؤية وحدة، وأطلق مشاريع تجريبية تقدّم قيمة، وبعدها وسّع اللي نجح."],
  tech: ["Launch and scale depend on a solid platform: a landing zone, guardrails and automation in place before many teams arrive.",
         "الإطلاق والتوسع يعتمدون على منصة قوية: بيئة أساسية، وضوابط، وأتمتة جاهزة قبل ما تدخل فرق كثيرة."],
  words: [
    [["Guardrail", "ضابط وقائي (Guardrail)"], ["A rule that stops or flags actions outside policy, such as opening a public bucket.", "قاعدة تمنع أو تنبّه على أي إجراء مخالف للسياسة، مثل فتح حاوية للعامة."]]
  ],
  q: [
    Q(1, ["Which CAF perspective covers designing the network and the multi-account setup?", "أي منظور في CAF يغطي تصميم الشبكة وإعداد الحسابات المتعددة؟"],
      [["Platform", "المنصة"], ["People", "الأشخاص"], ["Business", "الأعمال"], ["Governance", "الحوكمة"]],
      ["Architecture and the cloud platform belong to Platform.", "التصميم المعماري والمنصة السحابية من منظور المنصة."]),
    Q(0, ["What are the four phases of the cloud transformation journey in the CAF?", "وش المراحل الأربع لرحلة التحول السحابي في CAF؟"],
      [["Envision, align, launch, scale", "التصوّر، والمواءمة، والإطلاق، والتوسّع"], ["Assess, mobilize, migrate, modernize", "التقييم، والتجهيز، والترحيل، والتحديث"], ["Plan, build, run, retire", "التخطيط، والبناء، والتشغيل، والإيقاف"], ["Design, test, deploy, monitor", "التصميم، والاختبار، والنشر، والمراقبة"]],
      ["The CAF journey runs envision, align, launch, scale. Assess and mobilize belong to migration.", "رحلة CAF هي التصوّر والمواءمة والإطلاق والتوسع، أما التقييم والتجهيز فمن مراحل الترحيل."])
  ]}
];

/* Service key: name, group, what it does, often confused with */
const GROUPS = {
  compute: ["Compute", "الحوسبة"], storage: ["Storage", "التخزين"], db: ["Databases", "قواعد البيانات"], net: ["Networking", "الشبكات"],
  sec: ["Security", "الأمن"], mgmt: ["Management", "الإدارة والمراقبة"], cost: ["Cost", "التكلفة"], ai: ["Analytics and AI", "التحليلات والذكاء الاصطناعي"],
  int: ["Integration", "التكامل"], mig: ["Migration", "الترحيل"]
};
const SERVICES = [
["Amazon EC2", "compute", ["Virtual servers rented by the second. You choose the operating system and size, and you patch it.", "خوادم افتراضية تُستأجر بالثانية، تختار نظام التشغيل والحجم وتحدّثه بنفسك."], "Lightsail, Lambda"],
["EC2 Auto Scaling", "compute", ["Adds and removes EC2 instances to follow demand and replaces unhealthy ones.", "يضيف خوادم EC2 ويحذفها حسب الطلب ويستبدل المعطّل منها."], "Elastic Load Balancing"],
["Elastic Load Balancing", "compute", ["Spreads incoming requests across healthy targets in several Availability Zones.", "يوزّع الطلبات الواردة على الأهداف السليمة في عدة مناطق توفر."], "Route 53"],
["AWS Lambda", "compute", ["Runs a function when an event fires. No servers, billed per request and duration, up to 15 minutes per run.", "يشغّل دالة لما يصير حدث، بدون خوادم، ويحاسب على الطلب والمدة، وحتى 15 دقيقة للتشغيل الواحد."], "Fargate"],
["Amazon ECS", "compute", ["AWS's own container orchestrator.", "منسّق الحاويات الخاص بـ AWS."], "Amazon EKS"],
["Amazon EKS", "compute", ["Managed Kubernetes.", "خدمة Kubernetes مُدارة."], "Amazon ECS"],
["AWS Fargate", "compute", ["Runs ECS and EKS containers with no servers to manage.", "يشغّل حاويات ECS و EKS بدون خوادم تديرها."], "AWS Lambda"],
["AWS Elastic Beanstalk", "compute", ["Upload code and it creates the servers, load balancer and scaling. Platform as a service.", "ترفع الكود وهو ينشئ الخوادم وموازن الأحمال والتوسع، منصة كخدمة."], "CloudFormation"],
["Amazon Lightsail", "compute", ["A simple virtual server at a fixed monthly price.", "خادم افتراضي بسيط بسعر شهري ثابت."], "Amazon EC2"],
["AWS Outposts", "compute", ["AWS racks installed in your own data centre and managed by AWS.", "خزائن أجهزة AWS تتركب في مركز بياناتك وتديرها AWS."], "Local Zones"],
["Amazon S3", "storage", ["Object storage in buckets with eleven nines of durability, storage classes and versioning.", "تخزين كائنات في حاويات بمتانة إحدى عشر تسعة، مع فئات تخزين وإصدارات."], "EBS, EFS"],
["S3 Glacier classes", "storage", ["Archive classes: cheapest to store, slower or costlier to retrieve.", "فئات الأرشفة: الأرخص في التخزين، وأبطأ أو أغلى في الاسترجاع."], "S3 Standard-IA"],
["Amazon EBS", "storage", ["A block disk for one EC2 instance in one Availability Zone.", "قرص كتلي لخادم EC2 واحد في منطقة توفر وحدة."], "Instance store"],
["Amazon EFS", "storage", ["A shared file system that many Linux instances mount at once.", "نظام ملفات مشترك تتصل فيه عدة خوادم Linux في نفس الوقت."], "Amazon FSx"],
["Amazon FSx", "storage", ["Managed file systems such as Windows File Server and Lustre.", "أنظمة ملفات مُدارة مثل Windows File Server و Lustre."], "Amazon EFS"],
["AWS Storage Gateway", "storage", ["Connects on-premises applications to cloud storage.", "يربط التطبيقات المحلية بالتخزين السحابي."], "DataSync"],
["AWS Backup", "storage", ["One place to schedule and audit backups across services.", "مكان واحد لجدولة النسخ الاحتياطي ومراجعته عبر الخدمات."], ""],
["Amazon RDS", "db", ["Managed relational databases with backups, patching and Multi-AZ failover.", "قواعد بيانات علائقية مُدارة مع النسخ الاحتياطي والتحديثات والتحويل بين المناطق."], "Aurora, DynamoDB"],
["Amazon Aurora", "db", ["AWS's cloud-built relational engine, compatible with MySQL and PostgreSQL.", "محرك علائقي من AWS مبني للسحابة ومتوافق مع MySQL و PostgreSQL."], "Amazon RDS"],
["Amazon DynamoDB", "db", ["Serverless NoSQL key-value database with single-digit millisecond responses.", "قاعدة NoSQL بدون خوادم لمفتاح وقيمة، واستجابة في أجزاء قليلة من الثانية."], "Amazon RDS"],
["Amazon ElastiCache", "db", ["In-memory cache that speeds up reads in front of a database.", "ذاكرة تخزين مؤقت تسرّع القراءة قدّام قاعدة البيانات."], "DynamoDB"],
["Amazon Redshift", "db", ["Data warehouse for analytics over very large datasets.", "مستودع بيانات للتحليل على بيانات ضخمة."], "RDS, Athena"],
["Amazon VPC", "net", ["Your isolated private network in a Region: subnets, route tables and gateways.", "شبكتك الخاصة المعزولة في المنطقة: شبكات فرعية وجداول توجيه وبوابات."], ""],
["Amazon Route 53", "net", ["DNS, domain registration, health checks and routing policies.", "خدمة DNS وتسجيل النطاقات وفحص الصحة وسياسات التوجيه."], "CloudFront"],
["Amazon CloudFront", "net", ["Content delivery network that caches content at edge locations.", "شبكة توصيل محتوى تخزّن المحتوى في مواقع الحافة."], "Global Accelerator"],
["AWS Direct Connect", "net", ["A dedicated private physical connection from your site to AWS.", "اتصال فعلي خاص ومخصص من موقعك إلى AWS."], "Site-to-Site VPN"],
["AWS Site-to-Site VPN", "net", ["An encrypted tunnel over the internet between your network and a VPC.", "نفق مشفّر عبر الإنترنت بين شبكتك والـ VPC."], "Direct Connect"],
["AWS Transit Gateway", "net", ["A hub that connects many VPCs and on-premises networks.", "نقطة مركزية تربط عدة شبكات VPC وشبكات محلية."], "VPC peering"],
["Amazon API Gateway", "net", ["Create, publish and secure APIs, often in front of Lambda.", "إنشاء الواجهات البرمجية ونشرها وحمايتها، وغالباً قدّام Lambda."], ""],
["AWS IAM", "sec", ["Users, groups, roles and policies that control who can do what. Global and free.", "مستخدمين ومجموعات وأدوار وسياسات تحدد مين يسوي وش، وهي عامة ومجانية."], "Cognito"],
["IAM Identity Center", "sec", ["Single sign-on for staff across AWS accounts and business apps.", "دخول موحّد للموظفين على حسابات AWS وتطبيقات العمل."], "Cognito"],
["Amazon Cognito", "sec", ["Sign-up and sign-in for the users of your own web and mobile apps.", "تسجيل ودخول مستخدمي تطبيقاتك على الويب والجوال."], "IAM Identity Center"],
["AWS Organizations", "sec", ["Manages many accounts with organisational units, service control policies and consolidated billing.", "يدير عدة حسابات بوحدات تنظيمية وسياسات تحكم وفوترة موحدة."], "Control Tower"],
["AWS Control Tower", "sec", ["Sets up a governed multi-account environment with guardrails.", "يجهّز بيئة حسابات متعددة محوكمة مع ضوابط وقائية."], "Organizations"],
["AWS KMS", "sec", ["Creates and controls encryption keys used across AWS services.", "ينشئ مفاتيح التشفير ويتحكم فيها عبر خدمات AWS."], "CloudHSM"],
["AWS Secrets Manager", "sec", ["Stores and automatically rotates passwords and API keys.", "يحفظ كلمات المرور ومفاتيح الواجهات ويغيّرها تلقائياً."], "KMS"],
["AWS Shield", "sec", ["DDoS protection. Standard is automatic and free, Advanced is paid.", "حماية من DDoS، نسخة Standard تلقائية ومجانية و Advanced مدفوعة."], "AWS WAF"],
["AWS WAF", "sec", ["Web application firewall that filters web requests, for example SQL injection.", "جدار حماية لتطبيقات الويب يفلتر الطلبات، مثل حقن SQL."], "Shield"],
["Amazon GuardDuty", "sec", ["Threat detection that analyses account and network logs.", "كشف التهديدات بتحليل سجلات الحساب والشبكة."], "Inspector, Macie"],
["Amazon Inspector", "sec", ["Scans EC2, container images and Lambda for software vulnerabilities.", "يفحص EC2 وصور الحاويات و Lambda بحثاً عن الثغرات."], "GuardDuty"],
["Amazon Macie", "sec", ["Finds sensitive data in Amazon S3.", "يكتشف البيانات الحساسة في Amazon S3."], "GuardDuty"],
["AWS Security Hub", "sec", ["One view of security findings and best-practice checks.", "عرض واحد لنتائج الأمن وفحوصات أفضل الممارسات."], ""],
["AWS Artifact", "sec", ["Self-service download of AWS compliance reports and agreements.", "تنزيل ذاتي لتقارير امتثال AWS واتفاقياتها."], "Audit Manager"],
["Amazon CloudWatch", "mgmt", ["Metrics, logs, alarms and dashboards about performance.", "مقاييس وسجلات وتنبيهات ولوحات متابعة للأداء."], "CloudTrail"],
["AWS CloudTrail", "mgmt", ["Records API calls: who, what, when and from where.", "يسجّل استدعاءات الواجهات: مين ووش ومتى ومن وين."], "CloudWatch, Config"],
["AWS Config", "mgmt", ["Records how resources are configured over time and checks them against rules.", "يسجّل إعدادات الموارد عبر الوقت ويقارنها بالقواعد."], "CloudTrail"],
["AWS Trusted Advisor", "mgmt", ["Best-practice checks for cost, performance, security, fault tolerance, service quotas and operational excellence.", "فحوصات أفضل الممارسات في التكلفة والأداء والأمن وتحمّل الأعطال وحدود الخدمات والتميز التشغيلي."], "Inspector"],
["AWS Health Dashboard", "mgmt", ["AWS service health and events that affect your resources.", "حالة خدمات AWS والأحداث اللي تأثر على مواردك."], "CloudWatch"],
["AWS CloudFormation", "mgmt", ["Infrastructure as code: templates that create whole environments.", "البنية التحتية ككود: قوالب تنشئ بيئات كاملة."], "Elastic Beanstalk"],
["AWS Systems Manager", "mgmt", ["Operates fleets of servers: patching, running commands and storing parameters.", "يدير مجموعات الخوادم: التحديثات وتنفيذ الأوامر وحفظ الإعدادات."], ""],
["AWS Well-Architected Tool", "mgmt", ["Reviews a workload against the six pillars.", "يراجع النظام مقابل الركائز الست."], ""],
["AWS Pricing Calculator", "cost", ["Estimates the cost of an architecture before you build it.", "يقدّر تكلفة التصميم قبل ما تبنيه."], "Cost Explorer"],
["AWS Cost Explorer", "cost", ["Charts past spend with a forecast and savings recommendations.", "يعرض الصرف السابق برسوم بيانية مع توقع وتوصيات توفير."], "Budgets"],
["AWS Budgets", "cost", ["Alerts when actual or forecast spend crosses a threshold.", "ينبّه لما يتجاوز الصرف الفعلي أو المتوقع حداً معيناً."], "Cost Explorer"],
["Cost and Usage Report", "cost", ["The most detailed billing line items, delivered to S3.", "أدق بنود الفوترة، ويوصلك على S3."], "Cost Explorer"],
["AWS Marketplace", "cost", ["Catalogue of third-party software billed through your AWS account.", "كتالوج برمجيات طرف ثالث تُفوتر على حساب AWS."], "Service Catalog"],
["Amazon Athena", "ai", ["Serverless SQL queries on files in S3, paid per query.", "استعلامات SQL على ملفات S3 بدون خوادم، وتدفع لكل استعلام."], "Redshift"],
["Amazon Kinesis", "ai", ["Collects and processes streaming data in real time.", "يجمع البيانات المتدفقة ويعالجها لحظياً."], "SQS"],
["Amazon QuickSight", "ai", ["Business intelligence dashboards.", "لوحات ذكاء الأعمال."], ""],
["AWS Glue", "ai", ["Serverless data preparation (ETL) and a data catalogue.", "تجهيز البيانات (ETL) بدون خوادم مع فهرس للبيانات."], ""],
["Amazon SageMaker AI", "ai", ["Build, train and deploy your own machine learning models.", "بناء نماذج تعلم الآلة الخاصة فيك وتدريبها ونشرها."], "Bedrock"],
["Amazon Bedrock", "ai", ["Foundation models through one API for generative AI applications.", "نماذج أساسية عبر واجهة وحدة لتطبيقات الذكاء الاصطناعي التوليدي."], "SageMaker AI"],
["Amazon Rekognition", "ai", ["Image and video analysis.", "تحليل الصور والفيديو."], "Textract"],
["Amazon Textract", "ai", ["Extracts text, forms and tables from scanned documents.", "يستخرج النصوص والنماذج والجداول من المستندات الممسوحة."], "Rekognition, Comprehend"],
["Amazon Comprehend", "ai", ["Finds sentiment, entities and topics in text.", "يكتشف المشاعر والكيانات والمواضيع في النصوص."], "Textract"],
["Amazon Transcribe", "ai", ["Speech to text.", "تحويل الكلام لنص."], "Polly"],
["Amazon Polly", "ai", ["Text to speech.", "تحويل النص لكلام."], "Transcribe"],
["Amazon Lex", "ai", ["Voice and text chatbots.", "روبوتات محادثة بالصوت والنص."], ""],
["Amazon SQS", "int", ["A message queue that decouples components. Consumers pull messages.", "طابور رسائل يفصل المكونات عن بعض، والمستهلك يسحب الرسائل."], "SNS"],
["Amazon SNS", "int", ["Publish once and push to many subscribers by email, SMS, Lambda or SQS.", "تنشر مرة وتوصل لمشتركين كثير بالبريد أو الرسائل أو Lambda أو SQS."], "SQS"],
["Amazon EventBridge", "int", ["An event bus that routes events from AWS and SaaS apps by rules.", "ناقل أحداث يوجّه الأحداث من AWS وتطبيقات SaaS حسب القواعد."], "SNS"],
["AWS Step Functions", "int", ["Coordinates multi-step workflows.", "ينسّق سير العمل متعدد الخطوات."], ""],
["AWS Application Migration Service", "mig", ["Automates lift-and-shift of servers to AWS.", "يؤتمت نقل الخوادم إلى AWS بطريقة ارفع وانقل."], "DMS"],
["AWS DMS", "mig", ["Migrates databases to AWS while the source stays live.", "ينقل قواعد البيانات إلى AWS والمصدر لسا شغال."], "Application Migration Service"],
["AWS DataSync", "mig", ["Fast online transfer of files and objects into AWS.", "نقل سريع للملفات والكائنات إلى AWS عبر الإنترنت."], "Storage Gateway"]
];

/* Interface text */
const UI = {
  brand: ["Cloud Route", "مسار السحابة"],
  navRoute: ["Route", "المسار"],
  navExtras: ["Exam extras", "إضافات الاختبار"],
  langSwitch: ["عربي", "English"],
  langLabel: ["Read in Arabic", "اقرأ بالإنجليزي"],
  homeTitle: ["AWS Cloud Practitioner, one short lesson at a time", "AWS Cloud Practitioner، درس قصير في كل مرة"],
  homeLede: ["{n} lessons that follow the seven modules of the AWS Cloud Practitioner pathway. Each takes about four minutes, has something to try, and ends with a quick check. Every idea has a business view and a technical view.",
             "{n} درساً تمشي مع وحدات مسار AWS Cloud Practitioner السبع. كل درس ياخذ تقريباً أربع دقائق، وفيه شيء تجربه بنفسك، وينتهي بأسئلة سريعة. وكل فكرة لها زاوية أعمال وزاوية تقنية."],
  start: ["Start the first lesson", "ابدأ الدرس الأول"],
  cont: ["Continue: {t}", "كمّل: {t}"],
  allDone: ["You have finished every lesson. Try the mock exam.", "خلّصت كل الدروس. جرّب الاختبار التجريبي."],
  progress: ["{d} of {n} lessons finished", "خلّصت {d} من {n} درس"],
  routeH: ["Your route", "مسارك"],
  routeP: ["One line for each module of the course. Filled stops are lessons you have finished.", "خط لكل وحدة في الدورة، والمحطات المعبّأة هي الدروس اللي خلّصتها."],
  review: ["Review this module", "راجع هذه الوحدة"],
  lessonOf: ["Lesson {i} of {n}", "الدرس {i} من {n}"],
  feeds: ["Exam domain {d}: {n}", "محور الاختبار {d}: {n}"],
  notOnExam: ["Course topic, not a main exam domain", "من مواضيع الدورة، وليس من محاور الاختبار الرئيسية"],
  exFrom: ["Example: {f}", "مثال: {f}"],
  tryIt: ["Try it", "جرّبها"],
  viewBiz: ["Business view", "زاوية الأعمال"],
  viewTech: ["Technical view", "الزاوية التقنية"],
  words: ["Words to know", "مصطلحات تحتاجها"],
  onExam: ["On the exam", "في الاختبار"],
  check: ["Quick check", "أسئلة سريعة"],
  checkDone: ["Lesson finished. It now shows as a filled stop on your route.", "خلّصت الدرس، وصار محطة معبّأة في مسارك."],
  markDone: ["Mark as finished", "اعتبره منتهي"],
  markUndo: ["Mark as not finished", "رجّعه غير منتهي"],
  correct: ["Correct.", "صح."],
  wrong: ["Not quite.", "مو بالضبط."],
  prev: ["Previous lesson", "الدرس السابق"],
  next: ["Next lesson", "الدرس التالي"],
  nextMod: ["Start module {m}", "ابدأ الوحدة {m}"],
  backRoute: ["Back to the route", "ارجع للمسار"],
  matchScore: ["{s} of {n} right", "{s} من {n} صحيحة"],
  again: ["Try again", "حاول مرة ثانية"],
  showAll: ["Show all answers", "اعرض كل الإجابات"],
  stepPrev: ["Previous step", "الخطوة السابقة"],
  stepNext: ["Next step", "الخطوة التالية"],
  stepOf: ["Step {i} of {n}", "الخطوة {i} من {n}"],
  exTabs: ["The exam", "الاختبار"],
  exMock: ["Mock exam", "اختبار تجريبي"],
  exSvc: ["Service key", "دليل الخدمات"],
  extrasH: ["Exam extras", "إضافات الاختبار"],
  extrasP: ["Everything here is optional. The lessons cover what the course teaches, and these pages add exam practice and a reference.", "كل شيء هنا اختياري. الدروس تغطي محتوى الدورة، وهالصفحات تضيف تدريب على الاختبار ومرجع للخدمات."],
  factsH: ["The exam at a glance", "الاختبار باختصار"],
  weightsH: ["How the questions are split", "توزيع الأسئلة"],
  changesH: ["What changed since most courses were recorded", "وش تغيّر من بعد تسجيل أغلب الدورات"],
  changesP: ["Checked on 4 December 2026.", "تمت المراجعة في 4 ديسمبر 2026."],
  mockH: ["Mock exam", "اختبار تجريبي"],
  mockP: ["Twenty questions drawn from the lessons in the same proportions as the real exam: 5 on cloud concepts, 6 on security, 7 on technology and 2 on billing.", "عشرين سؤال من الدروس بنفس نسب الاختبار الحقيقي: 5 عن مفاهيم السحابة، و6 عن الأمن، و7 عن التقنيات، و2 عن الفوترة."],
  mockStart: ["Start the 20-question mock", "ابدأ الاختبار التجريبي (20 سؤال)"],
  mockQuick: ["Quick check, 10 questions", "فحص سريع، 10 أسئلة"],
  mockBest: ["Best mock so far: {s} of {n}", "أفضل نتيجة لك: {s} من {n}"],
  mockNote: ["These questions were written for this site. The real exam also has questions with two or more correct answers.", "هالأسئلة مكتوبة لهذا الموقع، والاختبار الحقيقي فيه كمان أسئلة لها إجابتين صحيحتين أو أكثر."],
  domainOnly: ["Practise one domain", "تدرّب على محور واحد"],
  qOf: ["Question {i} of {n}", "السؤال {i} من {n}"],
  nextQ: ["Next question", "السؤال التالي"],
  seeResult: ["See the result", "شوف النتيجة"],
  resultH: ["{s} of {n} correct", "{s} من {n} صحيحة"],
  resultGood: ["Comfortably above the line. Keep an eye on your weakest domain.", "فوق الحد بمسافة مريحة. انتبه للمحور الأضعف عندك."],
  resultMid: ["Close. Go back to the lessons for your lowest bar, then try again.", "قريب. ارجع لدروس المحور الأقل وبعدها حاول مرة ثانية."],
  resultLow: ["Not there yet. Work through the lessons behind your lowest bars and try again.", "لسا. راجع الدروس اللي ورا المحاور الأقل وحاول مرة ثانية."],
  resultScale: ["The real exam is scored from 100 to 1,000 with 700 to pass, so treat this percentage as a rough guide.", "الاختبار الحقيقي يُقيَّم من 100 إلى 1000 والنجاح من 700، فاعتبر هالنسبة مؤشر تقريبي."],
  missedH: ["Questions you missed", "الأسئلة اللي فاتتك"],
  openLesson: ["Open the lesson", "افتح الدرس"],
  chooseAgain: ["Choose another set", "اختر مجموعة ثانية"],
  reviewH: ["Review: {m}", "مراجعة: {m}"],
  reviewP: ["Questions from this module's lessons, in a new order.", "أسئلة من دروس هالوحدة بترتيب جديد."],
  svcH: ["Service key", "دليل الخدمات"],
  svcP: ["The in-scope services on one page. Search by what a service does, for example queue, firewall or archive.", "الخدمات المطلوبة في صفحة وحدة. ابحث بوظيفة الخدمة، مثل queue أو firewall أو archive، أو باسمها."],
  svcSearch: ["Search services", "ابحث في الخدمات"],
  svcAll: ["All", "الكل"],
  svcCount: ["{s} of {n} services", "{s} من {n} خدمة"],
  svcNone: ["No service matches. Try a shorter word or clear the search.", "ما فيه خدمة مطابقة. جرّب كلمة أقصر أو امسح البحث."],
  svcVs: ["Often confused with", "تختلط عادة مع"],
  footer1: ["Built by Abdulaziz Alsumairi as a study project that follows the AWS Cloud Practitioner pathway offered by MCIT on FutureX. Facts were checked against AWS and Saudi government pages on 4 December 2026. AWS changes often, so confirm anything you rely on.",
            "بناه عبدالعزيز السميري كمشروع دراسي يمشي مع مسار AWS Cloud Practitioner المقدّم من وزارة الاتصالات وتقنية المعلومات على منصة FutureX. تمت مراجعة المعلومات من صفحات AWS والجهات الحكومية السعودية في 4 ديسمبر 2026، و AWS تتغير كثير فتأكد من أي معلومة تعتمد عليها."],
  footer2: ["Independent study guide. Not affiliated with or endorsed by Amazon Web Services. AWS and the service names are trademarks of Amazon.com, Inc. or its affiliates.",
            "دليل دراسي مستقل، وما له علاقة رسمية بـ Amazon Web Services ولا تعتمده. AWS وأسماء الخدمات علامات تجارية لشركة Amazon.com أو الشركات التابعة لها."]
};

const FACTS = [
  [["Questions", "عدد الأسئلة"], ["65, of which 50 are scored", "65 سؤال، منها 50 تُحتسب"]],
  [["Time", "المدة"], ["90 minutes, at a test centre or online", "90 دقيقة، في مركز اختبار أو عن بعد"]],
  [["Passing score", "درجة النجاح"], ["700 on a scale of 100 to 1,000", "700 على مقياس من 100 إلى 1000"]],
  [["Fee", "الرسوم"], ["USD 100 before any voucher", "100 دولار قبل أي قسيمة"]],
  [["Valid for", "الصلاحية"], ["3 years", "3 سنوات"]],
  [["Languages", "اللغات"], ["12, including Arabic", "12 لغة، منها العربية"]]
];

const CHANGES = [
  [["New support plans", "خطط دعم جديدة"], ["Business Support+, Enterprise Support and Unified Operations replace Developer, classic Business and Enterprise On-Ramp, which end on 1 January 2027. Practice questions still use the old names.", "Business Support+ و Enterprise Support و Unified Operations حلّت محل Developer و Business القديمة و Enterprise On-Ramp، واللي تنتهي في 1 يناير 2027. والأسئلة التدريبية لسا تستخدم الأسماء القديمة."]],
  [["Free Tier runs on credits", "الفئة المجانية صارت بالرصيد"], ["Accounts opened from 15 July 2025 get up to USD 200 in credits and a free plan of up to six months. The 12-month free tier applies only to older accounts.", "الحسابات اللي انفتحت من 15 يوليو 2025 تاخذ رصيد يوصل 200 دولار، وخطة مجانية لمدة تصل ستة شهور، والفئة المجانية لمدة 12 شهر للحسابات القديمة بس."]],
  [["Snow devices closed to new customers", "أجهزة Snow مقفلة للعملاء الجدد"], ["Snowcone ended in 2024 and Snowball Edge stopped taking new customers in November 2025. AWS points new customers to AWS DataSync for online transfer.", "Snowcone توقف في 2024، و Snowball Edge وقف استقبال عملاء جدد في نوفمبر 2025، و AWS توجّه العملاء الجدد لـ AWS DataSync للنقل عبر الإنترنت."]],
  [["A Region in Saudi Arabia", "منطقة في السعودية"], ["AWS says its first Saudi Region is on track to launch in December 2026 with three Availability Zones. Bahrain and the UAE are the Regions already open nearby.", "AWS تقول إن أول منطقة لها في السعودية في طريقها للإطلاق في ديسمبر 2026 بثلاث مناطق توفر، والبحرين والإمارات هي المناطق المفتوحة القريبة."]]
];

const MONTHS = [["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"]];

if (typeof module !== "undefined") module.exports = { MODULES, DOMAINS, LESSONS, GROUPS, SERVICES, UI, FACTS, CHANGES, MONTHS };

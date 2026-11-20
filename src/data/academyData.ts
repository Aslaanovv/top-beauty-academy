import type {
  BilingualText,
  BlogPostItem,
  CourseItem,
  GuestMasterItem,
  PagePath,
  PartnerItem,
  PortfolioProject,
  ServicePillar,
  SplitHeadline,
  SubscriptionPackage,
  TrainerItem,
} from '../types'

export const BRAND_CONTACT = {
  phoneRaw: '+966505438999',
  phoneDisplay: '+966 50 543 8999',
  whatsappUrl: 'https://wa.me/966505438999',
  email: 'info@topevents-sa.com',
  companyProfilePdf: '/files/top-beauty-company-profile.pdf',
  tagline: 'BEAUTY • EDUCATION • EXPERTISE',
  certifiedGraduatesCount: 792,
  headquarters: {
    ar: 'المملكة العربية السعودية — الرياض',
    en: 'Riyadh, Kingdom of Saudi Arabia',
  },
}

export const NAV_ITEMS: Array<{
  path: PagePath
  label: BilingualText
  shortDesc: BilingualText
}> = [
  {
    path: '/',
    label: { ar: 'الرئيسية', en: 'Home' },
    shortDesc: { ar: 'واجهة الأكاديمية والباقات', en: 'Academy overview & packages' },
  },
  {
    path: '/about',
    label: { ar: 'من نحن', en: 'About Us' },
    shortDesc: { ar: 'قصتنا ورؤيتنا في الرياض', en: 'Our story & vision in Riyadh' },
  },
  {
    path: '/courses',
    label: { ar: 'الدورات', en: 'Courses' },
    shortDesc: { ar: 'المسارات وباقات الاشتراك والبطولة', en: 'Learning paths, packages & championship' },
  },
  {
    path: '/trainers',
    label: { ar: 'المدربات', en: 'Trainers' },
    shortDesc: { ar: 'نخبة المدربات والخبراء الدوليين', en: 'International mentors & faculty' },
  },
  {
    path: '/portfolio',
    label: { ar: 'أعمالنا', en: 'Portfolio' },
    shortDesc: { ar: 'مشاريعنا ومحطاتنا في الرياض ودبي', en: 'Riyadh & Dubai milestones' },
  },
  {
    path: '/accreditations',
    label: { ar: 'الاعتمادات', en: 'Accreditations' },
    shortDesc: { ar: 'اعتماد TVTC و٤ شهادات دولية', en: 'TVTC & 4 international certificates' },
  },
  {
    path: '/partners',
    label: { ar: 'الرعاة والشركاء', en: 'Sponsors' },
    shortDesc: { ar: 'شركاء المسيرة وفرص الرعاية', en: 'Official sponsors & activation' },
  },
  {
    path: '/affiliate',
    label: { ar: 'شريكات النجاح', en: 'Become a Partner' },
    shortDesc: { ar: 'عمولة تصل إلى ٢٠٪ على كل حجز', en: 'Up to 20% commission per booking' },
  },
  {
    path: '/blog',
    label: { ar: 'المدونة', en: 'Blog' },
    shortDesc: { ar: 'مدونتك المهنية ومقالات الجمال', en: 'Your professional beauty blog' },
  },
  {
    path: '/contact',
    label: { ar: 'تواصل معنا', en: 'Contact' },
    shortDesc: { ar: 'احجزي استشارتك وتواصلي معنا', en: 'Book a consultation & reach out' },
  },
]

/* ============================================================================
 * 1. HOME PAGE COPYWRITER CONTENT
 * ========================================================================== */
export const HOME_COPY = {
  headline: {
    before: { ar: 'أتقني فن الجمال ', en: 'Master the art of beauty ' },
    accent: { ar: 'بروح المحترفات،', en: 'with a pro’s touch,' },
    after: {
      ar: ' وابدئي حكاية نجاحك بكل ثقة وشموخ',
      en: ' and write your own story of confidence.',
    },
  } satisfies SplitHeadline,
  description: {
    ar: 'لأن الشغف الحقيقي يستاهل من يرعاه ويصقله، نقدم لك تدريب عملي معتمد على يد خبراء من حول العالم؛ رحلة تاخذ بيدك من أول خطوة في القاعة، لين تستقبلين أولى عميلاتك بقلب مطمئن، ولمسة تترك أثر ما ينتسى.',
    en: 'Because true passion deserves to be nurtured, we offer accredited, hands-on training with international experts—a journey that walks beside you from your very first day in class until you welcome your first clients with grace, poise, and an unforgettable signature.',
  },
  primaryBtn: { ar: 'ابدئي رحلتك الحين', en: 'Start Your Journey' },
  secondaryBtn: { ar: 'احجزي استشارتك', en: 'Book a Consultation' },
}

/* ============================================================================
 * 2. ABOUT US COPYWRITER + COMPANY PROFILE CONTENT
 * ========================================================================== */
export const ABOUT_CONTENT = {
  sectionTag: {
    ar: 'عن Top Beauty',
    en: 'About Top Beauty',
  },
  headline: {
    before: { ar: 'هنا تبدأ حكايتك، ', en: 'Where your story takes root—' },
    accent: { ar: 'وهنا يكبر اسمك', en: 'and your name grows' },
    after: { ar: ' ويبقى أثره', en: ' to leave a lasting mark.' },
  } satisfies SplitHeadline,
  summary: {
    ar: 'أكاديمية معتمدة من المؤسسة العامة للتدريب التقني والمهني في قلب الرياض، انولدت عشان تكون بيت لكل امرأة تؤمن إن الجمال مو مجرد مهنة، بل رسالة وشغف. نجمع لك تحت سقف واحد التدريب العملي المتقن، والخبراء الدوليين، والمحافل المهنية في عوالم المكياج، العناية بالبشرة، تصفيف الشعر، والتجميل غير الجراحي.',
    en: 'An accredited academy in the heart of Riyadh, recognized by the Technical and Vocational Training Corporation—created to be a home for every woman who knows that beauty is more than a skill; it is a calling. Under one roof, we bring together hands-on mastery, international experts, and industry gatherings across makeup, skincare, hair styling, and non-surgical aesthetics.',
  },
  points: [
    {
      ar: 'تدريب عملي معتمد يصقل موهبتك خطوة بخطوة، لين تصير ثقتك بيدك ما تهتز',
      en: 'Accredited, hands-on training that nurtures your talent step by step until mastery feels natural',
    },
    {
      ar: 'خبراء ومدربون يفتحون لك قلوبهم وخبرة سنينهم من قلب المجال بكل أمانة',
      en: 'Experts and mentors who generously share years of lived industry wisdom',
    },
    {
      ar: 'فعاليات ومؤتمرات ترفع اسمك وتحطك في الواجهة وسط نخبة المحترفات',
      en: 'Events and conferences that elevate your presence right in the heart of the professional community',
    },
  ],
  visionTitle: {
    ar: 'رؤيتنا ورسالتنا',
    en: 'Our Vision & Mission',
  },
  visionText: {
    ar: 'أن نكون المنصة الرائدة في تقديم برامج تدريب وتطوير مهني بمجال التجميل بمعايير دولية، وبناء منظومة فعاليات وشراكات تحول المهارة والإبداع إلى قيمة حقيقية للجمهور والعلامات التجارية.',
    en: 'To be the premier platform delivering vocational beauty education to international standards—building an ecosystem of events and partnerships that turns skill and creativity into lasting value.',
  },
  goals: [
    {
      id: 'empower',
      verb: { ar: 'تمكين', en: 'Empower' },
      desc: {
        ar: 'المهتمين والعاملين في القطاع عبر تدريب عملي ومعرفي عالي الجودة يصنع الثقة الحقيقية.',
        en: 'Empowering aspiring and practicing specialists through rigorous hands-on and scientific training.',
      },
    },
    {
      id: 'create',
      verb: { ar: 'خلق', en: 'Create' },
      desc: {
        ar: 'بيئة تجمع المتدربات والخبراء الدوليين والعلامات التجارية في مساحة واحدة نابضة بالإلهام.',
        en: 'Creating a unified space connecting trainees, international experts, and leading beauty brands.',
      },
    },
    {
      id: 'support',
      verb: { ar: 'دعم', en: 'Support' },
      desc: {
        ar: 'تطور صناعة الجمال في المملكة والخليج عبر محتوى احترافي وبطولات ومؤتمرات نوعية.',
        en: 'Supporting the growth of the Saudi and GCC beauty sector through championships and signature events.',
      },
    },
  ],
  expertsStatement: {
    ar: 'نستقطب نخبة من المدربات وكبار خبراء التجميل حول العالم لنقل عصارة الخبرة الدولية مباشرة إلى يديكِ.',
    en: 'We bring together elite women mentors and world-renowned beauty experts to pass lived global mastery directly to your hands.',
  },
  closingStatement: {
    ar: 'نسعد بالتواصل معكم لتنسيق استشارتكم الأكاديمية، التسجيل في الباقات، أو بناء شراكات مثمرة.',
    en: 'We are delighted to connect with you for academic consultations, package enrollment, or strategic brand partnerships.',
  },
}

/* ============================================================================
 * 3. COURSES & LEARNING PATHS (COPYWRITER + EXTRA SUBSCRIPTION PDF)
 * ========================================================================== */
export const COURSES_COPY = {
  eyebrow: { ar: 'مساراتك التدريبية', en: 'Your learning paths' },
  headline: {
    before: { ar: 'اختاري المكان اللي ', en: 'Choose where your ' },
    accent: { ar: 'ينبض فيه شغفك،', en: 'passion comes alive—' },
    after: { ar: ' وابدئي من حيث ما كنتي', en: 'and begin right where you are.' },
  } satisfies SplitHeadline,
  fifthCardLearnFromExperts: {
    title: { ar: 'تعلّمي من الخبراء', en: 'Learn from the Experts' },
    desc: {
      ar: 'مدربون من حول العالم ينقلون لك عصارة تجربتهم مباشرة، بكل حب واهتمام.',
      en: 'International trainers sharing the heart of their experience with you directly.',
    },
  },
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'makeup',
    number: '01',
    title: { ar: 'المكياج', en: 'Makeup' },
    shortDesc: {
      ar: 'من أبجديات الجمال لين توصلين لقمة الاحتراف، بتدريب عملي معتمد يطلّع روحك ولمستك الخاصة في كل إطلالة.',
      en: 'From the fundamentals of beauty to true pro-level artistry, through accredited hands-on training that lets your signature shine.',
    },
    longDesc: {
      ar: 'من أبجديات الجمال لين توصلين لقمة الاحتراف، بتدريب عملي معتمد يطلّع روحك ولمستك الخاصة في كل إطلالة.',
      en: 'From the fundamentals of beauty to true pro-level artistry, through accredited hands-on training that lets your signature shine.',
    },
    outcomes: [
      { ar: 'تأسيس البشرة والدمج الاحترافي لمختلف ألوان البشرة', en: 'Flawless complexion prep & undertones mastery' },
      { ar: 'مكياج العرائس والسهرات والتصوير الاحترافي', en: 'Bridal, evening & editorial beauty looks' },
      { ar: 'بناء هويتك الخاصة واستقبال أولى عميلاتك بثقة', en: 'Building your personal signature & client readiness' },
    ],
    image: '/images/academy-makeup.jpg',
  },
  {
    id: 'hair',
    number: '02',
    title: { ar: 'تصفيف الشعر', en: 'Hair Styling' },
    shortDesc: {
      ar: 'تعلّمي فنون التصفيف وأحدث التقنيات العصرية، وطبّقيها بيدك لين تحسين إن كل خصلة تحكي إبداعك.',
      en: 'Learn modern techniques and timeless styles, practicing with your own hands until every detail reflects your craft.',
    },
    longDesc: {
      ar: 'تعلّمي فنون التصفيف وأحدث التقنيات العصرية، وطبّقيها بيدك لين تحسين إن كل خصلة تحكي إبداعك.',
      en: 'Learn modern techniques and timeless styles, practicing with your own hands until every detail reflects your craft.',
    },
    outcomes: [
      { ar: 'تسريحات العرائس والمناسبات الراقية خطوة بخطوة', en: 'Bridal updos & modern occasion hairstyling' },
      { ar: 'تقنيات الصبغات والدمج اللوني الآمن وعلاج الشعر', en: 'Color artistry, balayage & hair fiber care' },
      { ar: 'التطبيق العملي المباشر تحت إشراف خبراء دوليين', en: 'Hands-on studio practice with global masters' },
    ],
    image: '/images/academy-hair-masterclass.jpg',
  },
  {
    id: 'skincare',
    number: '03',
    title: { ar: 'العناية بالبشرة', en: 'Skincare' },
    shortDesc: {
      ar: 'افهمي لغة البشرة وأسرار نضارتها، وابني خبرتك خطوة ورا خطوة بعلم وإتقان.',
      en: 'Understand the language of skin and the art of caring for it, building deep expertise step by step.',
    },
    longDesc: {
      ar: 'افهمي لغة البشرة وأسرار نضارتها، وابني خبرتك خطوة ورا خطوة بعلم وإتقان.',
      en: 'Understand the language of skin and the art of caring for it, building deep expertise step by step.',
    },
    outcomes: [
      { ar: 'تحليل أنواع البشرة وبروتوكولات النضارة وعلاج التصبغات', en: 'Skin analysis, radiance & pigmentation protocols' },
      { ar: 'تطبيقات الهيدرافيشل والميزوثيرابي والمايكرونيدلينج', en: 'Hydrafacial, Mesotherapy & Microneedling mastery' },
      { ar: 'معايير التعقيم والسلامة المهنية المعتمدة', en: 'Approved clinical hygiene & safety standards' },
    ],
    image: '/images/academy-skincare.jpg',
  },
  {
    id: 'non-surgical',
    number: '04',
    title: { ar: 'التجميل غير الجراحي', en: 'Non-Surgical Aesthetics' },
    shortDesc: {
      ar: 'اكتشفي عالم التجميل غير الجراحي وتقنياته الدقيقة مع مختصات يجمعن بين الأمان والجمال الطبيعي.',
      en: 'Explore the precision and safety of non-surgical aesthetic techniques alongside seasoned specialists.',
    },
    longDesc: {
      ar: 'اكتشفي عالم التجميل غير الجراحي وتقنياته الدقيقة مع مختصات يجمعن بين الأمان والجمال الطبيعي.',
      en: 'Explore the precision and safety of non-surgical aesthetic techniques alongside seasoned specialists.',
    },
    outcomes: [
      { ar: 'تقنيات شد البشرة ومكافحة علامات التقدم في السن (RF & Threads)', en: 'Skin tightening & anti-aging protocols (RF & Collagen/Gold Threads)' },
      { ar: 'فنون المكياج الدائم وتحديد الملامح بأحدث المعايير العالمية', en: 'Precision permanent makeup & contour standards' },
      { ar: 'بروتوكولات الاستشارة الآمنة والعناية قبل وبعد الجلسات', en: 'Safe client consultation & pre/post-procedure care' },
    ],
    image: '/images/clinical-brand-tech.jpg',
  },
]

/* ============================================================================
 * SUBSCRIPTION PACKAGES, TOP NIQATI & CHAMPIONSHIP 2026 (محتو اضافي.pdf)
 * ========================================================================== */
export const SUBSCRIPTION_PACKAGES: SubscriptionPackage[] = [
  {
    id: 'tamayuz',
    badge: { ar: 'الأكثر اختياراً · باقة متكاملة', en: 'Most Popular · Premier Tier' },
    name: { ar: 'باقة تميّز', en: 'Tamayuz (Excellence) Package' },
    priceBefore: 3500,
    priceAfter: 2499,
    featured: true,
    summary: {
      ar: 'تجربة تدريبية متكاملة بمقاعد أولوية وإشراف تطبيقي مكثف مع كامل مزايا الشهادات الدولية وبرنامج «توب نقاطي».',
      en: 'Comprehensive priority training experience with intensive practical mentorship, full international certifications, and Top Niqati rewards.',
    },
    perks: [
      {
        ar: 'حصول المشتركة على ٤ شهادات دولية + شهادة معتمدة من المؤسسة العامة للتدريب التقني والمهني (TVTC)',
        en: '4 International Certificates + 1 Official TVTC Accredited Certificate',
      },
      {
        ar: '٥ نقاط ترحيبية في برنامج «توب نقاطي» (قيمة كل نقطة ١٠٠ ريال = ٥٠٠ ريال رصيد للدورات الأخرى)',
        en: '5 Welcome Points in "Top Niqati" loyalty program (100 SAR per point = 500 SAR credit towards future courses)',
      },
      {
        ar: 'فرصة التأهل لبطولة توب بيوتي ٢٠٢٦ مع خصم ٣٥٪ للمؤهلات من رسوم اشتراك البطولة',
        en: 'Qualification pathway to Top Beauty Championship 2026 with a 35% fee discount for qualifiers',
      },
      {
        ar: 'أولوية المقاعد الأمامية والتطبيق العملي المباشر مع المدربات الدوليات',
        en: 'Front-row seating priority & direct hands-on studio mentorship with international faculty',
      },
    ],
  },
  {
    id: 'economy',
    badge: { ar: 'بداية ذكية ومعتمدة', en: 'Smart Accredited Entry' },
    name: { ar: 'الباقة الاقتصادية', en: 'Economy Package' },
    priceBefore: 3000,
    priceAfter: 1999,
    featured: false,
    summary: {
      ar: 'مدخل مثالي ومعتمد لبدء رحلتك المهنية في صناعة الجمال مع الحصول على الشهادات المعتمدة ونقاط «توب نقاطي» الترحيبية.',
      en: 'An accessible, accredited launchpad into the beauty profession including full certifications and Top Niqati welcome rewards.',
    },
    perks: [
      {
        ar: 'حصول المشتركة على ٤ شهادات دولية + شهادة معتمدة من المؤسسة العامة للتدريب التقني والمهني (TVTC)',
        en: '4 International Certificates + 1 Official TVTC Accredited Certificate',
      },
      {
        ar: '٥ نقاط ترحيبية في برنامج «توب نقاطي» (قيمة كل نقطة ١٠٠ ريال = ٥٠٠ ريال رصيد للدورات الأخرى)',
        en: '5 Welcome Points in "Top Niqati" loyalty program (100 SAR per point = 500 SAR credit)',
      },
      {
        ar: 'فرصة التأهل لبطولة توب بيوتي ٢٠٢٦ (خصم ٣٥٪ للمؤهلات، أو خصم ١٥٪ لغير المؤهلات)',
        en: 'Eligibility for Top Beauty Championship 2026 (35% off if qualified, or 15% off for non-qualifying trainees)',
      },
      {
        ar: 'حضور البرنامج التدريبي والتطبيق العملي المعتمد في القاعة',
        en: 'Full access to accredited classroom & practical studio training sessions',
      },
    ],
  },
]

export const CHAMPIONSHIP_2026 = {
  eyebrow: { ar: 'بطولة توب بيوتي ٢٠٢٦ وبرنامج توب نقاطي', en: 'Top Beauty Championship 2026 & Top Niqati' },
  title: {
    before: { ar: 'من قاعة التدريب إلى ', en: 'From the training studio to ' },
    accent: { ar: 'منصات التتويج العالمية', en: 'international championship stages' },
    after: { ar: ' في أوروبا وآسيا', en: ' across Europe & Asia.' },
  } satisfies SplitHeadline,
  baseSubscriberFee: 5000,
  qualifiedDiscountPercent: 35,
  qualifiedSubscriberFee: 3250,
  nonQualifiedDiscountPercent: 15,
  nonQualifiedSubscriberFee: 4250,
  externalNonSubscriberFee: 7500,
  niqatiPointsCount: 5,
  niqatiPointValueSAR: 100,
  rulesSummary: [
    {
      label: { ar: 'رسوم البطولة للمشتركات بالبرنامج (قبل الخصم)', en: 'Base Championship Fee (Program Subscribers)' },
      value: { ar: '5,000 ر.س', en: '5,000 SAR' },
      note: { ar: 'خاص بمشتركات برامج ودورات توب بيوتي', en: 'Exclusive base rate for enrolled trainees' },
    },
    {
      label: { ar: 'للمشتركات المؤهلات للبطولة (خصم ٣٥٪)', en: 'Qualified Program Trainees (35% Off)' },
      value: { ar: '3,250 ر.س', en: '3,250 SAR' },
      note: { ar: 'خصم ٣٥٪ فوري من رسوم الاشتراك في البطولة', en: '35% scholarship off the 5,000 SAR championship fee' },
    },
    {
      label: { ar: 'للمشتركات غير المؤهلات الراغبات بالمنافسة (خصم ١٥٪)', en: 'Non-Qualifying Trainees (15% Off)' },
      value: { ar: '4,250 ر.س', en: '4,250 SAR' },
      note: { ar: 'إمكانية دخول منافسة البطولة بخصم ١٥٪', en: 'Open entry to compete with a 15% trainee discount' },
    },
    {
      label: { ar: 'لغير المشتركات في الدورات التدريبية', en: 'External Non-Subscribers Entry' },
      value: { ar: '7,500 ر.س', en: '7,500 SAR' },
      note: { ar: 'متاح للممارسات من خارج الدورات للمنافسة مباشرة في البطولة', en: 'Direct championship entry for external practitioners' },
    },
  ],
  prizes: [
    {
      rank: '01',
      title: { ar: 'المركز الأول', en: 'First Place Champion' },
      reward: { ar: 'درع البطولة + سيارة فاخرة', en: 'Championship Shield + Brand New Car' },
      extra: {
        ar: 'رحلة شاملة جميع التكاليف للمشاركة في أحد برامج شركاء توب بيوتي في أوروبا وآسيا لتمثيل الأكاديمية',
        en: 'All-expenses-paid trip to join a Top Beauty partner program in Europe or Asia representing the Academy',
      },
    },
    {
      rank: '02',
      title: { ar: 'المركز الثاني', en: 'Second Place Winner' },
      reward: { ar: 'درع المركز الثاني + جائزة مالية قيّمة', en: '2nd Place Shield + Cash Prize' },
      extra: {
        ar: 'رحلة شاملة جميع التكاليف للمشاركة في أحد برامج شركاء توب بيوتي في أوروبا وآسيا لتمثيل الأكاديمية',
        en: 'All-expenses-paid trip to join a Top Beauty partner program in Europe or Asia representing the Academy',
      },
    },
    {
      rank: '03',
      title: { ar: 'المركز الثالث', en: 'Third Place Winner' },
      reward: { ar: 'درع المركز الثالث + جائزة مالية قيّمة', en: '3rd Place Shield + Cash Prize' },
      extra: {
        ar: 'رحلة شاملة جميع التكاليف للمشاركة في أحد برامج شركاء توب بيوتي في أوروبا وآسيا لتمثيل الأكاديمية',
        en: 'All-expenses-paid trip to join a Top Beauty partner program in Europe or Asia representing the Academy',
      },
    },
    {
      rank: 'ALL',
      title: { ar: 'باقي المنافسات في البطولة', en: 'All Championship Finalists' },
      reward: { ar: 'ميداليات ذهبية + جهاز جوال', en: 'Gold Medals + Smartphone' },
      extra: {
        ar: 'تكريم رسمي على مسرح البطولة وتوثيق إعلامي لمشاركتهن المهنية',
        en: 'Official stage recognition & media spotlight among beauty leaders',
      },
    },
  ],
}

export const PROGRAM_2027_ROADMAP = {
  eyebrow: { ar: 'رؤية التوسع الأكاديمي · برنامج ٢٠٢٧', en: 'Academic Expansion · 2027 Program' },
  title: {
    ar: 'مسارات الدبلوم والدورات المكثفة لعام ٢٠٢٧',
    en: '2027 Intensive Courses & Accredited Diploma Tracks',
  },
  accreditationNote: {
    ar: 'شهادات معتمدة بالتعاون مع برامج وزارة الثقافة والمؤسسة العامة للتدريب التقني والمهني (TVTC) + شهادات دولية.',
    en: 'Accredited certificates in collaboration with Ministry of Culture programs, TVTC, and international awarding bodies.',
  },
  tracks: [
    {
      duration: { ar: '٣ أيام', en: '3 Days' },
      title: { ar: 'دورات قصيرة مكثفة', en: 'Short Intensive Courses' },
      detail: { ar: 'بواقع ١٢ دورة تخصصية شهرياً طوال العام', en: '12 specialized courses held every month' },
    },
    {
      duration: { ar: '٣ شهور', en: '3 Months' },
      title: { ar: 'دبلوم تأسيسي تطبيقي', en: 'Foundation Practical Diploma' },
      detail: { ar: 'تأهيل مهني متكامل للانطلاق في سوق العمل', en: 'Structured hands-on career preparation' },
    },
    {
      duration: { ar: '٦ شهور', en: '6 Months' },
      title: { ar: 'دبلوم احترافي متقدم', en: 'Advanced Professional Diploma' },
      detail: { ar: 'تعمق علمي وتطبيقي مع مشاريع تخرج عملية', en: 'In-depth clinical & artistic mastery' },
    },
    {
      duration: { ar: '١٢ شهراً', en: '12 Months' },
      title: { ar: 'دبلوم الزمالة الشامل', en: 'Comprehensive 1-Year Diploma' },
      detail: { ar: 'أعلى درجات التأهيل المهني والدولي الشامل', en: 'Complete flagship vocational & international mastery' },
    },
  ],
}

export const PRIVATE_SALON_COURSES = {
  title: { ar: 'برنامج الدورات الخاصة للصالونات والمشاغل', en: 'Private On-Site Courses for Leading Salons' },
  description: {
    ar: 'لدينا برنامج الدورات الخاصة الذي يتم التنسيق فيه مع كبار الصالونات والمشاغل والمهتمين بالبرنامج، وإرسال فريق مدربين وخبراء دوليين لتقديم الدورات بشكل خاص وحصري لدى مقر العميل.',
    en: 'We coordinate bespoke private training programs with premier salons, beauty centers, and private clients—dispatching an elite team of international trainers and experts directly to your venue.',
  },
}

export const ACADEMY_COURSES: CourseItem[] = [
  {
    id: 'pro-makeup-diploma',
    trackId: 'makeup',
    badgeNumber: '01',
    title: {
      ar: 'برنامج احتراف المكياج السينمائي والعرائسي المعتمد',
      en: 'Accredited Bridal & Pro Makeup Artistry Program',
    },
    subtitle: {
      ar: 'من أبجديات الجمال وتأسيس البشرة حتى إتقان إطلالات العرائس والسهرات بلمستك الخاصة.',
      en: 'From complexion fundamentals to signature bridal and editorial glamour.',
    },
    duration: { ar: 'باقة تدريبية متكاملة', en: 'Comprehensive Intensive' },
    hours: 45,
    mode: { ar: 'حضوري وعملي ١٠٠٪', en: 'In-Person Hands-On' },
    location: { ar: 'الرياض', en: 'Riyadh' },
    level: { ar: 'مبتدئ إلى محترف', en: 'Beginner to Pro' },
    price: 2499,
    originalPrice: 3500,
    accredited: true,
    featured: true,
    image: '/images/academy-makeup.jpg',
    modules: [
      { ar: 'تحليل البشرة ودمج الفاونديشن والكونتور الاحترافي دون تكتل', en: 'Undertones, seamless foundation & sculpting' },
      { ar: 'رسم العيون العصرية والكلاسيكية وتطبيق الرموش بدقة', en: 'Modern & classic eye artistry and lash customization' },
      { ar: 'بناء الثقة المهنية واستقبال العميلات + ٤ شهادات دولية وشهادة TVTC', en: 'Client readiness + 4 international certificates & TVTC cert' },
    ],
    whoIsItFor: {
      ar: 'لكل طموحة تود احتراف المكياج من الصفر أو صقل موهبتها بشهادات معتمدة.',
      en: 'Aspiring makeup artists and practitioners seeking accredited mastery.',
    },
  },
  {
    id: 'skincare-mansoura-masterclass',
    trackId: 'skincare',
    badgeNumber: '03',
    title: {
      ar: 'البروتوكولات المتقدمة للعناية بالبشرة وعلاج التصبغات والنضارة',
      en: 'Advanced Clinical Skincare, Pigmentation & Radiance Protocols',
    },
    subtitle: {
      ar: 'بإشراف الخبيرة الدولية أ. منصورة بن سلطانة — علم البشرة الدقيق وتطبيقات Hydrafacial وMesotherapy وMicroneedling.',
      en: 'Led by International Expert Mansoura Ben Soltana—mastering Hydrafacial, Mesotherapy, and Microneedling.',
    },
    duration: { ar: 'مكثف تطبيقي معتمد', en: 'Accredited Clinical Intensive' },
    hours: 40,
    mode: { ar: 'تدريب عملي مباشر', en: 'Supervised Studio Practice' },
    location: { ar: 'الرياض', en: 'Riyadh' },
    level: { ar: 'جميع المستويات', en: 'All Levels' },
    price: 2499,
    originalPrice: 3500,
    accredited: true,
    featured: true,
    image: '/images/academy-skincare.jpg',
    modules: [
      { ar: 'التشخيص العميق لأنواع البشرة وبروتوكولات علاج التصبغات والنضارة', en: 'In-depth skin diagnostics, pigmentation & glow protocols' },
      { ar: 'التطبيق العملي لتقنيات Hydrafacial وMesotherapy وMicroneedling', en: 'Hands-on Hydrafacial, Mesotherapy & Microneedling sessions' },
      { ar: '٤ شهادات دولية + شهادة TVTC + ٥ نقاط ترحيبية في «توب نقاطي»', en: '4 International certs + TVTC cert + 5 Top Niqati welcome points' },
    ],
    whoIsItFor: {
      ar: 'لأخصائيات البشرة والراغبات في دخول عالم العناية السريرية بالبشرة بثقة وعلم.',
      en: 'Skincare specialists and newcomers seeking rigorous clinical aesthetics training.',
    },
  },
  {
    id: 'hair-international-masterclass',
    trackId: 'hair',
    badgeNumber: '02',
    title: {
      ar: 'ماستركلاس تصفيف الشعر والتسريحات الإبداعية الحديثة',
      en: 'Modern Hair Styling & Bridal Updos Masterclass',
    },
    subtitle: {
      ar: 'تعلّمي أحدث تقنيات التصفيف والتسريحات العالمية وطبّقيها بيدك مع نخبة مدربي الشعر الدوليين.',
      en: 'Master contemporary styling and bridal architecture hands-on with international hair educators.',
    },
    duration: { ar: 'ماستركلاس تطبيقي', en: 'Practical Masterclass' },
    hours: 35,
    mode: { ar: 'عرض حي + تطبيق عملي', en: 'Live Stage + Studio Lab' },
    location: { ar: 'الرياض', en: 'Riyadh' },
    level: { ar: 'متوسط / متقدم', en: 'Intermediate / Pro' },
    price: 1999,
    originalPrice: 3000,
    accredited: true,
    featured: true,
    image: '/images/academy-hair-masterclass.jpg',
    modules: [
      { ar: 'هندسة الحجم والتموجات الانسيابية وتسريحات المناسبات الفاخرة', en: 'Volume architecture, effortless waves & haute bridal updos' },
      { ar: 'أسرار ثبات التسريحات في الأجواء الخليجية دون إثقال الشعر', en: 'Long-lasting hold techniques suited for GCC climates' },
      { ar: 'شهادة معتمدة TVTC + ٤ شهادات دولية + أهلية بطولة ٢٠٢٦', en: 'TVTC cert + 4 international certs + 2026 Championship pathway' },
    ],
    whoIsItFor: {
      ar: 'لمصففات الشعر وفرق الصالونات الطامحات للوصول إلى المستوى العالمي.',
      en: 'Hairstylists and salon professionals elevating their creative craft.',
    },
  },
  {
    id: 'non-surgical-rejuvenation',
    trackId: 'non-surgical',
    badgeNumber: '04',
    title: {
      ar: 'تقنيات التجميل غير الجراحي وشد البشرة والمكياج الدائم',
      en: 'Non-Surgical Facial Rejuvenation & Precision PMU Techniques',
    },
    subtitle: {
      ar: 'تقنيات Monopolar RF وخيوط الكولاجين والذهب وفنون تحديد الملامح بأعلى معايير الأمان.',
      en: 'Monopolar RF, Collagen & Gold Threads, and precision permanent makeup standards.',
    },
    duration: { ar: 'برنامج تخصصي دقيق', en: 'Specialized Precision Track' },
    hours: 36,
    mode: { ar: 'حضوري وتطبيقي معتمد', en: 'Accredited Practical Track' },
    location: { ar: 'الرياض', en: 'Riyadh' },
    level: { ar: 'تخصصي / ممارسات', en: 'Practitioners & Specialists' },
    price: 2499,
    originalPrice: 3500,
    accredited: true,
    image: '/images/clinical-brand-tech.jpg',
    modules: [
      { ar: 'تقنيات شد البشرة غير الجراحي ومكافحة علامات التقدم في السن (Monopolar RF & Threads)', en: 'Non-surgical skin tightening & anti-aging (Monopolar RF, Collagen & Gold Threads)' },
      { ar: 'معايير الدقة والأمان في Microblading وMicroshading وتوريد وتحديد الشفاه', en: 'Precision safety protocols in Microblading, Microshading & Lip Contouring' },
      { ar: 'بروتوكولات الاستشارة المهنية ومتابعة العميلة قبل وبعد الجلسة', en: 'Client assessment, safety screening & post-care excellence' },
    ],
    whoIsItFor: {
      ar: 'للمختصات والممارسات الباحثات عن أحدث التقنيات غير الجراحية الآمنة.',
      en: 'Beauty practitioners advancing into safe non-surgical aesthetic technologies.',
    },
  },
]

/* ============================================================================
 * 4. INSTRUCTORS & MANSOURA BEN SOLTANA FULL DOSSIER (COPYWRITER + CERTS)
 * ========================================================================== */
export const TRAINERS_COPY = {
  eyebrow: { ar: 'مدرباتك', en: 'Your trainers' },
  headline: {
    before: { ar: 'تعلّمي من نساء مشوا الدرب قبلك، ', en: 'Learn from women who walked the road before you—' },
    accent: { ar: 'ونوّروا لك الطريق', en: 'and lit the way forward.' },
    after: { ar: '', en: '' },
  } satisfies SplitHeadline,
}

export const ACADEMY_TRAINERS: TrainerItem[] = [
  {
    id: 'mansoura-ben-soltana',
    featuredLead: true,
    name: { ar: 'أ. منصورة بن سلطانة', en: 'Mansoura Ben Soltana' },
    role: {
      ar: 'خبيرة ومدربة دولية في العناية بالبشرة والتجميل غير الجراحي (خبرة تتجاوز 25 عاماً)',
      en: 'International Expert & Trainer in Skincare and Non-Surgical Aesthetics (25+ Years of Experience)',
    },
    trackId: 'skincare',
    trackLabel: { ar: 'العناية بالبشرة — التجميل غير الجراحي', en: 'Skincare — Non-Surgical Aesthetics' },
    specialtiesLine: {
      ar: 'العناية بالبشرة — التجميل غير الجراحي',
      en: 'Skincare — Non-Surgical Aesthetics',
    },
    origin: {
      ar: 'تونس · مصر · فرنسا · بريطانيا · اليابان · الخليج',
      en: 'Tunisia · Egypt · France · UK · Japan · GCC',
    },
    experience: { ar: '+25 عاماً من الخبرة الدولية', en: '25+ Years International Mastery' },
    personalQuote: {
      ar: '«أول وصية أوصي فيها كل متدربة جديدة: صدّقي شغفك، ولا تستعجلين حصاد تعبك.. الجودة والاحترافية خط أحمر ما فيه تهاون، وكل خطوة صادقة بتوصلك.»',
      en: '“The first piece of advice I give every new trainee: trust your passion, and never rush the harvest of your hard work—quality and professionalism are non-negotiable, and every honest step will take you forward.”',
    },
    teaserBio: {
      ar: 'أكثر من 25 عاماً صنعت فيها الأستاذة منصورة بن سلطانة بصمة استثنائية في عالم البشرة والتجميل غير الجراحي؛ رحلة انطلقت من تونس وعبرت باريس، لندن، اليابان، والشرق الأوسط. بصفتها مدربة دولية معتمدة من جامعة ليدز البريطانية ورئيسة لجان تحكيم دولية، تنقل لك خلاصة خبرة النخبة وأسرار الاحتراف الحقيقي.',
      en: 'With over 25 years of shaping excellence in skincare and non-surgical aesthetics, Mansoura Ben Soltana’s journey spans Tunisia, Paris, London, Japan, and the Middle East. Certified by the University of Leeds (UK) and trusted as an international jury president, she brings elite global mastery straight to your hands.',
    },
    bio: {
      ar: 'تُعد الأستاذة منصورة بن سلطانة واحدة من أبرز القامات العربية في عالم العناية بالبشرة والتجميل غير الجراحي، بمسيرة مهنية وعلمية تمتد لأكثر من 25 عاماً انطلقت من تونس لتعبر إلى مصر، فرنسا، بريطانيا، سويسرا، بلجيكا، اليابان، تركيا، الأردن، ليبيا، والمملكة العربية السعودية. طوال رحلتها، آمنت بأن الجمال علمٌ وأمانة قبل أن يكون مهارة، ما جعلها مقصداً للنخبة والشخصيات الدبلوماسية والفنية، ومرجعاً تدريبياً تخرّجت على يده مئات المتدربات في العالم العربي.',
      en: 'Mansoura Ben Soltana is a distinguished Arab pioneer in skincare and non-surgical aesthetics, bringing over 25 years of international expertise spanning Tunisia, Egypt, France, the UK, Switzerland, Belgium, Japan, Turkey, Jordan, Libya, and Saudi Arabia. Guided by the belief that beauty is rooted in science, integrity, and uncompromising quality, she has served an elite clientele including diplomats, public figures, and celebrities, while mentoring hundreds of aspiring beauty professionals across the Arab world.',
    },
    credentialsSummary: {
      ar: 'مدربة دولية معتمدة من جامعة ليدز (بريطانيا)، والجامعة الأمريكية للدراسات الاحترافية (A.U.P.S)، واللجنة النقابية للخدمات التجميلية والصحية في مصر.',
      en: 'International Trainer certified by the University of Leeds (UK), American University of Professional Studies (A.U.P.S), and the Syndicate Committee for Beauty and Health Services in Egypt.',
    },
    highlights: [
      {
        ar: 'مدربة دولية معتمدة من جامعة ليدز في بريطانيا (University of Leeds).',
        en: 'International Trainer certified by the University of Leeds, United Kingdom.',
      },
      {
        ar: 'حاصلة على اعتماد الجامعة الأمريكية للدراسات الاحترافية (A.U.P.S) والجامعة الأمريكية الحديثة في تقنيات العناية المتقدمة.',
        en: 'Certified by the American University of Professional Studies (A.U.P.S) & Modern American University in advanced aesthetics.',
      },
      {
        ar: 'مدربة معتمدة وعضو اللجنة النقابية المهنية للعاملين بالمهن التجميلية والخدمات الصحية في مصر.',
        en: 'Certified Trainer & Committee Member of the Professional Syndicate for Cosmetic Professions and Health Services in Egypt.',
      },
      {
        ar: 'عضو منتدى خبراء بلا حدود (Experts Without Borders).',
        en: 'Member of the Experts Without Borders Forum.',
      },
      {
        ar: 'رئيسة لجان تحكيم في كبرى البطولات والمسابقات الدولية للتجميل، ومشاركة في معارض عالمية في باريس واليابان وتركيا.',
        en: 'President of the Jury at major international beauty championships, with active participation across Paris, Japan, and Turkey.',
      },
      {
        ar: 'خبرة قيادية في إدارة كبرى مراكز السبا والنوادي الصحية (رئاسة Green Spa في Gold’s Gym Elite بالإسكندرية) والتدريب تحت رعاية مؤسسة الملكة رانيا في الأردن.',
        en: 'Executive leadership heading Green Spa at Gold’s Gym Elite (Alexandria) and training under the patronage of the Queen Rania Foundation in Jordan.',
      },
    ],
    clinicalSpecialties: [
      {
        ar: 'بروتوكولات العناية المتقدمة بالبشرة وعلاج التصبغات والنضارة (Hydrafacial, Mesotherapy, Microneedling).',
        en: 'Advanced clinical skincare, pigmentation correction, and radiance protocols (Hydrafacial, Mesotherapy, Microneedling).',
      },
      {
        ar: 'تقنيات التجميل غير الجراحي وشد البشرة ومكافحة علامات التقدم في السن (Monopolar RF, Collagen & Gold Threads).',
        en: 'Non-surgical facial rejuvenation and anti-aging technologies (Monopolar RF, Collagen & Gold Threads).',
      },
      {
        ar: 'فنون المكياج الدائم وتحديد الملامح بأحدث المعايير العالمية (Microblading, Microshading, Lip Contouring).',
        en: 'Precision permanent makeup artistry (Microblading, Microshading, Lip Contouring).',
      },
    ],
    socials: {
      tiktok: 'https://www.tiktok.com/@mansourabensoltan?_r=1&_t=ZS-9AOOrfdLORl',
      facebook: 'https://www.facebook.com/share/1XotcQZ7JL/',
      instagram: 'https://www.instagram.com/s/aGlnaGxpZ2h0OjE3OTAwNzA4OTc4ODc5OTcy?story_media_id=3364155100836895367_45530018536&cplk=MTFjdGZ0Mjhkb2Zlcw==',
    },
    certificates: [
      {
        title: { ar: 'شهادة مؤتمر زهرة الدولي بالتعاون مع الجامعة الأمريكية الحديثة', en: 'ZAHRA Conference Certificate — Modern American University' },
        issuer: { ar: 'Modern American University · Virginia, USA', en: 'Modern American University · Virginia, USA' },
        year: '2025',
        image: '/images/trainers/mansoura/cert-mau-zahra.jpg',
      },
      {
        title: { ar: 'دبلوم الجلدية التجميلية والعناية الاحترافية بالبشرة', en: 'Professional Cosmetic Dermatology Diploma — SkinCare' },
        issuer: { ar: 'ZmedCoach Training', en: 'ZmedCoach Training' },
        year: '2025',
        image: '/images/trainers/mansoura/cert-dermatology-diploma.jpg',
      },
      {
        title: { ar: 'شهادة مؤتمر ICON الدولي (النسخة الخامسة)', en: 'ICON 5th Edition International Conference Certificate' },
        issuer: { ar: 'اللجنة النقابية المهنية للمهن التجميلية والخدمات الصحية', en: 'Professional Syndicate Committee for Cosmetic Professions' },
        year: '2026',
        image: '/images/trainers/mansoura/cert-icon5-syndicate.jpg',
      },
      {
        title: { ar: 'شهادة مركز قياس المهارات المعتمد Bella Venus — مؤتمر ICON 5', en: 'Bella Venus Main Skills Measurement Center Certificate' },
        issuer: { ar: 'Bella Venus Academy & Professional Syndicate', en: 'Bella Venus Academy & Professional Syndicate' },
        year: '2026',
        image: '/images/trainers/mansoura/cert-bella-venus.jpg',
      },
      {
        title: { ar: 'شهادة اعتماد اللجنة النقابية المهنية — مؤتمر زهرة الأول', en: 'Professional Syndicate Accreditation — Zahra 1st Edition' },
        issuer: { ar: 'جمهورية مصر العربية · اللجنة النقابية المهنية', en: 'Egypt · Professional Syndicate Committee' },
        year: '2025',
        image: '/images/trainers/mansoura/cert-zahra-syndicate.jpg',
      },
      {
        title: { ar: 'شهادة تقدير الأداء المتميز — إدارة Green Spa', en: 'Appreciation Certificate — Green Spa Leadership' },
        issuer: { ar: 'Gold’s Gym · Green Spa Department', en: 'Gold’s Gym · Green Spa Department' },
        year: '2018',
        image: '/images/trainers/mansoura/cert-golds-gym-appreciation.jpg',
      },
      {
        title: { ar: 'شهادة خبرة استشارية لإدارة قسم السبا والنادي الصحي', en: 'Executive Spa Consultant Reference Certificate' },
        issuer: { ar: 'Gold’s Gym Elite · San Stefano Alexandria', en: 'Gold’s Gym Elite · San Stefano Alexandria' },
        year: '2019',
        image: '/images/trainers/mansoura/cert-golds-gym-consultant.jpg',
      },
      {
        title: { ar: 'الأرشيف الدولي للشهادات والبطولات (أوروبا، أمريكا، العالم العربي)', en: 'International Diplomas & Championships Archive (1993–2018)' },
        issuer: { ar: 'ألمانيا · سويسرا · بلجيكا · أمريكا · بريطانيا · Wella · Kryolan', en: 'Germany · Switzerland · Belgium · USA · UK · Wella · Kryolan' },
        year: '1993–2018',
        image: '/images/trainers/mansoura/cert-international-archive.jpg',
      },
      {
        title: { ar: 'تصديق وزارة الشؤون الخارجية التونسية والسفارة المصرية', en: 'Ministry of Foreign Affairs & Embassy Official Attestation' },
        issuer: { ar: 'توثيق رسمي للسجل المهني والشهادات الدولية', en: 'Official Consular & Ministry Legalization' },
        year: '2019',
        image: '/images/trainers/mansoura/cert-ministry-attestation.jpg',
      },
    ],
    image: '/images/trainers/mansoura-portrait.jpg',
  },
  {
    id: 'dr-reem-alabdullah',
    name: { ar: 'د. ريم العبد الله', en: 'Dr. Reem Al-Abdullah' },
    role: {
      ar: 'استشارية الأمراض الجلدية والليزر',
      en: 'Consultant in Dermatology and Laser',
    },
    trackId: 'non-surgical',
    trackLabel: { ar: 'الأمراض الجلدية والليزر', en: 'Dermatology & Laser' },
    specialtiesLine: {
      ar: 'العناية بالبشرة — التجميل غير الجراحي والليزر',
      en: 'Clinical Skincare — Non-Surgical Aesthetics & Laser',
    },
    origin: { ar: 'المملكة العربية السعودية · الرياض', en: 'Riyadh, Saudi Arabia' },
    experience: { ar: '+14 عاماً في الطب التجميلي', en: '14+ Years Clinical Dermatology' },
    personalQuote: {
      ar: '«أجمل لحظة تمرّ علي في القاعة هي اللحظة اللي أشوف فيها المتدربة تكتشف قوتها وتؤمن بنفسها قدام عيني.»',
      en: '“The moment I cherish most in teaching is watching a student discover her own strength and believe in herself right before my eyes.”',
    },
    teaserBio: {
      ar: 'استشارية متخصصة في علوم الجلدية وتطبيقات الليزر الآمنة، تجمع بين الدقة الطبية والتوجيه العملي القريب من المتدربات.',
      en: 'Consultant dermatologist bridging evidence-based laser science with warm, empowering practical mentorship.',
    },
    bio: {
      ar: 'تشرف د. ريم العبد الله على المسارات العلمية للتجميل غير الجراحي وسلامة الليزر، مع التركيز على تمكين المتدربات من فهم تشريح البشرة وأخلاقيات الممارسة الآمنة.',
      en: 'Dr. Reem Al-Abdullah leads medical safety and laser modules, empowering trainees with deep anatomical insight and ethical aesthetic standards.',
    },
    highlights: [
      { ar: 'بروتوكولات السلامة الطبية في تقنيات الليزر والتجميل غير الجراحي', en: 'Medical safety protocols in laser & non-surgical procedures' },
      { ar: 'تشخيص التصبغات وحالات البشرة الخليجية بدقة علمية', en: 'Evidence-based pigmentation diagnostics for Gulf skin types' },
    ],
    image: '/images/clinical-doctor.jpg',
  },
  {
    id: 'amani-khaled-qamar',
    name: { ar: 'أ. أماني خالد (قمر)', en: 'Amani Khaled (Qamar)' },
    role: {
      ar: 'خبيرة ومدربة معتمدة في فنون المكياج الاحترافي وإطلالات العرائس',
      en: 'Certified Pro Makeup Artist & Bridal Beauty Educator',
    },
    trackId: 'makeup',
    trackLabel: { ar: 'المكياج الاحترافي', en: 'Pro Makeup Artistry' },
    specialtiesLine: { ar: 'المكياج السينمائي — مكياج العرائس والسهرات', en: 'Bridal Glamour — Editorial Makeup' },
    origin: { ar: 'الرياض · الخليج العربي', en: 'Riyadh · GCC' },
    experience: { ar: 'مدربة معتمدة في برنامج توب بيوتي', en: 'Featured Top Beauty Program Trainer' },
    personalQuote: {
      ar: '«المكياج الحقيقي ما يغيّر ملامحك، بل يبرز حضورك ويخلّي كل عميلة تشوف أجمل نسخة من نفسها.»',
      en: '“True makeup artistry never masks who you are—it illuminates presence so every client sees her most radiant self.”',
    },
    teaserBio: {
      ar: 'من نجمات التدريب في برنامج توب بيوتي، متخصصة في صقل مهارات المتدربات في الدمج الاحترافي وإطلالات العرائس الفاخرة.',
      en: 'A featured educator in Top Beauty’s active program, specializing in seamless blending and luxury bridal looks.',
    },
    bio: {
      ar: 'تقدم أ. أماني خالد (قمر) تدريباً عملياً مكثفاً يأخذ بيد المتدربة من أساسيات تهيئة البشرة وتصحيح الملامح إلى تنفيذ إطلالات العرائس والسهرات بثبات وأناقة.',
      en: 'Amani Khaled (Qamar) delivers hands-on makeup studio mentorship covering skin prep, sculpting, and high-longevity bridal artistry.',
    },
    highlights: [
      { ar: 'إطلالات العرائس الخليجية والعصرية بلمسة متفرّدة', en: 'Signature Khaleeji & modern bridal makeup execution' },
      { ar: 'تدريب عملي فردي لكل متدربة داخل القاعة', en: 'One-on-one practical brush & blending coaching' },
    ],
    image: '/images/noir-brand-portrait.jpg',
  },
  {
    id: 'tokhir-hatamov',
    name: { ar: 'توكسير هاتاموف', en: 'Tokhir Hatamov' },
    role: {
      ar: 'خبير ومدرب دولي في تصفيف الشعر والتسريحات الإبداعية',
      en: 'International Master Hairstylist & Creative Educator',
    },
    trackId: 'hair',
    trackLabel: { ar: 'تصفيف الشعر الدولي', en: 'International Hair Styling' },
    specialtiesLine: { ar: 'تصفيف الشعر — هندسة التسريحات الفاخرة', en: 'Hair Styling — Haute Updo Architecture' },
    origin: { ar: 'دبي · الرياض · آسيا الوسطى', en: 'Dubai · Riyadh · International' },
    experience: { ar: 'نجم الماستركلاس الدولي في توب بيوتي', en: 'International Masterclass Headliner' },
    personalQuote: {
      ar: '«عندما تفهمين توازن الشعر وحركته الطبيعية، تتحول كل تسريحة بين يديك إلى قطعة فنية متقنة.»',
      en: '“When you understand balance and natural movement, every hairstyle in your hands becomes effortless sculpture.”',
    },
    teaserBio: {
      ar: 'خبير دولي قاد محطات تدريبية بارزة مع توب بيوتي في دبي والرياض، ينقل للمتدربات أحدث تقنيات التسريحات العالمية.',
      en: 'International master stylist behind acclaimed Top Beauty masterclasses in Dubai and Riyadh.',
    },
    bio: {
      ar: 'يشتهر الخبير الدولي توكسير هاتاموف بأسلوبه الهندسي الحديث في بناء التسريحات الفاخرة وتدريب مصففات الشعر على السرعة والدقة والثبات العالي.',
      en: 'Renowned for modern architectural hairstyling, Tokhir Hatamov trains stylists in precision structure, speed, and lasting elegance.',
    },
    highlights: [
      { ar: 'تقديم ماستركلاس دبي والرياض ضمن محطات توب بيوتي الدولية', en: 'Headlined Top Beauty international masterclasses in Dubai & Riyadh' },
      { ar: 'أحدث تقنيات تسريحات العرائس والمسرح العالمي', en: 'Contemporary bridal & stage hairstyling mastery' },
    ],
    image: '/images/event-dubai.jpg',
  },
  {
    id: 'rera-beauty',
    name: { ar: 'أ. ريرا', en: 'Rera' },
    role: {
      ar: 'خبيرة ومدربة معتمدة في فنون التجميل والعناية المتكاملة',
      en: 'Certified Beauty & Aesthetic Artistry Trainer',
    },
    trackId: 'makeup',
    trackLabel: { ar: 'التجميل والعناية', en: 'Beauty & Artistry' },
    specialtiesLine: { ar: 'فنون التجميل — الإطلالات العصرية', en: 'Modern Beauty — Signature Looks' },
    origin: { ar: 'الرياض · العالم العربي', en: 'Riyadh · Arab World' },
    experience: { ar: 'مدربة في البرنامج الحالي لتوب بيوتي', en: 'Current Top Beauty Program Faculty' },
    personalQuote: {
      ar: '«كل لمسة تتعلمينها بشغف وتطبيق صحيح تختصر عليك سنين من التجربة وتمنحك بصمتك الخاصة.»',
      en: '“Every technique learned with passion and proper guidance saves years of trial and shapes your unmistakable touch.”',
    },
    teaserBio: {
      ar: 'ضمن نخبة المدربات في برنامج توب بيوتي الحالي، تركز على التطبيق العملي المتقن وبناء جاهزية المتدربة لسوق العمل.',
      en: 'Part of Top Beauty’s active training faculty, dedicated to hands-on refinement and real-world salon readiness.',
    },
    bio: {
      ar: 'ترافق أ. ريرا المتدربات في ورش العمل التطبيقية لصقل التفاصيل الدقيقة ومواكبة أحدث صيحات الجمال الاحترافي.',
      en: 'Rera mentors trainees through intensive studio workshops focused on modern beauty trends and clean execution.',
    },
    highlights: [
      { ar: 'إشراف تطبيقي مباشر ومواكبة أحدث صيحات الجمال', en: 'Hands-on workshop coaching & contemporary trend mastery' },
      { ar: 'تهيئة المتدربات للمشاركة في المنافسات والبطولات المهنية', en: 'Preparing trainees for professional beauty competitions' },
    ],
    image: '/images/orchid-hero.jpg',
  },
]

export const PREVIOUS_GUEST_TRAINERS: GuestMasterItem[] = [
  {
    id: 'farrukh-shamuratov',
    name: { ar: 'فاروق شاموراتوف', en: 'Farrukh Shamuratov' },
    specialty: { ar: 'خبير ومصفف شعر عالمي', en: 'World-Renowned Master Hairstylist' },
    country: { ar: 'محطات دولية سابقة', en: 'Previous Global Masterclass' },
  },
  {
    id: 'georgiy-kot',
    name: { ar: 'جورج كوت', en: 'Georgiy Kot' },
    specialty: { ar: 'بطل العالم ومؤسس أكاديمية Georgiy Kot لتصفيف الشعر', en: 'World Champion & International Hair Academy Founder' },
    country: { ar: 'محطات دولية سابقة', en: 'Previous Global Masterclass' },
  },
  {
    id: 'nadia-haidara',
    name: { ar: 'نادية حيدرة', en: 'Nadia Haidara' },
    specialty: { ar: 'خبيرة ومدربة دولية في التجميل وتصفيف الشعر', en: 'International Beauty & Bridal Styling Educator' },
    country: { ar: 'محطات دولية سابقة', en: 'Previous Global Masterclass' },
  },
  {
    id: 'jem-malivanov',
    name: { ar: 'جيم ماليفانوف', en: 'Jem Malivanov' },
    specialty: { ar: 'خبير دولي في تقنيات الشعر المتقدمة', en: 'International Hair Techniques Educator' },
    country: { ar: 'محطات دولية سابقة', en: 'Previous Global Masterclass' },
  },
]

/* ============================================================================
 * 5. BLOG POSTS — EXACT COPYWRITER SECTION 5 (TRAINEES + CLIENTS TAB)
 * ========================================================================== */
export const BLOG_COPY = {
  eyebrow: { ar: 'مدونتك المهنية', en: 'Your professional blog' },
  headline: {
    before: { ar: 'كل اللي يشدّ من أزرك في البداية، ', en: 'Everything to steady your first step—' },
    accent: { ar: 'ويكبّر خطوتك', en: 'and help you grow tall' },
    after: { ar: ' في هالمجال', en: ' in your craft.' },
  } satisfies SplitHeadline,
  viewAllLabel: { ar: 'تصفّحي كل المقالات', en: 'View all articles' },
}

export const BLOG_POSTS: BlogPostItem[] = [
  {
    id: '5-beginner-mistakes-first-year',
    slug: '5-mistakes-beginners-make',
    audience: 'trainees',
    category: 'career',
    categoryLabel: { ar: 'للمتدربات · نصائح مدربة', en: 'For Trainees · Mentor Advice' },
    title: {
      ar: '5 أخطاء تطيح فيها المبتدئات في أول سنة — وكيف تتجاوزينها بذكاء وثقة',
      en: '5 Mistakes Beginners Make in Their First Year—and How to Outsmart Them',
    },
    excerpt: {
      ar: 'بقلم مدربة: خلاصة صريحة لأكثر الهفوات اللي تواجه كل متدربة في بدايتها، وكيف تحولين كل تحدي إلى ثقة راسخة ترفع اسمك.',
      en: 'Written by a trainer: an honest guide to common early-career missteps and how to turn each one into calm professional confidence.',
    },
    readTime: { ar: '٥ دقائق قراءة', en: '5 min read' },
    date: { ar: '٢٠٢٦', en: '2026' },
    author: { ar: 'بقلم مدربة في Top Beauty', en: 'By a Top Beauty Trainer' },
    image: '/images/academy-makeup.jpg',
    paragraphs: [
      {
        ar: 'السنة الأولى في عالم التجميل هي السنة اللي تتشكل فيها هويتك المهنية. كثير من المبتدئات يظنون إن كثرة الأدوات والمنتجات هي سر التميز، بينما السر الحقيقي يبدأ من فهم البشرة أو الشعر وإتقان الأساسيات بيد ثابتة.',
        en: 'Your first year in beauty shapes your professional identity. Many beginners assume owning endless products guarantees excellence, when real mastery starts with understanding fundamentals and steady hands-on technique.',
      },
      {
        ar: 'من أبرز الأخطاء أيضاً استعجال النتائج أو مقارنة بدايتك بمسيرة خبيرة لها عشرات السنين. تذكري دائماً وصية مدرباتنا: الجودة والاحترافية خط أحمر، وكل تدريب عملي صادق يبني لك سمعة تدوم لسنوات.',
        en: 'Another common trap is rushing the journey or comparing your chapter one to someone else’s twentieth year. Stay patient, honor hygiene and quality standards, and let deliberate practice build a trusted name.',
      },
    ],
    keyTakeaways: [
      { ar: 'استثمري في التدريب العملي المعتمد قبل تكديس المنتجات غير الضرورية', en: 'Invest in accredited hands-on training before buying excess kit items' },
      { ar: 'استمعي لعميلتك بعناية ووثّقي أعمالك بإضاءة طبيعية صادقة', en: 'Listen attentively to every client and photograph your work in honest lighting' },
      { ar: 'لا تتوقفي عن التعلم وحضور الماستركلاس لمواكبة أحدث المعايير', en: 'Keep sharpening your craft through workshops and international masterclasses' },
    ],
  },
  {
    id: 'first-course-to-first-client',
    slug: 'first-course-to-first-client',
    audience: 'trainees',
    category: 'career',
    categoryLabel: { ar: 'للمتدربات · انطلاقتك المهنية', en: 'For Trainees · Career Launch' },
    title: {
      ar: 'من أول كورس لأول عميلة: كيف تبدئين مشوارك بقلب قوي؟',
      en: 'From Your First Course to Your First Client: How to Begin with a Brave Heart',
    },
    excerpt: {
      ar: 'الخطوات العملية والنفسية اللي تنقلك من مقاعد التدريب في القاعة إلى استقبال أولى عميلاتك بكل هدوء واحترافية.',
      en: 'Practical and emotional steps that bridge your last day in studio class with welcoming your very first paying client.',
    },
    readTime: { ar: '٤ دقائق قراءة', en: '4 min read' },
    date: { ar: '٢٠٢٦', en: '2026' },
    author: { ar: 'فريق الإرشاد الأكاديمي · Top Beauty', en: 'Top Beauty Academic Mentors' },
    image: '/images/academy-hero-stage.jpg',
    paragraphs: [
      {
        ar: 'الرهبة قبل استقبال أول عميلة شعور طبيعي جداً، بل هو دليل على حرصك وأمانتك المهنية. الفرق الحقيقي يصنعه التحضير المسبق: ترتيب أدواتك، تعقيمها أمام العميلة، وبدء الجلسة باستشارة لطيفة تفهمين فيها تطلعاتها.',
        en: 'Feeling butterflies before your first client is completely natural—it shows how deeply you care. Preparation turns nerves into poise: organize and sanitize your station visibly, and begin with a warm consultation.',
      },
      {
        ar: 'ابدئي ببناء معرض أعمال متقن على نماذج حقيقية خلال فترة الدورة وبعدها مباشرة، واجعلي شهاداتك المعتمدة من TVTC والشهادات الدولية عنواناً لموثوقيتك.',
        en: 'Build a clean portfolio during your supervised studio sessions, and showcase your TVTC and international certifications proudly.',
      },
    ],
    keyTakeaways: [
      { ar: 'جهّزي قائمة تحضير الجلسة والتعقيم قبل الموعد بوقت كافٍ', en: 'Prepare a pre-appointment hygiene and setup checklist' },
      { ar: 'ابدئي بباقة خدمات محددة تتقنينها ١٠٠٪ ثم توسعي تدريجياً', en: 'Launch with a focused menu of services you have mastered 100%' },
    ],
  },
  {
    id: 'day-in-the-life-international-trainer',
    slug: 'day-in-the-life-international-trainer',
    audience: 'trainees',
    category: 'skincare',
    categoryLabel: { ar: 'للمتدربات · وراء الكواليس', en: 'For Trainees · Behind the Scenes' },
    title: {
      ar: 'يوم في حياة مدربة دولية: حكايات وتفاصيل من ورا الكواليس',
      en: 'A Day in the Life of an International Trainer: Stories Behind the Scenes',
    },
    excerpt: {
      ar: 'جولة قريبة خلف كواليس القاعات والمؤتمرات الدولية، من لحظة تجهيز الأدوات صباحاً حتى لحظة فخر التخرج.',
      en: 'Step backstage into international workshops and beauty championships—from early studio prep to graduation pride.',
    },
    readTime: { ar: '٥ دقائق قراءة', en: '5 min read' },
    date: { ar: '٢٠٢٦', en: '2026' },
    author: { ar: 'أ. منصورة بن سلطانة · مدربة دولية', en: 'Mansoura Ben Soltana · International Trainer' },
    image: '/images/academy-skincare.jpg',
    paragraphs: [
      {
        ar: 'يبدأ يوم المدربة قبل دخول أول متدربة للقاعة بساعات؛ نراجع أدق تفاصيل البروتوكولات العلمية، ونتأكد إن كل جهاز وكل أداة جاهزة لتمنح المتدربة تجربة تحاكي أرقى العيادات والمراكز العالمية.',
        en: 'A trainer’s day begins hours before the first student walks in—reviewing protocols and ensuring every station mirrors world-class clinical centers.',
      },
      {
        ar: 'أجمل ما في هذه الرسالة هو رؤية التحول في عيون المتدربات بين اليوم الأول ويوم التقييم النهائي؛ حين تتحول الحيرة إلى مهارة واثقة تفتح لها أبواب الرزق والتميز.',
        en: 'The greatest reward is witnessing the transformation between day one and final assessment—watching hesitation turn into assured, career-ready artistry.',
      },
    ],
    keyTakeaways: [
      { ar: 'الانضباط والالتزام بالتفاصيل الصغيرة هما سر القامات الدولية', en: 'Discipline and respect for small details define global pioneers' },
      { ar: 'الجمال علم وأمانة قبل أن يكون مجرد مهارة يدوية', en: 'Beauty is a science and a trust before it is a manual skill' },
    ],
  },
  {
    id: 'trainee-success-story-from-zero',
    slug: 'trainee-story-started-from-zero',
    audience: 'trainees',
    category: 'hair',
    categoryLabel: { ar: 'للمتدربات · قصص نجاح', en: 'For Trainees · Success Stories' },
    title: {
      ar: 'قصة متدربة: كيف بدأت من الصفر وصارت اسم الكل يثق فيه؟',
      en: 'A Trainee’s Story: How She Started From Zero and Built a Name People Trust',
    },
    excerpt: {
      ar: 'من متدربة تحمل شغفاً كبيراً بلا خبرة سابقة، إلى واحدة من بين 792 خريجة معتمدة بنين أسماءهن بثقة في السوق السعودي.',
      en: 'How an aspiring beginner joined 792+ certified Top Beauty graduates to build a sought-after reputation in Saudi Arabia.',
    },
    readTime: { ar: '٤ دقائق قراءة', en: '4 min read' },
    date: { ar: '٢٠٢٦', en: '2026' },
    author: { ar: 'مجتمع خريجات Top Beauty', en: 'Top Beauty Alumni Community' },
    image: '/images/academy-hair-masterclass.jpg',
    paragraphs: [
      {
        ar: 'دخلت القاعة وفي داخلها سؤال واحد: «هل أقدر فعلاً أبني اسمي من الصفر؟». مع التدريب التطبيقي المتدرج وتوجيه المدربات خطوة بخطوة، بدأت تتقن التقنيات وتفهم سر اللمسة النظيفة المتقنة.',
        en: 'She walked into her first workshop asking one question: “Can I truly start from zero?” Through step-by-step hands-on coaching, uncertainty gave way to clean, repeatable mastery.',
      },
      {
        ar: 'وبفضل حصولها على شهادة TVTC المعتمدة والأربع شهادات الدولية، انطلقت بثقة لاستقبال عميلاتها وبناء شراكات راقية مع صالونات معروفة في الرياض.',
        en: 'Backed by her official TVTC accreditation and four international certificates, she began welcoming loyal clients and collaborating with premier Riyadh salons.',
      },
    ],
    keyTakeaways: [
      { ar: 'البداية الصحيحة تحت إشراف معتمد تختصر سنوات من المحاولة الفردية', en: 'Starting under accredited mentorship saves years of solo trial and error' },
      { ar: 'الالتزام بالمواعيد ونظافة الشغل هما أقوى تسويق يبني سمعتك', en: 'Punctuality, warmth, and immaculate work are your strongest marketing' },
    ],
  },
  {
    id: 'wheatish-skin-saudi-summer',
    slug: 'wheatish-skin-saudi-summer',
    audience: 'clients',
    category: 'skincare',
    categoryLabel: { ar: 'محتوى العميلات · عناية محلية', en: 'For Clients · Local Beauty Care' },
    title: {
      ar: 'البشرة الحنطية في الصيف السعودي: أسرار النضارة والثبات بدون بهتان',
      en: 'Wheatish Skin in the Saudi Summer: Secrets to Lasting Radiance Without Dullness',
    },
    excerpt: {
      ar: 'دليل مخصص للعميلات للعناية بالبشرة الحنطية الخليجية في أجواء الصيف الحارة، واختيار الدرجات والترطيب الذي يبرز دفء وجمال بشرتك.',
      en: 'A dedicated client guide to caring for warm wheatish complexions in Saudi summer heat—preserving glow, hydration, and undertone harmony.',
    },
    readTime: { ar: '٤ دقائق قراءة', en: '4 min read' },
    date: { ar: '٢٠٢٦', en: '2026' },
    author: { ar: 'قسم العناية بالبشرة والمكياج · Top Beauty', en: 'Top Beauty Skincare & Artistry Desk' },
    image: '/images/orchid-spa.jpg',
    paragraphs: [
      {
        ar: 'تتميز البشرة الحنطية في المملكة بجمال دافئ وجاذبية طبيعية، لكن التعرض لحرارة الصيف والتكييف المستمر قد يسبب جفافاً خفياً يجعل البشرة تبدو باهتة أو يجعل المكياج يميل للون الرمادي إذا لم تُختَر الدرجة التحتية (Undertone) بدقة.',
        en: 'Wheatish skin possesses a naturally warm, luminous beauty—yet intense summer heat paired with indoor air conditioning can trigger dehydration and ashy makeup cast if undertones aren’t matched thoughtfully.',
      },
      {
        ar: 'القاعدة الذهبية تبدأ بالترطيب المائي الخفيف، واقي الشمس غير الدهني، واختيار درجات دافئة أو زيتونية متوازنة تندمج مع البشرة الحنطية وتمنحها إشراقة صحية طوال اليوم.',
        en: 'Focus on lightweight water-gel hydration, invisible broad-spectrum SPF, and golden-olive undertones that melt seamlessly into the skin.',
      },
    ],
    keyTakeaways: [
      { ar: 'اعتمدي السيرومات المرطبة الخفيفة قبل واقي الشمس والمكياج الصيفي', en: 'Layer lightweight hydrating serums beneath breathable SPF' },
      { ar: 'تجنبي الدرجات الوردية الباردة جداً واختاري الدرجات الدافئة والزيتونية المتناغمة', en: 'Favor warm golden or olive undertones over overly cool pink shades' },
    ],
  },
]

/* ============================================================================
 * 6. BECOME A PARTNER / شريكات النجاح (EXACT COPYWRITER SECTION 6)
 * ========================================================================== */
export const SUCCESS_PARTNERS_COPY = {
  navLabel: { ar: 'شريكات النجاح', en: 'Become a Partner' },
  eyebrow: { ar: 'شريكات النجاح — Top Beauty', en: 'Top Beauty Partners' },
  headline: {
    before: { ar: 'كوني سبب في بداية حلم، ', en: 'Be the spark behind someone’s dream—' },
    accent: { ar: 'واكسبي مع كل رحلة نجاح', en: 'and earn with every journey' },
    after: { ar: ' تنطلق من طرفك', en: ' that begins through you.' },
  } satisfies SplitHeadline,
  description: {
    ar: 'انضمي لبرنامج شريكات النجاح، وشاركي رابطك الخاص مع كل بنت تدور على بداية صادقة ترفع راسها في عالم الجمال. لك عمولة تقديرية على كل دورة أو خدمة تنحجز عن طريق رابطك، مع تحويل شهري منتظم يبارك جهدك.',
    en: 'Join our partner program and share your personal link with women searching for an honest, empowering start in beauty. Earn a commission on every course or service booked through your link, with steady monthly payouts that honor your support.',
  },
  cardSummary: {
    ar: 'عمولة توصل لين 20% على كل حجز عن طريق رابطك | متابعة فورية للحجوزات | لوحة تحكم خاصة فيك | تحويل بنكي شهري منتظم.',
    en: 'Up to 20% commission on every booking through your link | Real-time booking tracking | Your own partner dashboard | Regular monthly bank transfer payout.',
  },
  features: [
    {
      ar: 'عمولة توصل لين 20% على كل حجز عن طريق رابطك',
      en: 'Up to 20% commission on every booking through your link',
    },
    {
      ar: 'متابعة فورية للحجوزات',
      en: 'Real-time booking tracking',
    },
    {
      ar: 'لوحة تحكم خاصة فيك',
      en: 'Your own partner dashboard',
    },
    {
      ar: 'تحويل بنكي شهري منتظم',
      en: 'Regular monthly bank transfer payout',
    },
  ],
  ctaButton: { ar: 'كوني شريكة نجاح الحين', en: 'Become a Partner' },
}

/* ============================================================================
 * PORTFOLIO PROJECTS (FROM OFFICIAL COMPANY PROFILE)
 * ========================================================================== */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'dubai-tokhir-masterclass',
    number: '01',
    title: {
      ar: 'دورة تدريبية احترافية في دبي — مع الخبير الدولي توكسير هاتاموف',
      en: 'Dubai International Masterclass — Featuring Tokhir Hatamov',
    },
    city: { ar: 'دبي — الإمارات العربية المتحدة', en: 'Dubai — UAE' },
    edition: { ar: 'نسخة دولية متميزة', en: 'International Edition' },
    category: { ar: 'تصفيف الشعر والعروض الحية', en: 'Hair Styling & Live Stage' },
    summary: {
      ar: 'محطة تدريبية دولية جمعت نخبة الممارسات ومتخصصات الشعر في دبي مع عروض تطبيقية حية للخبير الدولي توكسير هاتاموف.',
      en: 'An international masterclass uniting regional hair specialists in Dubai with live stage artistry by Tokhir Hatamov.',
    },
    details: {
      ar: 'ضمن استراتيجية توب بيوتي في استقطاب كبار خبراء التجميل حول العالم، قدمت هذه الفعالية في دبي تجربة تعليمية متكاملة جمعت بين العرض المسرحي المباشر والتطبيق المهني وتسليم الشهادات.',
      en: 'Part of Top Beauty’s mission to host world-class educators, this Dubai showcase blended live stage mastery with hands-on learning and certification.',
    },
    metrics: [
      { label: { ar: 'المدينة', en: 'Location' }, value: 'Dubai' },
      { label: { ar: 'التخصص', en: 'Track' }, value: 'Hair Art' },
      { label: { ar: 'المستوى', en: 'Standard' }, value: 'Global' },
    ],
    highlights: [
      { ar: 'استقطاب الخبير العالمي توكسير هاتاموف في عروض تطبيقية حية', en: 'Live stage artistry led by international stylist Tokhir Hatamov' },
      { ar: 'حضور واسع من خبيرات الصالونات والممارسات في الخليج', en: 'Attended by salon leaders and practitioners from across the GCC' },
    ],
    image: '/images/event-dubai.jpg',
  },
  {
    id: 'riyadh-training-editions-1',
    number: '02',
    title: {
      ar: 'دورات تدريبية تخصصية في الرياض — نسخ متعددة',
      en: 'Riyadh Specialized Training Courses — Multiple Editions',
    },
    city: { ar: 'الرياض — المملكة العربية السعودية', en: 'Riyadh — Saudi Arabia' },
    edition: { ar: 'نسخ متعددة معتمدة', en: 'Multi-Edition Series' },
    category: { ar: 'برامج تدريبية وتأهيل مهني', en: 'Vocational Beauty Training' },
    summary: {
      ar: 'سلسلة دورات تدريبية معتمدة في الرياض جمعت مئات المتدربات مع خبراء دوليين وتطبيق عملي مباشر.',
      en: 'A flagship series of accredited Riyadh training cohorts uniting hundreds of trainees with global specialists.',
    },
    details: {
      ar: 'تُعد دورات الرياض القلب النابض لأكاديمية توب بيوتي، حيث ساهمت في تخريج أكثر من 792 متدربة حاصلة على شهادات الأكاديمية المعتمدة.',
      en: 'Riyadh cohorts form the beating heart of Top Beauty Academy, contributing to over 792 certified graduates.',
    },
    metrics: [
      { label: { ar: 'المقر', en: 'Hub' }, value: 'Riyadh' },
      { label: { ar: 'الاعتماد', en: 'Accredited' }, value: 'TVTC' },
      { label: { ar: 'الخريجات', en: 'Graduates' }, value: '792+' },
    ],
    highlights: [
      { ar: 'تطبيق عملي مباشر بإشراف نخبة المدربات والخبراء الدوليين', en: 'Supervised studio practice led by international mentors' },
      { ar: 'توزيع الشهادات المعتمدة وتوثيق قصص نجاح الخريجات', en: 'Official certification ceremonies celebrating graduate excellence' },
    ],
    image: '/images/event-riyadh-1.jpg',
  },
  {
    id: 'riyadh-training-editions-2',
    number: '03',
    title: {
      ar: 'ملتقيات وورش توب بيوتي التطبيقية في الرياض',
      en: 'Riyadh Hands-On Beauty Workshops & Gatherings',
    },
    city: { ar: 'الرياض — المملكة العربية السعودية', en: 'Riyadh — Saudi Arabia' },
    edition: { ar: 'ورش تطبيقية متقدمة', en: 'Advanced Studio Series' },
    category: { ar: 'المكياج · الشعر · البشرة', en: 'Makeup · Hair · Skincare' },
    summary: {
      ar: 'ورش عمل تفاعلية ربطت بين التدريب المهني الدقيق وبناء العلاقات المهنية مع كبرى علامات الجمال.',
      en: 'Interactive workshops uniting practical skill refinement with leading beauty brands and industry networking.',
    },
    details: {
      ar: 'صُممت هذه النسخ لتمكين المتدربات من تجربة أحدث المستحضرات الاحترافية والتفاعل المباشر مع المدربين الدوليين.',
      en: 'Designed to give trainees hands-on access to professional-grade products alongside international educators.',
    },
    metrics: [
      { label: { ar: 'المدينة', en: 'City' }, value: 'Riyadh' },
      { label: { ar: 'النمط', en: 'Format' }, value: 'Workshop' },
      { label: { ar: 'التقييم', en: 'Satisfaction' }, value: '99%' },
    ],
    highlights: [
      { ar: 'بيئة تعليمية محفزة تجمع المهارة بالإبداع التطبيقي', en: 'Inspiring studio atmosphere uniting technique and artistry' },
      { ar: 'تكريم المتدربات وتأهيل المتميزات للمنافسات المهنية', en: 'Recognizing top performers and preparing championship contenders' },
    ],
    image: '/images/event-riyadh-2.jpg',
  },
  {
    id: 'sbc-riyadh-conference',
    number: '04',
    title: {
      ar: 'مؤتمر SBC في الرياض — التنافس المهني والتفعيل التجاري',
      en: 'SBC Conference in Riyadh — Professional Competition & Brand Activation',
    },
    city: { ar: 'الرياض — المملكة العربية السعودية', en: 'Riyadh — Saudi Arabia' },
    edition: { ar: 'مؤتمر وبطولة كبرى', en: 'Flagship Conference' },
    category: { ar: 'صناعة الفعاليات والبطولات', en: 'Conferences & Championships' },
    summary: {
      ar: 'فعالية جمعت بين التنافس المهني والحضور الجماهيري في تجربة قابلة للرعاية والتفعيل التجاري على مسرح احترافي.',
      en: 'A landmark Riyadh conference uniting professional beauty competition, live audiences, and premier brand sponsorships.',
    },
    details: {
      ar: 'يمثل مؤتمر SBC نموذجاً حياً لقدرة توب بيوتي وتوب إيفنت على جمع المنافسات المهنية والعروض المسرحية والرعايات التجارية الكبرى تحت سقف واحد.',
      en: 'SBC exemplifies Top Beauty & Top Events’ ability to unite live beauty competitions, international jury panels, and brand activations.',
    },
    metrics: [
      { label: { ar: 'الحدث', en: 'Event' }, value: 'SBC KSA' },
      { label: { ar: 'الطابع', en: 'Format' }, value: 'Conference' },
      { label: { ar: 'الرعايات', en: 'Sponsors' }, value: 'Tier-1' },
    ],
    highlights: [
      { ar: 'لجان تحكيم دولية وتكريم الفائزات على المسرح الرئيسي', en: 'International jury panels and main-stage championship awards' },
      { ar: 'مساحات تفعيل تجاري مباشرة لكبرى العلامات الراعية', en: 'High-impact exhibition & activation zones for partner brands' },
    ],
    image: '/images/event-sbc-riyadh.jpg',
  },
]

/* ============================================================================
 * OFFICIAL PARTNERS & SPONSORS (WITH LIGHT-SURFACE LOGOS)
 * ========================================================================== */
export const OFFICIAL_PARTNERS: PartnerItem[] = [
  {
    id: 'dar-alamirat',
    nameAr: 'دار الأميرات',
    nameEn: 'DAR ALAMIRAT',
    role: { ar: 'شريك استراتيجي وراعٍ رسمي', en: 'Strategic Partner & Official Sponsor' },
    description: {
      ar: 'شراكة رائدة في دعم محافل ودورات توب بيوتي وتمكين الممارسات بأحدث مستحضرات التجميل والعناية الأصيلة في المملكة.',
      en: 'A flagship partnership supporting Top Beauty events and empowering practitioners with authentic beauty products across KSA.',
    },
    collaborationAreas: [
      { ar: 'رعاية المؤتمرات والدورات التدريبية الكبرى بالرياض', en: 'Sponsoring major conferences & Riyadh training cohorts' },
      { ar: 'توفير منتجات احترافية لتجارب الأداء والتطبيق العملي', en: 'Supplying professional products for live studio practice' },
    ],
    logo: '/images/partner-dar-alamirat.png',
    logoLight: '/images/partner-dar-alamirat-light.png',
  },
  {
    id: 'wella-professionals',
    nameAr: 'ويلا بروفيشنالز',
    nameEn: 'WELLA PROFESSIONALS',
    role: { ar: 'شريك تقنيات الشعر الاحترافية', en: 'Professional Hair Artistry Partner' },
    description: {
      ar: 'علامة عالمية عريقة رافقت مسيرة توب بيوتي في ورش تصفيف الشعر والماستركلاس التخصصية.',
      en: 'Global hair authority collaborating across Top Beauty hairstyling masterclasses and technical workshops.',
    },
    collaborationAreas: [
      { ar: 'دعم ورش تصفيف الشعر وتقنيات الألوان الحديثة', en: 'Supporting advanced hairstyling & color workshops' },
      { ar: 'تمكين المتدربات من العمل بمعايير الصالونات العالمية', en: 'Equipping trainees with international salon standards' },
    ],
    logo: '/images/partner-wella.png',
    logoLight: '/images/partner-wella.png',
  },
  {
    id: 'keune-haircosmetics',
    nameAr: 'كيون هير كوزمتكس',
    nameEn: 'KEUNE HAIRCOSMETICS',
    role: { ar: 'شريك العناية وتصفيف الشعر الأوروبي', en: 'European Haircare & Styling Partner' },
    description: {
      ar: 'شراكة مهنية تدعم جودة التطبيق العملي في مسارات الشعر وتثري تجربة المتدربات في الفعاليات.',
      en: 'Professional haircare collaboration enriching hands-on studio sessions and live stage demonstrations.',
    },
    collaborationAreas: [
      { ar: 'تجهيز محطات التطبيق العملي بمستحضرات عالية الأداء', en: 'Outfitting studio stations with salon-grade formulas' },
      { ar: 'التواجد والتفعيل التجاري في ملتقيات القطاع', en: 'Brand activation at beauty industry gatherings' },
    ],
    logo: '/images/partner-keune.png',
    logoLight: '/images/partner-keune-light.png',
  },
  {
    id: 'house-of-beauty',
    nameAr: 'هاوس أوف بيوتي',
    nameEn: 'HOUSE OF BEAUTY',
    role: { ar: 'شريك الجمال والفعاليات النوعية', en: 'Beauty & Signature Events Partner' },
    description: {
      ar: 'تعاون مثمر يعزز حضور العلامات الراقية وسط مجتمع خبيرات التجميل والمتدربات في المملكة.',
      en: 'Collaborative partner connecting curated beauty brands with Saudi Arabia’s community of beauty professionals.',
    },
    collaborationAreas: [
      { ar: 'رعاية المساحات التفاعلية وتجربة المنتجات في الفعاليات', en: 'Sponsoring interactive product discovery lounges' },
      { ar: 'دعم الخريجات والمواهب الصاعدة في البطولات', en: 'Supporting rising talent across Top Beauty competitions' },
    ],
    logo: '/images/partner-house-of-beauty.png',
    logoLight: '/images/partner-house-of-beauty-light.png',
  },
]

export const SPONSORSHIP_TIERS = [
  {
    id: 'strategic',
    badge: { ar: 'الرعاية الاستراتيجية', en: 'Strategic Title Tier' },
    title: { ar: 'شريك استراتيجي للبطولة والمؤتمرات', en: 'Championship & Conference Title Sponsor' },
    desc: {
      ar: 'أعلى درجات الظهور العلامي والتفعيل التجاري المباشر على المسرح الرئيسي وفي كافة الحملات والشهادات.',
      en: 'Premier brand prominence across the main stage, championship awards, campaigns, and official media.',
    },
    featured: true,
    perks: [
      { ar: 'تواجد الشعار الرئيسي على المسرح وخلفيات التكريم وكافة المطبوعات', en: 'Headline logo placement on main stage, backdrops & collateral' },
      { ar: 'جناح تفعيل تجاري متميز لتجربة المنتجات مباشرة مع الممارسات', en: 'Prime commercial activation booth for live practitioner engagement' },
      { ar: 'فقرة عرض حي مخصصة للعلامة ضمن برنامج الفعالية', en: 'Dedicated brand showcase slot on the official event program' },
    ],
  },
  {
    id: 'academic',
    badge: { ar: 'رعاية المسارات التدريبية', en: 'Training Track Partner' },
    title: { ar: 'راعٍ تقني لمسار تدريبي متخصص', en: 'Official Track Product Partner' },
    desc: {
      ar: 'ربط منتجات علامتك التجارية بالتطبيق العملي داخل قاعات التدريب والماستركلاس.',
      en: 'Place your professional products directly in the hands of trainers and trainees during studio sessions.',
    },
    featured: false,
    perks: [
      { ar: 'اعتماد منتجات العلامة في حقائب التطبيق العملي للمتدربات', en: 'Product integration inside hands-on trainee studio kits' },
      { ar: 'تغطية محتوى احترافية أثناء استخدام الخبراء الدوليين للمنتج', en: 'Authentic content capture with international educators' },
      { ar: 'مزايا حصرية لخريجات الأكاديمية ومجتمع الصالونات', en: 'Exclusive alumni & salon network privileges' },
    ],
  },
  {
    id: 'corporate',
    badge: { ar: 'للصالونات والمشاغل', en: 'Private Salon B2B' },
    title: { ar: 'الدورات الخاصة لدى مقر الصالون', en: 'Private On-Site Salon Training' },
    desc: {
      ar: 'إرسال فريق مدربين وخبراء لتقديم دورات خاصة ومفصلة لكبار الصالونات والمشاغل في مقرهم.',
      en: 'Dispatching elite trainers directly to premier salons and beauty centers for private team upskilling.',
    },
    featured: false,
    perks: [
      { ar: 'تنسيق مرن للمحاور والمواعيد بما يناسب فريق الصالون', en: 'Tailored curriculum & scheduling around your salon operations' },
      { ar: 'إشراف خبراء دوليين في المكياج أو الشعر أو البشرة', en: 'Led by international specialists in makeup, hair, or skincare' },
      { ar: 'شهادات معتمدة ترفع موثوقية الصالون أمام العميلات', en: 'Accredited certificates elevating your salon’s prestige' },
    ],
  },
]

/* ============================================================================
 * ACCREDITATIONS DATA (TVTC + 4 INTERNATIONAL CERTIFICATES + 2027 MINISTRY OF CULTURE)
 * ========================================================================== */
export const ACCREDITATION_PILLARS = [
  {
    id: 'tvtc',
    code: 'TVTC · KSA',
    title: {
      ar: 'اعتماد المؤسسة العامة للتدريب التقني والمهني',
      en: 'TVTC Official Saudi Accreditation',
    },
    subtitle: { ar: 'شهادة وطنية موثقة في المملكة', en: 'Recognized National Vocational Credential' },
    desc: {
      ar: 'تحصل كل مشتركة على شهادة معتمدة من المؤسسة العامة للتدريب التقني والمهني تعزز موثوقيتها المهنية في سوق العمل السعودي.',
      en: 'Every enrolled trainee earns an official TVTC-accredited certificate recognized across the Saudi beauty sector.',
    },
  },
  {
    id: 'four-international',
    code: '04 GLOBAL CERTS',
    title: {
      ar: '٤ شهادات دولية لكل مشتركة في البرنامج',
      en: '4 International Certificates per Trainee',
    },
    subtitle: { ar: 'بالتعاون مع أكاديميات وهيئات دولية', en: 'Issued with Global Partner Academies' },
    desc: {
      ar: 'بالإضافة إلى اعتماد TVTC، تحصل كل مشتركة في باقات البرنامج على ٤ شهادات دولية توثق إتقانها للمحاور التطبيقية بمعايير عالمية.',
      en: 'Alongside TVTC accreditation, every package subscriber receives 4 international certificates validating global mastery.',
    },
  },
  {
    id: 'moc-2027',
    code: '2027 · MOC & TVTC',
    title: {
      ar: 'برامج دبلوم ٢٠٢٧ بالتعاون مع برامج وزارة الثقافة وTVTC',
      en: '2027 Diplomas with Ministry of Culture Programs & TVTC',
    },
    subtitle: { ar: 'دبلومات ٣ و٦ و١٢ شهراً + دورات قصيرة', en: '3, 6 & 12-Month Diplomas + 3-Day Courses' },
    desc: {
      ar: 'توسع أكاديمي يشمل ١٢ دورة قصيرة شهرياً ومسارات دبلوم معتمدة بالتعاون مع برامج وزارة الثقافة والمؤسسة العامة للتدريب التقني والمهني.',
      en: 'Academic expansion featuring 12 monthly short courses and 3/6/12-month diplomas with Ministry of Culture programs & TVTC.',
    },
  },
]

export const ACCREDITATION_FAQS = [
  {
    q: {
      ar: 'كم عدد الشهادات التي تحصل عليها المشتركة في البرنامج التدريبي؟',
      en: 'How many certificates does each program subscriber receive?',
    },
    a: {
      ar: 'تحصل كل مشتركة على شهادة معتمدة من المؤسسة العامة للتدريب التقني والمهني (TVTC) بالإضافة إلى ٤ شهادات دولية معتمدة، ليصبح الإجمالي ٥ شهادات قوية تدعم مسيرتها المهنية.',
      en: 'Every subscriber receives 1 official TVTC-accredited certificate plus 4 international certificates—totaling 5 prestigious credentials.',
    },
  },
  {
    q: {
      ar: 'كم عدد خريجات أكاديمية توب بيوتي حتى الآن؟',
      en: 'How many trainees have graduated from Top Beauty Academy?',
    },
    a: {
      ar: 'تفتخر أكاديمية توب بيوتي بتخريج 792 متدربة حاصلة على شهادات ودورات الأكاديمية المعتمدة، يمارسن شغفهن اليوم بثقة واحترافية.',
      en: 'Top Beauty Academy proudly celebrates 792 certified graduates who have completed our accredited training programs.',
    },
  },
  {
    q: {
      ar: 'كيف يعمل برنامج «توب نقاطي» الترحيبي للمشتركات؟',
      en: 'How does the "Top Niqati" welcome points program work?',
    },
    a: {
      ar: 'تحصل كل مشتركة فور انضمامها على ٥ نقاط ترحيبية في برنامج «توب نقاطي»، قيمة كل نقطة ١٠٠ ريال سعودي (بإجمالي ٥٠٠ ريال)، وتستطيع استخدامها مباشرة في اشتراكها للدورات الأخرى.',
      en: 'Every new subscriber automatically receives 5 welcome points in Top Niqati—worth 100 SAR each (500 SAR total)—redeemable toward future courses.',
    },
  },
  {
    q: {
      ar: 'ما هي مسارات الدبلوم والدورات في برنامج ٢٠٢٧؟',
      en: 'What diploma and short-course options are included in the 2027 Program?',
    },
    a: {
      ar: 'يشمل برنامج ٢٠٢٧ دورات قصيرة المدة (٣ أيام بواقع ١٢ دورة شهرياً)، بالإضافة إلى دبلوم ٣ شهور، دبلوم ٦ شهور، ودبلوم ١٢ شهراً بشهادات معتمدة بالتعاون مع برامج وزارة الثقافة والمؤسسة العامة للتدريب التقني والمهني + شهادات دولية.',
      en: 'The 2027 roadmap offers 3-day short courses (12 per month) alongside 3-month, 6-month, and 12-month diplomas accredited in collaboration with Ministry of Culture programs, TVTC, and international bodies.',
    },
  },
]

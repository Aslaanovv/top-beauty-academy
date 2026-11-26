import type {
  BilingualText,
  BlogPostItem,
  CourseItem,
  GuestMasterItem,
  ProgramTimelineItem,
  TrainingOffering,
  PagePath,
  PartnerItem,
  PortfolioProject,
  ServicePillar,
  SplitHeadline,
  SubscriptionPackage,
  TrainerItem,
  TrainingCityId,
} from '../types'

export const BRAND_CONTACT = {
  // Official contact details supplied in Fatima Salah.pdf (local and international formats).
  phoneRaw: '+966542255599',
  phoneDisplay: '054 225 5599',
  phoneInternationalDisplay: '+966 54 225 5599',
  whatsappUrl: 'https://wa.me/966542255599',
  email: 'info@topevents-sa.com',
  socialLinks: {
    instagram: 'https://www.instagram.com/topbeauty.aca/',
    tiktok: 'https://www.tiktok.com/@topbeauty.aca',
  },
  companyProfilePdf: '/files/top-beauty-company-profile.pdf',
  tagline: 'BEAUTY • EDUCATION • EXPERTISE',
  certifiedGraduatesCount: 792,
  headquarters: {
    ar: 'المملكة العربية السعودية — الرياض',
    en: 'Riyadh, Kingdom of Saudi Arabia',
  },
}

/** Shared prefill for every "academic consultation" CTA across the site. */
export const CONSULTATION_PREFILL = {
  ar: 'حجز استشارة أكاديمية لاختيار المسار والباقة',
  en: 'Book Academic Consultation',
} as const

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
    label: { ar: 'المدربون والمدربات', en: 'Trainers & Experts' },
    shortDesc: { ar: 'نخبة دولية من المدربين والمدربات والخبراء والخبيرات', en: 'International mentors & faculty' },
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
      ar: ' وابدئي حكاية نجاحك بكل ثقة.',
      en: ' and write your own story of confidence.',
    },
  } satisfies SplitHeadline,
  description: {
    ar: 'لأن شغفك يستحق الأفضل، نجمع لك نخبة متميزة من الخبراء والخبيرات الدوليين من شرق آسيا وأوروبا، لتتعلمي عبر تدريب عملي معتمد يرافقك من خطوتك الأولى في القاعة حتى تستقبلي عميلاتك بثقة ولمسة لا تُنسى.',
    en: 'Your passion deserves the best. Learn through accredited, hands-on training led by a distinguished group of international experts from East Asia and Europe, guiding you from your first day in class to welcoming your first clients with confidence and an unforgettable signature.',
  },
  primaryBtn: { ar: 'ابدئي رحلتك الآن', en: 'Start Your Journey' },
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
    ar: 'أكاديمية معتمدة من المؤسسة العامة للتدريب التقني والمهني في المملكة العربية السعودية، تأسست لتكون بيتاً لكل امرأة تؤمن أن الجمال رسالة وشغف وليس مجرد مهنة. نجمع تحت سقف واحد التدريب العملي المتقن، وخبرات المدربين والمدربات الدوليين، والبطولات والمحافل المهنية في مجالات المكياج، وتصفيف الشعر، والعناية بالبشرة والتجميل غير الجراحي، والسبا والباديكير والمانيكير.',
    en: 'An academy recognized by the Technical and Vocational Training Corporation in Saudi Arabia—created as a home for every woman who sees beauty as a calling, not just a profession. We bring together hands-on training, international trainers and experts, and professional championships across makeup, hair styling, skincare and non-surgical aesthetics, as well as spa, pedicure, and manicure.',
  },
  points: [
    {
      ar: 'تدريب عملي معتمد يصقل موهبتك خطوة بخطوة حتى تترسخ ثقتك بمهاراتك.',
      en: 'Accredited, hands-on training that builds your skills and confidence step by step.',
    },
    {
      ar: 'يشاركك المدربون والمدربات من حول العالم خلاصة خبرتهم بكل أمانة واهتمام.',
      en: 'International experts and trainers share the benefit of years of experience with care and integrity.',
    },
    {
      ar: 'بطولات وفعاليات تمنحك فرصة التأهل والظهور وسط نخبة المحترفات.',
      en: 'Championships and events give you the chance to qualify and stand alongside leading professionals.',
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
        ar: 'بيئة تجمع المتدربات مع المدربين والمدربات الدوليين والعلامات التجارية في مساحة واحدة نابضة بالإلهام.',
        en: 'Creating a unified space connecting trainees, international trainers and experts, and leading beauty brands.',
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
    ar: 'نستقطب حول العالم نخبة دولية من المدربين والمدربات والخبراء والخبيرات، لنقل خلاصة الخبرة مباشرة إلى المتدربات.',
    en: 'We bring together distinguished trainers and beauty experts to share international experience directly with our trainees.',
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
    before: { ar: 'اختاري المسار الذي ', en: 'Choose the path where your ' },
    accent: { ar: 'ينبض فيه شغفك،', en: 'passion comes alive—' },
    after: { ar: ' وابدئي من حيث أنتِ', en: 'and begin right where you are.' },
  } satisfies SplitHeadline,
  fifthCardLearnFromExperts: {
    title: { ar: 'تعلّمي من المدربين والمدربات', en: 'Learn from Our Trainers' },
    desc: {
      ar: 'يشاركك فريق من المدربين والمدربات الدوليين خلاصة خبرتهم مباشرة وبكل اهتمام.',
      en: 'International trainers share the benefit of their experience with you, one-on-one.',
    },
  },
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'makeup',
    number: '01',
    title: { ar: 'المكياج', en: 'Makeup Artistry' },
    shortDesc: {
      ar: 'من أساسيات الجمال حتى الاحتراف، بتدريب عملي معتمد يبرز أسلوبك ولمستك الخاصة في كل إطلالة.',
      en: 'From beauty fundamentals to professional artistry, with accredited hands-on practice that brings out your signature style.',
    },
    longDesc: {
      ar: 'تعلّمي تأسيس البشرة، ودمج الألوان، وإتقان إطلالات العرائس والسهرات بأسلوب احترافي.',
      en: 'Learn complexion prep, color blending, and polished bridal and occasion looks through professional practice.',
    },
    outcomes: [
      { ar: 'تأسيس البشرة ومزج الألوان باحتراف', en: 'Professional skin prep and color blending' },
      { ar: 'إطلالات العرائس والمناسبات', en: 'Bridal and occasion makeup looks' },
      { ar: 'تطوير أسلوبك والاستعداد للتعامل مع العميلات', en: 'Developing a signature style and client readiness' },
    ],
    image: '/images/academy-makeup.jpg',
  },
  {
    id: 'hair',
    number: '02',
    title: { ar: 'تصفيف الشعر الاحترافي', en: 'Professional Hair Styling' },
    shortDesc: {
      ar: 'أتقني التسريحات الفاخرة؛ من تسريحات الفوليوم وتموجات هوليوود إلى الضفائر وتسريحات العرائس، بالتطبيق العملي.',
      en: 'Master luxurious styles—from volume and Hollywood waves to intricate braids and bridal updos—through hands-on practice.',
    },
    longDesc: {
      ar: 'برنامج عملي يغطي التسريحات الكلاسيكية والعصرية، بناء الحجم، التموجات، الضفائر وتسريحات العرائس.',
      en: 'A practical program covering classic and modern styling, volume, waves, braids, and bridal updos.',
    },
    outcomes: [
      { ar: 'تجهيز الشعر وتقسيمه وبناء الحجم', en: 'Professional hair preparation, sectioning, and volume' },
      { ar: 'تموجات هوليوود والتسريحات الكلاسيكية', en: 'Hollywood waves and classic styles' },
      { ar: 'الضفائر وتسريحات العرائس الفاخرة', en: 'Braids and luxury bridal updos' },
    ],
    image: '/images/academy-hair-masterclass.jpg',
  },
  {
    id: 'skincare',
    number: '03',
    title: { ar: 'العناية بالبشرة والتجميل غير الجراحي', en: 'Skincare & Non-Surgical Aesthetics' },
    shortDesc: {
      ar: 'افهمي فسيولوجيا البشرة وأتقني تقنيات مثل الديرما بن، والديب RF، والهايدرافيشال، ومساج الكوبيدو العلاجي.',
      en: 'Understand skin physiology and explore Derma Pen, Deep RF, Hydrafacial, and therapeutic Kobido massage.',
    },
    longDesc: {
      ar: 'مسار موحّد يجمع علم البشرة وتقنيات العناية المتقدمة والتجميل غير الجراحي ضمن تدريب عملي يراعي السلامة.',
      en: 'One integrated path combining skin science, advanced skincare, and non-surgical techniques with a focus on safe practice.',
    },
    outcomes: [
      { ar: 'فهم أنواع البشرة ومشكلاتها الشائعة', en: 'Understanding skin types and common concerns' },
      { ar: 'التعرّف على Derma Pen وDeep RF وHydrafacial', en: 'Introduction to Derma Pen, Deep RF, and Hydrafacial' },
      { ar: 'تقنيات مساج Kobido والعناية الآمنة بالبشرة', en: 'Kobido massage techniques and safe skincare practice' },
    ],
    image: '/images/academy-skincare.jpg',
  },
  {
    id: 'spa',
    number: '04',
    title: { ar: 'السبا والباديكير والمانيكير', en: 'Spa, Pedicure & Manicure' },
    shortDesc: {
      ar: 'اكتشفي العناية المتكاملة باليدين والقدمين وبروتوكولات الاسترخاء والسبا وفق معايير الجودة والنظافة المهنية.',
      en: 'Learn complete hand and foot care alongside spa and relaxation protocols to professional quality and hygiene standards.',
    },
    longDesc: {
      ar: 'مسار متخصص للعناية باليدين والقدمين وتجارب السبا، مع التركيز على الجودة والنظافة المهنية.',
      en: 'A focused path in hand and foot care and spa experiences, with an emphasis on quality and professional hygiene.',
    },
    outcomes: [
      { ar: 'أساسيات العناية باليدين والقدمين', en: 'Foundations of hand and foot care' },
      { ar: 'بروتوكولات السبا والاسترخاء', en: 'Spa and relaxation protocols' },
      { ar: 'معايير الجودة والنظافة المهنية', en: 'Professional quality and hygiene standards' },
    ],
    image: '/images/orchid-spa.jpg',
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
        ar: 'أولوية المقاعد الأمامية والتطبيق العملي المباشر مع المدربين والمدربات الدوليين',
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
    ar: 'لدينا برنامج الدورات الخاصة الذي يتم التنسيق فيه مع كبار الصالونات والمشاغل والمهتمين بالبرنامج، وإرسال فريق من المدربين والمدربات والخبراء والخبيرات الدوليين لتقديم الدورات بشكل خاص وحصري في مقر العميل.',
    en: 'We coordinate bespoke private training programs with premier salons, beauty centers, and private clients—dispatching an elite team of international trainers and experts directly to your venue.',
  },
}

export const TRAINING_CITIES: Array<{ id: TrainingCityId; label: BilingualText }> = [
  { id: 'riyadh', label: { ar: 'الرياض', en: 'Riyadh' } },
  // Current cohort is Riyadh-only — re-enable these when new city events are scheduled:
  // { id: 'al-ahsa', label: { ar: 'الأحساء', en: 'Al Ahsa' } },
  // { id: 'khobar', label: { ar: 'الخبر', en: 'Al Khobar' } },
  // { id: 'jeddah', label: { ar: 'جدة', en: 'Jeddah' } },
]

// Ticket URLs remain empty until the team supplies the official checkout links.
export const CITY_TICKET_CHECKOUT_URLS: Partial<Record<TrainingCityId, string>> = {}
export const PROGRAM_CITY_TICKET_CHECKOUT_URLS: Partial<
  Record<string, Partial<Record<TrainingCityId, string>>>
> = {}

export function getTicketCheckoutUrl(programId: string, cityId: TrainingCityId) {
  return PROGRAM_CITY_TICKET_CHECKOUT_URLS[programId]?.[cityId] || CITY_TICKET_CHECKOUT_URLS[cityId] || ''
}

const RIYADH_LOCATION: BilingualText = {
  ar: 'الرياض',
  en: 'Riyadh',
}

const CURRENT_COHORT_SCHEDULE: BilingualText = {
  ar: '٣ أيام تدريبية؛ تُحدَّد مواعيد كل دفعة عند التسجيل.',
  en: '3 training days; dates are confirmed separately for each cohort at enrollment.',
}

// Trainer-to-course assignments remain unlisted until the academy confirms them.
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
      ar: 'تدريب عملي يطوّر مهارات تأسيس البشرة ودمج الألوان وإطلالات العرائس والمناسبات.',
      en: 'Hands-on training in complexion prep, color blending, and polished bridal and occasion looks.',
    },
    duration: { ar: '٣ أيام تدريبية', en: '3 training days' },
    schedule: CURRENT_COHORT_SCHEDULE,
    mode: { ar: 'حضوري وعملي', en: 'In-person, hands-on' },
    location: RIYADH_LOCATION,
    level: { ar: 'مبتدئ إلى محترف', en: 'Beginner to pro' },
    price: 2499,
    originalPrice: 3500,
    accredited: true,
    featured: true,
    image: '/images/academy-makeup.jpg',
    modules: [
      { ar: 'تحليل البشرة وتأسيسها ودمج الفاونديشن والكونتور باحتراف.', en: 'Skin analysis, complexion prep, and seamless foundation and contour.' },
      { ar: 'رسم العيون العصرية والكلاسيكية وتطبيق الرموش بدقة.', en: 'Modern and classic eye artistry with precise lash application.' },
      { ar: 'تطبيقات عملية على إطلالات العرائس والسهرات والاستعداد للتعامل مع العميلات.', en: 'Practical bridal and evening looks with client-readiness coaching.' },
    ],
    whoIsItFor: {
      ar: 'لكل طموحة تود احتراف المكياج من الصفر أو صقل موهبتها.',
      en: 'Aspiring makeup artists and practitioners looking to build or refine their craft.',
    },
  },
  {
    id: 'hair-international-masterclass',
    trackId: 'hair',
    badgeNumber: '02',
    title: {
      ar: 'دورة تصفيف الشعر الاحترافي',
      en: 'Professional Hair Styling Course',
    },
    subtitle: {
      ar: 'تدريب عملي لمدة ثلاثة أيام على تسريحات الفوليوم والتموجات الرومانسية والكلاسيكية والضفائر وتسريحات العرائس.',
      en: 'A three-day practical course in volume styles, romantic and classic looks, braids, and bridal updos.',
    },
    duration: { ar: '٣ أيام تدريبية', en: '3 training days' },
    schedule: CURRENT_COHORT_SCHEDULE,
    mode: { ar: 'عرض حي وتطبيق عملي', en: 'Live demonstration and hands-on practice' },
    location: RIYADH_LOCATION,
    level: { ar: 'جميع المستويات', en: 'All levels' },
    price: 1999,
    originalPrice: 3000,
    accredited: true,
    featured: true,
    image: '/images/academy-hair-masterclass.jpg',
    modules: [
      { ar: 'اليوم الأول: تجهيز الشعر وتقسيمه، تسريحة ذيل حصان كثيف، نصف رفعة رومانسية، كعكة منخفضة وتموجات هوليوود.', en: 'Day 1: Hair preparation and sectioning, a voluminous ponytail, romantic half-up style, low bun, and Hollywood waves.' },
      { ar: 'اليوم الثاني: التسريحات الكلاسيكية والفاخرة وتنسيق الحجم واللمسات النهائية.', en: 'Day 2: Classic and luxury styles, balancing volume, and finishing details.' },
      { ar: 'اليوم الثالث: إتقان الضفائر ودمجها مع تسريحات العرائس الفاخرة.', en: 'Day 3: Braiding techniques and integrating braids into luxury bridal updos.' },
    ],
    whoIsItFor: {
      ar: 'لمهتمات تصفيف الشعر ومصففات الشعر الراغبات في تطوير مهاراتهن العملية.',
      en: 'For aspiring and practicing hairstylists developing their hands-on styling skills.',
    },
  },
  {
    id: 'skincare-non-surgical-masterclass',
    trackId: 'skincare',
    badgeNumber: '03',
    title: {
      ar: 'دورة العناية بالبشرة والتجميل غير الجراحي',
      en: 'Skincare & Non-Surgical Aesthetics Course',
    },
    subtitle: {
      ar: 'برنامج موحّد يجمع فهم البشرة وتقنيات العناية والتجميل غير الجراحي.',
      en: 'An integrated program combining skin science, advanced care, and non-surgical techniques.',
    },
    duration: { ar: '٣ أيام تدريبية', en: '3 training days' },
    schedule: CURRENT_COHORT_SCHEDULE,
    mode: { ar: 'حضوري وعملي', en: 'In-person, hands-on' },
    location: RIYADH_LOCATION,
    level: { ar: 'جميع المستويات', en: 'All levels' },
    price: 2499,
    originalPrice: 3500,
    accredited: true,
    featured: true,
    image: '/images/academy-skincare.jpg',
    modules: [
      { ar: 'اليوم الأول: تركيب البشرة وفسيولوجيا الجلد، أنواع البشرة ومشكلاتها الشائعة، ومساج كوبيدو العلاجي.', en: 'Day 1: Skin structure and physiology, skin types and common concerns, and therapeutic Kobido massage.' },
      { ar: 'اليوم الثاني: الديرما بن والمايكرونيدلينج، اختيار السيروم وعمق الإبر، وتقنية Deep RF لشد البشرة.', en: 'Day 2: Derma Pen and microneedling, serum selection and needle depth, and Deep RF skin tightening.' },
      { ar: 'اليوم الثالث: تطبيق الهايدرافيشال ومكوّناته، والتعرّف على الدمج الآمن للتقنيات وفق حالة البشرة.', en: 'Day 3: Hydrafacial practice and device functions, plus safe technique combinations tailored to skin needs.' },
    ],
    whoIsItFor: {
      ar: 'للمهتمات بالعناية بالبشرة والراغبات في التعرف على التقنيات المتقدمة ضمن تدريب عملي.',
      en: 'For learners interested in skincare and advanced techniques through supervised practice.',
    },
  },
  {
    id: 'spa-pedicure-manicure',
    trackId: 'spa',
    badgeNumber: '04',
    title: {
      ar: 'دورة السبا والباديكير والمانيكير',
      en: 'Spa, Pedicure & Manicure Course',
    },
    subtitle: {
      ar: 'تعرّفي على العناية المتكاملة باليدين والقدمين وبروتوكولات الاسترخاء والسبا وفق معايير الجودة والنظافة المهنية.',
      en: 'Explore complete hand and foot care alongside spa and relaxation protocols to professional quality and hygiene standards.',
    },
    duration: { ar: 'تفاصيل الجدول قريباً', en: 'Schedule to be announced' },
    mode: { ar: 'تدريب عملي', en: 'Hands-on training' },
    location: RIYADH_LOCATION,
    level: { ar: 'جميع المستويات', en: 'All levels' },
    image: '/images/orchid-spa.jpg',
    modules: [
      { ar: 'أساسيات العناية باليدين والقدمين.', en: 'Foundations of hand and foot care.' },
      { ar: 'بروتوكولات السبا والاسترخاء.', en: 'Spa and relaxation protocols.' },
      { ar: 'معايير الجودة والنظافة المهنية.', en: 'Professional quality and hygiene standards.' },
    ],
    whoIsItFor: {
      ar: 'للمهتمات بمجالات السبا والعناية بالأظافر والقدمين.',
      en: 'For learners interested in spa services and nail and foot care.',
    },
  },
]

/* ============================================================================
 * 4. INSTRUCTORS & MANSOURA BEN SOLTANA FULL DOSSIER (COPYWRITER + CERTS)
 * ========================================================================== */
export const TRAINERS_COPY = {
  eyebrow: { ar: 'المدربون والمدربات الحاليون', en: 'Current Trainers' },
  headline: {
    before: { ar: 'تعلّمي على يد فريق من ', en: 'Learn from a team of ' },
    accent: { ar: 'المدربين والمدربات الدوليين', en: 'international trainers' },
    after: { ar: '، واستفيدي من خبراتهم عن قرب.', en: ' and get to know their expertise firsthand.' },
  } satisfies SplitHeadline,
}

export const ACADEMY_TRAINERS: TrainerItem[] = [
  {
    id: 'mansoura-ben-soltana',
    featuredLead: true,
    image: '/images/trainers/trainer-mansoura.jpg',
    imagePosition: '50% 22%',
    name: { ar: 'أ. منصورة بن سلطانة', en: 'Mansoura Ben Soltana' },
    role: {
      ar: 'خبيرة ومدربة دولية في العناية بالبشرة والتجميل غير الجراحي (خبرة تتجاوز 25 عاماً)',
      en: 'International Expert & Trainer in Skincare and Non-Surgical Aesthetics (25+ Years of Experience)',
    },
    trackId: 'skincare',
    trackLabel: { ar: 'العناية بالبشرة والتجميل غير الجراحي', en: 'Skincare & Non-Surgical Aesthetics' },
    specialtiesLine: {
      ar: 'العناية بالبشرة والتجميل غير الجراحي',
      en: 'Skincare & Non-Surgical Aesthetics',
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
  },
  {
    id: 'rira-beauty',
    image: '/images/trainers/trainer-rira.jpg',
    imagePosition: '65% 22%',
    name: { ar: 'ريرا', en: 'Rira' },
    role: {
      ar: 'خبيرة ومدربة محترفة في فنون المكياج وتطبيقات المحترفين',
      en: 'Master Makeup Artist & Professional Beauty Educator',
    },
    trackId: 'makeup',
    trackLabel: { ar: 'المكياج', en: 'Makeup Artistry' },
    specialtiesLine: { ar: 'فنون المكياج الاحترافي', en: 'Professional Makeup Artistry' },
    origin: { ar: 'ضمن فريق التدريب الحالي', en: 'Current program faculty' },
    experience: { ar: 'مدربة ضمن البرنامج الحالي', en: 'Current program instructor' },
    teaserBio: {
      ar: 'خبيرة ومدربة محترفة في فنون المكياج وتطبيقات المحترفين ضمن برنامج توب بيوتي الحالي.',
      en: 'A master makeup artist and professional beauty educator in the current Top Beauty program.',
    },
    bio: {
      ar: 'تشارك ريرا خبرتها في فنون المكياج وتطبيقات المحترفين ضمن برنامج توب بيوتي الحالي.',
      en: 'Rira shares her expertise in makeup artistry and professional applications as part of the current Top Beauty program.',
    },
    highlights: [
      { ar: 'خبيرة ومدربة في فنون المكياج.', en: 'Expert and trainer in makeup artistry.' },
      { ar: 'تطبيقات عملية للمكياج الاحترافي.', en: 'Hands-on professional makeup applications.' },
    ],
  },
  {
    id: 'amani-hair-stylist',
    image: '/images/trainers/trainer-amani.jpg',
    imagePosition: '50% 22%',
    workSamples: [
      '/images/trainers/amani-work-1.jpg',
      '/images/trainers/amani-work-2.jpg',
      '/images/trainers/amani-work-3.jpg',
    ],
    name: { ar: 'أماني خالد', en: 'Amani Khaled' },
    role: {
      ar: 'مدربة دولية وخبيرة في تصفيف الشعر بخبرة تتجاوز ١٥ عاماً',
      en: 'International Hair Styling Trainer with 15+ Years of Experience',
    },
    trackId: 'hair',
    trackLabel: { ar: 'تصفيف الشعر', en: 'Hair Styling' },
    specialtiesLine: { ar: 'تصفيف الشعر وتسريحات المناسبات والعرائس', en: 'Professional, Occasion & Bridal Styling' },
    origin: { ar: 'مدربة دولية ضمن فريق البرنامج الحالي', en: 'International trainer in the current program' },
    experience: { ar: '+١٥ عاماً من الخبرة', en: '15+ Years of Experience' },
    teaserBio: {
      ar: 'تتخصص أماني خالد في التصفيف الاحترافي وتسريحات المناسبات والعرائس، وتنقل خبرتها الأكاديمية والعملية بأحدث التقنيات العالمية.',
      en: 'Amani Khaled specializes in professional styling, occasion hair, and bridal updos, sharing extensive academic and hands-on expertise with current international techniques.',
    },
    bio: {
      ar: 'مدربة دولية وخبيرة في تصفيف الشعر بخبرة تتجاوز ١٥ عاماً. تتخصص في التسريحات الاحترافية وتسريحات المناسبات والعرائس، وتمتلك خبرة واسعة في التدريب الأكاديمي والتطبيقي، حيث تنقل المعرفة العملية وفق أحدث التقنيات والأساليب العالمية.',
      en: 'An international trainer with more than 15 years of hair-styling experience. Amani specializes in professional, occasion, and bridal styling, bringing extensive academic and hands-on training expertise informed by current international techniques.',
    },
    highlights: [
      { ar: 'خبرة تتجاوز ١٥ عاماً في تصفيف الشعر.', en: 'More than 15 years of hair-styling experience.' },
      { ar: 'تسريحات احترافية وتسريحات المناسبات والعرائس.', en: 'Professional, occasion, and bridal styling.' },
    ],
  },
  {
    id: 'hatamov-tuksir',
    image: '/images/trainers/trainer-hatamov.jpg',
    imagePosition: '50% 18%',
    name: { ar: 'توكسير حاتموف', en: 'Toxir Hatamov' },
    role: {
      ar: 'خبير ومدرب دولي في تصفيف الشعر الاحترافي',
      en: 'International Hair Stylist & Professional Trainer',
    },
    trackId: 'hair',
    trackLabel: { ar: 'تصفيف الشعر', en: 'Hair Styling' },
    specialtiesLine: { ar: 'تصفيف الشعر الحديث والفنون الفاخرة', en: 'Modern & Luxury Hair Styling' },
    origin: { ar: 'مدرب دولي ضمن فريق البرنامج الحالي', en: 'International trainer in the current program' },
    experience: { ar: 'خبرة دولية في فنون الشعر', en: 'International Hair Styling Expertise' },
    teaserBio: {
      ar: 'يقدّم هاتاموف توكسير أساليب تصفيف عصرية ولمسات إبداعية راقية في تصميم التسريحات الاحترافية.',
      en: 'Hatamov Tuksir brings contemporary styling techniques and creative mastery in modern luxury hair artistry.',
    },
    bio: {
      ar: 'خبير ومدرب دولي في تصفيف الشعر، يتميّز بأساليبه العصرية ولمساته الإبداعية الراقية في تصميم التسريحات الاحترافية. يشارك خبرته ضمن برنامج توب بيوتي الحالي.',
      en: 'An international hair stylist and professional trainer celebrated for contemporary techniques and creative mastery in modern luxury hair artistry. He shares his expertise in the current Top Beauty program.',
    },
    highlights: [
      { ar: 'أساليب عصرية في تصفيف الشعر.', en: 'Contemporary hair-styling techniques.' },
      { ar: 'تصميم التسريحات الاحترافية بلمسات إبداعية.', en: 'Creative mastery in professional styling.' },
      { ar: 'المركز الأول في بطولة خوارزم لفنون تصفيف الشعر.', en: 'First place, Khorezm hairdressing art championship.' },
    ],
    certificates: [
      {
        title: { ar: 'دبلوم رئيس حلاقي محترف — جمهورية أوزبكستان (180 ساعة)', en: 'Master Hairdresser Diploma — Republic of Uzbekistan (180 Hours)' },
        issuer: { ar: 'مركز تدريب ZEBO SANAM · أورنتش', en: 'ZEBO SANAM Training Center · Urgench' },
        year: '2022',
        image: '/images/trainers/hatamov/cert-uzbekistan-diploma.jpg',
      },
      {
        title: { ar: 'المركز الأول — بطولة خوارزم لفناح تصفيف الشعر', en: '1st Place — Khorezm Hairdressing Art Championship' },
        issuer: { ar: 'اتحاد شباب أوزبكستان · جمعية الحلاقين', en: 'Youth Union of Uzbekistan · Hairdressers Association' },
        year: '',
        image: '/images/trainers/hatamov/cert-khorezm-1st.jpg',
      },
      {
        title: { ar: 'دبلوم مشاركة — مهرجان رقصة السحر الدولي (عرض الجمال والأزياء)', en: 'Magic of Dance International Festival — Beauty & Fashion Show Diploma' },
        issuer: { ar: 'جمعية الحلاقين بأوزبكستان · خيفا', en: 'Uzbekistan Hairdressers Association · Khiva' },
        year: '2019',
        image: '/images/trainers/hatamov/cert-magic-of-dance.jpg',
      },
      {
        title: { ar: 'شهادة اجتياز الاختبارات الاحترافية — أكاديمية Atayev Oybek للجمال', en: 'Professional Exams Certificate — Atayev Oybek Beauty Academy' },
        issuer: { ar: 'Atayev Oybek Hair & Beauty', en: 'Atayev Oybek Hair & Beauty' },
        year: '',
        image: '/images/trainers/hatamov/cert-atayev-exams.jpg',
      },
      {
        title: { ar: 'دبلوم إكمال الدورة المتقدمة "التدريب الفردي"', en: 'Advanced "Individual Training" Course Diploma' },
        issuer: { ar: 'Atayev Oybek Beauty Academy', en: 'Atayev Oybek Beauty Academy' },
        year: '2021',
        image: '/images/trainers/hatamov/cert-atayev-individual.jpg',
      },
    ],
  },
  {
    id: 'georgiy-kot',
    image: '/images/trainers/trainer-georgiy.jpg',
    imagePosition: '50% 25%',
    name: { ar: 'جورجي كوت', en: 'Georgiy Kot' },
    role: {
      ar: 'حلاق وفنان تجميل دولي روسي',
      en: 'International Russian Hair Stylist & Beauty Artist',
    },
    trackId: 'hair',
    trackLabel: { ar: 'تصفيف الشعر', en: 'Hair Styling' },
    specialtiesLine: { ar: 'المنحوتات الفنية وتسريحات العرائس الاستثنائية', en: 'Hair Sculpture Art & Extraordinary Bridal Creations' },
    origin: { ar: 'خبير دولي ضمن فريق البرنامج', en: 'International expert in the program' },
    experience: { ar: 'أسطورة تصفيف الشعر', en: '“Legend of Hair Styling”' },
    teaserBio: {
      ar: 'يُلقّب بـ «أسطورة تصفيف الشعر»، يشهد لهُ قدرته الإبداعية الفائقة على تحويل خصلات الشعر الطبيعية إلى منحوتات وتسريحات عرائس استثنائية.',
      en: 'Known as the “Legend of Hair Styling,” celebrated for transforming natural hair into intricate artistic sculptures and extraordinary bridal creations.',
    },
    bio: {
      ar: 'حلاق وفنان تجميل دولي من روسيا، يُلقّب بـ «أسطورة تصفيف الشعر» لقدرته الإبداعية الفائقة على تحويل خصلات الشعر الطبيعية إلى منحوتات فنية وتسريحات عرائس استثنائية. يشارك خبرته العالمية ضمن فريق توب بيوتي.',
      en: 'An international hair stylist and beauty artist from Russia, known as the “Legend of Hair Styling” for his exceptional creative ability to transform natural hair into intricate artistic sculptures and extraordinary bridal creations. He shares his global expertise with the Top Beauty team.',
    },
    highlights: [
      { ar: 'لقب «أسطورة تصفيف الشعر».', en: 'Titled “Legend of Hair Styling.”' },
      { ar: 'منحوتات فنية من الشعر الطبيعي.', en: 'Artistic sculptures from natural hair.' },
      { ar: 'تسريحات عرائس استثنائية.', en: 'Extraordinary bridal creations.' },
    ],
  },
  {
    id: 'farrukh-shamuratov',
    image: '/images/trainers/trainer-farrukh.jpg',
    imagePosition: '50% 25%',
    name: { ar: 'فاروق شاموراتوف', en: 'Farrukh Shamuratov' },
    role: {
      ar: 'حلاق شعر ومدرب عالمي محترف',
      en: 'International Master Hair Stylist & Educator',
    },
    trackId: 'hair',
    trackLabel: { ar: 'تصفيف الشعر', en: 'Hair Styling' },
    specialtiesLine: { ar: 'هندسة الشعر والتسريحات ثلاثية الأبعاد', en: 'Hair Architecture & 3D Styling Techniques' },
    origin: { ar: 'خبير دولي ضمن فريق البرنامج', en: 'International expert in the program' },
    experience: { ar: 'رئيس جمعية الحلاقين بأوزبكستان', en: 'Head of the Uzbekistan Hairdressers Association' },
    teaserBio: {
      ar: 'يُعد من أبرز الأسماء العالمية في فنون تسريحات الشعر العصرية والعرائس، ويشتهر بإبداعه أسلوب «هندسة الشعر» والتسريحات ثلاثية الأبعاد (3D).',
      en: 'A leading global figure in modern hair styling and bridal artistry, renowned for his innovative “hair architecture” approach and 3D styling techniques.',
    },
    bio: {
      ar: 'فاروق شاموراتوف مدرب وحلاق شعر عالمي محترف، ويُعد من أبرز الأسماء العالمية في فنون تسريحات الشعر العصرية والعرائس. اشتُهر بإبداعه أسلوب «هندسة الشعر» والتسريحات ثلاثية الأبعاد (3D)، ورأس جمعية الحلاقين في أوزبكستان، وشارك خبرته في تحكيم البطولات الدولية وتدريب الأجيال الجديدة من الحلاقين المحترفين.',
      en: 'Farrukh Shamuratov is an international master hair stylist and educator, a leading global figure in modern and bridal hair artistry. He pioneered the “hair architecture” approach and 3D styling techniques, heads the Uzbekistan Hairdressers Association, and has shared his expertise judging international championships and training the next generation of professional stylists.',
    },
    highlights: [
      { ar: 'مبتكر أسلوب «هندسة الشعر».', en: 'Pioneer of the “hair architecture” approach.' },
      { ar: 'تسريحات ثلاثية الأبعاد (3D).', en: '3D styling techniques.' },
      { ar: 'رئيس جمعية الحلاقين بأوزبكستان ومدرب دولي.', en: 'Head of the Uzbekistan Hairdressers Association and international educator.' },
    ],
  },
]

export const DECEMBER_PROGRAM_COPY = {
  eyebrow: { ar: 'برنامج ديسمبر · الرياض', en: 'December Program · Riyadh' },
  title: {
    ar: 'اختاري دورتك أو الماستر كلاس',
    en: 'Choose a Course or Masterclass',
  },
  description: {
    ar: 'تصفّحي البرنامج حسب التخصص، واطّلعي على تفاصيل المدرب أو المدربة أو مجموعة الخبراء قبل إرسال استفسارك عن العرض الذي يناسبك.',
    en: 'Browse by specialty and review the named trainer or expert group for each offering before asking about the one that suits you.',
  },
  confirmationNote: {
    ar: 'التواريخ معروضة كما وردت. سنة البرنامج والعنوان الدقيق للمقر قيد التأكيد؛ لا يوجد سعر منشور لهذه العروض بعد.',
    en: 'Dates are shown as supplied. The program year and exact venue address are still to be confirmed; prices for these offerings have not been published.',
  },
  allFilter: { ar: 'كل العروض', en: 'All Offerings' },
  filterLabel: { ar: 'اختاري التخصص', en: 'Choose a specialty' },
  festivalFilter: { ar: 'مهرجان الخبراء', en: 'Expert Festival' },
  courseKind: { ar: 'دورة تدريبية · ٣ أيام', en: 'Training Course · 3 Days' },
  masterclassKind: { ar: 'ماستر كلاس · يوم واحد', en: 'Masterclass · 1 Day' },
  festivalKind: { ar: 'مهرجان ماستر كلاس · يوم واحد', en: 'Masterclass Festival · 1 Day' },
  trainerLabel: { ar: 'المدرب أو المدربة', en: 'Trainer' },
  trainerDetailsLabel: { ar: 'نبذة المدرب أو المدربة', en: 'About the trainer' },
  presenterLabel: { ar: 'المتحدثون', en: 'Presenters' },
  dateLabel: { ar: 'التاريخ', en: 'Date' },
  timeLabel: { ar: 'الوقت', en: 'Time' },
  durationLabel: { ar: 'المدة', en: 'Duration' },
  locationLabel: { ar: 'المدينة', en: 'City' },
  pricePending: { ar: 'السعر عند الاستفسار', en: 'Ask for pricing' },
  bookingLabel: { ar: 'استفسري عن هذا العرض', en: 'Ask About This Offering' },
  noMatchingOfferings: {
    ar: 'لا توجد عروض مدرجة لهذا التخصص ضمن برنامج ديسمبر حالياً.',
    en: 'No offerings are currently listed for this specialty in the December program.',
  },
  timeline: [
    {
      date: { ar: '١٥–١٧ ديسمبر', en: 'Dec 15–17' },
      label: { ar: 'الدورات التدريبية', en: 'Training courses' },
      kind: 'training',
    },
    {
      date: { ar: '١٨ ديسمبر', en: 'Dec 18' },
      label: { ar: 'يوم راحة', en: 'Rest day' },
      kind: 'rest',
    },
    {
      date: { ar: '١٩–٢١ ديسمبر', en: 'Dec 19–21' },
      label: { ar: 'الماستر كلاس', en: 'Masterclasses' },
      kind: 'masterclass',
    },
    {
      date: { ar: '٢٢ ديسمبر', en: 'Dec 22' },
      label: { ar: 'يوم راحة', en: 'Rest day' },
      kind: 'rest',
    },
    {
      date: { ar: '٢٣ ديسمبر', en: 'Dec 23' },
      label: { ar: 'المسابقة', en: 'Competition' },
      kind: 'competition',
    },
  ] satisfies ProgramTimelineItem[],
}

export const DECEMBER_PROGRAM_OFFERINGS: TrainingOffering[] = [
  {
    id: 'december-training-hair-hatamov',
    kind: 'course',
    trackId: 'hair',
    trainerId: 'hatamov-tuksir',
    title: { ar: 'دورة تصفيف الشعر', en: 'Hair Styling Training Course' },
    date: { ar: '١٥–١٧ ديسمبر', en: 'December 15–17' },
    time: { ar: '٩:٠٠ ص – ٣:٠٠ م', en: '9:00 AM–3:00 PM' },
    duration: { ar: '٣ أيام', en: '3 days' },
    location: RIYADH_LOCATION,
    description: {
      ar: 'تدريب لثلاثة أيام يجمع التقنيات النظرية والتطبيقية في تصفيف الشعر.',
      en: 'Three days of training combining theoretical and practical hair-styling techniques.',
    },
  },
  {
    id: 'december-training-skincare-mansoura',
    kind: 'course',
    trackId: 'skincare',
    trainerId: 'mansoura-ben-soltana',
    title: { ar: 'دورة العناية بالبشرة والتجميل غير الجراحي', en: 'Skincare & Non-Surgical Aesthetics Course' },
    date: { ar: '١٥–١٧ ديسمبر', en: 'December 15–17' },
    time: { ar: '٤:٠٠ م – ١١:٠٠ م', en: '4:00 PM–11:00 PM' },
    duration: { ar: '٣ أيام', en: '3 days' },
    location: RIYADH_LOCATION,
    description: {
      ar: 'تدريب لثلاثة أيام يجمع التقنيات النظرية والتطبيقية في العناية بالبشرة والتجميل غير الجراحي.',
      en: 'Three days of training combining theoretical and practical skincare and non-surgical aesthetics techniques.',
    },
  },
  {
    id: 'december-training-hair-amani',
    kind: 'course',
    trackId: 'hair',
    trainerId: 'amani-hair-stylist',
    title: { ar: 'دورة تصفيف الشعر', en: 'Hair Styling Training Course' },
    date: { ar: '١٥–١٧ ديسمبر', en: 'December 15–17' },
    time: { ar: '٩:٠٠ ص – ٣:٠٠ م', en: '9:00 AM–3:00 PM' },
    duration: { ar: '٣ أيام', en: '3 days' },
    location: RIYADH_LOCATION,
    description: {
      ar: 'تدريب لثلاثة أيام يجمع التقنيات النظرية والتطبيقية في تصفيف الشعر.',
      en: 'Three days of training combining theoretical and practical hair-styling techniques.',
    },
    modulesObjective: {
      ar: 'تزويد المتدربات بالمهارات الاحترافية لتنفيذ التسريحات الأكثر طلباً في السوق وفق المعايير الاحترافية.',
      en: 'To equip trainees with the professional skills to create the styles most in demand in the market, to industry standards.',
    },
    modules: [
      {
        ar: 'تحضير الشعر (الطبيعي والإكستنشن): تقييم حالة الشعر، التنظيف والتحضير، اختيار المنتجات المناسبة، وتجنب الأخطاء الشائعة.',
        en: 'Hair Preparation (Natural and Extensions): assessing hair condition, cleansing and prepping, choosing the right products, and avoiding common mistakes.',
      },
      {
        ar: 'السيشوار والكثافة: الفرش وتقسيم الشعر، تقنيات التجفيف، رفع الجذور، ومعالجة المشكلات.',
        en: 'Blow-Drying and Volume: brushes and sectioning, drying techniques, root lift, and troubleshooting.',
      },
      {
        ar: 'تسريحات الرفع: البنية والتثبيت والحشو، مع تطبيق عملي لتسريحتين.',
        en: 'Updos: structure, securing and padding, with two hands-on styles.',
      },
      {
        ar: 'التسريحات النازلة: الانسياب والتوازن، الموجات، واللمسة النهائية، مع تطبيق عملي لتسريحتين.',
        en: 'Down Styles: flow and balance, waves, and finishing, with two hands-on styles.',
      },
      {
        ar: 'موجات السوق الأكثر طلباً: أنواع الموجات، اختيار الأدوات، والتحكم في نمط الموجة، مع تطبيق عملي لتسريحتين.',
        en: 'Market-Favorite Waves: wave types, tool selection, and control of wave pattern, with two hands-on styles.',
      },
      {
        ar: 'الستايل الريترو: المفهوم، التقنية خطوة بخطوة، والتثبيت.',
        en: 'Retro Style: concept, step-by-step technique, and setting.',
      },
      {
        ar: 'الأدوات والمنتجات: الاستخدام الآمن للمعدات واختيار الأداة والمنتج المناسب لكل تقنية.',
        en: 'Tools and Products: safe use of equipment and choosing the right tool and product for each technique.',
      },
      {
        ar: 'أساسيات الممارسة الاحترافية: التقسيم، إخفاء الحشو، النظافة، ومعايير الجودة.',
        en: 'Professional Practice Essentials: sectioning, concealing padding, hygiene, and quality standards.',
      },
    ],
  },
  {
    id: 'december-training-makeup-rira',
    kind: 'course',
    trackId: 'makeup',
    trainerId: 'rira-beauty',
    title: { ar: 'دورة فنون المكياج ومكياج المناسبات', en: 'Makeup Artistry & Occasion Makeup Course' },
    date: { ar: '١٥–١٧ ديسمبر', en: 'December 15–17' },
    time: { ar: '٤:٠٠ م – ١١:٠٠ م', en: '4:00 PM–11:00 PM' },
    duration: { ar: '٣ أيام', en: '3 days' },
    location: RIYADH_LOCATION,
    description: {
      ar: 'تدريب لثلاثة أيام يجمع التقنيات النظرية والتطبيقية في فنون المكياج ومكياج المناسبات.',
      en: 'Three days of training combining theoretical and practical makeup artistry and occasion makeup techniques.',
    },
  },
  {
    id: 'december-masterclass-hair-hatamov',
    kind: 'masterclass',
    trackId: 'hair',
    trainerId: 'hatamov-tuksir',
    title: { ar: 'ماستر كلاس تصفيف الشعر', en: 'Hair Styling Masterclass' },
    date: { ar: '١٩ ديسمبر', en: 'December 19' },
    time: { ar: '٩:٠٠ ص – ٣:٠٠ م', en: '9:00 AM–3:00 PM' },
    duration: { ar: 'يوم واحد', en: '1 day' },
    location: RIYADH_LOCATION,
    description: {
      ar: 'ماستر كلاس ليوم واحد يركّز على تقنيات ومعايير تصفيف الشعر التي تؤكد عليها المسابقة ومعايير التحكيم المتوقعة.',
      en: 'A one-day masterclass focused on hair-styling techniques and standards emphasized in the competition and expected judging criteria.',
    },
  },
  {
    id: 'december-masterclass-hair-amani',
    kind: 'masterclass',
    trackId: 'hair',
    trainerId: 'amani-hair-stylist',
    title: { ar: 'ماستر كلاس تصفيف الشعر', en: 'Hair Styling Masterclass' },
    date: { ar: '١٩ ديسمبر', en: 'December 19' },
    time: { ar: '٤:٠٠ م – ١١:٠٠ م', en: '4:00 PM–11:00 PM' },
    duration: { ar: 'يوم واحد', en: '1 day' },
    location: RIYADH_LOCATION,
    description: {
      ar: 'ماستر كلاس ليوم واحد يركّز على تقنيات ومعايير تصفيف الشعر التي تؤكد عليها المسابقة ومعايير التحكيم المتوقعة.',
      en: 'A one-day masterclass focused on hair-styling techniques and standards emphasized in the competition and expected judging criteria.',
    },
  },
  {
    id: 'december-masterclass-skincare-mansoura',
    kind: 'masterclass',
    trackId: 'skincare',
    trainerId: 'mansoura-ben-soltana',
    title: { ar: 'ماستر كلاس العناية بالبشرة والتجميل غير الجراحي', en: 'Skincare & Non-Surgical Aesthetics Masterclass' },
    date: { ar: '٢٠ ديسمبر', en: 'December 20' },
    time: { ar: '٩:٠٠ ص – ٣:٠٠ م', en: '9:00 AM–3:00 PM' },
    duration: { ar: 'يوم واحد', en: '1 day' },
    location: RIYADH_LOCATION,
    description: {
      ar: 'ماستر كلاس ليوم واحد يركّز على تقنيات ومعايير العناية بالبشرة والتجميل غير الجراحي التي تؤكد عليها المسابقة ومعايير التحكيم المتوقعة.',
      en: 'A one-day masterclass focused on skincare and non-surgical aesthetics techniques and standards emphasized in the competition and expected judging criteria.',
    },
  },
  {
    id: 'december-masterclass-makeup-rira',
    kind: 'masterclass',
    trackId: 'makeup',
    trainerId: 'rira-beauty',
    title: { ar: 'ماستر كلاس المكياج', en: 'Makeup Masterclass' },
    date: { ar: '٢٠ ديسمبر', en: 'December 20' },
    time: { ar: '٤:٠٠ م – ١١:٠٠ م', en: '4:00 PM–11:00 PM' },
    duration: { ar: 'يوم واحد', en: '1 day' },
    location: RIYADH_LOCATION,
    description: {
      ar: 'ماستر كلاس ليوم واحد يركّز على تقنيات ومعايير المكياج التي تؤكد عليها المسابقة ومعايير التحكيم المتوقعة.',
      en: 'A one-day masterclass focused on makeup techniques and standards emphasized in the competition and expected judging criteria.',
    },
  },
  {
    id: 'december-masterclass-festival',
    kind: 'festival',
    presenterLabel: { ar: 'مجموعة من خبراء التجميل الدوليين', en: 'A group of international beauty experts' },
    title: { ar: 'مهرجان الماستر كلاس الدولي', en: 'International Masterclass Festival' },
    date: { ar: '٢١ ديسمبر', en: 'December 21' },
    time: { ar: '٩:٠٠ ص – ٨:٠٠ م', en: '9:00 AM–8:00 PM' },
    duration: { ar: 'يوم واحد', en: '1 day' },
    location: RIYADH_LOCATION,
    description: {
      ar: 'مهرجان مع مجموعة من خبراء التجميل الدوليين، يركّز على التقنيات والمعايير التي تؤكد عليها المسابقة ومعايير التحكيم المتوقعة.',
      en: 'A festival with a group of international beauty experts, focused on techniques and standards emphasized in the competition and expected judging criteria.',
    },
  },
]

export const PREVIOUS_GUEST_TRAINERS: GuestMasterItem[] = [
  {
    id: 'farrukh-shamuratov',
    name: { ar: 'فاروق شاموراتوف', en: 'Farrukh Shamuratov' },
    specialty: {
      ar: 'مصفف شعر عالمي اشتهر بابتكار أسلوب «هندسة الشعر» وتسريحات ثلاثية الأبعاد، وحصد ألقاباً دولية في أوروبا وروسيا.',
      en: 'World-renowned hairstylist known for “Hair Geometry” and 3D styles, with multiple international titles in Europe and Russia.',
    },
    country: { ar: 'استضافة دولية سابقة', en: 'Previous international guest' },
  },
  {
    id: 'georgiy-kot',
    name: { ar: 'جورجي كوت', en: 'Georgiy Kot' },
    specialty: {
      ar: 'مصفف شعر وفنان تجميل روسي، ومؤسس الأكاديمية الدولية لجورجي كوت.',
      en: 'Russian hairstylist and beauty artist; founder of the Georgiy Kot International Beauty Academy.',
    },
    country: { ar: 'استضافة دولية سابقة', en: 'Previous international guest' },
  },
  {
    id: 'jemshit-mavlyanov',
    name: { ar: 'جيمشيت مافليانوف', en: 'Jemshit Mavlyanov' },
    specialty: {
      ar: 'بطل العالم في تصفيف الشعر (OMC)، ويشتهر بدقة الضفائر والتسريحات الكلاسيكية والعرائسية.',
      en: 'OMC World Champion known for precision braids and classic and bridal styling.',
    },
    country: { ar: 'استضافة دولية سابقة', en: 'Previous international guest' },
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
    categoryLabel: { ar: 'للمتدربات · نصائح فريق التدريب', en: 'For Trainees · Trainer Tips' },
    title: {
      ar: '5 أخطاء تطيح فيها المبتدئات في أول سنة — وكيف تتجاوزينها بذكاء وثقة',
      en: '5 Mistakes Beginners Make in Their First Year—and How to Outsmart Them',
    },
    excerpt: {
      ar: 'بقلم مدربين ومدربات: خلاصة صريحة لأكثر التحديات التي تواجه المتدربات في بداياتهن، وكيفية تحويلها إلى خبرة وثقة مهنية.',
      en: 'Written by a trainer: an honest guide to common early-career missteps and how to turn each one into calm professional confidence.',
    },
    readTime: { ar: '٥ دقائق قراءة', en: '5 min read' },
    date: { ar: '٢٠٢٦', en: '2026' },
    author: { ar: 'بقلم فريق التدريب في Top Beauty', en: 'By the Top Beauty Training Team' },
    image: '/images/academy-makeup.jpg',
    paragraphs: [
      {
        ar: 'السنة الأولى في عالم التجميل هي السنة اللي تتشكل فيها هويتك المهنية. كثير من المبتدئات يظنون إن كثرة الأدوات والمنتجات هي سر التميز، بينما السر الحقيقي يبدأ من فهم البشرة أو الشعر وإتقان الأساسيات بيد ثابتة.',
        en: 'Your first year in beauty shapes your professional identity. Many beginners assume owning endless products guarantees excellence, when real mastery starts with understanding fundamentals and steady hands-on technique.',
      },
      {
        ar: 'من أبرز الأخطاء أيضاً استعجال النتائج أو مقارنة بدايتك بمسيرة خبيرة لها عشرات السنين. تذكري دائماً نصيحة مدربينا ومدرباتنا: الجودة والاحترافية خط أحمر، وكل تدريب عملي صادق يبني لك سمعة تدوم لسنوات.',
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
      ar: `من متدربة تحمل شغفاً كبيراً بلا خبرة سابقة، إلى واحدة من بين ${BRAND_CONTACT.certifiedGraduatesCount} خريجة معتمدة بنين أسماءهن بثقة في السوق السعودي.`,
      en: `How an aspiring beginner joined ${BRAND_CONTACT.certifiedGraduatesCount}+ certified Top Beauty graduates to build a sought-after reputation in Saudi Arabia.`,
    },
    readTime: { ar: '٤ دقائق قراءة', en: '4 min read' },
    date: { ar: '٢٠٢٦', en: '2026' },
    author: { ar: 'مجتمع خريجات Top Beauty', en: 'Top Beauty Alumni Community' },
    image: '/images/academy-hair-masterclass.jpg',
    paragraphs: [
      {
        ar: 'دخلت القاعة وفي داخلها سؤال واحد: «هل أقدر فعلاً أبني اسمي من الصفر؟». مع التدريب التطبيقي المتدرج وإرشاد المدربين والمدربات خطوة بخطوة، بدأت تتقن التقنيات وتفهم سر اللمسة النظيفة المتقنة.',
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
      ar: 'ضمن استراتيجية توب بيوتي في استقطاب نخبة من خبراء وخبيرات التجميل حول العالم، قدمت هذه الفعالية في دبي تجربة تعليمية متكاملة جمعت بين العرض المسرحي المباشر والتطبيق المهني وتسليم الشهادات.',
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
      ar: 'سلسلة دورات تدريبية معتمدة في الرياض جمعت مئات المتدربات مع مدربين ومدربات دوليين في تجربة عملية مباشرة.',
      en: 'A flagship series of accredited Riyadh training cohorts uniting hundreds of trainees with global specialists.',
    },
    details: {
      ar: `تُعد دورات الرياض القلب النابض لأكاديمية توب بيوتي، حيث ساهمت في تخريج أكثر من ${BRAND_CONTACT.certifiedGraduatesCount} متدربة حاصلة على شهادات الأكاديمية المعتمدة.`,
      en: `Riyadh cohorts form the beating heart of Top Beauty Academy, contributing to over ${BRAND_CONTACT.certifiedGraduatesCount} certified graduates.`,
    },
    metrics: [
      { label: { ar: 'المقر', en: 'Hub' }, value: 'Riyadh' },
      { label: { ar: 'الاعتماد', en: 'Accredited' }, value: 'TVTC' },
      { label: { ar: 'الخريجات', en: 'Graduates' }, value: `${BRAND_CONTACT.certifiedGraduatesCount}+` },
    ],
    highlights: [
      { ar: 'تطبيق عملي مباشر بإشراف نخبة من المدربين والمدربات والخبراء والخبيرات الدوليين', en: 'Supervised studio practice led by international mentors' },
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
      ar: 'صُممت هذه النسخ لتمكين المتدربات من تجربة أحدث المستحضرات الاحترافية والتفاعل المباشر مع المدربين والمدربات الدوليين.',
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
      { ar: 'تغطية محتوى احترافية أثناء استخدام المدربين والمدربات الدوليين للمنتج', en: 'Authentic content capture with international educators' },
      { ar: 'مزايا حصرية لخريجات الأكاديمية ومجتمع الصالونات', en: 'Exclusive alumni & salon network privileges' },
    ],
  },
  {
    id: 'corporate',
    badge: { ar: 'للصالونات والمشاغل', en: 'Private Salon B2B' },
    title: { ar: 'الدورات الخاصة لدى مقر الصالون', en: 'Private On-Site Salon Training' },
    desc: {
      ar: 'إرسال فريق من المدربين والمدربات لتقديم دورات خاصة ومفصلة لكبار الصالونات والمشاغل في مقرهم.',
      en: 'Dispatching elite trainers directly to premier salons and beauty centers for private team upskilling.',
    },
    featured: false,
    perks: [
      { ar: 'تنسيق مرن للمحاور والمواعيد بما يناسب فريق الصالون', en: 'Tailored curriculum & scheduling around your salon operations' },
      { ar: 'إشراف مدربين ومدربات دوليين في المكياج أو الشعر أو البشرة', en: 'Led by international specialists in makeup, hair, or skincare' },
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
      ar: `تفتخر أكاديمية توب بيوتي بتخريج ${BRAND_CONTACT.certifiedGraduatesCount} متدربة حاصلة على شهادات ودورات الأكاديمية المعتمدة، يمارسن شغفهن اليوم بثقة واحترافية.`,
      en: `Top Beauty Academy proudly celebrates ${BRAND_CONTACT.certifiedGraduatesCount} certified graduates who have completed our accredited training programs.`,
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

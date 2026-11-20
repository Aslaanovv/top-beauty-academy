import type {
  BilingualText,
  BlogPostItem,
  CourseItem,
  PagePath,
  PartnerItem,
  PortfolioProject,
  ServicePillar,
  TrainerItem,
} from '../types'

export const BRAND_CONTACT = {
  phoneDisplay: '+966 50 543 8999',
  phoneRaw: '+966505438999',
  whatsappUrl: 'https://wa.me/966505438999',
  email: 'info@topevents-sa.com',
  companyProfilePdf: '/files/top-beauty-company-profile.pdf',
  tagline: 'BEAUTY • EDUCATION • EXPERTISE',
  headquarters: {
    ar: 'الرياض، المملكة العربية السعودية',
    en: 'Riyadh, Kingdom of Saudi Arabia',
  },
  parentBrand: {
    ar: 'توب إيفنت | توب بيوتي',
    en: 'Top Events | Top Beauty',
  },
} as const

export const NAV_ITEMS: Array<{
  path: PagePath
  label: BilingualText
  shortDesc: BilingualText
}> = [
  {
    path: '/',
    label: { ar: 'الرئيسية', en: 'Home' },
    shortDesc: { ar: 'نظرة شاملة على توب بيوتي', en: 'Top Beauty Academy overview' },
  },
  {
    path: '/about',
    label: { ar: 'من نحن', en: 'About Us' },
    shortDesc: { ar: 'نبذتنا، رؤيتنا، وأهدافنا', en: 'Our story, vision & mission' },
  },
  {
    path: '/courses',
    label: { ar: 'الدورات', en: 'Courses' },
    shortDesc: { ar: 'البرامج والدورات المعتمدة', en: 'TVTC-accredited beauty programs' },
  },
  {
    path: '/trainers',
    label: { ar: 'المدربين', en: 'Trainers' },
    shortDesc: { ar: 'نخبة خبراء التجميل حول العالم', en: 'Global beauty experts & educators' },
  },
  {
    path: '/portfolio',
    label: { ar: 'سابقة الأعمال', en: 'Portfolio' },
    shortDesc: { ar: 'مشاريع مختارة وفعاليات سابقة', en: 'Selected milestones & past events' },
  },
  {
    path: '/accreditations',
    label: { ar: 'الاعتمادات', en: 'Accreditations' },
    shortDesc: { ar: 'اعتماد المؤسسة العامة للتدريب التقني والمهني', en: 'Official TVTC accreditation & standards' },
  },
  {
    path: '/partners',
    label: { ar: 'شركاؤنا', en: 'Partners' },
    shortDesc: { ar: 'شركاؤنا ورعاتنا وفرص الرعاية', en: 'Partners, sponsors & brand activation' },
  },
  {
    path: '/affiliate',
    label: { ar: 'تسويق بالعمولة', en: 'Affiliate' },
    shortDesc: { ar: 'برنامج سفراء وشركاء التسويق', en: 'Ambassador & affiliate rewards' },
  },
  {
    path: '/blog',
    label: { ar: 'المدونة', en: 'Blog' },
    shortDesc: { ar: 'مقالات وتقنيات عالم الجمال', en: 'Beauty education & industry insights' },
  },
  {
    path: '/contact',
    label: { ar: 'تواصل معنا', en: 'Contact' },
    shortDesc: { ar: 'التسجيل، الشراكات، والتواصل المباشر', en: 'Enrollment, partnerships & contact' },
  },
]

export const ABOUT_CONTENT = {
  sectionTag: { ar: 'نبذة | 01', en: 'PROFILE | 01' },
  headline: { ar: 'من نحن؟', en: 'Who Are We?' },
  subheadline: { ar: 'نصنع مساحة للتعلّم والتميّز', en: 'Creating a Space for Learning and Excellence' },
  brandTitle: { ar: 'توب بيوتي', en: 'Top Beauty' },
  summary: {
    ar: 'منصة وأكاديمية تدريبية معتمدة من المؤسسة العامة للتدريب التقني والمهني متخصصة في صناعة الجمال، تجمع بين التدريب الاحترافي والخبرات الدولية والفعاليات النوعية.',
    en: 'An accredited training platform and academy certified by the Technical and Vocational Training Corporation (TVTC), specializing in the beauty industry—uniting professional training, international expertise, and signature events.',
  },
  visionTitle: { ar: 'رؤيتنا', en: 'Our Vision' },
  visionText: {
    ar: 'تقديم منصة دولية متخصصة في صناعة الجمال تجمع المهارة والإبداع والحضور الجماهيري، وتحول التنافس المهني إلى تجربة قابلة للرعاية والتفعيل التجاري.',
    en: 'To deliver an international platform specialized in the beauty industry that unites skill, creativity, and live audience engagement—transforming professional competition into a sponsorable and commercially activatable experience.',
  },
  expertsStatement: {
    ar: 'نعمل على استقطاب نخبة من كبار خبراء التجميل حول العالم لتقديم تجارب تعليمية وتطبيقية تسهم في تطوير مهارات الممارسين والارتقاء بالمستوى المهني في قطاع الجمال.',
    en: 'We attract an elite selection of top beauty experts from around the world to deliver educational and hands-on experiences that elevate practitioners’ skills and raise professional standards across the beauty sector.',
  },
  closingStatement: {
    ar: 'نسعد بالتعاون معكم، ونتطلع إلى شراكات مثمرة وفرص واعدة في عالم الجمال',
    en: 'We are delighted to collaborate with you, and look forward to fruitful partnerships and promising opportunities in the world of beauty.',
  },
  goals: [
    {
      id: 'empower',
      verb: { ar: 'تمكين', en: 'Empower' },
      desc: {
        ar: 'المتخصصين في مجالات الجمال وتطوير أدواتهم المهنية والتقنية وفق أحدث المعايير العالمية.',
        en: 'Specialists across beauty disciplines by advancing their professional and technical mastery to global standards.',
      },
      shortDesc: { ar: 'المتخصصين في مجالات الجمال', en: 'Specialists in beauty fields' },
    },
    {
      id: 'create',
      verb: { ar: 'خلق', en: 'Create' },
      desc: {
        ar: 'بيئة احترافية تجمع التدريب بالشراكات التجارية وتفتح آفاق النمو للممارسين ورواد القطاع.',
        en: 'A professional ecosystem uniting accredited training with strategic commercial partnerships.',
      },
      shortDesc: {
        ar: 'بيئة احترافية تجمع التدريب بالشراكات التجارية',
        en: 'A professional environment uniting training with commercial partnerships',
      },
    },
    {
      id: 'support',
      verb: { ar: 'دعم', en: 'Support' },
      desc: {
        ar: 'العلامات التجارية وتعزيز حضورها المباشر أمام جمهور متخصص من الخبراء والممارسين وصناع القرار.',
        en: 'Beauty brands and strengthen their presence directly in front of practitioners, salon leaders, and audiences.',
      },
      shortDesc: {
        ar: 'العلامات التجارية وتعزيز حضورها',
        en: 'Brands and strengthening their market presence',
      },
    },
  ],
} as const

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'makeup',
    number: '01',
    title: { ar: 'التجميل والمكياج', en: 'Makeup & Beauty Artistry' },
    shortDesc: {
      ar: 'تقنيات المكياج الاحترافي وتطبيقاته.',
      en: 'Professional makeup techniques and practical applications.',
    },
    longDesc: {
      ar: 'برامج تدريبية وتطبيقية متكاملة تغطي أسس وتقنيات المكياج الاحترافي، مكياج العرائس والسهرات، مكياج التصوير والإضاءة المسرحية، ودراسة ملامح الوجه ودرجات البشرة المتنوعة.',
      en: 'Comprehensive hands-on programs covering foundational and advanced makeup artistry, bridal and luxury evening looks, studio/stage lighting mastery, and facial morphology.',
    },
    outcomes: [
      { ar: 'إتقان دمج الأساس والكونتور الاحترافي لمختلف أشكال الوجوه', en: 'Master complexion blending & structural contouring' },
      { ar: 'تنفيذ إطلالات العرائس والمناسبات بثبات عالٍ أمام الكاميرا', en: 'Execute long-wear bridal & camera-ready editorial looks' },
      { ar: 'الالتزام بمعايير التعقيم وتجهيز حقيبة خبير التجميل المحترف', en: 'Professional hygiene protocols & pro kit curation' },
    ],
    image: '/images/academy-makeup.jpg',
  },
  {
    id: 'hair',
    number: '02',
    title: { ar: 'تصفيف الشعر', en: 'Hair Styling & Couture' },
    shortDesc: {
      ar: 'أساليب التصفيف والتقنيات الحديثة.',
      en: 'Modern hairstyling methods and advanced techniques.',
    },
    longDesc: {
      ar: 'دورات وماستركلاس متخصصة بإشراف خبراء دوليين لتعلم أحدث أساليب تصفيف الشعر، التسريحات المرفوعة والويفي العصري، تقنيات القص والصبغات الاحترافية، ومعالجات الشعر المتقدمة.',
      en: 'Specialized courses and international masterclasses teaching modern hairstyling, bridal updos, contemporary waves, precision cutting, professional colorimetry, and hair treatments.',
    },
    outcomes: [
      { ar: 'تطبيق أحدث تقنيات التسريحات العالمية والمرفوعة بدقة فنية', en: 'Execute modern international updos & couture styling' },
      { ar: 'التعامل الاحترافي مع مختلف أنواع وملمس الشعر والأدوات الحرارية', en: 'Master hair texture prep & thermal tool architecture' },
      { ar: 'فهم علوم الصبغات والدمج اللوني وحماية ألياف الشعر', en: 'Understand color theory, toning & fiber protection' },
    ],
    image: '/images/academy-hair-masterclass.jpg',
  },
  {
    id: 'skincare',
    number: '03',
    title: { ar: 'العناية بالبشرة', en: 'Professional Skincare' },
    shortDesc: {
      ar: 'ممارسات العناية بالبشرة وتقنياتها.',
      en: 'Skincare practices and professional techniques.',
    },
    longDesc: {
      ar: 'تأهيل عملي وعلمي في ممارسات العناية بالبشرة، تشخيص أنواع البشرة ومشكلاتها، بروتوكولات التنظيف العميق والترطيب المهني، واختيار المكونات الفعالة داخل مراكز التجميل.',
      en: 'Scientific and hands-on qualification in skin analysis, deep cleansing protocols, barrier hydration rituals, and active ingredient selection for beauty centers.',
    },
    outcomes: [
      { ar: 'تحليل أنواع البشرة وبناء جدول جلسات عناية مخصص', en: 'Accurate skin type analysis & customized facial plans' },
      { ar: 'إتقان جلسات التنظيف المهني والتقشير السطحي الآمن والترطيب', en: 'Perform professional deep-cleansing & hydration protocols' },
      { ar: 'قراءة تراكيب المستحضرات وتوجيه العميلة للروتين المنزلي الصحيح', en: 'Ingredient literacy & client home-care consultation' },
    ],
    image: '/images/academy-skincare.jpg',
  },
  {
    id: 'non-surgical',
    number: '04',
    title: { ar: 'التجميل غير الجراحي', en: 'Non-Surgical Aesthetics' },
    shortDesc: {
      ar: 'التعرف على مجالات وتقنيات التجميل غير الجراحي.',
      en: 'Exploring non-surgical cosmetic fields and modern technologies.',
    },
    longDesc: {
      ar: 'برامج معرفية وتقنية متخصصة للتعرف على أحدث مجالات وتقنيات التجميل غير الجراحي، آليات عمل الأجهزة التجميلية الحديثة، استشارات التجميل، ومعايير السلامة المهنية في القطاع.',
      en: 'Specialized educational programs exploring modern non-surgical aesthetic fields, contemporary cosmetic device principles, aesthetic consultation skills, and safety standards.',
    },
    outcomes: [
      { ar: 'فهم شامل لمجالات وتقنيات التجميل غير الجراحي الحديثة وتطبيقاتها', en: 'Comprehensive grasp of modern non-surgical aesthetic modalities' },
      { ar: 'التعرف على آليات عمل تقنيات تجديد البشرة والأجهزة غير الجراحية', en: 'Understand non-invasive skin rejuvenation device technologies' },
      { ar: 'تطوير مهارات الاستشارة التجميلية المهنية ومعايير الجودة والسلامة', en: 'Build professional aesthetic consultation & safety excellence' },
    ],
    image: '/images/clinical-brand-tech.jpg',
  },
]

export const ACADEMY_COURSES: CourseItem[] = [
  {
    id: 'hair-masterclass-pro',
    trackId: 'hair',
    badgeNumber: '02',
    title: {
      ar: 'ماستركلاس تصفيف الشعر الاحترافي والتسريحات الحديثة',
      en: 'Professional Hair Styling & Modern Updos Masterclass',
    },
    subtitle: {
      ar: 'تدريب تطبيقي مكثف على أحدث أساليب التصفيف العالمية وتسريحات العرائس والمناسبات بإشراف خبراء دوليين.',
      en: 'Intensive hands-on masterclass in modern couture styling, bridal updos, and stage techniques led by international experts.',
    },
    duration: { ar: '٥ أيام مكثفة', en: '5 Intensive Days' },
    hours: 30,
    mode: { ar: 'حضوري تطبيقي + عرض مسرحي مباشر', en: 'Hands-on Studio + Live Stage Demo' },
    location: { ar: 'الرياض', en: 'Riyadh' },
    level: { ar: 'جميع المستويات (ممارسون ومبتدئون)', en: 'All Levels (Practitioners & Rising Stylists)' },
    price: 3200,
    accredited: true,
    featured: true,
    image: '/images/event-riyadh-2.jpg',
    whoIsItFor: {
      ar: 'مصففات ومصففو الشعر، خبيرات العرائس، وأصحاب الصالونات الراغبين في مواكبة أحدث تقنيات التصفيف العالمية.',
      en: 'Hairstylists, bridal specialists, and salon owners seeking cutting-edge international styling techniques.',
    },
    modules: [
      { ar: 'تأسيس وتحضير الشعر بمختلف أنواعه لضمان ثبات التسريحة لساعات طويلة', en: 'Structural hair prep & foundation for long-lasting hold' },
      { ar: 'تقنيات الويفي العصري والريترو والتسريحات المرفوعة الفاخرة', en: 'Contemporary waves, Hollywood glam & haute bridal updos' },
      { ar: 'أسرار التقسيم الهندسي وبناء الحجم (Volume) بانسيابية طبيعية', en: 'Geometric sectioning & weightless architectural volume' },
      { ar: 'تطبيق عملي كامل لكل متدربة مع تقييم مباشر وشهادة معتمدة', en: 'Supervised hands-on mannequin/model workshop & certification' },
    ],
  },
  {
    id: 'makeup-diploma',
    trackId: 'makeup',
    badgeNumber: '01',
    title: {
      ar: 'دورة تقنيات المكياج الاحترافي ومكياج العرائس',
      en: 'Professional & Bridal Makeup Artistry Program',
    },
    subtitle: {
      ar: 'إتقان فنون الدمج، تصحيح الملامح، وتطبيق مكياج السهرات والعرائس وفق أعلى المعايير المهنية.',
      en: 'Master complexion perfection, facial sculpting, and signature bridal & evening artistry.',
    },
    duration: { ar: '٢ أسبوع (٤٠ ساعة تدريبية)', en: '2 Weeks (40 Training Hours)' },
    hours: 40,
    mode: { ar: 'حضوري · تدريب عملي متكامل', en: 'In-Person · Hands-on Atelier' },
    location: { ar: 'الرياض', en: 'Riyadh' },
    level: { ar: 'تأسيسي إلى متقدم', en: 'Foundational to Advanced' },
    price: 3800,
    accredited: true,
    featured: true,
    image: '/images/academy-makeup.jpg',
    whoIsItFor: {
      ar: 'الراغبات في احتراف مهنة الميكب آرتست أو تطوير مستواهن المهني للحصول على شهادة معتمدة.',
      en: 'Aspiring and practicing makeup artists looking for accredited professional mastery.',
    },
    modules: [
      { ar: 'تحليل أندرتون البشرة وتهيئتها قبل المكياج لمظهر مخملي متجانس', en: 'Undertone diagnostics & luxury skin preparation' },
      { ar: 'تقنيات الكونتور الكريمي والباودر وإبراز الملامح بدون تكتل', en: 'Seamless cream & powder sculpting techniques' },
      { ar: 'رسمات العيون الكلاسيكية، السموكي الناعم، ومكياج العروس الملكي', en: 'Classic, soft-smoky & royal bridal eye artistry' },
      { ar: 'أخلاقيات المهنة، التعقيم، وتصوير الأعمال لبناء ملف أعمال احترافي', en: 'Hygiene standards, lighting & portfolio photography' },
    ],
  },
  {
    id: 'skincare-specialist',
    trackId: 'skincare',
    badgeNumber: '03',
    title: {
      ar: 'برنامج ممارسات العناية بالبشرة وتقنياتها الحديثة',
      en: 'Professional Skincare Practices & Modern Techniques',
    },
    subtitle: {
      ar: 'تأهيل شامل لأخصائيات البشرة في الفحص الظاهري، جلسات التنظيف العميق، وتطبيق بروتوكولات النضارة المهنية.',
      en: 'Complete qualification in skin analysis, deep facial purification, and professional glow protocols.',
    },
    duration: { ar: '٦ أيام (٣٠ ساعة تدريبية)', en: '6 Days (30 Training Hours)' },
    hours: 30,
    mode: { ar: 'حضوري · نظري وتطبيقي', en: 'In-Person · Theory & Practical' },
    location: { ar: 'الرياض', en: 'Riyadh' },
    level: { ar: 'تأسيسي ومهني', en: 'Professional Track' },
    price: 2950,
    accredited: true,
    featured: true,
    image: '/images/academy-skincare.jpg',
    whoIsItFor: {
      ar: 'أخصائيات البشرة، العاملات في مراكز التجميل والسبا، والراغبات في دخول قطاع العناية بالبشرة باحترافية.',
      en: 'Estheticians, spa/salon practitioners, and newcomers entering professional skincare.',
    },
    modules: [
      { ar: 'تشريح طبقات البشرة وتصنيف أنواعها ومشكلات الجفاف والتصبغ والمسام', en: 'Skin anatomy, classification & common condition assessment' },
      { ar: 'خطوات جلسة التنظيف العميق المهني واستخدام البخار والأقنعة العلاجية', en: 'Step-by-step professional facial extraction & mask therapy' },
      { ar: 'تقنيات المساج اللمفاوي للوجه لتحفيز الدورة الدموية والنضارة', en: 'Facial lymphatic massage & lifting touch techniques' },
      { ar: 'اختيار السيرومات والمواد الفعالة وبناء خطة عناية متكاملة للعميلة', en: 'Active serums selection & personalized home-care plans' },
    ],
  },
  {
    id: 'non-surgical-intro',
    trackId: 'non-surgical',
    badgeNumber: '04',
    title: {
      ar: 'البرنامج التخصصي في مجالات وتقنيات التجميل غير الجراحي',
      en: 'Non-Surgical Aesthetics Fields & Technologies Program',
    },
    subtitle: {
      ar: 'التعرف العلمي والمهني على أحدث مجالات التجميل غير الجراحي، تقنيات الأجهزة الحديثة، وإدارة استشارات التجميل.',
      en: 'In-depth educational program covering modern non-surgical aesthetic modalities, device technologies, and client consultation.',
    },
    duration: { ar: '٤ أيام (٢٠ ساعة تدريبية)', en: '4 Days (20 Training Hours)' },
    hours: 20,
    mode: { ar: 'حضوري وتفاعلي مع خبراء الاختصاص', en: 'In-Person Interactive Seminar' },
    location: { ar: 'الرياض', en: 'Riyadh' },
    level: { ar: 'مهني وتطويري', en: 'Professional Development' },
    price: 2650,
    accredited: true,
    featured: false,
    image: '/images/clinical-brand-tech.jpg',
    whoIsItFor: {
      ar: 'المنسقون والمستشارون في مراكز التجميل، أخصائيات العناية، والمهتمون بفهم منظومة التجميل غير الجراحي الحديث.',
      en: 'Aesthetic coordinators, beauty center specialists, and practitioners expanding into non-surgical aesthetics.',
    },
    modules: [
      { ar: 'خريطة مجالات التجميل غير الجراحي الحديثة والفرق بين التقنيات المختلفة', en: 'Landscape of modern non-surgical aesthetic procedures' },
      { ar: 'مبادئ عمل أجهزة نضارة وشد البشرة غير الجراحية وتطبيقاتها الآمنة', en: 'Principles of non-invasive skin tightening & rejuvenation systems' },
      { ar: 'مهارات تقييم احتياج العميل وتقديم الاستشارة المهنية الموثوقة', en: 'Client assessment, expectation management & ethical consultation' },
      { ar: 'بروتوكولات العناية قبل وبعد الإجراءات التجميلية غير الجراحية', en: 'Pre- and post-procedure skincare support protocols' },
    ],
  },
  {
    id: 'hair-color-science',
    trackId: 'hair',
    badgeNumber: '02',
    title: {
      ar: 'دورة تقنيات الصبغات والبالياج ومعالجات الشعر الاحترافية',
      en: 'Advanced Colorimetry, Balayage & Hair Recovery Course',
    },
    subtitle: {
      ar: 'إتقان الدمج اللوني، سحب اللون الآمن، البالياج الأوروبي، وبروتوكولات ترميم الشعر بالتعاون مع علامات عالمية.',
      en: 'Master color formulation, safe lightening, dimensional balayage, and molecular hair repair.',
    },
    duration: { ar: '٥ أيام (٢٨ ساعة تدريبية)', en: '5 Days (28 Training Hours)' },
    hours: 28,
    mode: { ar: 'حضوري · ورش تطبيقية عملية', en: 'Hands-on Color Studio' },
    location: { ar: 'الرياض', en: 'Riyadh' },
    level: { ar: 'متوسط إلى متقدم', en: 'Intermediate to Advanced' },
    price: 3450,
    accredited: true,
    featured: false,
    image: '/images/academy-hair-masterclass.jpg',
    whoIsItFor: {
      ar: 'أخصائيات الشعر والصبغات الراغبات في احتراف التصحيح اللوني وتقنيات التفتيح الآمن.',
      en: 'Colorists and hairstylists seeking mastery in color correction and safe blonding.',
    },
    modules: [
      { ar: 'دائرة الألوان الاحترافية ومعادلات التونر وتصحيح الألوان غير المرغوبة', en: 'Color wheel mathematics, toning formulas & color correction' },
      { ar: 'تقنيات البالياج الحر والـ AirTouch والدمج الجذري الناعم', en: 'Freehand balayage, AirTouch & seamless root-melt transitions' },
      { ar: 'حماية الروابط الداخلية للشعر أثناء التفتيح والمعالجات المغذية', en: 'Bond-building protection & post-color recovery treatments' },
      { ar: 'تطبيق ميداني باستخدام منتجات احترافية عالمية معتمدة', en: 'Practical salon execution using global professional haircare lines' },
    ],
  },
  {
    id: 'editorial-glam-workshop',
    trackId: 'makeup',
    badgeNumber: '01',
    title: {
      ar: 'ورشة المكياج الإبداعي والـ Master Stage للمحترفين',
      en: 'Creative Stage & Editorial Makeup Master Workshop',
    },
    subtitle: {
      ar: 'ورشة متقدمة للممارسين لصقل اللمسة الإبداعية، سرعة الإنجاز في المواسم، والتعامل مع إضاءة المسرح والتصوير.',
      en: 'Advanced workshop refining creative signature looks, high-season speed, and HD stage/camera perfection.',
    },
    duration: { ar: '٣ أيام مكثفة', en: '3 Intensive Days' },
    hours: 18,
    mode: { ar: 'ماستركلاس تفاعلي مع خبير دولي', en: 'Interactive International Masterclass' },
    location: { ar: 'الرياض · دبي', en: 'Riyadh · Dubai' },
    level: { ar: 'متقدم (للممارسين)', en: 'Advanced Practitioners' },
    price: 2400,
    accredited: true,
    featured: false,
    image: '/images/noir-brand-portrait.jpg',
    whoIsItFor: {
      ar: 'خبيرات المكياج المحترفات الباحثات عن تطوير البصمة الفنية الخاصة والمنافسة في الفعاليات الكبرى.',
      en: 'Experienced makeup artists building an editorial signature and competing at industry events.',
    },
    modules: [
      { ar: 'ابتكار إطلالات البشرة الزجاجية (Glass Skin) والمكياج المخملي الفاخر', en: 'Glass-skin luminosity & velvet haute-couture finishes' },
      { ar: 'تقنيات دمج الألوان الجريئة والكلاسيكية بتوازن احترافي', en: 'Editorial pigment blending & modern eye architecture' },
      { ar: 'إدارة الوقت في مواسم الأعراس والمناسبات والفعاليات الحية', en: 'High-efficiency workflow for bridal seasons & live shows' },
      { ar: 'تصوير اللوك النهائي وبناء الهوية الرقمية لخبير التجميل', en: 'Capturing HD beauty reels & personal brand positioning' },
    ],
  },
]

export const ACADEMY_TRAINERS: TrainerItem[] = [
  {
    id: 'tr-1',
    name: { ar: 'الماستر أليكسي مارتن', en: 'Master Alexei Martin' },
    role: { ar: 'خبير دولي زائر في تصفيف الشعر المسرحي والحديث', en: 'International Guest Master Hairstylist' },
    trackId: 'hair',
    trackLabel: { ar: 'تصفيف الشعر', en: 'Hair Styling' },
    origin: { ar: 'ماستركلاس دبي والرياض', en: 'Dubai & Riyadh Masterclasses' },
    experience: { ar: '+١٦ عاماً من الخبرة الدولية', en: '16+ Years Global Stage Experience' },
    bio: {
      ar: 'قاد عروضاً حية وورش عمل تطبيقية ضمن سلسلة دورات تصفيف الشعر في دبي والرياض، متخصص في القص الهندسي والتسريحات العصرية السريعة.',
      en: 'Headlined live stage demonstrations and hands-on hairstyling masterclasses across Dubai and Riyadh, specializing in modern architectural styling.',
    },
    highlights: [
      { ar: 'مدرب رئيسي في دورة تصفيف الشعر — دبي', en: 'Lead educator at Top Beauty Dubai Hairstyling Course' },
      { ar: 'متخصص في تقنيات التصفيف المسرحي المباشر', en: 'Live stage hairstyling & modern silhouette specialist' },
    ],
    image: '/images/event-dubai.jpg',
  },
  {
    id: 'tr-2',
    name: { ar: 'الماستر إيلينا كوفال', en: 'Master Elena Koval' },
    role: { ar: 'خبيرة دولية في تسريحات العرائس والهوت كوتور', en: 'International Bridal & Haute-Coiffure Educator' },
    trackId: 'hair',
    trackLabel: { ar: 'تصفيف الشعر', en: 'Hair Styling' },
    origin: { ar: 'ماستركلاس الرياض — النسخة الثانية', en: 'Riyadh 2nd Edition Masterclass' },
    experience: { ar: '+١٢ عاماً في تدريب المحترفات', en: '12+ Years Pro Academy Training' },
    bio: {
      ar: 'قدمت تدريباً تطبيقياً مكثفاً للممارسات في الرياض على أحدث تسريحات العرائس المرفوعة وتقنيات بناء الحجم الانسيابي وثبات الخصل.',
      en: 'Delivered intensive hands-on training in Riyadh covering contemporary bridal updos, airy texture control, and long-wear styling.',
    },
    highlights: [
      { ar: 'قدمت دورة تصفيف الشعر — الرياض النسخة الثانية', en: 'Featured trainer — Riyadh Hairstyling 2nd Edition' },
      { ar: 'تطوير مهارات أكثر من ٥٠٠ مصففة شعر في الخليج وأوروبا', en: 'Trained 500+ bridal stylists across GCC & Europe' },
    ],
    image: '/images/event-riyadh-2.jpg',
  },
  {
    id: 'tr-3',
    name: { ar: 'أ. نوف الحربي', en: 'Nouf Al-Harbi' },
    role: { ar: 'مدربة معتمدة في فنون المكياج الاحترافي والسينمائي', en: 'Certified Master Makeup Educator' },
    trackId: 'makeup',
    trackLabel: { ar: 'التجميل والمكياج', en: 'Makeup Artistry' },
    origin: { ar: 'المملكة العربية السعودية · الرياض', en: 'Riyadh, Saudi Arabia' },
    experience: { ar: '+١٠ أعوام خبرة مهنية وتدريبية', en: '10+ Years Pro Artistry & Training' },
    bio: {
      ar: 'مدربة معتمدة متخصصة في تأسيس خبيرات التجميل على تقنيات الدمج الاحترافي، مكياج العرائس الملكي، ومواءمة المكياج مع مختلف درجات البشرة الخليجية.',
      en: 'Certified makeup educator specializing in bridal artistry, flawless complexion engineering, and camera-ready Gulf luxury aesthetics.',
    },
    highlights: [
      { ar: 'مدربة معتمدة في برامج المؤسسة العامة للتدريب التقني والمهني', en: 'Certified trainer for TVTC-accredited beauty programs' },
      { ar: 'إشراف تطبيقي مباشر على مشاريع تخرج المتدربات', en: 'Direct studio mentorship & bridal portfolio coaching' },
    ],
    image: '/images/academy-makeup.jpg',
  },
  {
    id: 'tr-4',
    name: { ar: 'أ. لمى السبيعي', en: 'Lama Al-Subaie' },
    role: { ar: 'أخصائية ومدربة معتمدة في العناية المهنية بالبشرة', en: 'Certified Skincare & Esthetics Educator' },
    trackId: 'skincare',
    trackLabel: { ar: 'العناية بالبشرة', en: 'Skincare' },
    origin: { ar: 'المملكة العربية السعودية · الرياض', en: 'Riyadh, Saudi Arabia' },
    experience: { ar: '+١١ عاماً في علوم البشرة التطبيقية', en: '11+ Years Applied Skincare Education' },
    bio: {
      ar: 'تجمع بين المعرفة العلمية والتطبيق العملي لتدريب أخصائيات البشرة على تحليل البشرة، بروتوكولات التنظيف العميق، ورفع جودة الجلسات في المراكز المتخصصة.',
      en: 'Combines dermal science with studio practice to train estheticians in skin diagnostics, deep cleansing rituals, and treatment excellence.',
    },
    highlights: [
      { ar: 'تصميم حقائب تدريبية عملية في ممارسات العناية بالبشرة', en: 'Curriculum author for hands-on skincare training' },
      { ar: 'تدريب فرق العمل في كبرى مراكز التجميل والسبا', en: 'Corporate trainer for premier Saudi beauty lounges' },
    ],
    image: '/images/academy-skincare.jpg',
  },
  {
    id: 'tr-5',
    name: { ar: 'د. ريم العبدالله', en: 'Dr. Reem Al-Abdullah' },
    role: { ar: 'محاضرة متخصصة في تقنيات ومجالات التجميل غير الجراحي', en: 'Non-Surgical Aesthetics & Device Technology Lecturer' },
    trackId: 'non-surgical',
    trackLabel: { ar: 'التجميل غير الجراحي', en: 'Non-Surgical Aesthetics' },
    origin: { ar: 'الرياض · مؤتمرات التجميل الدولية', en: 'Riyadh · International Aesthetic Forums' },
    experience: { ar: '+١٤ عاماً في القطاع التجميلي', en: '14+ Years Aesthetic Sector Expertise' },
    bio: {
      ar: 'تقدم البرامج المعرفية والتقنية المخصصة لتعريف الممارسين والمنسقين بمجالات التجميل غير الجراحي الحديثة، تقنيات الأجهزة، ومعايير السلامة والجودة.',
      en: 'Leads specialized technical modules introducing practitioners to modern non-surgical aesthetic technologies, safety standards, and client consultation.',
    },
    highlights: [
      { ar: 'متحدثة رئيسية في مؤتمرات وملتقيات صناعة الجمال', en: 'Keynote speaker at regional beauty & innovation conferences' },
      { ar: 'تبسيط أحدث تقنيات التجميل غير الجراحي للممارسين', en: 'Translates complex aesthetic device science into clear practice' },
    ],
    image: '/images/clinical-doctor.jpg',
  },
  {
    id: 'tr-6',
    name: { ar: 'أ. دانة القحطاني', en: 'Dana Al-Qahtani' },
    role: { ar: 'خبيرة الصبغات الاحترافية ومعالجات الشعر المتقدمة', en: 'Master Colorist & Hair Recovery Educator' },
    trackId: 'hair',
    trackLabel: { ar: 'تصفيف الشعر', en: 'Hair Styling' },
    origin: { ar: 'الرياض · شراكات العلامات العالمية', en: 'Riyadh · Global Brand Technical Educator' },
    experience: { ar: '+٩ أعوام في التدريب التقني للشعر', en: '9+ Years Technical Color Education' },
    bio: {
      ar: 'متخصصة في علوم دمج الألوان، البالياج الحديث، وتطبيق بروتوكولات العناية الاحترافية بالتعاون مع أبرز العلامات العالمية الشريكة.',
      en: 'Specializes in color formulation, modern balayage techniques, and salon hair recovery protocols alongside global haircosmetic brands.',
    },
    highlights: [
      { ar: 'ورش عمل تطبيقية بالتعاون مع علامات الشعر العالمية', en: 'Technical workshops featuring Wella & Keune methodologies' },
      { ar: 'تأهيل الممارسات في التصحيح اللوني الآمن', en: 'Specialist in safe blonding & color correction' },
    ],
    image: '/images/academy-hair-masterclass.jpg',
  },
]

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'riyadh-ed1',
    number: '01',
    title: {
      ar: 'دورة تصفيف الشعر — الرياض النسخة الأولى',
      en: 'Hair Styling Course — Riyadh 1st Edition',
    },
    city: { ar: 'الرياض، المملكة العربية السعودية', en: 'Riyadh, Saudi Arabia' },
    edition: { ar: 'النسخة الأولى', en: '1st Edition' },
    category: { ar: 'ماستركلاس تدريبي وتكريم خريجات', en: 'Accredited Masterclass & Graduation' },
    summary: {
      ar: 'الانطلاقة الكبرى لسلسلة دورات تصفيف الشعر الاحترافي في الرياض، جمعت نخبة من المتدربات والممارسات مع خبرات دولية، واختُتمت بحفل تكريم وتوزيع شهادات معتمدة على مسرح توب بيوتي.',
      en: 'The inaugural flagship hairstyling masterclass in Riyadh uniting beauty practitioners with international expertise, culminating in an official certification ceremony on the Top Beauty stage.',
    },
    details: {
      ar: 'مثّلت النسخة الأولى في الرياض محطة تأسيسية بارزة عززت ثقة مجتمع التجميل في المملكة بمنهجية توب بيوتي، حيث تضمنت عروضاً تطبيقية حية، تدريباً عملياً مكثفاً على أحدث تقنيات التصفيف، وتكريماً رسمياً للمتدربات بحضور شركاء النجاح.',
      en: 'Edition 1 set a new benchmark for beauty education in Riyadh—combining live stage artistry, supervised practical workshops, and formal stage recognition for graduating practitioners.',
    },
    metrics: [
      { label: { ar: 'الموقع', en: 'Location' }, value: 'Riyadh' },
      { label: { ar: 'نسبة رضا المتدربات', en: 'Satisfaction' }, value: '99%' },
      { label: { ar: 'مخرجات التدريب', en: 'Outcome' }, value: 'TVTC Cert' },
    ],
    highlights: [
      { ar: 'عروض مسرحية تطبيقية مباشرة لأحدث تقنيات التصفيف', en: 'Live stage demonstrations of modern styling techniques' },
      { ar: 'ورش عمل تفاعلية بإشراف خبراء دوليين', en: 'Interactive hands-on studio sessions with global experts' },
      { ar: 'حفل تكريم وتسليم الشهادات الرسمية للخريجات', en: 'Official stage graduation & certification ceremony' },
    ],
    image: '/images/event-riyadh-1.jpg',
  },
  {
    id: 'dubai-course',
    number: '02',
    title: {
      ar: 'دورة تصفيف الشعر — دبي',
      en: 'Hair Styling Course — Dubai',
    },
    city: { ar: 'دبي، الإمارات العربية المتحدة', en: 'Dubai, UAE' },
    edition: { ar: 'نسخة دولية إقليمية', en: 'Regional International Edition' },
    category: { ar: 'ماستركلاس دولي مباشر', en: 'International Live Masterclass' },
    summary: {
      ar: 'محطة إقليمية متميزة في دبي استقطبت ممارسين وخبراء تجميل من مختلف دول الخليج للتدرب المباشر على أحدث أساليب القص والتصفيف العصري مع نخبة خبراء العالم.',
      en: 'A premier regional milestone in Dubai bringing together GCC beauty practitioners and international master hairstylists for live stage education.',
    },
    details: {
      ar: 'جسّدت دورة دبي رؤية توب بيوتي في تقديم منصة دولية عابرة للحدود في صناعة الجمال، مع عروض تقنية عالية الدقة على الشاشات العملاقة وتفاعل مباشر بين المدرب الدولي والحضور.',
      en: 'The Dubai course embodied Top Beauty’s international vision—delivering high-definition stage breakdowns, contemporary styling mastery, and cross-GCC professional networking.',
    },
    metrics: [
      { label: { ar: 'النطاق', en: 'Scope' }, value: 'GCC & Intl' },
      { label: { ar: 'التدريب', en: 'Format' }, value: 'Live Stage' },
      { label: { ar: 'الخبراء', en: 'Faculty' }, value: 'Global Pro' },
    ],
    highlights: [
      { ar: 'حضور خليجي ودولي واسع من مصففي وخبراء الشعر', en: 'Strong attendance from salon professionals across the GCC' },
      { ar: 'شرح تفصيلي مباشر عبر شاشات عرض احترافية', en: 'Multi-angle live screen demonstrations of intricate styling' },
      { ar: 'تبادل خبرات وشبكة علاقات مهنية إقليمية', en: 'High-value networking among regional beauty leaders' },
    ],
    image: '/images/event-dubai.jpg',
  },
  {
    id: 'riyadh-ed2',
    number: '03',
    title: {
      ar: 'دورة تصفيف الشعر — الرياض النسخة الثانية',
      en: 'Hair Styling Course — Riyadh 2nd Edition',
    },
    city: { ar: 'الرياض، المملكة العربية السعودية', en: 'Riyadh, Saudi Arabia' },
    edition: { ar: 'النسخة الثانية', en: '2nd Edition' },
    category: { ar: 'تدريب متقدم وتقنيات العرائس', en: 'Advanced Bridal & Couture Styling' },
    summary: {
      ar: 'استكمالاً للنجاح الكبير للنسخة الأولى، جاءت النسخة الثانية في الرياض بمحتوى متقدم ركّز على تسريحات العرائس الفاخرة والأساليب الأوروبية الحديثة في التصفيف.',
      en: 'Building on the acclaim of Edition 1, Riyadh’s 2nd Edition delivered advanced bridal updos and modern European couture styling techniques.',
    },
    details: {
      ar: 'شهدت النسخة الثانية إقبالاً مضاعفاً من خبيرات الشعر في المملكة، وقدمت تطبيقات تفصيلية خطوة بخطوة على التسريحات المرفوعة المعقدة وبناء القوام الانسيابي للشعر مع رعاية فاعلة من العلامات الشريكة.',
      en: 'Featuring international bridal hairstyling specialists, Edition 2 walked participants step-by-step through intricate silhouettes, volume engineering, and commercial salon execution.',
    },
    metrics: [
      { label: { ar: 'المستوى', en: 'Level' }, value: 'Advanced' },
      { label: { ar: 'التطبيق', en: 'Format' }, value: 'Hands-On' },
      { label: { ar: 'المدينة', en: 'City' }, value: 'Riyadh' },
    ],
    highlights: [
      { ar: 'استضافة خبيرة دولية متخصصة في تسريحات العرائس الفاخرة', en: 'Headlined by an international bridal coiffure specialist' },
      { ar: 'تطبيق عملي مكثف لأحدث اتجاهات الموسم', en: 'Hands-on mastery of seasonal luxury hair trends' },
      { ar: 'تفعيل مميز لشركاء النجاح من علامات التجميل العالمية', en: 'Integrated brand activations with global haircare sponsors' },
    ],
    image: '/images/event-riyadh-2.jpg',
  },
  {
    id: 'sbc-conference',
    number: '04',
    title: {
      ar: 'مؤتمر SBC للجمال — الرياض',
      en: 'SBC Beauty Conference — Riyadh',
    },
    city: { ar: 'الرياض، المملكة العربية السعودية', en: 'Riyadh, Saudi Arabia' },
    edition: { ar: 'فعالية ومؤتمر جماهيري', en: 'Flagship Conference & Live Show' },
    category: { ar: 'مؤتمر وفعالية نوعية وتنافس مهني', en: 'Industry Conference & Pro Showcase' },
    summary: {
      ar: 'حدث نوعي جمع المهارة والإبداع والحضور الجماهيري في الرياض، وحوّل التنافس المهني والعروض المسرحية في قطاع الجمال إلى تجربة استثنائية للرعاية والتفعيل التجاري.',
      en: 'A landmark beauty conference in Riyadh uniting live stage artistry, professional competition, audience energy, and high-impact commercial sponsorship.',
    },
    details: {
      ar: 'يجسد مؤتمر SBC للجمال في الرياض جوهر رؤية توب بيوتي وتوب إيفنت في صناعة الفعاليات النوعية، حيث التقى كبار الخبراء الدوليين والممارسين والعلامات التجارية على منصة واحدة نابضة بالإبداع.',
      en: 'The SBC Beauty Conference showcases Top Beauty & Top Events’ unmatched capability to stage large-scale beauty conventions connecting global masters, practitioners, and sponsors.',
    },
    metrics: [
      { label: { ar: 'الفعالية', en: 'Format' }, value: 'Conference' },
      { label: { ar: 'الحضور', en: 'Audience' }, value: 'Live Arena' },
      { label: { ar: 'الرعاية', en: 'Commercial' }, value: 'Full Brand' },
    ],
    highlights: [
      { ar: 'عروض مسرحية كبرى وتنافس مهني حي أمام الجمهور', en: 'Main-stage live beauty showcases & professional competitions' },
      { ar: 'منصة تفعيل تجاري ورعاية متكاملة للعلامات الداعمة', en: 'Full-scale commercial activation & sponsor exhibition zones' },
      { ar: 'ملتقى يجمع صناع القرار وخبراء التجميل في المملكة والخليج', en: 'Premier gathering of Saudi & regional beauty industry leaders' },
    ],
    image: '/images/event-sbc-riyadh.jpg',
  },
]

export const OFFICIAL_PARTNERS: PartnerItem[] = [
  {
    id: 'dar-alamirat',
    nameAr: 'دار الأميرات',
    nameEn: 'DAR ALAMIRAT',
    role: { ar: 'شريك استراتيجي في قطاع التجميل', en: 'Strategic Beauty Sector Partner' },
    description: {
      ar: 'من أبرز الجهات الرائدة والداعمة لمسيرة قطاع الجمال ومستحضرات التجميل الاحترافية في المملكة العربية السعودية.',
      en: 'One of Saudi Arabia’s foremost beauty groups supporting professional salons, practitioners, and beauty education.',
    },
    collaborationAreas: [
      { ar: 'دعم الفعاليات والدورات التدريبية المتخصصة', en: 'Supporting specialized beauty courses & live events' },
      { ar: 'تمكين الممارسين بأحدث مستلزمات التجميل الاحترافية', en: 'Equipping practitioners with premier professional beauty lines' },
    ],
    logo: '/images/partner-dar-alamirat.png',
  },
  {
    id: 'wella',
    nameAr: 'ويلا بروفيشنالز',
    nameEn: 'WELLA PROFESSIONALS',
    role: { ar: 'شريك عالمي في تقنيات الشعر الاحترافية', en: 'Global Professional Haircare Partner' },
    description: {
      ar: 'علامة عالمية عريقة رائدة في ابتكارات صبغات وتصفيف والعناية بالشعر الاحترافية في أرقى الصالونات والأكاديميات حول العالم.',
      en: 'Iconic global leader in professional hair color, styling innovation, and salon artistry worldwide.',
    },
    collaborationAreas: [
      { ar: 'رعاية وتجهيز ورش عمل ودورات تصفيف الشعر', en: 'Sponsoring & equipping professional hairstyling masterclasses' },
      { ar: 'استعراض أحدث تقنيات الألوان والتصفيف العالمية', en: 'Showcasing cutting-edge color & styling innovations on stage' },
    ],
    logo: '/images/partner-wella.png',
  },
  {
    id: 'keune',
    nameAr: 'كيون هير كوزمتكس',
    nameEn: 'KEUNE HAIRCOSMETICS',
    role: { ar: 'شريك عالمي لمستحضرات الشعر الاحترافية', en: 'Global Salon Haircosmetics Partner' },
    description: {
      ar: 'علامة هولندية عالمية متخصصة في مستحضرات العناية والتصفيف واللون المصممة خصيصاً لخبراء ومحترفي الشعر.',
      en: 'Heritage Dutch professional haircosmetics house dedicated exclusively to salon stylists and color masters.',
    },
    collaborationAreas: [
      { ar: 'تطبيقات عملية بمنتجات احترافية داخل الدورات', en: 'Hands-on product integration inside academy workshops' },
      { ar: 'دعم التنافس المهني والارتقاء بجودة مخرجات الصالونات', en: 'Supporting stylist excellence & professional competitions' },
    ],
    logo: '/images/partner-keune.png',
  },
  {
    id: 'house-of-beauty',
    nameAr: 'هاوس أوف بيوتي',
    nameEn: 'HOUSE OF BEAUTY',
    role: { ar: 'شريك متميز في عالم الجمال والعناية', en: 'Distinguished Beauty & Wellness Partner' },
    description: {
      ar: 'شريك داعم لمسيرة التميز والارتقاء بتجارب التجميل الاحترافية وتمكين الكفاءات المتخصصة في قطاع الجمال.',
      en: 'Valued partner supporting elevated beauty experiences, talent empowerment, and industry events.',
    },
    collaborationAreas: [
      { ar: 'شراكات الرعاية والحضور في الفعاليات النوعية', en: 'Event sponsorship & brand showcase presence' },
      { ar: 'ربط مخرجات التدريب باحتياجات سوق الجمال الفاخر', en: 'Connecting trained talent with luxury beauty market needs' },
    ],
    logo: '/images/partner-house-of-beauty.png',
  },
]

export const SPONSORSHIP_TIERS = [
  {
    id: 'strategic',
    badge: { ar: 'الرعاية الاستراتيجية', en: 'Strategic Title Partner' },
    title: { ar: 'شريك رئيسي للفعاليات والمؤتمرات', en: 'Main Stage & Conference Title Sponsor' },
    desc: {
      ar: 'حضور استثنائي للعلامة التجارية على المسرح الرئيسي، وفي جميع المواد الإعلامية، مع مساحة عرض VIP وتجربة منتجات حية أمام الممارسين والجمهور.',
      en: 'Headline brand integration across the main stage, media campaigns, VIP exhibition space, and live on-stage product demonstrations.',
    },
    perks: [
      { ar: 'تصدّر الشعار على المسرح الرئيسي وجميع المطبوعات والشهادات', en: 'Headline logo placement on main stage, media & certificates' },
      { ar: 'فقرة عرض حي لتجربة منتجات العلامة أمام الحضور المتخصص', en: 'Dedicated live stage slot showcasing your brand products' },
      { ar: 'جناح تفعيل تجاري مميز للتواصل المباشر مع أصحاب الصالونات', en: 'Prime commercial activation booth with salon decision-makers' },
      { ar: 'تغطية إعلامية ورقمية شاملة قبل وأثناء وبعد الفعالية', en: 'Full pre-, live-, and post-event digital media coverage' },
    ],
    featured: true,
  },
  {
    id: 'educational',
    badge: { ar: 'الشراكة التعليمية', en: 'Educational Track Sponsor' },
    title: { ar: 'راعي الدورات والماستركلاس التطبيقي', en: 'Hands-On Masterclass Product Partner' },
    desc: {
      ar: 'اعتماد مستحضرات وأدوات علامتكم التجارية داخل التدريب العملي المباشر ليختبرها المتدربون والخبراء بأنفسهم.',
      en: 'Put your professional products directly into the hands of international educators and trainees during practical studio sessions.',
    },
    perks: [
      { ar: 'استخدام منتجات العلامة عملياً خلال ورش التدريب التطبيقي', en: 'Hands-on product usage across studio training stations' },
      { ar: 'توزيع حقائب تعريفية وعروض خاصة للمتدربين والممارسين', en: 'Curated trainee kits & exclusive practitioner offers' },
      { ar: 'إبراز العلامة كشريك تقني في محتوى الدورة', en: 'Official Technical Partner recognition across course collateral' },
    ],
    featured: false,
  },
  {
    id: 'corporate',
    badge: { ar: 'قطاع الأعمال والصالونات', en: 'B2B Salon Training' },
    title: { ar: 'تأهيل وتدريب فرق عمل الصالونات والمراكز', en: 'Custom Salon & Beauty Center Staff Qualification' },
    desc: {
      ar: 'برامج تدريبية مصممة خصيصاً لرفع كفاءة طواقم الصالونات ومراكز التجميل في المكياج، تصفيف الشعر، العناية بالبشرة، وخدمة العميلات.',
      en: 'Tailored training programs designed to upskill salon and beauty center teams in hairstyling, makeup, skincare, and client care.',
    },
    perks: [
      { ar: 'تقييم مستوى الفريق وتصميم حقيبة تدريبية مخصصة', en: 'Team skill audit & customized practical training syllabus' },
      { ar: 'شهادات معتمدة تعزز موثوقية المركز أمام العميلات', en: 'Accredited certification strengthening salon credibility' },
      { ar: 'إمكانية التنفيذ في مقر الأكاديمية أو مقر الجهة', en: 'Flexible delivery at our academy or on-site at your salon' },
    ],
    featured: false,
  },
] as const

export const ACCREDITATION_PILLARS = [
  {
    id: 'tvtc',
    code: 'TVTC · KSA',
    title: {
      ar: 'اعتماد المؤسسة العامة للتدريب التقني والمهني',
      en: 'Technical & Vocational Training Corporation (TVTC) Accreditation',
    },
    subtitle: { ar: 'اعتماد رسمي في المملكة العربية السعودية', en: 'Official National Vocational Accreditation — Saudi Arabia' },
    desc: {
      ar: 'تعمل أكاديمية توب بيوتي كمنصة وأكاديمية تدريبية معتمدة رسمياً من المؤسسة العامة للتدريب التقني والمهني في المملكة العربية السعودية، مما يضمن مطابقة البرامج التدريبية والمدربين وبيئة التدريب لأعلى المعايير الوطنية المعتمدة.',
      en: 'Top Beauty operates as an officially accredited training academy under Saudi Arabia’s Technical and Vocational Training Corporation (TVTC), ensuring verified curricula, qualified instructors, and recognized certifications.',
    },
  },
  {
    id: 'intl-experts',
    code: 'GLOBAL FACULTY',
    title: {
      ar: 'شهادات خبرة وماستركلاس بإشراف خبراء دوليين',
      en: 'International Masterclass Standards & Global Faculty',
    },
    subtitle: { ar: 'منهجية تطبيقية عالمية', en: 'Global Hands-On Training Methodology' },
    desc: {
      ar: 'نستقطب نخبة من كبار خبراء التجميل حول العالم لنقل أحدث الأساليب العالمية مباشرة إلى الممارسين في المملكة والخليج، مع تقييم عملي دقيق لكل متدرب.',
      en: 'We bring world-renowned beauty educators directly to Saudi Arabia and the GCC, pairing international artistry standards with rigorous practical evaluation.',
    },
  },
  {
    id: 'brand-endorsed',
    code: 'INDUSTRY PARTNERS',
    title: {
      ar: 'تكامل مهني مع العلامات العالمية الرائدة',
      en: 'Endorsed Collaboration with Leading Global Beauty Brands',
    },
    subtitle: { ar: 'دار الأميرات · Wella · Keune · House of Beauty', en: 'Dar Alamirat · Wella · Keune · House of Beauty' },
    desc: {
      ar: 'تُنفّذ البرامج والفعاليات بالتكامل مع كبرى العلامات التجارية في قطاع الجمال لضمان تدريب الممارسين على أحدث المستحضرات والتقنيات المعتمدة في سوق العمل الحقيقي.',
      en: 'Courses and events are delivered alongside leading global beauty houses so trainees master the exact professional tools and formulas used in top salons.',
    },
  },
] as const

export const ACCREDITATION_FAQS: Array<{
  q: BilingualText
  a: BilingualText
}> = [
  {
    q: {
      ar: 'هل شهادات أكاديمية توب بيوتي معتمدة رسمياً في المملكة؟',
      en: 'Are Top Beauty Academy certificates officially accredited in Saudi Arabia?',
    },
    a: {
      ar: 'نعم، توب بيوتي منصة وأكاديمية تدريبية معتمدة من المؤسسة العامة للتدريب التقني والمهني (TVTC)، وتخضع برامجها المعتمدة لمعايير الجودة والتوثيق الرسمية في المملكة العربية السعودية.',
      en: 'Yes. Top Beauty is officially accredited by the Technical and Vocational Training Corporation (TVTC) in Saudi Arabia, and our accredited courses follow official national training and certification standards.',
    },
  },
  {
    q: {
      ar: 'هل الدورات مناسبة للمبتدئات أم تشترط خبرة سابقة في مجال التجميل؟',
      en: 'Are the courses suitable for beginners, or is prior experience required?',
    },
    a: {
      ar: 'نوفر مسارات متنوعة؛ تشمل دورات تأسيسية تبدأ مع المتدربة من الصفر حتى الاحتراف، بالإضافة إلى ورش "ماستركلاس" متقدمة مخصصة للممارسات وصاحبات الخبرة الراغبات في صقل مهاراتهن مع خبراء دوليين.',
      en: 'We offer structured tracks for every stage: foundational diplomas starting from zero, as well as advanced international masterclasses designed for practicing stylists and beauty specialists.',
    },
  },
  {
    q: {
      ar: 'هل يتضمن التدريب تطبيقاً عملياً فعلياً؟',
      en: 'Does the training include hands-on practical application?',
    },
    a: {
      ar: 'بالتأكيد، ترتكز منهجيتنا في توب بيوتي على الدمج بين العروض الحية المباشرة والتطبيق العملي المكثف تحت إشراف المدربين لضمان إتقان المهارة بشكل كامل قبل التخرج.',
      en: 'Absolutely. Every program combines live demonstrations with supervised hands-on practical workshops to ensure real-world mastery before graduation.',
    },
  },
  {
    q: {
      ar: 'كيف يمكن للصالونات أو العلامات التجارية عقد شراكة أو رعاية مع توب بيوتي؟',
      en: 'How can salons or beauty brands partner with or sponsor Top Beauty events?',
    },
    a: {
      ar: 'يمكنكم التواصل مباشرة عبر صفحة "شركاؤنا" أو "تواصل معنا" أو عبر واتساب الرقم الرسمي +966 50 543 8999 أو البريد info@topevents-sa.com لتنسيق باقات الرعاية أو برامج تدريب فرق العمل.',
      en: 'You can submit a partnership request via our Partners or Contact page, message us directly on WhatsApp at +966 50 543 8999, or email info@topevents-sa.com.',
    },
  },
]

export const BLOG_POSTS: BlogPostItem[] = [
  {
    id: 'blog-1',
    slug: 'choosing-accredited-beauty-course-ksa',
    category: 'makeup',
    categoryLabel: { ar: 'التجميل والمسار المهني', en: 'Beauty Career & TVTC' },
    title: {
      ar: 'كيف تختارين الدورة المعتمدة الأنسب لمسارك المهني في قطاع الجمال السعودي؟',
      en: 'How to Choose the Right Accredited Course for Your Beauty Career in Saudi Arabia',
    },
    excerpt: {
      ar: 'يشهد قطاع التجميل في المملكة نمواً غير مسبوق؛ تعرفي على معايير اختيار الأكاديمية المعتمدة من المؤسسة العامة للتدريب التقني والمهني وكيف ترفع الشهادة فرصك المهنية.',
      en: 'Saudi Arabia’s beauty sector is booming. Discover how TVTC accreditation, hands-on studio hours, and international mentorship accelerate your career.',
    },
    readTime: { ar: '٤ دقائق قراءة', en: '4 min read' },
    date: { ar: '١٢ نوفمبر ٢٠٢٦', en: 'Nov 12, 2026' },
    author: { ar: 'فريق توب بيوتي الأكاديمي', en: 'Top Beauty Academic Team' },
    image: '/images/academy-makeup.jpg',
    paragraphs: [
      {
        ar: 'يشهد قطاع الجمال والتجميل في المملكة العربية السعودية تحولاً نوعياً متسارعاً، مدفوعاً بارتفاع الوعي بالمعايير الاحترافية وتوسع الصالونات المتخصصة والفعاليات الكبرى. وفي ظل هذا الحراك، لم تعد الموهبة وحدها كافية دون صقل علمي وتطبيقي معتمد.',
        en: 'Saudi Arabia’s beauty industry is experiencing remarkable professionalization, driven by discerning clientele, luxury salons, and major industry events. Raw talent thrives fastest when backed by structured, accredited training.',
      },
      {
        ar: 'عند اختيارك لأي برنامج تدريبي، تأكدي أولاً من اعتماد الجهة من المؤسسة العامة للتدريب التقني والمهني (TVTC)، لأن الشهادة المعتمدة تمنحك موثوقية رسمية سواء عند التقدم للعمل في أرقى مراكز التجميل أو عند إطلاق مشروعك الخاص.',
        en: 'First, verify official accreditation from the Technical and Vocational Training Corporation (TVTC). Accredited certification provides recognized credibility with premier employers and clients alike.',
      },
      {
        ar: 'ثانياً، ركّزي على نسبة ساعات التطبيق العملي وجودة الخبراء؛ فالتدرب المباشر أمام مدربين دوليين وممارسين متمرسين يختصر عليك سنوات من التجربة الفردية ويمنحك أسرار المهنة الحقيقية.',
        en: 'Second, prioritize supervised hands-on studio practice and international faculty exposure—learning directly from master educators compresses years of trial-and-error into structured mastery.',
      },
    ],
    keyTakeaways: [
      { ar: 'التأكد من الاعتماد الرسمي للأكاديمية من المؤسسة العامة للتدريب التقني والمهني', en: 'Always verify official TVTC academy accreditation' },
      { ar: 'اختيار التخصص الدقيق الذي يلائم شغفك: مكياج، شعر، بشرة، أو تجميل غير جراحي', en: 'Select a focused specialty track aligned with your career goals' },
      { ar: 'بناء ملف أعمال (Portfolio) عملي خلال فترة التدريب التطبيقي', en: 'Build a photographed practical portfolio during studio workshops' },
    ],
  },
  {
    id: 'blog-2',
    slug: 'modern-hairstyling-trends-riyadh-dubai',
    category: 'hair',
    categoryLabel: { ar: 'تصفيف الشعر', en: 'Hair Styling' },
    title: {
      ar: 'أبرز تقنيات تصفيف الشعر الحديثة من وحي ماستركلاس الرياض ودبي',
      en: 'Top Modern Hairstyling Techniques from Our Riyadh & Dubai Masterclasses',
    },
    excerpt: {
      ar: 'قراءة فنية في التحول نحو التسريحات الانسيابية المرفوعة وبناء الحجم الطبيعي وثبات الشعر لساعات طويلة في أجواء المناسبات الخليجية.',
      en: 'An inside look at weightless volume, effortless bridal updos, and humidity-proof styling techniques taught in our flagship masterclasses.',
    },
    readTime: { ar: '٥ دقائق قراءة', en: '5 min read' },
    date: { ar: '٢٨ أكتوبر ٢٠٢٦', en: 'Oct 28, 2026' },
    author: { ar: 'قسم تدريب تصفيف الشعر', en: 'Hair Styling Faculty' },
    image: '/images/event-riyadh-2.jpg',
    paragraphs: [
      {
        ar: 'خلال النسختين الأولى والثانية من دورة تصفيف الشعر في الرياض ودورة دبي، برز توجه عالمي واضح نحو التسريحات التي تجمع الفخامة الملكية بالخفة والانسيابية الطبيعية بعيداً عن المبالغة في التثبيت القاسي.',
        en: 'Across our Riyadh 1st & 2nd Editions and Dubai masterclasses, one global trend stood out clearly: luxury bridal and evening hair that pairs architectural hold with soft, touchable movement.',
      },
      {
        ar: 'يكمن السر الحقيقي لنجاح أي تسريحة احترافية في مرحلة "التأسيس الحراري" وتحضير ملمس الشعر بالمستحضرات المناسبة لنوع المسامية قبل البدء برفع الخصل أو تشكيل الويفي.',
        en: 'True longevity begins before the first pin is placed—proper thermal prep and porosity-matched styling products create an invisible internal structure that lasts all evening.',
      },
      {
        ar: 'كما يركز خبراء توب بيوتي الدوليون على دراسة أبعاد الوجه والرقبة وتصميم الفستان لاختيار زاوية الرفع المثالية التي تبرز جمال الملامح من كل زاوية تصوير.',
        en: 'Our international educators also emphasize analyzing neckline, veil weight, and facial proportions so every angle photographs effortlessly.',
      },
    ],
    keyTakeaways: [
      { ar: 'تحضير الشعر وتأسيسه يمثل ٧٠٪ من ثبات وأناقة التسريحة النهائية', en: 'Proper prep accounts for 70% of updo longevity and polish' },
      { ar: 'موازنة الحجم الهندسي مع الخصل الناعمة المحيطة بالوجه', en: 'Balance crown volume with soft face-framing movement' },
      { ar: 'اختيار أدوات حرارية ومستحضرات احترافية تحافظ على لمعة الشعر الصحية', en: 'Use salon-grade heat protection to preserve mirror-like shine' },
    ],
  },
  {
    id: 'blog-3',
    slug: 'professional-skincare-protocols-beauty-centers',
    category: 'skincare',
    categoryLabel: { ar: 'العناية بالبشرة', en: 'Skincare' },
    title: {
      ar: 'ممارسات العناية بالبشرة المهنية: خطوات ترفع جودة الجلسات وثقة العميلات',
      en: 'Professional Skincare Practices: Elevating Treatment Quality & Client Trust',
    },
    excerpt: {
      ar: 'كيف تبني أخصائية البشرة المحترفة بروتوكول عناية متكاملاً يبدأ بالتشخيص الدقيق وينتهي بنتائج ملموسة تعيد الحيوية لحاجز البشرة.',
      en: 'How skilled estheticians structure diagnostic-first facial protocols that protect the skin barrier and build lasting client loyalty.',
    },
    readTime: { ar: '٤ دقائق قراءة', en: '4 min read' },
    date: { ar: '١٤ أكتوبر ٢٠٢٦', en: 'Oct 14, 2026' },
    author: { ar: 'وحدة العناية بالبشرة · توب بيوتي', en: 'Skincare Education Unit' },
    image: '/images/academy-skincare.jpg',
    paragraphs: [
      {
        ar: 'تعتمد ممارسات العناية بالبشرة الحديثة على فهم عميق لطبيعة حاجز البشرة وتأثير المناخ الجاف والحرارة على توازن الرطوبة والدهون، مما يجعل التخصيص الدقيق لكل عميلة أمراً لا غنى عنه.',
        en: 'Modern skincare practice relies on respecting the skin barrier and understanding how arid climates impact hydration balance—making personalized protocols essential.',
      },
      {
        ar: 'تبدأ الجلسة الناجحة دائماً باستمارة تقييم واضحة وفحص ملمس البشرة ومساميتها وحساسيتها، تليها خطوات التنظيف المزدوج، التقشير المدروس اللطيف، والتغذية بالسيرومات المركزة.',
        en: 'Every standout session begins with structured consultation and skin analysis, followed by double cleansing, controlled exfoliation, and targeted serum infusion.',
      },
    ],
    keyTakeaways: [
      { ar: 'لا تطبقي بروتوكولاً موحداً لجميع أنواع البشرة دون فحص مسبق', en: 'Never apply one-size-fits-all protocols without skin analysis' },
      { ar: 'الحفاظ على حاجز البشرة والترطيب العميق أساس النضارة المستدامة', en: 'Barrier recovery and deep hydration drive lasting radiance' },
      { ar: 'تثقيف العميلة بالروتين المنزلي يضاعف نتائج الجلسة الاحترافية', en: 'Clear post-facial home-care guidance multiplies session results' },
    ],
  },
  {
    id: 'blog-4',
    slug: 'introduction-to-non-surgical-aesthetics-fields',
    category: 'non-surgical',
    categoryLabel: { ar: 'التجميل غير الجراحي', en: 'Non-Surgical Aesthetics' },
    title: {
      ar: 'مدخل معرفي إلى مجالات وتقنيات التجميل غير الجراحي الحديثة',
      en: 'An Educational Guide to Modern Non-Surgical Aesthetic Fields & Technologies',
    },
    excerpt: {
      ar: 'لماذا أصبح الإلمام بتقنيات التجميل غير الجراحي ومعايير السلامة مهارة أساسية للعاملين والمنسقين في قطاع الجمال الحديث؟',
      en: 'Why understanding non-surgical cosmetic modalities and safety standards has become indispensable for modern beauty professionals.',
    },
    readTime: { ar: '٥ دقائق قراءة', en: '5 min read' },
    date: { ar: '٢٩ سبتمبر ٢٠٢٦', en: 'Sep 29, 2026' },
    author: { ar: 'المجلس العلمي · توب بيوتي', en: 'Top Beauty Advisory Faculty' },
    image: '/images/clinical-brand-tech.jpg',
    paragraphs: [
      {
        ar: 'تطورت تقنيات التجميل غير الجراحي بشكل متسارع خلال السنوات الأخيرة، وأصبح التكامل بين أخصائيي العناية بالبشرة ومنسقي الخدمات التجميلية والأطباء المختصين عنصراً محورياً لتقديم تجربة آمنة ومتكاملة.',
        en: 'Non-surgical aesthetic technologies have evolved rapidly, creating strong synergy between skincare specialists, aesthetic coordinators, and licensed practitioners.',
      },
      {
        ar: 'في مسار التجميل غير الجراحي بأكاديمية توب بيوتي، يتعرف المتدربون بشكل منهجي على تصنيفات التقنيات الحديثة لشد ونضارة البشرة، حدود الممارسة المهنية لكل تخصص، وأسس الاستشارة الأخلاقية.',
        en: 'In Top Beauty’s Non-Surgical Aesthetics track, participants gain structured knowledge of modern rejuvenation technologies, professional scope boundaries, and ethical client guidance.',
      },
    ],
    keyTakeaways: [
      { ar: 'التمييز العلمي الدقيق بين تقنيات العناية التجميلية والإجراءات الطبية', en: 'Understand clear scope distinctions across aesthetic modalities' },
      { ar: 'إتقان مهارات التواصل والاستشارة التجميلية الاحترافية', en: 'Master informed, ethical client consultation communication' },
      { ar: 'مواكبة أحدث الابتكارات التقنية في تجديد ونضارة البشرة', en: 'Stay current with non-invasive skin rejuvenation innovations' },
    ],
  },
  {
    id: 'blog-5',
    slug: 'beauty-conferences-commercial-sponsorship-impact',
    category: 'events',
    categoryLabel: { ar: 'الفعاليات والشراكات', en: 'Events & Sponsorship' },
    title: {
      ar: 'كيف تحوّل المؤتمرات والفعاليات النوعية التنافس المهني إلى فرصة تفعيل تجاري؟',
      en: 'How Signature Beauty Conferences Turn Professional Competition into Brand Growth',
    },
    excerpt: {
      ar: 'من تجربة مؤتمر SBC للجمال في الرياض: كيف تلتقي العلامات التجارية الكبرى مباشرة مع الممارسين والجمهور في بيئة نابضة بالإبداع.',
      en: 'Lessons from the SBC Beauty Conference in Riyadh on uniting live stage competition, practitioners, and commercial brand activation.',
    },
    readTime: { ar: '٤ دقائق قراءة', en: '4 min read' },
    date: { ar: '١٠ سبتمبر ٢٠٢٦', en: 'Sep 10, 2026' },
    author: { ar: 'توب إيفنت · إدارة الشراكات', en: 'Top Events Partnerships Desk' },
    image: '/images/event-sbc-riyadh.jpg',
    paragraphs: [
      {
        ar: 'لم تعد الفعاليات المتخصصة في قطاع الجمال مجرد معارض تقليدية، بل تحولت إلى منصات حية تجمع العروض المسرحية المبهرة، التنافس المهني الشريف، والتجربة المباشرة للمنتجات.',
        en: 'Specialized beauty events have evolved far beyond static booths—becoming dynamic arenas uniting live stage artistry, professional competition, and tactile product discovery.',
      },
      {
        ar: 'ومن خلال نموذج توب بيوتي وتوب إيفنت، تحظى العلامات التجارية الراعية بفرصة استثنائية لعرض ابتكاراتها مباشرة بين أيدي الخبراء الدوليين والممارسين، مما يبني ولاءً حقيقياً ومبيعات مستدامة.',
        en: 'Through Top Beauty & Top Events’ platform model, sponsoring brands place their innovations directly into live masterclasses and main-stage moments, driving authentic adoption.',
      },
    ],
    keyTakeaways: [
      { ar: 'الدمج بين التعليم الحي والترفيه المهني يجذب جمهوراً عالي الاستهداف', en: 'Live education + stage competition attracts high-intent professionals' },
      { ar: 'التجربة العملية للمنتج على المسرح أقوى تأثيراً من الإعلان التقليدي', en: 'Live stage product proof outperforms traditional advertising' },
      { ar: 'الشراكات الاستراتيجية تخلق قيمة مشتركة للأكاديمية والعلامة والمتدرب', en: 'Strategic sponsorship creates lasting value for brands & practitioners' },
    ],
  },
  {
    id: 'blog-6',
    slug: 'camera-ready-bridal-makeup-lighting-secrets',
    category: 'makeup',
    categoryLabel: { ar: 'التجميل والمكياج', en: 'Makeup Artistry' },
    title: {
      ar: 'أسرار ثبات وتناسق المكياج الاحترافي أمام عدسات التصوير والإضاءة القوية',
      en: 'Secrets to Flawless, Flash-Proof Bridal & Stage Makeup Under HD Lighting',
    },
    excerpt: {
      ar: 'تقنيات عملية لتجنب انعكاس الفلاش الأبيض والحفاظ على مظهر البشرة المخملي الطبيعي طوال ساعات المناسبة.',
      en: 'Practical artistry techniques to prevent flashback, control shine, and maintain radiant dimension for 12+ hours.',
    },
    readTime: { ar: '٣ دقائق قراءة', en: '3 min read' },
    date: { ar: '٢٥ أغسطس ٢٠٢٦', en: 'Aug 25, 2026' },
    author: { ar: 'فريق تدريب المكياج · توب بيوتي', en: 'Makeup Artistry Faculty' },
    image: '/images/noir-brand-portrait.jpg',
    paragraphs: [
      {
        ar: 'تختلف قراءة الكاميرا الاحترافية وإضاءة القاعات والمسارح للمكياج عن العين المجردة، ولذلك يتطلب مكياج العرائس والمناسبات الكبرى توازناً دقيقاً بين التغطية الكافية واللمسة الطبيعية الحية.',
        en: 'HD cameras and banquet/stage lighting read texture and pigment differently than the naked eye—requiring strategic layering rather than heavy product buildup.',
      },
      {
        ar: 'في ورش المكياج الاحترافي بتوب بيوتي، تتدرب المشاركات عملياً على اختبار التركيبات تحت إضاءات متعددة واختيار البودرة المثبتة الدقيقة الخالية من الانعكاس الضوئي المزعج.',
        en: 'In Top Beauty’s studio courses, trainees test complexion formulas under varied Kelvin lighting to guarantee zero flashback and lasting velvet finish.',
      },
    ],
    keyTakeaways: [
      { ar: 'بناء التغطية بطبقات رقيقة متدرجة بدلاً من طبقة واحدة كثيفة', en: 'Build coverage in thin micro-layers rather than heavy coats' },
      { ar: 'اختيار بودرة تثبيت احترافية مخصصة للتصوير الفوتوغرافي والفيديو', en: 'Choose finely milled HD-safe setting powders to prevent flashback' },
      { ar: 'تثبيت مناطق الحركة في الوجه بمرونة تحافظ على تعبيرات الوجه الطبيعية', en: 'Set high-movement zones flexibly while keeping dimension luminous' },
    ],
  },
]

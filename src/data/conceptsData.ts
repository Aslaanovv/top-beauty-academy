import type { ApothecaryProduct, ConceptMeta } from '../types'

export const CONCEPTS_META: ConceptMeta[] = [
  {
    id: 'noir',
    number: '01',
    codeName: { ar: 'أوبسيديان وأوركيد · Velvet Noir', en: 'Velvet Noir · Obsidian & Plum' },
    tagline: {
      ar: 'فخامة مسائية داكنة تجمع الأسود والبرقوقي الملكي ببريق الليلك الناعم',
      en: 'Editorial obsidian black & royal plum luxury kissed with luminous orchid glow',
    },
    positioning: {
      ar: 'دار جمال وعناية فائقة الخصوصية لنخبة الرياض وجدة، تستلهم عمق البرقوقي والأسود من شعار Top Beauty للأجنحة الخاصة والعضويات الملكية.',
      en: 'Ultra-private flagship beauty house inspired by the obsidian and royal plum depth of the Top Beauty mark, built for private suites and VIP memberships.',
    },
    bestFor: {
      ar: 'مثالي لتجربة VIP حصرية، أجنحة عناية خاصة، وعضويات فاخرة بطابع دار أزياء عالمية.',
      en: 'Ideal for VIP clientele, private luxury suites, high-ticket rituals, and prestige house positioning.',
    },
    targetAudience: {
      ar: 'شريحة النخبة وسيدات ورجال الأعمال (٢٥ – ٥٠ سنة)',
      en: 'Ultra-HNW & luxury lifestyle clientele (25–50)',
    },
    revenueModel: {
      ar: 'جلسات فاخرة + عضويات سنوية VIP + أجنحة خاصة',
      en: 'Signature couture rituals + Annual VIP circles + Private suites',
    },
    palette: [
      { hex: '#09050B', name: 'Obsidian' },
      { hex: '#7A0C6F', name: 'Royal Plum' },
      { hex: '#E216CF', name: 'Orchid Magenta' },
      { hex: '#E3A3EF', name: 'Soft Lilac' },
    ],
    typography: 'Cormorant Garamond · Amiri · IBM Plex Arabic',
    signatureFeatures: [
      { ar: 'مقارنة تفاعلية مباشرة لإشراقة البشرة قبل/بعد', en: 'Interactive drag Before/After radiance reveal' },
      { ar: 'قائمة طقوس تفاعلية بانتقالات حركية ناعمة', en: 'Animated tabbed couture ritual atelier' },
      { ar: 'بطاقات عضوية VIP بإضاءة تتبع حركة المؤشر', en: 'Mouse-tracking orchid spotlight VIP cards' },
      { ar: 'حجز كونسيرج فوري مع اختيار الفرع والوقت', en: 'Instant multi-step VIP concierge booking' },
    ],
  },
  {
    id: 'botanica',
    number: '02',
    codeName: { ar: 'حرير الليلك · Silk Orchid', en: 'Silk Orchid · Sanctuary & Shop' },
    tagline: {
      ar: 'أبيض لؤلؤي ناعم مع تدرجات الليلك والبرقوقي لسبا عافية ومتجر منتجات',
      en: 'Airy pearl white, soft lilac silk, and royal plum uniting sanctuary spa & apothecary shop',
    },
    positioning: {
      ar: 'واحة مشرقة للجمال والعافية الشمولية تُبرز الجانب الناعم المضيء في هوية Top Beauty، وتدمج بين تصميم جلسات السبا ومتجر منتجاتكم الإلكتروني.',
      en: 'A luminous sanctuary celebrating the soft lilac & pearl radiance of Top Beauty—blending custom spa rituals with your signature clean-beauty online store.',
    },
    bestFor: {
      ar: 'مثالي للجمع بين جلسات السبا والعافية الهادئة مع متجر إلكتروني لمنتجات Top Beauty.',
      en: 'Ideal for pairing serene spa wellness with a direct-to-consumer skincare apothecary store.',
    },
    targetAudience: {
      ar: 'محبو الرفاهية الهادئة، العناية النظيفة، والتسوق الراقي (٢٢ – ٤٥ سنة)',
      en: 'Quiet-luxury beauty, spa wellness & skincare lovers (22–45)',
    },
    revenueModel: {
      ar: 'تصميم طقوس سبا مخصصة + متجر منتجات إلكتروني متكامل',
      en: 'Custom ritual bundles + Direct-to-consumer apothecary sales',
    },
    palette: [
      { hex: '#FCF8FE', name: 'Pearl Lilac' },
      { hex: '#E3A3EF', name: 'Silk Lilac' },
      { hex: '#7A0C6F', name: 'Royal Plum' },
      { hex: '#E216CF', name: 'Orchid Spark' },
    ],
    typography: 'Playfair Display · Alexandria',
    signatureFeatures: [
      { ar: 'أداة تفاعلية لتصميم طقس العافية وحساب السعر الفوري', en: 'Interactive Ritual Builder with live SAR pricing' },
      { ar: 'متجر منتجات متكامل مع سلة مشتريات وشحن مجاني', en: 'Live Apothecary Shop with slide-over cart drawer' },
      { ar: 'تقسيم الدفع مع تمارا وتابي بدون فوائد', en: 'Native Tamara & Tabby 4-installment breakdown' },
      { ar: 'معرض تفاعلي لآراء وتجارب الضيوف', en: 'Interactive guest stories & verified reviews' },
    ],
  },
  {
    id: 'clinical',
    number: '03',
    codeName: { ar: 'مختبر الدقة · Derma Lab', en: 'Derma Lab · Swiss Precision' },
    tagline: {
      ar: 'أبيض طبي ناصع وتباين أسود حاد مع بريق الماجينتا والبنفسجي للتشخيص الذكي',
      en: 'Crisp optical white & jet black precision energized by signature plum-magenta diagnostics',
    },
    positioning: {
      ar: 'عيادة طب تجميلي وتشخيص جلدي وطول عمر بمعايير سويسرية، توظّف تباين الأسود والأبيض والماجينتا من شعار Top Beauty لبناء أقصى درجات الثقة الطبية.',
      en: 'Swiss-grade dermatology, laser & longevity clinic harnessing the sharp black, white, and magenta clarity of Top Beauty for clinical authority.',
    },
    bestFor: {
      ar: 'مثالي لعيادة جلدية وليزر، حقن تجميلي، فيتامينات وريدية (IV Drips)، وتشخيص 3D.',
      en: 'Ideal for dermatology, laser aesthetics, injectables, IV longevity labs, and 3D diagnostics.',
    },
    targetAudience: {
      ar: 'الباحثون عن نتائج طبية موثوقة وتقنيات معتمدة (٢٤ – ٥٥ سنة)',
      en: 'Results-driven medical aesthetics & longevity patients (24–55)',
    },
    revenueModel: {
      ar: 'استشارات تشخيصية + خطط علاجية متعددة الجلسات + IV Therapy',
      en: 'Diagnostic consults + Multi-session care plans + IV Longevity',
    },
    palette: [
      { hex: '#FFFFFF', name: 'Optical White' },
      { hex: '#0D0811', name: 'Jet Onyx' },
      { hex: '#E216CF', name: 'Laser Magenta' },
      { hex: '#7A0C6F', name: 'Clinical Plum' },
    ],
    typography: 'IBM Plex Sans Arabic · Plus Jakarta Sans · JetBrains Mono',
    signatureFeatures: [
      { ar: 'محرك تشخيص ذكي تفاعلي يوصي بالبروتوكول المناسب', en: 'Interactive 3-step AI Protocol Assessment Engine' },
      { ar: 'استعراض الأجهزة المعتمدة من FDA و SFDA بمؤشرات فاعلية', en: 'FDA/SFDA Technology Showcase with clinical metrics' },
      { ar: 'مفتاح تبديل فوري بين الجلسة المنفردة والباقة المخفضة', en: 'Single-session vs. Care-Plan pricing switch + Tamara' },
      { ar: 'دليل الاستشاريين والأطباء المعتمدين مع الحجز المباشر', en: 'Filterable Medical Board with direct booking' },
    ],
  },
]

export const SAUDI_BRANCHES = [
  {
    id: 'riyadh',
    name: { ar: 'الرياض — حي حطين (البوليفارد)', en: 'Riyadh — Hittin Flagship' },
    hours: { ar: '١٠:٠٠ ص – ١١:٠٠ م', en: '10:00 AM – 11:00 PM' },
    phone: '+966 11 490 8800',
  },
  {
    id: 'jeddah',
    name: { ar: 'جدة — حي الشاطئ (طريق الملك)', en: 'Jeddah — Al Shati Waterfront' },
    hours: { ar: '١٠:٠٠ ص – ١١:٣٠ م', en: '10:00 AM – 11:30 PM' },
    phone: '+966 12 610 4400',
  },
  {
    id: 'khobar',
    name: { ar: 'الخبر — الكورنيش الشمالي', en: 'Al Khobar — North Corniche' },
    hours: { ar: '١١:٠٠ ص – ١٠:٣٠ م', en: '11:00 AM – 10:30 PM' },
    phone: '+966 13 845 2200',
  },
]

/* ---------------- DIRECTION 01: VELVET NOIR DATA ---------------- */
export const NOIR_CATEGORIES = [
  { id: 'facial', label: { ar: 'عناية الوجه الملكية', en: 'Haute Facials' } },
  { id: 'sculpt', label: { ar: 'النحت والتجديد', en: 'Sculpt & Lift' } },
  { id: 'rituals', label: { ar: 'طقوس الأجنحة الخاصة', en: 'Private Suite Rituals' } },
  { id: 'hair', label: { ar: 'كوتور الشعر وفروة الرأس', en: 'Hair & Scalp Couture' } },
] as const

export const NOIR_RITUALS: Record<
  string,
  Array<{
    id: string
    name: { ar: string; en: string }
    subtitle: { ar: string; en: string }
    duration: { ar: string; en: string }
    price: number
    highlight?: { ar: string; en: string }
  }>
> = {
  facial: [
    {
      id: 'n1',
      name: { ar: 'إكسير الأوركيد الملكي والكافيار الخلوي', en: 'Royal Orchid & Cellular Caviar Elixir' },
      subtitle: {
        ar: 'تنظيف عميق بالموجات الدقيقة يتبعه قناع الأوركيد النقي وتدليك لمفاوي نحتي لإشراقة زجاجية فورية تدوم لأسابيع.',
        en: 'Micro-sonic purification followed by pure black-orchid infusion and sculptural lymphatic lifting for immediate glass-skin radiance.',
      },
      duration: { ar: '٩٠ دقيقة', en: '90 Min' },
      price: 1850,
      highlight: { ar: 'الأكثر طلباً', en: 'Signature' },
    },
    {
      id: 'n2',
      name: { ar: 'طقس لوميير لإشراقة العروس والمناسبات', en: 'Lumière Bridal Radiance Ritual' },
      subtitle: {
        ar: 'جلسة أوكسجين عالي الضغط مع أمبولات النياسيناميد والهالورونيك السويسري لتوحيد الملمس ومنح بريق مخملي.',
        en: 'Hyperbaric oxygen therapy layered with Swiss hyaluronic ampoules for camera-ready luminous perfection.',
      },
      duration: { ar: '٧٥ دقيقة', en: '75 Min' },
      price: 1450,
    },
    {
      id: 'n3',
      name: { ar: 'تجديد الكولاجين البارد بالكرايو', en: 'Cryo-Collagen Sculpting Facial' },
      subtitle: {
        ar: 'تقنية التبريد العلاجي مع الببتيدات الحيوية لشد المسام وإزالة الإجهاد وتهدئة البشرة الحساسة.',
        en: 'Precision thermal cryo-sculpting infused with bio-peptides to tighten pores and calm reactive skin.',
      },
      duration: { ar: '٦٠ دقيقة', en: '60 Min' },
      price: 1150,
    },
  ],
  sculpt: [
    {
      id: 'n4',
      name: { ar: 'النحت اللمفاوي البرازيلي الفاخر', en: 'Haute Brazilian Lymphatic Sculpt' },
      subtitle: {
        ar: 'تقنية يدوية متقدمة لتقليل الاحتباس وإبراز انسيابية القوام بزيوت الأوركيد والبرقوق الدافئة.',
        en: 'Precision manual contouring that releases water retention and refines silhouette using warm plum-orchid oils.',
      },
      duration: { ar: '٧٥ دقيقة', en: '75 Min' },
      price: 1200,
      highlight: { ar: 'جديد الموسم', en: 'New Season' },
    },
    {
      id: 'n5',
      name: { ar: 'جلسة بوكل فيس لرفع ملامح الوجه', en: 'Buccal Intra-Oral Face Lifting' },
      subtitle: {
        ar: 'نحت عضلات الوجه العميقة بدون أي تدخل جراحي لرفع خط الفك وعظام الخد بشكل طبيعي.',
        en: 'Deep myofascial buccal sculpting to lift cheekbones and jawline completely non-invasively.',
      },
      duration: { ar: '٦٠ دقيقة', en: '60 Min' },
      price: 1350,
    },
  ],
  rituals: [
    {
      id: 'n6',
      name: { ar: 'تجربة الجناح الملكي — نصف يوم', en: 'The Royal Private Suite — Half Day' },
      subtitle: {
        ar: 'حمام بخار بالعود الأبيض، تقشير بزهرة الأوركيد، مساج بالأحجار البركانية الساخنة، وضيافة شاي فرنسي خاص.',
        en: 'White oud steam chamber, silk orchid exfoliation, volcanic hot stone ritual, and private artisanal tea service.',
      },
      duration: { ar: '٣ ساعات', en: '3 Hours' },
      price: 3400,
      highlight: { ar: 'جناح خاص بالكامل', en: 'Full Private Suite' },
    },
    {
      id: 'n7',
      name: { ar: 'حمام الدرعية المخملي بالورد الطائفي', en: 'Diriyah Velvet Hammam Ritual' },
      subtitle: {
        ar: 'صياغة عصرية للحمام الفاخر بصابون الزيتون الأسود والطين المعدني ورذاذ الورد الطائفي والليلك المعتّق.',
        en: 'Contemporary luxury hammam featuring black olive savon, mineral clay, and aged Taif rose-lilac mist.',
      },
      duration: { ar: '٩٠ دقيقة', en: '90 Min' },
      price: 1650,
    },
  ],
  hair: [
    {
      id: 'n8',
      name: { ar: 'سبا فروة الرأس الياباني بالأوكسجين', en: 'Japanese Head Spa & Micro-Mist' },
      subtitle: {
        ar: 'تحليل مجهري لفروة الرأس، تنظيف بالبخار الدقيق، وتغذية بالكيراتين الحريري لحيوية ولمعان استثنائي.',
        en: 'Microscopic scalp diagnostics, ultrasonic micro-mist detox, and silk-protein infusion for mirror shine.',
      },
      duration: { ar: '٧٥ دقيقة', en: '75 Min' },
      price: 980,
      highlight: { ar: 'الأعلى تقييماً', en: 'Top Rated' },
    },
    {
      id: 'n9',
      name: { ar: 'علاج الكشمير لإعادة بناء الشعر', en: 'Cashmere Molecular Hair Repair' },
      subtitle: {
        ar: 'إصلاح الروابط الداخلية للشعر التالف والمصبوغ خلال جلسة واحدة بملمس ناعم كالحرير.',
        en: 'Single-session molecular peptide reconstruction restoring virgin elasticity and luster.',
      },
      duration: { ar: '٦٠ دقيقة', en: '60 Min' },
      price: 1100,
    },
  ],
}

export const NOIR_MEMBERSHIPS = [
  {
    id: 'lumiere',
    tier: { ar: 'عضوية لوميير', en: 'Lumière Circle' },
    price: 4900,
    cadence: { ar: 'ربع سنوي', en: 'Quarterly' },
    desc: {
      ar: 'مصممة لروتين العناية الشهري الرفيع بأولوية الحجز والضيافة الخاصة.',
      en: 'Curated for refined monthly rituals with priority reservations and private hospitality.',
    },
    perks: [
      { ar: '٣ جلسات توقيع شهرياً من اختيارك', en: '3 signature rituals every month' },
      { ar: 'أولوية حجز فورية في عطلة نهاية الأسبوع', en: 'Priority weekend booking access' },
      { ar: 'خصم ١٥٪ على جميع المنتجات الفاخرة', en: '15% privilege on boutique collections' },
      { ar: 'خدمة صف السيارات المجانية VIP', en: 'Complimentary VIP valet parking' },
    ],
    featured: false,
  },
  {
    id: 'imperial',
    tier: { ar: 'عضوية إمبريال', en: 'Imperial Privé' },
    price: 14500,
    cadence: { ar: 'سنوياً', en: 'Annually' },
    desc: {
      ar: 'الوصول الكامل لأجنحة Top Beauty الخاصة وكونسيرج شخصي مخصص على مدار الساعة.',
      en: 'Full private suite access with a dedicated 24/7 WhatsApp concierge and bespoke annual skin curation.',
    },
    perks: [
      { ar: 'دخول مفتوح للأجنحة الخاصة بدون رسوم إضافية', en: 'Complimentary private VIP suite upgrades' },
      { ar: 'رصيد علاجات سنوي بقيمة ١٨,٠٠٠ ر.س', en: 'SAR 18,000 annual treatment credit' },
      { ar: 'دعوة ضيفين مجاناً كل ربع سنة', en: '2 complimentary guest passes quarterly' },
      { ar: 'خدمة العناية المنزلية الفاخرة في الرياض وجدة', en: 'At-home private concierge in Riyadh & Jeddah' },
    ],
    featured: true,
  },
  {
    id: 'royal',
    tier: { ar: 'الدائرة الملكية', en: 'Maison Royale' },
    price: 29000,
    cadence: { ar: 'سنوياً · بالدعوة', en: 'Annual · By Invitation' },
    desc: {
      ar: 'أقصى درجات الخصوصية: إغلاق جناح كامل لكِ ولضيوفكِ مع خطة جمال وعافية سنوية متكاملة.',
      en: 'Ultimate discretion: private wing closure on demand and an annual physician-led beauty & longevity blueprint.',
    },
    perks: [
      { ar: 'إمكانية حجز الجناح الملكي بالكامل بخصوصية تامة', en: 'On-demand private wing reservation' },
      { ar: 'رصيد غير مقيد بقيمة ٣٦,٠٠٠ ر.س سنوياً', en: 'SAR 36,000 unrestricted annual value' },
      { ar: 'تجهيز خاص للمناسبات الكبرى وحفلات الزفاف', en: 'Dedicated couture event & bridal prep team' },
      { ar: 'إهداءات موسمية حصرية من عطور وسيرومات الدار', en: 'Seasonal bespoke couture beauty coffrets' },
    ],
    featured: false,
  },
]

/* ---------------- DIRECTION 02: SILK ORCHID DATA ---------------- */
export const BOTANICA_PRODUCTS: ApothecaryProduct[] = [
  {
    id: 'p1',
    name: { ar: 'سيروم الأوركيد الملكي والنياسيناميد', en: 'Royal Orchid Radiance Serum' },
    subtitle: { ar: 'تجديد خلوي وإشراقة زجاجية فورية', en: 'Cellular renewal & glass-skin glow' },
    volume: '30 ml',
    price: 340,
    tag: { ar: 'الأكثر مبيعاً', en: 'Bestseller' },
    ingredients: { ar: 'خلاصة الأوركيد النقي، ببتيدات نباتية، هيالورونيك ثلاثي', en: 'Pure orchid extract, phyto-peptides, triple hyaluronic' },
    image: '/images/orchid-products.jpg',
  },
  {
    id: 'p2',
    name: { ar: 'كريم الليلك والورد الطائفي الليلي', en: 'Silk Lilac & Taif Rose Night Cream' },
    subtitle: { ar: 'ترطيب عميق وتهدئة حاجز البشرة', en: 'Deep barrier recovery & overnight calm' },
    volume: '50 ml',
    price: 295,
    tag: { ar: 'تركيبة نقية', en: 'Clean Formula' },
    ingredients: { ar: 'تقطير أول للورد الطائفي، سيراميد نباتي، سكوالين', en: 'First-distill Taif rose, vegan ceramides, squalane' },
    image: '/images/orchid-products.jpg',
  },
  {
    id: 'p3',
    name: { ar: 'إكسير البرقوق الحريري للجسم', en: 'Velvet Plum Silk Body Elixir' },
    subtitle: { ar: 'ملمس حريري جاف برائحة العود والليلك', en: 'Dry-touch silk glow with soft lilac-oud' },
    volume: '100 ml',
    price: 260,
    tag: { ar: 'إصدار حصري', en: 'Signature Edition' },
    ingredients: { ar: 'زيت الكاميليا، التين الشوكي السعودي، مسك أبيض', en: 'Camellia seed, Saudi prickly pear, white musk' },
    image: '/images/orchid-products.jpg',
  },
  {
    id: 'p4',
    name: { ar: 'قناع اللؤلؤ واللافندر المنقي', en: 'Pearl & Lavender Clarifying Mask' },
    subtitle: { ar: 'تنقية المسام وإعادة الإشراقة بلطف', en: 'Gentle pore detox & luminous balance' },
    volume: '75 ml',
    price: 225,
    tag: { ar: 'تنظيف لطيف', en: 'Gentle Detox' },
    ingredients: { ar: 'طين الكاولين الأبيض، لافندر طبيعي، خلاصة الصبار', en: 'White kaolin clay, botanical lavender, desert aloe' },
    image: '/images/orchid-products.jpg',
  },
]

export const BOTANICA_REVIEWS = [
  {
    id: 'r1',
    name: { ar: 'نورة آل سعود', en: 'Noura Al-Saud' },
    city: { ar: 'الرياض · حي السفارات', en: 'Riyadh · Diplomatic Quarter' },
    ritual: { ar: 'طقس حرير الليلك ٩٠ دقيقة', en: 'Silk Lilac 90-Min Ritual' },
    quote: {
      ar: 'من لحظة الدخول والهدوء المعماري ورائحة الأوركيد والورد الطائفي تفصلكِ تماماً عن صخب المدينة. أفضل تجربة سبا وعناية جربتها في الرياض.',
      en: 'From the first step inside, the sunlit white arches and soft orchid scent melt the city away. Effortlessly the finest beauty sanctuary in Riyadh.',
    },
  },
  {
    id: 'r2',
    name: { ar: 'سارة القحطاني', en: 'Sarah Al-Qahtani' },
    city: { ar: 'جدة · الشاطئ', en: 'Jeddah · Al Shati' },
    ritual: { ar: 'مجموعة سيروم الأوركيد الملكي', en: 'Royal Orchid Apothecary Trio' },
    quote: {
      ar: 'منتجات Top Beauty غيّرت روتين بشرتي بالكامل! ملمس السيروم خفيف ومناسب تماماً لمناخ السعودية، وزجاجاته البرقوقية الفاخرة تليق كهدية راقية.',
      en: 'Top Beauty’s clean formulations transformed my skin barrier in our dry climate. Feather-light absorption and gorgeous deep-plum glass bottles.',
    },
  },
  {
    id: 'r3',
    name: { ar: 'لمى العتيبي', en: 'Lama Al-Otaibi' },
    city: { ar: 'الخبر · الكورنيش', en: 'Al Khobar · Corniche' },
    ritual: { ar: 'جلسة الاسترخاء والكمادات الدافئة', en: 'Warm Compress & Sound Calm' },
    quote: {
      ar: 'أحببت إمكانية تصميم الجلسة حسب مزاجي واختيار الزيوت مسبقاً من الموقع. كل تفصيلة مدروسة بهدوء وأناقة غير متكلفة.',
      en: 'Being able to curate my exact botanical oil blend and session rhythm online before arriving made the entire experience feel deeply personal.',
    },
  },
  {
    id: 'r4',
    name: { ar: 'الجوهرة الدوسري', en: 'Al-Jawhara Al-Dosari' },
    city: { ar: 'الرياض · حي حطين', en: 'Riyadh · Hittin' },
    ritual: { ar: 'حجز الواحة الخاصة للصديقات', en: 'Private Sanctuary Group Suite' },
    quote: {
      ar: 'حجزنا الجناح الخاص قبل زفاف أختي، وكانت التجربة تفوق أرقى منتجعات أوروبا — ضيافة راقية، خصوصية كاملة، وعناية ناعمة بكل تفصيلة.',
      en: 'We booked the Private Suite before my sister’s wedding—it rivaled the finest retreats in Europe, with warm hospitality and total privacy.',
    },
  },
]

/* ---------------- DIRECTION 03: DERMA LAB DATA ---------------- */
export const CLINICAL_TECH = [
  {
    id: 'visia',
    badge: 'AI DIAGNOSTICS · 3D',
    name: { ar: 'نظام VISIA 3D الذكي لتحليل البشرة', en: 'VISIA 3D AI Skin Mapping' },
    summary: {
      ar: 'تصوير متعدد الأطياف يكشف ٨ طبقات تحت سطح البشرة لقياس التصبغات، المسام، الكولاجين، والعمر البيولوجي للبشرة بدقة ميكرونية قبل وضع أي خطة علاجية.',
      en: 'Multi-spectral optical imaging scans 8 subsurface dermal markers—pigment, pores, vascularity, and biological skin age—before any treatment begins.',
    },
    fdaStatus: { ar: 'معتمد طبياً · تشخيص أولي مجاني مع الباقة', en: 'Clinically Validated · Included with Care Plans' },
    metrics: [
      { label: { ar: 'دقة رصد التصبغات العميقة', en: 'Subsurface Pigment Precision' }, value: 99 },
      { label: { ar: 'تحسن نتائج الخطة المخصصة', en: 'Protocol Accuracy Uplift' }, value: 94 },
      { label: { ar: 'زمن المسح والراحة الفائقة', en: 'Scan Comfort & Speed' }, value: 98 },
    ],
    image: '/images/clinical-brand-tech.jpg',
  },
  {
    id: 'picosure',
    badge: 'FDA & SFDA CLEARED',
    name: { ar: 'ليزر PicoSure Pro لتوحيد اللون والنضارة', en: 'PicoSure Pro Picosecond Laser' },
    summary: {
      ar: 'أحدث تقنية بيكو ثانية المعتمدة عالمياً لعلاج الكلف، التصبغات العنيدة، وآثار الحبوب بفاعلية فائقة وأمان تام للبشرة العربية بدون فترة نقاهة.',
      en: 'Gold-standard 755nm picosecond laser engineered specifically to clear melasma, sunspots, and acne marks safely on Middle Eastern skin tones with zero downtime.',
    },
    fdaStatus: { ar: 'معتمد من FDA الأمريكية و SFDA السعودية', en: 'US FDA & Saudi SFDA Cleared' },
    metrics: [
      { label: { ar: 'أمان للبشرة الحنطية والسمراء', en: 'Fitzpatrick III–V Safety' }, value: 97 },
      { label: { ar: 'صفاء وتوحيد اللون خلال ٣ جلسات', en: 'Tone Clarity (3 Sessions)' }, value: 92 },
      { label: { ar: 'العودة للحياة اليومية فوراً', en: 'Zero-Downtime Score' }, value: 96 },
    ],
    image: '/images/clinical-brand-science.jpg',
  },
  {
    id: 'sofwave',
    badge: 'NON-INVASIVE LIFT',
    name: { ar: 'Sofwave لشد الوجه والرقبة بالموجات فوق الصوتية', en: 'Sofwave SUPERB™ Ultrasound Lift' },
    summary: {
      ar: 'تحفيز مباشر للكولاجين والإيلاستين على عمق ١.٥ ملم لرفع الحواجب وتحديد الفك وشد الرقبة في جلسة واحدة فقط بدون جراحة أو ألم.',
      en: 'Synchronous parallel ultrasound beams remodel collagen at 1.5mm mid-dermis to lift brows, jawline, and neck in a single 45-minute session.',
    },
    fdaStatus: { ar: 'معتمد من FDA للشد غير الجراحي', en: 'FDA-Cleared Non-Surgical Lift' },
    metrics: [
      { label: { ar: 'رضا المراجعين بعد ١٢ أسبوعاً', en: '12-Week Patient Satisfaction' }, value: 95 },
      { label: { ar: 'تحفيز الكولاجين الطبيعي', en: 'Collagen Remodeling Index' }, value: 91 },
      { label: { ar: 'الراحة أثناء الجلسة مع التبريد', en: 'Sofcool™ Comfort Index' }, value: 93 },
    ],
    image: '/images/clinical-brand-hero.jpg',
  },
  {
    id: 'ivlab',
    badge: 'CELLULAR LONGEVITY',
    name: { ar: 'مختبر الفيتامينات الوريدية و NAD+ للعافية', en: 'Cellular IV Drip & NAD+ Longevity Lab' },
    summary: {
      ar: 'تركيبات طبية معقمة تُحضّر بإشراف طبيب بعد فحص المؤشرات الحيوية: جلوتاثيون للنضارة، NAD+ لتجديد الطاقة الخلوية، ومضادات أكسدة مركزة.',
      en: 'Physician-formulated sterile IV infusions calibrated to your biomarkers: Glutathione radiance, NAD+ cellular energy, and immune recovery.',
    },
    fdaStatus: { ar: 'إشراف طبي كامل · تحاليل مخبرية دقيقة', en: 'Physician-Led · Biomarker Guided' },
    metrics: [
      { label: { ar: 'نسبة الامتصاص الخلوي المباشر', en: 'Direct Bioavailability' }, value: 100 },
      { label: { ar: 'استعادة النشاط والترطيب الداخلي', en: 'Hydration & Energy Boost' }, value: 96 },
      { label: { ar: 'تخصيص الجرعة حسب التحليل', en: 'Biomarker Personalization' }, value: 98 },
    ],
    image: '/images/clinical-brand-science.jpg',
  },
]

export const CLINICAL_DOCTORS = [
  {
    id: 'd1',
    name: { ar: 'د. ريم العبدالله', en: 'Dr. Reem Al-Abdullah' },
    role: { ar: 'استشارية الأمراض الجلدية والليزر التجميلي', en: 'Consultant Dermatologist & Laser Director' },
    credentials: { ar: 'البورد الفرنسي والأوروبي · ١٤ عاماً خبرة', en: 'French & European Board · 14 Yrs Exp' },
    specialty: 'derma',
    specialtyLabel: { ar: 'الجلدية والليزر', en: 'Dermatology & Laser' },
    image: '/images/clinical-doctor.jpg',
    available: { ar: 'متاحة غداً · الرياض حطين', en: 'Available Tomorrow · Riyadh' },
  },
  {
    id: 'd2',
    name: { ar: 'د. سلمى الشهري', en: 'Dr. Salma Al-Shehri' },
    role: { ar: 'أخصائية الحقن التجميلي الدقيق والتناغم الوجهي', en: 'Aesthetic Injectables & Facial Harmony Specialist' },
    credentials: { ar: 'زمالة الأكاديمية الأمريكية للطب التجميلي', en: 'Fellow, American Academy of Aesthetic Medicine' },
    specialty: 'injectables',
    specialtyLabel: { ar: 'الحقن التجميلي', en: 'Injectables' },
    image: '/images/noir-brand-portrait.jpg',
    available: { ar: 'متاحة اليوم · الرياض وجدة', en: 'Available Today · Riyadh & Jeddah' },
  },
  {
    id: 'd3',
    name: { ar: 'د. هدى المنصور', en: 'Dr. Huda Al-Mansour' },
    role: { ar: 'استشارية الطب الوقائي وطول العمر والـ IV Therapy', en: 'Longevity Medicine & IV Wellness Consultant' },
    credentials: { ar: 'دكتوراه التغذية العلاجية · زيورخ', en: 'MD Preventive Longevity · Zurich' },
    specialty: 'longevity',
    specialtyLabel: { ar: 'العافية والـ IV', en: 'Longevity & IV' },
    image: '/images/clinical-doctor.jpg',
    available: { ar: 'متاحة الخميس · الخبر والرياض', en: 'Available Thu · Khobar & Riyadh' },
  },
]

export const CLINICAL_PLANS = [
  {
    id: 'c1',
    name: { ar: 'بروتوكول النضارة الزجاجية', en: 'Glass-Skin Diagnostic Protocol' },
    tag: { ar: 'تنظيف وتشخيص + هيدرافيشل طبي', en: '3D Scan + Medical HydraFacial' },
    singlePrice: 950,
    bundlePrice: 760,
    sessionsNote: { ar: 'خطة ٤ جلسات شهرية (توفير ٢٠٪)', en: '4-session plan (Save 20%)' },
    features: [
      { ar: 'مسح بشرة ثلاثي الأبعاد VISIA 3D', en: 'VISIA 3D multi-spectral skin scan' },
      { ar: 'جلسة HydraFacial Syndeo مع بوستر طبي', en: 'HydraFacial Syndeo + MD clinical booster' },
      { ar: 'علاج ضوئي LED لتهدئة الكولاجين', en: 'Dermalux LED phototherapy finish' },
      { ar: 'تقرير رقمي مفصل لروتينك المنزلي', en: 'Digital home-care prescription report' },
    ],
    featured: false,
  },
  {
    id: 'c2',
    name: { ar: 'بروتوكول PicoSure لتوحيد اللون', en: 'PicoSure Pro Clarity Protocol' },
    tag: { ar: 'الأكثر اختياراً لعلاج التصبغات', en: 'Most Selected Pigment Care' },
    singlePrice: 1800,
    bundlePrice: 1440,
    sessionsNote: { ar: 'خطة ٣ جلسات + متابعة استشارية', en: '3-session plan + MD follow-up' },
    features: [
      { ar: 'جلسة ليزر PicoSure Pro بالكامل للوجه', en: 'Full-face PicoSure Pro picosecond laser' },
      { ar: 'قناع الإكسوسوم لتسريع التجديد الخلوي', en: 'Post-laser Exosome cellular recovery mask' },
      { ar: 'تحليل مقارنة رقمي بعد كل جلسة', en: 'Quantified digital progress tracking' },
      { ar: 'إمكانية التقسيط ٤ دفعات عبر تمارا وتابي', en: '0% 4-month split via Tamara & Tabby' },
    ],
    featured: true,
  },
  {
    id: 'c3',
    name: { ar: 'برنامج طول العمر والـ IV الفائق', en: 'Executive Longevity & IV Program' },
    tag: { ar: 'عافية داخلية + إشراقة خارجية', en: 'Internal Wellness + Outer Glow' },
    singlePrice: 1450,
    bundlePrice: 1160,
    sessionsNote: { ar: 'خطة ٤ جلسات مع تحليل فيتامينات', en: '4-session plan + Biomarker panel' },
    features: [
      { ar: 'تحليل شامل للمعادن والفيتامينات والهرمونات', en: 'Comprehensive micronutrient lab panel' },
      { ar: 'جلسة وريدية مخصصة (NAD+ أو جلوتاثيون)', en: 'Custom sterile IV drip (NAD+ or Glutathione)' },
      { ar: 'استشارة طبية فردية لمدة ٤٥ دقيقة', en: '45-min 1:1 longevity physician consult' },
      { ar: 'متابعة عبر تطبيق وتقارير Top Beauty', en: 'Ongoing biomarker progress dashboard' },
    ],
    featured: false,
  },
]

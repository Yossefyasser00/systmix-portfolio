export const CONTENT = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      contact: 'Contact',
      cta: "Let's Talk",
    },
    hero: {
      eyebrow: 'Innovative Solutions',
      subtitle: 'P r o g r a m m i n g   &   S y s t e m s',
      description: 'Building modern web experiences with passion and clean code.',
      cta: 'Explore Our Work',
      secondaryCta: 'Who We Are',
      techTooltips: {
        react: 'React.js',
        nextjs: 'Next.js',
        nodejs: 'Node.js',
        postgres: 'PostgreSQL',
        code: 'Clean Architecture',
      },
    },
    about: {
      kicker: 'Who We Are',
      titleStart: 'Two Engineers. One Vision:',
      titleAccent: 'Reliable Systems & Clean Code.',
      description:
        'SYSTMIX is a dedicated software & systems engineering duo. We partner with startups, institutions, and growing businesses to turn complex ideas into fast web platforms and production-grade internal systems.',
      story:
        'From public web platforms like Offers World and Fok Zanqa to institutional systems like Athar Industrial ERP, ExamForge AI, and SYSTMIX Supermarket POS—we engineer the full stack from React & Next.js interfaces to Node.js services and PostgreSQL databases.',
      metrics: [
        { value: '100', suffix: '%', label: 'Full-Stack Ownership' },
        { value: '24/7', suffix: '', label: 'Production Reliability' },
        { value: '6', suffix: '+', label: 'Live Platforms & Systems' },
      ],
      pillars: [
        {
          id: 'web',
          title: 'Modern Web & Public Platforms',
          desc: 'Fast, responsive platforms built with React & Next.js—engineered for clarity, speed, and real user growth.',
        },
        {
          id: 'systems',
          title: 'Enterprise Systems & POS',
          desc: 'Custom industrial ERP, accounting, cashier POS, and educational portals built specifically for institutional workflows.',
        },
        {
          id: 'backend',
          title: 'Scalable APIs & Databases',
          desc: 'Clean Node.js architectures, strict role permissions, and rock-solid PostgreSQL data integrity.',
        },
      ],
      founders: [
        {
          initials: 'S1',
          name: 'Co-Founder & Lead Systems Engineer',
          role: 'Backend Architecture • Node.js & PostgreSQL',
          bio: 'Architects high-throughput APIs, financial & inventory ledgers, relational databases, and role-based institutional systems.',
          skills: ['Node.js', 'PostgreSQL', 'System Design', 'Financial Logic'],
        },
        {
          initials: 'S2',
          name: 'Co-Founder & Frontend Architect',
          role: 'UI Engineering • React & Next.js',
          bio: 'Crafts modern, interactive web platforms, fast POS terminals, and clean Arabic/English dashboards with sharp UX.',
          skills: ['React', 'Next.js', 'TypeScript', 'UI / UX Systems'],
        },
      ],
      stackLabel: 'Core Technologies We Build With',
      stackItems: [
        { name: 'React.js', color: '#38bdf8' },
        { name: 'Next.js', color: '#f8fafc' },
        { name: 'Node.js', color: '#4ade80' },
        { name: 'PostgreSQL', color: '#60a5fa' },
        { name: 'TypeScript', color: '#3b82f6' },
        { name: 'REST & AI', color: '#a78bfa' },
      ],
    },
    projects: {
      kicker: 'Our Real Work',
      titleStart: 'Live Platforms &',
      titleAccent: 'Enterprise Systems.',
      description:
        'A showcase of our public web platforms and private institutional deployments. Private client systems are presented through real interface previews and architecture breakdowns.',
      filters: [
        { id: 'all', label: 'All Projects' },
        { id: 'web', label: 'Public Web Platforms' },
        { id: 'systems', label: 'Private Systems & POS' },
      ],
      liveBadge: 'Live Website',
      privateBadge: 'Private Enterprise System',
      visitSite: 'Visit Live Site',
      requestDemo: 'Request Private Demo',
      viewDetails: 'Details & Screens',
      closeModal: 'Close',
      privateNote:
        'Deployed exclusively for an organization—public access is restricted. Below are verified snapshots from the live environment.',
      highlightsLabel: 'Key Engineering Highlights',
      galleryLabel: 'System Screenshots',
      items: [
        {
          id: 'offers-world',
          category: 'web',
          categoryLabel: 'Commercial Web Platform',
          accessType: 'public',
          liveUrl: 'https://www.offers-world.one/',
          domain: 'offers-world.one',
          title: 'Offers World — Deals & Discounts Platform',
          summary:
            'Public commercial platform offering exclusive discount codes, smart tickets, and VIP voucher passes across partner stores and brands in Egypt and MENA.',
          tech: ['React', 'Next.js', 'Node.js', 'PostgreSQL'],
          status: 'LIVE PUBLIC SITE',
          images: [
            {
              src: '/images/projects/offers-world.jpg',
              caption: 'Offers World Landing Page — Exclusive Discounts & Smart Voucher Codes',
            },
          ],
          stats: [
            { num: 'LIVE', lbl: 'offers-world.one' },
            { num: 'VIP', lbl: 'Discount Passes' },
            { num: 'SSR', lbl: 'Fast Discovery' },
          ],
          highlights: [
            'Interactive discount passes and instant promo-code generation for registered shoppers.',
            'Clean partner & brand showcase with video walkthroughs and direct onboarding.',
            'Scalable web architecture supporting dynamic merchant campaigns and partner coupons.',
          ],
        },
        {
          id: 'fokzanqa',
          category: 'web',
          categoryLabel: 'Academic Rescue Platform',
          accessType: 'public',
          liveUrl: 'https://www.fokzanqa.site',
          domain: 'fokzanqa.site',
          title: 'Fok Zanqa (فك زنقة) — University Rescue Platform',
          summary:
            'Academic rescue platform (“منصة الإنقاذ الأكاديمي الأولى لطلاب الجامعات”) matching university students with vetted tutors within 15 minutes for live explanations, workshops, and sheet solving.',
          tech: ['React', 'Next.js', 'Node.js', 'Responsive UI'],
          status: 'LIVE PUBLIC SITE',
          images: [
            {
              src: '/images/projects/fokzanqa.jpg',
              caption: 'Fok Zanqa Platform — Rapid Tutor Matching, Workshops & Student Rewards',
            },
          ],
          stats: [
            { num: '10K+', lbl: 'Sessions Solved' },
            { num: '4.9/5', lbl: 'Student Rating' },
            { num: '15m', lbl: 'Tutor Match' },
          ],
          highlights: [
            'Instant subject search & matching engine connecting students with top university tutors in under 15 minutes.',
            'Supports live 1-on-1 explanations, sheet solving, academic workshops, and post-session follow-up quizzes.',
            'Built-in student points & rewards system, 100% money-back guarantee flow, and admin control panel.',
          ],
        },
        {
          id: 'rosae-boutique',
          category: 'web',
          categoryLabel: 'Luxury E-Commerce Store',
          accessType: 'public',
          liveUrl: 'https://rosae-seven.vercel.app',
          domain: 'rosae-seven.vercel.app',
          title: 'Rosaé — Luxury Flowers & Bouquets Boutique',
          summary:
            'Luxury boutique storefront for handcrafted rose arrangements and premium bouquets with nationwide delivery across Egypt.',
          tech: ['React', 'Next.js', 'Tailwind CSS', 'Vercel'],
          status: 'LIVE PUBLIC SITE',
          images: [],
          stats: [
            { num: 'LIVE', lbl: 'rosae-seven.vercel.app' },
            { num: 'Luxury', lbl: 'Boutique UX' },
            { num: 'EG', lbl: 'Egypt Delivery' },
          ],
          highlights: [
            'Refined luxury e-commerce presentation tailored for handcrafted floral arrangements and premium gifting.',
            'Smooth browsing and ordering flow optimized for mobile shoppers and fast image delivery.',
            'Production deployment on Vercel with responsive layout and clean storefront navigation.',
          ],
        },
        {
          id: 'athar-erp',
          category: 'systems',
          categoryLabel: 'Industrial ERP System',
          accessType: 'private',
          title: 'Athar — Industrial & Financial ERP',
          summary:
            'Comprehensive factory & business ERP tracking cash liquidity, warehouse stock, flexible manufacturing & scrap rates, client/supplier invoices, and treasury accounts.',
          tech: ['Next.js', 'React', 'Node.js', 'PostgreSQL'],
          status: 'PRIVATE CLIENT SYSTEM',
          images: [
            {
              src: '/images/projects/athar-dashboard.jpg',
              caption: 'Industrial & Financial KPIs Dashboard (PostgreSQL Live)',
            },
            {
              src: '/images/projects/athar-invoices.jpg',
              caption: 'Clients, Suppliers, Invoicing & Treasury Ledgers',
            },
          ],
          stats: [
            { num: '7', lbl: 'Core Modules' },
            { num: 'PostgreSQL', lbl: 'Live Engine' },
            { num: 'Zero', lbl: 'Hardcoded Rules' },
          ],
          highlights: [
            'Real-time liquidity tracking across cash safes and bank accounts alongside pending financial obligations.',
            'Flexible manufacturing module calculating raw materials, finished units, and actual scrap rate percentages.',
            'Full invoicing & debt management for clients and suppliers with instant treasury deposit and printable bills.',
          ],
        },
        {
          id: 'systmix-pos',
          category: 'systems',
          categoryLabel: 'Retail & Cashier POS',
          accessType: 'private',
          title: 'SYSTMIX — Supermarket POS Terminal',
          summary:
            'High-speed dark-mode cashier & point-of-sale system featuring instant barcode scanning, keyboard shortcuts, InstaPay/wallet support, credit sales, and Z-Report shift closing.',
          tech: ['React', 'Node.js', 'PostgreSQL', 'Barcode / Thermal'],
          status: 'CLIENT DEPLOYED',
          images: [
            {
              src: '/images/projects/systmix-pos.png',
              caption: 'Main Cashier Terminal — Direct Sale, Delivery & Keyboard Shortcuts',
            },
          ],
          stats: [
            { num: 'F1–F5', lbl: 'Fast Hotkeys' },
            { num: 'Z-Report', lbl: 'Shift Audit' },
            { num: 'InstaPay', lbl: 'Multi-Pay' },
          ],
          highlights: [
            'Keyboard-first checkout flow (F1 Cash, F2 Credit Sale, F3 Custom Item, F5 Hold Invoice, Esc Clear).',
            'Supports direct counter sales, delivery orders, online orders sync, and customer credit ledgers.',
            'Automated shift tracking with Z-Report closing, returns, expenses, and itemized receipts.',
          ],
        },
        {
          id: 'examforge-ai',
          category: 'systems',
          categoryLabel: 'EdTech & AI Portal',
          accessType: 'private',
          title: 'ExamForge — AI Exam Generation Portal',
          summary:
            'Dedicated teacher workspace powered by Exam Forge AI Engine v2.0 to generate multi-model exams, custom question banks, answer keys, and print-ready layouts in minutes.',
          tech: ['Next.js', 'React', 'Node.js', 'AI Engine v2.0'],
          status: 'INSTITUTIONAL PORTAL',
          images: [
            {
              src: '/images/projects/examforge-teacher.jpg',
              caption: 'Verified Teacher Dashboard & AI Exam Generator',
            },
          ],
          stats: [
            { num: 'AI v2.0', lbl: 'Exam Engine' },
            { num: 'Multi-Form', lbl: 'Models & Keys' },
            { num: 'RBAC', lbl: 'Teacher Auth' },
          ],
          highlights: [
            'AI-assisted exam generation directly from each teacher’s private question bank and approved textbooks.',
            'Generates multiple randomized exam versions with matching model answer sheets automatically.',
            'Built-in paper layout customization, saved exam archive, and grade/subject scoping per verified teacher.',
          ],
        },
      ],
    },
    contact: {
      kicker: "Let's Talk",
      titleStart: 'Ready to Build Your',
      titleAccent: 'Next System?',
      description:
        'Reach out directly via WhatsApp, Gmail, or our social channels—or send your project brief below and we will get back to you promptly.',
      available: 'Available for Web Platforms, ERPs & Custom Systems',
      channels: [
        {
          id: 'whatsapp',
          label: 'WhatsApp / Phone',
          value: '01097321202 (+20)',
          href: 'https://wa.me/201097321202',
        },
        {
          id: 'email',
          label: 'Gmail',
          value: 'systmixxx@gmail.com',
          href: 'mailto:systmixxx@gmail.com',
        },
        {
          id: 'facebook',
          label: 'Facebook Page',
          value: 'SYSTMIX on Facebook',
          href: 'https://www.facebook.com/share/p/1D11pAwSAd/',
        },
        {
          id: 'instagram',
          label: 'Instagram',
          value: '@systmixx',
          href: 'https://www.instagram.com/systmixx/',
        },
        {
          id: 'tiktok',
          label: 'TikTok',
          value: '@systmix',
          href: 'https://www.tiktok.com/@systmix',
        },
      ],
      form: {
        nameLabel: 'Your Name',
        namePlaceholder: 'Your name or company...',
        emailLabel: 'WhatsApp or Email',
        emailPlaceholder: '010... or you@company.com',
        scopeLabel: 'What are we building?',
        scopes: ['Web Platform', 'ERP / Business System', 'POS / Cashier System', 'AI / EdTech Portal'],
        messageLabel: 'Project Brief',
        messagePlaceholder: 'Tell us briefly about your idea, system needs, or request a private system demo...',
        submit: 'Send via WhatsApp',
        submitEmail: 'Send via Email',
        successTitle: 'Ready to Connect!',
        successDesc:
          'We opened your message draft—or you can reach us anytime on WhatsApp (01097321202) or systmixxx@gmail.com.',
        reset: 'Write Another Brief',
      },
    },
    footer: {
      rights: 'SYSTMIX — Programming & Systems. Engineered with clean code.',
      backToTop: 'Back to Top',
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'إحنا مين',
      projects: 'المشاريع',
      contact: 'تواصل معنا',
      cta: 'تواصل معنا',
    },
    hero: {
      eyebrow: 'حلول برمجية مبتكرة',
      subtitle: 'بـرمـجـة  وأنـظـمـة  مـتـكـامـلـة',
      description: 'بنبني تجارب ويب حديثة وأنظمة قوية بشغف وكود نظيف.',
      cta: 'استكشف أعمالنا',
      secondaryCta: 'إحنا مين',
      techTooltips: {
        react: 'React.js',
        nextjs: 'Next.js',
        nodejs: 'Node.js',
        postgres: 'PostgreSQL',
        code: 'كود نظيف وهيكلة احترافية',
      },
    },
    about: {
      kicker: 'إحنا مين',
      titleStart: 'مهندسين برمجة.. رؤية واحدة:',
      titleAccent: 'أنظمة قوية وكود نظيف.',
      description:
        'SYSTMIX فريق هندسة برمجيات وأنظمة متكاملة. بنشتغل مع الشركات والمؤسسات ورواد الأعمال عشان نحول الأفكار المعقدة لمنصات ويب سريعة وأنظمة داخلية جاهزة للإنتاج.',
      story:
        'من منصات الويب المباشرة زي Offers World و فك زنقة لحد الأنظمة المؤسسية الخاصة زي نظام أثر الصناعي والمالي، ومنصة ExamForge بالذكاء الاصطناعي، ونظام كاشير السوبر ماركت SYSTMIX POS—بننفذ المنظومة كاملة بـ React و Next.js و Node.js و PostgreSQL.',
      metrics: [
        { value: '100', suffix: '%', label: 'تنفيذ Full-Stack كامل' },
        { value: '24/7', suffix: '', label: 'استقرار واعتمادية' },
        { value: '6', suffix: '+', label: 'منصات وأنظمة فعلية' },
      ],
      pillars: [
        {
          id: 'web',
          title: 'منصات ومواقع ويب حديثة',
          desc: 'منصات سريعة ومتجاوبة بـ React و Next.js مصممة لأفضل تجربة مستخدم وانتشار حقيقي.',
        },
        {
          id: 'systems',
          title: 'أنظمة شركات وكاشير ومصانع',
          desc: 'أنظمة ERP صناعية ومالية، نقاط بيع POS، ومنصات تعليمية مفصلة بالضبط على طبيعة المؤسسة.',
        },
        {
          id: 'backend',
          title: 'سيرفرات وقواعد بيانات قوية',
          desc: 'هيكلة Node.js آمنة، صلاحيات دقيقة، وقواعد بيانات PostgreSQL سريعة ومستقرة.',
        },
      ],
      founders: [
        {
          initials: 'S1',
          name: 'مؤسس ومهندس أنظمة أول',
          role: 'هيكلة الباك-إند • Node.js & PostgreSQL',
          bio: 'متخصص في تصميم الـ APIs عالية الأداء، الحسابات والمخازن، قواعد البيانات، وأنظمة الصلاحيات للمؤسسات.',
          skills: ['Node.js', 'PostgreSQL', 'System Design', 'Financial Logic'],
        },
        {
          initials: 'S2',
          name: 'مؤسس ومهندس واجهات أمامية',
          role: 'هندسة الواجهات • React & Next.js',
          bio: 'متخصص في بناء منصات الويب التفاعلية، شاشات الكاشير السريعة، ولوحات التحكم الحديثة بأدق التفاصيل.',
          skills: ['React', 'Next.js', 'TypeScript', 'UI / UX Systems'],
        },
      ],
      stackLabel: 'التقنيات الأساسية اللي بنشتغل بيها',
      stackItems: [
        { name: 'React.js', color: '#38bdf8' },
        { name: 'Next.js', color: '#f8fafc' },
        { name: 'Node.js', color: '#4ade80' },
        { name: 'PostgreSQL', color: '#60a5fa' },
        { name: 'TypeScript', color: '#3b82f6' },
        { name: 'REST & AI', color: '#a78bfa' },
      ],
    },
    projects: {
      kicker: 'أعمالنا الفعلية',
      titleStart: 'منصات مباشرة',
      titleAccent: 'وأنظمة مؤسسات خاصة.',
      description:
        'مجموعة من مشاريعنا الفعلية ما بين منصات ويب مفتوحة للجمهور وأنظمة خاصة تابعة لمؤسسات—الأنظمة الخاصة معروضة بلقطات حقيقية من بيئة التشغيل وتفاصيلها الهندسية.',
      filters: [
        { id: 'all', label: 'كل المشاريع' },
        { id: 'web', label: 'منصات ويب مباشرة' },
        { id: 'systems', label: 'أنظمة خاصة وكاشير' },
      ],
      liveBadge: 'موقع مباشر',
      privateBadge: 'نظام خاص بمؤسسة',
      visitSite: 'زيارة الموقع',
      requestDemo: 'اطلب معاينة خاصة',
      viewDetails: 'الصور والتفاصيل',
      closeModal: 'إغلاق',
      privateNote:
        'هذا النظام مخصص لمؤسسة ودخوله محمي بصلاحيات خاصة—نعرض هنا لقطات حقيقية من داخل النظام وتفاصيل بنائه.',
      highlightsLabel: 'أبرز المميزات الهندسية',
      galleryLabel: 'لقطات من داخل النظام',
      items: [
        {
          id: 'offers-world',
          category: 'web',
          categoryLabel: 'منصة عروض وخصومات تجارية',
          accessType: 'public',
          liveUrl: 'https://www.offers-world.one/',
          domain: 'offers-world.one',
          title: 'Offers World — منصة العروض والخصومات',
          summary:
            'منصة إلكترونية مباشرة بتقدم أكواد خصم وتذاكر ذكية وعروض حصرية من أفضل المحلات والشركاء التجاريين لتجربة تسوق أوفر.',
          tech: ['React', 'Next.js', 'Node.js', 'PostgreSQL'],
          status: 'موقع مباشر',
          images: [
            {
              src: '/images/projects/offers-world.jpg',
              caption: 'الواجهة الرئيسية لمنصة Offers World — بطاقات الخصم الذكية وأكواد الشركاء',
            },
          ],
          stats: [
            { num: 'LIVE', lbl: 'offers-world.one' },
            { num: 'VIP', lbl: 'تذاكر خصم' },
            { num: 'SSR', lbl: 'تصفح سريع' },
          ],
          highlights: [
            'تجربة تصفح جذابة تعرض بطاقات الخصم الحصرية وأكواد التوفير (SYS-CODE / VIP Voucher) بسهولة.',
            'صفحة تعريفية متكاملة تشمل طريقة الاستخدام وفيديو الشرح وقائمة الشركاء التجاريين.',
            'بنية برمجية مرنة لاستيعاب العروض المتجددة وتوسع الشركاء التجاريين.',
          ],
        },
        {
          id: 'fokzanqa',
          category: 'web',
          categoryLabel: 'منصة الإنقاذ الأكاديمي للجامعات',
          accessType: 'public',
          liveUrl: 'https://www.fokzanqa.site',
          domain: 'fokzanqa.site',
          title: 'فك زنقة (Fok Zanqa) — إحنا معاك لحد ما تفهم',
          summary:
            'منصة الإنقاذ الأكاديمي الأولى لطلاب الجامعات—بتوصل الطالب بأفضل مدرس جامعي معتمد خلال 15 دقيقة للشرح وحل الشيتات وورش العمل مع نظام نقاط ومكافآت.',
          tech: ['React', 'Next.js', 'Node.js', 'Responsive UI'],
          status: 'موقع مباشر',
          images: [
            {
              src: '/images/projects/fokzanqa.jpg',
              caption: 'واجهة منصة فك زنقة — البحث عن المواد، المطابقة السريعة خلال 15 دقيقة، وورش العمل',
            },
          ],
          stats: [
            { num: '+10K', lbl: 'زنقة اتفكت' },
            { num: '4.9/5', lbl: 'تقييم الطلاب' },
            { num: '15 د', lbl: 'سرعة مطابقة' },
          ],
          highlights: [
            'محرك بحث ومطابقة فوري يرشح أفضل 3 مدرسين جامعيين معتمدين حسب المادة خلال أقل من 15 دقيقة.',
            'دعم الشرح المباشر وحل الشيتات (أونلاين أو في الجامعة)، وورش العمل، ومتابعة باختبار قصير بعد الجلسة.',
            'نظام نقاط ومكافآت للطلاب ولوحة إدارة شاملة (Admin & نشر الزنقة) وضمان استرداد 100%.',
          ],
        },
        {
          id: 'rosae-boutique',
          category: 'web',
          categoryLabel: 'متجر إلكتروني فاخر',
          accessType: 'public',
          liveUrl: 'https://rosae-seven.vercel.app',
          domain: 'rosae-seven.vercel.app',
          title: 'Rosaé — بوتيك الزهور والباقات الفاخرة',
          summary:
            'متجر إلكتروني فاخر لتنسيقات الورد الطبيعية والباقات المصممة يدوياً مع خدمة توصيل تغطي أنحاء مصر.',
          tech: ['React', 'Next.js', 'Tailwind CSS', 'Vercel'],
          status: 'موقع مباشر',
          images: [],
          stats: [
            { num: 'LIVE', lbl: 'rosae-seven.vercel.app' },
            { num: 'Luxury', lbl: 'تصميم فاخر' },
            { num: 'EG', lbl: 'توصيل مصر' },
          ],
          highlights: [
            'تجربة تسوق راقية تبرز باقات الورد والتنسيقات اليدوية بأسلوب بصري فاخر.',
            'واجهة سريعة ومتجاوبة تسهل تصفح المنتجات وطلب الهدايا من الموبايل.',
            'منصة منشورة على Vercel بأداء عالٍ وسرعة تحميل ممتازة.',
          ],
        },
        {
          id: 'athar-erp',
          category: 'systems',
          categoryLabel: 'نظام ERP صناعي ومالي',
          accessType: 'private',
          title: 'نظام أثر (Athar) — الإدارة الصناعية والمالية',
          summary:
            'نظام ERP متكامل للمصانع والشركات لمتابعة السيولة النقدية والخزائن والبنوك، المخزون والمنتجات والمقاسات، الإنتاج المرن ومعدل الهالك، وفواتير العملاء والموردين.',
          tech: ['Next.js', 'React', 'Node.js', 'PostgreSQL'],
          status: 'نظام خاص متصل بـ PostgreSQL',
          images: [
            {
              src: '/images/projects/athar-dashboard.jpg',
              caption: 'لوحة القيادة والمؤشرات الصناعية والمالية اللحظية',
            },
            {
              src: '/images/projects/athar-invoices.jpg',
              caption: 'إدارة العملاء والموردين والفواتير والمديونيات والخزائن',
            },
          ],
          stats: [
            { num: '7', lbl: 'وحدات متكاملة' },
            { num: 'PostgreSQL', lbl: 'قاعدة بيانات' },
            { num: 'Zero', lbl: 'قيود ثابتة' },
          ],
          highlights: [
            'متابعة لحظية للسيولة المتاحة (خزينة وبنوك) وصافي السيولة بعد الالتزامات ومعدل الهالك الفعلي.',
            'وحدة إدارة المخزن والمنتجات والمقاسات والإنتاج المرن وتكاليف التشغيل الشاملة.',
            'إصدار فواتير البيع والشراء مع الإيداع الفوري في الخزينة أو المحفظة ومتابعة المديونيات.',
          ],
        },
        {
          id: 'systmix-pos',
          category: 'systems',
          categoryLabel: 'نظام نقاط بيع وكاشير',
          accessType: 'private',
          title: 'SYSTMIX POS — نظام كاشير السوبر ماركت',
          summary:
            'شاشة كاشير احترافية فائقة السرعة تدعم قارئ الباركود، اختصارات الكيبورد السريعة، الدفع كاش وآجل ومحافظ وإنستاباي، طلبات الأونلاين والدليفري، وتقفيل الوردية (Z-Report).',
          tech: ['React', 'Node.js', 'PostgreSQL', 'Barcode / Thermal'],
          status: 'نظام عملاء فعلي',
          images: [
            {
              src: '/images/projects/systmix-pos.png',
              caption: 'واجهة الكاشير الرئيسية — البيع المباشر، الدليفري، واختصارات لوحة المفاتيح',
            },
          ],
          stats: [
            { num: 'F1–F5', lbl: 'اختصارات فورية' },
            { num: 'Z-Report', lbl: 'تقفيل الوردية' },
            { num: 'InstaPay', lbl: 'طرق دفع متعددة' },
          ],
          highlights: [
            'تنفيذ كامل باختصارات الكيبورد (F1 دفع كاش، F2 بيع آجل، F3 صنف حر، F5 تعليق الفاتورة، Esc تفريغ).',
            'يدعم الصالة والبيع المباشر وتوصيل الدليفري وطلبات الأونلاين والعملاء والذمم.',
            'تقفيل ورديات دقيق (Z-Report) وإدارة المرتجعات والمصروفات وتكويد الأصناف.',
          ],
        },
        {
          id: 'examforge-ai',
          category: 'systems',
          categoryLabel: 'منصة تعليمية بالذكاء الاصطناعي',
          accessType: 'private',
          title: 'ExamForge — منصة إعداد وتوليد الامتحانات',
          summary:
            'بوابة معلمين معتمدة تعمل بمحرك Exam Forge AI Engine v2.0 لتوليد الامتحانات من بنك الأسئلة ومصادر المادة في دقائق مع نماذج متعددة وشريط الإجابة النموذجية.',
          tech: ['Next.js', 'React', 'Node.js', 'AI Engine v2.0'],
          status: 'بوابة خاصة للمعلمين',
          images: [
            {
              src: '/images/projects/examforge-teacher.jpg',
              caption: 'لوحة تحكم المعلم المعتمد وتوليد الامتحانات بالذكاء الاصطناعي',
            },
          ],
          stats: [
            { num: 'AI v2.0', lbl: 'محرك التوليد' },
            { num: 'نماذج', lbl: 'متعددة تلقائياً' },
            { num: 'RBAC', lbl: 'حسابات معتمدة' },
          ],
          highlights: [
            'توليد امتحانات معتمدة في دقائق من بنك الأسئلة الخاص بالمعلم وكتب ومصادر المادة.',
            'إخراج نماذج امتحانات متعددة تلقائياً مع شريط الإجابة النموذجية وتخصيص شكل الورقة.',
            'تنظيم المواد والسنوات الدراسية المخصصة لكل حساب معلم مع أرشيف كامل للامتحانات.',
          ],
        },
      ],
    },
    contact: {
      kicker: 'تواصل معنا',
      titleStart: 'جاهز تبدأ مشروعك',
      titleAccent: 'أو نظامك الجاي؟',
      description:
        'تواصل معانا مباشرة على الواتساب أو الجيميل أو صفحاتنا الرسمية—أو ابعتلنا تفاصيل فكرتك من النموذج وهنرد عليك فوراً.',
      available: 'متاحين لتنفيذ منصات الويب وأنظمة الشركات والكاشير',
      channels: [
        {
          id: 'whatsapp',
          label: 'واتساب / اتصال مباشر',
          value: '01097321202',
          href: 'https://wa.me/201097321202',
        },
        {
          id: 'email',
          label: 'البريد الإلكتروني (Gmail)',
          value: 'systmixxx@gmail.com',
          href: 'mailto:systmixxx@gmail.com',
        },
        {
          id: 'facebook',
          label: 'صفحة فيسبوك',
          value: 'SYSTMIX Facebook',
          href: 'https://www.facebook.com/share/p/1D11pAwSAd/',
        },
        {
          id: 'instagram',
          label: 'إنستجرام',
          value: '@systmixx',
          href: 'https://www.instagram.com/systmixx/',
        },
        {
          id: 'tiktok',
          label: 'تيك توك',
          value: '@systmix',
          href: 'https://www.tiktok.com/@systmix',
        },
      ],
      form: {
        nameLabel: 'الاسم',
        namePlaceholder: 'اسمك أو اسم الشركة...',
        emailLabel: 'رقم الواتساب أو الإيميل',
        emailPlaceholder: '010... أو you@company.com',
        scopeLabel: 'نوع المشروع المطلوب',
        scopes: ['منصة ويب', 'نظام إدارة / ERP', 'نظام كاشير POS', 'منصة تعليمية / AI'],
        messageLabel: 'تفاصيل المشروع',
        messagePlaceholder: 'اكتبلنا نبذة عن مشروعك أو اطلب معاينة خاصة لأحد الأنظمة...',
        submit: 'إرسال عبر واتساب',
        submitEmail: 'إرسال عبر الإيميل',
        successTitle: 'تم تجهيز رسالتك!',
        successDesc:
          'تقدر تتواصل معانا في أي وقت مباشرة على واتساب 01097321202 أو الإيميل systmixxx@gmail.com.',
        reset: 'كتابة رسالة تانية',
      },
    },
    footer: {
      rights: 'SYSTMIX — Programming & Systems. مبني بشغف وكود نظيف.',
      backToTop: 'العودة للأعلى',
    },
  },
};

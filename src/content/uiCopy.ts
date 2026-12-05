import { Locale } from "@/lib/i18n";

export interface SiteCopy {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    about: string;
    products: string;
    projects: string;
    catalogue: string;
    inspiration: string;
    contact: string;
    requestQuote: string;
    search: string;
    languageLabel: string;
    allProducts: string;
    exploreCategory: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    supporting: string;
    primaryCta: string;
    secondaryCta: string;
    scrollCue: string;
  };
  about: {
    label: string;
    heading: string;
    intro: string;
    body: string;
    verifiedBlockTitle: string;
    verifiedBlockText: string;
    verifiedFacts: { label: string; value: string }[];
    cta: string;
  };
  solutions: {
    label: string;
    heading: string;
    subheading: string;
    exploreLabel: string;
    viewAll: string;
  };
  projects: {
    label: string;
    heading: string;
    subheading: string;
    viewProject: string;
    viewAll: string;
    allSectors: string;
  };
  whyGts: {
    label: string;
    heading: string;
    items: {
      icon: "quality" | "expertise" | "consultation" | "execution";
      title: string;
      description: string;
    }[];
  };
  catalogue: {
    label: string;
    heading: string;
    description: string;
    browseCta: string;
    downloadCta: string;
    editionNote: string;
  };
  inspiration: {
    label: string;
    heading: string;
    subheading: string;
    readArticle: string;
    viewAll: string;
  };
  testimonials: {
    label: string;
    heading: string;
    placeholderNotice: string;
    slots: {
      slotTitle: string;
      placeholderQuote: string;
      clientRolePlaceholder: string;
      sectorPlaceholder: string;
    }[];
  };
  finalCta: {
    eyebrow: string;
    headline: string;
    supporting: string;
    cta: string;
  };
  footer: {
    intro: string;
    productNavTitle: string;
    mainNavTitle: string;
    contactTitle: string;
    newsletterTitle: string;
    newsletterPlaceholder: string;
    newsletterButton: string;
    newsletterSuccess: string;
    address: string;
    phone: string;
    email: string;
    copyright: string;
    verifiedNote: string;
  };
  pages: {
    aboutPage: {
      eyebrow: string;
      title: string;
      lead: string;
      philosophyTitle: string;
      philosophyBody: string;
      craftTitle: string;
      craftBody: string;
      milestonesTitle: string;
      milestonesNote: string;
    };
    productDetail: {
      specifications: string;
      materialsFinishes: string;
      applications: string;
      installation: string;
      relatedProjects: string;
      relatedProducts: string;
      requestQuote: string;
      backToProducts: string;
      sampleSpecNote: string;
    };
    projectDetail: {
      overview: string;
      challenge: string;
      solution: string;
      beforeAfterTitle: string;
      beforeLabel: string;
      afterLabel: string;
      dragInstruction: string;
      galleryTitle: string;
      relatedProducts: string;
      backToProjects: string;
    };
    cataloguePage: {
      eyebrow: string;
      title: string;
      subtitle: string;
      previewTitle: string;
      previousSpread: string;
      nextSpread: string;
      downloadNotice: string;
      requestPrinted: string;
    };
    contactPage: {
      eyebrow: string;
      title: string;
      subtitle: string;
      officeLabel: string;
      phoneLabel: string;
      emailLabel: string;
      hoursLabel: string;
      hoursValue: string;
      formTitle: string;
      nameLabel: string;
      emailInputLabel: string;
      phoneInputLabel: string;
      subjectLabel: string;
      messageLabel: string;
      submitButton: string;
      successMessage: string;
    };
    quotePage: {
      eyebrow: string;
      title: string;
      subtitle: string;
      projectTypeLabel: string;
      projectTypes: string[];
      solutionsLabel: string;
      areaLabel: string;
      locationLabel: string;
      timelineLabel: string;
      timelines: string[];
      notesLabel: string;
      submitButton: string;
      successTitle: string;
      successBody: string;
      stepNote: string;
    };
    searchPage: {
      eyebrow: string;
      title: string;
      placeholder: string;
      noResults: string;
      productsHeading: string;
      projectsHeading: string;
      articlesHeading: string;
      promptHint: string;
    };
    notFound: {
      code: string;
      title: string;
      description: string;
      homeCta: string;
      productsCta: string;
    };
  };
}

export const SITE_COPY: Record<Locale, SiteCopy> = {
  en: {
    meta: {
      title: "GTS — Global Trading Services | Luxury Architectural Solutions",
      description:
        "Architectural ceiling systems, decorative wall finishes, refined flooring, and acoustic solutions by GTS – Global Trading Services.",
    },
    nav: {
      home: "Home",
      about: "About",
      products: "Products",
      projects: "Projects",
      catalogue: "Catalogue",
      inspiration: "Inspiration",
      contact: "Contact",
      requestQuote: "Request a Quote",
      search: "Search",
      languageLabel: "العربية",
      allProducts: "View All Solutions",
      exploreCategory: "Explore Category",
    },
    hero: {
      eyebrow: "GTS — GLOBAL TRADING SERVICES",
      headline: "Architecture Meets Elegance.",
      supporting:
        "Discover premium ceiling systems and decorative solutions that transform ordinary spaces into exceptional environments.",
      primaryCta: "Explore Our Solutions",
      secondaryCta: "Discover GTS",
      scrollCue: "Scroll to Explore",
    },
    about: {
      label: "ABOUT GTS",
      heading: "Design, Quality and Experience.",
      intro:
        "GTS — Global Trading Services is an Egyptian architectural materials and interior finishing house specializing in contemporary ceiling systems, decorative wall finishes, flooring, and acoustic environments.",
      body: "From precision gypsum structures and stretch ceilings with integrated lighting to sculpted decorative surfaces and engineered flooring, we partner with architects, interior designers, and developers to elevate commercial, hospitality, and residential spaces.",
      verifiedBlockTitle: "Verified Company Profile",
      verifiedBlockText:
        "Headquartered in Giza Square, Egypt — specializing in the supply, import/export, and architectural execution of ceiling systems and decorative interior materials.",
      verifiedFacts: [
        { label: "Headquarters", value: "Giza Square, Egypt" },
        { label: "Core Focus", value: "Ceilings, Walls, Flooring & Acoustics" },
        { label: "Experience & Credentials", value: "[Verified Metrics Slot — Ready for Official GTS Data]" },
      ],
      cta: "Discover More",
    },
    solutions: {
      label: "OUR SOLUTIONS",
      heading: "Curated Architectural Systems.",
      subheading:
        "Four integrated material disciplines engineered for spatial harmony, lighting integration, and enduring finish quality.",
      exploreLabel: "Explore System",
      viewAll: "View Full Collection",
    },
    projects: {
      label: "FEATURED PROJECTS",
      heading: "Spaces Shaped by Precision.",
      subheading:
        "An editorial showcase illustrating how GTS ceiling, wall, flooring, and acoustic systems perform across luxury residential, commercial, hospitality, and modern office interiors.",
      viewProject: "View Project",
      viewAll: "Explore All Projects",
      allSectors: "All Sectors",
    },
    whyGts: {
      label: "WHY CHOOSE GTS",
      heading: "Built on Architectural Discipline.",
      items: [
        {
          icon: "quality",
          title: "Product Quality",
          description:
            "Carefully curated ceiling, wall, flooring, and acoustic materials selected for structural consistency, refined surface finish, and lasting performance.",
        },
        {
          icon: "expertise",
          title: "Technical Expertise",
          description:
            "Specialized knowledge in gypsum architecture, stretch ceiling tensioning, integrated linear lighting channels, and acoustic assemblies.",
        },
        {
          icon: "consultation",
          title: "Design Consultation",
          description:
            "Collaborative material selection and specification guidance tailored to architects, interior studios, and discerning property owners.",
        },
        {
          icon: "execution",
          title: "Professional Execution",
          description:
            "Disciplined site coordination and installation standards that preserve crisp shadow-gaps, clean transitions, and architectural intent.",
        },
      ],
    },
    catalogue: {
      label: "PRODUCT CATALOGUE",
      heading: "Explore the GTS Collection.",
      description:
        "Browse our digital architectural lookbook featuring ceiling profiles, decorative wall systems, engineered flooring, and acoustic treatments curated for contemporary spaces.",
      browseCta: "Browse Catalogue",
      downloadCta: "Download Catalogue",
      editionNote: "Digital Architectural Edition — Preview & Specification Index",
    },
    inspiration: {
      label: "INSPIRATION & KNOWLEDGE",
      heading: "Editorial Perspectives.",
      subheading:
        "Architectural insights on contemporary ceiling geometry, material selection, and lighting integration.",
      readArticle: "Read Article",
      viewAll: "View All Articles",
    },
    testimonials: {
      label: "CLIENT PERSPECTIVES",
      heading: "Trusted by Design Professionals.",
      placeholderNotice:
        "Placeholder visual structure only — awaiting verified client testimonials and attribution from GTS.",
      slots: [
        {
          slotTitle: "Verified Testimonial Slot 01",
          placeholderQuote:
            "Reserved for an authentic client review highlighting GTS ceiling system precision, integrated lighting coordination, and on-site finish quality.",
          clientRolePlaceholder: "[Verified Client Name & Title]",
          sectorPlaceholder: "Hospitality / Architectural Studio",
        },
        {
          slotTitle: "Verified Testimonial Slot 02",
          placeholderQuote:
            "Reserved for an authentic project partner endorsement covering technical consultation, decorative wall finishes, and timely execution.",
          clientRolePlaceholder: "[Verified Client Name & Title]",
          sectorPlaceholder: "Commercial Development",
        },
        {
          slotTitle: "Verified Testimonial Slot 03",
          placeholderQuote:
            "Reserved for an authentic residential or corporate client testimonial verifying material durability and architectural elegance.",
          clientRolePlaceholder: "[Verified Client Name & Title]",
          sectorPlaceholder: "Private Residence / Corporate Office",
        },
      ],
    },
    finalCta: {
      eyebrow: "PRIVATE CONSULTATION",
      headline: "Ready to Transform Your Space?",
      supporting: "Let's discuss your next architectural project.",
      cta: "Request a Consultation",
    },
    footer: {
      intro:
        "GTS — Global Trading Services delivers architectural ceiling systems, decorative wall finishes, flooring, and acoustic solutions crafted for refined contemporary interiors.",
      productNavTitle: "Solutions",
      mainNavTitle: "Navigation",
      contactTitle: "Contact",
      newsletterTitle: "Architectural Briefings",
      newsletterPlaceholder: "Enter your email address",
      newsletterButton: "Subscribe",
      newsletterSuccess: "Thank you. Your address has been recorded for GTS updates.",
      address: "1 Qura Ben Churiq Street, Giza Square, Egypt",
      phone: "+2 010 133 63 881",
      email: "info@gts-eg.com",
      copyright: "GTS — Global Trading Services. All rights reserved.",
      verifiedNote: "Official contact details sourced from gts-eg.com",
    },
    pages: {
      aboutPage: {
        eyebrow: "ABOUT GTS",
        title: "Architectural Materials, Elevated to a Showroom Experience.",
        lead: "GTS — Global Trading Services specializes in modern ceiling decoration, decorative interior materials, and architectural finishing solutions in Egypt.",
        philosophyTitle: "Design Philosophy",
        philosophyBody:
          "We believe the ceiling and interior envelope define the atmosphere of every room. By combining clean architectural lines, concealed illumination, and tactile material finishes, GTS helps transform structural interiors into cohesive environments.",
        craftTitle: "Breadth of Capabilities",
        craftBody:
          "Our portfolio spans gypsum board architecture, stretch ceiling systems, classic plaster and timber accents, decorative wall paints and 3D wall coverings, vinyl, parquet, epoxy, and carpet flooring, alongside architectural acoustic treatments.",
        milestonesTitle: "Verified Company Credentials",
        milestonesNote:
          "Placeholder section reserved for verified GTS founding year, completed project count, ISO/quality certifications, and official brand partnerships. No statistics have been fabricated.",
      },
      productDetail: {
        specifications: "Technical Specifications",
        materialsFinishes: "Available Materials & Finishes",
        applications: "Architectural Applications",
        installation: "Installation & Integration",
        relatedProjects: "Related Projects",
        relatedProducts: "Related Products",
        requestQuote: "Request a Quote for This System",
        backToProducts: "Back to All Solutions",
        sampleSpecNote:
          "Sample specification structure — replace values with official GTS technical datasheet figures.",
      },
      projectDetail: {
        overview: "Project Overview",
        challenge: "Architectural Brief",
        solution: "GTS Material Execution",
        beforeAfterTitle: "Spatial Transformation",
        beforeLabel: "Before",
        afterLabel: "After",
        dragInstruction: "Drag slider or use arrow keys to compare",
        galleryTitle: "Architectural Gallery",
        relatedProducts: "Systems Featured in This Space",
        backToProjects: "Back to Projects Portfolio",
      },
      cataloguePage: {
        eyebrow: "THE GTS COLLECTION",
        title: "Interactive Architectural Catalogue",
        subtitle:
          "Explore curated spreads of GTS ceiling systems, decorative walls, flooring, and acoustic solutions. Navigate spread-by-spread below or request the complete specification package.",
        previewTitle: "Interactive Spread Preview",
        previousSpread: "Previous Spread",
        nextSpread: "Next Spread",
        downloadNotice:
          "PDF download triggers a specification summary sheet until the official GTS print PDF is uploaded.",
        requestPrinted: "Request Printed Edition",
      },
      contactPage: {
        eyebrow: "CONTACT GTS",
        title: "Begin a Conversation.",
        subtitle:
          "Connect with our architectural consultation team in Giza Square for material samples, project inquiries, and showroom appointments.",
        officeLabel: "Showroom & Office",
        phoneLabel: "Telephone",
        emailLabel: "Electronic Mail",
        hoursLabel: "Consultation Hours",
        hoursValue: "[Placeholder — Confirm Official GTS Working Hours]",
        formTitle: "Send an Inquiry",
        nameLabel: "Full Name",
        emailInputLabel: "Email Address",
        phoneInputLabel: "Phone Number",
        subjectLabel: "Subject",
        messageLabel: "Project or Inquiry Details",
        submitButton: "Send Message",
        successMessage:
          "Thank you for reaching out. Our consultation team will review your inquiry and respond promptly.",
      },
      quotePage: {
        eyebrow: "PROJECT QUOTATION",
        title: "Request a Consultation & Quote.",
        subtitle:
          "Share your spatial requirements and preferred GTS systems. Our technical team will prepare a tailored material and execution proposal.",
        projectTypeLabel: "Project Sector",
        projectTypes: [
          "Luxury Residential",
          "Commercial / Retail",
          "Hospitality",
          "Modern Office",
          "Other Architectural Project",
        ],
        solutionsLabel: "Required Solutions",
        areaLabel: "Estimated Area (m²)",
        locationLabel: "Project Location",
        timelineLabel: "Target Timeline",
        timelines: [
          "Immediate (Within 1 Month)",
          "1 – 3 Months",
          "3 – 6 Months",
          "Design & Specification Phase",
        ],
        notesLabel: "Architectural Notes & Specifications",
        submitButton: "Submit Quotation Request",
        successTitle: "Quotation Request Received",
        successBody:
          "Thank you. Your project brief has been recorded. A GTS architectural consultant will contact you to review technical specifications and material samples.",
        stepNote: "Direct Consultation — No Obligation",
      },
      searchPage: {
        eyebrow: "GLOBAL SEARCH",
        title: "Search the Showroom.",
        placeholder: "Search ceiling systems, acoustic baffles, projects, articles...",
        noResults: "No matching items found. Try searching for ceilings, walls, flooring, acoustics, or hospitality.",
        productsHeading: "Products & Systems",
        projectsHeading: "Featured Projects",
        articlesHeading: "Inspiration & Knowledge",
        promptHint: "Type a keyword to filter across all GTS solutions, case studies, and editorial articles.",
      },
      notFound: {
        code: "404",
        title: "This Space Does Not Exist.",
        description:
          "The architectural page you requested could not be found. Return to the GTS showroom or explore our curated material solutions.",
        homeCta: "Return Home",
        productsCta: "Explore Solutions",
      },
    },
  },
  ar: {
    meta: {
      title: "GTS — جلوبال تريدنج سيرفيسز | الأنظمة المعمارية والديكور الفاخر",
      description:
        "أنظمة الأسقف المعمارية، حلول الجدران الديكورية، الأرضيات الراقية، والحلول الصوتية من GTS – جلوبال تريدنج سيرفيسز.",
    },
    nav: {
      home: "الرئيسية",
      about: "عن الشركة",
      products: "المنتجات",
      projects: "المشاريع",
      catalogue: "الكتالوج",
      inspiration: "الإلهام والمعرفة",
      contact: "تواصل معنا",
      requestQuote: "اطلب عرض سعر",
      search: "بحث",
      languageLabel: "English",
      allProducts: "عرض جميع الحلول",
      exploreCategory: "استكشف الفئة",
    },
    hero: {
      eyebrow: "GTS — جلوبال تريدنج سيرفيسز",
      headline: "حيث تلتقي العمارة بالأناقة.",
      supporting:
        "اكتشف أنظمة الأسقف الفاخرة والحلول الديكورية المعمارية التي تحول المساحات العادية إلى بيئات استثنائية.",
      primaryCta: "استكشف حلولنا",
      secondaryCta: "تعرّف على GTS",
      scrollCue: "تصفّح المعرض",
    },
    about: {
      label: "عن GTS",
      heading: "التصميم والجودة والخبرة.",
      intro:
        "تُعد شركة GTS — جلوبال تريدنج سيرفيسز بيتاً مصرياً متخصصاً في المواد المعمارية والتشطيبات الداخلية الحديثة، مع تركيز رائد على أنظمة الأسقف الديكورية، وحلول الجدران، والأرضيات، والبيئات الصوتية.",
      body: "بدءاً من تشكيلات الجبس بورد الدقيقة والأسقف المشدودة المزودة بالإضاءة المدمجة، وصولاً إلى الأسطح الديكورية والأرضيات الهندسية الراقية، نعمل جنباً إلى جنب مع المعماريين ومصممي الديكور والمطورين للارتقاء بالمساحات السكنية والتجارية والفندقية.",
      verifiedBlockTitle: "ملف الشركة الموثّق",
      verifiedBlockText:
        "يقع مقرنا في ميدان الجيزة، مصر — متخصصون في توريد واستيراد وتصدير وتنفيذ أنظمة الأسقف ومواد الديكور والتشطيبات المعمارية.",
      verifiedFacts: [
        { label: "المقر الرئيسي", value: "ميدان الجيزة، مصر" },
        { label: "التخصص الأساسي", value: "الأسقف، الجدران، الأرضيات والحلول الصوتية" },
        { label: "الخبرات والاعتمادات", value: "[خانة البيانات الموثقة — جاهزة لإدراج أرقام GTS الرسمية]" },
      ],
      cta: "اكتشف المزيد",
    },
    solutions: {
      label: "حلولنا المعمارية",
      heading: "أنظمة مواد مختارة بعناية.",
      subheading:
        "أربعة قطاعات متكاملة من الحلول المعمارية المصممة لتحقيق الانسجام الفراغي وتكامل الإضاءة وجودة التشطيب.",
      exploreLabel: "استكشف النظام",
      viewAll: "عرض المجموعة الكاملة",
    },
    projects: {
      label: "مشاريع مختارة",
      heading: "مساحات صيغت بدقة معمارية.",
      subheading:
        "معرض تحريري يستعرض كيف تندمج أنظمة الأسقف والجدران والأرضيات والحلول الصوتية في المساحات السكنية والتجارية والفندقية والمكتبية.",
      viewProject: "عرض المشروع",
      viewAll: "استكشف جميع المشاريع",
      allSectors: "جميع القطاعات",
    },
    whyGts: {
      label: "لماذا GTS؟",
      heading: "قائمة على الانضباط المعماري.",
      items: [
        {
          icon: "quality",
          title: "جودة المنتجات",
          description:
            "مواد مختارة بعناية للأسقف والجدران والأرضيات والحلول الصوتية لضمان ثبات الأداء ونقاء التشطيب على المدى الطويل.",
        },
        {
          icon: "expertise",
          title: "الخبرة الفنية",
          description:
            "دراية هندسية متخصصة في أنظمة الجبس المعماري، والأسقف المشدودة، وقنوات الإضاءة المخفية، والمعالجات الصوتية.",
        },
        {
          icon: "consultation",
          title: "الاستشارات التصميمية",
          description:
            "دعم متكامل في اختيار الخامات والمواصفات الفنية بالتعاون مع المعماريين ومكاتب التصميم الداخلي وملاك المشاريع.",
        },
        {
          icon: "execution",
          title: "التنفيذ الاحترافي",
          description:
            "معايير تنفيذ دقيقة في الموقع تحافظ على استقامة الفواصل الظلية ونظافة الالتقاءات المعمارية وفق الرؤية التصميمية.",
        },
      ],
    },
    catalogue: {
      label: "كتالوج المنتجات",
      heading: "استكشف مجموعة GTS.",
      description:
        "تصفّح الإصدار المعماري الرقمي الذي يضم قطاعات الأسقف، وأنظمة الجدران الديكورية، والأرضيات، والحلول الصوتية للمساحات المعاصرة.",
      browseCta: "تصفّح الكتالوج",
      downloadCta: "تحميل الكتالوج",
      editionNote: "الإصدار المعماري الرقمي — معاينة وفهرس المواصفات",
    },
    inspiration: {
      label: "الإلهام والمعرفة",
      heading: "رؤى معمارية تحريرية.",
      subheading:
        "مقالات متخصصة حول اتجاهات تصميم الأسقف الحديثة، واختيار الخامات، وتكامل الإضاءة المعمارية.",
      readArticle: "اقرأ المقال",
      viewAll: "عرض جميع المقالات",
    },
    testimonials: {
      label: "آراء العملاء",
      heading: "ثقة محترفي التصميم والعمارة.",
      placeholderNotice:
        "هيكل عرض نموذجي فقط — بانتظار إدراج شهادات وآراء عملاء GTS الموثقة دون أي محتوى مختلق.",
      slots: [
        {
          slotTitle: "خانة شهادة عميل موثقة ٠١",
          placeholderQuote:
            "مساحة مخصصة لرأي عميل حقيقي يبرز دقة أنظمة الأسقف من GTS وتكامل الإضاءة المعمارية وجودة التشطيب النهائي.",
          clientRolePlaceholder: "[اسم العميل الموثق والمنصب]",
          sectorPlaceholder: "قطاع الضيافة / مكتب معماري",
        },
        {
          slotTitle: "خانة شهادة عميل موثقة ٠٢",
          placeholderQuote:
            "مساحة مخصصة لشهادة شريك مشروع حقيقي حول الاستشارات الفنية وتشطيبات الجدران والالتزام بالجدول الزمني.",
          clientRolePlaceholder: "[اسم العميل الموثق والمنصب]",
          sectorPlaceholder: "تطوير تجاري",
        },
        {
          slotTitle: "خانة شهادة عميل موثقة ٠٣",
          placeholderQuote:
            "مساحة مخصصة لرأي عميل سكني أو إداري يؤكد متانة الخامات والأناقة المعمارية في التنفيذ.",
          clientRolePlaceholder: "[اسم العميل الموثق والمنصب]",
          sectorPlaceholder: "فيلا سكنية / مقر إداري",
        },
      ],
    },
    finalCta: {
      eyebrow: "استشارة معمارية خاصة",
      headline: "هل أنت مستعد لتحويل مساحتك؟",
      supporting: "دعنا نناقش تفاصيل مشروعك المعماري القادم.",
      cta: "اطلب استشارة",
    },
    footer: {
      intro:
        "تقدم GTS — جلوبال تريدنج سيرفيسز أنظمة الأسقف المعمارية، وتشطيبات الجدران الديكورية، والأرضيات، والحلول الصوتية المصممة للمساحات الداخلية الراقية.",
      productNavTitle: "الحلول والمنتجات",
      mainNavTitle: "روابط سريعة",
      contactTitle: "تواصل معنا",
      newsletterTitle: "النشرة المعمارية",
      newsletterPlaceholder: "أدخل بريدك الإلكتروني",
      newsletterButton: "اشتراك",
      newsletterSuccess: "شكراً لك. تم تسجيل بريدك الإلكتروني لتلقي تحديثات GTS.",
      address: "١ شارع قرة بن شريك، ميدان الجيزة، مصر",
      phone: "+2 010 133 63 881",
      email: "info@gts-eg.com",
      copyright: "GTS — جلوبال تريدنج سيرفيسز. جميع الحقوق محفوظة.",
      verifiedNote: "بيانات التواصل الرسمية مستمدة من gts-eg.com",
    },
    pages: {
      aboutPage: {
        eyebrow: "عن GTS",
        title: "المواد المعمارية برؤية معرض تصميم عالمي.",
        lead: "تتخصص شركة GTS — جلوبال تريدنج سيرفيسز في ديكورات الأسقف الحديثة ومواد التشطيبات الداخلية والحلول المعمارية في مصر.",
        philosophyTitle: "فلسفة التصميم",
        philosophyBody:
          "نؤمن بأن السقف والغلاف الداخلي هما ما يصنعان هوية وإحساس كل فراغ. من خلال الجمع بين الخطوط المعمارية النقية والإضاءة المخفية والخامات الراقية، نساعد في تحويل المساحات إلى بيئات متكاملة.",
        craftTitle: "نطاق الإمكانات والحلول",
        craftBody:
          "تشمل حلولنا أنظمة الجبس بورد، والأسقف المشدودة، وتفاصيل الجبس الكلاسيكي والأخشاب، والدهانات الديكورية وورق الحائط ثلاثي الأبعاد، وأرضيات الفينيل والباركيه والإيبوكسي والسجاد، إلى جانب المعالجات الصوتية المعمارية.",
        milestonesTitle: "بيانات واعتمادات الشركة الموثقة",
        milestonesNote:
          "قسم مخصص لإدراج سنة التأسيس الرسمية وعدد المشاريع المنجزة وشهادات الجودة والشراكات المعتمدة لـ GTS فور توفرها دون اختلاق أي أرقام.",
      },
      productDetail: {
        specifications: "المواصفات الفنية",
        materialsFinishes: "الخامات والتشطيبات المتاحة",
        applications: "التطبيقات المعمارية",
        installation: "معلومات التركيب والتكامل",
        relatedProjects: "مشاريع ذات صلة",
        relatedProducts: "منتجات مشابهة",
        requestQuote: "اطلب عرض سعر لهذا النظام",
        backToProducts: "العودة إلى جميع الحلول",
        sampleSpecNote:
          "هيكل مواصفات نموذجي — يُستبدل ببيانات النشرة الفنية الرسمية الخاصة بـ GTS.",
      },
      projectDetail: {
        overview: "نظرة عامة على المشروع",
        challenge: "المتطلب المعماري",
        solution: "التنفيذ وخامات GTS",
        beforeAfterTitle: "التحول الفراغي (قبل وبعد)",
        beforeLabel: "قبل التنفيذ",
        afterLabel: "بعد التنفيذ",
        dragInstruction: "اسحب المؤشر أو استخدم الأسهم للمقارنة",
        galleryTitle: "معرض صور المشروع",
        relatedProducts: "الأنظمة المستخدمة في هذا المشروع",
        backToProjects: "العودة إلى معرض المشاريع",
      },
      cataloguePage: {
        eyebrow: "مجموعة GTS",
        title: "الكتالوج المعماري التفاعلي",
        subtitle:
          "استعرض صفحات مختارة من أنظمة الأسقف والجدران والأرضيات والحلول الصوتية. تنقّل بين الصفحات أدناه أو اطلب ملف المواصفات الكامل.",
        previewTitle: "معاينة تفاعلية لصفحات الكتالوج",
        previousSpread: "الصفحة السابقة",
        nextSpread: "الصفحة التالية",
        downloadNotice:
          "يتيح التحميل حالياً ملف ملخص المواصفات إلى حين رفع ملف الـ PDF الرسمي المطبوع لـ GTS.",
        requestPrinted: "اطلب نسخة مطبوعة",
      },
      contactPage: {
        eyebrow: "تواصل مع GTS",
        title: "ابدأ الحوار حول مشروعك.",
        subtitle:
          "تواصل مع فريق الاستشارات المعمارية في ميدان الجيزة لطلب عينات الخامات أو الاستفسار عن المشاريع وحجز موعد.",
        officeLabel: "المقر والمعرض",
        phoneLabel: "الهاتف",
        emailLabel: "البريد الإلكتروني",
        hoursLabel: "ساعات العمل",
        hoursValue: "[خانة نموذجية — يرجى تأكيد مواعيد العمل الرسمية]",
        formTitle: "أرسل استفسارك",
        nameLabel: "الاسم الكامل",
        emailInputLabel: "البريد الإلكتروني",
        phoneInputLabel: "رقم الهاتف",
        subjectLabel: "الموضوع",
        messageLabel: "تفاصيل المشروع أو الاستفسار",
        submitButton: "إرسال الرسالة",
        successMessage:
          "شكراً لتواصلك معنا. سيقوم فريق الاستشارات بمراجعة رسالتك والرد عليك في أقرب وقت.",
      },
      quotePage: {
        eyebrow: "طلب عرض سعر",
        title: "اطلب استشارة وعرض سعر مخصص.",
        subtitle:
          "شاركنا متطلبات مساحتك والأنظمة المطلوبة من GTS، وسيعد فريقنا الفني مقترحاً متكاملاً للخامات والتنفيذ.",
        projectTypeLabel: "قطاع المشروع",
        projectTypes: [
          "سكني فاخر",
          "تجاري ومعارض",
          "ضيافة وفنادق",
          "مكاتب إدارية حديثة",
          "مشروع معماري آخر",
        ],
        solutionsLabel: "الحلول المطلوبة",
        areaLabel: "المساحة التقديرية (م²)",
        locationLabel: "موقع المشروع",
        timelineLabel: "الجدول الزمني المستهدف",
        timelines: [
          "فوري (خلال شهر)",
          "١ – ٣ أشهر",
          "٣ – ٦ أشهر",
          "مرحلة التصميم والمواصفات",
        ],
        notesLabel: "ملاحظات معمارية ومواصفات إضافية",
        submitButton: "إرسال طلب عرض السعر",
        successTitle: "تم استلام طلب عرض السعر بنجاح",
        successBody:
          "شكراً لك. تم تسجيل تفاصيل مشروعك، وسيتواصل معك أحد مستشاري GTS لمراجعة المواصفات الفنية وعينات الخامات.",
        stepNote: "استشارة مباشرة — دون التزام",
      },
      searchPage: {
        eyebrow: "البحث الشامل",
        title: "ابحث في معرض GTS.",
        placeholder: "ابحث عن أنظمة الأسقف، الحلول الصوتية، المشاريع، المقالات...",
        noResults:
          "لم يتم العثور على نتائج مطابقة. جرّب البحث عن: الأسقف، الجدران، الأرضيات، الصوتيات، أو الفنادق.",
        productsHeading: "المنتجات والأنظمة",
        projectsHeading: "المشاريع المختارة",
        articlesHeading: "الإلهام والمعرفة",
        promptHint: "اكتب كلمة مفتاحية للبحث في جميع حلول ومشاريع ومقالات GTS.",
      },
      notFound: {
        code: "404",
        title: "هذه المساحة غير موجودة.",
        description:
          "تعذر العثور على الصفحة المطلوبة. يمكنك العودة إلى الصفحة الرئيسية أو استكشاف حلولنا المعمارية.",
        homeCta: "العودة للرئيسية",
        productsCta: "استكشف الحلول",
      },
    },
  },
};

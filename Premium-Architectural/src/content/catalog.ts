import { Locale } from "@/lib/i18n";
import { assetPath } from "@/lib/assets";
import {
  ArticleItem,
  CatalogueItem,
  CategoryItem,
  ProductItem,
  ProjectItem,
} from "./types";

interface PaCatalog {
  categories: CategoryItem[];
  products: ProductItem[];
  projects: ProjectItem[];
  articles: ArticleItem[];
  catalogues: CatalogueItem[];
}

const RAW_PA_CATALOG: Record<Locale, PaCatalog> = {
  en: {
    categories: [
      {
        slug: "ceiling-systems",
        title: "Ceiling Systems",
        shortTitle: "Ceilings",
        description:
          "Modern gypsum board assemblies, stretch ceilings, plaster and wood accents, and concealed linear lighting profiles.",
        image: "/images/solution-ceilings.jpg",
        highlights: [
          "Gypsum Board & Shadow-Gap Profiles",
          "Tensioned Stretch Ceilings",
          "Classic Plaster & Wood Detailing",
          "Integrated LED & Optical Fiber Lighting",
        ],
      },
      {
        slug: "wall-solutions",
        title: "Wall Solutions",
        shortTitle: "Walls",
        description:
          "3D fluted decorative panels, gypsum architectural detailing, decorative paints, and washable designer wall coverings.",
        image: "/images/solution-walls.jpg",
        highlights: [
          "3D Fluted & Architectural Wall Panels",
          "Decorative Mineral & Textured Paints",
          "Washable Designer Wallpapers",
          "Precision Gypsum Wall Mouldings",
        ],
      },
      {
        slug: "flooring-solutions",
        title: "Flooring Solutions",
        shortTitle: "Flooring",
        description:
          "Engineered parquet, architectural vinyl, seamless decorative epoxy, and commercial hospitality carpets.",
        image: "/images/solution-flooring.jpg",
        highlights: [
          "Herringbone & Wide-Plank Parquet",
          "Commercial & Residential Vinyl",
          "Seamless Decorative Epoxy",
          "Hospitality & Office Carpets",
        ],
      },
      {
        slug: "acoustic-solutions",
        title: "Acoustic Solutions",
        shortTitle: "Acoustics",
        description:
          "Linear timber-slat baffles, felt sound absorbers, and perforated acoustic ceilings for calm, intelligible interiors.",
        image: "/images/solution-acoustics.jpg",
        highlights: [
          "Linear Timber & Felt Acoustic Baffles",
          "Perforated Gypsum Acoustic Planes",
          "Boardroom & Office Sound Control",
          "Acoustic-Lighting Ceiling Integration",
        ],
      },
    ],
    products: [
      {
        slug: "architectural-gypsum-ceiling",
        category: "ceiling-systems",
        name: "Architectural Gypsum Ceiling System",
        shortDescription:
          "Clean shadow-gap drywall ceiling system engineered for recessed linear lighting and smooth modern planes.",
        overview:
          "Designed for contemporary residential and commercial projects requiring seamless plaster ceilings, concealed curtain pockets, and integrated LED cove channels.",
        isSampleData: true,
        image: "/images/solution-ceilings.jpg",
        gallery: [
          "/images/solution-ceilings.jpg",
          "/images/project-residential.jpg",
          "/images/inspiration-editorial.jpg",
        ],
        specifications: [
          { label: "Board Type", value: "High-Density Gypsum Board (Sample Spec)" },
          { label: "Perimeter Detail", value: "15 mm – 20 mm Recessed Shadow-Gap Profile" },
          { label: "Lighting Channels", value: "Integrated Linear LED & Trimless Downlights" },
          { label: "Performance Variants", value: "Standard, Moisture-Resistant, Fire-Rated" },
        ],
        materials: [
          "Architectural Gypsum Core",
          "Galvanized Steel Suspension Grid",
          "Anodized Aluminum Shadow-Gap Trim",
        ],
        finishes: [
          { name: "Matte Architectural Ivory", hex: "#F7F5F0" },
          { name: "Pure Gallery White", hex: "#FFFFFF" },
          { name: "Warm Beige Mineral", hex: "#D8CBB8" },
          { name: "Champagne Trim Accent", hex: "#B99A67" },
        ],
        applications: [
          "Modern Apartments & Private Villas",
          "Corporate Offices & Reception Areas",
          "Retail Showrooms & Galleries",
          "Hospitality Suites",
        ],
        installation: [
          "Laser-leveled galvanized steel primary and secondary framing.",
          "Coordinated pre-installation rough-in for HVAC diffusers and recessed LED drivers.",
          "Multi-coat joint finishing and sanding for uniform light reflection.",
        ],
        maintenance: [
          "Dust periodically with a dry microfiber duster.",
          "Spot-clean painted surfaces using a damp soft cloth without abrasive cleaners.",
          "Accessible inspection hatches can be integrated cleanly for MEP servicing.",
        ],
        relatedProjectSlugs: ["ivory-daylight-residence", "modern-executive-office"],
        relatedProductSlugs: ["stretch-ceiling-system", "linear-acoustic-baffle"],
      },
      {
        slug: "stretch-ceiling-system",
        category: "ceiling-systems",
        name: "Tensioned Stretch Ceiling System",
        shortDescription:
          "Seamless matte, satin, or luminous backlit membrane ceiling with fast, dust-free installation.",
        overview:
          "A versatile contemporary ceiling solution ideal for uniform light diffusion, moisture-prone zones, and sculpted architectural geometries.",
        isSampleData: true,
        image: "/images/project-hospitality.jpg",
        gallery: [
          "/images/project-hospitality.jpg",
          "/images/solution-ceilings.jpg",
          "/images/project-commercial.jpg",
        ],
        specifications: [
          { label: "Surface Finish", value: "Matte, Satin, or Translucent Backlit (Sample)" },
          { label: "Track System", value: "Concealed Aluminum Perimeter Profile" },
          { label: "Moisture Resistance", value: "Non-Porous, Condensation-Resistant Membrane" },
        ],
        materials: [
          "Architectural Tensioned PVC / Acoustic Fabric Membrane",
          "Extruded Aluminum Perimeter Track",
        ],
        finishes: [
          { name: "Matte White", hex: "#FFFFFF" },
          { name: "Warm Ivory Translucent", hex: "#F7F5F0" },
          { name: "Soft Beige Satin", hex: "#D8CBB8" },
        ],
        applications: [
          "Hotel Lobbies & Wellness Spaces",
          "Commercial Showrooms & Atriums",
          "Contemporary Living & Dining Spaces",
        ],
        installation: [
          "Installed cleanly onto perimeter tracks without heavy wet-trade work.",
          "Allows rapid non-destructive access to concealed lighting or MEP services.",
        ],
        maintenance: [
          "Anti-static surface minimizes dust accumulation.",
          "Wipe gently with lukewarm water and neutral pH soap if needed.",
        ],
        relatedProjectSlugs: ["daylight-commercial-atrium", "hospitality-welcome-lobby"],
        relatedProductSlugs: ["architectural-gypsum-ceiling", "fluted-decorative-wall-panel"],
      },
      {
        slug: "fluted-decorative-wall-panel",
        category: "wall-solutions",
        name: "3D Fluted Architectural Wall Panel",
        shortDescription:
          "Sculpted vertical decorative wall reliefs that bring tactile rhythm and natural light play to interiors.",
        overview:
          "Combines clean linear fluting with seamless monolithic finishing, tailored to pair with ceiling grazing light and warm natural flooring.",
        isSampleData: true,
        image: "/images/solution-walls.jpg",
        gallery: [
          "/images/solution-walls.jpg",
          "/images/about-architecture.jpg",
          "/images/project-residential.jpg",
        ],
        specifications: [
          { label: "Profile Style", value: "Linear Fluted / Ribbed Architectural Relief (Sample)" },
          { label: "Composition", value: "Reinforced Cast Gypsum / Composite Panel" },
          { label: "Paint Compatibility", value: "Water-Based Matte & Mineral Decorative Paints" },
        ],
        materials: ["Architectural Cast Gypsum", "Mineral Primer & Decorative Topcoat"],
        finishes: [
          { name: "Ivory Limestone Matte", hex: "#F7F5F0" },
          { name: "Warm Sand Beige", hex: "#D8CBB8" },
          { name: "Architectural Charcoal", hex: "#25272A" },
        ],
        applications: [
          "Living Room Feature Walls",
          "Hotel Reception & Corridor Elevations",
          "Executive Offices & Showrooms",
        ],
        installation: [
          "Mounted over flat, primed substrates with high-bond adhesive and concealed fixings.",
          "Joints filled and sanded prior to decorative paint application.",
        ],
        maintenance: [
          "Brush lightly along vertical flutes with a soft dry brush.",
          "Can be repainted cleanly over time to refresh the interior palette.",
        ],
        relatedProjectSlugs: ["ivory-daylight-residence", "daylight-commercial-atrium"],
        relatedProductSlugs: ["architectural-gypsum-ceiling", "herringbone-parquet-flooring"],
      },
      {
        slug: "herringbone-parquet-flooring",
        category: "flooring-solutions",
        name: "Engineered Parquet & Vinyl Flooring",
        shortDescription:
          "Warm herringbone parquet and architectural vinyl flooring engineered for durability and timeless clarity.",
        overview:
          "Delivers natural timber aesthetics with high wear resistance, acoustic comfort, and seamless transitions alongside stone or ceramic surfaces.",
        isSampleData: true,
        image: "/images/solution-flooring.jpg",
        gallery: [
          "/images/solution-flooring.jpg",
          "/images/project-residential.jpg",
          "/images/project-office.jpg",
        ],
        specifications: [
          { label: "Pattern Options", value: "Herringbone, Chevron, Wide Plank (Sample)" },
          { label: "Surface Coating", value: "Matte Brushed UV Lacquer / Natural Oil" },
          { label: "Usage Class", value: "Heavy Residential & Commercial Grade" },
        ],
        materials: ["Multi-Layer Engineered Timber / Architectural LVT", "Acoustic Underlay"],
        finishes: [
          { name: "Natural Warm Oak", hex: "#D8CBB8" },
          { name: "Champagne Brushed Oak", hex: "#B99A67" },
          { name: "Muted Stone Walnut", hex: "#77736D" },
        ],
        applications: [
          "Residential Living Areas & Bedrooms",
          "Boutique Hospitality Suites",
          "Executive Offices & Studios",
        ],
        installation: [
          "Requires a clean, dry, self-leveled subfloor with verified moisture levels.",
          "Finished with slim champagne-gold or charcoal metal transition profiles.",
        ],
        maintenance: [
          "Sweep or vacuum regularly using a soft-bristle floor attachment.",
          "Clean with a damp (not wet) mop and wood/vinyl-safe neutral cleaner.",
        ],
        relatedProjectSlugs: ["ivory-daylight-residence", "modern-executive-office"],
        relatedProductSlugs: ["fluted-decorative-wall-panel", "linear-acoustic-baffle"],
      },
      {
        slug: "linear-acoustic-baffle",
        category: "acoustic-solutions",
        name: "Linear Timber & Felt Acoustic Baffle",
        shortDescription:
          "Warm timber-slat acoustic ceiling and wall baffles engineered for speech clarity in modern workspaces.",
        overview:
          "Controls echo and ambient noise in boardrooms, open offices, and hospitality lounges while adding refined architectural warmth.",
        isSampleData: true,
        image: "/images/solution-acoustics.jpg",
        gallery: [
          "/images/solution-acoustics.jpg",
          "/images/project-office.jpg",
          "/images/solution-ceilings.jpg",
        ],
        specifications: [
          { label: "Absorption Core", value: "High-Density Acoustic Felt Backing (Sample)" },
          { label: "Slat Finish", value: "Natural Timber Veneer or Woodgrain Aluminum" },
          { label: "Lighting Option", value: "Between-Slat Recessed Linear LED Modules" },
        ],
        materials: ["Acoustic PET Felt", "Architectural Timber Veneer / Aluminum Slats"],
        finishes: [
          { name: "Warm Oak + Charcoal Felt", hex: "#B99A67" },
          { name: "Natural Beige Ash", hex: "#D8CBB8" },
          { name: "Charcoal Ash", hex: "#25272A" },
        ],
        applications: [
          "Executive Boardrooms & Open-Plan Offices",
          "Hospitality Lounges & Restaurants",
          "Educational & Cultural Halls",
        ],
        installation: [
          "Prefabricated modular panels mount rapidly to suspended grids or wall battens.",
          "Allows simple demounting for ceiling plenum access.",
        ],
        maintenance: [
          "Vacuum felt channels gently with a soft brush nozzle.",
          "Wipe timber slats with a dry or lightly dampened lint-free cloth.",
        ],
        relatedProjectSlugs: ["modern-executive-office", "daylight-commercial-atrium"],
        relatedProductSlugs: ["architectural-gypsum-ceiling", "herringbone-parquet-flooring"],
      },
    ],
    projects: [
      {
        slug: "ivory-daylight-residence",
        title: "The Ivory Daylight Residence",
        sector: "residential",
        sectorLabel: "Residential",
        location: "Sample Case Study",
        isSampleData: true,
        featured: true,
        summary:
          "A bright contemporary private villa integrating multi-level shadow-gap gypsum ceilings, fluted stone-tone walls, and warm natural flooring.",
        scope:
          "Deliver a calm, naturally illuminated residential interior with concealed HVAC linear slots, recessed warm LED coves, and cohesive warm-beige surfaces.",
        outcome:
          "Executed precision gypsum ceiling architecture paired with fluted wall reliefs and seamless warm flooring across the main living salon.",
        image: "/images/project-residential.jpg",
        beforeImage: "/images/project-before.jpg",
        afterImage: "/images/project-residential.jpg",
        gallery: [
          "/images/project-residential.jpg",
          "/images/solution-walls.jpg",
          "/images/solution-flooring.jpg",
          "/images/inspiration-editorial.jpg",
        ],
        relatedProductSlugs: [
          "architectural-gypsum-ceiling",
          "fluted-decorative-wall-panel",
          "herringbone-parquet-flooring",
        ],
      },
      {
        slug: "modern-executive-office",
        title: "Modern Executive Office & Boardroom",
        sector: "office",
        sectorLabel: "Office Environment",
        location: "Sample Case Study",
        isSampleData: true,
        summary:
          "A bright architectural workplace combining linear acoustic timber baffles, glazed partitions, and balanced diffused lighting.",
        scope:
          "Achieve comfortable speech intelligibility in a glass-walled executive suite while keeping the visual aesthetic light, structured, and timeless.",
        outcome:
          "Installed continuous acoustic timber baffles with integrated linear lighting and engineered parquet flooring.",
        image: "/images/project-office.jpg",
        beforeImage: "/images/project-before.jpg",
        afterImage: "/images/project-office.jpg",
        gallery: [
          "/images/project-office.jpg",
          "/images/solution-acoustics.jpg",
          "/images/solution-flooring.jpg",
        ],
        relatedProductSlugs: [
          "linear-acoustic-baffle",
          "herringbone-parquet-flooring",
        ],
      },
      {
        slug: "daylight-commercial-atrium",
        title: "Architectural Commercial Showroom",
        sector: "commercial",
        sectorLabel: "Commercial",
        location: "Sample Case Study",
        isSampleData: true,
        summary:
          "A structured commercial gallery featuring geometric ceiling coffers, clean directional lighting, and warm beige decorative wall finishes.",
        scope:
          "Create clear spatial zoning and crisp architectural overhead lines suitable for high-end retail and display.",
        outcome:
          "Delivered a precision geometric ceiling grid coordinated with spotlight tracks and fluted wall backdrops.",
        image: "/images/project-commercial.jpg",
        beforeImage: "/images/project-before.jpg",
        afterImage: "/images/project-commercial.jpg",
        gallery: [
          "/images/project-commercial.jpg",
          "/images/solution-ceilings.jpg",
          "/images/solution-walls.jpg",
        ],
        relatedProductSlugs: [
          "architectural-gypsum-ceiling",
          "stretch-ceiling-system",
          "fluted-decorative-wall-panel",
        ],
      },
      {
        slug: "hospitality-welcome-lobby",
        title: "Contemporary Hospitality Lobby",
        sector: "hospitality",
        sectorLabel: "Hospitality",
        location: "Sample Case Study",
        isSampleData: true,
        summary:
          "A welcoming hotel arrival hall featuring curved ceiling planes, subtle champagne-gold reveals, and warm natural stone tones.",
        scope:
          "Balance durability, acoustic comfort, and an inviting architectural identity for high-traffic hospitality guests.",
        outcome:
          "Combined tensioned stretch ceiling volumes with precision champagne-gold trim details and concealed perimeter lighting.",
        image: "/images/project-hospitality.jpg",
        beforeImage: "/images/project-before.jpg",
        afterImage: "/images/project-hospitality.jpg",
        gallery: [
          "/images/project-hospitality.jpg",
          "/images/about-architecture.jpg",
          "/images/solution-ceilings.jpg",
        ],
        relatedProductSlugs: [
          "stretch-ceiling-system",
          "architectural-gypsum-ceiling",
        ],
      },
    ],
    articles: [
      {
        slug: "modern-ceiling-design-ideas",
        title: "Modern Ceiling Design Ideas",
        category: "Ceiling Architecture",
        readTime: "4 min read",
        excerpt:
          "Clean shadow-gap perimeters, recessed linear light coves, and warm natural palettes that elevate modern interiors.",
        image: "/images/inspiration-editorial.jpg",
        sections: [
          {
            heading: "Simplicity and Architectural Clarity",
            body: "Modern ceiling design prioritizes clean planes and disciplined proportions over heavy ornamentation. A 15 mm perimeter shadow-gap immediately elevates how a ceiling meets the wall.",
          },
          {
            heading: "Layering Daylight and Concealed Lighting",
            body: "Integrating warm 3000K linear LED coves inside gypsum or stretch ceiling recesses creates soft, glare-free illumination that complements natural daylight.",
          },
        ],
        relatedProductSlugs: ["architectural-gypsum-ceiling", "stretch-ceiling-system"],
        relatedProjectSlugs: ["ivory-daylight-residence"],
      },
      {
        slug: "choosing-the-right-ceiling-system",
        title: "Choosing the Right Ceiling System",
        category: "Specification Guide",
        readTime: "5 min read",
        excerpt:
          "How to evaluate gypsum board, stretch ceilings, and acoustic baffle systems based on room function and MEP needs.",
        image: "/images/solution-ceilings.jpg",
        sections: [
          {
            heading: "Matching System to Space Function",
            body: "Residential salons benefit from sculpted gypsum architecture; humid or backlit hospitality zones excel with stretch membranes; and boardrooms require integrated acoustic baffles.",
          },
          {
            heading: "Planning Maintenance & Service Access",
            body: "Early coordination between HVAC, lighting, and ceiling framing ensures clean sightlines and hassle-free long-term maintenance.",
          },
        ],
        relatedProductSlugs: ["architectural-gypsum-ceiling", "linear-acoustic-baffle"],
        relatedProjectSlugs: ["modern-executive-office"],
      },
      {
        slug: "architectural-materials-and-interior-trends",
        title: "Architectural Materials and Interior Trends",
        category: "Materiality",
        readTime: "4 min read",
        excerpt:
          "Why warm ivory, natural beige, fluted stone textures, and matte timber are leading contemporary interior architecture.",
        image: "/images/about-architecture.jpg",
        sections: [
          {
            heading: "Warm Minimalism Over Cold Contrast",
            body: "Architects are increasingly pairing warm ivory and beige plaster surfaces with subtle champagne-gold trims and charcoal structural accents for spaces that feel calm and inviting.",
          },
          {
            heading: "Tactile Surfaces & Acoustic Comfort",
            body: "Fluted wall panels and timber acoustic slats add depth without clutter, improving both visual warmth and everyday acoustic comfort.",
          },
        ],
        relatedProductSlugs: ["fluted-decorative-wall-panel", "herringbone-parquet-flooring"],
        relatedProjectSlugs: ["daylight-commercial-atrium"],
      },
    ],
    catalogues: [
      {
        id: "cat-ceilings",
        edition: "Edition 01",
        title: "Ceiling Systems & Lighting Profiles",
        category: "Ceiling Systems",
        pages: "Pages 01 – 16",
        summary:
          "Gypsum board shadow-gap profiles, stretch ceilings, concealed LED channels, and classic plaster/timber detailing.",
        image: "/images/solution-ceilings.jpg",
        highlights: [
          "Perimeter shadow-gap & cove detail profiles",
          "Stretch ceiling translucent & matte options",
          "HVAC & linear lighting integration index",
        ],
      },
      {
        id: "cat-walls",
        edition: "Edition 02",
        title: "Decorative Wall Finishes & 3D Panels",
        category: "Wall Solutions",
        pages: "Pages 17 – 28",
        summary:
          "Fluted wall panels, decorative mineral paints, washable wallpapers, and gypsum wall detailing.",
        image: "/images/solution-walls.jpg",
        highlights: [
          "3D fluted profile dimensions & pairings",
          "Warm beige, ivory & charcoal color index",
          "Grazing light placement recommendations",
        ],
      },
      {
        id: "cat-flooring",
        edition: "Edition 03",
        title: "Architectural Flooring Collection",
        category: "Flooring Solutions",
        pages: "Pages 29 – 40",
        summary:
          "Herringbone parquet, architectural vinyl, seamless epoxy, and commercial carpet specifications.",
        image: "/images/solution-flooring.jpg",
        highlights: [
          "Parquet & vinyl finish swatches",
          "Traffic-grade & subfloor preparation guide",
          "Threshold & metallic trim transition details",
        ],
      },
      {
        id: "cat-acoustics",
        edition: "Edition 04",
        title: "Acoustic Ceiling & Wall Assemblies",
        category: "Acoustic Solutions",
        pages: "Pages 41 – 52",
        summary:
          "Timber-slat baffles, acoustic felt panels, and integrated lighting assemblies for offices and hospitality.",
        image: "/images/solution-acoustics.jpg",
        highlights: [
          "Linear timber baffle spacing & mounting",
          "Boardroom & open-office acoustic layouts",
          "Maintenance & cleaning specifications",
        ],
      },
    ],
  },
  ar: {
    categories: [
      {
        slug: "ceiling-systems",
        title: "أنظمة الأسقف",
        shortTitle: "الأسقف",
        description:
          "أنظمة الجبس بورد الحديثة، والأسقف المشدودة، وتفاصيل الجبس والأخشاب، وقنوات الإضاءة الخطية المخفية.",
        image: "/images/solution-ceilings.jpg",
        highlights: [
          "الجبس بورد وقطاعات الفواصل الظلية",
          "الأسقف المشدودة المعاصرة",
          "تفاصيل الجبس الكلاسيكي والأخشاب",
          "الإضاءة الخطية والألياف الضوئية المدمجة",
        ],
      },
      {
        slug: "wall-solutions",
        title: "حلول الجدران",
        shortTitle: "الجدران",
        description:
          "ألواح جدارية مضلعة ثلاثية الأبعاد، وتفاصيل جبسية، ودهانات ديكورية، وورق حائط فاخر قابل للغسل.",
        image: "/images/solution-walls.jpg",
        highlights: [
          "الألواح الجدارية ثلاثية الأبعاد والمضلعة",
          "الدهانات الديكورية والمعدنية",
          "ورق الحائط الفاخر القابل للغسل",
          "تفاصيل وقوالب الجبس الجدارية",
        ],
      },
      {
        slug: "flooring-solutions",
        title: "حلول الأرضيات",
        shortTitle: "الأرضيات",
        description:
          "الباركيه الهندسي، والفينيل المعماري، والإيبوكسي الديكوري المتصل، والسجاد الفندقي والتجاري.",
        image: "/images/solution-flooring.jpg",
        highlights: [
          "الباركيه الهندسي بتصميم الهيرنجبون والألواح العريضة",
          "أرضيات الفينيل السكنية والتجارية",
          "أنظمة الإيبوكسي المتصلة",
          "السجاد الفندقي والمكتبي",
        ],
      },
      {
        slug: "acoustic-solutions",
        title: "الحلول الصوتية",
        shortTitle: "الصوتيات",
        description:
          "شرائح خشبية صوتية، وألواح لباد ماصة للصوت، وأسقف مثقبة لضمان الهدوء ووضوح الصوت.",
        image: "/images/solution-acoustics.jpg",
        highlights: [
          "الشرائح الخشبية واللباد الصوتي",
          "الأسقف الجبسية الصوتية المثقبة",
          "التحكم الصوتي لقاعات الاجتماعات والمكاتب",
          "دمج الإضاءة ضمن الأنظمة الصوتية",
        ],
      },
    ],
    products: [
      {
        slug: "architectural-gypsum-ceiling",
        category: "ceiling-systems",
        name: "نظام الأسقف الجبسية المعمارية",
        shortDescription:
          "نظام أسقف جبس بورد بفواصل ظلية نظيفة مصمم للإضاءة الخطية المخفية والأسطح العصرية المتجانسة.",
        overview:
          "مصمم للمشاريع السكنية والتجارية الحديثة التي تتطلب أسقفاً ملساء متصلة وبيوت ستائر مخفية وقنوات إضاءة LED مدمجة.",
        isSampleData: true,
        image: "/images/solution-ceilings.jpg",
        gallery: [
          "/images/solution-ceilings.jpg",
          "/images/project-residential.jpg",
          "/images/inspiration-editorial.jpg",
        ],
        specifications: [
          { label: "نوع الألواح", value: "ألواح جبس بورد عالية الكثافة (مواصفات نموذجية)" },
          { label: "تفصيل المحيط", value: "قطاع فاصل ظلي ١٥ – ٢٠ مم" },
          { label: "قنوات الإضاءة", value: "إضاءة LED خطية مخفية ووحدات بدون إطار" },
          { label: "خيارات الأداء", value: "قياسي، مقاوم للرطوبة، ومقاوم للحريق" },
        ],
        materials: [
          "ألواح جبس معماري عالية الكثافة",
          "هيكل تعليق فولاذي مجلفن",
          "قطاع فاصل ظلي ألومنيوم مؤكسد",
        ],
        finishes: [
          { name: "عاجي معماري مطفي", hex: "#F7F5F0" },
          { name: "أبيض نقي", hex: "#FFFFFF" },
          { name: "بيج دافئ معدني", hex: "#D8CBB8" },
          { name: "لمسة شامبين ذهبي", hex: "#B99A67" },
        ],
        applications: [
          "الشقق الحديثة والفيلات الخاصة",
          "المكاتب الإدارية وقاعات الاستقبال",
          "المعارض وصالات العرض التجارية",
          "أجنحة الضيافة والفنادق",
        ],
        installation: [
          "تثبيت هيكل معدني مجلفن مضبوط بميزان الليزر.",
          "تنسيق مسبق لمخارج التكييف ومحولات الإضاءة المخفية.",
          "معالجة الفواصل على مراحل لضمان استواء تام تحت الإضاءة.",
        ],
        maintenance: [
          "إزالة الغبار دورياً بقطعة قماش جافة ناعمة.",
          "تنظيف البقع البسيطة بقطعة قماش رطبة دون مواد كاشطة.",
          "إمكانية دمج فتحات صيانة مخفية للوصول للتمديدات.",
        ],
        relatedProjectSlugs: ["ivory-daylight-residence", "modern-executive-office"],
        relatedProductSlugs: ["stretch-ceiling-system", "linear-acoustic-baffle"],
      },
      {
        slug: "stretch-ceiling-system",
        category: "ceiling-systems",
        name: "نظام الأسقف المشدودة المعاصرة",
        shortDescription:
          "أغشية مشدودة مطفية أو ساتان أو مضيئة بالكامل بتركيب سريع ونظيف بدون أتربة.",
        overview:
          "حل عصري متعدد الاستخدامات مثالي لتوزيع الإضاءة المتجانس والمناطق المعرضة للرطوبة والتشكيلات المعمارية الحديثة.",
        isSampleData: true,
        image: "/images/project-hospitality.jpg",
        gallery: [
          "/images/project-hospitality.jpg",
          "/images/solution-ceilings.jpg",
          "/images/project-commercial.jpg",
        ],
        specifications: [
          { label: "التشطيب السطحي", value: "مطفي، ساتان، أو شفاف ناشر للضوء (نموذجي)" },
          { label: "نظام التثبيت", value: "مجرى ألومنيوم محيطي مخفي" },
          { label: "مقاومة الرطوبة", value: "غشاء غير مسامي مقاوم للتكثف" },
        ],
        materials: ["غشاء PVC معماري / نسيج صوتي مشدود", "قطاع ألومنيوم محيطي"],
        finishes: [
          { name: "أبيض مطفي", hex: "#FFFFFF" },
          { name: "عاجي ناشر للضوء", hex: "#F7F5F0" },
          { name: "بيج ساتان ناعم", hex: "#D8CBB8" },
        ],
        applications: [
          "ردهات الفنادق ومراكز السبا",
          "المعارض التجارية والبوتيكات",
          "غرف المعيشة والطعام الحديثة",
        ],
        installation: [
          "تركيب نظيف وسريع على المجاري المحيطية دون أعمال رطبة.",
          "يتيح الوصول السريع للصيانة دون إتلاف السقف.",
        ],
        maintenance: [
          "سطح مضاد للكهرباء الساكنة يقلل تراكم الغبار.",
          "يُمسح بلطف بماء فاتر ومنظف محايد عند الحاجة.",
        ],
        relatedProjectSlugs: ["daylight-commercial-atrium", "hospitality-welcome-lobby"],
        relatedProductSlugs: ["architectural-gypsum-ceiling", "fluted-decorative-wall-panel"],
      },
      {
        slug: "fluted-decorative-wall-panel",
        category: "wall-solutions",
        name: "ألواح الجدران المضلعة ثلاثية الأبعاد",
        shortDescription:
          "تشكيلات جدارية رأسية تمنح الفراغ إيقاعاً ملمسياً وتفاعلاً راقياً مع الضوء الطبيعي.",
        overview:
          "تجمع بين الخطوط المضلعة النقية والتشطيب المتصل لتتكامل بسلاسة مع الإضاءة السقفية الموجهة والأرضيات الدافئة.",
        isSampleData: true,
        image: "/images/solution-walls.jpg",
        gallery: [
          "/images/solution-walls.jpg",
          "/images/about-architecture.jpg",
          "/images/project-residential.jpg",
        ],
        specifications: [
          { label: "النمط السطحي", value: "تضليع خطي رأسي معماري (نموذجي)" },
          { label: "التركيب", value: "جبس مقوى / مركب معماري" },
          { label: "قابلية الدهان", value: "متوافق مع الدهانات المطفية والمعدنية" },
        ],
        materials: ["جبس معماري مصبوب", "طبقة تأسيس ودهان ديكوري"],
        finishes: [
          { name: "عاجي مطفي", hex: "#F7F5F0" },
          { name: "بيج رملي دافئ", hex: "#D8CBB8" },
          { name: "فحمي معماري", hex: "#25272A" },
        ],
        applications: [
          "الجدران الرئيسية لغرف المعيشة",
          "مكاتب الاستقبال وممرات الفنادق",
          "المكاتب التنفيذية وصالات العرض",
        ],
        installation: [
          "تثبيت فوق أسطح مستوية باستخدام لاصق متخصص ومثبتات مخفية.",
          "معالجة الفواصل وصنفرتها قبل تطبيق الدهان النهائي.",
        ],
        maintenance: [
          "تنظيف الغبار بفرشاة جافة ناعمة بمحاذاة الخطوط.",
          "يمكن إعادة دهانها بسهولة لتجديد ألوان الفراغ.",
        ],
        relatedProjectSlugs: ["ivory-daylight-residence", "daylight-commercial-atrium"],
        relatedProductSlugs: ["architectural-gypsum-ceiling", "herringbone-parquet-flooring"],
      },
      {
        slug: "herringbone-parquet-flooring",
        category: "flooring-solutions",
        name: "الباركيه الهندسي وأرضيات الفينيل المعمارية",
        shortDescription:
          "باركيه هيرنجبون دافئ وفينيل معماري مصمم للمتانة والوضوح البصري طويل الأمد.",
        overview:
          "يمنح دفء الأخشاب الطبيعية مع مقاومة عالية للاستخدام وراحة صوتية وانتقالات نظيفة مع الأرضيات الحجرية.",
        isSampleData: true,
        image: "/images/solution-flooring.jpg",
        gallery: [
          "/images/solution-flooring.jpg",
          "/images/project-residential.jpg",
          "/images/project-office.jpg",
        ],
        specifications: [
          { label: "أنماط التركيب", value: "هيرنجبون، شيفرون، وألواح عريضة (نموذجي)" },
          { label: "طبقة الحماية", value: "طلاء UV مطفي / زيت طبيعي" },
          { label: "فئة الاستخدام", value: "سكني مكثف وتجاري" },
        ],
        materials: ["خشب هندسي متعدد الطبقات / فينيل LVT معماري", "طبقة عزل صوتي سفلية"],
        finishes: [
          { name: "بلوط طبيعي دافئ", hex: "#D8CBB8" },
          { name: "بلوط شامبين مصقول", hex: "#B99A67" },
          { name: "جوز رمادي هادئ", hex: "#77736D" },
        ],
        applications: [
          "غرف المعيشة والنوم السكنية",
          "أجنحة الفنادق البوتيك",
          "المكاتب الإدارية والاستوديوهات",
        ],
        installation: [
          "يتطلب أرضية مستوية وجافة ومختبرة الرطوبة قبل التركيب.",
          "تشطيب الفواصل بقطاعات معدنية نحيفة بلون الشامبين أو الفحمي.",
        ],
        maintenance: [
          "الكنس الدوري بفرشاة ناعمة مخصصة للأرضيات الخشبية.",
          "المسح بممسحة رطبة قليلاً ومنظف محايد مخصص.",
        ],
        relatedProjectSlugs: ["ivory-daylight-residence", "modern-executive-office"],
        relatedProductSlugs: ["fluted-decorative-wall-panel", "linear-acoustic-baffle"],
      },
      {
        slug: "linear-acoustic-baffle",
        category: "acoustic-solutions",
        name: "شرائح الخشب واللباد الصوتي الخطية",
        shortDescription:
          "شرائح خشبية دافئة مع بطانة لباد صوتي لوضوح الحديث والهدوء في بيئات العمل الحديثة.",
        overview:
          "تحد من الصدى والضوضاء المحيطة في قاعات الاجتماعات والمكاتب المفتوحة وصالات الضيافة مع إضافة دفء معماري أنيق.",
        isSampleData: true,
        image: "/images/solution-acoustics.jpg",
        gallery: [
          "/images/solution-acoustics.jpg",
          "/images/project-office.jpg",
          "/images/solution-ceilings.jpg",
        ],
        specifications: [
          { label: "قلب الامتصاص", value: "لباد صوتي عالي الكثافة (نموذجي)" },
          { label: "خامة الشرائح", value: "قشرة خشب طبيعي أو ألومنيوم بتشطيب خشبي" },
          { label: "خيار الإضاءة", value: "وحدات LED خطية مدمجة بين الشرائح" },
        ],
        materials: ["لباد PET صوتي", "شرائح خشب معماري / ألومنيوم"],
        finishes: [
          { name: "بلوط دافئ + لباد فحمي", hex: "#B99A67" },
          { name: "خشب رماد بيج طبيعي", hex: "#D8CBB8" },
          { name: "رماد فحمي", hex: "#25272A" },
        ],
        applications: [
          "قاعات الاجتماعات والمكاتب المفتوحة",
          "صالات الضيافة والمطاعم",
          "القاعات التعليمية والثقافية",
        ],
        installation: [
          "ألواح مسبقة التجهيز تُركّب بسرعة على شبكات التعليق أو الجدران.",
          "تتيح فك الألواح بسهولة لأعمال الصيانة فوق السقف.",
        ],
        maintenance: [
          "تنظيف قنوات اللباد بالمكنسة الكهربائية بفرشاة ناعمة.",
          "مسح الشرائح الخشبية بقطعة قماش جافة ناعمة.",
        ],
        relatedProjectSlugs: ["modern-executive-office", "daylight-commercial-atrium"],
        relatedProductSlugs: ["architectural-gypsum-ceiling", "herringbone-parquet-flooring"],
      },
    ],
    projects: [
      {
        slug: "ivory-daylight-residence",
        title: "فيلا الإضاءة الطبيعية العاجية",
        sector: "residential",
        sectorLabel: "سكني",
        location: "نموذج دراسة حالة",
        isSampleData: true,
        featured: true,
        summary:
          "فيلا سكنية مشرقة تجمع بين أسقف الجبس بالفواصل الظلية والجدران المضلعة الدافئة والأرضيات الطبيعية.",
        scope:
          "تقديم مساحة سكنية هادئة ومضاءة طبيعياً مع إخفاء مخارج التكييف الخطية ودمج إضاءة LED دافئة ضمن أسطح عاجية وبيج متجانسة.",
        outcome:
          "تنفيذ دقيق لأسقف الجبس المعمارية بالتكامل مع الألواح الجدارية المضلعة والأرضيات الدافئة.",
        image: "/images/project-residential.jpg",
        beforeImage: "/images/project-before.jpg",
        afterImage: "/images/project-residential.jpg",
        gallery: [
          "/images/project-residential.jpg",
          "/images/solution-walls.jpg",
          "/images/solution-flooring.jpg",
          "/images/inspiration-editorial.jpg",
        ],
        relatedProductSlugs: [
          "architectural-gypsum-ceiling",
          "fluted-decorative-wall-panel",
          "herringbone-parquet-flooring",
        ],
      },
      {
        slug: "modern-executive-office",
        title: "مقر إداري وقاعة اجتماعات حديثة",
        sector: "office",
        sectorLabel: "بيئة مكتبية",
        location: "نموذج دراسة حالة",
        isSampleData: true,
        summary:
          "مساحة عمل معمارية تجمع بين شرائح الخشب الصوتية والقواطع الزجاجية والإضاءة المتوازنة.",
        scope:
          "تحقيق وضوح صوتي مريح داخل قاعة اجتماعات محاطة بالزجاج مع الحفاظ على طابع مشرق ومنظم.",
        outcome:
          "تركيب شرائح خشبية صوتية متصلة مع إضاءة خطية مدمجة وأرضيات باركيه هندسي.",
        image: "/images/project-office.jpg",
        beforeImage: "/images/project-before.jpg",
        afterImage: "/images/project-office.jpg",
        gallery: [
          "/images/project-office.jpg",
          "/images/solution-acoustics.jpg",
          "/images/solution-flooring.jpg",
        ],
        relatedProductSlugs: [
          "linear-acoustic-baffle",
          "herringbone-parquet-flooring",
        ],
      },
      {
        slug: "daylight-commercial-atrium",
        title: "صالة عرض تجارية معمارية",
        sector: "commercial",
        sectorLabel: "تجاري",
        location: "نموذج دراسة حالة",
        isSampleData: true,
        summary:
          "معرض تجاري منظم يتميز بتشكيلات سقف هندسية وإضاءة موجهة وتشطيبات جدران دافئة.",
        scope:
          "ابتكار تقسيم بصري واضح وخطوط سقفية دقيقة تناسب العرض التجاري الراقي.",
        outcome:
          "تنفيذ شبكة سقف هندسية منسقة مع مجاري الإضاءة وخلفيات الجدران المضلعة.",
        image: "/images/project-commercial.jpg",
        beforeImage: "/images/project-before.jpg",
        afterImage: "/images/project-commercial.jpg",
        gallery: [
          "/images/project-commercial.jpg",
          "/images/solution-ceilings.jpg",
          "/images/solution-walls.jpg",
        ],
        relatedProductSlugs: [
          "architectural-gypsum-ceiling",
          "stretch-ceiling-system",
          "fluted-decorative-wall-panel",
        ],
      },
      {
        slug: "hospitality-welcome-lobby",
        title: "ردهة استقبال فندقية معاصرة",
        sector: "hospitality",
        sectorLabel: "ضيافة وفنادق",
        location: "نموذج دراسة حالة",
        isSampleData: true,
        summary:
          "ردهة فندق مرحّبة تتميز بأسقف منحنية وفواصل شامبين ذهبية ودرجات حجرية دافئة.",
        scope:
          "الموازنة بين المتانة والراحة الصوتية والهوية المعمارية المشرقة في ردهة عالية الكثافة.",
        outcome:
          "دمج الأسقف المشدودة مع تفاصيل الفواصل المعدنية والإضاءة المحيطية المخفية.",
        image: "/images/project-hospitality.jpg",
        beforeImage: "/images/project-before.jpg",
        afterImage: "/images/project-hospitality.jpg",
        gallery: [
          "/images/project-hospitality.jpg",
          "/images/about-architecture.jpg",
          "/images/solution-ceilings.jpg",
        ],
        relatedProductSlugs: [
          "stretch-ceiling-system",
          "architectural-gypsum-ceiling",
        ],
      },
    ],
    articles: [
      {
        slug: "modern-ceiling-design-ideas",
        title: "أفكار تصميم الأسقف الحديثة",
        category: "عمارة الأسقف",
        readTime: "٤ دقائق قراءة",
        excerpt:
          "الفواصل الظلية النقية وتجاويف الإضاءة الخطية المخفية ولوحات الألوان الدافئة التي ترتقي بالمساحات العصرية.",
        image: "/images/inspiration-editorial.jpg",
        sections: [
          {
            heading: "البساطة والوضوح المعماري",
            body: "يركز تصميم الأسقف الحديثة على الأسطح النقية والنسب المنضبطة بدلاً من الزخارف الثقيلة. يمنح الفاصل الظلي المحيطي بسمك ١٥ مم أناقة فورية لالتقاء السقف بالجدار.",
          },
          {
            heading: "تكامل ضوء النهار والإضاءة المخفية",
            body: "يوفر دمج إضاءة LED الدافئة 3000K داخل تجاويف الجبس أو الأسقف المشدودة إضاءة ناعمة مريحة للعين تكمل الإضاءة الطبيعية.",
          },
        ],
        relatedProductSlugs: ["architectural-gypsum-ceiling", "stretch-ceiling-system"],
        relatedProjectSlugs: ["ivory-daylight-residence"],
      },
      {
        slug: "choosing-the-right-ceiling-system",
        title: "كيف تختار نظام السقف المناسب؟",
        category: "دليل المواصفات",
        readTime: "٥ دقائق قراءة",
        excerpt:
          "كيفية المفاضلة بين الجبس بورد والأسقف المشدودة والشرائح الصوتية حسب وظيفة الفراغ والتمديدات.",
        image: "/images/solution-ceilings.jpg",
        sections: [
          {
            heading: "مواءمة النظام مع وظيفة المساحة",
            body: "تتألق الصالات السكنية بتشكيلات الجبس بورد، بينما تتفوق الأسقف المشدودة في مساحات الضيافة والرطوبة، وتحتاج قاعات الاجتماعات إلى الشرائح الصوتية.",
          },
          {
            heading: "التخطيط المبكر للصيانة والخدمات",
            body: "يضمن التنسيق المبكر بين التكييف والإضاءة وهيكل السقف خطوطاً نظيفة وسهولة صيانة طويلة الأمد.",
          },
        ],
        relatedProductSlugs: ["architectural-gypsum-ceiling", "linear-acoustic-baffle"],
        relatedProjectSlugs: ["modern-executive-office"],
      },
      {
        slug: "architectural-materials-and-interior-trends",
        title: "المواد المعمارية واتجاهات التصميم الداخلي",
        category: "عالم الخامات",
        readTime: "٤ دقائق قراءة",
        excerpt:
          "لماذا يتصدر العاجي الدافئ والبيج الطبيعي والملمس المضلع والأخشاب المطفية مشهد العمارة الداخلية المعاصرة.",
        image: "/images/about-architecture.jpg",
        sections: [
          {
            heading: "البساطة الدافئة بدلاً من التباين البارد",
            body: "يتجه المعماريون للجمع بين الأسطح العاجية والبيج الدافئ مع لمسات محدودة من الشامبين الذهبي والخطوط الفحمية لخلق مساحات مريحة ومرحّبة.",
          },
          {
            heading: "الأسطح الملموسة والراحة الصوتية",
            body: "تضيف الألواح الجدارية المضلعة والشرائح الخشبية الصوتية عمقاً معمارياً دون ازدحام، وتحسّن جودة الصوت اليومية.",
          },
        ],
        relatedProductSlugs: ["fluted-decorative-wall-panel", "herringbone-parquet-flooring"],
        relatedProjectSlugs: ["daylight-commercial-atrium"],
      },
    ],
    catalogues: [
      {
        id: "cat-ceilings",
        edition: "الإصدار ٠١",
        title: "أنظمة الأسقف وقطاعات الإضاءة",
        category: "أنظمة الأسقف",
        pages: "صفحة ٠١ – ١٦",
        summary:
          "قطاعات الفواصل الظلية للجبس بورد، الأسقف المشدودة، قنوات الإضاءة المخفية، وتفاصيل الجبس والأخشاب.",
        image: "/images/solution-ceilings.jpg",
        highlights: [
          "قطاعات الفواصل الظلية وتجاويف الإضاءة",
          "خيارات الأسقف المشدودة المطفية والمضيئة",
          "دليل تكامل التكييف والإضاءة الخطية",
        ],
      },
      {
        id: "cat-walls",
        edition: "الإصدار ٠٢",
        title: "تشطيبات الجدران والألواح ثلاثية الأبعاد",
        category: "حلول الجدران",
        pages: "صفحة ١٧ – ٢٨",
        summary:
          "الألواح الجدارية المضلعة، والدهانات المعدنية الديكورية، وورق الحائط القابل للغسل.",
        image: "/images/solution-walls.jpg",
        highlights: [
          "أبعاد وتوافقات الألواح المضلعة",
          "دليل ألوان البيج الدافئ والعاجي والفحمي",
          "إرشادات توجيه الإضاءة المعمارية",
        ],
      },
      {
        id: "cat-flooring",
        edition: "الإصدار ٠٣",
        title: "مجموعة الأرضيات المعمارية",
        category: "حلول الأرضيات",
        pages: "صفحة ٢٩ – ٤٠",
        summary:
          "مواصفات الباركيه الهندسي، والفينيل المعماري، والإيبوكسي المتصل، والسجاد التجاري.",
        image: "/images/solution-flooring.jpg",
        highlights: [
          "عينات تشطيبات الباركيه والفينيل",
          "دليل درجات التحمل وتجهيز الأرضيات",
          "تفاصيل فواصل الانتقال المعدنية",
        ],
      },
      {
        id: "cat-acoustics",
        edition: "الإصدار ٠٤",
        title: "الأنظمة الصوتية للأسقف والجدران",
        category: "الحلول الصوتية",
        pages: "صفحة ٤١ – ٥٢",
        summary:
          "شرائح الخشب الصوتية، وألواح اللباد، وتكامل الإضاءة للمكاتب والفنادق.",
        image: "/images/solution-acoustics.jpg",
        highlights: [
          "مسافات وأنظمة تثبيت الشرائح الخشبية",
          "تخطيطات الصوتيات لقاعات الاجتماعات",
          "إرشادات الصيانة والتنظيف",
        ],
      },
    ],
  },
};

function mapCatalog(bundle: PaCatalog): PaCatalog {
  return {
    categories: bundle.categories.map((c) => ({ ...c, image: assetPath(c.image) })),
    products: bundle.products.map((p) => ({
      ...p,
      image: assetPath(p.image),
      gallery: p.gallery.map(assetPath),
    })),
    projects: bundle.projects.map((p) => ({
      ...p,
      image: assetPath(p.image),
      beforeImage: assetPath(p.beforeImage),
      afterImage: assetPath(p.afterImage),
      gallery: p.gallery.map(assetPath),
    })),
    articles: bundle.articles.map((a) => ({ ...a, image: assetPath(a.image) })),
    catalogues: bundle.catalogues.map((c) => ({ ...c, image: assetPath(c.image) })),
  };
}

export const PA_CATALOG: Record<Locale, PaCatalog> = {
  en: mapCatalog(RAW_PA_CATALOG.en),
  ar: mapCatalog(RAW_PA_CATALOG.ar),
};

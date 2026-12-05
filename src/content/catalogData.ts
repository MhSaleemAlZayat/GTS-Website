import { Locale } from "@/lib/i18n";
import { assetPath } from "@/lib/assets";
import {
  ArticleItem,
  CatalogueSpread,
  ProductItem,
  ProjectItem,
  SolutionCategory,
} from "./types";

interface CatalogBundle {
  categories: SolutionCategory[];
  products: ProductItem[];
  projects: ProjectItem[];
  articles: ArticleItem[];
  catalogueSpreads: CatalogueSpread[];
}

const RAW_CATALOG_DATA: Record<Locale, CatalogBundle> = {
  en: {
    categories: [
      {
        slug: "ceiling-systems",
        title: "Ceiling Systems",
        shortTitle: "Ceilings",
        tagline: "Sculptural planes, tensioned membranes & concealed lighting.",
        description:
          "Architectural gypsum board assemblies, stretch ceilings, linear baffles, and geometric coffers engineered for seamless shadow-gap aesthetics and integrated ambient lighting.",
        image: "/images/solution-ceilings.jpg",
        highlights: [
          "Architectural Gypsum Board & Recessed Coves",
          "Contemporary Stretch Ceiling Systems",
          "Classic Plaster & Timber Finishes",
          "Integrated Linear LED & Optical Fiber Channels",
        ],
      },
      {
        slug: "wall-solutions",
        title: "Wall Solutions",
        shortTitle: "Walls",
        tagline: "Tactile architectural surfaces & refined decorative finishes.",
        description:
          "Sculpted 3D fluted wall panels, architectural gypsum detailing, decorative mineral paints, and washable designer wall coverings crafted to catch natural and grazing light.",
        image: "/images/solution-walls.jpg",
        highlights: [
          "3D Fluted & Sculpted Wall Panelling",
          "Decorative Architectural Mineral Finishes",
          "Washable & Textured Designer Wallpapers",
          "Custom Gypsum Wall Reveals & Cornices",
        ],
      },
      {
        slug: "flooring-solutions",
        title: "Flooring Solutions",
        shortTitle: "Flooring",
        tagline: "Enduring architectural foundations for luxury interiors.",
        description:
          "Precision parquet, architectural vinyl, seamless epoxy surfaces, and tailored hospitality carpets curated for residential, commercial, and executive environments.",
        image: "/images/solution-flooring.jpg",
        highlights: [
          "Engineered Herringbone & Plank Parquet",
          "Architectural Commercial & Residential Vinyl",
          "Seamless Decorative Epoxy Systems",
          "Hospitality & Executive Carpet Solutions",
        ],
      },
      {
        slug: "acoustic-solutions",
        title: "Acoustic Solutions",
        shortTitle: "Acoustics",
        tagline: "Serene sound control disguised as sculptural architecture.",
        description:
          "Linear timber-slat baffles, perforated gypsum ceiling planes, and mineral-felt acoustic wall modules engineered to balance reverberation without compromising visual elegance.",
        image: "/images/solution-acoustics.jpg",
        highlights: [
          "Linear Wood & Felt Acoustic Baffles",
          "Perforated Architectural Ceiling Systems",
          "Executive Boardroom Wall Absorbers",
          "Integrated Acoustic-Lighting Assemblies",
        ],
      },
    ],
    products: [
      {
        slug: "lumina-shadow-gap-gypsum",
        category: "ceiling-systems",
        name: "Lumina Shadow-Gap Gypsum System",
        subtitle: "Precision multi-level drywall ceiling with concealed cove illumination",
        description:
          "An architectural ceiling system crafted for clean perimeter shadow-gaps and recessed linear LED troughs. Engineered to deliver seamless monolithic plaster planes across expansive residential and hospitality spaces.",
        isSampleData: true,
        heroImage: "/images/solution-ceilings.jpg",
        gallery: [
          "/images/solution-ceilings.jpg",
          "/images/hero-interior.jpg",
          "/images/about-architecture.jpg",
        ],
        specifications: [
          { label: "Core Material", value: "High-Density Gypsum Board (Sample Spec)" },
          { label: "Shadow-Gap Profile", value: "15 mm – 25 mm Anodized Aluminum Reveal" },
          { label: "Lighting Integration", value: "Recessed Linear LED Cove & Trimless Spots" },
          { label: "Finish Class", value: "Q4 Architectural Smooth Skim Finish" },
          { label: "Fire & Moisture Options", value: "Standard, Moisture-Resistant, Fire-Rated" },
        ],
        materialsAndFinishes: [
          { name: "Matte Ivory Plaster", swatchHex: "#F2EEE6", note: "Low-sheen gallery finish" },
          { name: "Warm Sand Mineral", swatchHex: "#D8CBB8", note: "Subtle tactile mineral coat" },
          { name: "Champagne Reveal Trim", swatchHex: "#B99A67", note: "Brushed metallic shadow-line" },
          { name: "Obsidian Shadow Slot", swatchHex: "#17191C", note: "Matte black recessed channel" },
        ],
        applications: [
          "Luxury Residential Living Salons",
          "Five-Star Hotel Lobbies & Suites",
          "Contemporary Galleries & Showrooms",
          "Executive Reception Halls",
        ],
        installationInfo: [
          "Suspended galvanized steel framing system aligned by laser leveling.",
          "Coordinated pre-installation rough-in for HVAC linear slot diffusers and recessed LED drivers.",
          "Multi-stage joint treatment and sanding for zero grazing-light imperfections.",
        ],
        relatedProjectSlugs: ["private-villa-salon", "boutique-hotel-atrium"],
        relatedProductSlugs: ["aero-stretch-ceiling", "atelier-timber-acoustic-baffle"],
      },
      {
        slug: "aero-stretch-ceiling",
        category: "ceiling-systems",
        name: "Aero Architectural Stretch Ceiling",
        subtitle: "Seamless tensioned membrane for luminous and sculpted ceilings",
        description:
          "A refined tensioned membrane ceiling system offering flawless matte, satin, or translucent light-diffusing planes. Ideal for creating dramatic architectural volumes and continuous backlit ceilings.",
        isSampleData: true,
        heroImage: "/images/project-hospitality.jpg",
        gallery: [
          "/images/project-hospitality.jpg",
          "/images/solution-ceilings.jpg",
          "/images/project-commercial.jpg",
        ],
        specifications: [
          { label: "Membrane Finish", value: "Matte, Satin, Lacquer, or Translucent (Sample)" },
          { label: "Perimeter Track", value: "Concealed Shadow-Line Aluminum Harpoon Profile" },
          { label: "Lighting Compatibility", value: "Full-Surface Backlit LED & Optical Fiber" },
          { label: "Maintenance", value: "Anti-Static, Moisture-Impervious Surface" },
        ],
        materialsAndFinishes: [
          { name: "Architectural Matte White", swatchHex: "#FFFFFF", note: "Plaster-like seamless look" },
          { name: "Warm Alabaster Translucent", swatchHex: "#F2EEE6", note: "Soft luminous diffusion" },
          { name: "Obsidian Mirror Satin", swatchHex: "#17191C", note: "Deep spatial reflection" },
        ],
        applications: [
          "Hospitality Lobbies & Spa Pavilions",
          "Luxury Retail Atriums",
          "Contemporary Residential Dining & Lounges",
        ],
        installationInfo: [
          "Rapid, dust-free installation onto precision perimeter aluminum tracks.",
          "Accessible for concealed mechanical or lighting maintenance without demolition.",
        ],
        relatedProjectSlugs: ["boutique-hotel-atrium", "gallery-commercial-atrium"],
        relatedProductSlugs: ["lumina-shadow-gap-gypsum", "monolith-fluted-wall-panel"],
      },
      {
        slug: "monolith-fluted-wall-panel",
        category: "wall-solutions",
        name: "Monolith 3D Fluted Wall System",
        subtitle: "Sculptural vertical reliefs crafted for architectural grazing light",
        description:
          "Precision-molded decorative wall panels and gypsum reliefs that introduce rhythmic vertical shadow play. Designed to pair effortlessly with recessed ceiling grazing slots.",
        isSampleData: true,
        heroImage: "/images/solution-walls.jpg",
        gallery: [
          "/images/solution-walls.jpg",
          "/images/about-architecture.jpg",
          "/images/project-residential.jpg",
        ],
        specifications: [
          { label: "Profile Geometry", value: "Linear Fluted / Concave Ribbed (Sample Spec)" },
          { label: "Surface Composition", value: "Architectural Cast Gypsum & Mineral Composite" },
          { label: "Joint Detailing", value: "Seamless Monolithic Continuous Elevation" },
          { label: "Finish Compatibility", value: "Decorative Mineral Paints & Limewash" },
        ],
        materialsAndFinishes: [
          { name: "Honed Travertine Ivory", swatchHex: "#F2EEE6", note: "Warm matte mineral tone" },
          { name: "Desert Warm Sand", swatchHex: "#D8CBB8", note: "Soft architectural beige" },
          { name: "Charcoal Slate Matte", swatchHex: "#25272A", note: "Dramatic evening contrast" },
        ],
        applications: [
          "Feature Fireplace & Living Walls",
          "Hotel Reception Backdrops",
          "Executive Suite Accent Elevations",
        ],
        installationInfo: [
          "Direct adhesive and mechanical anchor mounting over prepared structural walls.",
          "Best paired with 2700K–3000K continuous ceiling grazing illumination.",
        ],
        relatedProjectSlugs: ["private-villa-salon", "gallery-commercial-atrium"],
        relatedProductSlugs: ["lumina-shadow-gap-gypsum", "chevron-engineered-parquet"],
      },
      {
        slug: "chevron-engineered-parquet",
        category: "flooring-solutions",
        name: "Atelier Herringbone & Parquet System",
        subtitle: "Precision timber flooring with stone border inlay capability",
        description:
          "Architectural parquet and luxury vinyl flooring engineered for warm visual continuity, refined grain character, and high-traffic commercial and residential durability.",
        isSampleData: true,
        heroImage: "/images/solution-flooring.jpg",
        gallery: [
          "/images/solution-flooring.jpg",
          "/images/project-residential.jpg",
          "/images/hero-interior.jpg",
        ],
        specifications: [
          { label: "Format Options", value: "Herringbone, Chevron, Wide Architectural Plank" },
          { label: "Surface Treatment", value: "Ultra-Matte Brushed Lacquer / Natural Oil (Sample)" },
          { label: "Wear Layer", value: "Heavy Residential & Commercial Traffic Grade" },
          { label: "Acoustic Underlay", value: "Compatible with Impact-Sound Reduction Mats" },
        ],
        materialsAndFinishes: [
          { name: "Warm Natural Oak", swatchHex: "#D8CBB8", note: "Timeless architectural warmth" },
          { name: "Smoked Walnut", swatchHex: "#77736D", note: "Muted editorial depth" },
          { name: "Champagne Brushed Oak", swatchHex: "#B99A67", note: "Subtle warm undertone" },
        ],
        applications: [
          "Private Villas & Penthouses",
          "Boutique Hospitality Suites",
          "Executive Offices & Private Lounges",
        ],
        installationInfo: [
          "Installed over moisture-tested, self-leveled subfloors for zero deflection.",
          "Precision brass or obsidian expansion trim transitions at stone thresholds.",
        ],
        relatedProjectSlugs: ["private-villa-salon", "executive-boardroom-suite"],
        relatedProductSlugs: ["monolith-fluted-wall-panel", "atelier-timber-acoustic-baffle"],
      },
      {
        slug: "atelier-timber-acoustic-baffle",
        category: "acoustic-solutions",
        name: "Atelier Linear Acoustic Baffle System",
        subtitle: "Sculptural timber-slat and charcoal felt sound absorption",
        description:
          "An integrated architectural acoustic ceiling and wall system combining warm timber slats with high-density dark acoustic felt backing to deliver calm, intelligible interior acoustics.",
        isSampleData: true,
        heroImage: "/images/solution-acoustics.jpg",
        gallery: [
          "/images/solution-acoustics.jpg",
          "/images/project-office.jpg",
          "/images/solution-ceilings.jpg",
        ],
        specifications: [
          { label: "Acoustic Core", value: "High-Density Recycled Acoustic Felt (Sample Spec)" },
          { label: "Slat Material", value: "Architectural Veneered Timber / Aluminum Woodgrain" },
          { label: "Lighting Integration", value: "Between-Baffle Recessed Linear LED Profiles" },
          { label: "Mounting", value: "Suspended Ceiling Grid or Direct Wall Battens" },
        ],
        materialsAndFinishes: [
          { name: "Warm Oak + Obsidian Felt", swatchHex: "#B99A67", note: "Signature executive contrast" },
          { name: "Charcoal Ash + Charcoal Felt", swatchHex: "#25272A", note: "Monochromatic studio calm" },
          { name: "Sand Timber + Ivory Backing", swatchHex: "#D8CBB8", note: "Light architectural serenity" },
        ],
        applications: [
          "Modern Executive Boardrooms & Offices",
          "Hospitality Lounges & Fine Dining",
          "Auditoriums & Architectural Studios",
        ],
        installationInfo: [
          "Modular prefabricated panels allow rapid alignment and concealed MEP access.",
          "Configurable slat spacing tailored to each room's reverberation requirements.",
        ],
        relatedProjectSlugs: ["executive-boardroom-suite", "gallery-commercial-atrium"],
        relatedProductSlugs: ["lumina-shadow-gap-gypsum", "chevron-engineered-parquet"],
      },
    ],
    projects: [
      {
        slug: "private-villa-salon",
        title: "The Ivory Pavilion Residence",
        sector: "residential",
        sectorLabel: "Luxury Residential",
        location: "Sample Case Study",
        isSampleData: true,
        summary:
          "A serene private residence showcasing layered shadow-gap gypsum ceilings, concealed 2700K cove illumination, fluted travertine walls, and seamless flooring.",
        challenge:
          "Transform a raw double-height concrete living volume into a calm, gallery-like residential sanctuary with concealed HVAC and zero visible ceiling fixtures.",
        solution:
          "GTS executed a multi-plane Lumina gypsum ceiling system paired with recessed perimeter grazing slots over Monolith fluted wall panels and warm natural flooring.",
        coverImage: "/images/project-residential.jpg",
        beforeImage: "/images/project-before.jpg",
        afterImage: "/images/project-residential.jpg",
        gallery: [
          "/images/project-residential.jpg",
          "/images/hero-interior.jpg",
          "/images/solution-walls.jpg",
          "/images/solution-flooring.jpg",
        ],
        relatedProductSlugs: [
          "lumina-shadow-gap-gypsum",
          "monolith-fluted-wall-panel",
          "chevron-engineered-parquet",
        ],
        layoutVariant: "tall",
      },
      {
        slug: "boutique-hotel-atrium",
        title: "Obsidian & Gold Hospitality Lobby",
        sector: "hospitality",
        sectorLabel: "Hospitality",
        location: "Sample Case Study",
        isSampleData: true,
        summary:
          "A five-star boutique hotel arrival hall anchored by sweeping curved ceiling geometry, champagne-gold metal reveals, and warm ambient illumination.",
        challenge:
          "Create an unforgettable first impression in a high-traffic lobby while concealing complex fire-safety, acoustic, and lighting infrastructure.",
        solution:
          "Combined tensioned architectural ceiling planes with precision champagne-gold perimeter shadow channels and warm stone wall cladding.",
        coverImage: "/images/project-hospitality.jpg",
        beforeImage: "/images/project-before.jpg",
        afterImage: "/images/project-hospitality.jpg",
        gallery: [
          "/images/project-hospitality.jpg",
          "/images/about-architecture.jpg",
          "/images/solution-ceilings.jpg",
        ],
        relatedProductSlugs: ["aero-stretch-ceiling", "lumina-shadow-gap-gypsum"],
        layoutVariant: "wide",
      },
      {
        slug: "gallery-commercial-atrium",
        title: "Noir Architectural Retail Gallery",
        sector: "commercial",
        sectorLabel: "Commercial",
        location: "Sample Case Study",
        isSampleData: true,
        summary:
          "A luxury flagship commercial atrium featuring a sculptural coffered ceiling grid, directional museum-grade spotlighting, and dark obsidian stone surfaces.",
        challenge:
          "Deliver crisp architectural geometry overhead that guides visitor circulation and elevates displayed collections without visual clutter.",
        solution:
          "Precision geometric ceiling architecture integrated with concealed track channels and warm sand decorative wall finishes.",
        coverImage: "/images/project-commercial.jpg",
        beforeImage: "/images/project-before.jpg",
        afterImage: "/images/project-commercial.jpg",
        gallery: [
          "/images/project-commercial.jpg",
          "/images/solution-ceilings.jpg",
          "/images/solution-walls.jpg",
        ],
        relatedProductSlugs: [
          "lumina-shadow-gap-gypsum",
          "aero-stretch-ceiling",
          "monolith-fluted-wall-panel",
        ],
        layoutVariant: "standard",
      },
      {
        slug: "executive-boardroom-suite",
        title: "Atelier Executive Headquarters",
        sector: "office",
        sectorLabel: "Modern Office",
        location: "Sample Case Study",
        isSampleData: true,
        summary:
          "A contemporary executive boardroom and workspace defined by linear acoustic timber baffles, floor-to-ceiling glass, and refined warm lighting.",
        challenge:
          "Eliminate echo in a glass-enclosed executive suite while maintaining a warm, architectural aesthetic worthy of leadership meetings.",
        solution:
          "Installed continuous Atelier linear timber-and-felt acoustic baffles overhead with integrated linear LED channels and engineered parquet flooring.",
        coverImage: "/images/project-office.jpg",
        beforeImage: "/images/project-before.jpg",
        afterImage: "/images/project-office.jpg",
        gallery: [
          "/images/project-office.jpg",
          "/images/solution-acoustics.jpg",
          "/images/solution-flooring.jpg",
        ],
        relatedProductSlugs: [
          "atelier-timber-acoustic-baffle",
          "chevron-engineered-parquet",
        ],
        layoutVariant: "standard",
      },
    ],
    articles: [
      {
        slug: "modern-ceiling-design-trends",
        title: "Modern Ceiling Design Trends",
        category: "Ceiling Architecture",
        readTime: "4 min read",
        excerpt:
          "How shadow-gap perimeters, concealed linear cove lighting, and monolithic plaster planes are redefining luxury interior ceilings.",
        image: "/images/inspiration-editorial.jpg",
        pullQuote:
          "The most memorable modern ceilings do not decorate a room — they sculpt light and proportion.",
        sections: [
          {
            heading: "The Shift Toward Quiet Architectural Geometry",
            body: "Contemporary luxury interiors are moving decisively away from ornate, cluttered ceiling moldings toward disciplined architectural planes. Razor-thin perimeter shadow-gaps allow the ceiling to appear as if it floats effortlessly above stone or plaster walls.",
          },
          {
            heading: "Integrated Illumination as a Material",
            body: "Rather than punching dozens of visible fixtures across a ceiling plane, architects increasingly embed linear LED coves, trimless grazing slots, and acoustic-light channels directly into gypsum and stretch ceiling assemblies.",
          },
          {
            heading: "Warm Material Dialogues",
            body: "Pairing matte ivory plaster ceilings with warm oak acoustic baffles or subtle champagne-gold reveals creates a composed, gallery-like atmosphere across residential and hospitality environments.",
          },
        ],
        relatedCategory: "ceiling-systems",
      },
      {
        slug: "choosing-the-right-ceiling-system",
        title: "Choosing the Right Ceiling System",
        category: "Technical Guide",
        readTime: "5 min read",
        excerpt:
          "A practical architectural framework comparing gypsum board, stretch ceilings, and acoustic baffle systems by spatial function.",
        image: "/images/solution-ceilings.jpg",
        pullQuote:
          "Selecting a ceiling system begins with understanding ceiling height, MEP access, acoustics, and how light should travel across the room.",
        sections: [
          {
            heading: "Gypsum Board for Sculptural Continuity",
            body: "When a project calls for multi-level architectural geometry, concealed curtain pockets, and seamless painted surfaces, high-density gypsum board systems offer unmatched structural versatility.",
          },
          {
            heading: "Stretch Ceilings for Luminous Planes & Rapid Execution",
            body: "Tensioned stretch ceilings excel in hospitality spas, retail atriums, and high-humidity spaces where continuous backlit illumination, moisture resistance, and dust-free installation are priorities.",
          },
          {
            heading: "Acoustic Systems for Clarity & Calm",
            body: "In open-plan offices, boardrooms, and double-height lounges, integrating timber baffles or perforated acoustic planes ensures speech intelligibility without sacrificing architectural refinement.",
          },
        ],
        relatedCategory: "acoustic-solutions",
      },
      {
        slug: "architectural-materials-and-interior-design",
        title: "Architectural Materials and Interior Design",
        category: "Materiality",
        readTime: "4 min read",
        excerpt:
          "Creating visual harmony across ceilings, fluted walls, and engineered flooring through restrained tone, texture, and light.",
        image: "/images/about-architecture.jpg",
        pullQuote:
          "True luxury emerges when ceiling, wall, and floor speak the same disciplined material language.",
        sections: [
          {
            heading: "Designing the Full Interior Envelope",
            body: "Exceptional spaces treat the ceiling, wall elevations, and floor plane as a single unified composition. Coordinating undertones—such as warm ivory plaster, fluted travertine-inspired walls, and brushed oak parquet—prevents visual fragmentation.",
          },
          {
            heading: "Grazing Light and Tactile Surfaces",
            body: "Textured decorative walls come alive when paired with concealed ceiling grazing slots. A subtle 3D fluted profile transforms throughout the day as daylight shifts into warm evening illumination.",
          },
        ],
        relatedCategory: "wall-solutions",
      },
    ],
    catalogueSpreads: [
      {
        id: "spread-01",
        pageRange: "01 — 08",
        title: "Architectural Ceiling Systems",
        subtitle: "Shadow-Gap Gypsum, Stretch Ceilings & Integrated Lighting",
        description:
          "Explore precision ceiling profiles, concealed linear LED cove geometries, and tensioned luminous membranes crafted for contemporary interiors.",
        image: "/images/solution-ceilings.jpg",
        highlights: [
          "Perimeter shadow-gap detail drawings",
          "Concealed linear lighting & curtain trough assemblies",
          "Stretch ceiling translucent & matte membrane index",
        ],
      },
      {
        id: "spread-02",
        pageRange: "09 — 16",
        title: "Decorative Wall Solutions",
        subtitle: "3D Fluted Panels, Mineral Finishes & Architectural Reliefs",
        description:
          "Tactile wall elevations engineered to interact with natural daylight and architectural grazing light across residential and hospitality interiors.",
        image: "/images/solution-walls.jpg",
        highlights: [
          "Monolith fluted & sculpted wall profiles",
          "Washable & architectural designer wall coverings",
          "Color palette & mineral surface pairings",
        ],
      },
      {
        id: "spread-03",
        pageRange: "17 — 24",
        title: "Engineered Flooring Collection",
        subtitle: "Parquet, Architectural Vinyl, Epoxy & Hospitality Carpets",
        description:
          "Refined interior flooring systems balancing timeless warm aesthetics with heavy-traffic commercial and residential resilience.",
        image: "/images/solution-flooring.jpg",
        highlights: [
          "Herringbone & wide-plank parquet finishes",
          "Commercial architectural vinyl & seamless epoxy",
          "Threshold & metallic trim transition details",
        ],
      },
      {
        id: "spread-04",
        pageRange: "25 — 32",
        title: "Acoustic Architecture",
        subtitle: "Timber-Slat Baffles & Sound-Absorbing Assemblies",
        description:
          "Sculptural acoustic ceiling and wall systems engineered for executive boardrooms, hospitality lounges, and serene modern workspaces.",
        image: "/images/solution-acoustics.jpg",
        highlights: [
          "Linear timber-slat & dark acoustic felt baffles",
          "Integrated acoustic-lighting ceiling layouts",
          "Project consultation & custom specification guide",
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
        tagline: "مستويات معمارية منحوتة، أسقف مشدودة، وإضاءة مخفية متكاملة.",
        description:
          "أنظمة الجبس بورد المعماري، والأسقف المشدودة، والشرائح الخطية، والتشكيلات الهندسية المصممة بدقة لتحقيق فواصل ظلية نقية وإضاءة محيطية مدمجة.",
        image: "/images/solution-ceilings.jpg",
        highlights: [
          "أنظمة الجبس بورد المعماري وتجاويف الإضاءة المخفية",
          "الأسقف المشدودة المعاصرة (Stretch Ceilings)",
          "تشطيبات الجبس الكلاسيكي والأخشاب الفاخرة",
          "قنوات الإضاءة الخطية والألياف الضوئية المدمجة",
        ],
      },
      {
        slug: "wall-solutions",
        title: "حلول الجدران",
        shortTitle: "الجدران",
        tagline: "أسطح معمارية ملموسة وتشطيبات ديكورية راقية.",
        description:
          "ألواح جدارية مضلعة ثلاثية الأبعاد، وتفاصيل جبسية معمارية، ودهانات معدنية ديكورية، وورق حائط فاخر قابل للغسل يتفاعل مع الإضاءة المعمارية.",
        image: "/images/solution-walls.jpg",
        highlights: [
          "ألواح جدارية ثلاثية الأبعاد ومضلعة (Fluted Panels)",
          "دهانات ديكورية وتشطيبات معدنية معمارية",
          "ورق حائط فاخر قابل للغسل وبتكوينات ملمسية",
          "فواصل وتفاصيل جبسية مخصصة للجدران",
        ],
      },
      {
        slug: "flooring-solutions",
        title: "حلول الأرضيات",
        shortTitle: "الأرضيات",
        tagline: "أساسات معمارية متينة للمساحات الداخلية الفاخرة.",
        description:
          "باركيه هندسي دقيق، وفينيل معماري، وأرضيات إيبوكسي متصلة، وسجاد فندقي فاخر مختار للمشاريع السكنية والتجارية والإدارية.",
        image: "/images/solution-flooring.jpg",
        highlights: [
          "باركيه هندسي بتصاميم الهيرنجبون والألواح العريضة",
          "أرضيات فينيل معمارية للاستخدام السكني والتجاري",
          "أنظمة إيبوكسي ديكورية متصلة بدون فواصل",
          "حلول السجاد الفندقي والمكاتب التنفيذية",
        ],
      },
      {
        slug: "acoustic-solutions",
        title: "الحلول الصوتية",
        shortTitle: "الصوتيات",
        tagline: "تحكم صوتي هادئ في قالب معماري منحوت.",
        description:
          "شرائح خشبية صوتية، وأسقف جبسية مثقبة، ووحدات امتصاص صوتي من اللباد الداكن مصممة لضبط صدى الصوت مع الحفاظ على أعلى درجات الأناقة.",
        image: "/images/solution-acoustics.jpg",
        highlights: [
          "شرائح خشبية ولباد صوتي للأسقف والجدران",
          "أنظمة أسقف معمارية مثقبة لامتصاص الصوت",
          "معالجات صوتية لقاعات الاجتماعات التنفيذية",
          "دمج الإضاءة الخطية ضمن الأنظمة الصوتية",
        ],
      },
    ],
    products: [
      {
        slug: "lumina-shadow-gap-gypsum",
        category: "ceiling-systems",
        name: "نظام أسقف لومينا بالفواصل الظلية",
        subtitle: "أسقف جبس بورد متعددة المستويات مع إضاءة مخفية دقيقة",
        description:
          "نظام أسقف معماري مصمم لتحقيق فواصل ظلية نقية عند التقاء الجدران وقنوات إضاءة خطية مدمجة، يمنح المساحات السكنية والفندقية سطحاً متصلاً فائق النعومة.",
        isSampleData: true,
        heroImage: "/images/solution-ceilings.jpg",
        gallery: [
          "/images/solution-ceilings.jpg",
          "/images/hero-interior.jpg",
          "/images/about-architecture.jpg",
        ],
        specifications: [
          { label: "الخامة الأساسية", value: "ألواح جبس بورد عالية الكثافة (بيانات نموذجية)" },
          { label: "قطاع الفاصل الظلي", value: "ألومنيوم مؤكسد بعرض ١٥ – ٢٥ مم" },
          { label: "تكامل الإضاءة", value: "تجاويف LED خطية وإضاءة بدون إطار" },
          { label: "درجة التشطيب", value: "تشطيب معماري أملس فائق الدقة (Q4)" },
          { label: "خيارات الأداء", value: "قياسي، مقاوم للرطوبة، ومقاوم للحريق" },
        ],
        materialsAndFinishes: [
          { name: "جبس عاجي مطفي", swatchHex: "#F2EEE6", note: "تشطيب معارض هادئ غير لامع" },
          { name: "رملي دافئ معدني", swatchHex: "#D8CBB8", note: "طبقة معدنية ناعمة الملمس" },
          { name: "فاصل شامبين ذهبي", swatchHex: "#B99A67", note: "خط معدني مصقول دقيق" },
          { name: "قناة ظل أوبسيديان", swatchHex: "#17191C", note: "مجري إضاءة أسود مطفي" },
        ],
        applications: [
          "صالات الفيلات والقصور السكنية الفاخرة",
          "ردهات وأجنحة الفنادق الخمس نجوم",
          "المعارض الفنية وصالات العرض الراقية",
          "قاعات الاستقبال التنفيذية",
        ],
        installationInfo: [
          "هيكل تعليق معدني مجلفن مضبوط بموازين الليزر لضمان الاستواء التام.",
          "تنسيق مسبق لمخارج التكييف الخطية المخفية ومحولات الإضاءة.",
          "معالجة فواصل متعددة المراحل لضمان عدم ظهور أي عيوب تحت الإضاءة المائلة.",
        ],
        relatedProjectSlugs: ["private-villa-salon", "boutique-hotel-atrium"],
        relatedProductSlugs: ["aero-stretch-ceiling", "atelier-timber-acoustic-baffle"],
      },
      {
        slug: "aero-stretch-ceiling",
        category: "ceiling-systems",
        name: "نظام الأسقف المشدودة المعمارية آيرو",
        subtitle: "أغشية مشدودة متصلة للأسقف المضيئة والتشكيلات الحديثة",
        description:
          "نظام أسقف مشدودة راقٍ يوفر أسطحاً مطفية أو ساتان أو شفافة ناشرة للضوء دون أي فواصل مرئية، مثالي لخلق أحجام معمارية لافتة وأسقف مضيئة بالكامل.",
        isSampleData: true,
        heroImage: "/images/project-hospitality.jpg",
        gallery: [
          "/images/project-hospitality.jpg",
          "/images/solution-ceilings.jpg",
          "/images/project-commercial.jpg",
        ],
        specifications: [
          { label: "تشطيب الغشاء", value: "مطفي، ساتان، لامع، أو ناشر للضوء (نموذجي)" },
          { label: "المجرى المحيطي", value: "قطاع ألومنيوم مخفي بفاصل ظلي دقيق" },
          { label: "تكامل الإضاءة", value: "إضاءة خلفية كاملة وألياف ضوئية" },
          { label: "الصيانة", value: "سطح مقاوم للرطوبة والأتربة وسهل التنظيف" },
        ],
        materialsAndFinishes: [
          { name: "أبيض معماري مطفي", swatchHex: "#FFFFFF", note: "مظهر متصل مماثل للجبس" },
          { name: "عاجي ناشر للضوء", swatchHex: "#F2EEE6", note: "توزيع إضاءة ناعم ومتجانس" },
          { name: "أوبسيديان ساتان داكن", swatchHex: "#17191C", note: "عمق فراغي راقٍ" },
        ],
        applications: [
          "ردهات الفنادق ومراكز السبا الفاخرة",
          "المعارض التجارية والبوتيكات الراقية",
          "غرف الطعام والاستقبال المعاصرة",
        ],
        installationInfo: [
          "تركيب سريع ونظيف بدون أتربة على قطاعات ألومنيوم محيطية دقيقة.",
          "إمكانية الفك وإعادة التركيب لصيانة التمديدات المخفية بسهولة.",
        ],
        relatedProjectSlugs: ["boutique-hotel-atrium", "gallery-commercial-atrium"],
        relatedProductSlugs: ["lumina-shadow-gap-gypsum", "monolith-fluted-wall-panel"],
      },
      {
        slug: "monolith-fluted-wall-panel",
        category: "wall-solutions",
        name: "نظام الجدران المضلعة ثلاثية الأبعاد مونوليث",
        subtitle: "تشكيلات رأسية منحوتة تتفاعل مع الإضاءة المعمارية",
        description:
          "ألواح جدارية ديكورية وتفاصيل جبسية مصبوبة بدقة تضفي إيقاعاً بصرياً راقياً من الضوء والظل، مصممة للاندماج التام مع قنوات الإضاءة السقفية الموجهة.",
        isSampleData: true,
        heroImage: "/images/solution-walls.jpg",
        gallery: [
          "/images/solution-walls.jpg",
          "/images/about-architecture.jpg",
          "/images/project-residential.jpg",
        ],
        specifications: [
          { label: "الهندسة السطحية", value: "تضليع خطي طولي / مقعّر (بيانات نموذجية)" },
          { label: "تركيب الخامة", value: "جبس معماري مقوى ومركب معدني" },
          { label: "معالجة الفواصل", value: "واجهة متصلة بدون خطوط فصل مرئية" },
          { label: "قابلية التشطيب", value: "متوافق مع الدهانات الديكورية واللايم ووش" },
        ],
        materialsAndFinishes: [
          { name: "ترافرتين عاجي مطفي", swatchHex: "#F2EEE6", note: "درجة معدنية دافئة" },
          { name: "رملي صحراوي دافئ", swatchHex: "#D8CBB8", note: "بيج معماري هادئ" },
          { name: "فحمي مطفي داكن", swatchHex: "#25272A", note: "تباين مسائي راقٍ" },
        ],
        applications: [
          "الجدران الرئيسية وغرف المعيشة",
          "خلفيات الاستقبال في الفنادق الفاخرة",
          "واجهات الأجنحة والمكاتب التنفيذية",
        ],
        installationInfo: [
          "تثبيت مزدوج بالمواد اللاصقة والمثبتات الميكانيكية على الجدران المجهزة.",
          "يُوصى بدمجه مع إضاءة خطية دافئة 2700K–3000K لإبراز العمق المعماري.",
        ],
        relatedProjectSlugs: ["private-villa-salon", "gallery-commercial-atrium"],
        relatedProductSlugs: ["lumina-shadow-gap-gypsum", "chevron-engineered-parquet"],
      },
      {
        slug: "chevron-engineered-parquet",
        category: "flooring-solutions",
        name: "نظام أرضيات الباركيه الهندسي أتيليه",
        subtitle: "باركيه هيرنجبون دقيق قابل للدمج مع إطارات الحجر",
        description:
          "أرضيات باركيه وفينيل معماري فاخرة مصممة لتحقيق استمرارية بصرية دافئة ومتانة عالية تناسب المساحات السكنية والتجارية الفاخرة.",
        isSampleData: true,
        heroImage: "/images/solution-flooring.jpg",
        gallery: [
          "/images/solution-flooring.jpg",
          "/images/project-residential.jpg",
          "/images/hero-interior.jpg",
        ],
        specifications: [
          { label: "أنماط التركيب", value: "هيرنجبون، شيفرون، وألواح معمارية عريضة" },
          { label: "معالجة السطح", value: "طلاء مطفي فائق النعومة / زيت طبيعي (نموذجي)" },
          { label: "درجة التحمل", value: "مناسب للحركة السكنية والتجارية المكثفة" },
          { label: "العزل الصوتي", value: "متوافق مع طبقات تقليل صوت الخطوات" },
        ],
        materialsAndFinishes: [
          { name: "بلوط طبيعي دافئ", swatchHex: "#D8CBB8", note: "دفء معماري خالد" },
          { name: "جوز مدخّن", swatchHex: "#77736D", note: "عمق لوني هادئ" },
          { name: "بلوط شامبين مصقول", swatchHex: "#B99A67", note: "لمسة دافئة راقية" },
        ],
        applications: [
          "الفيلات الخاصة والبنتهاوس",
          "أجنحة الفنادق البوتيك",
          "المكاتب التنفيذية والصالونات الخاصة",
        ],
        installationInfo: [
          "يُركّب فوق أرضيات مستوية ذاتياً ومختبرة الرطوبة لضمان الثبات الكامل.",
          "فواصل معدنية دقيقة من النحاس أو الأوبسيديان عند الالتقاء بالرخام.",
        ],
        relatedProjectSlugs: ["private-villa-salon", "executive-boardroom-suite"],
        relatedProductSlugs: ["monolith-fluted-wall-panel", "atelier-timber-acoustic-baffle"],
      },
      {
        slug: "atelier-timber-acoustic-baffle",
        category: "acoustic-solutions",
        name: "نظام الشرائح الصوتية الخشبية أتيليه",
        subtitle: "شرائح خشبية ولباد صوتي داكن لامتصاص الصدى بأناقة",
        description:
          "نظام معماري متكامل للأسقف والجدران يجمع بين الشرائح الخشبية الدافئة وبطانة اللباد الصوتي عالية الكثافة لتوفير هدوء ووضوح صوتي استثنائي.",
        isSampleData: true,
        heroImage: "/images/solution-acoustics.jpg",
        gallery: [
          "/images/solution-acoustics.jpg",
          "/images/project-office.jpg",
          "/images/solution-ceilings.jpg",
        ],
        specifications: [
          { label: "القلب الصوتي", value: "لباد صوتي عالي الكثافة (بيانات نموذجية)" },
          { label: "خامة الشرائح", value: "خشب طبيعي مكسو أو ألومنيوم بتشطيب خشبي" },
          { label: "تكامل الإضاءة", value: "قنوات إضاءة LED خطية بين الشرائح" },
          { label: "نظام التثبيت", value: "شبكة تعليق سقفية أو عوارض جدارية مخفية" },
        ],
        materialsAndFinishes: [
          { name: "بلوط دافئ + لباد أوبسيديان", swatchHex: "#B99A67", note: "تباين تنفيذي مميز" },
          { name: "رماد فحمي + لباد فحمي", swatchHex: "#25272A", note: "هدوء أحادي اللون" },
          { name: "خشب رملي + خلفية عاجية", swatchHex: "#D8CBB8", note: "سكينة معمارية فاتحة" },
        ],
        applications: [
          "قاعات الاجتماعات والمكاتب الإدارية الحديثة",
          "صالات الضيافة والمطاعم الفاخرة",
          "القاعات والاستوديوهات المعمارية",
        ],
        installationInfo: [
          "وحدات مسبقة التجهيز تتيح دقة محاذاة عالية وسهولة الوصول للتمديدات.",
          "إمكانية ضبط المسافات البينية حسب الاحتياج الصوتي لكل فراغ.",
        ],
        relatedProjectSlugs: ["executive-boardroom-suite", "gallery-commercial-atrium"],
        relatedProductSlugs: ["lumina-shadow-gap-gypsum", "chevron-engineered-parquet"],
      },
    ],
    projects: [
      {
        slug: "private-villa-salon",
        title: "فيلا البافيليون العاجي السكنية",
        sector: "residential",
        sectorLabel: "سكني فاخر",
        location: "نموذج دراسة حالة",
        isSampleData: true,
        summary:
          "فيلا سكنية خاصة تتميز بأسقف جبسية متعددة المستويات بفواصل ظلية وإضاءة دافئة مخفية، مع جدران مضلعة وأرضيات متجانسة.",
        challenge:
          "تحويل فراغ خرساني مفتوح مزدوج الارتفاع إلى صالون سكني هادئ يشبه المعارض الفنية مع إخفاء كامل للتكييف ووحدات الإضاءة.",
        solution:
          "تنفيذ نظام أسقف لومينا الجبسية مع قنوات إضاءة محيطية موجهة على جدران مونوليث المضلعة وأرضيات طبيعية دافئة.",
        coverImage: "/images/project-residential.jpg",
        beforeImage: "/images/project-before.jpg",
        afterImage: "/images/project-residential.jpg",
        gallery: [
          "/images/project-residential.jpg",
          "/images/hero-interior.jpg",
          "/images/solution-walls.jpg",
          "/images/solution-flooring.jpg",
        ],
        relatedProductSlugs: [
          "lumina-shadow-gap-gypsum",
          "monolith-fluted-wall-panel",
          "chevron-engineered-parquet",
        ],
        layoutVariant: "tall",
      },
      {
        slug: "boutique-hotel-atrium",
        title: "ردهة فندق أوبسيديان آند جولد",
        sector: "hospitality",
        sectorLabel: "ضيافة وفنادق",
        location: "نموذج دراسة حالة",
        isSampleData: true,
        summary:
          "ردهة استقبال فندق بوتيك خمس نجوم ترتكز على سقف معماري منحنٍ بفواصل شامبين ذهبية وإضاءة محيطية دافئة.",
        challenge:
          "ابتكار انطباع أول لا يُنسى في ردهة عالية الكثافة مع إخفاء أنظمة الحريق والتكييف والمعالجة الصوتية.",
        solution:
          "دمج أنظمة الأسقف المشدودة والمعمارية مع قطاعات فواصل معدنية بلون الشامبين وتكسية جدارية حجرية دافئة.",
        coverImage: "/images/project-hospitality.jpg",
        beforeImage: "/images/project-before.jpg",
        afterImage: "/images/project-hospitality.jpg",
        gallery: [
          "/images/project-hospitality.jpg",
          "/images/about-architecture.jpg",
          "/images/solution-ceilings.jpg",
        ],
        relatedProductSlugs: ["aero-stretch-ceiling", "lumina-shadow-gap-gypsum"],
        layoutVariant: "wide",
      },
      {
        slug: "gallery-commercial-atrium",
        title: "معرض نوار التجاري المعماري",
        sector: "commercial",
        sectorLabel: "تجاري",
        location: "نموذج دراسة حالة",
        isSampleData: true,
        summary:
          "معرض تجاري فاخر يتميز بشبكة سقف هندسية منحوتة، وإضاءة متحفية موجهة، وأسطح حجرية داكنة متباينة مع الجدران الرملية.",
        challenge:
          "تقديم هندسة سقفية دقيقة توجه حركة الزوار وتبرز المعروضات دون أي تشتيت بصري.",
        solution:
          "تنفيذ سقف هندسي معماري مدمج به مجاري إضاءة مخفية وتشطيبات جدران ديكورية بلون الرمل الدافئ.",
        coverImage: "/images/project-commercial.jpg",
        beforeImage: "/images/project-before.jpg",
        afterImage: "/images/project-commercial.jpg",
        gallery: [
          "/images/project-commercial.jpg",
          "/images/solution-ceilings.jpg",
          "/images/solution-walls.jpg",
        ],
        relatedProductSlugs: [
          "lumina-shadow-gap-gypsum",
          "aero-stretch-ceiling",
          "monolith-fluted-wall-panel",
        ],
        layoutVariant: "standard",
      },
      {
        slug: "executive-boardroom-suite",
        title: "مقر أتيليه الإداري التنفيذي",
        sector: "office",
        sectorLabel: "مكاتب حديثة",
        location: "نموذج دراسة حالة",
        isSampleData: true,
        summary:
          "قاعة اجتماعات ومقر إداري معاصر يتميز بسقف شرائح خشبية صوتية، وقواطع زجاجية كاملة الارتفاع، وإضاءة متوازنة.",
        challenge:
          "التخلص من صدى الصوت داخل قاعة اجتماعات محاطة بالزجاج مع الحفاظ على طابع معماري دافئ يليق بالاجتماعات التنفيذية.",
        solution:
          "تركيب شرائح أتيليه الصوتية الخشبية واللباد الداكن مع قنوات إضاءة خطية مدمجة وأرضيات باركيه هندسي.",
        coverImage: "/images/project-office.jpg",
        beforeImage: "/images/project-before.jpg",
        afterImage: "/images/project-office.jpg",
        gallery: [
          "/images/project-office.jpg",
          "/images/solution-acoustics.jpg",
          "/images/solution-flooring.jpg",
        ],
        relatedProductSlugs: [
          "atelier-timber-acoustic-baffle",
          "chevron-engineered-parquet",
        ],
        layoutVariant: "standard",
      },
    ],
    articles: [
      {
        slug: "modern-ceiling-design-trends",
        title: "اتجاهات تصميم الأسقف الحديثة",
        category: "عمارة الأسقف",
        readTime: "٤ دقائق قراءة",
        excerpt:
          "كيف تعيد الفواصل الظلية الدقيقة والإضاءة الخطية المخفية والأسطح المتصلة تعريف فخامة الأسقف المعاصرة.",
        image: "/images/inspiration-editorial.jpg",
        pullQuote:
          "الأسقف الحديثة الأكثر تأثيراً لا تكتفي بتزيين الفراغ — بل تنحت الضوء والنسب المعمارية.",
        sections: [
          {
            heading: "التحوّل نحو الهندسة المعمارية الهادئة",
            body: "تبتعد المساحات الفاخرة المعاصرة عن الزخارف المزدحمة لصالح المستويات المعمارية المنضبطة. تمنح الفواصل الظلية الدقيقة عند التقاء الجدران إحساساً بأن السقف يطفو بخفة وأناقة.",
          },
          {
            heading: "الإضاءة المدمجة بوصفها خامة معمارية",
            body: "بدلاً من توزيع عشرات وحدات الإضاءة الظاهرة، يتجه المعماريون لدمج قنوات الإضاءة الخطية المخفية وتجاويف الغمر الضوئي مباشرة داخل أنظمة الجبس والأسقف المشدودة.",
          },
          {
            heading: "حوار الخامات الدافئة",
            body: "يخلق الجمع بين الجبس العاجي المطفي والشرائح الخشبية الصوتية أو الفواصل المعدنية بلون الشامبين أجواءً هادئة راقية في المشاريع السكنية والفندقية.",
          },
        ],
        relatedCategory: "ceiling-systems",
      },
      {
        slug: "choosing-the-right-ceiling-system",
        title: "كيف تختار نظام السقف المناسب؟",
        category: "دليل فني",
        readTime: "٥ دقائق قراءة",
        excerpt:
          "إطار عملي للمقارنة بين الجبس بورد والأسقف المشدودة والشرائح الصوتية وفقاً لوظيفة الفراغ ومتطلبات الإضاءة.",
        image: "/images/solution-ceilings.jpg",
        pullQuote:
          "يبدأ اختيار نظام السقف بفهم ارتفاع الفراغ، ومتطلبات الصيانة، والراحة الصوتية، وحركة الضوء في المكان.",
        sections: [
          {
            heading: "الجبس بورد للاستمرارية النحتية",
            body: "عندما يتطلب المشروع مستويات هندسية متعددة وبيوت ستائر مخفية وأسطحاً دهانية متصلة، توفر أنظمة الجبس بورد عالية الكثافة مرونة معمارية لا مثيل لها.",
          },
          {
            heading: "الأسقف المشدودة للإضاءة المتجانسة وسرعة التنفيذ",
            body: "تتفوق الأسقف المشدودة في ردهات الفنادق والمنتجعات والمعارض التجارية حيث تتطلب المساحة إضاءة خلفية كاملة ومقاومة للرطوبة وتركيباً نظيفاً وسريعاً.",
          },
          {
            heading: "الأنظمة الصوتية للوضوح والهدوء",
            body: "في المكاتب المفتوحة وقاعات الاجتماعات، يضمن دمج الشرائح الخشبية الصوتية أو الألواح المثقبة وضوح الحديث وراحة السمع دون التنازل عن الفخامة البصرية.",
          },
        ],
        relatedCategory: "acoustic-solutions",
      },
      {
        slug: "architectural-materials-and-interior-design",
        title: "المواد المعمارية وتكامل التصميم الداخلي",
        category: "عالم الخامات",
        readTime: "٤ دقائق قراءة",
        excerpt:
          "تحقيق الانسجام البصري بين الأسقف والجدران المضلعة والأرضيات الهندسية عبر التوازن اللوني والملمسي.",
        image: "/images/about-architecture.jpg",
        pullQuote:
          "تتجلى الفخامة الحقيقية حين يتحدث السقف والجدار والأرضية لغة مادية واحدة منضبطة.",
        sections: [
          {
            heading: "تصميم الغلاف الداخلي ككل متكامل",
            body: "تتعامل المساحات الاستثنائية مع السقف والجدران والأرضية كوحدة معمارية متصلة. إن تنسيق الدرجات الدافئة مثل العاجي والرملي والبلوط الطبيعي يمنع التشتت البصري.",
          },
          {
            heading: "الإضاءة الموجهة وإبراز الملمس",
            body: "تنبض الجدران الديكورية المضلعة بالحياة عند اقترانها بقنوات إضاءة سقفية موجهة، حيث يتغير إيقاع الظلال برقي من ضوء النهار إلى إضاءة المساء الدافئة.",
          },
        ],
        relatedCategory: "wall-solutions",
      },
    ],
    catalogueSpreads: [
      {
        id: "spread-01",
        pageRange: "٠١ — ٠٨",
        title: "أنظمة الأسقف المعمارية",
        subtitle: "الجبس بالفواصل الظلية، الأسقف المشدودة، والإضاءة المدمجة",
        description:
          "استكشف قطاعات الأسقف الدقيقة وتفاصيل قنوات الإضاءة المخفية والأغشية المشدودة المصممة للمساحات المعاصرة.",
        image: "/images/solution-ceilings.jpg",
        highlights: [
          "رسومات تفصيلية للفواصل الظلية المحيطية",
          "تجاويف الإضاءة الخطية وبيوت الستائر المخفية",
          "دليل تشطيبات الأسقف المشدودة المطفية والمضيئة",
        ],
      },
      {
        id: "spread-02",
        pageRange: "٠٩ — ١٦",
        title: "حلول الجدران الديكورية",
        subtitle: "الألواح ثلاثية الأبعاد، التشطيبات المعدنية، والتفاصيل الجبسية",
        description:
          "واجهات جدارية ملموسة مصممة للتفاعل مع الضوء الطبيعي والإضاءة الموجهة في المشاريع السكنية والفندقية.",
        image: "/images/solution-walls.jpg",
        highlights: [
          "قطاعات جدران مونوليث المضلعة والمنحوتة",
          "ورق الحائط الفاخر القابل للغسل",
          "توافقات الألوان والتشطيبات المعدنية",
        ],
      },
      {
        id: "spread-03",
        pageRange: "١٧ — ٢٤",
        title: "مجموعة الأرضيات الهندسية",
        subtitle: "الباركيه، الفينيل المعماري، الإيبوكسي، والسجاد الفندقي",
        description:
          "أنظمة أرضيات داخلية راقية توازن بين الجمال الدافئ وقدرة التحمل العالية للمشاريع السكنية والتجارية.",
        image: "/images/solution-flooring.jpg",
        highlights: [
          "تشطيبات الباركيه بتصميم الهيرنجبون والألواح العريضة",
          "الفينيل المعماري التجاري والإيبوكسي المتصل",
          "تفاصيل فواصل الانتقال المعدنية الدقيقة",
        ],
      },
      {
        id: "spread-04",
        pageRange: "٢٥ — ٣٢",
        title: "العمارة الصوتية",
        subtitle: "الشرائح الخشبية والأنظمة الماصة للصوت",
        description:
          "حلول صوتية منحوتة للأسقف والجدران مصممة لقاعات الاجتماعات التنفيذية وصالات الضيافة وبيئات العمل الهادئة.",
        image: "/images/solution-acoustics.jpg",
        highlights: [
          "الشرائح الخشبية الخطية ولباد الامتصاص الصوتي الداكن",
          "تخطيطات دمج الإضاءة داخل الأسقف الصوتية",
          "دليل الاستشارات والمواصفات المخصصة للمشاريع",
        ],
      },
    ],
  },
};

function withBasePath(bundle: CatalogBundle): CatalogBundle {
  return {
    categories: bundle.categories.map((c) => ({
      ...c,
      image: assetPath(c.image),
    })),
    products: bundle.products.map((p) => ({
      ...p,
      heroImage: assetPath(p.heroImage),
      gallery: p.gallery.map(assetPath),
    })),
    projects: bundle.projects.map((p) => ({
      ...p,
      coverImage: assetPath(p.coverImage),
      beforeImage: assetPath(p.beforeImage),
      afterImage: assetPath(p.afterImage),
      gallery: p.gallery.map(assetPath),
    })),
    articles: bundle.articles.map((a) => ({
      ...a,
      image: assetPath(a.image),
    })),
    catalogueSpreads: bundle.catalogueSpreads.map((s) => ({
      ...s,
      image: assetPath(s.image),
    })),
  };
}

export const CATALOG_DATA: Record<Locale, CatalogBundle> = {
  en: withBasePath(RAW_CATALOG_DATA.en),
  ar: withBasePath(RAW_CATALOG_DATA.ar),
};

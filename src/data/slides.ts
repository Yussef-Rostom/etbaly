export interface Slide {
  id: number;
  title: string;
  subtitle?: string;
  type: 'title' | 'agenda' | 'introduction' | 'content' | 'comparison' | 'workflow' | 'diagram' | 'ui' | 'tech' | 'conclusion' | 'qna';
  text?: string;
  icon?: string;
  bullets?: string[];
  visual?: string;
  mobileVisual?: string; // <--- ADDED THIS LINE TO FIX THE ERROR
  teamInfo?: {
    team: string;
    supervisors: string;
  };
  agendaItems?: string[];
  comparisonItems?: { name: string; description: string }[];
  techStack?: { category: string; items: string }[];
}

export const slides: Slide[] = [
  {
    id: 1,
    title: "Etbaly",
    subtitle: "From digital ideas to physical products",
    type: "title",
    visual: "/figs/Pasted image.png",
    teamInfo: {
      team: "Yussef Yasser, Basmala Emad, Nada Azmy, Basmala Hesham, Shahd Alaa",
      supervisors: "Dr. Hamada Ibrahim, Eng. Amir Mostafa"
    },
  },
  {
    id: 2,
    title: "Agenda",
    type: "agenda",
    visual: "/figs/Pasted image.png",
    agendaItems: [
      "Introduction",
      "Problem Statement",
      "Proposed Solution",
      "Related Works",
      "System Architecture",
      "System Design",
      "User Interface",
      "Conclusion"
    ],
  },
  {
    id: 3,
    title: "Introduction",
    type: "introduction",
    icon: "Sparkles",
    visual: "/hero-3d-printer.jpg",
    text: "There is a significant gap between digital ideas and physical products. Many individuals and small businesses struggle to turn their ideas into real, customized items due to complex design tools, unreliable manufacturing services, and high costs. Etbaly aims to bridge this gap by providing an all-in-one digital manufacturing platform that integrates design, customization, and production into a single, user-friendly ecosystem.",
  },
  {
    id: 4,
    title: "Problem Statement",
    type: "content",
    visual: "/figs/Pasted image (7).png",
    bullets: [
      "Hard to find products that can be customized",
      "Design software is too difficult for most people",
      "Manufacturing services are not always reliable",
      "Custom and small-scale production is expensive"
    ],
  },
  {
    id: 5,
    title: "Related Work",
    subtitle: "Comparison with Existing Solutions",
    type: "comparison",
    visual: "/figs/Pasted image (10).png",
    comparisonItems: [
      { name: "SeekMake", description: "Connects users to workshops but requires ready-made files (no AI design tools)" },
      { name: "Altra3D", description: "Focuses on selling hardware/spare parts (requires customer to own the machine)" },
      { name: "Bedaya3D", description: "Relies on manual communication (phone/email) for pricing, causing delays" },
      { name: "Lancer3D", description: "WhatsApp-based service; lacks a web platform for visual verification" }
    ],
  },
  {
    id: 6,
    title: "Limitations of Existing Solutions",
    type: "content",
    bullets: [
      "Fragmented Solutions: No single 'Idea-to-Product' platform exists",
      "Manual Processes: Local services rely on slow, manual quotation systems",
      "Lack of AI: No Generative AI tools to assist non-designers",
      "No Visualization: Absence of real-time 3D viewers to verify files before ordering"
    ],
  },
  {
    id: 7,
    title: "The Proposed Solution",
    subtitle: "Etbaly Platform",
    type: "content",
    bullets: [
      "Ecosystem: Connects shoppers, creators, and manufacturing hubs seamlessly",
      "Democratization: Making manufacturing accessible to everyone",
      "Text-to-3D AI Generation: Create models from natural language descriptions",
      "Instant Engineering Quotation Engine: Real-time, accurate pricing",
      "Digital Inventory: Re-order saved designs with one click"
    ],
  },
{
    id: 8,
    title: "Main Features",
    type: "content",
    bullets: [
      "AI-Driven Design: Generate unique 3D models from simple text prompts",
      "Parametric Customization: Easily modify dimensions of existing designs using simple sliders",
      "Professional File Upload: Upload standard STL/OBJ files for manufacturing",
      "Automated Analysis & Quote: Instant cost estimation and automatic checks for printability errors",
      "Interactive 3D Viewer: Visually inspect designs in real-time before ordering"
    ],
  },
  {
    id: 9,
    title: "System Workflow 1",
    subtitle: "Upload-to-Quote Process",
    type: "workflow",
    bullets: [
      "1. User uploads STL file to the platform",
      "2. Node.js server routes to Processing Engine",
      "3. Blender Script checks for geometric errors",
      "4. PrusaSlicer CLI calculates exact weight and print time",
      "5. Instant price is displayed to the user"
    ],
  },
  {
    id: 10,
    title: "System Workflow 2",
    subtitle: "AI-to-Print Process",
    type: "workflow",
    bullets: [
      "1. User enters text prompt describing desired object",
      "2. AI Engine generates 3D model from description",
      "3. Automated Repair: System fixes holes and flattens base",
      "4. Decision Gate: Valid models proceed to print queue",
      "5. Complex models are flagged for professional review"
    ],
  },
  {
    id: 11,
    title: "Use Case Diagram",
    type: "diagram",
    visual: "/use_case.png",
    bullets: [
      "Customers: Browse catalog, request quotes, track orders",
      "Creators: Upload designs, manage digital inventory",
      "Professionals: Use advanced tools, validate models",
      "Admins: Manage orders, oversee manufacturing operations"
    ],
  },
  {
    id: 12,
    title: "Class Diagram",
    type: "diagram",
    visual: "/class_diagram.png",
    bullets: [
      "User: Core entity with role-based permissions",
      "Product: Design files with metadata and pricing",
      "Order: Transaction linking users to products",
      "Manufacturing Job: Production tracking entity",
      "Digital Inventory: Persistent storage for user designs"
    ],
  },
  {
    id: 13,
    title: "Sequence Diagram",
    subtitle: "AI Model Generation",
    type: "diagram",
    visual: "seq_ai.png",
    bullets: [
      "User Input: Text prompt sent to frontend",
      "AI Processing: Backend routes to AI generation service",
      "Model Display: 3D viewer renders generated model",
      "Inventory Save: User can store model for future use"
    ],
  },
  {
    id: 14,
    title: "Sequence Diagram",
    subtitle: "Instant Quotation",
    type: "diagram",
    visual: "seq_quote.png",
    bullets: [
      "File Upload: STL sent to analysis endpoint",
      "Processing: Blender validates geometry integrity",
      "Calculation: PrusaSlicer computes material and time",
      "Response: Price returned with detailed breakdown"
    ],
  },
  {
    id: 15,
    title: "Sequence Diagram",
    subtitle: "Print Job Management",
    type: "diagram",
    visual: "seq_manage.png",
    bullets: [
      "Order Received: Manufacturing queue updated",
      "Assignment: Job assigned to specific printer node",
      "Production: Real-time status updates",
      "Completion: Quality check and shipment preparation"
    ],
  },
  {
    id: 16,
    title: "User Interface",
    subtitle: "Product Catalog & Marketplace",
    type: "ui",
    visual: "catalog_web_screen.png",       
    mobileVisual: "catalog_mobile_screen.png",
    bullets: [
      "Browse ready-made products with filters and search",
      "Text-to-3D generation interface",
      "Real-time 3D preview with rotation and zoom",
      "Customization options for materials and colors"
    ],
  },
  {
    id: 17,
    title: "User Interface",
    subtitle: "Product  Details ",
    type: "ui",
    visual: "/product_web_screen.png", // Updated Desktop Image
    mobileVisual: "/product_mobile_screen.png", // Updated Mobile Image
    bullets: [
      "Digital Inventory: All saved designs in one place",
      "One-click reorder functionality",
      "Secure checkout with multiple payment options",
      "Order summary with delivery estimates"
    ],
  },
  {
    id: 18,
    title: "User Interface",
    subtitle: "AI Generative Design Lab",
    type: "ui",
    visual: "/ai_web_screen.png", // Updated Desktop Image
    mobileVisual: "/ai_mobile_screen.png", // Updated Mobile Image
    bullets: [
      "Real-time order status updates",
      "Visual progress through stages: Printing → QC → Shipped",
      "Estimated delivery timeline",
      "Direct communication channel with support"
    ],
  },
  {
    id: 19,
    title: "Technology Stack",
    type: "tech",
    techStack: [
      { category: "Frontend", items: "React.js, Flutter (Mobile), Three.js (3D Viewer)" },
      { category: "Backend", items: "Node.js, Express.js" },
      { category: "AI & Processing", items: "Python, Blender API" },
      { category: "Database", items: "MongoDB (NoSQL)" },
      { category: "Core Engine", items: "PrusaSlicer CLI (Slicing & Estimation)" }
    ],
  },
  {
    id: 20,
    title: "Conclusion",
    type: "conclusion",
    bullets: [
      "Etbaly successfully bridges the gap between digital design and physical products",
      "Provides an integrated solution reducing cost, time, and technical barriers",
      "Demonstrates high technical and economic feasibility",
      "Opens new possibilities for accessible digital manufacturing"
    ],
  },
  {
    id: 21,
    title: "Thank You",
    subtitle: "Questions & Discussion",
    type: "qna",
  }
];
export interface ProcessStep {
  label: string;
  image: string;
  description: string;
}

export interface ServiceDetailContent {
  heroImage: string;
  overview: string;
  benefits: string[];
  process: ProcessStep[];
}

export const SERVICE_DETAILS: Record<string, ServiceDetailContent> = {
  'Root Canal Treatment': {
    heroImage: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2070&auto=format&fit=crop',
    overview: "Microscopic endodontics represents the pinnacle of conservative dentistry. By utilizing 20x magnification, we ensure that even the most complex root structures are treated with absolute precision, preventing reinfection and ensuring the long-term health of your natural tooth.",
    benefits: ["Higher success rates in complex cases", "Minimally invasive approach", "Painless experience with advanced anesthesia", "Preservation of maximum natural tooth structure"],
    process: [
      { 
        label: "Digital Mapping", 
        image: "https://images.unsplash.com/photo-1576091160550-2173dad99a01?q=80&w=1200&auto=format&fit=crop", 
        description: "We utilize high-definition 3D imaging to visualize your tooth's unique internal anatomy. This allows us to plan every micro-millimeter of the procedure with absolute predictability before we even begin."
      },
      { 
        label: "Micro-Access", 
        image: "https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=1200&auto=format&fit=crop", 
        description: "Under 20x surgical magnification, we create an ultra-conservative entry. This precise approach preserves the maximum amount of your natural healthy tooth structure, maintaining its long-term strength."
      },
      { 
        label: "Sonic Disinfection", 
        image: "https://images.unsplash.com/photo-1581594693702-fbdc51b2ad49?q=80&w=1200&auto=format&fit=crop", 
        description: "Using advanced ultrasonic waves, we thoroughly clean and disinfect the entire canal system. This ensures the removal of bacteria from even the deepest, microscopic crevices that traditional tools cannot reach."
      },
      { 
        label: "Thermal Seal", 
        image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=1200&auto=format&fit=crop", 
        description: "The canals are hermetically sealed using a warm, 3D biological material. This creates a permanent, fluid-tight barrier that protects the root from any future reinfection for years to come."
      },
      { 
        label: "Final Protection", 
        image: "https://images.unsplash.com/photo-1468493858157-0da44aaf1d13?q=80&w=1200&auto=format&fit=crop", 
        description: "To complete the journey, a high-strength ceramic restoration is placed. Crafted with digital precision, it restores the tooth to its natural beauty and full functional biting power."
      }
    ],
  },
  'Dental Implants': {
    heroImage: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=2070&auto=format&fit=crop',
    overview: "Scientifically planned and biologically driven, our implants offer a permanent solution to missing teeth. We combine Italian precision with USA-sourced titanium technology for a result that is indistinguishable from nature.",
    benefits: ["Bio-compatible Grade 4 titanium", "Digital surgical guide planning", "Immediate load options", "Life-long stability"],
    process: [
      { 
        label: "Bone Density Analysis", 
        image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1200&auto=format&fit=crop", 
        description: "A comprehensive 3D scan provides a detailed map of your bone structure and nerve pathways, ensuring the safest and most optimal foundation for your new tooth."
      },
      { 
        label: "Virtual Surgery", 
        image: "https://images.unsplash.com/photo-1559839734-2b71f1536783?q=80&w=1200&auto=format&fit=crop", 
        description: "We perform your surgery in a digital environment first. This allows us to design a custom surgical guide that ensures micron-accurate placement during the actual procedure."
      },
      { 
        label: "Guided Placement", 
        image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1200&auto=format&fit=crop", 
        description: "The implant is placed with precision through the digital guide. This minimally invasive approach reduces healing time and maximizes post-operative comfort for a seamless experience."
      },
      { 
        label: "Integration Monitoring", 
        image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1200&auto=format&fit=crop", 
        description: "We use scientific resonance analysis to track how the implant is bonding with your natural bone. This ensures the foundation is rock-solid before we place your final crown."
      },
      { 
        label: "The Final Masterpiece", 
        image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=1200&auto=format&fit=crop", 
        description: "A custom-crafted Zirconia crown is hand-finished to match your natural light-reflecting tooth properties, completing your smile with both beauty and strength."
      }
    ],
  },
  'Smile Design': {
    heroImage: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=2070&auto=format&fit=crop',
    overview: "Smile design is where dentistry meets high-fashion artistry. We analyze your facial features to curate a smile that is uniquely and authentically yours.",
    benefits: ["Digital preview", "Facial symmetry analysis", "Hand-crafted porcelain", "Aesthetic transformation"],
    process: [
      { 
        label: "Facial Mapping", 
        image: "https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=1200&auto=format&fit=crop", 
        description: "We use professional studio photography and facial analysis to study how your smile interacts with your unique lip line and facial proportions."
      },
      { 
        label: "Digital Architecture", 
        image: "https://images.unsplash.com/photo-1559839734-2b71f1536783?q=80&w=1200&auto=format&fit=crop", 
        description: "Using Digital Smile Design software, we virtually sculpt your new teeth, allowing you to preview and co-design the final outcome with our team."
      },
      { 
        label: "The Mock-Up", 
        image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=1200&auto=format&fit=crop", 
        description: "We create a temporary 'trial smile' that you can wear in person. This lets you see the transformation in real life and natural light before anything is made permanent."
      },
      { 
        label: "Artisan Crafting", 
        image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1200&auto=format&fit=crop", 
        description: "Master ceramists hand-layer each porcelain veneer. By using multiple layers of translucency, we mimic the natural depth and character of real tooth enamel."
      },
      { 
        label: "Lifelong Bond", 
        image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=1200&auto=format&fit=crop", 
        description: "Under microscopic magnification, each veneer is bonded with extreme precision. This creates a seamless transition that is both durable and incredibly beautiful."
      }
    ],
  },
};

export const DEFAULT_SERVICE_DETAIL: ServiceDetailContent = {
  heroImage: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=2070&auto=format&fit=crop',
  overview: "Advanced dental solutions tailored to your unique clinical needs, delivered with microscopic precision and boutique hospitality.",
  benefits: ["Precision care", "Expert specialists", "World-class technology"],
  process: [
    { label: "Consultation", image: "https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=1200&auto=format&fit=crop", description: "An in-depth conversation about your goals and a comprehensive clinical assessment using the latest digital tools." },
    { label: "Planning", image: "https://images.unsplash.com/photo-1559839734-2b71f1536783?q=80&w=1200&auto=format&fit=crop", description: "A bespoke treatment strategy is created, utilizing 3D simulations to map out the most conservative and effective journey to health." },
    { label: "Execution", image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1200&auto=format&fit=crop", description: "Bespoke clinical treatment delivered under microscopic guidance, ensuring absolute precision and long-term biological success." },
    { label: "Succession", image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1200&auto=format&fit=crop", description: "A detailed monitoring and care plan ensures that your results are stable, healthy, and radiant for many years to come." }
  ],
};


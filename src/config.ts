// ============================================================================
// Configuration File for Happy Planet Website
// ============================================================================
// Edit this file to customize all content on your site.
// Do NOT modify component files - they read from this config.

// Hero Section Configuration
export interface HeroConfig {
  subtitle: string;
  titleLine1: string;
  titleLine2: string;
  tagline: string;
  chocolateText: string;
  ctaText: string;
  heroImage: string;
  leafImages: [string, string];
}

export const heroConfig: HeroConfig = {
  subtitle: "Sustainable Agriculture",
  titleLine1: "HAPPY",
  titleLine2: "PLANET",
  tagline: "Organic Bio Products · Sustainable Growth",
  chocolateText: "100% Eco-Friendly Bio Solutions",
  ctaText: "Explore Products",
  heroImage: "images/hero_farm.jpg",
  leafImages: ["images/leaf_1.png", "images/leaf_2.png"],
};

// Story Section Configuration
export interface StoryStatConfig {
  value: string;
  label: string;
}

export interface StoryConfig {
  label: string;
  heading: string[];
  headingAccent: string;
  paragraphs: string[];
  stats: StoryStatConfig[];
  storyImage: string;
}

export const storyConfig: StoryConfig = {
  label: "Our Mission",
  heading: ["Growing a"],
  headingAccent: "Greener Future",
  paragraphs: [
    "Happy Planet is the production wing of the Choma Alcohol & Drugs Rehabilitation Organization (CADRO), who's motto is; From addiction to production.",
    "We produce a great alternative to synthetic fertilizer in Biochar and are helping in the mitigation of deforestation by producing and training charcoal burners how to produce sustainable charcoal briquettes.",
    "Our goal is to create employment for members of our support group while saving the environment and training small holder farmers in regenerative agriculture with biochar, forestry management, agroforestry and entrepreneurship.",
    "Our philosophy is; feed the soil and the soil will feed the plant. We are a dedicated team led by former Missionary and Social work Jenny Featherstone who has lived in Zambia for over 16 years.",
    "Happy Planet; Farming how nature intended."
  ],
  stats: [
    { value: "100%", label: "Organic Ingredients" },
    { value: "50K+", label: "Farmers Served" },
    { value: "30%", label: "Yield Increase" },
    { value: "0%", label: "Harmful Chemicals" }
  ],
  storyImage: "images/biochar_bags.png",
};

// Product Section Configuration
export interface ProductConfig {
  label: string;
  heading: string[];
  headingAccent: string;
  productTitle: string;
  description: string;
  features: string[];
  price: string;
  priceLabel: string;
  specs: string;
  specsLabel: string;
  ctaPrimary: string;
  ctaSecondary: string;
  productImage: string;
}

export const productConfig: ProductConfig = {
  label: "Product Showcase",
  heading: ["Premium"],
  headingAccent: "Activated Charcoal",
  productTitle: "Activated Charcoal",
  description: "Great for Livestock feed. Trialled by ZARI, resulting in + 4% Weight Gain and happier animals.",
  features: [
    "Great for Livestock feed",
    "+ 4% Weight Gain",
    "Trialled by ZARI",
    "Happier Animals"
  ],
  price: "K30",
  priceLabel: "Price",
  specs: "2kg",
  specsLabel: "Weight",
  ctaPrimary: "Buy Now",
  ctaSecondary: "",
  productImage: "images/charcoal_bricks.png",
};

// Explore Section Configuration
export interface HotspotConfig {
  id: string;
  x: number;
  y: number;
  title: string;
  description: string;
  iconType: "bird" | "pawprint" | "treepine" | "flower";
  image: string;
}

export interface ExploreConfig {
  label: string;
  heading: string[];
  headingAccent: string;
  description: string;
  hint: string;
  exploreImage: string;
  hotspots: HotspotConfig[];
}

export const exploreConfig: ExploreConfig = {
  label: "Interactive Experience",
  heading: ["Explore"],
  headingAccent: "Nature",
  description: "Discover how our bio products work in harmony with nature to create thriving, sustainable farms. Click on the hotspots to learn more about each element of the ecosystem.",
  hint: "Click the spots to explore more",
  exploreImage: "images/charcoal_pyramid.png",
  hotspots: [
    {
      id: "roots",
      x: 25,
      y: 65,
      title: "Strong Root Systems",
      description: "Our bio fertilizers promote deep, healthy root development that helps plants access more nutrients and water, resulting in stronger, more resilient crops.",
      iconType: "treepine",
      image: "images/hotspot_roots.png"
    },
    {
      id: "soil",
      x: 50,
      y: 75,
      title: "Rich Living Soil",
      description: "Beneficial microbes and earthworms thrive in soil treated with our organic solutions, creating a living ecosystem that naturally nourishes your plants.",
      iconType: "pawprint",
      image: "images/hotspot_soil.png"
    },
    {
      id: "growth",
      x: 70,
      y: 45,
      title: "Vibrant Plant Growth",
      description: "Natural growth enhancers stimulate healthy leaf development and photosynthesis, leading to lush, green plants with higher yields.",
      iconType: "flower",
      image: "images/hotspot_plant.png"
    },
    {
      id: "harvest",
      x: 85,
      y: 60,
      title: "Bountiful Harvests",
      description: "The result of healthy soil and natural care: abundant, nutritious crops that are better for both people and the planet.",
      iconType: "bird",
      image: "images/hotspot_harvest.png"
    }
  ],
};

// Tasting Section Configuration
export interface TastingCardConfig {
  iconType: "eye" | "wind" | "sparkles";
  title: string;
  description: string;
  notes: string[];
}

export interface FlavorBarConfig {
  label: string;
  value: number;
  color: string;
}

export interface TastingConfig {
  label: string;
  heading: string[];
  headingAccent: string;
  description: string;
  tastingCards: TastingCardConfig[];
  flavorWheel: {
    title: string;
    description: string;
    tags: string[];
    bars: FlavorBarConfig[];
  };
}

export const tastingConfig: TastingConfig = {
  label: "Benefits Guide",
  heading: ["Product"],
  headingAccent: "Benefits",
  description: "Discover the advantages of using Happy Planet's organic bio products for your farming and gardening needs.",
  tastingCards: [
    {
      iconType: "eye",
      title: "Visible Results",
      description: "See the difference in just weeks with healthier, greener plants and stronger root systems.",
      notes: ["Greener Leaves", "Stronger Stems", "Better Flowering"]
    },
    {
      iconType: "wind",
      title: "Environmental Impact",
      description: "Our products protect the ecosystem by eliminating harmful chemicals and promoting biodiversity.",
      notes: ["Zero Chemical Runoff", "Soil Preservation", "Water Conservation"]
    },
    {
      iconType: "sparkles",
      title: "Long-term Health",
      description: "Build sustainable soil fertility that improves with each season for lasting agricultural success.",
      notes: ["Improved Soil Structure", "Natural Pest Resistance", "Sustainable Yields"]
    }
  ],
  flavorWheel: {
    title: "Nutrient Analysis",
    description: "Our bio products are rich in essential nutrients that plants need for optimal growth.",
    tags: ["Nitrogen", "Phosphorus", "Potassium", "Calcium", "Magnesium", "Microbes"],
    bars: [
      { label: "Organic Matter", value: 95, color: "#2D5A27" },
      { label: "Microbial Activity", value: 90, color: "#3D7A37" },
      { label: "Nutrient Retention", value: 88, color: "#4D9A47" },
      { label: "Water Holding", value: 85, color: "#5DBA57" }
    ]
  },
};

// Footer Section Configuration
export interface SocialLinkConfig {
  platform: "instagram" | "facebook" | "twitter";
  href: string;
}

export interface NavLinkConfig {
  label: string;
  href: string;
}

export interface PolicyLinkConfig {
  label: string;
  href: string;
}

export interface FooterConfig {
  brandName: string;
  brandTagline: string;
  brandDescription: string;
  socialLinks: SocialLinkConfig[];
  navSectionTitle: string;
  navLinks: NavLinkConfig[];
  contactSectionTitle: string;
  contactAddress: string;
  contactPhone: string;
  contactEmail: string;
  newsletterTitle: string;
  newsletterDescription: string;
  newsletterPlaceholder: string;
  newsletterButton: string;
  copyright: string;
  policyLinks: PolicyLinkConfig[];
}

export const footerConfig: FooterConfig = {
  brandName: "HAPPY PLANET",
  brandTagline: "Healthy Soil, Happy Planet",
  brandDescription: "Your trusted partner for sustainable agriculture. We provide eco-friendly bio products that help farmers grow stronger crops while protecting the environment.",
  socialLinks: [
    { platform: "instagram", href: "#" },
    { platform: "facebook", href: "#" },
    { platform: "twitter", href: "#" }
  ],
  navSectionTitle: "Quick Links",
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Training", href: "/training" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" }
  ],
  contactSectionTitle: "Contact Us",
  contactAddress: "Choma\nSouthern Province\nZambia",
  contactPhone: "0772411885 / +260 777530772",
  contactEmail: "happyplanetzam@gmail.com",
  newsletterTitle: "Stay Updated",
  newsletterDescription: "Subscribe to our newsletter for farming tips, product updates, and exclusive offers.",
  newsletterPlaceholder: "Enter your email",
  newsletterButton: "Subscribe",
  copyright: "© 2026 Happy Planet. All rights reserved.",
  policyLinks: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" }
  ],
};

// Training Section Configuration
export interface TrainingProgramConfig {
  iconType: string;
  title: string;
  description: string;
  duration: string;
}

export interface TrainingConfig {
  label: string;
  heading: string[];
  headingAccent: string;
  description: string;
  programs: TrainingProgramConfig[];
  featuresTitle: string;
  featuresDescription: string;
  features: string[];
  ctaTitle: string;
  ctaDescription: string;
  ctaButton: string;
}

export const trainingConfig: TrainingConfig = {
  label: "Our Services",
  heading: ["Training &"],
  headingAccent: "Education",
  description: "It is a 3 day training in Climate Change, Sustainability, Enterprise and Smart Action against deforestation and soil degradation.",
  programs: [
    {
      iconType: "bookopen",
      title: "Climate Change & Sustainability",
      description: "Learn the effects of climate change and smart action against deforestation and soil degradation.",
      duration: "Day 1"
    },
    {
      iconType: "sprout",
      title: "Biochar & Briquettes",
      description: "Learn how to produce biochar and sustainable charcoal briquettes, and how to use these products effectively.",
      duration: "Day 2"
    },
    {
      iconType: "award",
      title: "Enterprise & Sales",
      description: "Learn how to sell these sustainable products for income and build your own enterprise.",
      duration: "Day 3"
    },
    {
      iconType: "users",
      title: "Group Training",
      description: "We train 30 people for K4,500. Perfect for communities and agricultural cooperatives.",
      duration: "Ongoing"
    }
  ],
  featuresTitle: "Current Projects",
  featuresDescription: "We are currently working with Self Help Africa on the PRESERVE 2 Project in the Kafue basin.",
  features: [
    "Working with Self Help Africa",
    "Part of the PRESERVE 2 Project in the Kafue basin",
    "Training 4,500/day smallholder farmers",
    "Practical hands-on experience",
    "Sustainable agriculture focus",
    "Income generation skills"
  ],
  ctaTitle: "Get Involved",
  ctaDescription: "Ready to join our training or learn more? For more information call us on 0772411885.",
  ctaButton: "Call 0772411885"
};

// Site Metadata
export interface SiteConfig {
  title: string;
  description: string;
  language: string;
  logo: string;
  logoScale: string; // Add scale here
  logoOffsetX: string; // Horizontal movement (e.g. "10px", "-5%", etc)
  logoOffsetY: string; // Vertical movement (e.g. "10px", "-5%", etc)
}

export const siteConfig: SiteConfig = {
  title: "Happy Planet - Organic Bio Products for Sustainable Agriculture",
  description: "Happy Planet is a trusted distributor of high-quality bio products designed to promote healthy, sustainable plant growth. We provide eco-friendly fertilizers, soil enhancers, and natural growth boosters.",
  language: "en",
  logo: "images/logo.jpg",
  logoScale: "4.0", // User can change this scale (e.g. "1.0", "1.5", "2.0")
  logoOffsetX: "3px", // Try changing this to "-10px" to move left, or "10px" to move right
  logoOffsetY: "0px", // Try changing this to "-10px" to move up, or "10px" to move down
};

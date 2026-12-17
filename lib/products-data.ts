/**
 * Researched product content, keyed by ASIN. The Google Sheet supplies the
 * Amazon link + the owner's affiliate link per row; this file supplies the
 * editorial content (researched from manufacturer / listing specs — no
 * invented prices, ratings or reviews). Product images stay empty until
 * Amazon-approved SiteStripe image URLs are provided; drop them into
 * `images` here and they appear everywhere automatically.
 */
export interface ResearchedProduct {
  slug: string; title: string; category: string; subcategory: string;
  brand: string; shortDescription: string; longDescription: string;
  pros: string[]; cons: string[];
  specs: { key: string; value: string }[];
  images: string[]; variantName: string;
  comparisonGroup: string; guideSlug: string; featured: boolean;
}

const owalaSpecs = (color: string, model: string) => [
  { key: "Capacity", value: "24 fl oz (710 ml)" },
  { key: "Color (this link)", value: color },
  { key: "Material", value: "Triple-layer vacuum-insulated stainless steel" },
  { key: "Cold retention", value: "Up to 24 hours (manufacturer)" },
  { key: "Lid", value: "FreeSip spout — sip upright via built-in straw or tilt to swig; push-button lid with carry-loop lock" },
  { key: "Dimensions", value: "10.68 in H × 3.12 in diameter" },
  { key: "Care", value: "Hand-wash cup recommended; lid top-rack dishwasher safe" },
  { key: "Safety", value: "BPA, lead and phthalate-free; not for hot, carbonated or perishable liquids" },
  { key: "Sizes in range", value: "24 oz, 32 oz and 40 oz (many colors on Amazon)" },
  { key: "Model", value: model },
];
const owalaPros = [
  "Two ways to drink from one lid — straw sip or tilt-back swig",
  "Push-button lid keeps the spout covered and clean; loop doubles as a lock",
  "Insulated stainless steel keeps water cold up to 24 hours",
  "Wide opening fits ice and makes cleaning easier",
];
const owalaCons = [
  "Cold water only — not for hot, carbonated or perishable drinks",
  "Cup is best hand-washed to protect the finish",
  "Wider than some car cup holders — check yours first",
];

export const RESEARCHED: Record<string, ResearchedProduct> = {
  B01J8DLGU2: {
    slug: "astroai-digital-tire-pressure-gauge-150-psi",
    title: "AstroAI Digital Tire Pressure Gauge 150 PSI",
    category: "Automotive", subcategory: "Tire Care", brand: "AstroAI",
    shortDescription: "Backlit digital gauge with lighted nozzle — accurate readings in 0.1 PSI increments, day or night.",
    longDescription:
      "A compact glove-box essential for cars, trucks, motorcycles and bicycles with Schrader valves. The backlit LCD and illuminated nozzle make it easy to find the valve stem and read the pressure in dim light, and the nozzle seals quickly for a reading in 0.1 increments.\n\nOne button turns it on, switches between PSI, bar, kPa and kgf/cm², and it shuts off automatically after about 30 seconds to save the included batteries. Keeping tires at the right pressure reduces uneven wear and helps them last longer — this makes the monthly check a 30-second job.",
    pros: [
      "Calibrated accuracy of ±1 PSI, readings in 0.1 increments",
      "Backlit LCD plus lighted nozzle for night-time checks",
      "Four units: PSI, bar, kPa, kgf/cm²",
      "Non-slip ergonomic grip; compact enough for a glove box",
      "Batteries included, auto shut-off saves power",
    ],
    cons: [
      "Schrader valves only — not compatible with Presta stems",
      "Measures pressure only; it does not inflate tires",
      "Uses replaceable button-cell batteries (LR44)",
    ],
    specs: [
      { key: "Range", value: "0–150 PSI / 0–10 bar / 0–1000 kPa / 0–10 kgf/cm²" },
      { key: "Accuracy", value: "±1 PSI (factory calibrated, ANSI B40.7)" },
      { key: "Display", value: "Backlit LCD, lighted nozzle" },
      { key: "Valve type", value: "Schrader (not Presta)" },
      { key: "Power", value: "3 × LR44 batteries (included), auto-off ~30 s" },
      { key: "Material", value: "ABS plastic, non-slip grip" },
      { key: "Size / weight", value: "About 5.3 × 2.2 × 1.1 in, ~2.4 oz" },
      { key: "Color (this link)", value: "Silver, 1 pack" },
      { key: "Warranty", value: "1 year (manufacturer)" },
    ],
    images: [], variantName: "Silver · 1 Pack",
    comparisonGroup: "", guideSlug: "car-essentials-guide", featured: true,
  },
  B081T7N948: {
    slug: "pulidiki-car-cleaning-gel-blue",
    title: "PULIDIKI Car Cleaning Gel — Universal Detailing Putty (Blue)",
    category: "Automotive", subcategory: "Interior Detailing", brand: "PULIDIKI",
    shortDescription: "Reusable putty that lifts dust and crumbs from vents, cup holders and console gaps a cloth can't reach.",
    longDescription:
      "A jar of soft, mouldable cleaning gel you press into air vents, cup holders, console panels, door handles and dashboard gaps — the dust sticks to the gel as you pull it back out. No spray, brush or cloth needed.\n\nIt works beyond the car too: keyboards, remotes, calculators and other water-resistant surfaces around home and office. Reuse it until the gel turns dark, then replace it. This link is the blue, lavender-scented jar; other colors, scents and multi-packs are on the same Amazon listing.",
    pros: [
      "Reaches vents, seams and cup holders cloths and vacuums miss",
      "Reusable until the gel turns black — no washing needed",
      "Also cleans keyboards and remotes at home or office",
      "Listed as eco-friendly and non-toxic, light lavender scent",
    ],
    cons: [
      "Water-resistant surfaces only — it can stick to others",
      "Not for phone or computer screens, or carpets",
      "Consumable: once it darkens, it must be replaced",
      "Keep away from children; store in a cool place",
    ],
    specs: [
      { key: "Size", value: "5.6 oz jar (250 cc), pack of 1" },
      { key: "Color / scent (this link)", value: "Blue · Lavender" },
      { key: "Use on", value: "Air vents, steering wheel, console, cup holders, door handles, dashboard, keyboards" },
      { key: "Reusable", value: "Yes — until gel turns black; do not wash with water" },
      { key: "Dimensions", value: "2.36 × 2.36 × 2.68 in" },
      { key: "Other options", value: "Orange, purple, yellow, pink; 2-packs and 4-packs on Amazon" },
    ],
    images: [], variantName: "Blue · Lavender · 1 Jar",
    comparisonGroup: "", guideSlug: "car-essentials-guide", featured: true,
  },
  B0FJN3BTPV: {
    slug: "owala-freesip-24oz-black-cherry",
    title: "Owala FreeSip Insulated Stainless Steel Bottle 24 oz — Black Cherry",
    category: "Drinkware", subcategory: "Water Bottles", brand: "Owala",
    shortDescription: "Sip through the straw or tilt to swig — one clever lid, cold water for up to 24 hours.",
    longDescription:
      "The bottle built around its lid: Owala's patented FreeSip spout lets you sip upright through the built-in straw or tilt back and swig from the wide spout opening. A push-button cover keeps the spout clean, and the carry loop doubles as a lock so it won't pop open in a bag.\n\nTriple-layer vacuum-insulated stainless steel keeps water cold for up to 24 hours. This link is the 24 oz in Black Cherry; the range also comes in 32 oz and 40 oz in many colors. Note it is a cold-water bottle — Owala says not to use it with hot, carbonated or perishable liquids.",
    pros: owalaPros, cons: owalaCons,
    specs: owalaSpecs("Black Cherry", "C08796"),
    images: [], variantName: "24 oz · Black Cherry",
    comparisonGroup: "insulated-bottles-and-tumblers",
    guideSlug: "insulated-bottle-guide", featured: true,
  },
  B0CP9YB3Q4: {
    slug: "stanley-quencher-h2o-flowstate-30oz-rose-quartz",
    title: "STANLEY Quencher H2.0 FlowState Tumbler 30 oz — Rose Quartz 2.0",
    category: "Drinkware", subcategory: "Tumblers", brand: "STANLEY",
    shortDescription: "The handled tumbler with a 3-position FlowState lid — cold 9 hours, iced up to 40.",
    longDescription:
      "Stanley's Quencher H2.0 pairs a comfort-grip handle and cup-holder-friendly narrow base with double-wall vacuum insulation: drinks stay cold for 9 hours, iced for up to 40, and hot for about 5. The FlowState lid rotates between a splash-resistant straw opening, a drink opening, and a full-cover position.\n\nThe body is 90% recycled 18/8 stainless steel, BPA-free and dishwasher safe. This link is the 30 oz in Rose Quartz 2.0; the Quencher range also comes in 14, 20, 40 and 64 oz in many colors. The lid resists splashes but is not fully leakproof, so keep it upright in a bag.",
    pros: [
      "Comfort-grip handle and narrow base that fits most cup holders",
      "FlowState 3-position lid: straw, drink opening, full cover",
      "Cold 9 hours, iced up to 40 hours, hot about 5 hours",
      "90% recycled stainless steel, dishwasher safe",
      "Reusable straw included",
    ],
    cons: [
      "Splash-resistant, not fully leakproof — keep upright",
      "Tall with the straw in; check bag and shelf height",
      "Heavier than a plastic bottle when full (30 oz of water adds up)",
    ],
    specs: [
      { key: "Capacity", value: "30 fl oz (0.89 L)" },
      { key: "Color (this link)", value: "Rose Quartz 2.0" },
      { key: "Material", value: "90% recycled 18/8 stainless steel, BPA-free" },
      { key: "Insulation", value: "Double-wall vacuum — cold 9 h, iced 40 h, hot 5 h" },
      { key: "Lid", value: "FlowState screw-on 3-position lid + reusable straw" },
      { key: "Base", value: "3.15 in diameter, fits most car cup holders" },
      { key: "Care", value: "Dishwasher safe" },
      { key: "Sizes in range", value: "14, 20, 30, 40 and 64 oz (many colors on Amazon)" },
      { key: "Warranty", value: "Stanley lifetime warranty (manufacturer)" },
    ],
    images: [], variantName: "30 oz · Rose Quartz 2.0",
    comparisonGroup: "insulated-bottles-and-tumblers",
    guideSlug: "insulated-bottle-guide", featured: true,
  },
  B0BZYCJK89: {
    slug: "owala-freesip-24oz-denim",
    title: "Owala FreeSip Insulated Stainless Steel Bottle 24 oz — Denim",
    category: "Drinkware", subcategory: "Water Bottles", brand: "Owala",
    shortDescription: "The FreeSip two-way lid in blue-teal Denim — straw sip or swig, cold up to 24 hours.",
    longDescription:
      "Same FreeSip idea, different colorway: sip upright through the built-in straw or tilt back to swig from the spout, with a push-button lid that keeps the spout covered and a carry loop that locks it shut.\n\nTriple-layer vacuum-insulated stainless steel keeps water cold for up to 24 hours, and the wide mouth takes ice easily. This link is the 24 oz in Denim (blue/teal); 32 oz and 40 oz sizes and many other colors are on Amazon. Cold water only — not for hot, carbonated or perishable liquids.",
    pros: owalaPros, cons: owalaCons,
    specs: owalaSpecs("Denim (blue/teal)", "C06060"),
    images: [], variantName: "24 oz · Denim",
    comparisonGroup: "insulated-bottles-and-tumblers",
    guideSlug: "insulated-bottle-guide", featured: true,
  },
};

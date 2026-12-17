/**
 * Researched product content, keyed by ASIN. The Google Sheet supplies the
 * Amazon link + the owner's affiliate link per row; this file supplies the
 * editorial content (researched from manufacturer / listing specs — no
 * invented prices, ratings or reviews). Product images stay empty until a real image URL is provided via the
 * sheet Image Code column; until then `art` picks a premium illustrated
 * placeholder (components/ProductArt.tsx), never a fake photo.
 */
export type ArtVariant =
  | "tire-gauge" | "cleaning-gel" | "bottle-black-cherry"
  | "tumbler-rose-quartz" | "bottle-denim" | "jump-starter" | "generic";

export interface ResearchedProduct {
  slug: string; title: string; category: string; subcategory: string;
  brand: string; shortDescription: string; longDescription: string;
  pros: string[]; cons: string[];
  specs: { key: string; value: string }[];
  images: string[]; variantName: string; art: ArtVariant;
  comparisonGroup: string; guideSlug: string; featured: boolean;
  /** Owner-supplied affiliate link: product shows even without a sheet row;
   *  a later sheet row for the same ASIN wins (affiliate + image). */
  affiliateUrl?: string;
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
    images: [], variantName: "Silver · 1 Pack", art: "tire-gauge",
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
    images: [], variantName: "Blue · Lavender · 1 Jar", art: "cleaning-gel",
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
    images: [], variantName: "24 oz · Black Cherry", art: "bottle-black-cherry",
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
    images: [], variantName: "30 oz · Rose Quartz 2.0", art: "tumbler-rose-quartz",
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
    images: [], variantName: "24 oz · Denim", art: "bottle-denim",
    comparisonGroup: "insulated-bottles-and-tumblers",
    guideSlug: "insulated-bottle-guide", featured: true,
  },

  B015TKUPIC: {
    slug: "noco-boost-gb40-1000a-jump-starter",
    title: "NOCO Boost GB40 12V 1000A UltraSafe Portable Lithium Jump Starter",
    category: "Automotive", subcategory: "Jump Starters", brand: "NOCO",
    shortDescription: "1000A lithium jump starter for gas engines up to 6.0L and diesel up to 3.0L — spark-proof, with USB power bank and LED flashlight.",
    longDescription:
      "A compact lithium jump starter rated at 1,000 peak amps for 12V lead-acid batteries: NOCO rates it for gasoline engines up to 6.0 liters and diesel engines up to 3.0 liters, with up to 20 jump starts on a single charge. It suits cars, trucks, SUVs, motorcycles, boats, ATVs and more.\n\nUltraSafe technology makes the clamps spark-proof with reverse-polarity protection, so connecting them the wrong way round does not cause a spark. Beyond jump starting, it doubles as a USB power bank for phones and tablets and has a 100-lumen LED flashlight with seven modes including SOS and emergency strobe. The IP65 rubberized enclosure shrugs off dust and water, and it recharges over USB in about 3 hours at 2.1A — worth topping up every few months so it is ready when you need it.",
    pros: [
      "1,000 peak amps — up to 20 jump starts per charge (manufacturer)",
      "Spark-proof clamps with reverse-polarity protection",
      "Doubles as a USB power bank and 100-lumen LED flashlight (7 modes, SOS)",
      "IP65 water-resistant, rubberized enclosure; compact glove-box size",
      "Recharges in about 3 hours from a 2.1A USB source",
    ],
    cons: [
      "12V lead-acid systems only; check your engine size against the 6.0L gas / 3.0L diesel rating",
      "Needs periodic recharging in storage to stay ready",
      "Larger engines or fully dead batteries may need a bigger model (GB70/GB150 range)",
      "Jump-start count varies with engine, battery condition and temperature",
    ],
    specs: [
      { key: "Peak current", value: "1,000 amps (manufacturer rating)" },
      { key: "Engine rating", value: "Gas up to 6.0L, diesel up to 3.0L, 12V lead-acid" },
      { key: "Jump starts", value: "Up to 20 per charge (manufacturer)" },
      { key: "Internal battery", value: "24 Wh lithium-ion" },
      { key: "Safety", value: "UltraSafe spark-proof, reverse-polarity protection" },
      { key: "USB", value: "5V 2.1A output (power bank); recharges via USB in ~3 h at 2.1A" },
      { key: "Flashlight", value: "100 lumens, 7 modes incl. SOS and emergency strobe" },
      { key: "Enclosure", value: "IP65, rubberized over-molded case" },
      { key: "Size / weight", value: "7.72 × 3.16 × 1.71 in, 2.45 lb (manufacturer)" },
      { key: "Warranty", value: "1 year (manufacturer)" },
      { key: "Other options", value: "GB20 (500A), GB70 (2000A), GB150 (3000A) in the Boost range on Amazon" },
    ],
    images: [], variantName: "GB40 · 1000A", art: "jump-starter",
    comparisonGroup: "", guideSlug: "car-essentials-guide", featured: true,
    affiliateUrl: "https://www.amazon.com/NOCO-GB40-UltraSafe-Lithium-Starter/dp/B015TKUPIC?psc=1&linkCode=ll2&tag=jnaffiliate64-20&linkId=cfe3859355a35f31c731d6e120a16753&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl",
  },
};

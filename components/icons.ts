import {
  Armchair, Baby, Briefcase, Car, Coffee, Cpu, CupSoda, Dumbbell, Gem, Leaf, PawPrint,
  Plane, Shirt, Sparkles, Tent, UtensilsCrossed, type LucideIcon,
} from "lucide-react";

/** One Lucide icon per category, consistent size/stroke everywhere. */
const MAP: [RegExp, LucideIcon][] = [
  [/auto|car|tire|vehicle/i, Car],
  [/drinkware|bottle|tumbler/i, CupSoda],
  [/coffee|mug/i, Coffee],
  [/beauty|skin|hair|wellness|makeup/i, Sparkles],
  [/tech|gadget|audio|electronic|smart/i, Cpu],
  [/kitchen|cooking|dining|food/i, UtensilsCrossed],
  [/fitness|health|sport|gym/i, Dumbbell],
  [/pet|dog|cat/i, PawPrint],
  [/baby|kid|child/i, Baby],
  [/fashion|cloth|style|wear/i, Shirt],
  [/garden|plant/i, Leaf],
  [/office|work|desk/i, Briefcase],
  [/travel|luggage/i, Plane],
  [/outdoor|camp|hike/i, Tent],
  [/home|living|decor|furniture/i, Armchair],
];
export const categoryIcon = (name: string): LucideIcon =>
  MAP.find(([re]) => re.test(name))?.[1] ?? Gem;

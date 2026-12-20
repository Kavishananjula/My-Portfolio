import {
  UtensilsCrossed,
  Leaf,
  Plane,
  Sparkles,
  Package,
  Smartphone,
  type LucideIcon,
} from 'lucide-react';

export const APP_ICON_MAP: Record<string, LucideIcon> = {
  utensils: UtensilsCrossed,
  leaf: Leaf,
  plane: Plane,
  sparkles: Sparkles,
  package: Package,
  smartphone: Smartphone,
};

export function getAppIcon(key?: string): LucideIcon | undefined {
  if (!key) return undefined;
  return APP_ICON_MAP[key] ?? Smartphone;
}
import {
  Activity,
  BedDouble,
  Briefcase,
  Building2,
  Cpu,
  Factory,
  GraduationCap,
  Hammer,
  HeartPulse,
  PenTool,
  Server,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Store,
  Truck,
  UtensilsCrossed,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Activity,
  BedDouble,
  Briefcase,
  Building2,
  Cpu,
  Factory,
  GraduationCap,
  Hammer,
  HeartPulse,
  PenTool,
  Server,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Store,
  Truck,
  UtensilsCrossed,
};

export function getIndustryIcon(name: string): LucideIcon {
  return iconMap[name] ?? Activity;
}

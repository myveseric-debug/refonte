import { Laptop, Smartphone, ArrowRightLeft, type LucideIcon } from 'lucide-react';

export interface DistanceNav {
  id: string;
  title: string;
  icon: LucideIcon;
  path: string;
}

export const DISTANCE_NAV = [
  { id: 'web', title: "Web Banking", icon: Laptop, path: "/web-banking" },
  { id: 'mobile', title: "Mobile Banking", icon: Smartphone, path: "/mobile-banking" },
  { id: 'transferts', title: "Paiements & Transferts", icon: ArrowRightLeft, path: "/transferts" },
];
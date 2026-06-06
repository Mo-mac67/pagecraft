import {
  Star, Zap, Shield, Rocket, Heart, Check, Sparkles, Wrench, Palette, Code,
  Globe, Smartphone, Cloud, Lock, Search, BarChart, Users, Clock, Mail, Phone,
  MapPin, Award, ThumbsUp, Gift, Leaf, Camera, Coffee, ShoppingBag, Truck,
  Headphones, type LucideIcon,
} from 'lucide-react';

export const ICON_MAP: Record<string, LucideIcon> = {
  star: Star, zap: Zap, shield: Shield, rocket: Rocket, heart: Heart, check: Check,
  sparkles: Sparkles, wrench: Wrench, palette: Palette, code: Code, globe: Globe,
  smartphone: Smartphone, cloud: Cloud, lock: Lock, search: Search, chart: BarChart,
  users: Users, clock: Clock, mail: Mail, phone: Phone, map: MapPin, award: Award,
  thumbsup: ThumbsUp, gift: Gift, leaf: Leaf, camera: Camera, coffee: Coffee,
  shopping: ShoppingBag, truck: Truck, headphones: Headphones,
};

export const ICON_NAMES = Object.keys(ICON_MAP);

export function Icon({ name, className }: { name?: string; className?: string }) {
  const Cmp = (name && ICON_MAP[name]) || Sparkles;
  return <Cmp className={className} aria-hidden />;
}

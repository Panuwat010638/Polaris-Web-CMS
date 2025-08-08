import { CollectionSlug, GlobalSlug } from 'payload'
import {
  BookCopy,

  Image,

  LucideProps,

  PanelTopClose,
Box,
  LaptopMinimal ,
  PanelTopOpen,
  BicepsFlexed ,
  BriefcaseBusiness,
  Cpu ,
  Building,
  Trees ,
  Palette ,
  ShoppingCart,
  Home,
  Phone ,
  Newspaper,
  Receipt,
  User,
  Puzzle,
  ListOrdered,
  Group,
  Crown,
  Contact,
  BookMarked ,
 Flower ,
} from 'lucide-react'
import { ExoticComponent } from 'react'

export const navIconMap: Partial<
  Record<CollectionSlug | GlobalSlug, ExoticComponent<LucideProps>>
> = {
  // Globals
  header: PanelTopClose,
  footer: PanelTopOpen,
  contact: Phone,
  homePage: Home,
  AboutPage: BookMarked,
  ServicePage: Box,
  faq: Newspaper,
  social: Group,
  cta: Puzzle,
  Ga4: ListOrdered,
  Gtag: Crown,
  
  // Collections
  media: Image,
  users: User,
  service: Box,
}

export const getNavIcon = (slug: string) =>
  Object.hasOwn(navIconMap, slug) ? navIconMap[slug as CollectionSlug | GlobalSlug] : undefined

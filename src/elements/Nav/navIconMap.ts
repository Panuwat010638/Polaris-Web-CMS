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
  colors:Palette ,
  contact: Phone,
  treetype:Flower ,
  EventPage: Newspaper,
  homePage: Home,
  ProductPage:Box,
  productsformat:Trees ,
  "loyalty-rewards":Crown ,
  // Collections
  media: Image,
  products:Box,
  users: User,
  events: Newspaper,
  coupons:Puzzle,
  customers:Contact,
  "user-carts":ShoppingCart,
  orders:ListOrdered,
  categories:Group,
  AboutPage:BookMarked ,
}

export const getNavIcon = (slug: string) =>
  Object.hasOwn(navIconMap, slug) ? navIconMap[slug as CollectionSlug | GlobalSlug] : undefined

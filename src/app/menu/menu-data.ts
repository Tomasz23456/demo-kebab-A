import { UtensilsCrossed, CircleDot, Box, Utensils, Coffee, Package, Salad, LucideIcon } from "lucide-react"

export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: string
  image: string
}

export interface MenuCategory {
  id: string
  name: string
  description: string
  href: string
  icon: LucideIcon
  items: MenuItem[]
}

export const menuCategories: MenuCategory[] = [
  {
    id: "kebab",
    name: "Kebab",
    description: "Tradycyjne kebaby w bułce i na talerzu",
    href: "/menu/kebab",
    icon: UtensilsCrossed,
    items: [
      { id: "kebab-1", name: "Kebab w bułce", description: "Świeża bułka z mięsem, warzywami i sosem", price: 18, category: "kebab", image: "/images/kebab-w-bulce.png" },
      { id: "kebab-2", name: "Kebab na talerzu", description: "Mięso z frytkami, surówką i sosem", price: 24, category: "kebab", image: "/images/kebab-na-talerzu.png" },
      { id: "kebab-3", name: "Duży kebab w bułce", description: "Większa porcja mięsa i dodatków", price: 22, category: "kebab", image: "/images/kebab-w-bulce-wiekszy.png" },
      { id: "kebab-4", name: "Kebab wegetariański", description: "Z falafelem, świeżymi warzywami i sosem", price: 19, category: "kebab", image: "/images/vegetarian-kebab.jpg" },
    ],
  },
  {
    id: "tortilla",
    name: "Tortilla",
    description: "Wrapy z świeżymi warzywami i mięsem",
    href: "/menu/tortilla",
    icon: CircleDot,
    items: [
      { id: "tortilla-1", name: "Tortilla Classic", description: "Wrap z kurczakiem, świeżymi warzywami i sosem czosnkowym", price: 16, category: "tortilla", image: "/images/tortilla-wrap.jpg" },
      { id: "tortilla-2", name: "Tortilla Wołowa", description: "Z wołowiną, rukolą, pomidorami i sosem chili", price: 19, category: "tortilla", image: "/images/tortilla1.png" },
      { id: "tortilla-3", name: "Tortilla Vege", description: "Wegetariańska z grillowanymi warzywami i hummusem", price: 15, category: "tortilla", image: "/images/tortilla2.png" },
      { id: "tortilla-4", name: "Tortilla XL", description: "Duża porcja z podwójnym mięsem i dodatkami", price: 22, category: "tortilla", image: "/images/tortilla3.png" },
    ],
  },
  {
    id: "box",
    name: "Box",
    description: "Pełnowartościowe zestawy w pudełku",
    href: "/menu/box",
    icon: Box,
    items: [
      { id: "box-1", name: "Box Kebab", description: "Mięso kebab z frytkami, surówką i sosem w pudełku", price: 25, category: "box", image: "/images/box1.png" },
      { id: "box-2", name: "Box Kurczak", description: "Grillowany kurczak z ryżem, warzywami i sosem", price: 23, category: "box", image: "/images/box2.png" },
      { id: "box-3", name: "Box Mix", description: "Kebab i kurczak z frytkami i podwójną surówką", price: 28, category: "box", image: "/images/box3.png" },
      { id: "box-4", name: "Box Vege", description: "Falafel z hummusem, grillowanymi warzywami i sałatką", price: 22, category: "box", image: "/images/box4.png" },
    ],
  },
  {
    id: "salatki",
    name: "Sałatki",
    description: "Świeże sałatki z najlepszych składników",
    href: "/menu/salatki",
    icon: Salad,
    items: [
      { id: "salatka-1", name: "Sałatka z kurczakiem", description: "Świeża sałata, grillowany kurczak, pomidory, ogórki", price: 20, category: "salatki", image: "/images/chicken-salad.jpg" },
      { id: "salatka-2", name: "Sałatka kebab", description: "Mięso kebab, sałata, pomidory, cebula, sos", price: 22, category: "salatki", image: "/images/chicken-box.jpg" },
      { id: "salatka-3", name: "Sałatka grecka", description: "Feta, oliwki, pomidory, ogórki, cebula", price: 18, category: "salatki", image: "/images/greek-salad.jpg" },
      { id: "salatka-4", name: "Sałatka wegetariańska", description: "Mix sałat, pomidory, ogórki, papryka, sos jogurtowy", price: 16, category: "salatki", image: "/images/chicken-box.jpg" },
    ],
  },
  {
    id: "zestawy",
    name: "Zestawy",
    description: "Kompletne zestawy obiadowe",
    href: "/menu/zestawy",
    icon: Package,
    items: [
      { id: "zestaw-1", name: "Zestaw Solo", description: "Kebab w bułce + frytki + napój", price: 26, category: "zestawy", image: "/images/zestaw1.png" },
      { id: "zestaw-2", name: "Zestaw Duo", description: "2x Kebab w bułce + 2x frytki + 2x napój", price: 48, category: "zestawy", image: "/images/zestaw2.png" },
      { id: "zestaw-3", name: "Zestaw Family", description: "4x Kebab + 4x frytki + 4x napój", price: 88, category: "zestawy", image: "/images/zestaw3.png" },
      { id: "zestaw-4", name: "Zestaw Vege", description: "Kebab wegetariański + sałatka + napój", price: 28, category: "zestawy", image: "/images/zestaw4.png" },
    ],
  },
  {
    id: "napoje",
    name: "Napoje",
    description: "Orzeźwiające napoje",
    href: "/menu/napoje",
    icon: Coffee,
    items: [
      { id: "napoje-1", name: "Cola 0.5L", description: "Orzeźwiająca Coca-Cola", price: 5, category: "napoje", image: "/images/cola-05l.png" },
      { id: "napoje-2", name: "Cola 1L", description: "Duża butelka Coca-Cola", price: 8, category: "napoje", image: "/images/cola-1l.png" },
      { id: "napoje-3", name: "Woda 0.5L", description: "Woda mineralna niegazowana", price: 4, category: "napoje", image: "/images/drinks-bottles.jpg" },
      { id: "napoje-4", name: "Woda 1L", description: "Duża butelka wody mineralnej", price: 6, category: "napoje", image: "/images/drinks-bottles.jpg" },
      { id: "napoje-5", name: "Sok pomarańczowy 0.5L", description: "Świeży sok pomarańczowy", price: 6, category: "napoje", image: "/images/fruit-juice.jpg" },
      { id: "napoje-6", name: "Sok jabłkowy 0.5L", description: "100% sok jabłkowy", price: 6, category: "napoje", image: "/images/sok-jablkowy.png" },
    ],
  },
  {
    id: "dodatki",
    name: "Dodatki",
    description: "Frytki, sosy i inne dodatki",
    href: "/menu/dodatki",
    icon: Utensils,
    items: [
      { id: "dodatki-1", name: "Frytki", description: "Chrupiące frytki ze świeżych ziemniaków", price: 8, category: "dodatki", image: "/images/french-fries.jpg" },
      { id: "dodatki-2", name: "Frytki z serem", description: "Frytki polane roztopionym serem cheddar", price: 12, category: "dodatki", image: "/images/dodatki2.png" },
      { id: "dodatki-3", name: "Sos czosnkowy", description: "Domowy sos czosnkowy (100ml)", price: 3, category: "dodatki", image: "/images/dodatki3.png" },
      { id: "dodatki-4", name: "Sos ostry", description: "Pikantny sos chili (100ml)", price: 3, category: "dodatki", image: "/images/dodatki4.png" },
      { id: "dodatki-5", name: "Sos tzatziki", description: "Tradycyjny sos grecki (100ml)", price: 3, category: "dodatki", image: "/images/dodatki5.png" },
      { id: "dodatki-6", name: "Extra mięso", description: "Dodatkowa porcja mięsa", price: 6, category: "dodatki", image: "/images/kebab-box.jpg" },
    ],
  },
]

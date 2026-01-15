// Plik: src/app/menu/menu-data.ts - OSTATECZNIE POPRAWIONA WERSJA Z KOMPLETNYMI IMPORTAMI

import { 
  Pizza,           // Ikona dla pizzy
  Star,            // Ikona dla pizz premium (i ogólnie "gwiazdka")
  CircleDot,       // Ikona dla wrapów/calzone (jako "okrągły punkt" - uniwersalny)
  Box,             // Ikona dla lunch boxów
  Salad,           // Ikona dla sałatek
  Package,         // Ikona dla zestawów rodzinnych
  Coffee,          // Ikona dla napojów
  Utensils,        // Ikona dla dodatków i sosów
  LucideIcon       // Typ dla ikon
} from "lucide-react" 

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
    id: "pizza", 
    name: "Pizze Klasyczne", 
    description: "Prawdziwie amerykańskie smaki prosto z pieca", 
    href: "/menu/pizza",
    icon: Pizza, 
    items: [
      { id: "pizza-margherita", name: "Margherita", description: "Sos pomidorowy, ser mozzarella, świeża bazylia", price: 32, category: "pizza", image: "https://unsplash.com/photos/round-cooked-pizza-x00CzBt4Dfk" },
      { id: "pizza-pepperoni", name: "Pepperoni", description: "Sos pomidorowy, ser mozzarella, pikantne salami pepperoni", price: 38, category: "pizza", image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=800" },
      { id: "pizza-capricciosa", name: "Capricciosa", description: "Sos pomidorowy, ser mozzarella, szynka, pieczarki, oliwki", price: 39, category: "pizza", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800" },
      { id: "pizza-hawajska", name: "Hawajska", description: "Sos pomidorowy, ser mozzarella, szynka, ananas", price: 36, category: "pizza", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800" },
      { id: "pizza-four-cheese", name: "Cztery Sery", description: "Sos śmietanowy, mozzarella, gorgonzola, parmezan, camembert", price: 42, category: "pizza", image: "https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&q=80&w=800" },
    ],
  },
  {
    id: "premium-pizza", 
    name: "Pizze Premium",
    description: "Wyjątkowe kompozycje smakowe dla wymagających",
    href: "/menu/premium-pizza",
    icon: Star, 
    items: [
      { id: "pizza-meat-lovers", name: "Meat Lovers", description: "Sos pomidorowy, mozzarella, pepperoni, szynka, boczek, wołowina", price: 45, category: "premium-pizza", image: "https://images.unsplash.com/photo-1593504049359-74330189a345?auto=format&fit=crop&q=80&w=800" },
      { id: "pizza-vege-delight", name: "Vege Delight", description: "Sos pomidorowy, mozzarella, świeże warzywa sezonowe, rukola", price: 40, category: "premium-pizza", image: "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&q=80&w=800" },
      { id: "pizza-bbq-chicken", name: "BBQ Chicken", description: "Sos BBQ, mozzarella, kurczak grillowany, czerwona cebula, papryka", price: 43, category: "premium-pizza", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=800" },
    ],
  },
  {
    id: "wrapy-calzone", 
    name: "Wrapy i Calzone", 
    description: "Alternatywne smaki w cieście lub tortilli", 
    href: "/menu/wrapy-calzone",
    icon: CircleDot, 
    items: [
      { id: "wrap-chicken", name: "Wrap z kurczakiem", description: "Tortilla z grillowanym kurczakiem, sałatą, sosem i warzywami", price: 22, category: "wrapy-calzone", image: "https://images.unsplash.com/photo-1626700051175-656fc72eea8a?auto=format&fit=crop&q=80&w=800" },
      { id: "calzone-classic", name: "Calzone Classic", description: "Pieczenie ciasto z farszem z szynki, pieczarek i mozzarelli", price: 35, category: "wrapy-calzone", image: "https://images.unsplash.com/photo-1628113310821-f6c147cc6c5b?auto=format&fit=crop&q=80&w=800" },
      { id: "wrap-vege", name: "Wrap Vege", description: "Tortilla z falafelem, świeżymi warzywami i sosem jogurtowym", price: 20, category: "wrapy-calzone", image: "https://images.unsplash.com/photo-1612891485102-2624a733965a?auto=format&fit=crop&q=80&w=800" },
    ],
  },
  {
    id: "lunch-box", 
    name: "Lunch Boxy", 
    description: "Zestawy obiadowe na szybki lunch", 
    href: "/menu/lunch-box",
    icon: Box, 
    items: [
      { id: "box-pizza-slice", name: "Box z kawałkiem pizzy", description: "Duży kawałek wybranej pizzy + mała sałatka + napój", price: 28, category: "lunch-box", image: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&q=80&w=800" },
      { id: "box-pasta", name: "Box z makaronem", description: "Porcja makaronu (Bolognese/Carbonara) + pieczywo czosnkowe + napój", price: 30, category: "lunch-box", image: "https://images.unsplash.com/photo-1563379091339-03b21ef4a4f8?auto=format&fit=crop&q=80&w=800" },
      { id: "box-burger", name: "Box z burgerem", description: "Burger wołowy + frytki + napój", price: 35, category: "lunch-box", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800" },
    ],
  },
  {
    id: "salatki",
    name: "Sałatki",
    description: "Świeże i lekkie sałatki, idealne do pizzy",
    href: "/menu/salatki",
    icon: Salad, 
    items: [
      { id: "salatka-caesar", name: "Sałatka Caesar", description: "Sałata rzymska, kurczak grillowany, grzanki, sos Caesar, parmezan", price: 25, category: "salatki", image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&q=80&w=800" },
      { id: "salatka-grecka", name: "Sałatka Grecka", description: "Feta, oliwki, pomidory, ogórki, czerwona cebula, dressing vinegret", price: 23, category: "salatki", image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=800" },
      { id: "salatka-caprese", name: "Sałatka Caprese", description: "Plastry mozzarelli, pomidorów, świeża bazylia, oliwa z oliwek", price: 20, category: "salatki", image: "https://images.unsplash.com/photo-1592417817098-8fd3d9ebc4a5?auto=format&fit=crop&q=80&w=800" },
    ],
  },
  {
    id: "zestawy-rodzinne", 
    name: "Zestawy Rodzinne", 
    description: "Większe zestawy, idealne na spotkania", 
    href: "/menu/zestawy-rodzinne",
    icon: Package, 
    items: [
      { id: "zestaw-duo-pizza", name: "Zestaw Duo Pizza", description: "2x Duże Pizze (do wyboru) + 1L napój", price: 75, category: "zestawy-rodzinne", image: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&q=80&w=800" },
      { id: "zestaw-party", name: "Zestaw Party", description: "3x Duże Pizze + 2x 1L napój + 2x sos", price: 110, category: "zestawy-rodzinne", image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&q=80&w=800" },
      { id: "zestaw-kids", name: "Zestaw Kids", description: "Mini pizza, małe frytki, sok, zabawka", price: 30, category: "zestawy-rodzinne", image: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=800" },
    ],
  },
  {
    id: "napoje",
    name: "Napoje",
    description: "Orzeźwiające napoje do Twojej pizzy",
    href: "/menu/napoje",
    icon: Coffee, 
    items: [
      { id: "napoje-cola-05", name: "Coca-Cola 0.5L", description: "Klasyczna Coca-Cola", price: 7, category: "napoje", image: "https://images.unsplash.com/photo-1622483767028-3f66f34a50f8?auto=format&fit=crop&q=80&w=800" },
      { id: "napoje-cola-1", name: "Coca-Cola 1L", description: "Duża butelka Coca-Cola", price: 10, category: "napoje", image: "https://images.unsplash.com/photo-1622483767028-3f66f34a50f8?auto=format&fit=crop&q=80&w=800" },
      { id: "napoje-water", name: "Woda mineralna 0.5L", description: "Niegazowana woda źródlana", price: 5, category: "napoje", image: "https://images.unsplash.com/photo-1548839140-29a748635c6d?auto=format&fit=crop&q=80&w=800" },
      { id: "napoje-lemoniada", name: "Lemoniada domowa", description: "Orzeźwiająca, świeżo wyciskana lemoniada (0.4L)", price: 12, category: "napoje", image: "https://images.unsplash.com/photo-1513558161293-cdaf7659a004?auto=format&fit=crop&q=80&w=800" },
    ],
  },
  {
    id: "dodatki",
    name: "Dodatki i sosy", 
    description: "Idealne uzupełnienie każdego zamówienia", 
    href: "/menu/dodatki",
    icon: Utensils, 
    items: [
      { id: "dodatki-fries", name: "Frytki", description: "Chrupiące frytki z najlepszych ziemniaków", price: 10, category: "dodatki", image: "https://images.unsplash.com/photo-1573082833946-606ba3ddce52?auto=format&fit=crop&q=80&w=800" },
      { id: "dodatki-garlic-bread", name: "Pieczywo czosnkowe", description: "Chrupiące pieczywo z masłem czosnkowym i serem", price: 15, category: "dodatki", image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&q=80&w=800" },
      { id: "dodatki-sos-pomidorowy", name: "Sos pomidorowy", description: "Domowy sos pomidorowy (100ml)", price: 4, category: "dodatki", image: "https://images.unsplash.com/photo-1600271886311-dc54399e9b5c?auto=format&fit=crop&q=80&w=800" },
      { id: "dodatki-sos-czosnkowy", name: "Sos czosnkowy", description: "Aromatyczny sos czosnkowy (100ml)", price: 4, category: "dodatki", image: "https://images.unsplash.com/photo-1588844330206-6c467f67a9ad?auto=format&fit=crop&q=80&w=800" },
      { id: "dodatki-sos-ostry", name: "Sos ostry Jalapeno", description: "Pikantny sos z papryczkami jalapeno (100ml)", price: 5, category: "dodatki", image: "https://images.unsplash.com/photo-1585238341267-3cffc85484df?auto=format&fit=crop&q=80&w=800" },
      { id: "dodatki-extra-cheese", name: "Extra Ser", description: "Dodatkowa porcja sera mozzarella na pizzę", price: 8, category: "dodatki", image: "https://images.unsplash.com/photo-1600010181508-344c24316c2c?auto=format&fit=crop&q=80&w=800" },
    ],
  },
]

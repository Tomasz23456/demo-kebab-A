import { menuCategories, MenuItem } from "@/app/menu/menu-data"

export interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
}

export function getProductsByCategory(categoryId: string): Product[] {
  const category = menuCategories.find((cat) => cat.id === categoryId)
  if (!category) {
    return []
  }

  return category.items.map((item: MenuItem) => ({
    id: item.id,
    name: item.name,
    description: item.description,
    price: item.price,
    image: item.image,
  }))
}

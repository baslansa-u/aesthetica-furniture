"use client";

import { Plus } from "lucide-react";
import { formatPriceDecimal } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";

const CROSS_SELL_PRODUCTS = [
  {
    id: "boreal-rug",
    name: "Boreal Wool Rug",
    slug: "boreal-wool-rug",
    price: 650,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC7AJ2YXoCjH-HkJbXkU44Sd7D3wBW-zw-gsX97579qSuB6H8jcc5cXjDXq42xgo5ItXa9XyCXL8rxAPjKeCjUWAyWn6Kmp6t8zP_E1QZGpg2cUBlqMztfziWEXUHJLlWukvAP4bk2vd_a96slAkUncg5r2SfMeekT-2lYpnqpfTaw2KH7rlZnzbOAQx2wxDCIwv6aJTrfpvSaksiqZHN-aWMs23GNBumGUFvCQy3rRDOD6-sG4TLKvwGTgVocaYHhLVFAsXV9haRE",
    category: "Rugs",
  },
  {
    id: "terra-ceramic",
    name: "Terra Ceramic Set",
    slug: "terra-ceramic-set",
    price: 240,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC_ItvnJcbvY2bV5pCAf_tH6p9zcH94AXWQ1OV87QKarmnd6IEoc9vLkyUeJVbRqseimC8aY4y8YaRhQ3lJuYRyy0yng32Og41KVBNgzt1ghLs8g15hqmBYZ3rwir2FGAQ3neuOc4CjVhORUTGgp7OkI8rXLstfgQXJ8AzLeD8deg711nbOX_gHbIGuTFbuJPoMtYOZ4qCw9ZH6fpHNDOEkW_Ga6qhwILTAy7RW7aYEdrHlqLdjhEfLlsbaB9mjUDF1--faWg2GRx8",
    category: "Decor",
  },
];

export function CrossSell() {
  const addItem = useCartStore((s) => s.addItem);

  return (
    <div className="pt-12">
      <h2 className="text-headline-sm mb-8">Complete the Look</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {CROSS_SELL_PRODUCTS.map((product) => (
          <div
            key={product.id}
            className="bg-(--color-surface-container-lowest) ambient-shadow p-6 group cursor-pointer"
          >
            <div className="aspect-square bg-(--color-surface-container) mb-6 overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex justify-between items-center">
              <div>
                <h4 className="text-body-lg font-medium">{product.name}</h4>
                <p className="text-body-md text-(--color-on-surface-variant)">
                  {formatPriceDecimal(product.price)}
                </p>
              </div>
              <button
                onClick={() =>
                  addItem({
                    id: product.id,
                    name: product.name,
                    slug: product.slug,
                    price: product.price,
                    image: product.image,
                    category: product.category,
                  })
                }
                aria-label={`Add ${product.name} to cart`}
                className="w-10 h-10 border border-(--color-primary) flex items-center justify-center hover:bg-(--color-primary) hover:text-(--color-on-primary) transition-all duration-300"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

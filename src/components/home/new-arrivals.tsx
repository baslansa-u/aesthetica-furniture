import Link from "next/link";
import { ProductCard } from "./product-card";
import type { Product } from "@/types/product";

interface NewArrivalsSectionProps {
  products: Product[];
}

const STATIC_PRODUCTS = [
  {
    id: "1",
    name: "Aurelius Lounge Chair",
    slug: "aurelius-lounge-chair",
    description: "A modern charcoal gray lounge chair with sharp architectural lines.",
    price: 1850,
    compareAt: null,
    badge: "New Arrival",
    inStock: true,
    featured: true,
    createdAt: new Date(),
    category: { id: "1", name: "Charcoal Velvet", slug: "seating", description: null, image: null },
    images: [{ id: "1", url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDxbHMPH6-uOfJxU7vIl-YmcfEOQ2Ggy0kov2f8f6c7iTvd6o-s1OGM6oRzPc8Kex_7QvMBk55kgvEy7IT_573YF7YLw2VKV2eyhrNhtw83MhisWZo6bUr19JQUa1L6iJI2wnogpOeYIfpXtmFivro5jTsDih2KkrlHsHpeMUBtMVnDaKT9rCBPCYk1vxrT6cO0M4Zn2sUgqkf5bwStaSy-1kHjHIRgmYnFysYpp7kJh4ms8rPKLgwoi--NbdyD77Z3HVfyg40D0nw", alt: "Aurelius Lounge Chair", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "2",
    name: "Carrara Plinth Table",
    slug: "carrara-plinth-table",
    description: "A luxurious solid white marble coffee table with a bold cylindrical base.",
    price: 2400,
    compareAt: null,
    badge: null,
    inStock: true,
    featured: true,
    createdAt: new Date(),
    category: { id: "2", name: "Honed Marble", slug: "tables", description: null, image: null },
    images: [{ id: "2", url: "https://lh3.googleusercontent.com/aida-public/AB6AXuC6DcTTWC0vz1DFGikbWbDYVZ8geguGVaH9tLvykQvDuulINn5SjqXYZfOqxlh08fE4nsyTmmWOqjoSPGACxg398jgHtdjg6W6qscjPhZKsVEwqiwvqttU08lOnES62jfxNnjWybr5taoUueEcO3WQz5zLUNFaUIZYwxOqieg5YiD0YDcCsPG8rYCpMaPbHta7B_YVQ1KTgnlZu6xsYdxL-0j4kfD4OhPmTYQNGxeWXPP4G74dw5uF0Bd7sFk-OlWsYt9BXEOQp4Gg", alt: "Carrara Plinth Table", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "3",
    name: "Nomad Floor Lamp",
    slug: "nomad-floor-lamp",
    description: "A floor lamp with a slender matte black stem and oversized linen drum shade.",
    price: 890,
    compareAt: null,
    badge: null,
    inStock: true,
    featured: false,
    createdAt: new Date(),
    category: { id: "3", name: "Matte Black / Linen", slug: "lighting", description: null, image: null },
    images: [{ id: "3", url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfdhTULDrb5rFOZAGTXrZ1lM1_kxCQ19xPFEq7JU_OnyfWckiTpZG3cP_9ELAMDdFspSi6cd7lLyfoVo9WEIbAdFnVEyCjXdBvv1wnJhdw4Vx4c8JBf_i1AiL4XrkpdP8xcbplTQPJLqO5WvCeKpnQZpwT2iXUrR69AZzeilqyAdB5AabhCP7cLDWlk8419geB-4Jg7-EXHyxFcYhM76ZGv8QUizL2CipOu_00NDQ1lLIJpgGn60_nO5Bkf1qI0fgTbndm_ZZf2zc", alt: "Nomad Floor Lamp", position: 0 }],
    variants: [],
    dimensions: null,
  },
];

export function NewArrivalsSection({ products }: NewArrivalsSectionProps) {
  const displayProducts = products.length > 0 ? products : STATIC_PRODUCTS;

  return (
    <section className="py-[120px] px-16 max-w-[1440px] mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 gap-4">
        <div>
          <span className="text-label-caps text-(--color-secondary) mb-2 block">
            CURATED SELECTION
          </span>
          <h2 className="text-headline-md text-(--color-primary)">New Arrivals</h2>
        </div>
        {/* <Link
          href="/collections/new-arrivals"
          className="text-label-caps text-(--color-primary) border-b border-(--color-primary) hover:opacity-60 transition-all"
        >
          VIEW ALL PIECES
        </Link> */}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {displayProducts.slice(0, 3).map((product, i) => (
          <ProductCard
            key={product.id}
            product={product as Product}
            className={i === 1 ? "md:translate-y-12" : ""}
          />
        ))}
      </div>
    </section>
  );
}

import { ProductGallery } from "@/components/product/product-gallery";
import { ProductDetails } from "@/components/product/product-details";
import { RoomInspiration } from "@/components/product/room-inspiration";
import { Reviews } from "@/components/product/reviews";
import { StickyBar } from "@/components/product/sticky-bar";
import type { Product } from "@/types/product";

const OSLO_PRODUCT: Product = {
  id: "oslo-modular-sofa",
  name: "The Oslo Modular Sofa",
  slug: "the-oslo-modular-sofa",
  description:
    "A sculptural masterpiece of modular design. The Oslo Sofa combines low-profile architectural lines with an unprecedented depth of comfort. Designed for the curated home, it adapts to your space with effortless sophistication.",
  price: 4250,
  compareAt: null,
  badge: "New Arrival",
  inStock: true,
  featured: true,
  createdAt: new Date(),
  category: {
    id: "living",
    name: "Living Room",
    slug: "living-room",
    description: null,
    image: null,
  },
  images: [
    {
      id: "img-1",
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMw9ujiM7wzpLvaY9dXPGFk8BzAd27qpZootbkM7ENSV86CmIq2NffuVzOZ2e3qnDuMZQ8ii4fNsE7NG-GakrfyylOpC5Z6iepoOzVsggVyQdWR4jMEgkVEafCGLtC_7Yptxamy5B2GoRIZX5KEZZ47UeDcci73sFp2ZRPQKRNf0h91WRbV1ohTM_t-WeTRoll0QJTUUCb_bJBXWsaS3vMUJYi2nkQweWIpuHrj15-YNptjtQ5NjqMDJ9frDxi925PiUl9bRA76Lg",
      alt: "The Oslo Modular Sofa in ivory bouclé",
      position: 0,
    },
    {
      id: "img-2",
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCcoVblLSchLFoBYgNZciIhW8xcqHeYBSjvkjFWqaYShGflaOOzLA6L1EL8GGko5F1Xjuzo3Pca0hot1nPsz9Qo1CsYAyoO8E4gS2Str8dBQTG-H8D5O2vOiW_fqQALA8h0M2vYoYk8OQLY-JHTwS6QcCqfFDBl-DbI7OQE4VPSDJ2nL4B0VI9YAlEZokPTkNknuxaF6g-97RD_uDMi60hIcXP7K0y-wZdwQx4eUg5wbM2dLmpI-Eoc3RbYF5WVclDzRfbYeFuyUHE",
      alt: "Oslo Sofa modular components",
      position: 1,
    },
    {
      id: "img-3",
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuA4H3S0188-A8bTWhDVbdrXMMzvIDlq5TWY7NsqYVNw2x8n6gmem4E00bEIcCcndT0UZ6nTXbqty4l4CM0Cew7akw_PlAPLouh6cOB6aRFHPotsQUqqx4KM2OOPr96ZeF11VTJoNIxNoARNWcjeKIE5FJvlnZKt-wSNoABsR_CfUp1i-ZcgyC82EogI7MRPQPhe4E97jqFK93Q5hesvYtg0_neRhDeFZ0X9ZFvf42IO1las7OPpOGfwH7z-lXXREXUy-OUZgVCIolc",
      alt: "Oslo Sofa joinery detail",
      position: 2,
    },
  ],
  variants: [
    { id: "v1", name: "Fabric", value: "Ivory Bouclé", color: "#F5F2ED" },
    { id: "v2", name: "Fabric", value: "Charcoal Linen", color: "#4A4A48" },
    { id: "v3", name: "Fabric", value: "Oatmeal Velvet", color: "#8D7B6D" },
    { id: "v4", name: "Fabric", value: "Midnight Suede", color: "#2C3E50" },
  ],
  dimensions: {
    width: '120"',
    depth: '42"',
    height: '28"',
    weight: "220 lbs",
  },
};

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  const product = slug === "the-oslo-modular-sofa" ? OSLO_PRODUCT : OSLO_PRODUCT;

  return (
    <div className="mt-32">
      <section className="max-w-[1440px] mx-auto px-16 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <ProductGallery images={product.images} productName={product.name} />
        <ProductDetails product={product} />
      </section>

      <RoomInspiration />
      <Reviews />
      <StickyBar product={product} />
    </div>
  );
}

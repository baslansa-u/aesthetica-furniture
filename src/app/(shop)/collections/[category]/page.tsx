import { Suspense } from "react";
import { FilterSidebar } from "@/components/collection/filter-sidebar";
import { CollectionProductCard } from "@/components/collection/collection-product-card";
import { Pagination } from "@/components/collection/pagination";
import { SortSelect } from "@/components/collection/sort-select";
import type { Product } from "@/types/product";

const STATIC_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Cura Sofa",
    slug: "cura-sofa",
    description: "A sculptural sofa upholstered in premium Belgian linen.",
    price: 4850,
    compareAt: null,
    badge: "New Arrival",
    inStock: true,
    featured: true,
    createdAt: new Date("2025-12-01"),
    category: { id: "1", name: "Belgian Linen • Oyster", slug: "living-room", description: null, image: null },
    images: [{ id: "1", url: "https://lh3.googleusercontent.com/aida-public/AB6AXuALYIXeNjE87vyOXm4NTihbza4TMX0Y-BYw8nasHSHE2knk88JUevSdaDB6mzVjtVCISW8gmZeo_MN48MBezx55_m66FoCuH4CGEl3TEOr33fJu0YGwqM6zQUsmWMYAtamaCtXRbgt2WQ5QhhWkKsyYTHtaEs_XDajfpUrpiu4dcGp1KsVteU_RJRLlqlqgUQ1rdOKcqs-yx_q7fG3VbLuiGikE4qe1q_-GsTPAB5SPOokn5xNcxBoXzb3QM3lvq7v4oSM9O3lYt6Q", alt: "Cura Sofa", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "2",
    name: "Milo Lounge Chair",
    slug: "milo-lounge-chair",
    description: "An elegant accent chair with sculptural dark oak frame and charcoal velvet.",
    price: 2200,
    compareAt: null,
    badge: null,
    inStock: true,
    featured: false,
    createdAt: new Date("2025-11-15"),
    category: { id: "1", name: "Sculptural Oak • Charcoal Velvet", slug: "living-room", description: null, image: null },
    images: [{ id: "2", url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBFRh6SRi1_OizWCZ1v1HBz2QVPjz82N360Ds0p6NfTwbgQvJ1fkqrc6aXjrmaCqjNm_wB94VBXe0VueOlMojbY26WAC1zgoObWItcsg26X8sIr--4h1AjdOGt8RkE-E4nQvHNkncsp1xdbhz0i2LR08hK8o1J1iViwXykfFSrUsRSO-aJeVpOQrhROfcp78zoQv3PRUxOUCwMv89KqUaA4azBG-cHyw6EOrHWa9QYXKhx7xlvE5fP52m6Cd3bm6j4kbP_KPfA_3Lk", alt: "Milo Lounge Chair", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "3",
    name: "Atelier Sectional",
    slug: "atelier-sectional",
    description: "A sprawling low-profile modular sectional in rich tobacco Italian leather.",
    price: 7400,
    compareAt: null,
    badge: "Bestseller",
    inStock: true,
    featured: true,
    createdAt: new Date("2025-10-01"),
    category: { id: "1", name: "Full-Grain Leather • Tobacco", slug: "living-room", description: null, image: null },
    images: [{ id: "3", url: "https://lh3.googleusercontent.com/aida-public/AB6AXuD5EWSqE7kDxZPry6naTRHlqL0sTOmI3wKXY965SvG97ZDyTuhq2gkbcLRQBxH47K7sqOUiPCnZH6DCJtHQ1sdWQFz0p6jm5xbFtK8sK1YB2TUjTZPWPWPsmGlz6Y59C8x2JdXullvyRZQwQs1V6vguUzrtr8ne33DPa8sZLHVji-k82SNL7lc98LaWUiDjwbmSCv8_UynxOJxqbKC1dfDouJFr3GCQufEmpg1oWeqy9m3GIuMYVa5zao8VVohIMqVTRhwUXRY7Ggs", alt: "Atelier Sectional", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "4",
    name: "Linea Daybed",
    slug: "linea-daybed",
    description: "A minimalist daybed with slender black steel frame and ash linen cushion.",
    price: 3150,
    compareAt: null,
    badge: null,
    inStock: true,
    featured: false,
    createdAt: new Date("2025-09-20"),
    category: { id: "1", name: "Powder-Coated Steel • Ash Linen", slug: "living-room", description: null, image: null },
    images: [{ id: "4", url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBvH2aZU8Z3DaitcHPJkTzKwiekZUE_DBEwu7APceU_c6D9lyzRXCgJ1meLy_FOteCOGpTysoORn2iWsivJ-g9mX4eU0AQ8Wu5EzDdGTYed8HBPCCDvcxPAz6F9DfRsFnFDPDy_McturgeoR1pWARGS15sdgoHCCCm__BA119RiM48WYAmotYLuZMQWhm5hprBKX3rGnbvU8vV43xDF1Kk_ZQ_Z4_uC1DTbYZc8UPbQA7fqSVvUMZiCbluDxHmIos9sZ2Vw9lShN9M", alt: "Linea Daybed", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "5",
    name: "Havn Armchair",
    slug: "havn-armchair",
    description: "A generous armchair draped in naturally textured bouclé with a solid walnut base.",
    price: 1850,
    compareAt: 2200,
    badge: "Sale",
    inStock: true,
    featured: true,
    createdAt: new Date("2026-01-10"),
    category: { id: "1", name: "Bouclé • Natural White", slug: "living-room", description: null, image: null },
    images: [{ id: "5", url: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80", alt: "Havn Armchair", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "6",
    name: "Forma Coffee Table",
    slug: "forma-coffee-table",
    description: "A sculptural coffee table with a white Carrara marble top and brushed brass frame.",
    price: 3600,
    compareAt: null,
    badge: "New Arrival",
    inStock: true,
    featured: false,
    createdAt: new Date("2026-02-05"),
    category: { id: "2", name: "Marble • Brushed Brass", slug: "living-room", description: null, image: null },
    images: [{ id: "6", url: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80", alt: "Forma Coffee Table", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "7",
    name: "Noir Dining Chair",
    slug: "noir-dining-chair",
    description: "A refined dining chair upholstered in full-grain leather with a powder-coated steel base.",
    price: 980,
    compareAt: null,
    badge: null,
    inStock: true,
    featured: false,
    createdAt: new Date("2025-08-12"),
    category: { id: "3", name: "Full-Grain Leather • Noir", slug: "dining-room", description: null, image: null },
    images: [{ id: "7", url: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800&q=80", alt: "Noir Dining Chair", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "8",
    name: "Lumi Floor Lamp",
    slug: "lumi-floor-lamp",
    description: "A slender arc floor lamp in burnished solid oak with a woven rattan shade.",
    price: 1200,
    compareAt: null,
    badge: "Bestseller",
    inStock: true,
    featured: true,
    createdAt: new Date("2025-07-30"),
    category: { id: "4", name: "Solid Oak • Rattan", slug: "lighting", description: null, image: null },
    images: [{ id: "8", url: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80", alt: "Lumi Floor Lamp", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "9",
    name: "Serene Bed Frame",
    slug: "serene-bed-frame",
    description: "A low-profile platform bed frame crafted from hand-oiled solid oak with clean architectural lines.",
    price: 5500,
    compareAt: null,
    badge: null,
    inStock: false,
    featured: false,
    createdAt: new Date("2025-06-18"),
    category: { id: "5", name: "Hand-Oiled Oak", slug: "bedroom", description: null, image: null },
    images: [{ id: "9", url: "https://images.unsplash.com/photo-1505693314120-0d443867891c?w=800&q=80", alt: "Serene Bed Frame", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "10",
    name: "Pebble Side Table",
    slug: "pebble-side-table",
    description: "An organic side table with a hand-cast concrete top and slim black steel legs.",
    price: 780,
    compareAt: null,
    badge: null,
    inStock: true,
    featured: false,
    createdAt: new Date("2026-03-01"),
    category: { id: "2", name: "Concrete • Matte Black", slug: "living-room", description: null, image: null },
    images: [{ id: "10", url: "https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=800&q=80", alt: "Pebble Side Table", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "11",
    name: "Dusk Velvet Sofa",
    slug: "dusk-velvet-sofa",
    description: "A three-seater sofa in deep midnight velvet with polished brass legs.",
    price: 5200,
    compareAt: null,
    badge: "New Arrival",
    inStock: true,
    featured: true,
    createdAt: new Date("2026-04-01"),
    category: { id: "1", name: "Velvet • Midnight", slug: "living-room", description: null, image: null },
    images: [{ id: "11", url: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80", alt: "Dusk Velvet Sofa", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "12",
    name: "Arc Pendant Light",
    slug: "arc-pendant-light",
    description: "A hand-blown glass pendant with an aged brass fitting, designed for dining spaces.",
    price: 890,
    compareAt: null,
    badge: null,
    inStock: true,
    featured: false,
    createdAt: new Date("2025-11-01"),
    category: { id: "4", name: "Blown Glass • Aged Brass", slug: "lighting", description: null, image: null },
    images: [{ id: "12", url: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=800&q=80", alt: "Arc Pendant Light", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "13",
    name: "Modo Bookshelf",
    slug: "modo-bookshelf",
    description: "A modular open bookshelf in smoked solid oak with adjustable shelves.",
    price: 2400,
    compareAt: null,
    badge: null,
    inStock: true,
    featured: false,
    createdAt: new Date("2025-10-20"),
    category: { id: "6", name: "Smoked Oak", slug: "workspace", description: null, image: null },
    images: [{ id: "13", url: "https://images.unsplash.com/photo-1588854337236-6889d631faa8?w=800&q=80", alt: "Modo Bookshelf", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "14",
    name: "Haven Dining Table",
    slug: "haven-dining-table",
    description: "A ten-seat dining table with a thick live-edge walnut slab on a brushed steel trestle.",
    price: 8900,
    compareAt: null,
    badge: "Bestseller",
    inStock: true,
    featured: true,
    createdAt: new Date("2025-08-05"),
    category: { id: "3", name: "Live-Edge Walnut • Steel", slug: "dining-room", description: null, image: null },
    images: [{ id: "14", url: "https://images.unsplash.com/photo-1577140917170-285929fb55b7?w=800&q=80", alt: "Haven Dining Table", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "15",
    name: "Ether Lounge Sofa",
    slug: "ether-lounge-sofa",
    description: "An ultra-low lounge sofa in performance linen with a walnut platform base.",
    price: 6100,
    compareAt: 6800,
    badge: "Sale",
    inStock: true,
    featured: false,
    createdAt: new Date("2025-07-15"),
    category: { id: "1", name: "Performance Linen • Dune", slug: "living-room", description: null, image: null },
    images: [{ id: "15", url: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=800&q=80", alt: "Ether Lounge Sofa", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "16",
    name: "Strata Dresser",
    slug: "strata-dresser",
    description: "A six-drawer dresser in quarter-sawn white oak with recessed leather pulls.",
    price: 3800,
    compareAt: null,
    badge: null,
    inStock: true,
    featured: false,
    createdAt: new Date("2025-06-01"),
    category: { id: "5", name: "Quarter-Sawn Oak • Leather", slug: "bedroom", description: null, image: null },
    images: [{ id: "16", url: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80", alt: "Strata Dresser", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "17",
    name: "Cleo Accent Chair",
    slug: "cleo-accent-chair",
    description: "A petite occasional chair in sienna Italian leather with a polished chrome swivel base.",
    price: 1650,
    compareAt: null,
    badge: "New Arrival",
    inStock: true,
    featured: true,
    createdAt: new Date("2026-05-10"),
    category: { id: "1", name: "Italian Leather • Sienna", slug: "living-room", description: null, image: null },
    images: [{ id: "17", url: "https://images.unsplash.com/photo-1519947486511-46149fa0a254?w=800&q=80", alt: "Cleo Accent Chair", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "18",
    name: "Slate Media Console",
    slug: "slate-media-console",
    description: "A wall-mounted media console in matte charcoal lacquer with hidden cable management.",
    price: 2950,
    compareAt: null,
    badge: null,
    inStock: true,
    featured: false,
    createdAt: new Date("2025-09-10"),
    category: { id: "1", name: "Lacquer • Charcoal", slug: "living-room", description: null, image: null },
    images: [{ id: "18", url: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=800&q=80", alt: "Slate Media Console", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "19",
    name: "Ora Nightstand",
    slug: "ora-nightstand",
    description: "A floating nightstand in brushed white ash with a single-drawer and integrated LED.",
    price: 620,
    compareAt: null,
    badge: null,
    inStock: true,
    featured: false,
    createdAt: new Date("2025-05-22"),
    category: { id: "5", name: "White Ash • LED", slug: "bedroom", description: null, image: null },
    images: [{ id: "19", url: "https://images.unsplash.com/photo-1505693314120-0d443867891c?w=800&q=80", alt: "Ora Nightstand", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "20",
    name: "Plinth Side Table",
    slug: "plinth-side-table",
    description: "A solid travertine plinth side table with a honed finish and square profile.",
    price: 1400,
    compareAt: null,
    badge: "Bestseller",
    inStock: true,
    featured: true,
    createdAt: new Date("2025-04-14"),
    category: { id: "2", name: "Travertine • Honed", slug: "living-room", description: null, image: null },
    images: [{ id: "20", url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80", alt: "Plinth Side Table", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "21",
    name: "Grid Desk",
    slug: "grid-desk",
    description: "A minimalist writing desk in smoked glass and blackened steel with a cable tray.",
    price: 1980,
    compareAt: null,
    badge: null,
    inStock: true,
    featured: false,
    createdAt: new Date("2025-03-30"),
    category: { id: "6", name: "Smoked Glass • Steel", slug: "workspace", description: null, image: null },
    images: [{ id: "21", url: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&q=80", alt: "Grid Desk", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "22",
    name: "Woven Lounge Chair",
    slug: "woven-lounge-chair",
    description: "A wide lounge chair with a hand-woven rattan back and solid teak frame.",
    price: 1720,
    compareAt: 1950,
    badge: "Sale",
    inStock: true,
    featured: false,
    createdAt: new Date("2025-02-18"),
    category: { id: "1", name: "Rattan • Teak", slug: "living-room", description: null, image: null },
    images: [{ id: "22", url: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80", alt: "Woven Lounge Chair", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "23",
    name: "Muse Bench",
    slug: "muse-bench",
    description: "A sculptural entryway bench in crème bouclé with solid blackened brass legs.",
    price: 1100,
    compareAt: null,
    badge: "New Arrival",
    inStock: true,
    featured: true,
    createdAt: new Date("2026-05-25"),
    category: { id: "1", name: "Bouclé • Crème", slug: "living-room", description: null, image: null },
    images: [{ id: "23", url: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80", alt: "Muse Bench", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "24",
    name: "Koto Dining Bench",
    slug: "koto-dining-bench",
    description: "A long dining bench upholstered in natural canvas over a white-oiled oak frame.",
    price: 1350,
    compareAt: null,
    badge: null,
    inStock: true,
    featured: false,
    createdAt: new Date("2025-01-09"),
    category: { id: "3", name: "Canvas • White Oak", slug: "dining-room", description: null, image: null },
    images: [{ id: "24", url: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800&q=80", alt: "Koto Dining Bench", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "25",
    name: "Vault Bar Cabinet",
    slug: "vault-bar-cabinet",
    description: "A lacquered bar cabinet in obsidian black with a mirrored interior and brass hardware.",
    price: 4200,
    compareAt: null,
    badge: null,
    inStock: false,
    featured: false,
    createdAt: new Date("2024-12-05"),
    category: { id: "1", name: "Lacquer • Obsidian", slug: "living-room", description: null, image: null },
    images: [{ id: "25", url: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=800&q=80", alt: "Vault Bar Cabinet", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "26",
    name: "Loft Pendant Cluster",
    slug: "loft-pendant-cluster",
    description: "A cluster of five matte black steel pendants at staggered heights for dramatic effect.",
    price: 1560,
    compareAt: null,
    badge: "Bestseller",
    inStock: true,
    featured: true,
    createdAt: new Date("2024-11-20"),
    category: { id: "4", name: "Matte Steel • Black", slug: "lighting", description: null, image: null },
    images: [{ id: "26", url: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80", alt: "Loft Pendant Cluster", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "27",
    name: "Ria Vanity Mirror",
    slug: "ria-vanity-mirror",
    description: "An oversized arched mirror with a hand-gilded antique gold frame.",
    price: 870,
    compareAt: null,
    badge: null,
    inStock: true,
    featured: false,
    createdAt: new Date("2024-10-11"),
    category: { id: "5", name: "Gilded Wood • Antique Gold", slug: "bedroom", description: null, image: null },
    images: [{ id: "27", url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80", alt: "Ria Vanity Mirror", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "28",
    name: "Terra Pot Stand",
    slug: "terra-pot-stand",
    description: "A tiered plant stand in warm terracotta powder coat with a bamboo tray.",
    price: 340,
    compareAt: null,
    badge: null,
    inStock: true,
    featured: false,
    createdAt: new Date("2024-09-03"),
    category: { id: "1", name: "Powder Coat • Terracotta", slug: "living-room", description: null, image: null },
    images: [{ id: "28", url: "https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=800&q=80", alt: "Terra Pot Stand", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "29",
    name: "Cloud Ottoman",
    slug: "cloud-ottoman",
    description: "An oversized round ottoman in cloud-white performance bouclé, perfect as a centrepiece.",
    price: 1290,
    compareAt: null,
    badge: "New Arrival",
    inStock: true,
    featured: true,
    createdAt: new Date("2026-06-01"),
    category: { id: "1", name: "Bouclé • Cloud White", slug: "living-room", description: null, image: null },
    images: [{ id: "29", url: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80", alt: "Cloud Ottoman", position: 0 }],
    variants: [],
    dimensions: null,
  },
  {
    id: "30",
    name: "Axis Task Chair",
    slug: "axis-task-chair",
    description: "An ergonomic task chair in saddle leather with an adjustable solid walnut frame.",
    price: 2100,
    compareAt: null,
    badge: null,
    inStock: true,
    featured: false,
    createdAt: new Date("2024-08-19"),
    category: { id: "6", name: "Saddle Leather • Walnut", slug: "workspace", description: null, image: null },
    images: [{ id: "30", url: "https://images.unsplash.com/photo-1519947486511-46149fa0a254?w=800&q=80", alt: "Axis Task Chair", position: 0 }],
    variants: [],
    dimensions: null,
  },
];

const CATEGORY_LABELS: Record<string, string> = {
  "living-room": "Living Seating",
  "dining-room": "Dining Collection",
  bedroom: "Bedroom Suite",
  lighting: "Lighting",
  "new-arrivals": "New Arrivals",
  all: "All Collections",
  workspace: "Workspace",
};

function applyFiltersAndSort(
  products: Product[],
  sort: string,
  minPrice: number | undefined,
  maxPrice: number | undefined,
  materials: string[],
  styles: string[],
): Product[] {
  let result = [...products];

  if (minPrice !== undefined) {
    result = result.filter((p) => p.price >= minPrice);
  }
  if (maxPrice !== undefined) {
    result = result.filter((p) => p.price <= maxPrice);
  }
  if (materials.length > 0) {
    result = result.filter((p) =>
      materials.some(
        (m) =>
          p.description.toLowerCase().includes(m.toLowerCase()) ||
          p.name.toLowerCase().includes(m.toLowerCase()),
      ),
    );
  }
  if (styles.length > 0) {
    result = result.filter((p) =>
      styles.some(
        (s) =>
          p.description.toLowerCase().includes(s.toLowerCase()) ||
          p.name.toLowerCase().includes(s.toLowerCase()),
      ),
    );
  }

  switch (sort) {
    case "price_asc":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price_desc":
      result.sort((a, b) => b.price - a.price);
      break;
    case "newest":
      result.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
      break;
    default:
      result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
      break;
  }

  return result;
}

interface CollectionsPageProps {
  params: Promise<{ category: string }>;
  searchParams: Promise<{
    page?: string;
    sort?: string;
    minPrice?: string;
    maxPrice?: string;
    materials?: string;
    styles?: string;
    colors?: string;
  }>;
}

const PRODUCTS_PER_PAGE = 8;

export default async function CollectionsPage({
  params,
  searchParams,
}: CollectionsPageProps) {
  const { category } = await params;
  const {
    page = "1",
    sort = "featured",
    minPrice,
    maxPrice,
    materials,
    styles,
  } = await searchParams;

  const categoryLabel = CATEGORY_LABELS[category] ?? "Collections";
  const currentPage = parseInt(page, 10);

  const selectedMaterials = materials?.split(",").filter(Boolean) ?? [];
  const selectedStyles = styles?.split(",").filter(Boolean) ?? [];
  const minPriceNum = minPrice !== undefined ? parseInt(minPrice, 10) : undefined;
  const maxPriceNum = maxPrice !== undefined ? parseInt(maxPrice, 10) : undefined;

  const categoryProducts =
    category === "all"
      ? STATIC_PRODUCTS
      : category === "new-arrivals"
        ? STATIC_PRODUCTS.filter((p) => p.badge === "New Arrival")
        : STATIC_PRODUCTS.filter((p) => p.category.slug === category);

  const filteredProducts = applyFiltersAndSort(
    categoryProducts,
    sort,
    minPriceNum,
    maxPriceNum,
    selectedMaterials,
    selectedStyles,
  );

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const pageProducts = filteredProducts.slice(
    (safePage - 1) * PRODUCTS_PER_PAGE,
    safePage * PRODUCTS_PER_PAGE,
  );

  return (
    <div className="pt-32 pb-[120px] max-w-[1440px] mx-auto px-16">
      {/* Breadcrumbs & Header */}
      <header className="mb-12">
        <nav className="flex items-center space-x-2 mb-6 text-[10px] text-label-caps text-(--color-on-surface-variant) uppercase">
          <a href="/" className="hover:text-(--color-primary) transition-colors">
            Home
          </a>
          <span>›</span>
          <span className="text-(--color-primary) font-bold">{categoryLabel}</span>
        </nav>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-display-lg text-(--color-primary) mb-2">
              {categoryLabel}
            </h1>
            <p className="text-body-md text-(--color-on-surface-variant) max-w-xl">
              Curated architectural forms designed for contemporary repose.
              Discover our collection crafted from premium materials.
            </p>
          </div>

          <div className="flex items-center space-x-4 border-b border-(--color-primary) pb-2 min-w-[200px]">
            <span className="text-label-caps text-(--color-on-surface-variant)">
              Sort by:
            </span>
            <Suspense fallback={null}>
              <SortSelect currentSort={sort} />
            </Suspense>
          </div>
        </div>
      </header>

      <div className="flex flex-col md:flex-row gap-6">
        <Suspense fallback={null}>
          <FilterSidebar />
        </Suspense>

        <div className="flex-1">
          {pageProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-32 text-center">
              <p className="text-headline-sm text-(--color-primary) mb-2">No products found</p>
              <p className="text-body-md text-(--color-on-surface-variant)">
                Try adjusting your filters to see more results.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-16">
              {pageProducts.map((product) => (
                <CollectionProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <Suspense fallback={null}>
              <Pagination currentPage={safePage} totalPages={totalPages} />
            </Suspense>
          )}
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { formatPrice } from "@/lib/utils";

interface SearchProduct {
  id: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  category: string;
  description: string;
}

const ALL_PRODUCTS: SearchProduct[] = [
  { id: "1", name: "Cura Sofa", slug: "cura-sofa", price: 4850, category: "Living Room", description: "A sculptural sofa upholstered in premium Belgian linen.", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuALYIXeNjE87vyOXm4NTihbza4TMX0Y-BYw8nasHSHE2knk88JUevSdaDB6mzVjtVCISW8gmZeo_MN48MBezx55_m66FoCuH4CGEl3TEOr33fJu0YGwqM6zQUsmWMYAtamaCtXRbgt2WQ5QhhWkKsyYTHtaEs_XDajfpUrpiu4dcGp1KsVteU_RJRLlqlqgUQ1rdOKcqs-yx_q7fG3VbLuiGikE4qe1q_-GsTPAB5SPOokn5xNcxBoXzb3QM3lvq7v4oSM9O3lYt6Q" },
  { id: "2", name: "Milo Lounge Chair", slug: "milo-lounge-chair", price: 2200, category: "Living Room", description: "An elegant accent chair with sculptural dark oak frame and charcoal velvet.", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBFRh6SRi1_OizWCZ1v1HBz2QVPjz82N360Ds0p6NfTwbgQvJ1fkqrc6aXjrmaCqjNm_wB94VBXe0VueOlMojbY26WAC1zgoObWItcsg26X8sIr--4h1AjdOGt8RkE-E4nQvHNkncsp1xdbhz0i2LR08hK8o1J1iViwXykfFSrUsRSO-aJeVpOQrhROfcp78zoQv3PRUxOUCwMv89KqUaA4azBG-cHyw6EOrHWa9QYXKhx7xlvE5fP52m6Cd3bm6j4kbP_KPfA_3Lk" },
  { id: "3", name: "Atelier Sectional", slug: "atelier-sectional", price: 7400, category: "Living Room", description: "A sprawling low-profile modular sectional in rich tobacco Italian leather.", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD5EWSqE7kDxZPry6naTRHlqL0sTOmI3wKXY965SvG97ZDyTuhq2gkbcLRQBxH47K7sqOUiPCnZH6DCJtHQ1sdWQFz0p6jm5xbFtK8sK1YB2TUjTZPWPWPsmGlz6Y59C8x2JdXullvyRZQwQs1V6vguUzrtr8ne33DPa8sZLHVji-k82SNL7lc98LaWUiDjwbmSCv8_UynxOJxqbKC1dfDouJFr3GCQufEmpg1oWeqy9m3GIuMYVa5zao8VVohIMqVTRhwUXRY7Ggs" },
  { id: "4", name: "Linea Daybed", slug: "linea-daybed", price: 3150, category: "Living Room", description: "A minimalist daybed with slender black steel frame and ash linen cushion.", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBvH2aZU8Z3DaitcHPJkTzKwiekZUE_DBEwu7APceU_c6D9lyzRXCgJ1meLy_FOteCOGpTysoORn2iWsivJ-g9mX4eU0AQ8Wu5EzDdGTYed8HBPCCDvcxPAz6F9DfRsFnFDPDy_McturgeoR1pWARGS15sdgoHCCCm__BA119RiM48WYAmotYLuZMQWhm5hprBKX3rGnbvU8vV43xDF1Kk_ZQ_Z4_uC1DTbYZc8UPbQA7fqSVvUMZiCbluDxHmIos9sZ2Vw9lShN9M" },
  { id: "5", name: "Havn Armchair", slug: "havn-armchair", price: 1850, category: "Living Room", description: "A generous armchair draped in naturally textured bouclé with a solid walnut base.", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80" },
  { id: "6", name: "Forma Coffee Table", slug: "forma-coffee-table", price: 3600, category: "Living Room", description: "A sculptural coffee table with a white Carrara marble top and brushed brass frame.", image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&q=80" },
  { id: "7", name: "Noir Dining Chair", slug: "noir-dining-chair", price: 980, category: "Dining Room", description: "A refined dining chair upholstered in full-grain leather with a powder-coated steel base.", image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&q=80" },
  { id: "8", name: "Lumi Floor Lamp", slug: "lumi-floor-lamp", price: 1200, category: "Lighting", description: "A slender arc floor lamp in burnished solid oak with a woven rattan shade.", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80" },
  { id: "9", name: "Serene Bed Frame", slug: "serene-bed-frame", price: 5500, category: "Bedroom", description: "A low-profile platform bed frame crafted from hand-oiled solid oak with clean architectural lines.", image: "https://images.unsplash.com/photo-1505693314120-0d443867891c?w=400&q=80" },
  { id: "10", name: "Pebble Side Table", slug: "pebble-side-table", price: 780, category: "Living Room", description: "An organic side table with a hand-cast concrete top and slim black steel legs.", image: "https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=400&q=80" },
  { id: "11", name: "Dusk Velvet Sofa", slug: "dusk-velvet-sofa", price: 5200, category: "Living Room", description: "A three-seater sofa in deep midnight velvet with polished brass legs.", image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&q=80" },
  { id: "12", name: "Arc Pendant Light", slug: "arc-pendant-light", price: 890, category: "Lighting", description: "A hand-blown glass pendant with an aged brass fitting, designed for dining spaces.", image: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=400&q=80" },
  { id: "13", name: "Modo Bookshelf", slug: "modo-bookshelf", price: 2400, category: "Workspace", description: "A modular open bookshelf in smoked solid oak with adjustable shelves.", image: "https://images.unsplash.com/photo-1588854337236-6889d631faa8?w=400&q=80" },
  { id: "14", name: "Haven Dining Table", slug: "haven-dining-table", price: 8900, category: "Dining Room", description: "A ten-seat dining table with a thick live-edge walnut slab on a brushed steel trestle.", image: "https://images.unsplash.com/photo-1577140917170-285929fb55b7?w=400&q=80" },
  { id: "15", name: "Ether Lounge Sofa", slug: "ether-lounge-sofa", price: 6100, category: "Living Room", description: "An ultra-low lounge sofa in performance linen with a walnut platform base.", image: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=400&q=80" },
  { id: "16", name: "Strata Dresser", slug: "strata-dresser", price: 3800, category: "Bedroom", description: "A six-drawer dresser in quarter-sawn white oak with recessed leather pulls.", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80" },
  { id: "17", name: "Cleo Accent Chair", slug: "cleo-accent-chair", price: 1650, category: "Living Room", description: "A petite occasional chair in sienna Italian leather with a polished chrome swivel base.", image: "https://images.unsplash.com/photo-1519947486511-46149fa0a254?w=400&q=80" },
  { id: "18", name: "Slate Media Console", slug: "slate-media-console", price: 2950, category: "Living Room", description: "A wall-mounted media console in matte charcoal lacquer with hidden cable management.", image: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=400&q=80" },
  { id: "19", name: "Ora Nightstand", slug: "ora-nightstand", price: 620, category: "Bedroom", description: "A floating nightstand in brushed white ash with a single-drawer and integrated LED.", image: "https://images.unsplash.com/photo-1505693314120-0d443867891c?w=400&q=80" },
  { id: "20", name: "Plinth Side Table", slug: "plinth-side-table", price: 1400, category: "Living Room", description: "A solid travertine plinth side table with a honed finish and square profile.", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80" },
  { id: "21", name: "Grid Desk", slug: "grid-desk", price: 1980, category: "Workspace", description: "A minimalist writing desk in smoked glass and blackened steel with a cable tray.", image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=80" },
  { id: "22", name: "Woven Lounge Chair", slug: "woven-lounge-chair", price: 1720, category: "Living Room", description: "A wide lounge chair with a hand-woven rattan back and solid teak frame.", image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&q=80" },
  { id: "23", name: "Muse Bench", slug: "muse-bench", price: 1100, category: "Living Room", description: "A sculptural entryway bench in crème bouclé with solid blackened brass legs.", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80" },
  { id: "24", name: "Koto Dining Bench", slug: "koto-dining-bench", price: 1350, category: "Dining Room", description: "A long dining bench upholstered in natural canvas over a white-oiled oak frame.", image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&q=80" },
  { id: "25", name: "Vault Bar Cabinet", slug: "vault-bar-cabinet", price: 4200, category: "Living Room", description: "A lacquered bar cabinet in obsidian black with a mirrored interior and brass hardware.", image: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=400&q=80" },
  { id: "26", name: "Loft Pendant Cluster", slug: "loft-pendant-cluster", price: 1560, category: "Lighting", description: "A cluster of five matte black steel pendants at staggered heights for dramatic effect.", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80" },
  { id: "27", name: "Ria Vanity Mirror", slug: "ria-vanity-mirror", price: 870, category: "Bedroom", description: "An oversized arched mirror with a hand-gilded antique gold frame.", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80" },
  { id: "28", name: "Terra Pot Stand", slug: "terra-pot-stand", price: 340, category: "Living Room", description: "A tiered plant stand in warm terracotta powder coat with a bamboo tray.", image: "https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=400&q=80" },
  { id: "29", name: "Cloud Ottoman", slug: "cloud-ottoman", price: 1290, category: "Living Room", description: "An oversized round ottoman in cloud-white performance bouclé, perfect as a centrepiece.", image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&q=80" },
  { id: "30", name: "Axis Task Chair", slug: "axis-task-chair", price: 2100, category: "Workspace", description: "An ergonomic task chair in saddle leather with an adjustable solid walnut frame.", image: "https://images.unsplash.com/photo-1519947486511-46149fa0a254?w=400&q=80" },
];

function Highlight({ text, query }: { text: string; query: string }) {
  if (!query) return <>{text}</>;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, idx)}
      <span className="text-(--color-primary) font-semibold">
        {text.slice(idx, idx + query.length)}
      </span>
      {text.slice(idx + query.length)}
    </>
  );
}

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = "hidden";
    } else {
      setQuery("");
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const trimmed = query.trim().toLowerCase();
  const results =
    trimmed.length < 2
      ? []
      : ALL_PRODUCTS.filter(
          (p) =>
            p.name.toLowerCase().includes(trimmed) ||
            p.description.toLowerCase().includes(trimmed) ||
            p.category.toLowerCase().includes(trimmed),
        );

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex flex-col">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="relative z-10 bg-(--color-surface) w-full max-h-[80vh] flex flex-col shadow-2xl">
        {/* Input row */}
        <div className="flex items-center gap-4 px-8 md:px-16 border-b border-(--color-outline-variant)/30 h-20">
          <Search size={18} className="text-(--color-on-surface-variant) flex-shrink-0" strokeWidth={1.5} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, materials, styles…"
            className="flex-1 bg-transparent text-body-md text-(--color-primary) placeholder:text-(--color-on-surface-variant) focus:outline-none text-lg"
          />
          <button
            onClick={onClose}
            className="text-(--color-on-surface-variant) hover:text-(--color-primary) transition-colors"
            aria-label="Close search"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Results */}
        <div className="overflow-y-auto px-8 md:px-16 py-8">
          {trimmed.length < 2 ? (
            <div className="py-10">
              <p className="text-label-caps text-(--color-on-surface-variant) tracking-widest mb-8">
                POPULAR CATEGORIES
              </p>
              <div className="flex flex-wrap gap-3">
                {["Living Room", "Dining Room", "Bedroom", "Lighting", "Workspace"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setQuery(cat)}
                    className="px-5 py-2.5 border border-(--color-outline-variant) text-label-caps text-sm text-(--color-on-surface-variant) hover:border-(--color-primary) hover:text-(--color-primary) transition-colors"
                  >
                    {cat.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-display-sm text-(--color-primary) mb-3">No results</p>
              <p className="text-body-md text-(--color-on-surface-variant) mb-8">
                No products found for &ldquo;{query.trim()}&rdquo;
              </p>
              <button
                onClick={() => setQuery("")}
                className="text-label-caps text-(--color-primary) underline underline-offset-4 hover:opacity-60 transition-opacity"
              >
                Clear search
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-6">
                <p className="text-label-caps text-(--color-on-surface-variant) tracking-widest">
                  {results.length} {results.length === 1 ? "RESULT" : "RESULTS"} FOR &ldquo;{query.trim().toUpperCase()}&rdquo;
                </p>
                <Link
                  href={`/collections/all`}
                  onClick={onClose}
                  className="text-label-caps text-sm text-(--color-primary) underline underline-offset-4 hover:opacity-60 transition-opacity"
                >
                  View all
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-5 gap-y-8">
                {results.slice(0, 10).map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    onClick={onClose}
                    className="group"
                  >
                    {/* Image */}
                    <div className="relative aspect-[3/4] overflow-hidden bg-(--color-surface-container) mb-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                      <div className="absolute bottom-0 inset-x-0 p-3 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                        <span className="block w-full text-center py-2 bg-(--color-surface-container-lowest) text-label-caps text-[10px] text-(--color-primary) tracking-widest">
                          VIEW PRODUCT
                        </span>
                      </div>
                    </div>

                    {/* Info */}
                    <p className="text-label-caps text-(--color-on-surface-variant) text-[10px] tracking-widest mb-1">
                      {product.category.toUpperCase()}
                    </p>
                    <p className="text-headline-sm text-(--color-primary) text-sm leading-snug mb-1 truncate">
                      <Highlight text={product.name} query={trimmed} />
                    </p>
                    <p className="text-body-md text-(--color-primary) text-sm">
                      {formatPrice(product.price)}
                    </p>
                  </Link>
                ))}
              </div>

              {results.length > 10 && (
                <div className="mt-10 pt-8 border-t border-(--color-outline-variant)/30 text-center">
                  <p className="text-body-md text-sm text-(--color-on-surface-variant) mb-4">
                    Showing 10 of {results.length} results
                  </p>
                  <Link
                    href={`/collections/all`}
                    onClick={onClose}
                    className="inline-block px-10 py-3.5 border border-(--color-primary) text-label-caps text-(--color-primary) hover:bg-(--color-primary) hover:text-(--color-on-primary) transition-colors duration-300"
                  >
                    VIEW ALL RESULTS
                  </Link>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

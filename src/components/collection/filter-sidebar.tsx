"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";

const PRICE_RANGES = [
  { label: "Under $2,000", min: 0, max: 2000 },
  { label: "$2,000 — $5,000", min: 2000, max: 5000 },
  { label: "$5,000+", min: 5000, max: undefined },
];

const MATERIALS = [
  "Performance Linen",
  "Italian Leather",
  "Velvet",
  "Bouclé",
  "Solid Oak",
  "Marble",
];

const STYLES = ["Modernist", "Mid-Century", "Scandinavian", "Industrial"];

const COLORS = [
  { name: "Beige", hex: "#F5F5DC" },
  { name: "Charcoal", hex: "#1A1A1A" },
  { name: "Sienna", hex: "#A0522D" },
  { name: "Cloud", hex: "#E2E2E2" },
  { name: "Slate", hex: "#2F4F4F" },
  { name: "Tobacco", hex: "#8B4513" },
];

export function FilterSidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const minPriceParam = searchParams.get("minPrice");
  const maxPriceParam = searchParams.get("maxPrice");
  const selectedMaterials = searchParams.get("materials")?.split(",").filter(Boolean) ?? [];
  const selectedStyles = searchParams.get("styles")?.split(",").filter(Boolean) ?? [];
  const selectedColors = searchParams.get("colors")?.split(",").filter(Boolean) ?? [];

  const isPriceRangeSelected = (range: (typeof PRICE_RANGES)[0]) => {
    if (!minPriceParam) return false;
    if (parseInt(minPriceParam, 10) !== range.min) return false;
    if (range.max === undefined) return !maxPriceParam;
    return parseInt(maxPriceParam ?? "", 10) === range.max;
  };

  const updateParams = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      if (value === null || value === "") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    }
    params.set("page", "1");
    router.push(`${pathname}?${params.toString()}`);
  };

  const selectPriceRange = (range: (typeof PRICE_RANGES)[0]) => {
    updateParams({
      minPrice: String(range.min),
      maxPrice: range.max !== undefined ? String(range.max) : null,
    });
  };

  const toggleMaterial = (m: string) => {
    const next = selectedMaterials.includes(m)
      ? selectedMaterials.filter((x) => x !== m)
      : [...selectedMaterials, m];
    updateParams({ materials: next.join(",") || null });
  };

  const toggleStyle = (s: string) => {
    const next = selectedStyles.includes(s)
      ? selectedStyles.filter((x) => x !== s)
      : [...selectedStyles, s];
    updateParams({ styles: next.join(",") || null });
  };

  const toggleColor = (name: string) => {
    const next = selectedColors.includes(name)
      ? selectedColors.filter((x) => x !== name)
      : [...selectedColors, name];
    updateParams({ colors: next.join(",") || null });
  };

  const clearAll = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("minPrice");
    params.delete("maxPrice");
    params.delete("materials");
    params.delete("styles");
    params.delete("colors");
    params.set("page", "1");
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <aside className="w-full md:w-64 flex-shrink-0">
      <div className="sticky top-32 space-y-10">
        {/* Price Filter */}
        <section>
          <h3 className="text-label-caps text-(--color-primary) mb-4 border-b border-(--color-outline-variant)/30 pb-2">
            Price
          </h3>
          <div className="space-y-3">
            {PRICE_RANGES.map((range) => (
              <label
                key={range.label}
                className="flex items-center space-x-3 group cursor-pointer"
              >
                <input
                  type="radio"
                  name="price"
                  className="w-4 h-4 border-(--color-outline) text-(--color-primary) focus:ring-0"
                  onChange={() => selectPriceRange(range)}
                  checked={isPriceRangeSelected(range)}
                />
                <span className="text-body-md text-sm text-(--color-on-surface-variant) group-hover:text-(--color-primary) transition-colors">
                  {range.label}
                </span>
              </label>
            ))}
          </div>
        </section>

        {/* Material Filter */}
        <section>
          <h3 className="text-label-caps text-(--color-primary) mb-4 border-b border-(--color-outline-variant)/30 pb-2">
            Material
          </h3>
          <div className="space-y-3">
            {MATERIALS.map((material) => (
              <label
                key={material}
                className="flex items-center space-x-3 group cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedMaterials.includes(material)}
                  onChange={() => toggleMaterial(material)}
                  className="w-4 h-4 border-(--color-outline) text-(--color-primary) focus:ring-0"
                />
                <span className="text-body-md text-sm text-(--color-on-surface-variant) group-hover:text-(--color-primary) transition-colors">
                  {material}
                </span>
              </label>
            ))}
          </div>
        </section>

        {/* Color Filter */}
        <section>
          <h3 className="text-label-caps text-(--color-primary) mb-4 border-b border-(--color-outline-variant)/30 pb-2">
            Color
          </h3>
          <div className="grid grid-cols-4 gap-2">
            {COLORS.map((color) => (
              <button
                key={color.name}
                title={color.name}
                aria-label={color.name}
                onClick={() => toggleColor(color.name)}
                className="w-8 h-8 border transition-colors"
                style={{
                  backgroundColor: color.hex,
                  borderColor: selectedColors.includes(color.name)
                    ? "var(--color-primary)"
                    : "var(--color-outline-variant)",
                  outlineWidth: selectedColors.includes(color.name) ? 2 : 0,
                  outlineStyle: "solid",
                  outlineColor: "var(--color-primary)",
                  outlineOffset: 2,
                }}
              />
            ))}
          </div>
        </section>

        {/* Style Filter */}
        <section>
          <h3 className="text-label-caps text-(--color-primary) mb-4 border-b border-(--color-outline-variant)/30 pb-2">
            Style
          </h3>
          <div className="space-y-3">
            {STYLES.map((style) => (
              <label
                key={style}
                className="flex items-center space-x-3 group cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedStyles.includes(style)}
                  onChange={() => toggleStyle(style)}
                  className="w-4 h-4 border-(--color-outline) text-(--color-primary) focus:ring-0"
                />
                <span className="text-body-md text-sm text-(--color-on-surface-variant) group-hover:text-(--color-primary) transition-colors">
                  {style}
                </span>
              </label>
            ))}
          </div>
        </section>

        <button
          onClick={clearAll}
          className="w-full py-4 border border-(--color-primary) text-label-caps text-(--color-primary) hover:bg-(--color-primary) hover:text-(--color-on-primary) transition-all duration-300"
        >
          Clear All Filters
        </button>
      </div>
    </aside>
  );
}

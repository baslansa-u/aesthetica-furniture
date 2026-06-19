"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

export function Pagination({ currentPage, totalPages }: PaginationProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const goToPage = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(page));
    router.push(`?${params.toString()}`);
  };

  const pages = Array.from({ length: Math.min(totalPages, 8) }, (_, i) => i + 1);

  return (
    <div className="mt-24 flex items-center justify-center space-x-8">
      <button
        onClick={() => goToPage(currentPage - 1)}
        disabled={currentPage === 1}
        className="group flex items-center space-x-2 text-(--color-on-surface-variant) hover:text-(--color-primary) transition-colors disabled:opacity-30 disabled:pointer-events-none"
      >
        <ChevronLeft size={16} />
        <span className="text-label-caps">Previous</span>
      </button>

      <div className="flex items-center space-x-6">
        {pages.map((page) => (
          <button
            key={page}
            onClick={() => goToPage(page)}
            className={cn(
              "text-label-caps transition-colors",
              page === currentPage
                ? "text-(--color-primary) border-b border-(--color-primary)"
                : "text-(--color-on-surface-variant) hover:text-(--color-primary)"
            )}
          >
            {String(page).padStart(2, "0")}
          </button>
        ))}
        {totalPages > 8 && (
          <span className="text-label-caps text-(--color-on-surface-variant)">
            ...
          </span>
        )}
      </div>

      <button
        onClick={() => goToPage(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="group flex items-center space-x-2 text-(--color-on-surface-variant) hover:text-(--color-primary) transition-colors disabled:opacity-30 disabled:pointer-events-none"
      >
        <span className="text-label-caps">Next</span>
        <ChevronRight size={16} />
      </button>
    </div>
  );
}

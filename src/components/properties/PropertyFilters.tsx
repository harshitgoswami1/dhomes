"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";

const typeOptions = [
  { value: "", label: "All Types" },
  { value: "villa", label: "Villa" },
  { value: "apartment", label: "Apartment" },
  { value: "house", label: "House" },
  { value: "penthouse", label: "Penthouse" },
  { value: "commercial", label: "Commercial" },
  { value: "land", label: "Land" },
];

export function PropertyFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const createQueryString = useCallback(
    (updates: Record<string, string>) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([key, value]) => {
        if (value) {
          params.set(key, value);
        } else {
          params.delete(key);
        }
      });
      return params.toString();
    },
    [searchParams]
  );

  const handleChange = (key: string, value: string) => {
    router.push(`/properties?${createQueryString({ [key]: value })}`, { scroll: false });
  };

  const clearAll = () => router.push("/properties");
  const hasFilters = searchParams.has("type") || searchParams.has("q");

  return (
    <div className="bg-[#111111] border-b border-white/[0.06] sticky top-[73px] z-40">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px] max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="text"
              placeholder="Search name or location..."
              defaultValue={searchParams.get("q") || ""}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  handleChange("q", (event.target as HTMLInputElement).value);
                }
              }}
              className="w-full pl-9 pr-4 py-2.5 text-sm border border-white/[0.08] outline-none focus:border-[#c9a84c] transition-colors duration-200 bg-[#0d0d0d] text-white placeholder:text-white/25"
            />
          </div>

          <select
            value={searchParams.get("type") || ""}
            onChange={(event) => handleChange("type", event.target.value)}
            className="px-4 py-2.5 text-sm border border-white/[0.08] outline-none focus:border-[#c9a84c] transition-colors duration-200 bg-[#0d0d0d] text-white cursor-pointer appearance-none pr-8"
          >
            {typeOptions.map(({ value, label }) => (
              <option key={label} value={value} className="bg-[#1a1a1a] text-white">
                {label}
              </option>
            ))}
          </select>

          {hasFilters && (
            <button
              onClick={clearAll}
              className="flex items-center gap-1.5 px-3 py-2.5 text-sm text-white/50 hover:text-white transition-colors duration-200"
            >
              <X className="w-4 h-4" />
              Clear
            </button>
          )}

          <div className="ml-auto flex items-center gap-1.5 text-xs text-white/30">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filters</span>
          </div>
        </div>
      </div>
    </div>
  );
}

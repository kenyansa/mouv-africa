import { CATEGORY_FILTERS } from '../utils/filter-listings';
import type { CategoryFilter } from '../utils/filter-listings';

interface ListingFiltersProps {
  active: CategoryFilter;
  onChange: (category: CategoryFilter) => void;
}

export function ListingFilters({ active, onChange }: ListingFiltersProps) {
  return (
    <div
      role="group"
      aria-label="Filter by category"
      className="-mx-1 mb-8 hide-scrollbar flex gap-2 overflow-x-auto p-1"
    >
      {CATEGORY_FILTERS.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          aria-pressed={active === value}
          onClick={() => onChange(value)}
          className={`rounded-full border px-4 py-2 text-sm font-semibold whitespace-nowrap transition ${
            active === value
              ? 'border-brand bg-brand text-white'
              : 'border-line bg-white text-muted hover:border-brand'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

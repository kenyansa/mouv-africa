import { CalendarDays, Search, UserRound } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { SubmitEvent } from 'react';

interface ListingSearchProps {
  query: string;
  onQueryChange: (value: string) => void;
  /** Results update as the user types; submitting moves them into view. */
  onSubmit: () => void;
}

export function ListingSearch({ query, onQueryChange, onSubmit }: ListingSearchProps) {
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className="relative z-10 flex flex-col gap-3 rounded-[20px] bg-white p-3 shadow-card md:flex-row md:items-center md:p-2"
    >
      <label className="flex flex-1 items-center gap-3 rounded-xl px-4 py-3 hover:bg-canvas-hover">
        <Search size={19} className="text-accent" />
        <span className="w-full">
          <span className="block text-[11px] font-bold tracking-wider text-brand uppercase">
            Where
          </span>
          <input
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            className="w-full bg-transparent text-sm text-muted outline-none placeholder:text-placeholder"
            placeholder="Search a city or stay"
          />
        </span>
      </label>
      <div className="hidden h-9 w-px bg-line md:block" />
      <UpcomingField icon={CalendarDays} label="When" hint="Add your dates" />
      <UpcomingField icon={UserRound} label="Guests" hint="Add guests" />
      <button
        type="submit"
        className="grid h-12 place-items-center rounded-xl bg-accent px-5 text-white transition hover:bg-accent-dark"
        aria-label="Search"
      >
        <Search size={20} />
      </button>
    </form>
  );
}

interface UpcomingFieldProps {
  icon: LucideIcon;
  label: string;
  hint: string;
}

/** A field that is part of the design but has no booking API behind it yet. */
function UpcomingField({ icon: Icon, label, hint }: UpcomingFieldProps) {
  return (
    <button
      type="button"
      disabled
      title="Coming soon"
      className="flex flex-1 cursor-not-allowed items-center gap-3 rounded-xl px-4 py-3 text-left"
    >
      <Icon size={19} className="text-accent" />
      <span>
        <span className="block text-[11px] font-bold tracking-wider text-brand uppercase">
          {label}
        </span>
        <span className="text-sm text-placeholder">{hint}</span>
      </span>
    </button>
  );
}

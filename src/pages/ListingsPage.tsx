import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { PageContainer } from '@/components/ui/PageContainer';
import {
  ListingFilters,
  ListingGrid,
  ListingSearch,
  filterListings,
  useListings,
} from '@/features/listings';
import type { CategoryFilter } from '@/features/listings';

export function ListingsPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('all');
  const resultsRef = useRef<HTMLElement>(null);
  const { data: listings, isPending, isError, refetch } = useListings();

  const { hash } = useLocation();

  // Loaded cards push lower sections down, so return to the linked section once they render.
  useEffect(() => {
    if (!isPending && hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [isPending, hash]);

  const visibleListings = useMemo(
    () => filterListings(listings ?? [], query, category),
    [listings, query, category]
  );

  const renderResults = () => {
    if (isError) {
      return (
        <EmptyState
          title="We couldn't load listings."
          description="Check your connection and try again."
          action={<Button onClick={() => void refetch()}>Try again</Button>}
        />
      );
    }
    if (!isPending && visibleListings.length === 0) {
      return (
        <EmptyState
          title="No listings match that search."
          description="Try a different city or category."
        />
      );
    }
    return <ListingGrid listings={visibleListings} loading={isPending} />;
  };

  return (
    <PageContainer>
      <title>Mouv Africa | Find a place that feels like you</title>
      <Hero />
      <ListingSearch
        query={query}
        onQueryChange={setQuery}
        onSubmit={() => resultsRef.current?.scrollIntoView()}
      />

      <section id="explore" ref={resultsRef} className="pt-16">
        <p className="mb-2 text-xs font-bold tracking-[.18em] text-accent uppercase">
          Handpicked for you
        </p>
        <h2 className="mb-7 font-display text-3xl tracking-[-.03em] text-brand md:text-4xl">
          Explore stays with soul
        </h2>
        <ListingFilters active={category} onChange={setCategory} />
        {renderResults()}
      </section>

      <About />
    </PageContainer>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden pt-14 pb-12 lg:pt-20 lg:pb-16">
      <div className="pointer-events-none absolute top-4 -right-20 h-64 w-64 rounded-full bg-mint-soft blur-3xl" />
      <div className="relative max-w-3xl">
        <p className="mb-5 flex items-center gap-2 text-xs font-bold tracking-[.22em] text-accent uppercase">
          <span className="h-px w-7 bg-accent" />
          Stay curious, stay local
        </p>
        <h1 className="max-w-2xl font-display text-5xl leading-[1.04] tracking-[-.04em] text-brand md:text-7xl">
          Find a place that feels <em className="text-accent">like you.</em>
        </h1>
        <p className="mt-6 max-w-lg text-base leading-7 text-muted">
          Thoughtful spaces, warm hosts, and the good kind of far away. Your next chapter starts
          here.
        </p>
      </div>
    </section>
  );
}

function About() {
  return (
    <section
      id="about"
      className="mt-24 grid gap-8 border-t border-line pt-12 md:grid-cols-[1fr_2fr] md:items-start"
    >
      <p className="text-xs font-bold tracking-[.18em] text-accent uppercase">The mouv approach</p>
      <div>
        <h2 className="max-w-xl font-display text-3xl leading-tight text-brand">
          Travel is better when it has a point of view.
        </h2>
        <p className="mt-4 max-w-xl text-base leading-7 text-muted">
          We look for the places with a pulse: homes made personal, neighborhoods worth wandering,
          and hosts who know where the good coffee is.
        </p>
      </div>
    </section>
  );
}

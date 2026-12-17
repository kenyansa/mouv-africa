import { useParams } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { PageContainer } from '@/components/ui/PageContainer';
import { ListingDetails, useListing } from '@/features/listings';
import { NotFoundPage } from './NotFoundPage';

export function ListingDetailsPage() {
  const { id = '' } = useParams<{ id: string }>();
  const { data: listing, isPending, isError, refetch } = useListing(id);

  if (listing === null) return <NotFoundPage />;

  return (
    <PageContainer className="max-w-4xl pt-10">
      {isPending && (
        <p role="status" className="py-10 text-center text-muted">
          Loading listing…
        </p>
      )}
      {isError && !listing && (
        <EmptyState
          title="We couldn't load this listing."
          description="Check your connection and try again."
          action={<Button onClick={() => void refetch()}>Try again</Button>}
        />
      )}
      {listing && (
        <>
          <title>{`${listing.name} | Mouv Africa`}</title>
          <ListingDetails listing={listing} />
        </>
      )}
    </PageContainer>
  );
}

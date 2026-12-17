import { Link } from 'react-router-dom';
import { EmptyState } from '@/components/ui/EmptyState';
import { PageContainer } from '@/components/ui/PageContainer';
import { ROUTES } from '@/config/routes';

export function NotFoundPage() {
  return (
    <PageContainer className="max-w-4xl pt-10">
      <title>Not found | Mouv Africa</title>
      <EmptyState
        title="We couldn't find that page."
        description="The listing may have been removed, or the link may be wrong."
        action={
          <Link to={ROUTES.home} className="text-sm font-bold text-accent-dark underline">
            Browse all listings
          </Link>
        }
      />
    </PageContainer>
  );
}

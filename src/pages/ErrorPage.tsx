import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { PageContainer } from '@/components/ui/PageContainer';

/** Shown when a page throws while rendering. */
export function ErrorPage() {
  return (
    <PageContainer className="max-w-4xl pt-20">
      <title>Something went wrong | Mouv Africa</title>
      <EmptyState
        title="Something went wrong."
        description="Reloading the page usually fixes this."
        action={<Button onClick={() => window.location.reload()}>Reload</Button>}
      />
    </PageContainer>
  );
}

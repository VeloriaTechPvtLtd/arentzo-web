import { createPageMetadata, PAGE_SEO } from '@/lib/seo';
import { CancellationPolicyPage } from '@/features/info/ui/pages/CancellationPolicyPage';

export const metadata = createPageMetadata(PAGE_SEO.cancellation);

export default function Page() {
  return <CancellationPolicyPage />;
}

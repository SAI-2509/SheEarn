'use client';

import { use } from 'react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { PortfolioView } from '@/components/portfolio-view';

/** Public creator portfolio - readable without an account so it can be shared. */
export default function PublicPortfolioPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return (
    <>
      <SiteHeader />
      <main id="main" className="container-page py-10">
        <PortfolioView path={`/api/creators/${id}/portfolio`} />
      </main>
      <SiteFooter />
    </>
  );
}

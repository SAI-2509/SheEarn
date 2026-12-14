'use client';

import { use } from 'react';
import { CampaignDetail } from '@/components/campaign-detail';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';

export default function PublicCampaignPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return (
    <>
      <SiteHeader />
      <main id="main" className="container-page py-10">
        <CampaignDetail id={id} backHref="/opportunities" />
      </main>
      <SiteFooter />
    </>
  );
}

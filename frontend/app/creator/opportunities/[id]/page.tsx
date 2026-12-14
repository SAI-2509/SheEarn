'use client';

import { use } from 'react';
import { CampaignDetail } from '@/components/campaign-detail';

export default function CreatorCampaignPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return (
    <div className="container-page py-8">
      <CampaignDetail id={id} backHref="/creator/opportunities" />
    </div>
  );
}

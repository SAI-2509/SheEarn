'use client';

import { use } from 'react';
import { CourseView } from '@/components/course-view';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';

export default function PublicCoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  return (
    <>
      <SiteHeader />
      <main id="main" className="container-page py-10">
        <CourseView slug={slug} backHref="/learn" />
      </main>
      <SiteFooter />
    </>
  );
}

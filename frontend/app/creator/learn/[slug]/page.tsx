'use client';

import { use } from 'react';
import { CourseView } from '@/components/course-view';

export default function CreatorCoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  return (
    <div className="container-page py-8">
      <CourseView slug={slug} backHref="/creator/learn" />
    </div>
  );
}

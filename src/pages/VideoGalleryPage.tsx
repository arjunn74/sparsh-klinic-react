import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { CtaBanner } from '../components/CtaBanner';
import { VideoCard } from '../components/VideoCard';
import { HOME_VIDEOS } from '../data/siteData';

export const VideoGalleryPage: React.FC = () => {
  return (
    <div>
      <PageHeader
        eyebrow="Watch & Learn"
        title="Video Gallery"
        description="Explore hair transplant outcomes, patient education on Androgenetic Alopecia, and in-clinic skin and laser treatments from The Sparsh Klinic."
        breadcrumb="Video Gallery"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {HOME_VIDEOS.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>

      <CtaBanner title="Have questions after watching? Talk to our specialists" />
    </div>
  );
};

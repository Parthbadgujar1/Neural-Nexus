// src/components/dashboard/resource-highlights.tsx
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Skeleton } from '../ui/skeleton';
import { useTranslations } from 'next-intl';

function ResourceSkeleton() {
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Skeleton className="h-48 w-full rounded-lg" />
            <Skeleton className="h-48 w-full rounded-lg" />
            <Skeleton className="h-48 w-full rounded-lg" />
        </div>
    )
}

export default function ResourceHighlights() {
  const t = useTranslations('ResourceHighlights');
  const [videos, setVideos] = useState<ImagePlaceholder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const featuredVideos = PlaceHolderImages.filter((img) =>
      img.id.startsWith('video-')
    ).slice(0, 3);
    setVideos(featuredVideos);
    setLoading(false);
  }, []);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>{t('title')}</CardTitle>
            <CardDescription>
              {t('description')}
            </CardDescription>
          </div>
          <Button variant="outline" asChild>
            <Link href="/resources">
              {t('button')} <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {loading ? <ResourceSkeleton /> : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((video) => (
                <div key={video.id} className="group relative overflow-hidden rounded-lg">
                <Link href="/resources">
                    <Image
                    src={video.imageUrl}
                    alt={video.description}
                    width={600}
                    height={400}
                    data-ai-hint={video.imageHint}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 p-4">
                    <h3 className="font-bold text-lg text-white">{video.description}</h3>
                    <Badge variant="secondary" className="mt-1">{video.id.includes('motivation') ? 'Motivation' : 'Laugh Break'}</Badge>
                    </div>
                </Link>
                </div>
            ))}
            </div>
        )}
      </CardContent>
    </Card>
  );
}

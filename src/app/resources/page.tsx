// src/app/resources/page.tsx
'use client';

import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';

function ResourceGrid({ resources }: { resources: ImagePlaceholder[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {resources.map((video) => (
        <div key={video.id} className="group relative overflow-hidden rounded-lg">
          <Link href={`/resources/${video.id}`}>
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
              <h3 className="font-bold text-lg text-white">
                {video.description}
              </h3>
              <Badge variant="secondary" className="mt-1">
                {video.id.includes('motivation')
                  ? 'Motivation'
                  : 'Laugh Break'}
              </Badge>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
}

export default function ResourcesPage() {
  const allVideos = PlaceHolderImages.filter((img) =>
    img.id.startsWith('video-')
  );
  const motivationalVideos = allVideos.filter((v) => v.id.includes('motivation'));
  const funnyVideos = allVideos.filter((v) => v.id.includes('funny'));

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader>
          <CardTitle>Resource Center</CardTitle>
          <CardDescription>
            Explore articles, videos, and tools to support your mental wellness journey.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="motivation">Motivation</TabsTrigger>
              <TabsTrigger value="funny">Laugh Breaks</TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="mt-4">
              <ResourceGrid resources={allVideos} />
            </TabsContent>
            <TabsContent value="motivation" className="mt-4">
              <ResourceGrid resources={motivationalVideos} />
            </TabsContent>
            <TabsContent value="funny" className="mt-4">
              <ResourceGrid resources={funnyVideos} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}

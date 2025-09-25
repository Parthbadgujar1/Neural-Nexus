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
import {
  PlaceHolderImages,
  type ImagePlaceholder,
} from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';
import { NewsArticle, newsData } from '@/lib/news-data';
import { ExternalLink } from 'lucide-react';
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

function ResourceGrid({ resources }: { resources: ImagePlaceholder[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {resources.map((video) => (
        <div
          key={video.id}
          className="group relative overflow-hidden rounded-lg"
        >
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

function NewsGrid({ articles }: { articles: NewsArticle[] }) {
    const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  return (
    <>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => (
        <Card
          key={article.id}
          className="flex flex-col overflow-hidden transition-all hover:shadow-md"
        >
          <div className="relative aspect-video w-full">
            <Image
              src={article.imageUrl}
              alt={article.title}
              fill
              className="object-cover"
              data-ai-hint={article.imageHint}
            />
          </div>
          <CardHeader>
            <CardTitle>{article.title}</CardTitle>
            <CardDescription>{article.source}</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-sm text-muted-foreground line-clamp-3">
              {article.description}
            </p>
          </CardContent>
          <CardContent>
            <DialogTrigger asChild>
                <Button variant="link" className="p-0 h-auto text-sm font-semibold text-primary hover:underline" onClick={() => setSelectedArticle(article)}>
                    Read more <ExternalLink className="ml-1 h-4 w-4" />
                </Button>
            </DialogTrigger>
          </CardContent>
        </Card>
      ))}
    </div>
     <DialogContent className="max-w-3xl">
        {selectedArticle && (
            <>
            <DialogHeader>
                <div className="relative w-full aspect-video mb-4 overflow-hidden rounded-lg">
                    <Image
                        src={selectedArticle.imageUrl}
                        alt={selectedArticle.title}
                        fill
                        className="object-cover"
                        data-ai-hint={selectedArticle.imageHint}
                    />
                </div>
                <DialogTitle className="text-2xl">{selectedArticle.title}</DialogTitle>
                <DialogDescription>{selectedArticle.source}</DialogDescription>
            </DialogHeader>
            <div>
                <p className="text-muted-foreground">{selectedArticle.description}</p>
                 <a
                    href={selectedArticle.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm font-semibold text-primary hover:underline mt-4"
                    >
                    View Original Source <ExternalLink className="ml-1 h-4 w-4" />
                </a>
            </div>
            </>
        )}
     </DialogContent>
    </>
  );
}

export default function ResourcesPage() {
  const allVideos = PlaceHolderImages.filter((img) =>
    img.id.startsWith('video-')
  );
  const motivationalVideos = allVideos.filter((v) =>
    v.id.includes('motivation')
  );
  const funnyVideos = allVideos.filter((v) => v.id.includes('funny'));

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader>
          <CardTitle>Resource Center</CardTitle>
          <CardDescription>
            Explore articles, videos, and tools to support your mental wellness
            journey.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="motivation">Motivation</TabsTrigger>
              <TabsTrigger value="funny">Laugh Breaks</TabsTrigger>
              <TabsTrigger value="news">Daily News</TabsTrigger>
            </TabsList>
            <Dialog>
                <TabsContent value="all" className="mt-4">
                <ResourceGrid resources={allVideos} />
                </TabsContent>
                <TabsContent value="motivation" className="mt-4">
                <ResourceGrid resources={motivationalVideos} />
                </TabsContent>
                <TabsContent value="funny" className="mt-4">
                <ResourceGrid resources={funnyVideos} />
                </TabsContent>
                <TabsContent value="news" className="mt-4">
                    <NewsGrid articles={newsData} />
                </TabsContent>
            </Dialog>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}

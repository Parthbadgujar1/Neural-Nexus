// src/app/resources/[id]/page.tsx
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

type ResourceDetailPageProps = {
  params: { id: string };
};

export default function ResourceDetailPage({ params }: ResourceDetailPageProps) {
  const { id } = params;

  const resource = PlaceHolderImages.find((img) => img.id === id);

  if (!resource) {
    return (
      <div className="flex flex-col items-center justify-center text-center">
        <Card>
          <CardHeader>
            <CardTitle>Resource Not Found</CardTitle>
            <CardDescription>
              The resource you are looking for does not exist.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/resources">
                <ArrowLeft className="mr-2" />
                Back to Resources
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const isMotivation = resource.id.includes('motivation');

  return (
    <div className="max-w-4xl mx-auto">
       <div className="mb-4">
        <Button asChild variant="outline">
          <Link href="/resources">
            <ArrowLeft className="mr-2" />
            Back to Resources
          </Link>
        </Button>
      </div>
      <Card>
        <CardHeader>
          <div className="relative w-full aspect-video mb-4 overflow-hidden rounded-lg">
             <Image
                src={resource.imageUrl}
                alt={resource.description}
                fill
                className="object-cover"
                data-ai-hint={resource.imageHint}
              />
          </div>
          <CardTitle className="text-3xl">{resource.description}</CardTitle>
          <Badge variant={isMotivation ? 'default' : 'secondary'} className="w-fit">
            {isMotivation ? 'Motivation' : 'Laugh Break'}
          </Badge>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This is a placeholder for the video content or a more detailed article about the resource. 
            For now, enjoy this image and a brief description. In a real application, you could embed a video player here from a service like YouTube or Vimeo.
          </p>
          <p className="mt-4 text-muted-foreground">
            The resource titled &quot;{resource.description}&quot; is designed to provide you with a moment of {isMotivation ? 'inspiration and motivation' : 'levity and fun'}. We hope it helps you on your wellness journey.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

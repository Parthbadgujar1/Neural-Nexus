// src/app/resources/page.tsx
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function ResourcesPage() {
  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader>
          <CardTitle>Resources</CardTitle>
          <CardDescription>
            This is the resources page. Content will be added soon.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Resources content will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}

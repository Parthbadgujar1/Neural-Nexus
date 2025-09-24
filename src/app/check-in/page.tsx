// src/app/check-in/page.tsx
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function CheckInPage() {
  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader>
          <CardTitle>Check-in</CardTitle>
          <CardDescription>
            This is the check-in page. Content will be added soon.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Check-in functionality will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}

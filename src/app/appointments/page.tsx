// src/app/appointments/page.tsx
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function AppointmentsPage() {
  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader>
          <CardTitle>Appointments</CardTitle>
          <CardDescription>
            This is the appointments page. Content will be added soon.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Appointments functionality will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}

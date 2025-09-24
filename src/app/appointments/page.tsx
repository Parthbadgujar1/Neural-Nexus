// src/app/appointments/page.tsx
'use client';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Calendar, Plus } from 'lucide-react';

const upcomingAppointments = [
  {
    id: 1,
    counselor: 'Dr. Emily Carter',
    date: 'August 5, 2024',
    time: '10:00 AM',
    type: 'Video Call',
  },
  {
    id: 2,
    counselor: 'Dr. Ben Miller',
    date: 'August 12, 2024',
    time: '2:30 PM',
    type: 'In-person',
  },
];

const pastAppointments = [
  {
    id: 1,
    counselor: 'Dr. Emily Carter',
    date: 'July 29, 2024',
    time: '10:00 AM',
    type: 'Video Call',
  },
];

export default function AppointmentsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Appointments</h1>
          <p className="text-muted-foreground">
            Manage your upcoming and past sessions.
          </p>
        </div>
        <Button>
          <Plus className="mr-2" />
          Schedule New
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upcoming Appointments</CardTitle>
          <CardDescription>
            Here are your scheduled sessions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="divide-y">
            {upcomingAppointments.map((appt) => (
              <li key={appt.id} className="flex items-center justify-between py-4">
                <div>
                  <p className="font-semibold">{appt.counselor}</p>
                  <p className="text-sm text-muted-foreground">
                    {appt.date} at {appt.time} ({appt.type})
                  </p>
                </div>
                <Button variant="outline">Reschedule</Button>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Past Appointments</CardTitle>
          <CardDescription>
            Review your previous sessions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="divide-y">
            {pastAppointments.map((appt) => (
              <li key={appt.id} className="flex items-center justify-between py-4">
                <div>
                  <p className="font-semibold">{appt.counselor}</p>
                  <p className="text-sm text-muted-foreground">
                    {appt.date} at {appt.time} ({appt.type})
                  </p>
                </div>
                <Button variant="ghost">View Notes</Button>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}

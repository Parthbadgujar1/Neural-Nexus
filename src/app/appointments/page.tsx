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
import { Calendar as CalendarIcon, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { Calendar } from '@/components/ui/calendar';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const appointmentSchema = z.object({
  id: z.number().optional(),
  counselor: z.string({ required_error: 'Please select a counselor.' }),
  date: z.date({ required_error: 'Please select a date.' }),
  time: z.string({ required_error: 'Please select a time.' }),
  type: z.enum(['Video Call', 'In-person'], {
    required_error: 'Please select an appointment type.',
  }),
});

type AppointmentFormValues = z.infer<typeof appointmentSchema>;

const initialCounselors = [
  { 
    id: 1, 
    name: 'Yogesh Tayade', 
    post: 'Stress & Anxiety Specialist', 
    avatarId: 'counselor-yogesh' 
  },
  { 
    id: 2, 
    name: 'Sailee Panchabai', 
    post: 'Mindfulness Coach',
    avatarId: 'counselor-sailee'
  },
  { 
    id: 3, 
    name: 'Komal Kadam',
    post: 'Relationship Counselor',
    avatarId: 'counselor-komal'
  },
];

const initialUpcomingAppointments = [
  {
    id: 1,
    counselor: 'Yogesh Tayade',
    date: new Date(new Date().setDate(new Date().getDate() + 7)),
    time: '10:00 AM',
    type: 'Video Call' as const,
  },
  {
    id: 2,
    counselor: 'Sailee Panchabai',
    date: new Date(new Date().setDate(new Date().getDate() + 14)),
    time: '2:30 PM',
    type: 'In-person' as const,
  },
];

type PastAppointment = AppointmentFormValues & { notes: string };

const initialPastAppointments: PastAppointment[] = [
  {
    id: 3,
    counselor: 'Komal Kadam',
    date: new Date(new Date().setDate(new Date().getDate() - 7)),
    time: '11:00 AM',
    type: 'Video Call' as const,
    notes: 'Discussed strategies for managing stress. Client responded well to mindfulness exercises. Recommended daily 5-minute meditation. Follow-up next week to check progress.'
  },
];

export default function AppointmentsPage() {
  const [upcoming, setUpcoming] = useState(initialUpcomingAppointments);
  const [past, setPast] = useState(initialPastAppointments);
  const [counselors] = useState(initialCounselors);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState<
    AppointmentFormValues | undefined
  >();
  const [isNotesOpen, setIsNotesOpen] = useState(false);
  const [selectedNotes, setSelectedNotes] = useState<PastAppointment | null>(null);

  const form = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
  });

  const handleFormSubmit = (data: AppointmentFormValues) => {
    if (editingAppointment?.id) {
      // Update existing appointment
      setUpcoming(
        upcoming.map((appt) =>
          appt.id === editingAppointment.id ? { ...data, id: appt.id } : appt
        )
      );
    } else {
      // Add new appointment
      const newAppointment = { ...data, id: Date.now() };
      setUpcoming([...upcoming, newAppointment]);
    }
    form.reset();
    setEditingAppointment(undefined);
    setIsFormOpen(false);
  };

  const handleOpenEdit = (appointment: AppointmentFormValues) => {
    setEditingAppointment(appointment);
    form.reset(appointment);
    setIsFormOpen(true);
  };

  const handleCancelAppointment = (id: number) => {
    setUpcoming(upcoming.filter((appt) => appt.id !== id));
  };

  const handleOpenNew = () => {
    form.reset({
        counselor: undefined,
        date: undefined,
        time: undefined,
        type: undefined,
    });
    setEditingAppointment(undefined);
    setIsFormOpen(true);
  };

  const handleViewNotes = (appointment: PastAppointment) => {
    setSelectedNotes(appointment);
    setIsNotesOpen(true);
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Appointments</h1>
          <p className="text-muted-foreground">
            Manage your sessions with our dedicated counselors.
          </p>
        </div>
      </div>
      
      {/* Counselors Section */}
      <Card>
        <CardHeader>
          <CardTitle>Our Counselors</CardTitle>
          <CardDescription>
            Meet our team of professionals ready to support you.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {counselors.map((counselor) => {
            const avatar = PlaceHolderImages.find(img => img.id === counselor.avatarId);
            return (
              <div key={counselor.id} className="flex items-center gap-4 rounded-lg border p-4">
                <Avatar className="h-16 w-16 border-2 border-primary/50">
                  {avatar && <AvatarImage src={avatar.imageUrl} alt={counselor.name} />}
                  <AvatarFallback>{counselor.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-bold">{counselor.name}</p>
                  <p className="text-sm text-muted-foreground">{counselor.post}</p>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
      
      {/* Schedule and Appointments Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upcoming Appointments */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Upcoming Appointments</CardTitle>
                <CardDescription>
                  Here are your scheduled sessions.
                </CardDescription>
              </div>
               <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
                <DialogTrigger asChild>
                  <Button onClick={handleOpenNew}>
                    <Plus className="mr-2" />
                    Schedule New
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>
                      {editingAppointment ? 'Reschedule Appointment' : 'Schedule New Appointment'}
                    </DialogTitle>
                    <DialogDescription>
                      Fill out the details below to book a session.
                    </DialogDescription>
                  </DialogHeader>
                  <Form {...form}>
                    <form
                      id="appointment-form"
                      onSubmit={form.handleSubmit(handleFormSubmit)}
                      className="space-y-4"
                    >
                      <FormField
                        control={form.control}
                        name="counselor"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Counselor</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select a counselor" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {counselors.map((c) => (
                                  <SelectItem key={c.id} value={c.name}>
                                    {c.name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="date"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel>Date</FormLabel>
                            <Popover>
                              <PopoverTrigger asChild>
                                <FormControl>
                                  <Button
                                    variant={'outline'}
                                    className={cn(
                                      'w-full pl-3 text-left font-normal',
                                      !field.value && 'text-muted-foreground'
                                    )}
                                  >
                                    {field.value ? (
                                      format(field.value, 'PPP')
                                    ) : (
                                      <span>Pick a date</span>
                                    )}
                                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                  </Button>
                                </FormControl>
                              </PopoverTrigger>
                              <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                  mode="single"
                                  selected={field.value}
                                  onSelect={field.onChange}
                                  disabled={(date) => date < new Date()}
                                  initialFocus
                                />
                              </PopoverContent>
                            </Popover>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="time"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Time</FormLabel>
                            <FormControl>
                              <Input type="time" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="type"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Type</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select appointment type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="Video Call">Video Call</SelectItem>
                                <SelectItem value="In-person">In-person</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </form>
                  </Form>
                  <DialogFooter>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setIsFormOpen(false);
                        form.reset();
                      }}
                    >
                      Cancel
                    </Button>
                    <Button type="submit" form="appointment-form">
                      {editingAppointment ? 'Save Changes' : 'Schedule'}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              {upcoming.length > 0 ? (
                <ul className="divide-y">
                  {upcoming
                    .sort((a, b) => a.date.getTime() - b.date.getTime())
                    .map((appt) => (
                      <li
                        key={appt.id}
                        className="flex flex-wrap items-center justify-between gap-4 py-4"
                      >
                        <div>
                          <p className="font-semibold">{appt.counselor}</p>
                          <p className="text-sm text-muted-foreground">
                            {format(appt.date, 'MMMM d, yyyy')} at {appt.time} (
                            {appt.type})
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleOpenEdit(appt)}
                          >
                            Reschedule
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="destructive" size="icon">
                                    <Trash2 />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                    This action cannot be undone. This will permanently cancel your appointment.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Back</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => handleCancelAppointment(appt.id)}>
                                        Yes, cancel it
                                    </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </li>
                    ))}
                </ul>
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  You have no upcoming appointments.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
        {/* Past Appointments */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Past Appointments</CardTitle>
              <CardDescription>Review your previous sessions.</CardDescription>
            </CardHeader>
            <CardContent>
              {past.length > 0 ? (
                <ul className="divide-y">
                  {past
                    .sort((a, b) => b.date.getTime() - a.date.getTime())
                    .map((appt) => (
                      <li
                        key={appt.id}
                        className="flex flex-wrap items-center justify-between gap-4 py-4"
                      >
                        <div>
                          <p className="font-semibold">{appt.counselor}</p>
                          <p className="text-sm text-muted-foreground">
                            {format(appt.date, 'MMMM d, yyyy')}
                          </p>
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => handleViewNotes(appt)}>View Notes</Button>
                      </li>
                    ))}
                </ul>
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  You have no past appointments.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
      
      {/* Notes Dialog */}
      <Dialog open={isNotesOpen} onOpenChange={setIsNotesOpen}>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Session Notes</DialogTitle>
                {selectedNotes && (
                    <DialogDescription>
                        For your appointment with {selectedNotes.counselor} on {format(selectedNotes.date, 'MMMM d, yyyy')}.
                    </DialogDescription>
                )}
            </DialogHeader>
            <div className="prose prose-sm max-w-none rounded-md border bg-muted/50 p-4">
               <p>{selectedNotes?.notes}</p>
            </div>
            <DialogFooter>
                <Button onClick={() => setIsNotesOpen(false)}>Close</Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

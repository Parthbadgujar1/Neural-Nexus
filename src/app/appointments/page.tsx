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
import { Calendar as CalendarIcon, Edit, Plus, Trash2, User } from 'lucide-react';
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
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';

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

const counselorSchema = z.object({
    id: z.number().optional(),
    name: z.string().min(1, "Name is required."),
    post: z.string().min(1, "Post is required."),
    bio: z.string().optional(),
});

type CounselorFormValues = z.infer<typeof counselorSchema>;

const initialCounselors = [
  { 
    id: 1, 
    name: 'Yogesh Tayade', 
    post: 'Stress & Anxiety Specialist', 
    bio: 'Yogesh is an expert in cognitive-behavioral therapy and helps clients develop coping strategies for stress and anxiety.'
  },
  { 
    id: 2, 
    name: 'Sailee Panchabai', 
    post: 'Mindfulness Coach',
    bio: 'Sailee specializes in mindfulness-based stress reduction and guides clients to live more presently and peacefully.'
  },
  { 
    id: 3, 
    name: 'Komal Kadam',
    post: 'Relationship Counselor',
    bio: 'Komal focuses on communication and connection, helping individuals and couples build healthier relationships.'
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

const avatarColors = [
  'bg-blue-200 text-blue-800',
  'bg-green-200 text-green-800',
  'bg-yellow-200 text-yellow-800',
  'bg-orange-200 text-orange-800',
  'bg-purple-200 text-purple-800',
  'bg-pink-200 text-pink-800'
];

export default function AppointmentsPage() {
  const [upcoming, setUpcoming] = useState(initialUpcomingAppointments);
  const [past, setPast] = useState(initialPastAppointments);
  const [counselors, setCounselors] = useState(initialCounselors);
  
  const [isAppointmentFormOpen, setIsAppointmentFormOpen] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState<AppointmentFormValues | undefined>();
  
  const [isCounselorFormOpen, setIsCounselorFormOpen] = useState(false);
  const [editingCounselor, setEditingCounselor] = useState<CounselorFormValues | undefined>();

  const [isCounselorInfoOpen, setIsCounselorInfoOpen] = useState(false);
  const [selectedCounselor, setSelectedCounselor] = useState<CounselorFormValues | null>(null);

  const [isNotesOpen, setIsNotesOpen] = useState(false);
  const [selectedNotes, setSelectedNotes] = useState<PastAppointment | null>(null);

  const appointmentForm = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
  });

  const counselorForm = useForm<CounselorFormValues>({
    resolver: zodResolver(counselorSchema),
  });

  const handleAppointmentFormSubmit = (data: AppointmentFormValues) => {
    if (editingAppointment?.id) {
      setUpcoming(
        upcoming.map((appt) =>
          appt.id === editingAppointment.id ? { ...data, id: appt.id } : appt
        )
      );
    } else {
      const newAppointment = { ...data, id: Date.now() };
      setUpcoming([...upcoming, newAppointment]);
    }
    appointmentForm.reset();
    setEditingAppointment(undefined);
    setIsAppointmentFormOpen(false);
  };
  
  const handleCounselorFormSubmit = (data: CounselorFormValues) => {
    if (editingCounselor?.id) {
      setCounselors(
        counselors.map((c) =>
          c.id === editingCounselor.id ? { ...data, id: c.id } : c
        )
      );
    } else {
      const newCounselor = { ...data, id: Date.now() };
      setCounselors([...counselors, newCounselor]);
    }
    counselorForm.reset();
    setEditingCounselor(undefined);
    setIsCounselorFormOpen(false);
  };

  const handleOpenEditAppointment = (appointment: AppointmentFormValues) => {
    setEditingAppointment(appointment);
    appointmentForm.reset(appointment);
    setIsAppointmentFormOpen(true);
  };

  const handleCancelAppointment = (id: number) => {
    setUpcoming(upcoming.filter((appt) => appt.id !== id));
  };
  
  const handleOpenNewAppointment = () => {
    appointmentForm.reset({ counselor: undefined, date: undefined, time: undefined, type: undefined });
    setEditingAppointment(undefined);
    setIsAppointmentFormOpen(true);
  };

  const handleViewNotes = (appointment: PastAppointment) => {
    setSelectedNotes(appointment);
    setIsNotesOpen(true);
  };
  
  const handleViewCounselorInfo = (counselor: CounselorFormValues) => {
    setSelectedCounselor(counselor);
    setIsCounselorInfoOpen(true);
  }

  const handleOpenNewCounselor = () => {
    counselorForm.reset({ name: '', post: '', bio: '' });
    setEditingCounselor(undefined);
    setIsCounselorFormOpen(true);
  }

  const handleOpenEditCounselor = (counselor: CounselorFormValues) => {
    setEditingCounselor(counselor);
    counselorForm.reset(counselor);
    setIsCounselorInfoOpen(false);
    setIsCounselorFormOpen(true);
  }

  const handleDeleteCounselor = (id: number) => {
    setCounselors(counselors.filter((c) => c.id !== id));
    setIsCounselorInfoOpen(false);
  }
  
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('');
  }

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
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Our Counselors</CardTitle>
            <CardDescription>
              Meet our team of professionals ready to support you.
            </CardDescription>
          </div>
           <Dialog open={isCounselorFormOpen} onOpenChange={setIsCounselorFormOpen}>
            <DialogTrigger asChild>
              <Button onClick={handleOpenNewCounselor}>
                <Plus className="mr-2" />
                Add Counselor
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingCounselor ? 'Edit Counselor' : 'Add New Counselor'}</DialogTitle>
              </DialogHeader>
              <Form {...counselorForm}>
                <form id="counselor-form" onSubmit={counselorForm.handleSubmit(handleCounselorFormSubmit)} className="space-y-4">
                  <FormField control={counselorForm.control} name="name" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl><Input placeholder="e.g. Jane Doe" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={counselorForm.control} name="post" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Specialty / Post</FormLabel>
                      <FormControl><Input placeholder="e.g. Mindfulness Coach" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={counselorForm.control} name="bio" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Bio</FormLabel>
                      <FormControl><Textarea placeholder="A short bio about the counselor..." {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </form>
              </Form>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCounselorFormOpen(false)}>Cancel</Button>
                <Button type="submit" form="counselor-form">{editingCounselor ? 'Save Changes' : 'Add Counselor'}</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {counselors.map((counselor, index) => (
            <div key={counselor.id} className="flex items-center gap-4 rounded-lg border p-4 cursor-pointer hover:bg-accent transition-colors" onClick={() => handleViewCounselorInfo(counselor)}>
              <Avatar className={cn("h-16 w-16 text-xl", avatarColors[index % avatarColors.length])}>
                <AvatarFallback>{getInitials(counselor.name)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-bold">{counselor.name}</p>
                <p className="text-sm text-muted-foreground">{counselor.post}</p>
              </div>
            </div>
          ))}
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
                <CardDescription>Here are your scheduled sessions.</CardDescription>
              </div>
               <Dialog open={isAppointmentFormOpen} onOpenChange={setIsAppointmentFormOpen}>
                <DialogTrigger asChild>
                  <Button onClick={handleOpenNewAppointment}><Plus className="mr-2" />Schedule New</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{editingAppointment ? 'Reschedule Appointment' : 'Schedule New Appointment'}</DialogTitle>
                    <DialogDescription>Fill out the details below to book a session.</DialogDescription>
                  </DialogHeader>
                  <Form {...appointmentForm}>
                    <form id="appointment-form" onSubmit={appointmentForm.handleSubmit(handleAppointmentFormSubmit)} className="space-y-4">
                      <FormField control={appointmentForm.control} name="counselor" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Counselor</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger><SelectValue placeholder="Select a counselor" /></SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {counselors.map((c) => (<SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )} />
                      <FormField control={appointmentForm.control} name="date" render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel>Date</FormLabel>
                            <Popover>
                              <PopoverTrigger asChild>
                                <FormControl>
                                  <Button variant={'outline'} className={cn('w-full pl-3 text-left font-normal', !field.value && 'text-muted-foreground')}>
                                    {field.value ? (format(field.value, 'PPP')) : (<span>Pick a date</span>)}
                                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                  </Button>
                                </FormControl>
                              </PopoverTrigger>
                              <PopoverContent className="w-auto p-0" align="start">
                                <Calendar mode="single" selected={field.value} onSelect={field.onChange} disabled={(date) => date < new Date()} initialFocus />
                              </PopoverContent>
                            </Popover>
                            <FormMessage />
                          </FormItem>
                        )} />
                      <FormField control={appointmentForm.control} name="time" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Time</FormLabel>
                            <FormControl><Input type="time" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                      <FormField control={appointmentForm.control} name="type" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Type</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger><SelectValue placeholder="Select appointment type" /></SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="Video Call">Video Call</SelectItem>
                                <SelectItem value="In-person">In-person</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )} />
                    </form>
                  </Form>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => { setIsAppointmentFormOpen(false); appointmentForm.reset(); }}>Cancel</Button>
                    <Button type="submit" form="appointment-form">{editingAppointment ? 'Save Changes' : 'Schedule'}</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              {upcoming.length > 0 ? (
                <ul className="divide-y">
                  {upcoming.sort((a, b) => a.date.getTime() - b.date.getTime()).map((appt) => (
                      <li key={appt.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
                        <div>
                          <p className="font-semibold">{appt.counselor}</p>
                          <p className="text-sm text-muted-foreground">
                            {format(appt.date, 'MMMM d, yyyy')} at {appt.time} ({appt.type})
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => handleOpenEditAppointment(appt)}>Reschedule</Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild><Button variant="destructive" size="sm">Cancel</Button></AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                    <AlertDialogDescription>This action cannot be undone. This will permanently cancel your appointment.</AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Back</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => handleCancelAppointment(appt.id)}>Yes, cancel it</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </li>
                    ))}
                </ul>
              ) : (
                <p className="text-center text-muted-foreground py-8">You have no upcoming appointments.</p>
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
                  {past.sort((a, b) => b.date.getTime() - a.date.getTime()).map((appt) => (
                      <li key={appt.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
                        <div>
                          <p className="font-semibold">{appt.counselor}</p>
                          <p className="text-sm text-muted-foreground">{format(appt.date, 'MMMM d, yyyy')}</p>
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => handleViewNotes(appt)}>View Notes</Button>
                      </li>
                    ))}
                </ul>
              ) : (
                <p className="text-center text-muted-foreground py-8">You have no past appointments.</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
      
      {/* Counselor Info Dialog */}
      <Dialog open={isCounselorInfoOpen} onOpenChange={setIsCounselorInfoOpen}>
          <DialogContent>
              <DialogHeader>
                  <div className="flex items-center gap-4">
                      <Avatar className={cn("h-20 w-20 text-2xl", selectedCounselor ? avatarColors[counselors.findIndex(c => c.id === selectedCounselor.id) % avatarColors.length] : '')}>
                          <AvatarFallback>{selectedCounselor ? getInitials(selectedCounselor.name) : ''}</AvatarFallback>
                      </Avatar>
                      <div>
                          <DialogTitle className="text-2xl">{selectedCounselor?.name}</DialogTitle>
                          <DialogDescription>{selectedCounselor?.post}</DialogDescription>
                      </div>
                  </div>
              </DialogHeader>
              <div className="prose prose-sm max-w-none rounded-md border bg-muted/50 p-4">
                  <p>{selectedCounselor?.bio || "No biography provided."}</p>
              </div>
              <DialogFooter className="sm:justify-between">
                  <AlertDialog>
                      <AlertDialogTrigger asChild>
                          <Button variant="destructive" className="sm:mr-auto"><Trash2 className="mr-2"/>Delete</Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                          <AlertDialogHeader>
                              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                              <AlertDialogDescription>This action cannot be undone. This will permanently delete the counselor and all their associated data.</AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={() => handleDeleteCounselor(selectedCounselor!.id!)}>Yes, delete</AlertDialogAction>
                          </AlertDialogFooter>
                      </AlertDialogContent>
                  </AlertDialog>
                  <div className="flex gap-2">
                      <Button variant="outline" onClick={() => setIsCounselorInfoOpen(false)}>Close</Button>
                      <Button onClick={() => handleOpenEditCounselor(selectedCounselor!)}><Edit className="mr-2"/>Edit</Button>
                  </div>
              </DialogFooter>
          </DialogContent>
      </Dialog>
      
      {/* Notes Dialog */}
      <Dialog open={isNotesOpen} onOpenChange={setIsNotesOpen}>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Session Notes</DialogTitle>
                {selectedNotes && (<DialogDescription>For your appointment with {selectedNotes.counselor} on {format(selectedNotes.date, 'MMMM d, yyyy')}.</DialogDescription>)}
            </DialogHeader>
            <div className="prose prose-sm max-w-none rounded-md border bg-muted/50 p-4">
               <p>{selectedNotes?.notes}</p>
            </div>
            <DialogFooter><Button onClick={() => setIsNotesOpen(false)}>Close</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// src/app/settings/page.tsx
'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import {useEffect, useState} from 'react';
import Link from 'next/link';
import { Switch } from '@/components/ui/switch';

const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email(),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export default function SettingsPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: '',
      email: '',
    },
  });

  useEffect(() => {
    const storedName = localStorage.getItem('userName') || 'User';
    form.reset({
        name: storedName,
        email: 'user@example.com'
    });
  }, [form]);
  
  const onSubmit = async (data: ProfileFormValues) => {
    setLoading(true);
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    localStorage.setItem('userName', data.name);
    window.dispatchEvent(new Event('storage'));
    setLoading(false);
    toast({
      title: 'Profile Updated',
      description: 'Your changes have been saved successfully.',
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account and app settings.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>
            This information will be displayed on your profile. You can edit it on the profile page.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
             <div className="space-y-2">
                <FormLabel>Name</FormLabel>
                <Input value={form.watch('name')} disabled />
             </div>
             <div className="space-y-2">
                <FormLabel>Email</FormLabel>
                <Input value={form.watch('email')} disabled />
              </div>
              <Button asChild variant="outline">
                <Link href="/profile">Edit Profile</Link>
              </Button>
          </form>
        </CardContent>
      </Card>
       <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>
            Manage your notification preferences.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
           <div className="flex items-center justify-between rounded-lg border p-4">
              <div>
                <h3 className="font-medium">Daily Reminders</h3>
                <p className="text-sm text-muted-foreground">Receive a notification to complete your daily reflection.</p>
              </div>
              <Switch />
           </div>
           <div className="flex items-center justify-between rounded-lg border p-4">
              <div>
                <h3 className="font-medium">Challenge Updates</h3>
                <p className="text-sm text-muted-foreground">Get notified about new wellness challenges.</p>
              </div>
              <Switch defaultChecked/>
           </div>
        </CardContent>
      </Card>
    </div>
  );
}

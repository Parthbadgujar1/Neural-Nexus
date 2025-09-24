'use client';

import { useState } from 'react';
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
import { Button } from '@/components/ui/button';
import { LifeBuoy } from 'lucide-react';

export default function SosButton() {
  const [isOpen, setIsOpen] = useState(false);

  const handleSos = () => {
    // In a real app, this would trigger the SOS flow.
    console.log('SOS Triggered!');
    setIsOpen(false);
    // Here you would call a server action or API to trigger notifications.
  };

  return (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      <AlertDialogTrigger asChild>
        <Button
          variant="destructive"
          size="lg"
          className="fixed bottom-6 right-6 z-20 h-16 w-16 rounded-full shadow-lg"
          aria-label="SOS Emergency Button"
        >
          <LifeBuoy className="h-8 w-8" />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you in a crisis?</AlertDialogTitle>
          <AlertDialogDescription>
            This will immediately alert your designated emergency contacts and on-call counselors. Only use this in a real emergency.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleSos}>
            Yes, I need help now
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

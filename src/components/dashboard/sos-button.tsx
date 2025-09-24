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
import { LifeBuoy, Phone, Users, ShieldAlert } from 'lucide-react';
import { Separator } from '../ui/separator';

const emergencyContacts = [
    { name: 'National Crisis and Suicide Lifeline', number: '988', tel: '988' },
    { name: 'Emergency Services', number: '911', tel: '911' },
    { name: 'Your Designated Friend', number: '123-456-7890', tel: '123-456-7890' },
    { name: 'Your Designated Family Member', number: '098-765-4321', tel: '098-765-4321' },
]

export default function SosButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [showContacts, setShowContacts] = useState(false);

  const handleSos = () => {
    // In a real app, this would trigger the SOS flow.
    console.log('SOS Triggered!');
    setShowContacts(true);
    // Here you would call a server action or API to trigger notifications.
  };

  const handleClose = () => {
    setIsOpen(false);
    // Add a delay to reset the contact view after the dialog closes
    setTimeout(() => {
        setShowContacts(false);
    }, 300);
  }

  return (
    <AlertDialog open={isOpen} onOpenChange={handleClose}>
      <AlertDialogTrigger asChild>
        <Button
          variant="destructive"
          size="lg"
          className="fixed bottom-6 right-6 z-20 h-16 w-16 rounded-full shadow-lg"
          aria-label="SOS Emergency Button"
          onClick={() => setIsOpen(true)}
        >
          <LifeBuoy className="h-8 w-8" />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent onEscapeKeyDown={handleClose}>
        {!showContacts ? (
            <>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you in a crisis?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This will immediately alert your designated emergency contacts and on-call counselors. Only use this in a real emergency.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel onClick={handleClose}>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleSos}>
                        Yes, I need help now
                    </AlertDialogAction>
                </AlertDialogFooter>
            </>
        ) : (
            <>
                <AlertDialogHeader>
                    <AlertDialogTitle className="flex items-center gap-2"><ShieldAlert className="text-destructive"/>Get Help Immediately</AlertDialogTitle>
                    <AlertDialogDescription>
                        Use the buttons below to call for help. Your safety is the priority.
                    </AlertDialogDescription>
                </AlertDialogHeader>

                <div className="space-y-4 py-4">
                    {emergencyContacts.map((contact, index) => (
                        <div key={index} className="flex items-center justify-between gap-4 rounded-lg border p-4">
                           <div className="flex items-center gap-4">
                             {contact.name.includes("Lifeline") || contact.name.includes("Services") ? (
                                <Users className="h-6 w-6 text-muted-foreground"/>
                             ) : (
                                <Users className="h-6 w-6 text-muted-foreground"/>
                             )}
                             <div>
                               <p className="font-semibold">{contact.name}</p>
                               <p className="text-sm text-muted-foreground">{contact.number}</p>
                             </div>
                           </div>
                           <Button asChild size="sm">
                             <a href={`tel:${contact.tel}`}>
                               <Phone className="mr-2"/> Call Now
                             </a>
                           </Button>
                        </div>
                    ))}
                </div>

                <AlertDialogFooter>
                    <AlertDialogCancel onClick={handleClose}>Close</AlertDialogCancel>
                </AlertDialogFooter>
            </>
        )}

      </AlertDialogContent>
    </AlertDialog>
  );
}

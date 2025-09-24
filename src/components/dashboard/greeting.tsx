'use client';

import { useAuth } from '@/hooks/use-auth';
import { useEffect, useState } from 'react';

export default function Greeting() {
  const [greeting, setGreeting] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    const getGreeting = () => {
      const hours = new Date().getHours();
      if (hours < 12) return 'Good Morning';
      if (hours < 18) return 'Good Afternoon';
      return 'Good Evening';
    };
    setGreeting(getGreeting());
  }, []);
  
  const displayName = user?.displayName?.split(' ')[0] || 'there';

  if (!greeting) {
    return (
        <div>
            <div className="h-9 w-64 animate-pulse rounded-md bg-muted"></div>
            <div className="mt-2 h-6 w-80 animate-pulse rounded-md bg-muted"></div>
        </div>
    )
  }

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">{greeting}, {displayName}!</h1>
      <p className="text-muted-foreground">
        Here's a look at your wellness space for today.
      </p>
    </div>
  );
}

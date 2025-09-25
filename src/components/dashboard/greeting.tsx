'use client';

import { useEffect, useState } from 'react';

export default function Greeting() {
  const [greeting, setGreeting] = useState('');
  const [displayName, setDisplayName] = useState('there');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);
  
  useEffect(() => {
    if (isMounted) {
      const getGreeting = () => {
        const hours = new Date().getHours();
        if (hours < 12) return 'Good Morning';
        if (hours < 18) return 'Good Afternoon';
        return 'Good Evening';
      };
      setGreeting(getGreeting());
      const storedName = localStorage.getItem('userName');
      if(storedName) {
        setDisplayName(storedName.split(' ')[0]);
      } else {
        setDisplayName('there');
      }

      const handleStorageChange = () => {
        const storedName = localStorage.getItem('userName');
        if (storedName) {
          setDisplayName(storedName.split(' ')[0]);
        } else {
          setDisplayName('there');
        }
      };

      window.addEventListener('storage', handleStorageChange);
      return () => {
        window.removeEventListener('storage', handleStorageChange);
      };
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMounted]);
  
  if (!isMounted || !greeting) {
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

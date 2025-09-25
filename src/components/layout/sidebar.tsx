// src/components/layout/sidebar.tsx
'use client';

import {
  Bot,
  BrainCircuit,
  Calendar,
  ClipboardList,
  Home,
  LifeBuoy,
  Settings,
  Video,
  Zap,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  SidebarGroup,
} from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useEffect, useState } from 'react';

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/check-in', label: 'Reflection', icon: ClipboardList },
  { href: '/chatbot', label: 'Chatbot', icon: Bot },
  { href: '/challenges', label: 'Challenges', icon: Zap },
  { href: '/resources', label: 'Resources', icon: Video },
  { href: '/appointments', label: 'Appointments', icon: Calendar },
];

export default function AppSidebar() {
  const pathname = usePathname();
  const [userAvatar, setUserAvatar] = useState<string | undefined>();
  const [userName, setUserName] = useState('User');
  
  useEffect(() => {
    const avatar = PlaceHolderImages.find(img => img.id === 'user-avatar');
    if (avatar) {
      setUserAvatar(avatar.imageUrl);
    }
    const storedName = localStorage.getItem('userName');
    if (storedName) {
      setUserName(storedName);
    }
  }, [])

  useEffect(() => {
    const handleStorageChange = () => {
      const storedName = localStorage.getItem('userName');
      if (storedName) {
        setUserName(storedName);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);
  
  const getInitials = (name?: string | null) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  return (
    <div className="flex h-full flex-col">
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <BrainCircuit className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold">Neural Nexus</span>
        </div>
      </SidebarHeader>

      <div className="flex-1 overflow-y-auto">
        <SidebarGroup>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </div>

      <SidebarFooter className="mt-auto">
        <Separator className="my-2" />
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={pathname === '/settings'} tooltip="Settings">
              <Link href="/settings">
                <Avatar className="h-7 w-7">
                  {userAvatar && <AvatarImage src={userAvatar} alt={'User Avatar'} />}
                  <AvatarFallback>{getInitials(userName)}</AvatarFallback>
                </Avatar>
                <span>{userName}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </div>
  );
}

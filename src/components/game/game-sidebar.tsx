"use client";

import { 
  Home, 
  Sword, 
  Book, 
  Trophy, 
  User, 
  BarChart, 
  Settings, 
  MessageSquare,
  ShieldAlert,
  Calendar,
  Users
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";

const menuItems = [
  { icon: Home, label: "Dashboard", href: "/" },
  { icon: Book, label: "Quests", href: "/quests" },
  { icon: ShieldAlert, label: "Boss Battles", href: "/boss" },
  { icon: Calendar, label: "Campus Events", href: "/events" },
  { icon: Users, label: "Guilds", href: "/guilds" },
  { icon: User, label: "Character", href: "/character" },
  { icon: Trophy, label: "Achievements", href: "/achievements" },
  { icon: BarChart, label: "Leaderboard", href: "/leaderboard" },
];

export function GameSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar className="border-r border-white/5">
      <SidebarHeader className="p-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center font-headline font-bold text-white shadow-lg shadow-primary/20">
            CQ
          </div>
          <span className="font-headline font-bold text-lg tracking-tight">CampusQuest</span>
        </div>
      </SidebarHeader>
      <SidebarContent className="px-3">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-6 rounded-xl transition-all duration-200",
                  pathname === item.href 
                    ? "bg-primary/10 text-primary hover:bg-primary/20" 
                    : "text-muted-foreground hover:bg-white/5 hover:text-white"
                )}
              >
                <Link href={item.href}>
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-6">
        <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
          <p className="text-xs text-muted-foreground mb-1 uppercase tracking-widest font-bold">Current Guild</p>
          <div className="flex items-center gap-2">
            <Sword className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold">Algorithms Guild</span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
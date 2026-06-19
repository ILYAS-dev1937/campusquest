"use client";

import React from 'react';
import { SidebarProvider } from "@/components/ui/sidebar";
import { GameSidebar } from "@/components/game/game-sidebar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Calendar, 
  MapPin, 
  Users, 
  Sparkles, 
  Zap, 
  Clock,
  ArrowUpRight
} from "lucide-react";

const campusEvents = [
  {
    id: 1,
    title: "Hackathon of Heroes",
    location: "Engineering Hall",
    date: "Dec 12 - 14",
    participants: 128,
    progress: 65,
    reward: "Exclusive 'Code Master' Badge",
    type: "Major Event",
    description: "Team up to build an application in 48 hours. Earn massive XP and guild reputation."
  },
  {
    id: 2,
    title: "Library Study Marathon",
    location: "Main Library",
    date: "Every Friday",
    participants: 450,
    progress: 82,
    reward: "Double Knowledge XP",
    type: "Community Quest",
    description: "Join fellow scholars for a group focus session. Unlock collective study bonuses."
  },
  {
    id: 3,
    title: "Career Workshop: AI Future",
    location: "Career Center",
    date: "Tomorrow, 2:00 PM",
    participants: 85,
    progress: 0,
    reward: "+20 Career Power",
    type: "Seminar",
    description: "Learn how AI is changing the job market. Attend to unlock new quest categories."
  }
];

export default function EventsPage() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background">
        <GameSidebar />
        <main className="flex-1 p-6 md:p-10 overflow-y-auto">
          <div className="max-w-5xl mx-auto space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <h1 className="text-4xl font-headline font-bold text-white tracking-tight">Campus Events</h1>
                <p className="text-muted-foreground">Limited-time world events happening across the university realm.</p>
              </div>
              <Button className="bg-primary hover:bg-primary/90 rounded-2xl px-8 h-14 font-headline font-bold text-lg gap-2">
                <Plus className="w-5 h-5" /> Host Event
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-8">
              {campusEvents.map((event) => (
                <Card key={event.id} className="bg-card/40 border-white/5 hover:border-primary/50 transition-all overflow-hidden group">
                  <CardContent className="p-0">
                    <div className="flex flex-col md:flex-row">
                      {/* Event Banner/Image Placeholder */}
                      <div className="md:w-64 h-48 md:h-auto relative overflow-hidden bg-primary/10">
                        <div className="absolute inset-0 flex items-center justify-center opacity-20 group-hover:scale-110 transition-transform duration-500">
                          <Sparkles className="w-24 h-24 text-primary" />
                        </div>
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-primary/20 text-primary border-none font-bold">{event.type}</Badge>
                        </div>
                      </div>
                      
                      <div className="flex-1 p-8 space-y-6">
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                          <div>
                            <h3 className="text-2xl font-headline font-bold text-white mb-2">{event.title}</h3>
                            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                              <div className="flex items-center gap-1.5">
                                <MapPin className="w-4 h-4 text-primary" />
                                {event.location}
                              </div>
                              <div className="flex items-center gap-1.5">
                                <Calendar className="w-4 h-4 text-secondary" />
                                {event.date}
                              </div>
                              <div className="flex items-center gap-1.5">
                                <Users className="w-4 h-4 text-emerald-400" />
                                {event.participants} Participating
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-[10px] uppercase font-bold text-primary tracking-widest mb-1">Potential Reward</p>
                            <p className="text-sm font-bold text-white">{event.reward}</p>
                          </div>
                        </div>

                        <p className="text-muted-foreground leading-relaxed">{event.description}</p>

                        <div className="pt-4 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
                          <div className="w-full md:w-64 space-y-2">
                            <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                              <span className="text-muted-foreground">Quest Progress</span>
                              <span className="text-white">{event.progress}%</span>
                            </div>
                            <Progress value={event.progress} className="h-2 bg-white/5" />
                          </div>
                          <Button className="w-full md:w-auto px-10 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 font-bold gap-2">
                            Participate <ArrowUpRight className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}

function Plus({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    </svg>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}
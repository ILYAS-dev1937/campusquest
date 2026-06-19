"use client";

import React from 'react';
import { SidebarProvider } from "@/components/ui/sidebar";
import { GameSidebar } from "@/components/game/game-sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Trophy, 
  Medal, 
  Crown, 
  Users, 
  TrendingUp,
  ArrowUp,
  ArrowDown,
  Minus
} from "lucide-react";

const topUsers = [
  { rank: 1, name: "Sarah Jenkins", level: 42, xp: "12,450", guild: "Algorithms Guild", avatar: "https://picsum.photos/seed/p1/100/100", trend: "up" },
  { rank: 2, name: "Marcus Chen", level: 40, xp: "11,800", guild: "AI Innovators", avatar: "https://picsum.photos/seed/p2/100/100", trend: "down" },
  { rank: 3, name: "Alex Thorne", level: 38, xp: "10,900", guild: "Freshman Warriors", avatar: "https://picsum.photos/seed/p3/100/100", trend: "up" },
  { rank: 4, name: "Elena Rodriguez", level: 35, xp: "9,500", guild: "Algorithms Guild", avatar: "https://picsum.photos/seed/p4/100/100", trend: "stable" },
  { rank: 5, name: "David Kim", level: 32, xp: "8,200", guild: "CyberSec Club", avatar: "https://picsum.photos/seed/p5/100/100", trend: "up" },
  { rank: 6, name: "Leila Hassan", level: 30, xp: "7,900", guild: "AI Innovators", avatar: "https://picsum.photos/seed/p6/100/100", trend: "down" },
];

export default function LeaderboardPage() {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="w-6 h-6 text-amber-400" />;
      case 2: return <Medal className="w-6 h-6 text-slate-300" />;
      case 3: return <Medal className="w-6 h-6 text-amber-700" />;
      default: return <span className="text-lg font-headline font-bold text-muted-foreground">#{rank}</span>;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up": return <ArrowUp className="w-4 h-4 text-emerald-500" />;
      case "down": return <ArrowDown className="w-4 h-4 text-red-500" />;
      default: return <Minus className="w-4 h-4 text-muted-foreground" />;
    }
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background">
        <GameSidebar />
        <main className="flex-1 p-6 md:p-10 overflow-y-auto">
          <div className="max-w-5xl mx-auto space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <h1 className="text-4xl font-headline font-bold text-white tracking-tight">Arena Standings</h1>
                <p className="text-muted-foreground">Compare your academic prowess with fellow adventurers on campus.</p>
              </div>
              <div className="flex items-center gap-3 bg-primary/10 border border-primary/20 px-6 py-4 rounded-2xl">
                <TrendingUp className="w-5 h-5 text-primary" />
                <span className="text-sm font-bold text-white">Your Rank: #42</span>
              </div>
            </div>

            <Tabs defaultValue="students" className="w-full">
              <TabsList className="bg-white/5 p-1 rounded-xl h-14 w-full md:w-auto">
                <TabsTrigger value="students" className="rounded-lg px-8 font-bold data-[state=active]:bg-primary">Top Students</TabsTrigger>
                <TabsTrigger value="guilds" className="rounded-lg px-8 font-bold data-[state=active]:bg-primary">Top Guilds</TabsTrigger>
              </TabsList>

              <TabsContent value="students" className="mt-8">
                <Card className="bg-card/40 border-white/5 overflow-hidden">
                  <div className="grid grid-cols-12 px-8 py-4 border-b border-white/5 text-[10px] uppercase font-bold text-muted-foreground tracking-widest">
                    <div className="col-span-1">Rank</div>
                    <div className="col-span-5">Adventurer</div>
                    <div className="col-span-2 text-center">Level</div>
                    <div className="col-span-3 text-right">Total XP</div>
                    <div className="col-span-1 text-right">Trend</div>
                  </div>
                  <CardContent className="p-0">
                    {topUsers.map((user) => (
                      <div 
                        key={user.rank} 
                        className="grid grid-cols-12 px-8 py-5 items-center hover:bg-white/5 transition-colors border-b border-white/5 last:border-0"
                      >
                        <div className="col-span-1">{getRankIcon(user.rank)}</div>
                        <div className="col-span-5 flex items-center gap-4">
                          <Avatar className="w-10 h-10 border-2 border-primary/20">
                            <AvatarImage src={user.avatar} />
                            <AvatarFallback className="bg-primary/10 text-primary">{user.name[0]}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-bold text-white leading-tight">{user.name}</p>
                            <p className="text-xs text-muted-foreground">{user.guild}</p>
                          </div>
                        </div>
                        <div className="col-span-2 text-center">
                          <Badge variant="secondary" className="bg-secondary/20 text-secondary border-none px-3 font-bold">{user.level}</Badge>
                        </div>
                        <div className="col-span-3 text-right font-headline font-bold text-white">
                          {user.xp}
                        </div>
                        <div className="col-span-1 flex justify-end">
                          {getTrendIcon(user.trend)}
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="guilds" className="mt-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { name: "Algorithms Guild", members: 42, score: "128,400", color: "text-blue-400" },
                    { name: "AI Innovators", members: 38, score: "115,200", color: "text-purple-400" },
                    { name: "Freshman Warriors", members: 56, score: "92,100", color: "text-emerald-400" },
                    { name: "CyberSec Club", members: 24, score: "88,400", color: "text-amber-400" },
                  ].map((guild, idx) => (
                    <Card key={idx} className="bg-card/40 border-white/5 hover:border-primary/30 transition-all">
                      <CardContent className="p-8">
                        <div className="flex items-center justify-between mb-6">
                          <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center">
                              <Users className={cn("w-8 h-8", guild.color)} />
                            </div>
                            <div>
                              <h3 className="text-xl font-headline font-bold text-white">{guild.name}</h3>
                              <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">{guild.members} Members</p>
                            </div>
                          </div>
                          <span className="text-3xl font-headline font-bold text-white">#{idx + 1}</span>
                        </div>
                        <div className="p-4 rounded-xl bg-background/50 border border-white/5">
                          <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest mb-1">Guild Score</p>
                          <p className="text-2xl font-headline font-bold text-primary">{guild.score} XP</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}
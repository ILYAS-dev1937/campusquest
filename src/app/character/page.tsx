"use client";

import React from 'react';
import { SidebarProvider } from "@/components/ui/sidebar";
import { GameSidebar } from "@/components/game/game-sidebar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { 
  User, 
  Settings, 
  Sword, 
  Brain, 
  Users, 
  Heart, 
  Shield, 
  Trophy,
  History,
  Plus
} from "lucide-react";
import Image from "next/image";
import { mockUser, characterStats } from "@/app/lib/game-state";

export default function CharacterPage() {
  const getIcon = (key: string) => {
    switch (key) {
      case 'academicPower': return <Sword className="w-5 h-5 text-blue-400" />;
      case 'knowledge': return <Brain className="w-5 h-5 text-emerald-400" />;
      case 'social': return <Users className="w-5 h-5 text-pink-400" />;
      case 'health': return <Heart className="w-5 h-5 text-red-400" />;
      case 'discipline': return <Shield className="w-5 h-5 text-amber-400" />;
      default: return null;
    }
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background">
        <GameSidebar />
        <main className="flex-1 p-6 md:p-10 overflow-y-auto">
          <div className="max-w-5xl mx-auto space-y-10">
            {/* Header */}
            <div className="flex flex-col md:flex-row items-center gap-8 bg-card/40 p-10 rounded-[2.5rem] border border-white/5">
              <div className="relative group cursor-pointer">
                <div className="w-40 h-40 rounded-[2rem] overflow-hidden border-4 border-primary/50 shadow-2xl transition-transform group-hover:scale-105">
                  <Image 
                    src="https://picsum.photos/seed/hero8/400/400" 
                    alt="Hero Avatar" 
                    width={160} 
                    height={160}
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 w-14 h-14 rounded-2xl bg-primary flex items-center justify-center font-headline font-bold text-white text-xl shadow-xl">
                  {mockUser.level}
                </div>
              </div>
              <div className="flex-1 space-y-4 text-center md:text-left">
                <div>
                  <h1 className="text-4xl font-headline font-bold text-white">{mockUser.name}</h1>
                  <p className="text-primary font-bold tracking-widest uppercase text-sm">3rd Year Computer Science • Algorithms Guild</p>
                </div>
                <div className="flex flex-wrap justify-center md:justify-start gap-4">
                  <Button variant="secondary" className="rounded-xl px-6">Edit Character</Button>
                  <Button variant="outline" className="border-white/10 rounded-xl px-6">Change Avatar</Button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column: Stats */}
              <div className="lg:col-span-2 space-y-8">
                <Card className="bg-card/40 border-white/5 rounded-[2rem]">
                  <CardHeader>
                    <CardTitle className="text-2xl font-headline">Character Attributes</CardTitle>
                    <CardDescription>Your real-world performance transformed into RPG stats</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {characterStats.map((stat) => (
                      <div key={stat.key} className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                              {getIcon(stat.key)}
                            </div>
                            <span className="font-bold text-white">{stat.label}</span>
                          </div>
                          <div className="flex items-baseline gap-1">
                            <span className="text-2xl font-headline font-bold text-white">
                              {mockUser.stats[stat.key as keyof typeof mockUser.stats]}
                            </span>
                            <span className="text-xs text-muted-foreground uppercase font-bold tracking-tighter">/ 100</span>
                          </div>
                        </div>
                        <Progress value={mockUser.stats[stat.key as keyof typeof mockUser.stats]} className="h-2 bg-white/5" />
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="bg-card/40 border-white/5 rounded-[2rem]">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl font-headline">Personal Goals</CardTitle>
                      <CardDescription>The compass for your academic journey</CardDescription>
                    </div>
                    <Button size="icon" variant="outline" className="rounded-xl border-white/10">
                      <Plus className="w-5 h-5" />
                    </Button>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {mockUser.goals.map((goal, i) => (
                        <div key={i} className="p-5 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between hover:bg-white/10 transition-colors">
                          <span className="font-medium text-white/90">{goal}</span>
                          <div className="w-6 h-6 rounded-full border-2 border-primary/30" />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right Column: Mini Stats/Activity */}
              <div className="space-y-8">
                <Card className="bg-primary/10 border-primary/20 rounded-[2rem]">
                  <CardHeader>
                    <CardTitle className="text-xl font-headline flex items-center gap-2">
                      <Trophy className="w-5 h-5 text-primary" />
                      Season Records
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between p-4 bg-background/40 rounded-2xl border border-white/5">
                      <span className="text-muted-foreground font-medium">Quests Done</span>
                      <span className="font-headline font-bold text-white">128</span>
                    </div>
                    <div className="flex justify-between p-4 bg-background/40 rounded-2xl border border-white/5">
                      <span className="text-muted-foreground font-medium">Bosses Slain</span>
                      <span className="font-headline font-bold text-white">4</span>
                    </div>
                    <div className="flex justify-between p-4 bg-background/40 rounded-2xl border border-white/5">
                      <span className="text-muted-foreground font-medium">Total XP</span>
                      <span className="font-headline font-bold text-white">14.2k</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card/40 border-white/5 rounded-[2rem]">
                  <CardHeader>
                    <CardTitle className="text-xl font-headline flex items-center gap-2">
                      <History className="w-5 h-5 text-secondary" />
                      Recent Feats
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="w-1 bg-secondary h-10 rounded-full shrink-0" />
                      <div>
                        <p className="text-sm font-bold text-white">Defeated Registration Hydra</p>
                        <p className="text-xs text-muted-foreground">Successfully enrolled in all CS electives</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-1 bg-primary h-10 rounded-full shrink-0" />
                      <div>
                        <p className="text-sm font-bold text-white">Earned "Bookworm" Badge</p>
                        <p className="text-xs text-muted-foreground">Finished study session in main library</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
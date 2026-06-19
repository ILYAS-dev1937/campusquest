"use client";

import React, { useEffect, useState } from 'react';
import { SidebarProvider } from "@/components/ui/sidebar";
import { GameSidebar } from "@/components/game/game-sidebar";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Zap, 
  Brain, 
  Users, 
  Heart, 
  Shield, 
  ArrowUpRight, 
  Sparkles,
  Trophy,
  Flame,
  Clock
} from "lucide-react";
import Image from "next/image";
import { mockUser, characterStats, calculateXpForLevel } from "@/app/lib/game-state";
import { aiStoryModeProgression } from "@/ai/flows/ai-story-mode-progression";
import { cn } from "@/lib/utils";

export default function Dashboard() {
  const [story, setStory] = useState<string>("Welcome back, adventurer. Your academic journey awaits.");
  const [loadingStory, setLoadingStory] = useState(false);

  useEffect(() => {
    async function fetchStory() {
      try {
        setLoadingStory(true);
        const res = await aiStoryModeProgression({
          characterName: mockUser.name,
          level: mockUser.level,
          questsCompleted: mockUser.completedQuests,
          bossesDefeated: mockUser.bossesDefeated,
          lastAction: "Logged in to start a new day of learning"
        });
        setStory(res.storySnippet);
      } catch (e) {
        console.error(e);
      } finally {
        setLoadingStory(false);
      }
    }
    fetchStory();
  }, []);

  const maxXp = calculateXpForLevel(mockUser.level);

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background text-foreground font-body">
        <GameSidebar />
        <main className="flex-1 p-6 md:p-10 overflow-y-auto">
          {/* Top Hero Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
            <div className="lg:col-span-2 space-y-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <h1 className="text-4xl font-headline font-bold text-white mb-2">
                    Hero Dashboard
                  </h1>
                  <p className="text-muted-foreground">The journey of a thousand steps starts with a single goal.</p>
                </div>
                <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5">
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Global Rank</p>
                    <p className="text-xl font-headline font-bold text-secondary">#42</p>
                  </div>
                  <div className="h-8 w-px bg-white/10" />
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Win Streak</p>
                    <div className="flex items-center gap-1">
                      <Flame className="w-4 h-4 text-orange-500" />
                      <p className="text-xl font-headline font-bold text-white">7 Days</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Character Summary Card */}
              <Card className="relative overflow-hidden border-none shadow-2xl bg-gradient-to-br from-primary/20 to-secondary/10 group">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
                <CardContent className="p-8 relative z-10">
                  <div className="flex flex-col md:flex-row gap-8 items-center">
                    <div className="relative">
                      <div className="w-32 h-32 rounded-3xl overflow-hidden border-4 border-primary/50 shadow-primary/20 shadow-xl group-hover:scale-105 transition-transform duration-300">
                        <Image 
                          src="https://picsum.photos/seed/hero8/400/400" 
                          alt="Hero Avatar" 
                          width={128} 
                          height={128}
                          className="object-cover"
                        />
                      </div>
                      <div className="absolute -bottom-3 -right-3 w-12 h-12 rounded-2xl bg-primary flex items-center justify-center font-headline font-bold text-white text-lg shadow-lg border-2 border-background">
                        {mockUser.level}
                      </div>
                    </div>
                    <div className="flex-1 space-y-4 w-full">
                      <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-headline font-bold text-white">{mockUser.name}</h2>
                        <Badge variant="secondary" className="bg-secondary/20 text-secondary border-none px-3 py-1">Master Scholar</Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm font-medium">
                          <span className="text-muted-foreground">Experience (XP)</span>
                          <span className="text-white">{mockUser.xp} / {maxXp}</span>
                        </div>
                        <Progress value={(mockUser.xp / maxXp) * 100} className="h-3 xp-bar-glow" />
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                        {characterStats.map((s) => (
                          <div key={s.key} className="p-3 rounded-xl bg-background/40 border border-white/5 text-center">
                            <p className="text-[10px] uppercase font-bold text-muted-foreground mb-1">{s.label}</p>
                            <p className="text-lg font-headline font-bold text-white">{mockUser.stats[s.key as keyof typeof mockUser.stats]}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* AI Narrative Section */}
              <div className="bg-white/5 border border-white/5 rounded-2xl p-6 relative overflow-hidden">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <Sparkles className="w-6 h-6 text-primary animate-pulse" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs uppercase font-bold text-primary tracking-widest">The Game Master Speaks</p>
                    <p className={cn("text-lg italic text-white/90 leading-relaxed font-medium", loadingStory && "opacity-50")}>
                      "{loadingStory ? "Consulting the ancient scrolls..." : story}"
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar Stats & Achievements */}
            <div className="space-y-6">
              <Card className="bg-card/50 border-white/5">
                <CardHeader>
                  <CardTitle className="text-lg font-headline flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-amber-500" />
                    Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { name: "Code Warrior", icon: "💻", date: "2 days ago" },
                    { name: "Library Ghost", icon: "📚", date: "5 days ago" },
                    { name: "Early Riser", icon: "☀️", date: "Yesterday" },
                  ].map((a) => (
                    <div key={a.name} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors cursor-default">
                      <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-xl">
                        {a.icon}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">{a.name}</p>
                        <p className="text-xs text-muted-foreground">Unlocked {a.date}</p>
                      </div>
                    </div>
                  ))}
                  <Button variant="ghost" className="w-full text-primary hover:text-primary/80 hover:bg-primary/5 text-xs font-bold uppercase tracking-widest" asChild>
                    <a href="/achievements">View All Achievements</a>
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-white/5 overflow-hidden">
                <div className="p-6 pb-0">
                  <h3 className="text-lg font-headline font-bold flex items-center gap-2">
                    <Clock className="w-5 h-5 text-secondary" />
                    Semester Countdown
                  </h3>
                </div>
                <CardContent className="p-6">
                  <div className="p-4 rounded-xl bg-secondary/10 border border-secondary/20 text-center">
                    <p className="text-3xl font-headline font-bold text-white">42 Days</p>
                    <p className="text-xs text-secondary uppercase font-bold tracking-widest">Until The Final Dragon</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Bottom Grid: Quests & Goals */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="bg-card/50 border-white/5">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-xl font-headline">Active Quests</CardTitle>
                  <CardDescription>Daily challenges to sharpen your blade</CardDescription>
                </div>
                <Button size="sm" variant="outline" className="text-xs font-bold border-white/10" asChild>
                  <a href="/quests">All Quests</a>
                </Button>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[300px] pr-4">
                  <div className="space-y-4">
                    {[
                      { title: "Study Binary Trees", xp: 100, stat: "Knowledge", val: "+5", icon: Brain },
                      { title: "30-min Campus Run", xp: 150, stat: "Health", val: "+8", icon: Heart },
                      { title: "Networking Lunch", xp: 80, stat: "Social", val: "+3", icon: Users },
                    ].map((q, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/50 transition-all group cursor-pointer">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                            <q.icon className="w-6 h-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <h4 className="font-bold text-white">{q.title}</h4>
                              <span className="text-primary text-xs font-bold">{q.xp} XP</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="text-[10px] h-5 border-white/10 text-muted-foreground uppercase">{q.stat} {q.val}</Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-white/5">
              <CardHeader>
                <CardTitle className="text-xl font-headline">Your Quest Goals</CardTitle>
                <CardDescription>What you are aiming to achieve this term</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockUser.goals.map((g, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-4 rounded-2xl bg-background/40 border border-white/5">
                    <div className="w-2 h-2 rounded-full bg-secondary shadow-lg shadow-secondary/50" />
                    <span className="text-sm font-medium text-white/90">{g}</span>
                  </div>
                ))}
                <Button className="w-full bg-primary hover:bg-primary/90 rounded-xl py-6 font-headline font-bold text-lg shadow-xl shadow-primary/20" asChild>
                  <a href="/character">Manage Goals</a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}

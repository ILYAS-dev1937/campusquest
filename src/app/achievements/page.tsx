"use client";

import React from 'react';
import { SidebarProvider } from "@/components/ui/sidebar";
import { GameSidebar } from "@/components/game/game-sidebar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Trophy, 
  Award, 
  Star, 
  Zap, 
  Target, 
  BookOpen, 
  Users, 
  Flame,
  Lock
} from "lucide-react";
import { cn } from "@/lib/utils";

const achievements = [
  { id: 1, name: "First Quest", description: "Completed your first academic challenge.", icon: Zap, unlocked: true, date: "Sept 12, 2023", rarity: "Common" },
  { id: 2, name: "Library Grinder", description: "Spent 50 hours studying in the campus library.", icon: BookOpen, unlocked: true, date: "Oct 5, 2023", rarity: "Rare" },
  { id: 3, name: "Seven-Day Streak", description: "Logged in and completed a quest 7 days in a row.", icon: Flame, unlocked: true, date: "Yesterday", rarity: "Uncommon" },
  { id: 4, name: "Midterm Slayer", description: "Defeated the Midterm Monster boss.", icon: Target, unlocked: true, date: "Oct 20, 2023", rarity: "Epic" },
  { id: 5, name: "Club Recruit", description: "Joined a campus organization and attended a meeting.", icon: Users, unlocked: false, rarity: "Common" },
  { id: 6, name: "GPA Guardian", description: "Maintained a high academic power stat for a full month.", icon: Award, unlocked: false, rarity: "Legendary" },
  { id: 7, name: "Final Slayer", description: "Defeat the Final Exam Dragon.", icon: Trophy, unlocked: false, rarity: "Mythic" },
];

export default function AchievementsPage() {
  const unlockedCount = achievements.filter(a => a.unlocked).length;

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background">
        <GameSidebar />
        <main className="flex-1 p-6 md:p-10 overflow-y-auto">
          <div className="max-w-6xl mx-auto space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <h1 className="text-4xl font-headline font-bold text-white tracking-tight">Hall of Fame</h1>
                <p className="text-muted-foreground">Your legacy at the university, written in code and study hours.</p>
              </div>
              <div className="bg-white/5 border border-white/5 rounded-2xl px-8 py-6 flex items-center gap-6">
                <div className="text-center">
                  <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest mb-1">Total Score</p>
                  <p className="text-3xl font-headline font-bold text-primary">2,450</p>
                </div>
                <div className="h-10 w-px bg-white/10" />
                <div className="text-center">
                  <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest mb-1">Unlocked</p>
                  <p className="text-3xl font-headline font-bold text-white">{unlockedCount} / {achievements.length}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((achievement) => (
                <Card 
                  key={achievement.id} 
                  className={cn(
                    "bg-card/40 border-white/5 transition-all duration-300 relative group overflow-hidden",
                    achievement.unlocked ? "hover:border-primary/50" : "opacity-60 grayscale"
                  )}
                >
                  {achievement.unlocked && (
                    <div className="absolute top-0 right-0 p-3">
                      <Badge variant="outline" className={cn(
                        "text-[10px] font-bold border-none",
                        achievement.rarity === 'Legendary' ? 'text-amber-400 bg-amber-400/10' :
                        achievement.rarity === 'Epic' ? 'text-purple-400 bg-purple-400/10' :
                        'text-primary bg-primary/10'
                      )}>
                        {achievement.rarity}
                      </Badge>
                    </div>
                  )}
                  <CardContent className="p-8">
                    <div className="flex flex-col items-center text-center space-y-4">
                      <div className={cn(
                        "w-20 h-20 rounded-3xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110",
                        achievement.unlocked ? "bg-primary/20 text-primary shadow-primary/10" : "bg-white/5 text-muted-foreground"
                      )}>
                        {achievement.unlocked ? <achievement.icon className="w-10 h-10" /> : <Lock className="w-10 h-10" />}
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-xl font-headline font-bold text-white">{achievement.name}</h3>
                        <p className="text-sm text-muted-foreground px-4 leading-relaxed">
                          {achievement.unlocked ? achievement.description : "Requirement Hidden"}
                        </p>
                      </div>
                      {achievement.unlocked ? (
                        <p className="text-[10px] uppercase font-bold text-primary tracking-widest mt-4">
                          Earned {achievement.date}
                        </p>
                      ) : (
                        <div className="w-full bg-white/5 h-2 rounded-full mt-4 overflow-hidden">
                          <div className="bg-primary/30 h-full w-1/3" />
                        </div>
                      )}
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

"use client";

import React, { useState, useEffect } from 'react';
import { SidebarProvider } from "@/components/ui/sidebar";
import { GameSidebar } from "@/components/game/game-sidebar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Zap, 
  Sword, 
  Shield, 
  Sparkles, 
  Flame, 
  ScrollText,
  Skull
} from "lucide-react";
import Image from "next/image";
import { aiBossBattleNarration, type BossBattleNarrationOutput } from "@/ai/flows/ai-boss-battle-narration";
import { mockUser } from "@/app/lib/game-state";
import { cn } from "@/lib/utils";

export default function BossBattlePage() {
  const [bossHp, setBossHp] = useState(1000);
  const maxBossHp = 1000;
  const [playerHp, setPlayerHp] = useState(100);
  const maxPlayerHp = 100;
  const [turn, setTurn] = useState(1);
  const [isFighting, setIsFighting] = useState(false);
  const [battleLog, setBattleLog] = useState<BossBattleNarrationOutput | null>(null);
  const [isVictory, setIsVictory] = useState(false);

  const boss = {
    name: "Midterm Monster",
    image: "https://picsum.photos/seed/boss1/600/400"
  };

  const handleAttack = async (attackType: string) => {
    if (isFighting || isVictory) return;
    setIsFighting(true);

    const playerDamage = Math.floor(Math.random() * 50) + 100;
    const bossDamage = Math.floor(Math.random() * 15) + 5;
    
    const newBossHp = Math.max(0, bossHp - playerDamage);
    const newPlayerHp = Math.max(0, playerHp - bossDamage);
    
    const victory = newBossHp <= 0;
    const defeat = newPlayerHp <= 0;

    try {
      const narration = await aiBossBattleNarration({
        characterName: mockUser.name,
        characterStats: {
          AcademicPower: mockUser.stats.academicPower,
          Knowledge: mockUser.stats.knowledge,
          Social: mockUser.stats.social,
          Health: mockUser.stats.health,
          Discipline: mockUser.stats.discipline
        },
        bossName: boss.name,
        bossHP: newBossHp,
        bossMaxHP: maxBossHp,
        playerAttackName: attackType,
        playerDamageDealt: playerDamage,
        bossAttackName: "Cognitive Dissonance",
        bossDamageDealt: bossDamage,
        isVictory: victory,
        isDefeat: defeat,
        storyContext: "The final weeks are approaching and the beast of mid-term examinations has appeared in the main hall."
      });

      setBattleLog(narration);
      setBossHp(newBossHp);
      setPlayerHp(newPlayerHp);
      setTurn(turn + 1);
      if (victory) setIsVictory(true);
    } catch (e) {
      console.error(e);
    } finally {
      setIsFighting(false);
    }
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-[#1a141d]">
        <GameSidebar />
        <main className="flex-1 p-6 md:p-10 flex flex-col items-center justify-center">
          <div className="w-full max-w-5xl space-y-12">
            {/* Header */}
            <div className="text-center space-y-2">
              <h1 className="text-5xl font-headline font-bold text-white tracking-tight uppercase">
                {isVictory ? "Victory Achieved!" : "Boss Encounter"}
              </h1>
              <p className="text-primary font-bold tracking-[0.2em] text-sm uppercase">Turn {turn} • Challenge Tier: S</p>
            </div>

            {/* Battle Arena */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Boss Side */}
              <div className="relative group">
                <div className={cn(
                  "absolute inset-0 bg-red-500/20 blur-[100px] rounded-full transition-opacity",
                  isFighting ? "opacity-100" : "opacity-40"
                )} />
                <div className="relative space-y-6">
                  <div className="relative aspect-video rounded-3xl overflow-hidden border-4 border-white/10 shadow-2xl shadow-black">
                    <Image 
                      src={boss.image} 
                      alt={boss.name} 
                      fill 
                      className={cn(
                        "object-cover transition-transform duration-500",
                        isFighting ? "scale-110 shake-animation" : "scale-100"
                      )} 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6 text-center">
                      <h2 className="text-3xl font-headline font-bold text-white mb-2">{boss.name}</h2>
                      <div className="flex justify-between text-xs font-bold text-red-400 mb-1 uppercase tracking-widest">
                        <span>HP</span>
                        <span>{bossHp} / {maxBossHp}</span>
                      </div>
                      <Progress value={(bossHp / maxBossHp) * 100} className="h-4 bg-red-950/50" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Interaction & Log Side */}
              <div className="space-y-6">
                <Card className="bg-white/5 border-white/5 h-[400px] flex flex-col">
                  <div className="p-4 border-b border-white/5 bg-white/5 flex items-center gap-2">
                    <ScrollText className="w-5 h-5 text-primary" />
                    <span className="font-headline font-bold uppercase text-xs tracking-widest text-muted-foreground">Battle Log</span>
                  </div>
                  <div className="flex-1 p-6 overflow-y-auto space-y-4">
                    {!battleLog ? (
                      <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                        <Skull className="w-12 h-12 mb-4" />
                        <p className="font-medium italic">Select an action to begin the encounter...</p>
                      </div>
                    ) : (
                      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {battleLog.battleDescription && <p className="text-white/80 font-medium italic">"{battleLog.battleDescription}"</p>}
                        {battleLog.playerActionNarration && (
                          <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 text-white">
                            <span className="text-primary font-bold uppercase text-[10px] block mb-1">Your Turn</span>
                            {battleLog.playerActionNarration}
                          </div>
                        )}
                        {battleLog.bossActionNarration && (
                          <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-white">
                            <span className="text-red-400 font-bold uppercase text-[10px] block mb-1">Boss Turn</span>
                            {battleLog.bossActionNarration}
                          </div>
                        )}
                        {battleLog.outcomeNarration && (
                          <div className="p-6 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-100 text-center font-bold text-lg">
                            {battleLog.outcomeNarration}
                          </div>
                        )}
                        {battleLog.nextActionPrompt && (
                          <p className="text-secondary font-bold text-center animate-pulse">{battleLog.nextActionPrompt}</p>
                        )}
                      </div>
                    )}
                  </div>
                </Card>

                {/* Controls */}
                <div className="grid grid-cols-2 gap-4">
                  <Button 
                    disabled={isFighting || isVictory}
                    onClick={() => handleAttack("Study Grind")}
                    className="h-20 bg-primary hover:bg-primary/90 text-white font-headline font-bold text-lg rounded-2xl shadow-xl shadow-primary/20 gap-3"
                  >
                    <Sword className="w-6 h-6" />
                    Study Grind
                  </Button>
                  <Button 
                    disabled={isFighting || isVictory}
                    onClick={() => handleAttack("Peer Support")}
                    className="h-20 bg-secondary hover:bg-secondary/90 text-white font-headline font-bold text-lg rounded-2xl shadow-xl shadow-secondary/20 gap-3"
                  >
                    <Shield className="w-6 h-6" />
                    Peer Support
                  </Button>
                  <Button 
                    disabled={isFighting || isVictory}
                    onClick={() => handleAttack("Deep Focus")}
                    className="h-20 bg-background hover:bg-white/10 border-2 border-primary/50 text-white font-headline font-bold text-lg rounded-2xl gap-3"
                  >
                    <Zap className="w-6 h-6 text-primary" />
                    Deep Focus
                  </Button>
                  <Button 
                    disabled={isFighting || isVictory}
                    onClick={() => handleAttack("Healthy Snack")}
                    className="h-20 bg-background hover:bg-white/10 border-2 border-secondary/50 text-white font-headline font-bold text-lg rounded-2xl gap-3"
                  >
                    <Flame className="w-6 h-6 text-secondary" />
                    Health Boost
                  </Button>
                </div>
              </div>
            </div>

            {/* Player Bar */}
            <div className="max-w-md mx-auto">
              <div className="flex justify-between text-xs font-bold text-primary mb-2 uppercase tracking-widest">
                <span>{mockUser.name} (Hero)</span>
                <span>{playerHp} / {maxPlayerHp}</span>
              </div>
              <Progress value={playerHp} className="h-3 bg-primary/10 shadow-lg shadow-primary/5" />
            </div>
          </div>
        </main>
      </div>
      <style jsx global>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px) rotate(-1deg); }
          75% { transform: translateX(5px) rotate(1deg); }
        }
        .shake-animation {
          animation: shake 0.2s ease-in-out infinite;
        }
      `}</style>
    </SidebarProvider>
  );
}
"use client";

import React, { useState } from 'react';
import { SidebarProvider } from "@/components/ui/sidebar";
import { GameSidebar } from "@/components/game/game-sidebar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Sparkles, 
  CheckCircle2, 
  Timer, 
  Sword, 
  Brain, 
  Users, 
  Heart, 
  Shield 
} from "lucide-react";
import { generateAiQuests, type AiQuestGenerationOutput } from "@/ai/flows/ai-quest-generation-flow";
import { mockUser } from "@/app/lib/game-state";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export default function QuestsPage() {
  const { toast } = useToast();
  const [quests, setQuests] = useState<AiQuestGenerationOutput>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async (type: 'Daily' | 'Weekly' | 'Challenge') => {
    setIsGenerating(true);
    try {
      const newQuests = await generateAiQuests({
        goals: mockUser.goals,
        characterStats: {
          academicPower: mockUser.stats.academicPower,
          knowledge: mockUser.stats.knowledge,
          social: mockUser.stats.social,
          health: mockUser.stats.health,
          discipline: mockUser.stats.discipline
        },
        questType: type,
        numberOfQuests: 3
      });
      setQuests(newQuests);
      toast({
        title: "New Quests Generated!",
        description: `Your ${type} quests are ready for your attention.`,
      });
    } catch (e) {
      toast({
        title: "Magic Failed",
        description: "The scrolls couldn't be read. Try again later.",
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const getStatIcon = (stats: any) => {
    if (stats.knowledge) return <Brain className="w-4 h-4 text-emerald-400" />;
    if (stats.academicPower) return <Sword className="w-4 h-4 text-blue-400" />;
    if (stats.social) return <Users className="w-4 h-4 text-pink-400" />;
    if (stats.health) return <Heart className="w-4 h-4 text-red-400" />;
    if (stats.discipline) return <Shield className="w-4 h-4 text-amber-400" />;
    return <Sparkles className="w-4 h-4 text-primary" />;
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background">
        <GameSidebar />
        <main className="flex-1 p-6 md:p-10 overflow-y-auto">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h1 className="text-4xl font-headline font-bold text-white mb-2">Quest Log</h1>
                <p className="text-muted-foreground">Complete tasks to earn XP and grow your character.</p>
              </div>
              <Button 
                onClick={() => handleGenerate('Daily')} 
                disabled={isGenerating}
                className="bg-primary hover:bg-primary/90 text-white font-headline font-bold px-8 py-6 rounded-2xl shadow-xl shadow-primary/20 gap-2 text-lg"
              >
                <Sparkles className={cn("w-5 h-5", isGenerating && "animate-spin")} />
                {isGenerating ? "Consulting AI..." : "Generate New Quests"}
              </Button>
            </div>

            <Tabs defaultValue="active" className="w-full">
              <TabsList className="bg-white/5 p-1 rounded-xl h-14 w-full md:w-auto">
                <TabsTrigger value="active" className="rounded-lg px-8 font-bold data-[state=active]:bg-primary">Active</TabsTrigger>
                <TabsTrigger value="completed" className="rounded-lg px-8 font-bold data-[state=active]:bg-primary">Completed</TabsTrigger>
                <TabsTrigger value="expired" className="rounded-lg px-8 font-bold data-[state=active]:bg-primary">Expired</TabsTrigger>
              </TabsList>

              <TabsContent value="active" className="mt-8 space-y-6">
                {quests.length === 0 && !isGenerating && (
                  <div className="text-center py-20 bg-white/5 border border-dashed border-white/10 rounded-3xl">
                    <Timer className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-xl font-headline font-bold text-white">No Active Quests</h3>
                    <p className="text-muted-foreground mb-6">Click the button above to start your AI-powered adventure.</p>
                    <Button variant="ghost" className="text-primary hover:bg-primary/5 font-bold" onClick={() => handleGenerate('Daily')}>
                      Get Daily Quests
                    </Button>
                  </div>
                )}

                {quests.map((quest, idx) => (
                  <Card key={idx} className="bg-card/40 border-white/5 hover:border-primary/50 transition-all overflow-hidden group">
                    <CardContent className="p-0">
                      <div className="flex flex-col md:flex-row">
                        <div className="p-8 flex-1 space-y-4">
                          <div className="flex items-center justify-between">
                            <Badge className="bg-primary/10 text-primary border-none font-bold px-3 py-1">
                              {quest.type}
                            </Badge>
                            <span className="text-primary font-headline font-bold text-xl">{quest.rewardXp} XP</span>
                          </div>
                          <div>
                            <h3 className="text-2xl font-headline font-bold text-white mb-2">{quest.title}</h3>
                            <p className="text-muted-foreground leading-relaxed">{quest.description}</p>
                          </div>
                          <div className="flex flex-wrap gap-3">
                            {Object.entries(quest.rewardStats).map(([stat, val]) => (
                              <div key={stat} className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
                                {getStatIcon({ [stat]: val })}
                                <span className="text-xs font-bold text-white uppercase">{stat} +{val}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="p-6 md:w-32 bg-white/5 flex items-center justify-center border-t md:border-t-0 md:border-l border-white/5">
                          <Button 
                            className="w-full h-full md:flex-col gap-2 rounded-2xl bg-secondary/10 hover:bg-secondary/20 text-secondary border border-secondary/20 font-bold"
                            onClick={() => {
                              toast({
                                title: "Quest Completed!",
                                description: `You earned ${quest.rewardXp} XP and improved your stats!`,
                              });
                              setQuests(prev => prev.filter((_, i) => i !== idx));
                            }}
                          >
                            <CheckCircle2 className="w-6 h-6" />
                            <span>Finish</span>
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}

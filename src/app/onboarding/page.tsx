"use client";

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ArrowLeft, Target, Sparkles, User, Sword } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const steps = [
  { id: 1, title: "Choose Your Path", description: "Select your primary focus for this semester." },
  { id: 2, title: "Set Your Goals", description: "What do you want to achieve? Be specific." },
  { id: 3, title: "Hero Identity", description: "Customize how you appear in the campus arena." }
];

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [selectedPaths, setSelectedPaths] = useState<string[]>([]);
  const [goals, setGoals] = useState<string[]>([""]);

  const paths = [
    { name: "Code Master", icon: "💻", description: "Focus on technical skills and projects." },
    { name: "Scholar Sage", icon: "📚", description: "Maximize GPA and research quality." },
    { name: "Social Knight", icon: "🤝", description: "Build a strong network and community." },
    { name: "Health Monk", icon: "🍎", description: "Balance study with physical wellness." },
  ];

  const handleNext = () => setStep(prev => Math.min(prev + 1, steps.length));
  const handleBack = () => setStep(prev => Math.max(prev - 1, 1));

  return (
    <div className="min-h-screen bg-background flex flex-col p-6 md:p-12 relative overflow-hidden font-body text-white">
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-10">
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-primary blur-[120px] rounded-full" />
      </div>

      <div className="max-w-3xl mx-auto w-full flex-1 flex flex-col space-y-12">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">Step {step} of 3</span>
            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{steps[step-1].title}</span>
          </div>
          <Progress value={(step / steps.length) * 100} className="h-1 bg-white/5" />
        </div>

        <div className="flex-1 flex flex-col justify-center space-y-10">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-headline font-bold text-white">{steps[step-1].title}</h1>
            <p className="text-xl text-muted-foreground">{steps[step-1].description}</p>
          </div>

          {step === 1 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {paths.map((path) => (
                <Card 
                  key={path.name} 
                  className={cn(
                    "bg-card/40 border-white/5 cursor-pointer hover:border-primary/50 transition-all p-2 rounded-[2rem]",
                    selectedPaths.includes(path.name) ? "border-primary bg-primary/10 ring-2 ring-primary/20" : ""
                  )}
                  onClick={() => {
                    if (selectedPaths.includes(path.name)) {
                      setSelectedPaths(prev => prev.filter(p => p !== path.name));
                    } else {
                      setSelectedPaths(prev => [...prev, path.name]);
                    }
                  }}
                >
                  <CardContent className="p-8 flex items-start gap-6">
                    <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-3xl">
                      {path.icon}
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-xl font-headline font-bold text-white">{path.name}</h3>
                      <p className="text-sm text-muted-foreground">{path.description}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="space-y-4">
                {goals.map((goal, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center shrink-0">
                      <Target className="w-6 h-6 text-primary" />
                    </div>
                    <Input 
                      placeholder="e.g. Master React hooks" 
                      className="h-14 bg-white/5 border-white/5 text-lg rounded-2xl px-6"
                      value={goal}
                      onChange={(e) => {
                        const newGoals = [...goals];
                        newGoals[i] = e.target.value;
                        setGoals(newGoals);
                      }}
                    />
                  </div>
                ))}
              </div>
              <Button 
                variant="ghost" 
                className="text-primary hover:bg-primary/5 font-bold gap-2 text-lg"
                onClick={() => setGoals([...goals, ""])}
              >
                <Sparkles className="w-5 h-5" /> Add Another Goal
              </Button>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="relative group">
                <div className="w-48 h-48 rounded-[2.5rem] overflow-hidden border-4 border-primary/50 shadow-2xl relative">
                  <Image src="https://picsum.photos/seed/hero8/400/400" alt="Avatar" fill className="object-cover" />
                </div>
                <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-transform">
                  <User className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="flex-1 space-y-6 w-full">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Chosen Hero Name</label>
                  <Input placeholder="Alex Thorne" className="h-14 bg-white/5 border-white/5 text-lg rounded-2xl" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-center">
                    <p className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Starting Level</p>
                    <p className="text-2xl font-headline font-bold text-white">1</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-center">
                    <p className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Class</p>
                    <p className="text-2xl font-headline font-bold text-primary">{selectedPaths[0] || "Novice"}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Navigation */}
        <div className="flex items-center justify-between pt-8 border-t border-white/5">
          <Button 
            variant="ghost" 
            className="text-muted-foreground hover:text-white font-bold gap-2"
            onClick={handleBack}
            disabled={step === 1}
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </Button>
          
          {step < 3 ? (
            <Button 
              className="bg-primary hover:bg-primary/90 text-white font-headline font-bold px-10 py-6 rounded-2xl gap-2 shadow-xl shadow-primary/20"
              onClick={handleNext}
            >
              Continue <ArrowRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button asChild className="bg-primary hover:bg-primary/90 text-white font-headline font-bold px-10 py-6 rounded-2xl gap-2 shadow-xl shadow-primary/20">
              <Link href="/">
                Complete Setup <Sword className="w-4 h-4" />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}
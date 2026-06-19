"use client";

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, User, Mail, Lock, Sparkles, Sword } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function LoginPage() {
  const [mode, setMode] = useState<'login' | 'signup'>('login');

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden font-body">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary blur-[150px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary blur-[150px] rounded-full" />
      </div>

      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
        <div className="hidden lg:flex flex-col justify-center space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center font-headline font-bold text-white text-2xl shadow-xl shadow-primary/20">
              CQ
            </div>
            <h1 className="text-4xl font-headline font-bold text-white">CampusQuest</h1>
          </div>
          <div className="space-y-4">
            <h2 className="text-5xl font-headline font-bold text-white leading-tight">
              Level up your <span className="text-primary italic">academic</span> journey.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Transform your university experience into an epic RPG. Complete real-world tasks, earn XP, and defeat the demons of procrastination.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 p-4 rounded-2xl border border-white/5 space-y-2">
              <Sword className="w-6 h-6 text-primary" />
              <p className="font-bold text-white">Defeat Bosses</p>
              <p className="text-xs text-muted-foreground">Turn exams into epic battles with dynamic AI narration.</p>
            </div>
            <div className="bg-white/5 p-4 rounded-2xl border border-white/5 space-y-2">
              <Sparkles className="w-6 h-6 text-secondary" />
              <p className="font-bold text-white">AI Quests</p>
              <p className="text-xs text-muted-foreground">Personalized daily tasks based on your actual goals.</p>
            </div>
          </div>
        </div>

        <Card className="bg-card/40 border-white/5 backdrop-blur-xl rounded-[2.5rem] shadow-2xl p-4 lg:p-8">
          <CardHeader className="space-y-2 pb-8">
            <CardTitle className="text-3xl font-headline font-bold text-white">
              {mode === 'login' ? 'Return Hero' : 'Create Character'}
            </CardTitle>
            <CardDescription>
              {mode === 'login' ? 'Continue your epic quest on campus.' : 'Begin your journey into the halls of knowledge.'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {mode === 'signup' && (
              <div className="space-y-2">
                <Label htmlFor="username" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Character Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input id="username" placeholder="Alex the Brave" className="pl-10 h-14 bg-white/5 border-white/5 rounded-xl text-white focus:ring-primary" />
                </div>
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">University Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input id="email" type="email" placeholder="hero@university.edu" className="pl-10 h-14 bg-white/5 border-white/5 rounded-xl text-white focus:ring-primary" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label htmlFor="password" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Secret Cipher</Label>
                {mode === 'login' && <Link href="#" className="text-xs text-primary font-bold hover:underline">Lost access?</Link>}
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input id="password" type="password" placeholder="••••••••" className="pl-10 h-14 bg-white/5 border-white/5 rounded-xl text-white focus:ring-primary" />
              </div>
            </div>
            <Button asChild className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-headline font-bold text-lg rounded-xl shadow-xl shadow-primary/20">
              <Link href="/">{mode === 'login' ? 'Enter The Realm' : 'Begin Adventure'}</Link>
            </Button>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4 pt-4">
            <div className="relative w-full">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/5"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase font-bold text-muted-foreground">
                <span className="bg-transparent px-2">Or continue with</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 w-full">
              <Button variant="outline" className="border-white/10 bg-white/5 hover:bg-white/10 rounded-xl font-bold h-12">Google</Button>
              <Button variant="outline" className="border-white/10 bg-white/5 hover:bg-white/10 rounded-xl font-bold h-12">GitHub</Button>
            </div>
            <p className="text-center text-sm text-muted-foreground">
              {mode === 'login' ? "Haven't started your journey?" : "Already an established hero?"}{" "}
              <button 
                onClick={() => setMode(mode === 'login' ? 'signup' : 'login')} 
                className="text-primary font-bold hover:underline ml-1"
              >
                {mode === 'login' ? 'Join Now' : 'Login'}
              </button>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
"use client";

import React from 'react';
import { SidebarProvider } from "@/components/ui/sidebar";
import { GameSidebar } from "@/components/game/game-sidebar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Users, 
  Sword, 
  Shield, 
  Crown, 
  MessageSquare, 
  Search,
  Plus,
  ArrowRight
} from "lucide-react";
import { Input } from "@/components/ui/input";

const guilds = [
  { 
    name: "Algorithms Guild", 
    tag: "ALGO", 
    members: 42, 
    level: 15, 
    description: "Mastering competitive programming and data structures. Weekly coding battles.",
    leader: "Sarah J.",
    isJoined: true 
  },
  { 
    name: "AI Innovators", 
    tag: "AIX", 
    members: 28, 
    level: 12, 
    description: "Building future-tech projects. Special focus on Generative AI and LLMs.",
    leader: "Marcus C.",
    isJoined: false 
  },
  { 
    name: "Freshman Warriors", 
    tag: "FW", 
    members: 156, 
    level: 8, 
    description: "Helping new students survive and thrive in their first year at university.",
    leader: "Alex T.",
    isJoined: false 
  },
  { 
    name: "CyberSec Club", 
    tag: "HACK", 
    members: 24, 
    level: 10, 
    description: "Protecting the realm from digital threats. CTF preparation and security audits.",
    leader: "David K.",
    isJoined: false 
  },
];

export default function GuildsPage() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background">
        <GameSidebar />
        <main className="flex-1 p-6 md:p-10 overflow-y-auto">
          <div className="max-w-6xl mx-auto space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <h1 className="text-4xl font-headline font-bold text-white tracking-tight">Guild Headquarters</h1>
                <p className="text-muted-foreground">Unite with fellow heroes to tackle massive collective objectives.</p>
              </div>
              <div className="flex gap-4">
                <div className="relative w-full md:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input placeholder="Find a guild..." className="pl-10 h-12 bg-white/5 border-white/5 rounded-xl" />
                </div>
                <Button className="bg-primary hover:bg-primary/90 h-12 rounded-xl font-bold px-6 gap-2">
                  <Plus className="w-4 h-4" /> Create
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Featured Guild Card (The one the user is in) */}
              <div className="lg:col-span-3">
                {guilds.filter(g => g.isJoined).map((guild) => (
                  <Card key={guild.name} className="bg-gradient-to-r from-primary/20 to-secondary/10 border-primary/20 rounded-[2.5rem] overflow-hidden">
                    <CardContent className="p-10">
                      <div className="flex flex-col md:flex-row gap-10 items-center">
                        <div className="w-24 h-24 rounded-3xl bg-primary flex items-center justify-center text-4xl font-headline font-bold text-white shadow-2xl shadow-primary/40">
                          {guild.tag}
                        </div>
                        <div className="flex-1 space-y-4 text-center md:text-left">
                          <div className="flex flex-col md:flex-row md:items-center gap-4">
                            <h2 className="text-3xl font-headline font-bold text-white">{guild.name}</h2>
                            <Badge className="bg-white/10 text-white w-fit mx-auto md:mx-0">Level {guild.level}</Badge>
                          </div>
                          <p className="text-lg text-white/80 leading-relaxed max-w-2xl">{guild.description}</p>
                          <div className="flex flex-wrap justify-center md:justify-start gap-8">
                            <div className="flex items-center gap-2">
                              <Users className="w-5 h-5 text-primary" />
                              <span className="font-bold">{guild.members} Heroes</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Crown className="w-5 h-5 text-amber-400" />
                              <span className="font-bold">Led by {guild.leader}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col gap-3 w-full md:w-auto">
                          <Button className="h-14 px-8 bg-white text-primary hover:bg-white/90 font-bold rounded-2xl gap-2 shadow-xl">
                            <MessageSquare className="w-5 h-5" /> Guild Chat
                          </Button>
                          <Button variant="outline" className="h-14 px-8 border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold rounded-2xl">
                            View Objectives
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Browse Other Guilds */}
              <div className="lg:col-span-3 mt-4">
                <h3 className="text-2xl font-headline font-bold text-white mb-6">Discover New Guilds</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {guilds.filter(g => !g.isJoined).map((guild) => (
                    <Card key={guild.name} className="bg-card/40 border-white/5 hover:border-primary/50 transition-all group rounded-[2rem]">
                      <CardContent className="p-8 space-y-6">
                        <div className="flex items-start justify-between">
                          <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center font-headline font-bold text-white text-xl">
                            {guild.tag}
                          </div>
                          <div className="text-right">
                            <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Level</p>
                            <p className="text-xl font-headline font-bold text-primary">{guild.level}</p>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <h4 className="text-xl font-headline font-bold text-white">{guild.name}</h4>
                          <p className="text-sm text-muted-foreground line-clamp-2">{guild.description}</p>
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t border-white/5">
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-muted-foreground" />
                            <span className="text-xs font-bold text-white">{guild.members} Members</span>
                          </div>
                          <Button variant="ghost" className="text-primary hover:bg-primary/5 font-bold p-0 gap-1 group-hover:translate-x-1 transition-transform">
                            Join <ArrowRight className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}
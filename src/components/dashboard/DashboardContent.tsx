"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Activity, Sparkles, Heart } from "lucide-react";
import Link from "next/link";
import { HealthInsights } from "./HealthInsights";

export function DashboardContent() {
  return (
    <div className="p-6 md:p-10 space-y-8 max-w-7xl mx-auto">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary font-headline">Welcome back, Health Explorer</h1>
        <p className="text-muted-foreground">Your personalized AI-driven health management hub.</p>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="border-accent/20 bg-accent/5 hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="text-accent" size={20} />
              Symptom Checker
            </CardTitle>
            <CardDescription>
              Unsure about a symptom? Get preliminary AI-driven insights.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full bg-accent hover:bg-accent/90">
              <Link href="/symptom-checker">
                Start Analysis <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Activity size={20} />
              Personal Records
            </CardTitle>
            <CardDescription>
              Keep your basic health metrics updated for better AI suggestions.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild variant="outline" className="w-full">
              <Link href="/records">
                Update Records <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Heart size={20} />
              Virtual Chat
            </CardTitle>
            <CardDescription>
              Have a health question? Chat with our informative AI assistant.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild variant="outline" className="w-full">
              <Link href="/chat">
                Open Chat <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <HealthInsights />
        
        <Card>
          <CardHeader>
            <CardTitle className="text-primary font-headline">Mock Appointment Schedule</CardTitle>
            <CardDescription>Your upcoming health checkups.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center p-3 border rounded-lg bg-card">
                <div className="flex-1">
                  <p className="font-semibold">General Wellness Review</p>
                  <p className="text-sm text-muted-foreground">Virtual Session • Oct 25, 2024</p>
                </div>
                <Button variant="ghost" size="sm" asChild>
                   <Link href="/scheduler">View</Link>
                </Button>
              </div>
              <div className="flex items-center p-3 border rounded-lg bg-card opacity-60">
                <div className="flex-1">
                  <p className="font-semibold">AI Symptom Follow-up</p>
                  <p className="text-sm text-muted-foreground">No pending sessions.</p>
                </div>
              </div>
            </div>
            <Button asChild variant="link" className="mt-4 px-0 text-accent">
              <Link href="/scheduler">Schedule a consultation</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
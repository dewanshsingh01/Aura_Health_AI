"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getAiHealthInsights, type AiHealthInsightsOutput } from "@/ai/flows/ai-health-insights";
import { Sparkles, Loader2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HealthInsights() {
  const [insights, setInsights] = useState<AiHealthInsightsOutput | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchInsights = async () => {
    setLoading(true);
    try {
      const result = await getAiHealthInsights({
        symptomsOrQuestions: "I've been feeling a bit tired lately, but otherwise I'm healthy. I walk 30 minutes daily.",
        conversationHistory: ["User asked about staying hydrated.", "AI suggested drinking 8 glasses of water."]
      });
      setInsights(result);
    } catch (error) {
      console.error("Failed to fetch insights", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInsights();
  }, []);

  return (
    <Card className="relative overflow-hidden border-primary/10">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Sparkles size={120} className="text-primary" />
      </div>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="text-primary font-headline">Tailored Health Insights</CardTitle>
          <Button variant="ghost" size="icon" onClick={fetchInsights} disabled={loading}>
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </Button>
        </div>
        <CardDescription>Personalized AI-generated recommendations based on your activity.</CardDescription>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex flex-col items-center justify-center py-10 space-y-4">
            <Loader2 className="animate-spin text-accent" />
            <p className="text-sm text-muted-foreground">Analyzing your health profile...</p>
          </div>
        ) : insights ? (
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold text-primary mb-2 flex items-center gap-2">
                <Sparkles size={16} className="text-accent" />
                Current Insights
              </h4>
              <p className="text-sm leading-relaxed text-muted-foreground whitespace-pre-wrap">
                {insights.healthInsights}
              </p>
            </div>
            <div className="p-4 bg-accent/10 rounded-lg border border-accent/20">
              <h4 className="font-semibold text-accent mb-2">Well-being Recommendations</h4>
              <p className="text-sm leading-relaxed text-foreground whitespace-pre-wrap">
                {insights.wellbeingRecommendations}
              </p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No insights available at this time.</p>
        )}
      </CardContent>
    </Card>
  );
}
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { aiSymptomChecker, type AiSymptomCheckerOutput } from "@/ai/flows/ai-symptom-checker";
import { Loader2, AlertCircle, CheckCircle2, Info } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function SymptomCheckerForm() {
  const [symptoms, setSymptoms] = useState("");
  const [result, setResult] = useState<AiSymptomCheckerOutput | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!symptoms.trim()) return;

    setLoading(true);
    setResult(null);
    try {
      const response = await aiSymptomChecker({ symptoms });
      setResult(response);
    } catch (error) {
      console.error("Error checking symptoms", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <Card className="border-primary/20 shadow-lg">
        <form onSubmit={handleSubmit}>
          <CardHeader>
            <CardTitle className="text-xl text-primary">How are you feeling?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="symptoms" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                Symptoms description
              </label>
              <Textarea
                id="symptoms"
                placeholder="Example: I've had a dull headache for 3 days and slight nausea. No fever..."
                className="min-h-[150px] resize-none focus-visible:ring-accent"
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                required
              />
              <p className="text-[13px] text-muted-foreground">
                Include details about when it started, duration, and severity.
              </p>
            </div>
          </CardContent>
          <CardFooter>
            <Button 
              type="submit" 
              className="w-full bg-accent hover:bg-accent/90 py-6"
              disabled={loading || !symptoms.trim()}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Analyzing Symptoms...
                </>
              ) : (
                "Analyze My Symptoms"
              )}
            </Button>
          </CardFooter>
        </form>
      </Card>

      {result && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Alert variant="default" className="bg-primary/5 border-primary/20">
            <Info className="h-4 w-4 text-primary" />
            <AlertTitle className="text-primary font-semibold">AI Disclaimer</AlertTitle>
            <AlertDescription className="text-sm italic text-muted-foreground">
              {result.disclaimer}
            </AlertDescription>
          </Alert>

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="border-accent/30 shadow-sm overflow-hidden">
              <div className="bg-accent/10 p-4 border-b border-accent/20">
                <CardTitle className="text-lg flex items-center gap-2 text-accent">
                  <AlertCircle size={18} />
                  Preliminary Suggestions
                </CardTitle>
              </div>
              <CardContent className="pt-4">
                <ul className="space-y-3">
                  {result.preliminaryDiagnosis.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm leading-relaxed text-foreground">
                      <div className="mt-1 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-primary/30 shadow-sm overflow-hidden">
              <div className="bg-primary/10 p-4 border-b border-primary/20">
                <CardTitle className="text-lg flex items-center gap-2 text-primary">
                  <CheckCircle2 size={18} />
                  Recommended Next Steps
                </CardTitle>
              </div>
              <CardContent className="pt-4">
                <ul className="space-y-3">
                  {result.nextSteps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm leading-relaxed text-foreground">
                      <div className="mt-1 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                      {step}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
          
          <div className="text-center pt-4">
            <Button variant="outline" onClick={() => {setResult(null); setSymptoms("");}} className="text-muted-foreground">
              Clear results and start over
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
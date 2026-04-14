"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Save, User, Scale, Droplet, Calendar } from "lucide-react";

export function HealthRecordForm() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    age: "28",
    weight: "72",
    bloodType: "O+",
    allergies: "None",
    conditions: "Healthy",
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Records Updated",
      description: "Your health records have been saved successfully.",
    });
  };

  return (
    <div className="grid gap-6">
      <Card>
        <form onSubmit={handleSave}>
          <CardHeader>
            <CardTitle className="text-xl text-primary font-headline">Personal Health Metrics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="age" className="flex items-center gap-2">
                  <Calendar size={14} className="text-muted-foreground" />
                  Age
                </Label>
                <Input 
                  id="age" 
                  type="number" 
                  value={formData.age} 
                  onChange={(e) => setFormData({...formData, age: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="weight" className="flex items-center gap-2">
                  <Scale size={14} className="text-muted-foreground" />
                  Weight (kg)
                </Label>
                <Input 
                  id="weight" 
                  type="number" 
                  value={formData.weight}
                  onChange={(e) => setFormData({...formData, weight: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bloodType" className="flex items-center gap-2">
                  <Droplet size={14} className="text-muted-foreground" />
                  Blood Type
                </Label>
                <Select value={formData.bloodType} onValueChange={(val) => setFormData({...formData, bloodType: val})}>
                  <SelectTrigger id="bloodType">
                    <SelectValue placeholder="Select Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="A+">A+</SelectItem>
                    <SelectItem value="A-">A-</SelectItem>
                    <SelectItem value="B+">B+</SelectItem>
                    <SelectItem value="B-">B-</SelectItem>
                    <SelectItem value="O+">O+</SelectItem>
                    <SelectItem value="O-">O-</SelectItem>
                    <SelectItem value="AB+">AB+</SelectItem>
                    <SelectItem value="AB-">AB-</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="gender" className="flex items-center gap-2">
                  <User size={14} className="text-muted-foreground" />
                  Gender
                </Label>
                <Select defaultValue="prefer-not-to-say">
                  <SelectTrigger id="gender">
                    <SelectValue placeholder="Select Gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                    <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="allergies">Known Allergies</Label>
              <Input 
                id="allergies" 
                value={formData.allergies}
                onChange={(e) => setFormData({...formData, allergies: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="conditions">Chronic Conditions</Label>
              <Input 
                id="conditions" 
                value={formData.conditions}
                onChange={(e) => setFormData({...formData, conditions: e.target.value})}
              />
            </div>
          </CardContent>
          <CardFooter className="bg-muted/30 pt-6">
            <Button type="submit" className="bg-accent hover:bg-accent/90 ml-auto flex items-center gap-2">
              <Save size={16} />
              Save Health Profile
            </Button>
          </CardFooter>
        </form>
      </Card>

      <Card className="border-accent/20 bg-accent/5">
        <CardHeader>
          <CardTitle className="text-sm font-semibold text-accent uppercase tracking-wider">Note on Privacy</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Your health records are stored locally for your reference and are only used by the AI engine during your active sessions to provide more context-aware responses. We prioritize your privacy and do not share this data with third parties.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
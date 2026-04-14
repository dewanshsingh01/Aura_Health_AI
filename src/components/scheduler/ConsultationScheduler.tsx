"use client";

import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Clock, Video, User, CheckCircle } from "lucide-react";

const timeSlots = [
  "09:00 AM", "10:30 AM", "01:00 PM", "02:30 PM", "04:00 PM"
];

const mockDoctors = [
  { name: "Dr. Aura AI", specialty: "General AI Wellness", active: true },
  { name: "Dr. Sarah Miller", specialty: "Telehealth Specialist", active: false }
];

export function ConsultationScheduler() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const { toast } = useToast();

  const handleBook = () => {
    if (!date || !selectedSlot) return;
    
    setConfirmed(true);
    toast({
      title: "Session Scheduled",
      description: `Your virtual consultation for ${date.toLocaleDateString()} at ${selectedSlot} is confirmed.`,
    });
  };

  if (confirmed) {
    return (
      <Card className="text-center p-12 border-accent shadow-lg animate-in zoom-in-95 duration-300">
        <CardContent className="space-y-6">
          <div className="mx-auto w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center text-accent mb-4">
            <CheckCircle size={40} />
          </div>
          <CardTitle className="text-2xl text-primary font-headline">Consultation Confirmed!</CardTitle>
          <div className="space-y-2 text-muted-foreground">
            <p className="flex items-center justify-center gap-2">
              <Calendar size={16} /> {date?.toLocaleDateString()}
            </p>
            <p className="flex items-center justify-center gap-2">
              <Clock size={16} /> {selectedSlot}
            </p>
            <p className="flex items-center justify-center gap-2">
              <Video size={16} /> Virtual Meeting Link sent to your email.
            </p>
          </div>
          <Button onClick={() => setConfirmed(false)} className="bg-accent hover:bg-accent/90">
            Schedule Another
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="text-primary font-headline">Select a Date</CardTitle>
          <CardDescription>Available days for consultation.</CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-md border shadow"
          />
        </CardContent>
      </Card>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-primary font-headline">Available Doctors</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {mockDoctors.map((doc, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 border rounded-lg bg-card">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <User size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{doc.name}</p>
                    <p className="text-xs text-muted-foreground">{doc.specialty}</p>
                  </div>
                </div>
                {doc.active ? (
                  <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20">Available</Badge>
                ) : (
                  <Badge variant="secondary">In Clinic</Badge>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-primary font-headline">Select a Time Slot</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
              {timeSlots.map((slot) => (
                <Button
                  key={slot}
                  variant={selectedSlot === slot ? "default" : "outline"}
                  className={selectedSlot === slot ? "bg-accent border-accent hover:bg-accent/90" : ""}
                  onClick={() => setSelectedSlot(slot)}
                >
                  {slot}
                </Button>
              ))}
            </div>
          </CardContent>
          <div className="p-6 pt-0">
            <Button 
              className="w-full bg-primary hover:bg-primary/90 mt-4" 
              disabled={!date || !selectedSlot}
              onClick={handleBook}
            >
              Confirm Appointment
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { ConsultationScheduler } from "@/components/scheduler/ConsultationScheduler";

export default function SchedulerPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <div className="p-6 md:p-10 max-w-5xl mx-auto w-full">
          <header className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-primary font-headline">Virtual Consultation</h1>
            <p className="text-muted-foreground mt-2">
              Schedule a mock session with our AI-simulated doctor or book a future appointment.
            </p>
          </header>
          <ConsultationScheduler />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
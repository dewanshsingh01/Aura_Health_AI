import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { HealthRecordForm } from "@/components/health-record/HealthRecordForm";

export default function RecordsPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <div className="p-6 md:p-10 max-w-4xl mx-auto w-full">
          <header className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-primary font-headline">Health Records</h1>
            <p className="text-muted-foreground mt-2">
              Keep your essential personal health information updated for a more personalized AI experience.
            </p>
          </header>
          <HealthRecordForm />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
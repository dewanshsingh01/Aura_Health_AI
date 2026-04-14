import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { SymptomCheckerForm } from "@/components/symptom-checker/SymptomCheckerForm";

export default function SymptomCheckerPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <div className="p-6 md:p-10 max-w-4xl mx-auto w-full">
          <header className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-primary font-headline">Symptom Checker</h1>
            <p className="text-muted-foreground mt-2">
              Describe your symptoms in detail to receive a preliminary AI analysis.
            </p>
          </header>
          <SymptomCheckerForm />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
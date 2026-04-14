import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { ChatbotInterface } from "@/components/chatbot/ChatbotInterface";

export default function ChatPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <div className="h-screen flex flex-col p-6 md:p-10 max-w-5xl mx-auto w-full">
          <header className="mb-6">
            <h1 className="text-3xl font-bold tracking-tight text-primary font-headline">Aura Assistant</h1>
            <p className="text-muted-foreground mt-1 text-sm">
              Your NLP-powered health query assistant. Ask me anything about general well-being.
            </p>
          </header>
          <div className="flex-1 bg-card border rounded-xl shadow-sm overflow-hidden flex flex-col">
            <ChatbotInterface />
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
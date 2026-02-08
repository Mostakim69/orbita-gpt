import SidebarIcons from "@/components/SidebarIcons";
import SidebarChats from "@/components/SidebarChats";
import Header from "@/components/Header";
import WelcomeSection from "@/components/WelcomeSection";
import ChatInput from "@/components/ChatInput";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <div className="flex h-full bg-background-light dark:bg-background-dark">
      <SidebarIcons />
      <SidebarChats />

      <main className="flex-1 flex flex-col bg-white dark:bg-slate-950">
        <Header />
        <WelcomeSection />
        <ChatInput />
      </main>

      <ThemeToggle />
    </div>
  );
}

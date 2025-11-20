import React from 'react';
import { useApp } from '@/lib/AppContext';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  FileText, 
  Settings, 
  Database, 
  Activity,
  BrainCircuit,
  ChevronRight
} from 'lucide-react';
import { Link, useLocation } from 'wouter';

export function MainLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { activeDocumentId, documents } = useApp();
  const activeDoc = documents.find(d => d.id === activeDocumentId) || documents[0];

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: Database, label: 'Knowledge Base', path: '/knowledge' },
    { icon: Activity, label: 'Evaluation', path: '/eval' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background text-foreground selection:bg-primary/20 selection:text-primary-foreground">
      {/* Sidebar */}
      <aside className="w-16 lg:w-64 flex-shrink-0 border-r border-border bg-sidebar flex flex-col justify-between z-20">
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="h-16 flex items-center justify-center lg:justify-start lg:px-6 border-b border-sidebar-border">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/25">
              <BrainCircuit className="h-5 w-5" />
            </div>
            <span className="ml-3 font-display font-bold text-lg tracking-tight hidden lg:block text-sidebar-foreground">
              NEXUS<span className="text-primary">.AGI</span>
            </span>
          </div>

          {/* Navigation */}
          <nav className="flex-1 py-6 px-2 lg:px-4 space-y-1">
            {navItems.map((item) => {
              const isActive = location === item.path;
              return (
                <Link href={item.path} key={item.path}>
                  <button
                    className={cn(
                      "w-full flex items-center justify-center lg:justify-start px-2 lg:px-3 py-2.5 rounded-md transition-all duration-200 group relative",
                      isActive 
                        ? "bg-sidebar-accent text-primary font-medium shadow-inner" 
                        : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-foreground"
                    )}
                  >
                    <item.icon className={cn("h-5 w-5 shrink-0", isActive ? "text-primary" : "group-hover:text-foreground")} />
                    <span className="ml-3 hidden lg:block">{item.label}</span>
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary rounded-r-full lg:hidden" />
                    )}
                  </button>
                </Link>
              );
            })}
          </nav>

          {/* System Status */}
          <div className="p-4 border-t border-sidebar-border hidden lg:block">
            <div className="bg-sidebar-accent/50 rounded-lg p-3 border border-sidebar-border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-muted-foreground">SYSTEM STATUS</span>
                <div className="flex items-center space-x-1">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span className="text-xs text-emerald-500 font-mono">ONLINE</span>
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-[10px] text-muted-foreground">
                  <span>Latency</span>
                  <span className="font-mono text-foreground">24ms</span>
                </div>
                <div className="flex justify-between text-[10px] text-muted-foreground">
                  <span>VRAM</span>
                  <span className="font-mono text-foreground">14.2GB</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 relative overflow-hidden bg-background">
        {/* Top Header */}
        <header className="h-16 border-b border-border flex items-center justify-between px-6 bg-background/80 backdrop-blur-md z-10 sticky top-0">
          <div className="flex items-center text-sm text-muted-foreground">
            <span className="hidden md:inline">Workspace</span>
            <ChevronRight className="h-4 w-4 mx-1" />
            <span className="text-foreground font-medium flex items-center">
              <FileText className="h-3.5 w-3.5 mr-2 text-primary" />
              {activeDoc ? activeDoc.name : "No Document Selected"}
            </span>
          </div>
          <div className="flex items-center space-x-4">
             {/* Placeholder for user profile or extra actions */}
             <div className="h-8 w-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-xs font-medium text-primary">
               JD
             </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-hidden">
          {children}
        </div>
      </main>
    </div>
  );
}

import React from 'react';
import { useApp } from '@/lib/AppContext';
import { cn } from '@/lib/utils';
import { Search, ZoomIn, ZoomOut, Download, ChevronLeft, ChevronRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell } from 'recharts';

const data = [
  { name: '2022', value: 4.8 },
  { name: '2023', value: 1.6 },
  { name: '2024', value: 2.0 },
  { name: '2025', value: 2.2 },
];

export function DocumentViewer() {
  const { activeCitationId } = useApp();
  
  return (
    <div className="h-full flex flex-col bg-card border-l border-border">
      {/* Toolbar */}
      <div className="h-14 border-b border-border flex items-center justify-between px-4 bg-card/50 backdrop-blur">
        <div className="flex items-center space-x-1 text-muted-foreground">
           <button className="p-1.5 hover:bg-accent hover:text-foreground rounded-md transition-colors">
             <Search className="h-4 w-4" />
           </button>
           <div className="h-4 w-[1px] bg-border mx-2" />
           <button className="p-1.5 hover:bg-accent hover:text-foreground rounded-md transition-colors">
             <ZoomOut className="h-4 w-4" />
           </button>
           <span className="text-xs font-mono px-2 min-w-[3rem] text-center">100%</span>
           <button className="p-1.5 hover:bg-accent hover:text-foreground rounded-md transition-colors">
             <ZoomIn className="h-4 w-4" />
           </button>
        </div>
        
        <div className="flex items-center space-x-2">
           <div className="flex items-center bg-secondary/50 rounded-md px-2 py-1 border border-border">
              <button className="p-0.5 hover:text-primary"><ChevronLeft className="h-3 w-3" /></button>
              <span className="text-[10px] mx-2 font-mono">1 / 12</span>
              <button className="p-0.5 hover:text-primary"><ChevronRight className="h-3 w-3" /></button>
           </div>
           <div className="h-4 w-[1px] bg-border mx-1" />
           <button className="p-1.5 hover:bg-accent hover:text-foreground rounded-md transition-colors">
             <Download className="h-4 w-4" />
           </button>
        </div>
      </div>

      {/* Document Canvas */}
      <div className="flex-1 overflow-y-auto bg-zinc-950/90 p-8 relative flex justify-center">
        {/* Simulated PDF Page */}
        <div className="w-full max-w-[650px] bg-white min-h-[900px] shadow-2xl relative text-black font-serif p-12 text-[11px] leading-relaxed select-none overflow-hidden group ring-1 ring-white/10">
          {/* Header */}
          <div className="flex justify-between items-start border-b-2 border-black pb-4 mb-8 opacity-90">
             <div>
               <h1 className="text-2xl font-bold mb-1 tracking-tight">IMF Country Report No. 25/47</h1>
               <h2 className="text-lg font-bold text-zinc-700">QATAR</h2>
             </div>
             <div className="text-right">
               <div className="font-bold">February 2025</div>
               <div className="italic text-zinc-600">2024 ARTICLE IV CONSULTATION</div>
             </div>
          </div>

          {/* Body Text with Highlight logic */}
          <div className="columns-2 gap-8 text-justify opacity-90 text-zinc-800">
             <h3 className="font-bold mb-2 uppercase text-[9px] tracking-widest text-zinc-500">Executive Summary</h3>
             
             <p className="mb-6 first-letter:text-3xl first-letter:font-bold first-letter:float-left first-letter:mr-2">
               <span className={cn("transition-all duration-300 rounded px-0.5", activeCitationId === 'cit-1' ? "bg-yellow-300/50 ring-2 ring-yellow-400 shadow-sm" : "")}>
                 Real GDP growth is projected to improve gradually to 2 percent in 2024–25 supported by public investment, spillovers from the ongoing LNG expansion project, and strong tourism.
               </span>
               {' '}Medium-term growth is expected to accelerate to 4¾ percent on average, boosted by the significant LNG production expansion and initial gains from implementing reforms guided by the Third National Development Strategy (NDS3).
             </p>
             
             <p className="mb-6">
               <span className={cn("transition-all duration-300 rounded px-0.5", activeCitationId === 'cit-2' ? "bg-yellow-300/50 ring-2 ring-yellow-400 shadow-sm" : "")}>
                 Headline inflation will likely ease to 1 percent in 2024 and converge to around 2 percent over the medium term.
               </span>
               {' '}With lower hydrocarbon prices, both the current account and fiscal surpluses narrowed in 2023, to 17 percent of GDP and 5½ percent of GDP, respectively.
             </p>

             {/* Mock Chart in PDF using Recharts */}
             <div className="break-inside-avoid mb-8 p-4 border border-zinc-200 bg-zinc-50 rounded-lg shadow-inner">
                <div className="text-[9px] font-bold mb-4 text-center uppercase tracking-wider text-zinc-600">Figure 1. Real GDP Growth Projections</div>
                <div className="h-32 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                      <XAxis dataKey="name" tick={{fontSize: 8}} axisLine={false} tickLine={false} />
                      <YAxis tick={{fontSize: 8}} axisLine={false} tickLine={false} />
                      <Bar dataKey="value" radius={[2, 2, 0, 0]}>
                        {data.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index > 1 ? '#3b82f6' : '#94a3b8'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="text-[7px] text-center text-zinc-400 mt-2">Source: IMF Staff Estimates</div>
             </div>

             <h3 className="font-bold mb-2 uppercase text-[9px] tracking-widest text-zinc-500">Risks & Policies</h3>

             <p className="mb-6">
               <span className={cn("transition-all duration-300 rounded px-0.5", activeCitationId === 'cit-3' ? "bg-yellow-300/50 ring-2 ring-yellow-400 shadow-sm" : "")}>
                 Risks to the outlook are broadly balanced. Main downside risks stem from the global headwinds, including a sharper-than-expected global growth slowdown.
               </span>
               {' '}Domestic downside risk stems mainly from further weaknesses in the real estate sector, although strong tourism and policy measures introduced in 2023 could mitigate the risk.
             </p>
             
             <p className="mb-6">
               Directors commended the authorities’ commitment to continued fiscal prudence and called for accelerating fiscal reforms. They recommended adopting a medium-term fiscal anchor to help ensure intergenerational equity, and reiterated the need to accelerate revenue diversification.
             </p>
             
             <p className="mb-6">
               Qatar has started to implement the ambitious Third National Development Strategy (NDS3) to build a more diversified, knowledge-based and private sector-driven economy.
             </p>
          </div>

          {/* Footer */}
          <div className="absolute bottom-8 left-0 w-full text-center">
             <div className="w-16 h-[1px] bg-zinc-300 mx-auto mb-2" />
             <span className="text-[8px] text-zinc-400 uppercase tracking-widest">© 2025 International Monetary Fund</span>
          </div>
        </div>
      </div>
    </div>
  );
}

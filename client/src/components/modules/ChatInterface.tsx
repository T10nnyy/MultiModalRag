import React, { useRef, useEffect } from 'react';
import { useApp } from '@/lib/AppContext';
import { cn } from '@/lib/utils';
import { Send, User, Bot, FileText, Sparkles, ExternalLink, Paperclip, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from '@/hooks/use-toast';

export function ChatInterface() {
  const { messages, sendMessage, isProcessing, setActiveCitation, addDocument } = useApp();
  const [input, setInput] = React.useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendMessage(input);
    setInput('');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      addDocument(file);
      toast({
        title: "File uploaded",
        description: `Processing ${file.name}...`,
      });
    }
  };

  return (
    <div className="flex flex-col h-full bg-background/50 backdrop-blur-sm">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-6 scroll-smooth" ref={scrollRef}>
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
            <div className="bg-primary/10 p-4 rounded-full mb-4 ring-1 ring-primary/20">
              <Bot className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Nexus Intelligence</h3>
            <p className="max-w-md text-center text-sm">
              I've analyzed the Qatar IMF Report. You can ask me about GDP projections, inflation risks, or upload a new document to analyze.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-8 w-full max-w-lg">
              {["What is the GDP outlook?", "Summarize the risks", "Show me inflation trends", "Explain NDS3 goals"].map((q) => (
                <button 
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="text-xs text-left p-3 rounded-lg bg-secondary/50 hover:bg-secondary hover:text-primary transition-colors border border-border"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <motion.div 
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              "flex w-full max-w-3xl mx-auto gap-4",
              msg.role === 'user' ? "flex-row-reverse" : "flex-row"
            )}
          >
            {/* Avatar */}
            <div className={cn(
              "flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center border shadow-sm",
              msg.role === 'user' 
                ? "bg-secondary border-secondary-foreground/10 text-secondary-foreground" 
                : "bg-primary border-primary/10 text-primary-foreground"
            )}>
              {msg.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
            </div>

            {/* Content */}
            <div className={cn(
              "flex flex-col max-w-[80%]",
              msg.role === 'user' ? "items-end" : "items-start"
            )}>
              <div className={cn(
                "rounded-2xl px-5 py-3.5 shadow-sm text-sm leading-relaxed",
                msg.role === 'user' 
                  ? "bg-secondary text-secondary-foreground rounded-tr-none" 
                  : "bg-card border border-border text-card-foreground rounded-tl-none glass-card"
              )}>
                {msg.content}
              </div>

              {/* Citations */}
              {msg.citations && msg.citations.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {msg.citations.map((cit) => (
                    <button
                      key={cit.id}
                      onClick={() => setActiveCitation(cit.id)}
                      className="group flex items-center text-[10px] px-2 py-1 rounded-md bg-primary/5 text-primary border border-primary/10 hover:bg-primary/15 transition-all"
                    >
                      <FileText className="h-3 w-3 mr-1.5 opacity-70 group-hover:opacity-100" />
                      <span className="opacity-90 group-hover:opacity-100">Page {cit.pageNumber}</span>
                      <span className="mx-1.5 text-primary/20">|</span>
                      <span className="font-mono opacity-70 group-hover:opacity-100">{(cit.relevance * 100).toFixed(0)}%</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        ))}

        {isProcessing && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex w-full max-w-3xl mx-auto gap-4"
          >
            <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
              <Bot className="h-4 w-4" />
            </div>
            <div className="flex items-center space-x-2 text-muted-foreground text-sm pt-2">
              <Sparkles className="h-4 w-4 animate-pulse text-primary" />
              <span>Analyzing document context...</span>
            </div>
          </motion.div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 lg:p-6 border-t border-border bg-background/95 backdrop-blur z-10">
        <div className="max-w-3xl mx-auto relative">
          <form onSubmit={handleSubmit} className="relative flex items-center gap-2">
            <input 
              type="file" 
              className="hidden" 
              ref={fileInputRef} 
              onChange={handleFileUpload}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="p-3 text-muted-foreground hover:text-primary hover:bg-secondary rounded-xl transition-colors"
              title="Upload Document or Image"
            >
              <Paperclip className="h-5 w-5" />
            </button>
            
            <div className="relative flex-1">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about the document..."
                className="w-full bg-secondary/50 border border-input text-foreground rounded-xl pl-4 pr-12 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring/50 transition-all placeholder:text-muted-foreground/50 shadow-inner"
                disabled={isProcessing}
              />
              <button 
                type="submit"
                disabled={!input.trim() || isProcessing}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md shadow-primary/20"
              >
                {isProcessing ? (
                  <div className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </button>
            </div>
          </form>
          <div className="text-[10px] text-center mt-3 text-muted-foreground/60 flex justify-center items-center gap-4">
             <span className="flex items-center gap-1"><ImageIcon className="h-3 w-3" /> Multi-modal supported</span>
             <span className="flex items-center gap-1"><FileText className="h-3 w-3" /> PDF / Docx</span>
          </div>
        </div>
      </div>
    </div>
  );
}

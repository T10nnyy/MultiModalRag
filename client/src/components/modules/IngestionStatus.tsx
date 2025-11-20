import React from 'react';
import { useApp } from '@/lib/AppContext';
import { cn } from '@/lib/utils';
import { 
  Loader2, 
  CheckCircle2, 
  FileText, 
  Image as ImageIcon, 
  Table as TableIcon,
  AlertCircle
} from 'lucide-react';
import { motion } from 'framer-motion';

export function IngestionStatus() {
  const { documents } = useApp();
  const activeDoc = documents[documents.length - 1];

  if (!activeDoc) return null;

  const steps = [
    { id: 'upload', label: 'Upload Complete', icon: CheckCircle2, status: 'complete' },
    { id: 'ocr', label: 'OCR Processing', icon: FileText, status: activeDoc.progress > 30 ? 'complete' : 'processing' },
    { id: 'vision', label: 'Vision Analysis', icon: ImageIcon, status: activeDoc.progress > 60 ? 'complete' : (activeDoc.progress > 30 ? 'processing' : 'waiting') },
    { id: 'embed', label: 'Vector Embedding', icon: TableIcon, status: activeDoc.progress === 100 ? 'complete' : (activeDoc.progress > 60 ? 'processing' : 'waiting') },
  ];

  return (
    <div className="w-full bg-card border border-border rounded-lg p-4 mb-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-foreground flex items-center">
          <ActivityIcon className="h-4 w-4 mr-2 text-primary" />
          Ingestion Pipeline
        </h3>
        <span className="text-xs font-mono text-muted-foreground">
          ID: {activeDoc.id.split('-')[1]}
        </span>
      </div>

      <div className="relative">
        {/* Progress Bar Background */}
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-muted -translate-y-1/2 z-0" />
        
        {/* Active Progress */}
        <motion.div 
          className="absolute top-1/2 left-0 h-0.5 bg-primary -translate-y-1/2 z-0" 
          initial={{ width: 0 }}
          animate={{ width: `${activeDoc.progress}%` }}
          transition={{ duration: 0.5 }}
        />

        <div className="relative z-10 flex justify-between">
          {steps.map((step, index) => {
            const isComplete = step.status === 'complete';
            const isProcessing = step.status === 'processing';
            
            return (
              <div key={step.id} className="flex flex-col items-center">
                <div 
                  className={cn(
                    "h-8 w-8 rounded-full flex items-center justify-center border-2 transition-colors duration-300 bg-background",
                    isComplete ? "border-primary bg-primary text-primary-foreground" : 
                    isProcessing ? "border-primary text-primary animate-pulse" : 
                    "border-muted text-muted-foreground"
                  )}
                >
                  {isProcessing ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <step.icon className="h-4 w-4" />
                  )}
                </div>
                <span className={cn(
                  "text-[10px] mt-2 font-medium transition-colors duration-300",
                  isComplete || isProcessing ? "text-primary" : "text-muted-foreground"
                )}>
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ActivityIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  )
}

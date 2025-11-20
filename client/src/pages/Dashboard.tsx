import React from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { ChatInterface } from '@/components/modules/ChatInterface';
import { DocumentViewer } from '@/components/modules/DocumentViewer';
import { IngestionStatus } from '@/components/modules/IngestionStatus';
import { AppProvider } from '@/lib/AppContext';
import generatedImage from '@assets/generated_images/futuristic_dark_data_interface_background_with_subtle_grid_lines_and_glowing_nodes.png';

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"

export default function Dashboard() {
  return (
    <AppProvider>
      <MainLayout>
        <div className="h-[calc(100vh-4rem)] w-full relative">
          {/* Background Layer */}
          <div 
            className="absolute inset-0 z-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: `url(${generatedImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />

          <ResizablePanelGroup direction="horizontal" className="z-10 relative">
            {/* Left: Chat & Status */}
            <ResizablePanel defaultSize={55} minSize={30}>
              <div className="h-full flex flex-col p-4 lg:p-6 max-w-5xl mx-auto w-full">
                <IngestionStatus />
                <div className="flex-1 border border-border rounded-2xl overflow-hidden shadow-2xl bg-background/40 backdrop-blur-sm">
                  <ChatInterface />
                </div>
              </div>
            </ResizablePanel>
            
            <ResizableHandle className="bg-border/50 w-1.5 hover:bg-primary/50 transition-colors" />
            
            {/* Right: Document Viewer */}
            <ResizablePanel defaultSize={45} minSize={20}>
              <DocumentViewer />
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </MainLayout>
    </AppProvider>
  );
}

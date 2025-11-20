import React, { createContext, useContext, useState, useEffect } from 'react';

// Types
export type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  citations?: Citation[];
};

export type Citation = {
  id: string;
  documentId: string;
  pageNumber: number;
  text: string;
  relevance: number; // 0-1
};

export type DocumentStatus = 'uploading' | 'processing' | 'ready' | 'error';

export type Document = {
  id: string;
  name: string;
  type: 'pdf' | 'image' | 'text';
  size: string;
  status: DocumentStatus;
  progress: number; // 0-100
  uploadedAt: Date;
};

interface AppState {
  documents: Document[];
  messages: Message[];
  isProcessing: boolean;
  activeDocumentId: string | null;
  activeCitationId: string | null;
  
  // Actions
  addDocument: (file: File) => void;
  sendMessage: (text: string) => void;
  setActiveDocument: (id: string) => void;
  setActiveCitation: (id: string | null) => void;
  reset: () => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

// Mock Data derived from the provided qatar_test_doc.pdf
const MOCK_RESPONSES: Record<string, string> = {
  default: "Based on the Qatar 2024 Article IV Consultation, real GDP growth is projected to improve gradually to 2 percent in 2024–25. This growth is supported by public investment, spillovers from the ongoing LNG expansion project, and strong tourism sectors.",
  inflation: "Headline inflation is projected to ease to 1 percent in 2024 and converge to around 2 percent over the medium term, according to the report.",
  risks: "The report indicates that risks to the outlook are broadly balanced. Downside risks mainly stem from global headwinds like sharper-than-expected growth slowdowns and geopolitical tensions. Domestically, the real estate sector poses a potential risk, though policy measures may mitigate this.",
  fiscal: "The authorities remain committed to fiscal prudence. The report recommends adopting a medium-term fiscal anchor to ensure intergenerational equity and accelerating revenue diversification, specifically by introducing a value-added tax (VAT).",
};

const MOCK_CITATIONS: Citation[] = [
  {
    id: 'cit-1',
    documentId: 'doc-1',
    pageNumber: 1,
    text: "Real GDP growth is projected to improve gradually to 2 percent in 2024–25 supported by public investment, spillovers from the ongoing LNG expansion project, and strong tourism.",
    relevance: 0.98
  },
  {
    id: 'cit-2',
    documentId: 'doc-1',
    pageNumber: 1,
    text: "Headline inflation will likely ease to 1 percent in 2024 and converge to around 2 percent over the medium term.",
    relevance: 0.92
  },
  {
    id: 'cit-3',
    documentId: 'doc-1',
    pageNumber: 2,
    text: "Risks to the outlook are broadly balanced. Main downside risks stem from the global headwinds...",
    relevance: 0.89
  }
];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [documents, setDocuments] = useState<Document[]>([
    {
      id: 'doc-1',
      name: 'qatar_test_doc.pdf',
      type: 'pdf',
      size: '4.2 MB',
      status: 'ready',
      progress: 100,
      uploadedAt: new Date()
    }
  ]);
  
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'msg-1',
      role: 'assistant',
      content: "I have successfully ingested 'qatar_test_doc.pdf'. I'm ready to answer questions about Qatar's economic outlook, fiscal policy, or the NDS3 strategy.",
      timestamp: new Date()
    }
  ]);

  const [isProcessing, setIsProcessing] = useState(false);
  const [activeDocumentId, setActiveDocumentId] = useState<string | null>('doc-1');
  const [activeCitationId, setActiveCitationId] = useState<string | null>(null);

  const addDocument = (file: File) => {
    const newDoc: Document = {
      id: `doc-${Date.now()}`,
      name: file.name,
      type: 'pdf',
      size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
      status: 'uploading',
      progress: 0,
      uploadedAt: new Date()
    };
    
    setDocuments(prev => [...prev, newDoc]);

    // Simulate upload/processing
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setDocuments(prev => prev.map(d => d.id === newDoc.id ? { ...d, progress, status: progress < 100 ? 'processing' : 'ready' } : d));
      
      if (progress >= 100) {
        clearInterval(interval);
      }
    }, 500);
  };

  const sendMessage = async (text: string) => {
    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMsg]);
    setIsProcessing(true);

    // Simulate RAG latency
    setTimeout(() => {
      let responseText = MOCK_RESPONSES.default;
      let citations = [MOCK_CITATIONS[0]];
      
      const lowerText = text.toLowerCase();
      if (lowerText.includes('inflation') || lowerText.includes('price')) {
        responseText = MOCK_RESPONSES.inflation;
        citations = [MOCK_CITATIONS[1]];
      } else if (lowerText.includes('risk') || lowerText.includes('downside')) {
        responseText = MOCK_RESPONSES.risks;
        citations = [MOCK_CITATIONS[2]];
      } else if (lowerText.includes('fiscal') || lowerText.includes('tax') || lowerText.includes('vat')) {
        responseText = MOCK_RESPONSES.fiscal;
        citations = []; // Add a specific citation if we had one mapped
      }

      const aiMsg: Message = {
        id: `msg-${Date.now() + 1}`,
        role: 'assistant',
        content: responseText,
        timestamp: new Date(),
        citations: citations
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsProcessing(false);
    }, 1500);
  };

  const reset = () => {
    setMessages([]);
    setDocuments([]);
  };

  return (
    <AppContext.Provider value={{
      documents,
      messages,
      isProcessing,
      activeDocumentId,
      activeCitationId,
      addDocument,
      sendMessage,
      setActiveDocument: setActiveDocumentId,
      setActiveCitation: setActiveCitationId,
      reset
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

import React from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { useApp } from '@/lib/AppContext';
import { FileText, HardDrive, Clock, MoreVertical, Trash2, Eye } from 'lucide-react';
import { format } from 'date-fns';

export default function KnowledgeBase() {
  const { documents } = useApp();

  return (
    <MainLayout>
      <div className="p-8 max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Knowledge Base</h1>
            <p className="text-muted-foreground mt-1">Manage your ingested documents and vector indices.</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-card border border-border px-4 py-2 rounded-lg flex items-center text-sm text-muted-foreground">
              <HardDrive className="h-4 w-4 mr-2 text-primary" />
              <span>Vector DB Size: 14.2 MB</span>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="px-6 py-4 font-medium text-muted-foreground">Document Name</th>
                <th className="px-6 py-4 font-medium text-muted-foreground">Type</th>
                <th className="px-6 py-4 font-medium text-muted-foreground">Size</th>
                <th className="px-6 py-4 font-medium text-muted-foreground">Uploaded</th>
                <th className="px-6 py-4 font-medium text-muted-foreground">Status</th>
                <th className="px-6 py-4 font-medium text-muted-foreground text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {documents.map((doc) => (
                <tr key={doc.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="h-8 w-8 rounded bg-primary/10 flex items-center justify-center mr-3 text-primary">
                        <FileText className="h-4 w-4" />
                      </div>
                      <span className="font-medium text-foreground">{doc.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="uppercase text-xs font-bold tracking-wider text-muted-foreground bg-secondary px-2 py-1 rounded">
                      {doc.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground font-mono">{doc.size}</td>
                  <td className="px-6 py-4 text-muted-foreground">
                    <div className="flex items-center">
                      <Clock className="h-3 w-3 mr-1.5 opacity-70" />
                      {format(doc.uploadedAt, 'MMM d, HH:mm')}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <span className={`h-2 w-2 rounded-full ${doc.status === 'ready' ? 'bg-emerald-500' : 'bg-yellow-500 animate-pulse'}`} />
                      <span className="capitalize text-muted-foreground">{doc.status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button className="p-2 hover:bg-secondary rounded-md text-muted-foreground hover:text-foreground transition-colors">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="p-2 hover:bg-destructive/10 rounded-md text-muted-foreground hover:text-destructive transition-colors">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {documents.length === 0 && (
            <div className="p-12 text-center text-muted-foreground">
              No documents found. Upload a document to get started.
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}

import React, { useEffect, useRef } from 'react';
import { Tab } from '../../shared/types';

interface WebViewProps {
  tab: Tab;
  onNavigate: (url: string) => void;
  onUpdate: (updates: Partial<Tab>) => void;
}

export default function WebView({ tab, onNavigate, onUpdate }: WebViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!tab.isActive || !containerRef.current) return;

    const container = containerRef.current;
    container.innerHTML = '';

    const webview = document.createElement('webview');
    webview.src = tab.url || 'about:blank';
    webview.style.width = '100%';
    webview.style.height = '100%';
    webview.setAttribute('allowpopups', 'true');

    const handleDidStartLoading = () => {
      onUpdate({ isLoading: true });
    };

    const handleDidStopLoading = () => {
      onUpdate({ isLoading: false });
    };

    const handleDidNavigate = (event: any) => {
      onNavigate(event.url);
      onUpdate({ 
        url: event.url, 
        canGoBack: (webview as any).canGoBack(), 
        canGoForward: (webview as any).canGoForward() 
      });
    };

    const handlePageTitleUpdated = (event: any) => {
      onUpdate({ title: event.title });
    };

    const handleDidFailLoad = () => {
      onUpdate({ isLoading: false });
    };

    webview.addEventListener('did-start-loading', handleDidStartLoading);
    webview.addEventListener('did-stop-loading', handleDidStopLoading);
    webview.addEventListener('did-navigate', handleDidNavigate);
    webview.addEventListener('page-title-updated', handlePageTitleUpdated);
    webview.addEventListener('did-fail-load', handleDidFailLoad);

    container.appendChild(webview);

    return () => {
      webview.removeEventListener('did-start-loading', handleDidStartLoading);
      webview.removeEventListener('did-stop-loading', handleDidStopLoading);
      webview.removeEventListener('did-navigate', handleDidNavigate);
      webview.removeEventListener('page-title-updated', handlePageTitleUpdated);
      webview.removeEventListener('did-fail-load', handleDidFailLoad);
      container.innerHTML = '';
    };
  }, [tab.url, tab.isActive, onNavigate, onUpdate]);

  if (!tab.isActive) {
    return null;
  }

  return <div ref={containerRef} className="w-full h-full" />;
}

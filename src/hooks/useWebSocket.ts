import { useEffect } from 'react';

export default function useWebSocket(url: string) {
  useEffect(() => {
    const ws = new WebSocket(url);

    ws.onopen = () => {
      console.log('✅ WebSocket connected');
    };

    ws.onmessage = (event: MessageEvent) => {
      console.log('📨 Message from server:', event.data);
    };

    ws.onerror = (event: Event) => {
      console.error('❌ WebSocket error:', event);
    };

    ws.onclose = (event: CloseEvent) => {
      console.log('🔌 WebSocket closed:', event.code, event.reason);
    };

    return () => {
      ws.close();
    };
  }, [url]);
}

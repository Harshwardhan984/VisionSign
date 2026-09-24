const WS_BASE_URL = import.meta.env.VITE_WS_URL || (window.location.protocol === 'https:' ? 'wss:' : 'ws:') + '//' + window.location.host;

export class VisionSignWebSocket {
  private url: string;
  private socket: WebSocket | null = null;
  private onMessageCallback: ((data: any) => void) | null = null;
  private onErrorCallback: ((err: any) => void) | null = null;
  private onStatusChangeCallback: ((connected: boolean) => void) | null = null;

  constructor(endpoint: string) {
    this.url = `${WS_BASE_URL}${endpoint}`;
  }

  connect(
    onMessage: (data: any) => void,
    onStatusChange?: (connected: boolean) => void,
    onError?: (err: any) => void
  ) {
    this.onMessageCallback = onMessage;
    this.onStatusChangeCallback = onStatusChange || null;
    this.onErrorCallback = onError || null;

    try {
      this.socket = new WebSocket(this.url);

      this.socket.onopen = () => {
        if (this.onStatusChangeCallback) this.onStatusChangeCallback(true);
      };

      this.socket.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          if (this.onMessageCallback) this.onMessageCallback(data);
        } catch (e) {
          console.error("WS JSON parse error", e);
        }
      };

      this.socket.onerror = (error) => {
        if (this.onErrorCallback) this.onErrorCallback(error);
      };

      this.socket.onclose = () => {
        if (this.onStatusChangeCallback) this.onStatusChangeCallback(false);
      };
    } catch (err) {
      if (this.onErrorCallback) this.onErrorCallback(err);
    }
  }

  send(data: any) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify(data));
    }
  }

  disconnect() {
    if (this.socket) {
      this.socket.close();
      this.socket = null;
    }
  }
}

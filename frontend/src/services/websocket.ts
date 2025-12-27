import { io, Socket } from 'socket.io-client'

class WebSocketService {
  private socket: Socket | null = null

  connect(url: string = 'ws://localhost:8000') {
    this.socket = io(url, { transports: ['websocket'] })
    
    this.socket.on('connect', () => console.log('WebSocket connected'))
    this.socket.on('disconnect', () => console.log('WebSocket disconnected'))
    
    return this.socket
  }

  subscribe(event: string, callback: (data: any) => void) {
    this.socket?.on(event, callback)
  }

  unsubscribe(event: string) {
    this.socket?.off(event)
  }

  emit(event: string, data: any) {
    this.socket?.emit(event, data)
  }

  disconnect() {
    this.socket?.disconnect()
    this.socket = null
  }
}

export const wsService = new WebSocketService()

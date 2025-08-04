import { Server as IOServer, Socket } from "socket.io";
import type { Server as HTTPServer } from "http";

export class SocketService {
    private static instance: SocketService;
    private io: IOServer | null = null;
    private onlineUsers: Map<string, string> = new Map();

    private constructor() {}

    public static getInstance(): SocketService {
        if (!SocketService.instance) {
            SocketService.instance = new SocketService();
        }
        return SocketService.instance;
    }

    public init(server: HTTPServer) {
        if (this.io) return;
        this.io = new IOServer(server);

        this.io.on("connection", (socket: Socket) => {
            // this.onlineUsers.set(socket.id, "");
            console.log("Socket connected:", socket.id);
            socket.on("me", (userId:string) => {
                this.onlineUsers.set(userId, socket.id);
                console.log("List of online users");
                console.log([...this.onlineUsers]);
            });
            socket.on("disconnect", () => {
                this.onlineUsers.delete(socket.id);
                console.log("Socket disconnected:", socket.id);
            });
        });
    }

    public emitToAll(event: string, data: any) {
        this.io?.emit(event, data);
    }

    public emitToUser(socketId: string, event: string, data: any) {
        this.io?.to(socketId).emit(event, data);
    }

    public getOnlineUsers() {
        return this.onlineUsers;
    }

    public getIO(): IOServer {
        if (!this.io) throw new Error("Socket.IO not initialized");
        return this.io;
    }
}

const socketService = SocketService.getInstance();

export default socketService;

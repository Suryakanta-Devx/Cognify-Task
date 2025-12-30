import org.java_websocket.server.WebSocketServer;
import org.java_websocket.WebSocket;
import org.java_websocket.handshake.ClientHandshake;
import java.net.InetSocketAddress;
import java.util.Collections;
import java.util.HashSet;
import java.util.Set;

public class ChatServer extends WebSocketServer {

    // Store all connected clients to broadcast messages
    private Set<WebSocket> conns = Collections.synchronizedSet(new HashSet<>());

    public ChatServer(int port) {
        super(new InetSocketAddress(port));
    }

    @Override
    public void onOpen(WebSocket conn, ClientHandshake handshake) {
        conns.add(conn);
        System.out.println("New connection from " + conn.getRemoteSocketAddress());
        broadcast("User joined the chat!"); 
    }

    @Override
    public void onClose(WebSocket conn, int code, String reason, boolean remote) {
        conns.remove(conn);
        System.out.println("Closed connection to " + conn.getRemoteSocketAddress());
        broadcast("User left the chat.");
    }

    @Override
    public void onMessage(WebSocket conn, String message) {
        System.out.println("Received: " + message);
        broadcast(message);
    }

    @Override
    public void onError(WebSocket conn, Exception ex) {
        if (conn != null) {
            conns.remove(conn);
        }
        ex.printStackTrace();
    }

    @Override
    public void onStart() {
        System.out.println("Chat Server started on port: " + getPort());
    }

    public static void main(String[] args) {
        int port = 8887; 
        ChatServer server = new ChatServer(port);
        server.start();
        System.out.println("Server acts as a WebSocket gateway for the HTML client.");
    }
}
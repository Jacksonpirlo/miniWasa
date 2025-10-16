import { useEffect, useRef, useState } from "react";
import axios from "axios";

export default function Home() {
  const [text, setText] = useState("");
  const [messages, setMessages] = useState<string[]>([]);
  const ws = useRef<WebSocket | null>(null);
  
  // Usar URL relativa para que funcione en desarrollo y producción
  const API = "/api/message";

  useEffect(() => {
    //Cargar mensajes previos de la base de datos
    const loadMessages = async () => {
      try {
        const res = await axios.get(API);
        // El backend devuelve un array de objetos con propiedad "content"
        const msgs = res.data.map((m: { content: string }) => m.content);
        setMessages(msgs);
      } catch (err) {
        console.error("Error loading messages:", err);
      }
    };

    loadMessages();

    // Nota: WebSocket en Vercel requiere configuración especial
    // Por ahora, deshabilitamos WebSocket en producción
    // Para tiempo real en Vercel, considera usar Pusher, Ably, o Socket.io con adaptador
    const wsUrl = process.env.NEXT_PUBLIC_WS_URL || "ws://localhost:8080";
    
    try {
      ws.current = new WebSocket(wsUrl);

      ws.current.onmessage = (event) => {
        setMessages((prev) => [...prev, event.data]);
      };
    } catch (err) {
      console.error("WebSocket connection error:", err);
    }

    return () => {
      ws.current?.close();
    };
  }, []);

  const sendMessage = async () => {
    if (!text.trim()) return;

    try {
      //Enviar mensaje al backend (usando "content" como espera la API)
      await axios.post(API, { content: text });

      //Enviar por WebSocket (para tiempo real)
      if (ws.current?.readyState === WebSocket.OPEN) {
        ws.current.send(text);
      }

      //No añadimos el mensaje aquí porque llegará por WebSocket
      //Si el WebSocket no está conectado, añadimos manualmente
      if (!ws.current || ws.current.readyState !== WebSocket.OPEN) {
        setMessages((prev) => [...prev, text]);
      }
      
      setText("");
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  return (
    <>
    <h1 className="text-xl mb-2">Wasa</h1>
      <section>
        <article className="border border-gray-400 p-4 rounded-lg h-64 overflow-auto">
          {messages.map((msg, i) => (
            <p key={i} className="text-white mb-1">
              {msg}
            </p>
          ))}
        </article>
      </section>

      <section className="mt-4">
        <textarea
          className="bg-gray-600 rounded-2xl text-white p-2 w-full"
          value={text}
          onChange={(e) => setText(e.target.value)}
        ></textarea>
        <button
          className="bg-gray-600 rounded-2xl p-2 mt-2 w-full"
          onClick={sendMessage}
        >
          Enviar
        </button>
      </section>
    </>
  );
}

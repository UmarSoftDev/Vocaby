// src/context/SocketProvider.jsx
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { initSocket } from "../socket";
import toast from "react-hot-toast";
import { SocketContext } from "./SocketContext"; // <-- FIXED

export function SocketProvider({ children }) {
  const token = useSelector((state) => state.auth?.token);
  const userId = useSelector((state) => state.auth?.user?._id);

  console.log("token : ", token);

  const [socket, setSocket] = useState(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    if (!token) {
      if (socket) {
        socket.disconnect();
        setSocket(null);
      }
      setConnected(false);
      return;
    }

    const s = initSocket(token);
    setSocket(s);

    s.on("connect", () => {
      setConnected(true);
      console.log("Socket connected:", s.id);
    });

    s.on("disconnect", () => {
      setConnected(false);
      console.log("Socket disconnected");
    });

    s.on("unauthorized", () => {
      toast.error("Socket unauthorized — please login again.");
      s.disconnect();
    });

    s.on("notification:new_message", (payload) => {
      toast((t) => (
        <div onClick={() => toast.dismiss(t.id)}>
          <b>{payload.fromName || "New message"}</b>
          <div style={{ fontSize: 12 }}>{payload.text}</div>
        </div>
      ));
    });

    return () => {
      s.removeAllListeners();
      s.disconnect();
      setSocket(null);
    };
  }, [token]);

  return (
    <SocketContext.Provider value={{ socket, connected, userId }}>
      {children}
    </SocketContext.Provider>
  );
}

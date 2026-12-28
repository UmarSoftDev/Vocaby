import React, { useEffect, useState, useRef } from "react";
import { useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import useSocketContext from "../../context/useSocketContext";
import { getAllStudents } from "../../services/progressServices";
import styles from "./Chat.module.css";

export default function Chat({ withUserId }) {
  const { socket, userId } = useSocketContext();
  const { token } = useSelector((state) => state.auth || {});
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [typingUsers, setTypingUsers] = useState({});
  const messagesEndRef = useRef(null);

  const { data: students } = useQuery({
    queryKey: ["students", token],
    queryFn: () => getAllStudents(token),
    enabled: !!token,
  });

  const chatUser = students?.find(
    (student) => String(student._id) === String(withUserId)
  );

  useEffect(() => {
    if (!socket || !withUserId) return;
    socket.emit("join", { withUserId });

    const handleHistory = ({ messages: history }) => {
      setMessages(history || []);
    };
    socket.on("chat:history", handleHistory);

    return () => socket.off("chat:history", handleHistory);
  }, [socket, withUserId]);

  useEffect(() => {
    if (!socket) return;

    const handleMessage = (msg) => {
      if (
        msg.from === withUserId ||
        msg.to === withUserId ||
        msg.from === userId
      ) {
        setMessages((prev) => [...prev, msg]);
      }
    };

    const handleTyping = ({ from, isTyping }) =>
      setTypingUsers((prev) => ({ ...prev, [from]: isTyping }));

    socket.on("private:message", handleMessage);
    socket.on("typing", handleTyping);

    return () => {
      socket.off("private:message", handleMessage);
      socket.off("typing", handleTyping);
    };
  }, [socket, withUserId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!text.trim()) return;
    socket.emit("private:message", { to: withUserId, text: text.trim() });
    setText("");
    socket.emit("typing", { to: withUserId, isTyping: false });
  };

  const handleTypingChange = (e) => {
    setText(e.target.value);
    socket.emit("typing", {
      to: withUserId,
      isTyping: e.target.value.length > 0,
    });
  };

  return (
    <div className={styles.chatContainer}>
      {/* Chat Header */}
      {chatUser ? (
        <div className={`${styles.chatHeader} ${styles.otherUserHeader}`}></div>
      ) : (
        <div className={`${styles.chatHeader} ${styles.unknownUserHeader}`}>
          Unknown Student
        </div>
      )}

      <div className={styles.messagesContainer}>
        {messages.map((m, i) => {
          const isMine = String(m.from) === String(userId);
          const senderName = isMine
            ? "You"
            : students?.find((s) => String(s._id) === String(m.from))?.name ||
              "Unknown";

          return (
            <div
              key={i}
              className={`${styles.messageWrapper} ${
                isMine ? styles.sent : styles.received
              }`}
            >
              <div
                className={`${styles.senderName} ${
                  isMine ? styles.youName : styles.otherName
                }`}
              >
                {senderName}
              </div>
              <div
                className={`${styles.messageBubble} ${
                  isMine ? styles.sentBubble : styles.receivedBubble
                }`}
              >
                {m.text}
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      <div className={styles.typingIndicator}>
        {typingUsers[withUserId] && "Typing..."}
      </div>

      <div className={styles.inputContainer}>
        <input
          type="text"
          value={text}
          onChange={handleTypingChange}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Type a message..."
          className={styles.inputField}
        />
        <button onClick={sendMessage} className={styles.sendButton}>
          Send
        </button>
      </div>
    </div>
  );
}

import React, { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";

import useSocketContext from "../../context/useSocketContext";
import { getAllStudents } from "../../services/progressServices";
import { getUserChats } from "../../services/chatServices";

import styles from "./ChatList.module.css";
import Loader from "../Loader";

export default function ChatList({ onSelectUser, activeChatUser }) {
  const { socket, userId } = useSocketContext();
  const { token } = useSelector((state) => state.auth);

  const [onlineUsers, setOnlineUsers] = useState([]);
  const [unread, setUnread] = useState({});
  const [modalOpen, setModalOpen] = useState(false);

  const capitalize = (str) =>
    str?.charAt(0).toUpperCase() + str?.slice(1) || "";

  /* =====================================
          FETCH RECENT CHATS
  ======================================= */
  const {
    data: recentChats,
    isLoading: chatsLoading,
    refetch: refetchChats,
  } = useQuery({
    queryKey: ["getUserChats"],
    queryFn: () => getUserChats(token),
    refetchOnWindowFocus: true,
  });

  /* =====================================
      FETCH STUDENTS FOR NEW CHAT POPUP
  ======================================= */
  const { data: studentsData, isLoading: studentsLoading } = useQuery({
    queryKey: ["getAllStudentsForChat"],
    queryFn: () => getAllStudents(token),
    enabled: modalOpen,
  });

  // Helper to get sender name from ID
  const getSenderName = (id) => {
    const student = studentsData?.find((s) => s._id === id);
    const recent = recentChats?.find((c) => c.userId === id);
    return capitalize(student?.name || recent?.name || "Unknown");
  };

  /* =====================================
            SOCKET LISTENERS
  ======================================= */
  useEffect(() => {
    if (!socket) return;

    socket.on("online:all", ({ users }) => {
      if (Array.isArray(users)) setOnlineUsers(users);
    });

    socket.on("user:online", ({ user }) => {
      if (!user?._id) return;
      setOnlineUsers((prev) =>
        prev.find((u) => u._id === user._id) ? prev : [...prev, user]
      );
    });

    socket.on("user:offline", ({ userId: offlineId }) => {
      setOnlineUsers((prev) => prev.filter((u) => u._id !== offlineId));
    });

    socket.on("private:message", ({ from, to, text }) => {
      // 🟢 If message belongs to the active chat → refresh chat instantly
      if (activeChatUser === from || activeChatUser === to) {
        setUnread((prev) => ({ ...prev, [from]: 0 }));
        refetchChats();
        return;
      }

      // 🔵 Otherwise count unread and show toast with sender name
      setUnread((prev) => {
        const newCount = (prev[from] || 0) + 1;

        // Show toast for messages from inactive users
        const senderName = getSenderName(from);
        toast(`${senderName}: ${text}`, { id: `msg-${from}` });

        return { ...prev, [from]: newCount };
      });

      refetchChats();
    });

    return () => {
      socket.off("online:all");
      socket.off("user:online");
      socket.off("user:offline");
      socket.off("private:message");
    };
  }, [socket, activeChatUser, studentsData, recentChats]);

  /* =====================================
            SELECT CHAT USER
  ======================================= */
  const startChat = (id) => {
    onSelectUser(id);
    setUnread((prev) => ({ ...prev, [id]: 0 }));
    setModalOpen(false);

    socket.emit("join", { withUserId: id });
  };

  return (
    <div className={styles.container}>
      <h4 className={styles.title}>Recent Chats</h4>

      <button className={styles.newChatBtn} onClick={() => setModalOpen(true)}>
        ➕ New Chat
      </button>

      {/* =================== MODAL =================== */}
      {modalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h3 className={styles.modalTitle}>Start New Chat</h3>

            <button
              className={styles.closeBtn}
              onClick={() => setModalOpen(false)}
            >
              ✖
            </button>

            {studentsLoading ? (
              <Loader />
            ) : (
              <div className={styles.modalList}>
                {studentsData
                  ?.filter((s) => s._id !== userId)
                  ?.map((stu) => (
                    <div key={stu._id} className={styles.modalItem}>
                      <span>{capitalize(stu.name)}</span>
                      <button
                        className={styles.startBtn}
                        onClick={() => startChat(stu._id)}
                      >
                        Start Chat
                      </button>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* =================== RECENT CHATS =================== */}
      <div className={styles.list}>
        {chatsLoading ? (
          <Loader />
        ) : (
          recentChats?.map((chat) => {
            const isOnline = onlineUsers.some((u) => u._id === chat.userId);
            const hasUnread = unread[chat.userId] > 0;

            return (
              <div
                key={chat.userId}
                className={`${styles.userItem} ${
                  activeChatUser === chat.userId ? styles.active : ""
                } ${hasUnread ? styles.unreadHighlight : ""}`}
                onClick={() => startChat(chat.userId)}
              >
                <div>
                  <span className={styles.userName}>
                    {capitalize(chat.name)}{" "}
                    {isOnline && <span className={styles.onlineDot}></span>}
                  </span>

                  <p className={styles.lastMessage}>{chat.lastMessage}</p>
                </div>

                {hasUnread && (
                  <span className={styles.unreadBadge}>
                    {unread[chat.userId]}
                  </span>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

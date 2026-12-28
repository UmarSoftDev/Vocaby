import React, { useState } from "react";
import ChatList from "../components/chatFiles/ChatList";
import Chat from "../components/chatFiles/Chat";
import styles from "./StudentChatPage.module.css";

export default function StudentChatPage() {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div className={styles.container}>
      <div className={styles.leftPanel}>
        <ChatList
          onSelectUser={setSelectedUser}
          activeChatUser={selectedUser}
        />
      </div>

      <div className={styles.rightPanel}>
        {selectedUser ? (
          <Chat withUserId={selectedUser} />
        ) : (
          <div className={styles.noChat}>Select a user to chat</div>
        )}
      </div>
    </div>
  );
}

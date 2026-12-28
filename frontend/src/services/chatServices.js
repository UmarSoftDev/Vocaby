// File: src/services/chatServices.js

const CHAT_URL = "https://vocaby-ol0z.onrender.com/api/v1/chats";

export const getUserChats = async (token) => {
  const res = await fetch(CHAT_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to fetch chats");
  }

  const data = await res.json();
  return data.chats; // only return array of chats
};

import io from "socket.io-client";

export const initSocket = (token) => {
  console.log("token inside socket", token);
  return io("https://vocaby-ol0z.onrender.com/", {
    auth: {
      token: token, // yahan tum apna JWT pass karoge
    },
    transports: ["websocket"],
  });
};

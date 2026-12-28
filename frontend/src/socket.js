import io from "socket.io-client";

export const initSocket = (token) => {
  console.log("token inside socket", token);
  return io("http://localhost:3000/", {
    auth: {
      token: token, // yahan tum apna JWT pass karoge
    },
    transports: ["websocket"],
  });
};

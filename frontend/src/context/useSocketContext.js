import { useContext } from "react";
import { SocketContext } from "./SocketContext";

function useSocketContext() {
  return useContext(SocketContext);
}

export default useSocketContext;

import { io } from "socket.io-client";
import { ENV } from "./constants";

export let socket = null;

export function initSockets() {
  socket = io(ENV.SOCKET_URL);
  if (!socket) {
    socket = io(ENV.SOCKET_URL);
  }
}

export function disconnectSocket() {
  if (socket) {
    socket.disconnect();
    socket = null; // Limpiamos la variable
  }
}

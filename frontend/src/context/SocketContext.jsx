import { createContext, useContext, useEffect, useState } from 'react';
import { useAuthContext } from './AuthContext';
import io from 'socket.io-client';

const SocketContext = createContext();

export function SocketContextProvider({ children }) {
  const [socket, setSocket] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);

  const { authUser } = useAuthContext();

  useEffect(
    function () {
      if (authUser) {
        const socket = io('http://localhost:8000', {
          query: {
            userId: authUser._id,
          },
        });
        setSocket(socket);

        socket.on('online-users', (onlineUsers) => {
          setOnlineUsers(onlineUsers);
        });

        // Cleanup function
        // Close socket connection when component unmounts
        return () => socket.close();
      } else {
        if (socket) {
          socket.close();
          setSocket(null);
        }
      }
    },
    // FIX socket dependency issue
    [authUser],
  );

  return (
    <SocketContext.Provider value={{ socket, onlineUsers }}>
      {children}
    </SocketContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSocketContext() {
  return useContext(SocketContext);
}

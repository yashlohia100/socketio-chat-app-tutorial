import { useState } from 'react';
import toast from 'react-hot-toast';
import useConversation from '../zustand/useConversation';

export default function useSendMessage() {
  const [isLoading, setIsLoading] = useState(false);

  const { selectedConversation, messages, setMessages } = useConversation();

  async function sendMessage(message) {
    setIsLoading(true);
    try {
      const res = await fetch(
        `/api/messages/send/${selectedConversation._id}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message }),
        },
      );

      const data = await res.json();

      if (data.error) throw new Error(data.error);

      setMessages([...messages, data.message]);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  return { isLoading, sendMessage };
}

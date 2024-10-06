import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

export default function useGetConversations() {
  const [isLoading, setIsLoading] = useState(false);
  const [conversations, setConversations] = useState([]);

  useEffect(function () {
    async function getConversations() {
      setIsLoading(true);
      try {
        const res = await fetch('/api/users');

        const data = await res.json();

        if (data.error) {
          throw new Error(data.error);
        }

        setConversations(data.users);
      } catch (err) {
        toast.error(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    getConversations();
  }, []);

  return { isLoading, conversations };
}

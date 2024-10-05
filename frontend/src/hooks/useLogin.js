import { useState } from 'react';
import toast from 'react-hot-toast';
import { useAuthContext } from '../context/AuthContext';

export default function useLogin() {
  const [isLoading, setIsLoading] = useState(false);

  const { setAuthUser } = useAuthContext();

  async function login({ username, password }) {
    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (data.error) {
        throw new Error(data.error);
      }

      localStorage.setItem('auth-user', JSON.stringify(data.user));
      setAuthUser(data.user);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  return { isLoading, login };
}

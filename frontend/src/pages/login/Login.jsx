import { useState } from 'react';
import { Link } from 'react-router-dom';
import useLogin from '../../hooks/useLogin';
import toast from 'react-hot-toast';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const { isLoading, login } = useLogin();

  async function handleSubmit(e) {
    e.preventDefault();
    if (!username || !password) {
      toast.error('Please fill all the fields');
      return;
    }
    await login({ username, password });
  }

  return (
    <div className="mx-auto flex min-w-96 flex-col items-center justify-center">
      <div className="w-full rounded-lg bg-gray-400 bg-opacity-0 bg-clip-padding p-6 shadow-md backdrop-blur-lg backdrop-filter">
        <h1 className="text-center text-3xl font-semibold text-gray-300">
          Login
          <span className="text-blue-500">ChatApp</span>
        </h1>

        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="username" className="label p-2">
              <span className="label-text text-base">Username</span>
            </label>
            <input
              type="text"
              name="username"
              id="username"
              placeholder="Enter username"
              className="input input-bordered h-10 w-full"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="password" className="label">
              <span className="label-text text-base">Password</span>
            </label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder="Enter password"
              className="input input-bordered h-10 w-full"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Link
            to="/signup"
            className="mt-2 inline-block text-sm hover:text-blue-600 hover:underline"
          >
            Don&apos;t have an account?
          </Link>

          <div>
            <button className="btn btn-sm btn-block mt-2" disabled={isLoading}>
              {isLoading ? (
                <span className="loading loading-spinner"></span>
              ) : (
                'Login'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;

import { BiLogOut } from 'react-icons/bi';
import useLogout from '../../hooks/useLogout';

function LogoutButton() {
  const { isLoading, logout } = useLogout();

  return (
    <div className="mt-auto">
      {isLoading ? (
        <span className="loading loading-spinner"></span>
      ) : (
        <BiLogOut
          className="h-6 w-6 cursor-pointer text-white"
          onClick={logout}
        />
      )}
    </div>
  );
}

export default LogoutButton;

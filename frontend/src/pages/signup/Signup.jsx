import { Link } from 'react-router-dom';
import GenderCheckbox from './GenderCheckbox';
import { useState } from 'react';
import useSignup from '../../hooks/useSignup';

function Signup() {
  const { isLoading, signup } = useSignup();

  const [inputs, setInputs] = useState({
    fullName: '',
    username: '',
    password: '',
    confirmPassword: '',
    gender: '',
  });

  function handleCheckboxChange(gender) {
    setInputs((curInputs) => {
      return { ...curInputs, gender };
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await signup(inputs);
  }

  return (
    <div className="mx-auto flex min-w-96 flex-col items-center justify-center">
      <div className="w-full rounded-lg bg-gray-400 bg-opacity-0 bg-clip-padding p-6 shadow-md backdrop-blur-lg backdrop-filter">
        <h1 className="text-center text-3xl font-semibold text-gray-300">
          Signup
          <span className="text-blue-500">ChatApp</span>
        </h1>

        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="fullname" className="label p-2">
              <span className="label-text text-base">Full Name</span>
            </label>
            <input
              type="text"
              name="fullname"
              id="fullname"
              placeholder="John Doe"
              className="input input-bordered h-10 w-full"
              value={inputs.fullName}
              // onChange={(e) =>
              //   setInputs({ ...inputs, fullName: e.target.value })
              // }
              onChange={(e) =>
                setInputs((curInputs) => {
                  return { ...curInputs, fullName: e.target.value };
                })
              }
            />
          </div>

          <div>
            <label htmlFor="username" className="label p-2">
              <span className="label-text text-base">Username</span>
            </label>
            <input
              type="text"
              name="username"
              id="username"
              placeholder="johndoe"
              className="input input-bordered h-10 w-full"
              value={inputs.username}
              onChange={(e) =>
                setInputs((curInputs) => {
                  return { ...curInputs, username: e.target.value };
                })
              }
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
              value={inputs.password}
              onChange={(e) =>
                setInputs((curInputs) => {
                  return { ...curInputs, password: e.target.value };
                })
              }
            />
          </div>

          <div>
            <label htmlFor="passwordConfirm" className="label">
              <span className="label-text text-base">Confirm Password</span>
            </label>
            <input
              type="password"
              name="passwordConfirm"
              id="passwordConfirm"
              placeholder="Confirm password"
              className="input input-bordered h-10 w-full"
              value={inputs.confirmPassword}
              onChange={(e) =>
                setInputs((curInputs) => {
                  return { ...curInputs, confirmPassword: e.target.value };
                })
              }
            />
          </div>

          <GenderCheckbox
            selectedGender={inputs.gender}
            onCheckboxChange={handleCheckboxChange}
          />

          <Link
            to="/login"
            className="mt-2 inline-block text-sm hover:text-blue-600 hover:underline"
          >
            Already have an account?
          </Link>

          <div>
            <button
              className="btn btn-sm btn-block mt-2 border border-slate-700"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="loading loading-spinner"></span>
              ) : (
                'Signup'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Signup;

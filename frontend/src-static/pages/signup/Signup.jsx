import GenderCheckbox from './GenderCheckbox';

function Signup() {
  return (
    <div className="mx-auto flex min-w-96 flex-col items-center justify-center">
      <div className="w-full rounded-lg bg-gray-400 bg-opacity-0 bg-clip-padding p-6 shadow-md backdrop-blur-lg backdrop-filter">
        <h1 className="text-center text-3xl font-semibold text-gray-300">
          Signup
          <span className="text-blue-500">ChatApp</span>
        </h1>

        <form>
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
            />
          </div>

          <GenderCheckbox />

          <a
            href="#"
            className="mt-2 inline-block text-sm hover:text-blue-600 hover:underline"
          >
            Already have an account?
          </a>

          <div>
            <button className="btn btn-block btn-sm mt-2 border border-slate-700">
              Signup
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Signup;

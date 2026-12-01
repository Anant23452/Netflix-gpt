import { useRef, useState } from 'react';
import Header from './Header';
import { checkValidaData } from '../utils/Validate';

function Login() {
  const [signup, setSignup] = useState(false);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState("");
  const email = useRef(null);
  const password = useRef(null);
  const name = useRef(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationError = checkValidaData(
      email.current?.value,
      password.current?.value,
      name.current?.value,
      { requireName: signup },
    );
    setError(validationError);
    setMessage(validationError ? "" : "Input looks valid. This prototype is not connected to an account service.");
  };

  const switchMode = () => {
    setSignup((current) => !current);
    setError(null);
    setMessage("");
  };

  return (
    <div className="relative bg-black">
      <Header />
      <img src="https://www.techhive.com/wp-content/uploads/2023/10/Netflix-Hintergrund.jpg?quality=50&strip=all" alt="" />
      <form
        aria-label={signup ? "Sign-up preview" : "Sign-in preview"}
        onSubmit={handleSubmit}
        className="p-6 sm:p-12 absolute top-1/4 left-1/2 -translate-x-1/2 flex flex-col gap-4 z-10 w-[90%] max-w-md bg-gray-800 bg-opacity-80 items-center"
      >
        <h2 className="text-2xl font-bold text-white">{signup ? "Sign-up" : "Sign-in"} preview</h2>
        <p className="text-sm text-gray-200">Form-validation demo. Use sample details; no account is created or accessed.</p>
        {signup && <input aria-label="Name" type="text" placeholder="Name" ref={name} autoComplete="name" className="p-3 rounded-md w-full bg-transparent border-2 text-zinc-100" />}
        <input aria-label="Email" type="email" placeholder="Email" ref={email} autoComplete="email" className="p-3 rounded-md w-full bg-transparent border-2 text-zinc-100" />
        <input aria-label="Password" type="password" placeholder="Password" ref={password} autoComplete={signup ? "new-password" : "current-password"} className="p-3 rounded-md w-full bg-transparent border-2 text-zinc-100" />
        {error && <p role="alert" className="text-red-400">{error}</p>}
        {message && <p role="status" className="text-gray-100">{message}</p>}
        <button className="bg-red-600 text-white px-8 py-3 rounded-md text-xl font-bold" type="submit">
          {signup ? "Validate sign-up" : "Validate sign-in"}
        </button>
        <button className="text-blue-300" type="button" onClick={switchMode}>
          {signup ? "Switch to sign-in" : "Switch to sign-up"}
        </button>
      </form>
    </div>
  );
}

export default Login;

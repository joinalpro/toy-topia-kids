import { toast } from "react-toastify";
import useAuth from "../hooks/useAuth";
import CustomLink from "../shard/CustomLink";
import SocialLogin from "../shard/SocialLogin";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import logo from "../assets/login.jpg";
const Login = () => {
  const [showEye, setShowEye] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const emailRef = useRef(null);
  const { signInUser, forgotPassword } = useAuth();
  const handleLogin = async (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    try {
      await signInUser(email, password);
      navigate(location.state ? location.state : "/");
      toast.success("Login successfully!");
      form.reset();
    } catch (error) {
      console.log(error);
      if (error) toast.error("Email or password doesn’t match our records.");
    }
  };

  const handleForgotPassword = async () => {
    const email = emailRef.current.value;
    if (!email) return toast.warn("Invalid your email!");
    await forgotPassword(email);
    toast.success("reset password successfully!");
  };
  return (
    <>
      <title>Login || Page</title>
      <div
        className="flex items-center justify-center py-12 lg:h-screen bg-no-repeat bg-cover relative"
        style={{
          backgroundImage: `url(${logo})`,
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="card w-full bg-white/30 backdrop-blur-sm max-w-sm shrink-0 shadow-2xl">
          <h1 className="text-2xl font-semibold text-center mt-4">
            Login your account
          </h1>
          <form onSubmit={handleLogin} className="card-body">
            <fieldset className="fieldset">
              <label className="label">Email</label>
              <input
                ref={emailRef}
                type="email"
                name="email"
                className="input"
                placeholder="Email"
                required
              />
              <label className="label">Password</label>
              <div className="relative">
                <input
                  type={showEye ? "text" : "password"}
                  name="password"
                  className="input"
                  placeholder="Your Password"
                  required
                />
                <div className="absolute right-6 top-3 z-10 cursor-pointer">
                  {showEye ? (
                    <FaRegEye size={16} onClick={() => setShowEye(!showEye)} />
                  ) : (
                    <FaRegEyeSlash
                      size={16}
                      onClick={() => setShowEye(!showEye)}
                    />
                  )}
                </div>
              </div>
              <div>
                <a onClick={handleForgotPassword} className="link link-hover">
                  Forgot password?
                </a>
              </div>
              <button className="btn btn-neutral mt-4">Login</button>
            </fieldset>
          </form>
          <div className="px-6 space-y-3 pb-5">
            <SocialLogin />
            <CustomLink
              routPath="Dont’t Have An Account?"
              to="/auth/register"
              path="Register"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;

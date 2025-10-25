import { toast } from "react-toastify";
import useAuth from "../hooks/useAuth";
import CustomLink from "../shard/CustomLink";
import SocialLogin from "../shard/SocialLogin";
import { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router";
import logo from "../assets/login.jpg";
const Register = () => {
  const [showEye, setShowEye] = useState(false);
  const navigate = useNavigate();
  const { createUser, updateUserProfile, verificationEmail } = useAuth();
  const handleRegister = async (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;
    const terms = form.terms.checked;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9]).{6,}$/;
    if (!passwordRegex.test(password))
      return toast.error(
        "Password must be at least 6 characters long and include at least one uppercase letter, one lowercase letter, and one special character."
      );
    if (!terms) return toast.warn("Please accept terms condition!");
    try {
      const result = await createUser(email, password);
      await updateUserProfile(name, photo);
      toast.success("register successfully!");
      navigate("/");
      if (!result.user.emailVerified)
        toast.warn("Please verify your email address!");
      await verificationEmail();
      form.reset();
    } catch (error) {
      if (error) toast.error("auth/email-already-in-use");
    }
  };
  return (
    <>
      <title>Register || Page</title>
      <div
        className="flex items-center justify-center py-12 lg:h-screen bg-no-repeat bg-cover relative"
        style={{
          backgroundImage: `url(${logo})`,
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="card bg-white/30 backdrop-blur-sm w-full max-w-sm shrink-0 shadow-2xl">
          <h1 className="text-2xl font-semibold text-center mt-4">
            Register your account
          </h1>
          <form onSubmit={handleRegister} className="card-body">
            <fieldset className="fieldset">
              <label className="label">Name</label>
              <input
                type="text"
                name="name"
                className="input"
                placeholder="Your Name"
                required
              />
              <label className="label">Photo URL</label>
              <input
                type="text"
                name="photo"
                className="input"
                placeholder="Your Photo URL"
                required
              />
              <label className="label">Email</label>
              <input
                type="email"
                name="email"
                className="input"
                placeholder="Your Email"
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
              <label className="label">
                <input name="terms" type="checkbox" className="checkbox" />
                Accept terms conditions
              </label>
              <button type="submit" className="btn btn-neutral mt-4">
                Register
              </button>
            </fieldset>
          </form>
          <div className="px-6 space-y-3 pb-5">
            <SocialLogin />
            <CustomLink
              routPath="Dont’t Have An Account?"
              to="/auth/login"
              path="Login"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;

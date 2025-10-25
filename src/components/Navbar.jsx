import { Link, NavLink, useLocation } from "react-router";
import Container from "../shard/Container";
import useAuth from "../hooks/useAuth";
import { Tooltip } from "react-tooltip";
import { IoIosMenu } from "react-icons/io";
import { MdClose } from "react-icons/md";
import { useEffect, useState } from "react";
import { CgLogOut } from "react-icons/cg";
const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { user, logOutUser } = useAuth();
  const navLinks = (
    <>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/profile">My Profile</NavLink>
    </>
  );
  useEffect(() => {
    if (open) setOpen(false);
  }, [location.pathname]);
  return (
    <nav className="bg-white/30 backdrop-blur-sm shadow fixed w-full z-50">
      <Container>
        <div className="navbar p-0">
          <div data-aos="fade-right" className="navbar-start">
            <Link to="/" className="text-2xl">
              ToyToia
            </Link>
          </div>
          <div className="navbar-center hidden md:flex">
            <ul className="menu text-base menu-horizontal gap-4">{navLinks}</ul>
          </div>
          <div className="navbar-end">
            <div className="md:hidden">
              <div className="text-2xl relative z-50">
                {open ? (
                  <MdClose
                    onClick={() => setOpen(false)}
                    className="cursor-pointer"
                  />
                ) : (
                  <IoIosMenu
                    onClick={() => setOpen(true)}
                    className="cursor-pointer"
                  />
                )}
              </div>
              <div
                className={`fixed z-10  space-y-6 p-4 top-16 right-0 w-full h-screen bg-base-100 backdrop-blur-sm shadow-lg transition-transform duration-500 ease-in-out transform ${
                  open ? "translate-x-0" : "translate-x-full"
                }`}
              >
                <ul className="flex flex-col space-y-3">{navLinks}</ul>
                <div className="space-y-4">
                  <img
                    data-tooltip-id="user-tooltip"
                    data-tooltip-content={user?.displayName || "Unknown user"}
                    className="size-8 rounded-full cursor-pointer"
                    referrerPolicy="no-referrer"
                    src={
                      user?.photoURL ||
                      "https://i.pinimg.com/736x/c9/ec/19/c9ec19bdd57f588822bbc64065c919b6.jpg"
                    }
                    alt=""
                  />
                  <Tooltip id="user-tooltip" />
                  {user ? (
                    <>
                      <button
                        onClick={logOutUser}
                        className="cursor-pointer flex items-center gap-2"
                      >
                        <CgLogOut size={20} /> LogOut
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        to="/auth/login"
                        className="btn btn-sm btn-outline rounded"
                      >
                        Login
                      </Link>
                    </>
                  )}
                </div>
              </div>
              {open && (
                <div
                  onClick={() => setOpen(false)}
                  className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300"
                ></div>
              )}
            </div>
            <div className="md:flex items-center gap-3 hidden">
              <img
                data-tooltip-id="user-tooltip"
                data-tooltip-content={user?.displayName || "Unknown user"}
                className="size-8 rounded-full cursor-pointer"
                referrerPolicy="no-referrer"
                src={
                  user?.photoURL ||
                  "https://i.pinimg.com/736x/c9/ec/19/c9ec19bdd57f588822bbc64065c919b6.jpg"
                }
                alt=""
              />
              <Tooltip id="user-tooltip" />
              {user ? (
                <>
                  <button onClick={logOutUser} className="cursor-pointer">
                    LogOut
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/auth/login"
                    className="btn btn-sm btn-outline rounded"
                  >
                    Login
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </Container>
    </nav>
  );
};

export default Navbar;

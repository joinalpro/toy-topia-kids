import { Outlet } from "react-router"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import { useEffect } from "react";
import AOS from "aos";
const AuthLayout = () => {
   useEffect(() => {
     AOS.init({
       duration: 1000,
     });
   }, []);
  return (
    <>
      <header className="h-16">
        <Navbar />
      </header>
      <main className="min-h-[calc(100vh-284px)]">
          <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default AuthLayout
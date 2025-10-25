import { Outlet } from "react-router"
import Footer from "../components/Footer"
import Navbar from "../components/Navbar"
import { useEffect } from "react";
import AOS from "aos";
const RootLayout = () => {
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

export default RootLayout
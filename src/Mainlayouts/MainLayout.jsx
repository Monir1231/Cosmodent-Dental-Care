import { Outlet } from "react-router";

import Navbar from "../components/navbar/Navbar.jsx";
import Footer from "../components/footer/Footer.jsx";
import MobileBar from "../components/layout/MobileBar.jsx";
import FloatingWhatsApp from "../components/buttons/FloatingWhatsApp.jsx";
import useScrollToTop from "../hooks/useScrollToTop.js";
export default function MainLayout() {
  useScrollToTop();
  return (
    <>
      
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <MobileBar />
      <FloatingWhatsApp />
    </>
  );
}

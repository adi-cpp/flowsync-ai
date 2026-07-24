import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <>
      <Navbar />

      <main
        id="main-content"
        className="min-h-screen"
      >
        <Outlet />
      </main>

      <Footer />
    </>
  );
}
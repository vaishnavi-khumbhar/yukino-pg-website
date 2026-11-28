import { Suspense, lazy, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";
import WhatsAppButton from "./components/layout/WhatsAppButton.jsx";
import EnquiryPopup from "./components/layout/EnquiryPopup.jsx";
import Home from "./pages/Home.jsx";
import { useReveal } from "./hooks/useReveal.js";

const page = (load, name) => lazy(() => load().then((m) => ({ default: m[name] })));
const info = () => import("./pages/Info.jsx");
const rooms = () => import("./pages/Rooms.jsx");
const booking = () => import("./pages/Booking.jsx");
const water = () => import("./pages/Water.jsx");

const routes = [
  ["/about", page(info, "About")],
  ["/rooms", page(rooms, "Rooms")],
  ["/rooms/:slug", page(rooms, "RoomDetails")],
  ["/offers", page(info, "Offers")],
  ["/amenities", page(info, "Amenities")],
  ["/food", page(info, "Food")],
  ["/gallery", page(info, "Gallery")],
  ["/location", page(info, "Location")],
  ["/water-treatment", page(water, "Water")],
  ["/booking", page(booking, "Booking")],
  ["/booking/confirmation", page(booking, "Confirmation")],
  ["/contact", page(info, "Contact")],
  ["/faq", page(info, "Faq")],
  ["/terms", page(info, "Terms")],
  ["/privacy", page(info, "Privacy")],
  ["/cancellation", page(info, "Cancellation")],
];

export default function App() {
  const { pathname } = useLocation();
  useReveal(pathname);
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [pathname]);
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only" onClick={(e) => { e.preventDefault(); document.getElementById("main").focus(); }}>Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1} className="min-h-[60vh]">
        <Suspense fallback={<div className="wrap section"><div className="h-64 animate-pulse rounded-2xl bg-mist" role="status" aria-label="Loading" /></div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            {routes.map(([path, C]) => <Route key={path} path={path} element={<C />} />)}
            <Route path="*" element={<div className="wrap section"><h1 className="text-4xl">Page not found</h1><p className="mt-3">Use the menu above to continue.</p></div>} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton />
      <EnquiryPopup />
    </>
  );
}
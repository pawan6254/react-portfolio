import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Loader from "./components/Loader";
import CursorGlow from "./components/CursorGlow";
import AOS from "aos";
import "aos/dist/aos.css";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true
    });

    setTimeout(() => setLoading(false), 2000);
  }, []);

  if (loading) return <Loader />;

  return (
    <>
      <CursorGlow />
      <Navbar />
      <Home />
    </>
  );
}

export default App;

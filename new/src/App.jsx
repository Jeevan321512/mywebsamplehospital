import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Services from "./components/Services";
import Appointment from "./components/Appointment";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Login from "./components/Login";
import Register from "./components/Register";
import Doctor from "./components/Doctor";


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("loggedIn") === "true"
  );
  const [showRegister, setShowRegister] = useState(false);


  const loggedUser = JSON.parse(localStorage.getItem("hospitalUser"));

  
  if (!isLoggedIn) {
    return showRegister ? (
      <Register setShowRegister={setShowRegister} />
    ) : (
      <Login
        setIsLoggedIn={setIsLoggedIn}
        setShowRegister={setShowRegister}
      />
    );
  }

  // ✅ LOGGED IN → show hospital website
  return (
    <>
      <Navbar setIsLoggedIn={setIsLoggedIn} />
      <Home />
      <About />
      <Services />
      <Doctor/>
      <Appointment userEmail={loggedUser?.email} /> {/* Appointment section */}
      <Contact />
      <Footer />
    </>
  );
}

export default App;
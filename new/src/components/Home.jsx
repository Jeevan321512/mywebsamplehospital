import { useEffect, useState } from "react";
import bg1 from "../assets/hospital1.jpg";
import bg2 from "../assets/hospital2.jpg";
import bg3 from "../assets/hospital3.jpg";
import "./Home.css";

function Home() {
  const images = [bg1, bg2, bg3];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 2000); // 2 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="home"
      style={{ backgroundImage: `url(${images[currentIndex]})` }}
    >
      <div className="overlay">
        <h1>Welcome to City Care Hospital 🏥</h1>
        <p>Your health is our priority</p>
        <a href="#appointment">
          <button>Book Appointment</button>
        </a>
      </div>
    </section>
  );
}

export default Home;

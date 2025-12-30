import hospitalImg from "../assets/hospital.jpg";

function About() {
  return (
    <section id="about" className="about">
      <div className="about-container">
        
        {/* Text Section */}
        <div className="about-text">
          <h2>About Us</h2>
          <p>
            City Care Hospital provides quality healthcare services with
            experienced doctors and modern medical technology. Under astute
            leadership and strong management, City Care Hospitals has evolved as
            a centre of excellence in medicine providing the highest quality
            standards of medical treatment to all sections of society.

            Our work has always been guided by the needs of patients and delivered
            by revolutionary technology, best medical expertise, and advanced
            procedures.

            Since its founding in 2010 in Hyderabad, Telangana, Omega Hospitals
            has expanded to more than nine hospitals across India, including AP,
            Telangana, Dehradun, and Jabalpur.
          </p>
        </div>

        {/* Image Section */}
        <div className="about-image">
          <img src={hospitalImg} alt="City Care Hospital" />
        </div>

      </div>
    </section>
  );
}

export default About;

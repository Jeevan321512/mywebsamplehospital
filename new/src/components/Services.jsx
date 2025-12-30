function Services() {
  const services = [
    {
      id: 1,
      name: "Emergency Care",
      image: "/services/emergency.jpg",
      desc: "24/7 emergency medical services with advanced life support."
    },
    {
      id: 2,
      name: "Cardiaology",
      image: "/services/cardiaology.jpg",
      desc: "Expert heart care with modern diagnostic and treatment facilities."
    },
    {
      id: 3,
      name: "Pediatrics",
      image: "/services/pediatrics.jpg",
      desc: "Complete healthcare services for infants, children, and adolescents."
    },
    {
      id: 4,
      name: "Orthopedics",
      image: "/services/orthopedics.jpg",
      desc: "Advanced bone and joint treatments with experienced specialists."
    },
    {
      id: 5,
      name: "Neurology",
      image: "/services/neurology.jpg",
      desc: "Comprehensive care for brain and nervous system disorders."
    },
    {
      id: 6,
      name: "Laboratory",
      image: "/services/laboratory.jpg",
      desc: "Accurate diagnostic tests with modern lab equipment."
    }
  ];

  return (
    <section id="services" className="services">
      <h2>Our Services</h2>

      <div className="cards">
        {services.map((service) => (
          <div className="card" key={service.id}>
            <img src={service.image} alt={service.name} />
            <h3>{service.name}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;

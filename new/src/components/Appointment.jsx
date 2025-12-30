import { useState } from "react";

function Appointment({ userEmail }) {
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const doctorsList = [
    "Dr. Ramesh Kumar (Cardiologist)",
    "Dr. Anjali Rao (Pediatrician)",
    "Dr. Suresh Patel (Orthopedic)",
    "Dr. Raju (Neurology)",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!doctor || !date || !time) {
      alert("Please fill all fields");
      return;
    }

    const appointments =
      JSON.parse(localStorage.getItem("appointments")) || [];

    appointments.push({
      userEmail,
      doctor,
      date,
      time,
    });

    localStorage.setItem("appointments", JSON.stringify(appointments));

    alert("Appointment booked successfully!");

    setDoctor("");
    setDate("");
    setTime("");
  };

  return (
    <section
      id="appointment"
      style={{
        minHeight: "50vh",
        background: "#63ad8e98",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* CARD */}
      <div
        style={{
          background: "#3d99b7ff",
          padding: "25px",
          borderRadius: "12px",
          width: "300px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          Book Appointment 🩺
        </h2>

        <form onSubmit={handleSubmit}>
          <label>Select Doctor:</label>
          <select
            value={doctor}
            onChange={(e) => setDoctor(e.target.value)}
            style={{
              width: "105%",
              padding: "8px",
              margin: "10px 0",
              borderRadius: "5px",
            }}
          >
            <option value="">-- Choose Doctor --</option>
            {doctorsList.map((doc, i) => (
              <option key={i} value={doc}>
                {doc}
              </option>
            ))}
          </select>

          <label>Date:</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={{
              width: "100%",
              padding: "8px",
              margin: "10px 0",
              borderRadius: "5px",
            }}
          />

          <label>Time:</label>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            style={{
              width: "100%",
              padding: "8px",
              margin: "10px 0",
              borderRadius: "5px",
            }}
          />

          <button
            type="submit"
            style={{
              width: "75%",
              padding: "5px",
              marginTop: "15px",
              background: "#4603e2ff",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Book Appointment
          </button>
        </form>
      </div>
    </section>
  );
}

export default Appointment;

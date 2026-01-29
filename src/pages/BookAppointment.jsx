import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { services } from "../mock/services";
import "../App.css";

const getCurrentDate = () => {
  return new Date().toISOString().split("T")[0];
};

const getCurrentTime = () => {
  const now = new Date();
  return now.toTimeString().slice(0, 5);
};

const BookAppointment = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();

  const selectedService = services.find(
    (service) => service.id === serviceId
  );

  const [date, setDate] = useState(getCurrentDate());
  const [time, setTime] = useState(getCurrentTime());
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!date || !time) {
      setError("Please select date and time");
      setSuccess("");
      return;
    }

    setError("");

    
    const bookingPayload = {
      userId: "123",
      serviceId: selectedService.id,
      date,
      time,
      message,
    };

    console.log("Booking Payload:", bookingPayload);

    setTimeout(() => {
      setSuccess("Booking confirmed successfully ✅");
    }, 800);
  };

  return (
    <div className="container">
      <h2>Book Appointment</h2>

      <button
        className="btn"
        style={{ marginBottom: "16px", background: "#6c757d" }}
        onClick={() => navigate("/")}
      >
        ← Back to Services
      </button>

      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <label>Selected Service</label>
          <input value={selectedService?.name || ""} disabled />

          <label>Appointment Date</label>
          <input
            type="date"
            value={date}
            min={getCurrentDate()}
            onChange={(e) => setDate(e.target.value)}
          />

          <label>Time</label>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />

          <label>Message (Optional)</label>
          <textarea
            rows="3"
            placeholder="Any note for the salon..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button className="btn" type="submit">
            Confirm Booking
          </button>
        </form>

        {error && <p className="error">{error}</p>}
        {success && <p className="success">{success}</p>}
      </div>
    </div>
  );
};

export default BookAppointment;

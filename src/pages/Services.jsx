import { services } from "../mock/services";
import { useNavigate } from "react-router-dom";
import "../App.css";

const Services = () => {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2>Our Salon Services</h2>

      <div className="service-grid">
        {services.map(service => (
          <div className="card" key={service.id}>
            <h3>{service.name}</h3>
            <p>Duration: {service.duration} mins</p>
            <p className="price">₹{service.price}</p>

            <button
              className="btn"
              onClick={() => navigate(`/book/${service.id}`)}
            >
              Book Appointment
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;

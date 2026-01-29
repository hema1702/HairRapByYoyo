import "../App.css";

const MyBookings = () => {
  const bookings = [
    { id: 1, service: "Haircut", date: "10 Feb 2026", time: "11:00 AM", status: "Confirmed" },
    { id: 2, service: "Hair Spa", date: "12 Feb 2026", time: "01:00 PM", status: "Cancelled" }
  ];

  return (
    <div className="container">
      <h2>My Bookings</h2>

      {bookings.map(b => (
        <div className="booking-card" key={b.id}>
          <h4>{b.service}</h4>
          <p>{b.date} | {b.time}</p>
          <p className={
            b.status === "Confirmed" ? "status-confirmed" : "status-cancelled"
          }>
            {b.status}
          </p>
        </div>
      ))}
    </div>
  );
};

export default MyBookings;

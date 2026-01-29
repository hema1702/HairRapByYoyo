import { BrowserRouter, Routes, Route } from "react-router-dom";
import Services from "./pages/Services";
import BookAppointment from "./pages/BookAppointment";
import MyBookings from "./pages/MyBookings";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Services />} />
        <Route path="/book/:serviceId" element={<BookAppointment />} />
        <Route path="/my-bookings" element={<MyBookings />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

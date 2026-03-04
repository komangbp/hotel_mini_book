import { Routes, Route } from "react-router-dom";
import SearchPage from "./pages/SearchPage";
import HotelDetailPage from "./pages/HotelDetailPage";
import BookingPage from "./pages/BookingPage";
import AdminDashboard from "./pages/AdminDashboard";

// TODO: Add BookingPage component
function App() {
  return (
    <Routes>
      <Route path="/" element={<SearchPage />} />
      <Route path="/hotel/:id" element={<HotelDetailPage />} />
      <Route path="/booking" element={<BookingPage />} />
      <Route path="/admin" element={<AdminDashboard />} />
    </Routes>
  );
}

export default App;
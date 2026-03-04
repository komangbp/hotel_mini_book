import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../services/api";

function BookingPage() {
  const [searchParams] = useSearchParams();

  const roomId = searchParams.get("roomId");
  const checkIn = searchParams.get("checkIn");
  const checkOut = searchParams.get("checkOut");
  const totalPrice = searchParams.get("totalPrice");

  const [form, setForm] = useState({
    fullName: "",
    email: "",
  });

  const [bookingRef, setBookingRef] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleBooking = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await api.post("/bookings", {
        roomId,
        fullName: form.fullName,
        email: form.email,
        checkIn,
        checkOut,
      });

      setBookingRef(response.data.bookingReference);

    } catch (err) {
      console.error(err);
      alert(
        err.response?.data?.message || "Gagal melakukan booking"
      );
    } finally {
      setLoading(false);
    }
  };

  if (bookingRef) {
    return (
      <div style={{ padding: "30px" }}>
        <h2>Booking Berhasil 🎉</h2>
        <p>Booking Reference:</p>
        <h3>{bookingRef}</h3>
      </div>
    );
  }

  return (
    <div style={{ padding: "30px" }}>
      <h2>Konfirmasi Booking</h2>

      <p>Check-in: {checkIn}</p>
      <p>Check-out: {checkOut}</p>
      <p>Total Price: Rp {totalPrice}</p>

      <form onSubmit={handleBooking}>
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={form.fullName}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <br /><br />

        <button type="submit" disabled={loading}>
          {loading ? "Processing..." : "Confirm Booking"}
        </button>
      </form>
    </div>
  );
}

export default BookingPage;
import { useEffect, useState } from "react";
import api from "../services/api";

function AdminDashboard() {
  const [hotels, setHotels] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);

  const [hotelForm, setHotelForm] = useState({
    name: "",
    city: "",
    address: "",
    description: "",
  });

  const [roomForm, setRoomForm] = useState({
    hotel_id: "",
    name: "",
    capacity: "",
    price_per_night: "",
    total_rooms: "",
  });

  // 🔄 Fetch Hotels
  const fetchHotels = async () => {
    const res = await api.get("/admin/hotels");
    setHotels(res.data);
  };

  // 🔄 Fetch Rooms
  const fetchRooms = async () => {
    const res = await api.get("/admin/rooms");
    setRooms(res.data);
  };

  // 🔄 Fetch Bookings
  const fetchBookings = async () => {
    const res = await api.get("bookings");
    setBookings(res.data);
  };

  useEffect(() => {
    fetchHotels();
    fetchRooms();
    fetchBookings();
  }, []);

  // ➕ Create Hotel
  const handleCreateHotel = async (e) => {
    e.preventDefault();
    try {
      await api.post("/admin/hotels", hotelForm);
      setHotelForm({ name: "", city: "", address: "", description: "" });
      fetchHotels();
      alert("Hotel berhasil dibuat!");
    } catch (error) {
      console.error("Error creating hotel:", error);
      alert("Gagal membuat hotel: " + (error.response?.data?.details || error.message));
    }
  };

  // ➕ Create Room
  const handleCreateRoom = async (e) => {
    e.preventDefault();
    try {
      // Convert string values to numbers for backend validation
      const roomData = {
        ...roomForm,
        hotel_id: parseInt(roomForm.hotel_id),
        capacity: parseInt(roomForm.capacity),
        price_per_night: parseFloat(roomForm.price_per_night),
        total_rooms: parseInt(roomForm.total_rooms)
      };
      
      await api.post("/admin/rooms", roomData);
      setRoomForm({
        hotel_id: "",
        name: "",
        capacity: "",
        price_per_night: "",
        total_rooms: "",
      });
      fetchRooms();
      alert("Room berhasil dibuat!");
    } catch (error) {
      console.error("Error creating room:", error);
      alert("Gagal membuat room: " + (error.response?.data?.details || error.message));
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Admin Dashboard</h2>

      {/* CREATE HOTEL */}
      <h3>Create Hotel</h3>
      <form onSubmit={handleCreateHotel}>
        <input
          placeholder="Name"
          value={hotelForm.name}
          onChange={(e) =>
            setHotelForm({ ...hotelForm, name: e.target.value })
          }
        />
        <input
          placeholder="City"
          value={hotelForm.city}
          onChange={(e) =>
            setHotelForm({ ...hotelForm, city: e.target.value })
          }
        />
        <input
          placeholder="Address"
          value={hotelForm.address}
          onChange={(e) =>
            setHotelForm({ ...hotelForm, address: e.target.value })
          }
        />
        <input
          placeholder="Description"
          value={hotelForm.description}
          onChange={(e) =>
            setHotelForm({ ...hotelForm, description: e.target.value })
          }
        />
        <button type="submit">Create Hotel</button>
      </form>

      <hr />

      {/* CREATE ROOM */}
      <h3>Create Room</h3>
      <form onSubmit={handleCreateRoom}>
        <input
          placeholder="Hotel ID"
          value={roomForm.hotel_id}
          onChange={(e) =>
            setRoomForm({ ...roomForm, hotel_id: e.target.value })
          }
          type="number"
        />
        <input
          placeholder="Room Name"
          value={roomForm.name}
          onChange={(e) =>
            setRoomForm({ ...roomForm, name: e.target.value })
          }
        />
        <input
          placeholder="Capacity"
          value={roomForm.capacity}
          onChange={(e) =>
            setRoomForm({ ...roomForm, capacity: e.target.value })
          }
          type="number"
        />
        <input
          placeholder="Price"
          value={roomForm.price_per_night}
          onChange={(e) =>
            setRoomForm({ ...roomForm, price_per_night: e.target.value })
          }
          type="number"
          step="0.01"
        />
        <input
          placeholder="Total Rooms"
          value={roomForm.total_rooms}
          onChange={(e) =>
            setRoomForm({ ...roomForm, total_rooms: e.target.value })
          }
          type="number"
        />
        <button type="submit">Create Room</button>
      </form>

      <hr />

      {/* HOTEL LIST */}
      <h3>Hotels</h3>
      <ul>
        {hotels.map((hotel) => (
          <li key={hotel.id}>
            {hotel.name} - {hotel.city}
          </li>
        ))}
      </ul>

      <hr />

      {/* ROOMS LIST */}
      <h3>Rooms</h3>
      <ul>
        {rooms.map((room) => (
          <li key={room.id}>
            Hotel ID: {room.hotel_id} | {room.name} | Rp {room.price_per_night}
          </li>
        ))}
      </ul>

      <hr />

      {/* BOOKINGS LIST */}
      <h3>Bookings</h3>
      <ul>
        {bookings.map((b) => (
          <li key={b.id}>
            {b.booking_reference} - {b.full_name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AdminDashboard;
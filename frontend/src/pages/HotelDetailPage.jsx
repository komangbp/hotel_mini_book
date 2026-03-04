import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function HotelDetailPage() {
    const { id } = useParams();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const checkIn = searchParams.get("checkIn");
    const checkOut = searchParams.get("checkOut");
    const guests = searchParams.get("guests");

    const [hotel, setHotel] = useState(null);
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchHotel = async () => {
            try {
                setLoading(true);
                const response = await api.get(`/hotels/${id}`, {
                    params: {
                        checkIn,
                        checkOut,
                        guests,
                    },
                });

                setHotel(response.data.hotel);
                setRooms(response.data.rooms);
            } catch (err) {
                console.error(err);
                alert("Gagal mengambil detail hotel");
            } finally {
                setLoading(false);
            }
        };

        fetchHotel();
    }, [id]);

    if (loading) return <p>Loading...</p>;

    if (!hotel) return <p>Hotel tidak ditemukan</p>;

    return (
        <div style={{ padding: "30px" }}>
            <h2>{hotel.name}</h2>
            <p>{hotel.city}</p>
            <p>{hotel.description}</p>

            <h3>Available Rooms</h3>

            {rooms.length === 0 && <p>Tidak ada room tersedia</p>}

            {rooms.map((room) => (
                <div
                    key={room.id}
                    style={{
                        border: "1px solid #ccc",
                        padding: "15px",
                        marginBottom: "15px",
                    }}
                >
                    <h4>{room.name}</h4>
                    <p>Capacity: {room.capacity} orang</p>
                    <p>Price per night: Rp {room.price_per_night}</p>
                    <p>Total price: Rp {room.total_price}</p>

                    <button
                        onClick={() =>
                            navigate(
                                `/booking?roomId=${room.id}&checkIn=${checkIn}&checkOut=${checkOut}&totalPrice=${room.total_price}`
                            )
                        }
                    >
                        Book Now
                    </button>
                </div>
            ))}
        </div>
    );
}

export default HotelDetailPage;
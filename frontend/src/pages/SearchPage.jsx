import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function SearchPage() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        city: "",
        checkIn: "",
        checkOut: "",
        guests: 1,
    });

    const [hotels, setHotels] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSearch = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            const response = await api.get("/hotels/search", {
                params: form,
            });
            setHotels(response.data);
        } catch (err) {
            console.error(err);
            alert("Terjadi kesalahan saat search");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: "30px" }}>
            <h2>Mini Hotel Booking</h2>

            {/* FORM SEARCH */}
            <form onSubmit={handleSearch} style={{ marginBottom: "20px" }}>
                <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={form.city}
                    onChange={handleChange}
                    required
                />

                <input
                    type="date"
                    name="checkIn"
                    value={form.checkIn}
                    onChange={handleChange}
                    required
                />

                <input
                    type="date"
                    name="checkOut"
                    value={form.checkOut}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="guests"
                    min="1"
                    value={form.guests}
                    onChange={handleChange}
                    required
                />

                <button type="submit">Search</button>
            </form>

            {/* RESULT */}
            {loading && <p>Loading...</p>}

            {!loading && hotels.length === 0 && (
                <p>Tidak ada hotel ditemukan</p>
            )}

            <ul>
                {hotels.map((hotel) => (
                    <li key={hotel.id} style={{ marginBottom: "15px" }}>
                        <h3>{hotel.name}</h3>
                        <p>{hotel.city}</p>

                        <button
                            onClick={() =>
                                navigate(
                                    `/hotel/${hotel.id}?checkIn=${form.checkIn}&checkOut=${form.checkOut}&guests=${form.guests}`
                                )
                            }
                        >
                            Lihat Detail
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default SearchPage;
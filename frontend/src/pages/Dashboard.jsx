import { useEffect, useState } from "react";

export default function Dashboard() {

  const [events, setEvents] = useState([]);
  const [qr, setQR] = useState("");
  const [loading, setLoading] = useState(true);

  // Change role (for demo)
  const changeRole = (role) => {
    localStorage.setItem("role", role);
    window.location.reload();
  };

  // Load events
  useEffect(() => {

    fetch("http://localhost:5000/api/events")
      .then(res => res.json())
      .then(data => {
        setEvents(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error loading events:", err);
        setLoading(false);
      });

  }, []);

  // Register for event
  const register = async (eventId) => {

    try {

      const res = await fetch("http://localhost:5000/api/events/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          userId: "student123",
          eventId: eventId
        })
      });

      const data = await res.json();

      if (data.qr) {
        setQR(data.qr);
      }

    } catch (error) {
      console.error("Registration failed:", error);
    }

  };

  return (

    <div className="container mt-4">

      {/* ROLE SWITCHER */}

      <div style={{marginBottom:"20px"}}>

        <label style={{marginRight:"10px"}}>Select Role:</label>

        <select
          onChange={(e)=>changeRole(e.target.value)}
          defaultValue={localStorage.getItem("role") || "student"}
        >

          <option value="student">Student</option>
          <option value="organizer">Organizer</option>

        </select>

      </div>

      <h3 className="mb-4">📅 Events Dashboard</h3>

      {loading && <p>Loading events...</p>}

      {!loading && events.length === 0 && (
        <p>No events available.</p>
      )}

      <div className="row">

        {events.map((e) => (

          <div className="col-md-4" key={e._id}>

            <div className="card shadow mb-4">

              <div className="card-body">

                <h5 className="card-title">{e.title}</h5>

                <p className="card-text">
                  📅 {e.date}
                  <br />
                  📍 {e.location}
                </p>

                <button
                  className="btn btn-primary"
                  onClick={() => register(e._id)}
                >
                  Register & Get QR
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

      {qr && (

        <div className="card p-4 text-center mt-4">

          <h5>Your QR Code</h5>

          <img src={qr} width="200" alt="qr" />

        </div>

      )}

    </div>

  );
}
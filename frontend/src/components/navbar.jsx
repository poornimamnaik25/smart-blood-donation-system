import { Link } from "react-router-dom";

function Navbar() {
  const role = localStorage.getItem("role");

  const linkStyle = {
    color: "white",
    textDecoration: "none",
    fontWeight: "500",
  };

  return (
    <nav className="bg-gradient-to-r from-red-600 to-blue-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <div className="text-xl font-bold">
          🩸 Blood Donation Prediction System
        </div>

        <div className="flex gap-5 items-center">

          <Link to="/dashboard" style={linkStyle}>
            Home
          </Link>

          {/* ADMIN ONLY */}
          {role === "admin" && (
            <>
              <Link to="/admin" style={linkStyle}>
                Admin
              </Link>


              <Link to="/ml" style={linkStyle}>
                ML
              </Link>
            </>
          )}

          {/* DONOR */}
          {(role === "donor" || role === "admin") && (
            <>
              <Link to="/add-donor" style={linkStyle}>
                Add Donor
              </Link>

              <Link to="/donors" style={linkStyle}>
                Donors
              </Link>
            </>
          )}

          {/* HOSPITAL */}
          {(role === "hospital" || role === "admin") && (
            <>
              <Link to="/hospital" style={linkStyle}>
                Hospital
              </Link>

              <Link to="/blood-request" style={linkStyle}>
                Blood Request
              </Link>

              <Link to="/emergency-request" style={linkStyle}>
                Emergency
              </Link>

              <Link to="/map" style={linkStyle}>
                Map
              </Link>
            </>
          )}

          <Link
            to="/"
            style={linkStyle}
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("role");
              localStorage.removeItem("user_id");
            }}
          >
            Logout
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
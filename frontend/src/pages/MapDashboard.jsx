import { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";
import L from "leaflet";

import MarkerClusterGroup from "react-leaflet-cluster";

function MapDashboard() {
  const [donors, setDonors] = useState([]);
  const [hospitals, setHospitals] = useState([]);
  const [requests, setRequests] = useState([]);

  const display = (value) =>
    value === null || value === undefined || value === "" ? "N/A" : value;

  useEffect(() => {
    fetchDonors();
    fetchHospitals();
    fetchRequests();
  }, []);

  const fetchDonors = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/donor/all"
      );

      setDonors(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchHospitals = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/hospital/inventory"
      );

      setHospitals(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchRequests = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/blood/requests"
      );

      setRequests(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const cityCoordinates = {
    Bangalore: [12.9716, 77.5946],
    Mysore: [12.2958, 76.6394],
    Hubli: [15.3647, 75.1240],
    Mangalore: [12.9141, 74.8560],
    Kumta: [14.4254, 74.4189],
    kumta: [14.4254, 74.4189],
  };

  const createSvgIcon = (color) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="${color}"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>`;
    return new L.Icon({
      iconUrl: "data:image/svg+xml;utf8," + encodeURIComponent(svg),
      iconSize: [32, 32],
      iconAnchor: [16, 32],
      popupAnchor: [0, -32],
    });
  };

  const donorIcon = createSvgIcon("#16a34a");
  const hospitalIcon = createSvgIcon("#2563eb");
  const requestIcon = createSvgIcon("#ef4444");

  const toRad = (deg) => (deg * Math.PI) / 180;

  const haversineKm = (a, b) => {
    const lat1 = a[0];
    const lon1 = a[1];
    const lat2 = b[0];
    const lon2 = b[1];

    const R = 6371; // km
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const radLat1 = toRad(lat1);
    const radLat2 = toRad(lat2);

    const aa =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(radLat1) * Math.cos(radLat2) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(aa), Math.sqrt(1 - aa));
    return R * c;
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 p-8">

        <h1 className="text-4xl font-bold text-center text-blue-700 mb-8">
          Donor & Hospital Location Map
        </h1>

        {/* Statistics */}

        <div className="grid md:grid-cols-3 gap-6 mb-8">

          <div className="bg-red-100 p-6 rounded-xl shadow">
            <h3 className="font-bold text-lg">
              🩸 Total Donors
            </h3>

            <p className="text-4xl font-bold mt-2">
              {donors.length}
            </p>
          </div>

          <div className="bg-blue-100 p-6 rounded-xl shadow">
            <h3 className="font-bold text-lg">
              🏥 Hospitals
            </h3>

            <p className="text-4xl font-bold mt-2">
              {hospitals.length}
            </p>
          </div>

          <div className="bg-green-100 p-6 rounded-xl shadow">
            <h3 className="font-bold text-lg">
              📍 Active Cities
            </h3>

            <p className="text-4xl font-bold mt-2">
              5
            </p>
          </div>

        </div>

        {/* MAP */}

        <div className="bg-white p-4 rounded-xl shadow-lg">

          <MapContainer
            center={[12.9716, 77.5946]}
            zoom={7}
            style={{
              height: "700px",
              width: "100%",
            }}
          >
            <TileLayer
              attribution="&copy; OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <MarkerClusterGroup>

              {/* DONORS */}

              {donors.map((donor) => {
                const position =
                  cityCoordinates[donor.city];

                if (!position) return null;

                return (
                  <Marker
                    key={`donor-${donor.id}`}
                    position={position}
                    icon={donorIcon}
                  >
                    <Popup>
                      <div>
                        <h3 className="font-bold">
                          🩸 {donor.full_name}
                        </h3>

                        <p>
                          Blood Group:
                          {" "}
                          {display(donor.blood_group)}
                        </p>

                        <p>
                          City:
                          {" "}
                          {display(donor.city)}
                        </p>

                        <p>
                          Available:
                          {" "}
                          {donor.available
                            ? "Yes"
                            : "No"}
                        </p>
                      </div>
                    </Popup>
                  </Marker>
                );
              })}

              {/* HOSPITALS */}

              {hospitals.map((hospital) => {
                const position =
                  cityCoordinates[hospital.city];

                if (!position) return null;

                return (
                  <Marker
                    key={`hospital-${hospital.id}`}
                    position={position}
                    icon={hospitalIcon}
                  >
                    <Popup>
                      <div>
                        <h3 className="font-bold">
                          🏥 {hospital.hospital_name}
                        </h3>

                        <p>
                          City:
                          {" "}
                          {display(hospital.city)}
                        </p>

                        <p>
                          Blood Group:
                          {" "}
                          {display(hospital.blood_group)}
                        </p>

                        <p>
                          Units Available:
                          {" "}
                          {hospital.units_available}
                        </p>
                      </div>
                    </Popup>
                  </Marker>
                );
              })}

              {/* REQUESTS */}

              {requests.map((req) => {
                const position = cityCoordinates[req.city];

                if (!position) return null;

                // compute nearest hospital and donor distances
                const hospitalPositions = hospitals
                  .map((h) => cityCoordinates[h.city])
                  .filter(Boolean);

                const donorPositions = donors
                  .map((d) => cityCoordinates[d.city])
                  .filter(Boolean);

                let nearestHospitalDist = null;
                if (hospitalPositions.length) {
                  nearestHospitalDist = Math.min(
                    ...hospitalPositions.map((hp) =>
                      haversineKm(position, hp)
                    )
                  );
                }

                let nearestDonorDist = null;
                if (donorPositions.length) {
                  nearestDonorDist = Math.min(
                    ...donorPositions.map((dp) =>
                      haversineKm(position, dp)
                    )
                  );
                }

                return (
                  <Marker
                    key={`request-${req.id}`}
                    position={position}
                    icon={requestIcon}
                  >
                    <Popup>
                      <div>
                        <h3 className="font-bold">📍 Request</h3>

                        <p>
                          Patient: {req.patient_name}
                        </p>

                        <p>
                          Blood Group: {req.blood_group}
                        </p>

                        <p>Units: {display(req.units_required)}</p>

                        <p>City: {display(req.city)}</p>

                        {nearestHospitalDist !== null && (
                          <p>
                            Nearest Hospital: {nearestHospitalDist.toFixed(1)} km
                          </p>
                        )}

                        {nearestDonorDist !== null && (
                          <p>
                            Nearest Donor: {nearestDonorDist.toFixed(1)} km
                          </p>
                        )}
                      </div>
                    </Popup>
                  </Marker>
                );
              })}

            </MarkerClusterGroup>

          </MapContainer>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default MapDashboard;
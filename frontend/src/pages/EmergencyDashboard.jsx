import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function EmergencyDashboard() {
  const [requests, setRequests] = useState([]);

  const display = (value) =>
    value === null || value === undefined || value === "" ? "N/A" : value;

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/emergency/requests"
      );

      setRequests(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />

      <div className="p-10 bg-gray-100 min-h-screen">

        <h1 className="text-4xl font-bold text-center text-red-600 mb-8">
          🚨 Emergency Blood Requests
        </h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {requests.map((request) => (
            <div
              key={request.id}
              className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500"
            >
              <div className="flex justify-between items-center">

                <h2 className="text-xl font-bold">
                  {request.patient_name}
                </h2>

                <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full">
                  Emergency
                </span>

              </div>

              <div className="mt-4 space-y-2">

                <p>
                  <strong>Blood Group:</strong>{" "}
                  <span className="text-red-600 font-bold">
                    {display(request.blood_group)}
                  </span>
                </p>

                <p>
                  <strong>Units Required:</strong>{" "}
                  {display(request.units_required)}
                </p>

                <p>
                  <strong>Hospital:</strong>{" "}
                  {display(request.hospital_name)}
                </p>

                <p>
                  <strong>City:</strong>{" "}
                  {display(request.city)}
                </p>

                <p>
                  <strong>Status:</strong>{" "}
                  {display(request.status)}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>
    </>
  );
}

export default EmergencyDashboard;
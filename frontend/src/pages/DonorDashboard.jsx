import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function DonorDashboard() {

  const [stats, setStats] = useState([]);
  const [donors, setDonors] = useState([]);

  useEffect(() => {
    loadStats();
    loadDonors();
  }, []);

  const loadStats = async () => {

    const response = await axios.get(
      "http://127.0.0.1:8000/donor/stats"
    );

    setStats(response.data);
  };

  const loadDonors = async () => {

    const response = await axios.get(
      "http://127.0.0.1:8000/donor/all"
    );

    setDonors(response.data);
  };

  return (
    <>
      <Navbar />

      <div className="p-10 bg-gray-100 min-h-screen">

        <h1 className="text-4xl font-bold text-center text-red-600 mb-8">
          Donor Dashboard
        </h1>

        {/* BLOOD GROUP COUNTS */}

        <div className="grid md:grid-cols-4 gap-6 mb-10">

          {stats.map((item) => (

            <div
              key={item.blood_group}
              className="bg-white p-6 rounded-xl shadow-lg text-center"
            >

              <h2 className="text-3xl font-bold text-red-600">
                {item.blood_group}
              </h2>

              <p className="text-xl mt-3">
                {item.count} Donors
              </p>

            </div>

          ))}

        </div>

        {/* DONOR TABLE */}

        <div className="bg-white rounded-xl shadow-lg p-6">

          <h2 className="text-2xl font-bold mb-6">
            Registered Donors
          </h2>

          <table className="w-full">

            <thead>

              <tr className="border-b">

                <th className="text-left p-2">
                  Name
                </th>

                <th className="text-left p-2">
                  Blood Group
                </th>

                <th className="text-left p-2">
                  City
                </th>

                <th className="text-left p-2">
                  Phone
                </th>

              </tr>

            </thead>

            <tbody>

              {donors.map((donor) => (

                <tr
                  key={donor.id}
                  className="border-b"
                >

                  <td className="p-2">
                    {donor.full_name}
                  </td>

                  <td className="p-2">
                    {donor.blood_group}
                  </td>

                  <td className="p-2">
                    {donor.city}
                  </td>

                  <td className="p-2">
                    {donor.phone}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>
    </>
  );
}

export default DonorDashboard;
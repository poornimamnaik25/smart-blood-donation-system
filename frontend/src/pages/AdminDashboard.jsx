import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function AdminDashboard() {
  const [data, setData] = useState({});
  const [selectedView, setSelectedView] = useState("");
  const [tableData, setTableData] = useState([]);

  const display = (value) =>
    value === null || value === undefined || value === "" ? "N/A" : value;

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/admin/dashboard"
      );

      setData(response.data || {});
    } catch (error) {
      console.log(error);
    }
  };

  const loadDonors = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/donor/all"
      );

      setTableData(response.data);
      setSelectedView("donors");
    } catch (error) {
      console.log(error);
    }
  };

  const loadRequests = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/blood/requests"
      );

      setTableData(response.data);
      setSelectedView("requests");
    } catch (error) {
      console.log(error);
    }
  };

  const loadHospitals = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/hospital/inventory"
      );

      setTableData(response.data);
      setSelectedView("hospitals");
    } catch (error) {
      console.log(error);
    }
  };

  const loadEmergencyRequests = async () => {
  try {

    const response = await axios.get(
      "http://127.0.0.1:8000/blood/emergency"
    );

    setTableData(response.data);

    setSelectedView("emergency");

  } catch (error) {
    console.log(error);
  }
};

const loadAvailableDonors = async () => {

  try {

    const response = await axios.get(
      "http://127.0.0.1:8000/donor/available"
    );

    setTableData(response.data);

    setSelectedView("donors");

  } catch (error) {
    console.log(error);
  }
};

  const cards = [
    {
      title: "Total Donors",
      value: data.total_donors || 0,
      color: "bg-red-500",
      icon: "🩸",
      action: loadDonors,
    },
    {
      title: "Available Donors",
      value: data.available_donors || 0,
      color: "bg-green-500",
      icon: "✅",
      action: loadAvailableDonors,
    },
    {
      title: "Blood Requests",
      value: data.total_requests || 0,
      color: "bg-orange-500",
      icon: "📋",
      action: loadRequests,
    },
    {
      title: "Emergency Requests",
      value: data.emergency_requests || 0,
      color: "bg-yellow-500",
      icon: "🚨",
      action: loadEmergencyRequests,
    },
    {
      title: "Hospitals",
      value: data.total_hospitals || 0,
      color: "bg-purple-500",
      icon: "🏥",
      action: loadHospitals,
    },
  ];

  return (
    <>
      <Navbar />

      <div className="p-10 bg-gray-100 min-h-screen">

        <h1 className="text-4xl font-bold text-center text-blue-700 mb-10">
          Admin Dashboard
        </h1>

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">

          {cards.map((card, index) => (

            <div
              key={index}
              onClick={card.action}
              className={`
                ${card.color}
                text-white
                rounded-xl
                shadow-lg
                p-6
                cursor-pointer
                hover:scale-105
                transition
              `}
            >

              <div className="text-5xl">
                {card.icon}
              </div>

              <h2 className="text-4xl font-bold mt-4">
                {card.value}
              </h2>

              <p className="text-lg mt-2">
                {card.title}
              </p>

              <p className="text-sm mt-3 opacity-80">
                Click to View Details
              </p>

            </div>

          ))}

        </div>

        {/* Table Section */}

        {selectedView && (

          <div className="bg-white rounded-xl shadow-lg p-6">

            <h2 className="text-2xl font-bold mb-6 capitalize">
              {selectedView} Data
            </h2>

            <div className="overflow-x-auto">

              {/* Donors */}

              {selectedView === "donors" && (

                <table className="w-full border">

                  <thead className="bg-gray-200">

                    <tr>
                      <th className="p-3">Name</th>
                      <th className="p-3">Blood Group</th>
                      <th className="p-3">City</th>
                      <th className="p-3">Phone</th>
                      <th className="p-3">Available</th>
                    </tr>

                  </thead>

                  <tbody>

                    {tableData.map((item) => (

                      <tr
                        key={item.id}
                        className="border-b text-center"
                      >
                        <td className="p-3">
                          {display(item.full_name)}
                        </td>

                        <td className="p-3">
                          {display(item.blood_group)}
                        </td>

                        <td className="p-3">
                          {display(item.city)}
                        </td>

                        <td className="p-3">
                          {display(item.phone)}
                        </td>

                        <td className="p-3">
                          {item.available ? "Yes" : "No"}
                        </td>
                      </tr>

                    ))}

                  </tbody>

                </table>

              )}

              {/* Blood Requests */}

              {selectedView === "requests" && (

                <table className="w-full border">

                  <thead className="bg-gray-200">

                    <tr>
                      <th className="p-3">Patient</th>
                      <th className="p-3">Blood Group</th>
                      <th className="p-3">Units</th>
                      <th className="p-3">Hospital</th>
                      <th className="p-3">City</th>
                    </tr>

                  </thead>

                  <tbody>

                    {tableData.map((item) => (

                      <tr
                        key={item.id}
                        className="border-b text-center"
                      >
                        <td className="p-3">
                          {item.patient_name}
                        </td>

                        <td className="p-3">
                          {display(item.blood_group)}
                        </td>

                        <td className="p-3">
                          {display(item.units_required)}
                        </td>

                        <td className="p-3">
                          {display(item.hospital_name)}
                        </td>

                        <td className="p-3">
                          {display(item.city)}
                        </td>
                      </tr>

                    ))}

                  </tbody>

                </table>

              )}

              {selectedView === "emergency" && (

                <table className="w-full border">

                  <thead className="bg-gray-200">

                    <tr>
                      <th className="p-3">Patient</th>
                      <th className="p-3">Blood Group</th>
                      <th className="p-3">Units</th>
                      <th className="p-3">Hospital</th>
                      <th className="p-3">City</th>
                    </tr>

                  </thead>

                  <tbody>

                    {tableData.map((item) => (

                      <tr
                        key={item.id}
                        className="border-b text-center"
                      >
                        <td className="p-3">
                          {display(item.patient_name)}
                        </td>

                        <td className="p-3">
                          {display(item.blood_group)}
                        </td>

                        <td className="p-3">
                          {display(item.units_required)}
                        </td>

                        <td className="p-3">
                          {display(item.hospital_name)}
                        </td>

                        <td className="p-3">
                          {display(item.city)}
                        </td>
                      </tr>

                    ))}

                  </tbody>

                </table>

              )}

              {/* Hospitals */}

              {selectedView === "hospitals" && (

                <table className="w-full border">

                  <thead className="bg-gray-200">

                    <tr>
                      <th className="p-3">Hospital</th>
                      <th className="p-3">City</th>
                      <th className="p-3">Blood Group</th>
                      <th className="p-3">Units</th>
                    </tr>

                  </thead>

                  <tbody>

                    {tableData.map((item) => (

                      <tr
                        key={item.id}
                        className="border-b text-center"
                      >
                        <td className="p-3">
                          {display(item.hospital_name)}
                        </td>

                        <td className="p-3">
                          {display(item.city)}
                        </td>

                        <td className="p-3">
                          {display(item.blood_group)}
                        </td>

                        <td className="p-3">
                          {display(item.units_available)}
                        </td>
                      </tr>

                    ))}

                  </tbody>

                </table>

              )}


            </div>

          </div>

        )}

      </div>
    </>
  );
}

export default AdminDashboard;
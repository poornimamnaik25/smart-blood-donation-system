import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function HospitalDashboard() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState("");

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://127.0.0.1:8000/blood/requests");
      setRequests(res.data || []);
    } catch (err) {
      console.error(err);
      setRequests([]);
    } finally {
      setLoading(false);
    }
  };

  const display = (v) => (v === null || v === undefined || v === "" ? "N/A" : v);

  const bloodGroupOrder = ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"];

  const bloodGroupOptions = bloodGroupOrder;

  return (
    <>
      <Navbar />
      <div className="p-8 bg-gray-100 min-h-screen">
        <h1 className="text-2xl font-bold mb-4">Hospital - All Blood Requests</h1>
        <div className="flex flex-wrap items-center gap-4 mb-4">
          <p className="text-sm text-gray-600">Showing all blood requests from the backend.</p>
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <span>Filter Blood Group:</span>
            <select value={selectedGroup} onChange={(e) => setSelectedGroup(e.target.value)} className="rounded-md border border-gray-300 bg-white px-2 py-1 text-sm">
              <option value="">All</option>
              {bloodGroupOptions.map((group) => (
                <option key={group} value={group}>{group}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="bg-white shadow rounded-lg p-4">
          {loading ? (
            <p>Loading...</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">ID</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Patient</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Hospital</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">City</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Blood Group</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Units Required</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Status</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Emergency</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {[...requests]
                    .filter((r) => !selectedGroup || (r.blood_group || "").toUpperCase() === selectedGroup)
                    .map((r) => (
                    <tr key={r.id}>
                      <td className="px-4 py-3 text-sm text-gray-700">{display(r.id)}</td>
                      <td className="px-4 py-3 text-sm text-gray-900">{display(r.patient_name)}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{display(r.hospital_name)}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{display(r.city)}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{display(r.blood_group)}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{display(r.units_required)}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{display(r.status)}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{r.is_emergency ? "Yes" : "No"}</td>
                    </tr>
                  ))}
                  {requests.length === 0 && (
                    <tr>
                      <td colSpan={8} className="px-6 py-6 text-center text-sm text-gray-500">No blood requests found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default HospitalDashboard;
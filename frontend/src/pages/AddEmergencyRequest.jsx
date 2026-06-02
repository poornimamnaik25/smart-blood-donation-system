import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function AddEmergencyRequest() {
  const [formData, setFormData] = useState({
    patient_name: "",
    blood_group: "",
    units_required: "",
    hospital_name: "",
    city: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const createEmergency = async (e) => {
    e.preventDefault();
    const required = [
      "patient_name",
      "blood_group",
      "units_required",
      "hospital_name",
      "city",
    ];
    const missing = required.filter((k) => !formData[k]);
    if (missing.length) {
      alert("Please complete: " + missing.join(", "));
      return;
    }

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/emergency/request",
        {
          ...formData,
          units_required: Number(formData.units_required),
        }
      );

      alert(response.data.message || "Emergency Request Created");

      setFormData({
        patient_name: "",
        blood_group: "",
        units_required: "",
        hospital_name: "",
        city: "",
      });
    } catch (error) {
      console.log(error);
      alert("Emergency Request Failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-red-50 flex justify-center items-center">
        <form
          onSubmit={createEmergency}
          className="bg-white p-8 rounded-xl shadow-lg w-full max-w-lg"
        >
          <h1 className="text-3xl font-bold text-center text-red-600 mb-6">
            🚨 Emergency Blood Request
          </h1>

          <input
            type="text"
            name="patient_name"
            placeholder="Patient Name"
            value={formData.patient_name}
            onChange={handleChange}
            className="w-full p-3 border rounded mb-3"
          />

          <select
            name="blood_group"
            value={formData.blood_group}
            onChange={handleChange}
            className="w-full p-3 border rounded mb-3"
            required
          >
            <option value="">Select Blood Group</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
          </select>

          <input
            type="number"
            name="units_required"
            placeholder="Units Required"
            value={formData.units_required}
            onChange={handleChange}
            className="w-full p-3 border rounded mb-3"
            required
          />

          <input
            type="text"
            name="hospital_name"
            placeholder="Hospital Name"
            value={formData.hospital_name}
            onChange={handleChange}
            className="w-full p-3 border rounded mb-3"
            required
          />

          <input
            type="text"
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
            className="w-full p-3 border rounded mb-4"
            required
          />

          <button
            type="submit"
            className="w-full bg-red-600 text-white p-3 rounded"
          >
            Create Emergency Request
          </button>
        </form>
      </div>
    </>
  );
}

export default AddEmergencyRequest;
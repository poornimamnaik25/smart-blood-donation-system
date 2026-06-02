import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function AddDonor() {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
    role: "donor",
    blood_group: "",
    phone: "",
    city: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const registerDonor = async (e) => {
  e.preventDefault();
  const requiredFields = [
    "full_name",
    "email",
    "password",
    "blood_group",
    "phone",
    "city",
  ];

  const missing = requiredFields.filter((f) => !formData[f]);
  if (missing.length) {
    alert("Please fill: " + missing.join(", "));
    return;
  }

  try {
    const response = await axios.post(
      "http://127.0.0.1:8000/auth/register",
      formData
    );

    console.log("SUCCESS:", response.data);
    alert("Donor Registered Successfully!");

  } catch (error) {
    console.log("FULL ERROR:", error);
    console.log("RESPONSE:", error.response);
    alert("Check Console (F12)");
  }
};

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 flex justify-center items-center">

        <form
          onSubmit={registerDonor}
          className="bg-white p-8 rounded-xl shadow-lg w-full max-w-lg"
        >
          <h1 className="text-3xl font-bold text-center text-red-600 mb-6">
            Add Donor
          </h1>

          <input
            type="text"
            name="full_name"
            placeholder="Full Name"
            value={formData.full_name}
            onChange={handleChange}
            className="w-full p-3 border rounded mb-3"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 border rounded mb-3"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-3 border rounded mb-3"
            required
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
            type="text"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full p-3 border rounded mb-3"
          />

          <input
            type="text"
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
            className="w-full p-3 border rounded mb-4"
          />

          <button
            type="submit"
            className="w-full bg-red-600 text-white p-3 rounded"
          >
            Register Donor
          </button>
        </form>

      </div>
    </>
  );
}

export default AddDonor;
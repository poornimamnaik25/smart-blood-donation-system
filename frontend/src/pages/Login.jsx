import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/auth/login",
        formData
      );

      if (response.data.message !== "Login successful") {
        alert(response.data.message);
        return;
      }

      localStorage.setItem(
        "token",
        response.data.access_token
      );

      localStorage.setItem(
        "role",
        response.data.role
      );

      localStorage.setItem(
        "user_id",
        response.data.user_id
      );

      alert("Login Successful");

      const role = response.data.role;

      if (role === "admin") {
        navigate("/admin");
      } else if (role === "hospital") {
        navigate("/hospital");
      } else {
        navigate("/donors");
      }

    } catch (error) {
      console.log(error);
      alert("Login Failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-red-100 to-blue-100 flex justify-center items-center">

      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md"
      >
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-2">
          Blood Donation
        </h1>

        <p className="text-center text-gray-500 mb-6">
          Prediction System
        </p>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full p-3 border rounded mb-4"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full p-3 border rounded mb-4"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700"
        >
          Login
        </button>

        <p className="text-center mt-5">
          New user?{" "}
          <Link
            to="/register"
            className="text-blue-600 font-semibold"
          >
            Register Here
          </Link>
        </p>

      </form>
    </div>
  );
}

export default Login;
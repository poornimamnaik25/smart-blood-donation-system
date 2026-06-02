import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function HomeDashboard() {
  const [totalDonors, setTotalDonors] = useState(0);
  const [totalHospitals, setTotalHospitals] = useState(0);
  const [totalRequests, setTotalRequests] = useState(0);
  const [emergencyRequests, setEmergencyRequests] = useState(0);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const dashboardResponse = await axios.get(
        "http://127.0.0.1:8000/admin/dashboard"
      );

      const emergencyResponse = await axios.get(
        "http://127.0.0.1:8000/blood/emergency"
      );

      setTotalDonors(dashboardResponse.data.total_donors || 0);
      setTotalHospitals(dashboardResponse.data.total_hospitals || 0);
      setTotalRequests(dashboardResponse.data.total_requests || 0);
      setEmergencyRequests(emergencyResponse.data.length || 0);
    } catch (error) {
      console.log(error);
    }
  };

  const stats = [
    {
      title: "Total Donors",
      value: totalDonors,
      icon: "🩸",
    },
    {
      title: "Hospitals",
      value: totalHospitals,
      icon: "🏥",
    },
    {
      title: "Blood Requests",
      value: totalRequests,
      icon: "📋",
    },
    {
      title: "Emergency Requests",
      value: emergencyRequests,
      icon: "🚨",
    },
  ];

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100">

        {/* HERO SECTION */}

        <div className="bg-gradient-to-r from-red-600 to-blue-700 text-white py-16 text-center shadow-lg">

          <h1 className="text-5xl font-bold">
            Smart Blood Donation & Emergency Management System
          </h1>

          <p className="mt-4 text-lg">
            AI-Powered Healthcare Platform for Blood Management
          </p>

        </div>

        {/* STAT CARDS */}

        <div className="max-w-7xl mx-auto px-8 py-10">

          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
            System Overview
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

            {stats.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-8 text-center hover:scale-105 transition"
              >

                <div className="text-6xl">
                  {item.icon}
                </div>

                <h2 className="text-4xl font-bold mt-4 text-blue-700">
                  {item.value}
                </h2>

                <p className="mt-2 text-gray-600 font-medium">
                  {item.title}
                </p>

              </div>
            ))}

          </div>

          {/* ABOUT SECTION */}

          <div className="bg-white rounded-2xl shadow-lg p-8 mt-10">

            <h2 className="text-2xl font-bold text-blue-700 mb-4">
              About the Platform
            </h2>

            <p className="text-gray-700 leading-8">
              This platform helps manage blood donations,
              emergency blood requests,
              hospital inventories,
              donor records,
              and blood demand prediction.
              The system uses Artificial Intelligence and
              Machine Learning to forecast blood demand,
              detect shortages,
              prioritize emergency cases,
              and improve healthcare resource allocation.
            </p>

          </div>

          {/* ML SECTION */}

          <div className="bg-white rounded-2xl shadow-lg p-8 mt-10">

            <h2 className="text-2xl font-bold text-purple-700 mb-4">
              🤖 AI & ML Features
            </h2>

            <div className="grid md:grid-cols-3 gap-6 mt-6">

              <div className="bg-purple-100 p-6 rounded-xl">

                <h3 className="font-bold">
                  Blood Demand Prediction
                </h3>

                <p className="mt-2 text-gray-700">
                  Forecast future blood requirements using machine learning.
                </p>

              </div>

              <div className="bg-red-100 p-6 rounded-xl">

                <h3 className="font-bold">
                  Donor Ranking
                </h3>

                <p className="mt-2 text-gray-700">
                  Recommend the best available donors based on blood group and location.
                </p>

              </div>

              <div className="bg-blue-100 p-6 rounded-xl">

                <h3 className="font-bold">
                  Auto Model Retraining
                </h3>

                <p className="mt-2 text-gray-700">
                  Continuously improve prediction accuracy using updated data.
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default HomeDashboard;


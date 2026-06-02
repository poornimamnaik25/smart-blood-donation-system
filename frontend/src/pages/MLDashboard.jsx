import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function MLDashboard() {

  const [livePredictions, setLivePredictions] = useState([]);
  const [donorRankings, setDonorRankings] = useState([]);
  const [retrainStatus, setRetrainStatus] = useState(null);

  const [formData, setFormData] = useState({
    blood_group: "O+",
    requests: "",
    inventory: "",
    emergency_requests: ""
  });

  const [donorForm, setDonorForm] = useState({
    blood_group: "O+",
    city: "Bangalore"
  });

  const [prediction, setPrediction] = useState(null);

  useEffect(() => {
    loadLivePredictions();
  }, []);

  const loadLivePredictions = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/ml/shortage-risk"
      );
      setLivePredictions(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleDonorChange = (e) => {
    setDonorForm({
      ...donorForm,
      [e.target.name]: e.target.value
    });
  };

  const predictDemand = async () => {
    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/ml/predict",
        {
          params: {
            blood_group: formData.blood_group,
            requests: formData.requests,
            inventory: formData.inventory,
            emergency_requests:
              formData.emergency_requests
          }
        }
      );

      setPrediction(
        response.data.predicted_demand
      );

    } catch (error) {
      console.log(error);
      alert("Prediction Failed");
    }
  };

  const loadDonorRanking = async () => {
    try {
      const response = await axios.get(
        `http://127.0.0.1:8000/ml/donor-ranking/${donorForm.blood_group}/${encodeURIComponent(donorForm.city)}`
      );
      setDonorRankings(response.data.ranked_donors || []);
    } catch (error) {
      console.log(error);
      alert("Donor ranking failed");
    }
  };

  const retrainModel = async () => {
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/ml/retrain"
      );
      setRetrainStatus(response.data);
      if (response.data.status === "success") {
        loadLivePredictions();
      }
    } catch (error) {
      console.log(error);
      alert("Retrain failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100">
        
        {/* Header Section */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 py-12 px-6 shadow-2xl">
          <h1 className="text-5xl font-bold text-center text-white drop-shadow-lg">
            🤖 AI & ML Intelligence Dashboard
          </h1>
          <p className="text-center text-purple-100 mt-3 text-lg">Real-time blood demand forecasting & donor optimization</p>
        </div>

        <div className="p-8 max-w-7xl mx-auto">

          {/* LIVE BLOOD DEMAND PREDICTIONS */}
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-2">Live Blood Demand</h2>
            <p className="text-gray-600 mb-8">Real-time predictions across all blood types</p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {livePredictions.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 hover:shadow-xl transition duration-300 shadow-lg border border-gray-200"
                >
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-4xl font-bold text-red-600">
                      {item.blood_group}
                    </h3>
                    <div className={`text-sm font-bold px-3 py-1 rounded-full ${
                      item.risk === "CRITICAL"
                      ? "bg-red-600 text-white"
                      : item.risk === "HIGH"
                      ? "bg-orange-500 text-white"
                      : item.risk === "MEDIUM"
                      ? "bg-yellow-300 text-black"
                      : "bg-green-500 text-white"
                    }`}>
                      {item.risk}
                    </div>
                  </div>

                  <div className="space-y-3 text-gray-700">
                    <div className="flex justify-between">
                      <span>📊 Requests:</span>
                      <span className="font-semibold text-gray-900">{item.requests}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>📦 Inventory:</span>
                      <span className="font-semibold text-gray-900">{item.inventory}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>🚨 Emergency:</span>
                      <span className="font-semibold text-gray-900">{item.emergency_requests}</span>
                    </div>
                    
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* DONOR RECOMMENDATIONS & MANUAL PREDICTION */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {/* Recommended Donors */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">👥 Recommended Donors</h2>
              <p className="text-gray-600 mb-6">Find top-ranked donors by blood group and location</p>
              
              <div className="space-y-4">
                <select
                  name="blood_group"
                  value={donorForm.blood_group}
                  onChange={handleDonorChange}
                  className="w-full bg-gray-50 border border-gray-300 text-gray-800 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>O+</option>
                  <option>O-</option>
                  <option>A+</option>
                  <option>A-</option>
                  <option>B+</option>
                  <option>B-</option>
                  <option>AB+</option>
                  <option>AB-</option>
                </select>
                
                <input
                  type="text"
                  name="city"
                  placeholder="Enter city"
                  value={donorForm.city}
                  onChange={handleDonorChange}
                  className="w-full bg-gray-50 border border-gray-300 text-gray-800 placeholder-gray-500 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                
                <button
                  onClick={loadDonorRanking}
                  className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white p-3 rounded-lg font-bold hover:shadow-lg transition duration-300 transform hover:scale-105"
                >
                  Find Suggested Donors
                </button>
              </div>

              {donorRankings.length > 0 && (
                <div className="mt-8 space-y-3 max-h-64 overflow-y-auto">
                  {donorRankings.slice(0, 5).map((donor, idx) => (
                    <div key={idx} className="bg-gray-50 border border-gray-200 rounded-lg p-4 hover:bg-gray-100 transition">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-bold text-gray-800">{donor.name}</div>
                          <div className="text-sm text-gray-600">🩸 {donor.blood_group}</div>
                          <div className="text-sm text-gray-600">📍 {donor.city}</div>
                        </div>
                        <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-bold text-sm">
                          {donor.score}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Manual Prediction */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">🔮 Manual Prediction</h2>
              <p className="text-gray-600 mb-6">Custom demand forecast</p>

              <div className="space-y-4">
                <select
                  name="blood_group"
                  value={formData.blood_group}
                  onChange={handleChange}
                  className="w-full bg-gray-50 border border-gray-300 text-gray-800 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option>O+</option>
                  <option>O-</option>
                  <option>A+</option>
                  <option>A-</option>
                  <option>B+</option>
                  <option>B-</option>
                  <option>AB+</option>
                  <option>AB-</option>
                </select>

                <input
                  type="number"
                  name="requests"
                  placeholder="Total Requests"
                  value={formData.requests}
                  onChange={handleChange}
                  className="w-full bg-gray-50 border border-gray-300 text-gray-800 placeholder-gray-500 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />

                <input
                  type="number"
                  name="inventory"
                  placeholder="Available Inventory"
                  value={formData.inventory}
                  onChange={handleChange}
                  className="w-full bg-gray-50 border border-gray-300 text-gray-800 placeholder-gray-500 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />

                <input
                  type="number"
                  name="emergency_requests"
                  placeholder="Emergency Requests"
                  value={formData.emergency_requests}
                  onChange={handleChange}
                  className="w-full bg-gray-50 border border-gray-300 text-gray-800 placeholder-gray-500 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />

                <button
                  onClick={predictDemand}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white p-3 rounded-lg font-bold hover:shadow-lg transition duration-300 transform hover:scale-105"
                >
                  Predict Demand
                </button>
              </div>

              {prediction && (
                <div className="mt-8 p-6 bg-purple-50 border border-purple-200 rounded-lg text-center">
                  <p className="text-purple-700 mb-3 font-semibold">Prediction Result</p>
                  <div
                    className={`text-5xl font-bold ${
                      prediction === "High"
                        ? "text-red-600"
                        : prediction === "Medium"
                        ? "text-yellow-600"
                        : "text-green-600"
                    }`}
                  >
                    {prediction}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* RETRAIN MODEL */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">⚙️ Model Management</h2>
            <p className="text-gray-600 mb-6">Retrain the ML model with the latest data</p>
            
            <button
              onClick={retrainModel}
              className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-8 py-3 rounded-lg font-bold hover:shadow-lg transition duration-300 transform hover:scale-105"
            >
              Retrain Model
            </button>
            
            {retrainStatus && (
              <div className={`mt-6 p-4 rounded-lg border ${
                retrainStatus.status === "success"
                  ? "bg-green-100 border-green-300 text-green-800"
                  : "bg-red-100 border-red-300 text-red-800"
              }`}>
                ✓ {retrainStatus.message}
              </div>
            )}
          </div>

        </div>

      </div>

    </>
  );
}

export default MLDashboard;
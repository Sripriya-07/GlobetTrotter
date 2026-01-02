// Create Trip page
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from "../utils/api";
import { Header, Footer } from "../components/Header";
import { Button, Input, Card, Alert } from "../components/UIComponents";

export default function CreateTripPage() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    startDate: "",
    endDate: "",
    budget: "",
    currency: "USD",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await apiClient.post("/trips", formData);
      navigate(`/trips/${response.data.data.id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create trip");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-8">
        <Card>
          <h1 className="text-3xl font-bold mb-2">Plan Your Next Adventure</h1>
          <p className="text-gray-600 mb-6">Create a new trip and start building your itinerary</p>

          {error && <Alert type="error" message={error} onClose={() => setError("")} />}

          <form onSubmit={handleSubmit}>
            <Input
              label="Trip Name"
              placeholder="Summer Europe Adventure"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <Input
              label="Description"
              placeholder="Describe your trip..."
              name="description"
              value={formData.description}
              onChange={handleChange}
              as="textarea"
            />

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Start Date"
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                required
              />
              <Input
                label="End Date"
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Budget"
                type="number"
                placeholder="5000"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                step="0.01"
              />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
                <select
                  name="currency"
                  value={formData.currency}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                  <option value="JPY">JPY</option>
                  <option value="INR">INR</option>
                </select>
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <Button variant="secondary" onClick={() => navigate(-1)}>
                Cancel
              </Button>
              <Button variant="primary" disabled={loading}>
                {loading ? "Creating..." : "Create Trip"}
              </Button>
            </div>
          </form>
        </Card>
      </main>

      <Footer />
    </div>
  );
}

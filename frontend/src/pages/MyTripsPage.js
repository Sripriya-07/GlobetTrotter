// My Trips page
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from "../utils/api";
import { Header, Footer } from "../components/Header";
import { Button, Card, Alert } from "../components/UIComponents";

export default function MyTripsPage() {
  const navigate = useNavigate();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const response = await apiClient.get("/trips", { params: { take: 100 } });
        setTrips(response.data.data);
      } catch (err) {
        setError("Failed to load trips");
      } finally {
        setLoading(false);
      }
    };

    fetchTrips();
  }, []);

  const handleDelete = async (tripId) => {
    if (!window.confirm("Are you sure you want to delete this trip?")) return;

    try {
      await apiClient.delete(`/trips/${tripId}`);
      setTrips(trips.filter((t) => t.id !== tripId));
    } catch (err) {
      setError("Failed to delete trip");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">My Trips</h1>
          <Button variant="primary" onClick={() => navigate("/trips/new")}>
            ➕ New Trip
          </Button>
        </div>

        {error && <Alert type="error" message={error} onClose={() => setError("")} />}

        {loading ? (
          <div className="text-center py-12">Loading...</div>
        ) : trips.length === 0 ? (
          <Card className="text-center py-12">
            <p className="text-gray-600 mb-4">You haven't created any trips yet</p>
            <Button variant="primary" onClick={() => navigate("/trips/new")}>
              Create Your First Trip
            </Button>
          </Card>
        ) : (
          <div className="grid gap-6">
            {trips.map((trip) => (
              <Card key={trip.id} className="hover:shadow-lg transition">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                  <div>
                    <h3 className="text-lg font-bold">{trip.name}</h3>
                    <p className="text-sm text-gray-600">{trip.description}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">📅 Duration</p>
                    <p className="font-semibold">
                      {new Date(trip.startDate).toLocaleDateString()} -{" "}
                      {new Date(trip.endDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">📍 Cities</p>
                    <p className="font-semibold">{trip.stops.length} cities</p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => navigate(`/trips/${trip.id}`)}
                    >
                      View
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(trip.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

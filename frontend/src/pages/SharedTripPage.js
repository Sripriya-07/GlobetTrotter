// Shared Trip page - view public/shared trips
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import apiClient from "../utils/api";
import { Header, Footer } from "../components/Header";
import { Button, Card, Alert } from "../components/UIComponents";
import { useAuth } from "../context/AuthContext";

export default function SharedTripPage() {
  const { shareCode } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copying, setCopying] = useState(false);

  useEffect(() => {
    const fetchSharedTrip = async () => {
      try {
        const response = await apiClient.get(`/shared/${shareCode}`);
        setTrip(response.data.data);
      } catch (err) {
        setError(err.response?.data?.message || "Could not load shared trip");
      } finally {
        setLoading(false);
      }
    };

    fetchSharedTrip();
  }, [shareCode]);

  const handleCopyTrip = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    setCopying(true);
    try {
      const response = await apiClient.post(`/shared/${shareCode}/copy`);
      navigate(`/trips/${response.data.data.tripId}`);
    } catch (err) {
      setError("Failed to copy trip");
    } finally {
      setCopying(false);
    }
  };

  const handleCopyLink = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    alert("Link copied to clipboard!");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        {loading ? (
          <div className="text-center py-12">Loading shared trip...</div>
        ) : error ? (
          <>
            <Alert type="error" message={error} />
            <div className="text-center mt-8">
              <Button variant="primary" onClick={() => navigate("/")}>
                Go to Home
              </Button>
            </div>
          </>
        ) : trip ? (
          <>
            {/* Trip Header */}
            <Card className="mb-8 bg-gradient-to-r from-blue-50 to-purple-50">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-3xl font-bold mb-2">{trip.trip.name}</h1>
                  <p className="text-gray-600 mb-4">{trip.trip.description}</p>
                  <div className="flex gap-4 text-sm text-gray-600">
                    <span>📅 {new Date(trip.trip.startDate).toLocaleDateString()} - {new Date(trip.trip.endDate).toLocaleDateString()}</span>
                    <span>📍 {trip.trip.stops.length} cities</span>
                    <span>👤 Created by {trip.user.firstName} {trip.user.lastName}</span>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <Button variant="primary" onClick={handleCopyLink}>
                    📋 Copy Link
                  </Button>
                  <Button variant="success" onClick={handleCopyTrip} disabled={copying}>
                    {copying ? "Copying..." : "📥 Copy Trip"}
                  </Button>
                </div>
              </div>
            </Card>

            {/* Cities */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Cities</h2>
              <div className="grid gap-4">
                {trip.trip.stops.map((stop) => (
                  <Card key={stop.id} className="hover:shadow-lg transition">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div>
                        <h3 className="text-lg font-bold">{stop.city.name}</h3>
                        <p className="text-sm text-gray-600">{stop.city.country}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Duration</p>
                        <p className="font-semibold">
                          {Math.ceil(
                            (new Date(stop.departureDate) - new Date(stop.arrivalDate)) /
                              (1000 * 60 * 60 * 24)
                          )}{" "}
                          nights
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Activities</p>
                        <p className="font-semibold">{stop.activities.length}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Cost Index</p>
                        <p className="font-semibold">{stop.city.costIndex}/100</p>
                      </div>
                    </div>

                    {/* Activities for this stop */}
                    {stop.activities.length > 0 && (
                      <div className="mt-4 pt-4 border-t">
                        <p className="font-semibold mb-2">Activities:</p>
                        <ul className="space-y-2">
                          {stop.activities.map((act) => (
                            <li key={act.id} className="text-sm text-gray-700">
                              • {act.activity.name} - ${act.cost}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            </section>

            {/* Budget */}
            {trip.trip.budget > 0 && (
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Budget</h2>
                <Card>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <p className="text-gray-600 text-sm">Total Budget</p>
                      <p className="text-3xl font-bold text-blue-600">${trip.trip.budget}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Total Expenses</p>
                      <p className="text-3xl font-bold text-purple-600">
                        $
                        {trip.trip.budgetItems
                          .reduce((sum, item) => sum + item.amount, 0)
                          .toFixed(2)}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Estimated Cost Per Day</p>
                      <p className="text-3xl font-bold text-green-600">
                        $
                        {(
                          trip.trip.budgetItems.reduce((sum, item) => sum + item.amount, 0) /
                          Math.ceil(
                            (new Date(trip.trip.endDate) - new Date(trip.trip.startDate)) /
                              (1000 * 60 * 60 * 24)
                          )
                        ).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </Card>
              </section>
            )}

            {/* Call to Action */}
            {!user && (
              <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center py-12">
                <h2 className="text-2xl font-bold mb-4">Love this trip?</h2>
                <p className="mb-6">Login or sign up to copy this trip and start planning your adventure!</p>
                <div className="flex gap-4 justify-center">
                  <Button variant="primary" onClick={() => navigate("/login")}>
                    Login
                  </Button>
                  <Button variant="secondary" onClick={() => navigate("/signup")}>
                    Sign Up
                  </Button>
                </div>
              </Card>
            )}
          </>
        ) : null}
      </main>

      <Footer />
    </div>
  );
}

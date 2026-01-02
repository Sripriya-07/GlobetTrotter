// Dashboard page
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import apiClient from "../utils/api";
import { Header, Footer } from "../components/Header";
import { Button, Card, Alert } from "../components/UIComponents";

export default function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [trips, setTrips] = useState([]);
  const [popularCities, setPopularCities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch user's trips
        const tripsRes = await apiClient.get("/trips", { params: { take: 5 } });
        setTrips(tripsRes.data.data);

        // Fetch popular cities
        const citiesRes = await apiClient.get("/cities/popular", { params: { limit: 6 } });
        setPopularCities(citiesRes.data.data);
      } catch (err) {
        setError("Failed to load dashboard data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.firstName}! 👋
          </h1>
          <p className="text-xl text-gray-600">
            Your personalized travel planning awaits
          </p>
        </div>

        {error && <Alert type="error" message={error} onClose={() => setError("")} />}

        {loading ? (
          <div className="text-center py-12">Loading...</div>
        ) : (
          <>
            {/* Upcoming Trips Section */}
            <section className="mb-12">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Upcoming Trips</h2>
                <Link to="/trips/new">
                  <Button variant="primary">
                    ➕ Plan New Trip
                  </Button>
                </Link>
              </div>

              {trips.length === 0 ? (
                <Card className="text-center py-12">
                  <p className="text-gray-600 mb-4">You haven't planned any trips yet</p>
                  <Link to="/trips/new">
                    <Button variant="primary">Create Your First Trip</Button>
                  </Link>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {trips.map((trip) => (
                    <Card key={trip.id} className="hover:shadow-lg transition">
                      <h3 className="text-lg font-bold mb-2">{trip.name}</h3>
                      <p className="text-gray-600 text-sm mb-4">
                        {new Date(trip.startDate).toLocaleDateString()} - {new Date(trip.endDate).toLocaleDateString()}
                      </p>
                      <p className="text-sm text-gray-500 mb-4">
                        {trip.stops.length} {trip.stops.length === 1 ? "city" : "cities"}
                      </p>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => navigate(`/trips/${trip.id}`)}
                        >
                          View
                        </Button>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => navigate(`/trips/${trip.id}/itinerary`)}
                        >
                          Itinerary
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </section>

            {/* Popular Destinations Section */}
            <section>
              <h2 className="text-2xl font-bold mb-6">Recommended Destinations</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {popularCities.map((city) => (
                  <Card key={city.id} className="hover:shadow-lg transition cursor-pointer">
                    <div className="mb-4 h-40 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg flex items-center justify-center">
                      <span className="text-4xl">📍</span>
                    </div>
                    <h3 className="text-lg font-bold">{city.name}</h3>
                    <p className="text-gray-600 text-sm">{city.country}</p>
                    <div className="flex justify-between items-center mt-4">
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                        Cost: {city.costIndex}/100
                      </span>
                      <span className="text-xs">⭐ {city._count.activities} activities</span>
                    </div>
                  </Card>
                ))}
              </div>
            </section>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

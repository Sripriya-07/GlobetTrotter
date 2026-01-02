// Trip Details page - manage stops and cities
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import apiClient from "../utils/api";
import { Header, Footer } from "../components/Header";
import { Button, Card, Input, Alert, Modal } from "../components/UIComponents";

export default function TripDetailsPage() {
  const { id: tripId } = useParams();
  const navigate = useNavigate();
  const [trip, setTrip] = useState(null);
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddCity, setShowAddCity] = useState(false);
  const [selectedCity, setSelectedCity] = useState(null);
  const [stopDates, setStopDates] = useState({ arrival: "", departure: "" });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const tripRes = await apiClient.get(`/trips/${tripId}`);
        setTrip(tripRes.data.data);

        const citiesRes = await apiClient.get("/cities/search");
        setCities(citiesRes.data.data);
      } catch (err) {
        setError("Failed to load trip data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [tripId]);

  const handleAddCity = async () => {
    if (!selectedCity || !stopDates.arrival || !stopDates.departure) {
      setError("Please fill all fields");
      return;
    }

    try {
      await apiClient.post(`/trips/${tripId}/stops`, {
        cityId: selectedCity.id,
        arrivalDate: stopDates.arrival,
        departureDate: stopDates.departure,
      });

      // Refresh trip
      const tripRes = await apiClient.get(`/trips/${tripId}`);
      setTrip(tripRes.data.data);
      setShowAddCity(false);
      setSelectedCity(null);
      setStopDates({ arrival: "", departure: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add city");
    }
  };

  const handleRemoveCity = async (stopId) => {
    if (!window.confirm("Remove this city from the trip?")) return;

    try {
      await apiClient.delete(`/trips/${tripId}/stops/${stopId}`);
      const tripRes = await apiClient.get(`/trips/${tripId}`);
      setTrip(tripRes.data.data);
    } catch (err) {
      setError("Failed to remove city");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        {loading ? (
          <div className="text-center py-12">Loading...</div>
        ) : !trip ? (
          <Alert type="error" message="Trip not found" />
        ) : (
          <>
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold">{trip.name}</h1>
                <p className="text-gray-600">
                  {new Date(trip.startDate).toLocaleDateString()} - {new Date(trip.endDate).toLocaleDateString()}
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => navigate(`/trips/${tripId}/itinerary`)}>
                  📅 Itinerary
                </Button>
                <Button variant="outline" onClick={() => navigate(`/trips/${tripId}/budget`)}>
                  💰 Budget
                </Button>
              </div>
            </div>

            {error && <Alert type="error" message={error} onClose={() => setError("")} />}

            {/* Cities in Trip */}
            <section className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">Cities ({trip.stops.length})</h2>
                <Button variant="primary" onClick={() => setShowAddCity(true)}>
                  ➕ Add City
                </Button>
              </div>

              <div className="grid gap-4">
                {trip.stops.length === 0 ? (
                  <Card className="text-center py-8">
                    <p className="text-gray-600 mb-4">No cities added yet</p>
                    <Button variant="primary" onClick={() => setShowAddCity(true)}>
                      Add First City
                    </Button>
                  </Card>
                ) : (
                  trip.stops.map((stop) => (
                    <Card key={stop.id} className="hover:shadow-lg transition">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                        <div>
                          <h3 className="text-lg font-bold">{stop.city.name}</h3>
                          <p className="text-sm text-gray-600">{stop.city.country}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">📅 Stay</p>
                          <p className="font-semibold">
                            {Math.ceil(
                              (new Date(stop.departureDate) - new Date(stop.arrivalDate)) /
                                (1000 * 60 * 60 * 24)
                            )}{" "}
                            nights
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">📍 Dates</p>
                          <p className="text-sm">
                            {new Date(stop.arrivalDate).toLocaleDateString()}
                          </p>
                        </div>
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => handleRemoveCity(stop.id)}
                        >
                          Remove
                        </Button>
                      </div>
                    </Card>
                  ))
                )}
              </div>
            </section>
          </>
        )}
      </main>

      {/* Add City Modal */}
      <Modal isOpen={showAddCity} onClose={() => setShowAddCity(false)} title="Add City to Trip">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Search Cities</label>
            <input
              type="text"
              placeholder="Search for a city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
            <div className="mt-3 max-h-48 overflow-y-auto border rounded-lg">
              {cities
                .filter((c) => c.name.toLowerCase().includes(searchQuery.toLowerCase()))
                .slice(0, 5)
                .map((city) => (
                  <div
                    key={city.id}
                    onClick={() => setSelectedCity(city)}
                    className={`p-3 cursor-pointer ${selectedCity?.id === city.id ? "bg-blue-100" : "hover:bg-gray-50"}`}
                  >
                    <p className="font-semibold">{city.name}</p>
                    <p className="text-sm text-gray-600">{city.country}</p>
                  </div>
                ))}
            </div>
          </div>

          {selectedCity && (
            <>
              <Input
                label="Arrival Date"
                type="date"
                value={stopDates.arrival}
                onChange={(e) => setStopDates({ ...stopDates, arrival: e.target.value })}
              />
              <Input
                label="Departure Date"
                type="date"
                value={stopDates.departure}
                onChange={(e) => setStopDates({ ...stopDates, departure: e.target.value })}
              />
              <Button variant="primary" className="w-full" onClick={handleAddCity}>
                Add City
              </Button>
            </>
          )}
        </div>
      </Modal>

      <Footer />
    </div>
  );
}

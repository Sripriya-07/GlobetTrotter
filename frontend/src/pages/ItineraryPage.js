// Itinerary page - view and manage activities
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import apiClient from "../utils/api";
import { Header, Footer } from "../components/Header";
import { Button, Card, Alert, Modal, Input } from "../components/UIComponents";

export default function ItineraryPage() {
  const { id: tripId } = useParams();
  const [trip, setTrip] = useState(null);
  const [itinerary, setItinerary] = useState({});
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAddActivity, setShowAddActivity] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedStop, setSelectedStop] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedActivity, setSelectedActivity] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const tripRes = await apiClient.get(`/trips/${tripId}`);
        setTrip(tripRes.data.data);

        const itineraryRes = await apiClient.get(`/trips/${tripId}/itinerary`);
        setItinerary(itineraryRes.data.data);

        const activitiesRes = await apiClient.get("/activities/search", { params: { take: 100 } });
        setActivities(activitiesRes.data.data);
      } catch (err) {
        setError("Failed to load itinerary");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [tripId]);

  const handleAddActivity = async () => {
    if (!selectedActivity || !selectedStop || !selectedDate) {
      setError("Please fill all fields");
      return;
    }

    try {
      await apiClient.post(`/trips/${tripId}/activities`, {
        tripStopId: selectedStop.id,
        activityId: selectedActivity.id,
        scheduledDate: selectedDate,
        cost: selectedActivity.estimatedCost,
      });

      const itineraryRes = await apiClient.get(`/trips/${tripId}/itinerary`);
      setItinerary(itineraryRes.data.data);
      setShowAddActivity(false);
      setSelectedActivity(null);
      setSelectedStop(null);
      setSelectedDate("");
    } catch (err) {
      setError("Failed to add activity");
    }
  };

  const handleRemoveActivity = async (activityId) => {
    try {
      await apiClient.delete(`/trips/${tripId}/activities/${activityId}`);
      const itineraryRes = await apiClient.get(`/trips/${tripId}/itinerary`);
      setItinerary(itineraryRes.data.data);
    } catch (err) {
      setError("Failed to remove activity");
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
              <h1 className="text-3xl font-bold">{trip.name} - Itinerary</h1>
              <Button variant="primary" onClick={() => setShowAddActivity(true)}>
                ➕ Add Activity
              </Button>
            </div>

            {error && <Alert type="error" message={error} onClose={() => setError("")} />}

            {/* Day by Day Itinerary */}
            {trip?.stops && trip.stops.length === 0 ? (
              <Card className="text-center py-12">
                <p className="text-xl font-semibold mb-2">🗺️ No Cities Added Yet</p>
                <p className="text-gray-600 mb-4">
                  Please add cities to your trip before planning activities
                </p>
                <a href={`/trips/${tripId}`}>
                  <Button variant="primary">Go to Trip Details</Button>
                </a>
              </Card>
            ) : (
              <div className="space-y-6">
                {Object.keys(itinerary).length === 0 ? (
                  <Card className="text-center py-12">
                    <p className="text-gray-600 mb-4">No activities planned yet</p>
                    <Button variant="primary" onClick={() => setShowAddActivity(true)}>
                      Add First Activity
                    </Button>
                  </Card>
                ) : (
                  Object.keys(itinerary)
                    .sort()
                    .map((date) => (
                    <Card key={date} className="hover:shadow-lg transition">
                      <h3 className="text-lg font-bold mb-4">
                        📅 {new Date(date).toLocaleDateString("en-US", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </h3>
                      <div className="space-y-3">
                        {itinerary[date].map((activity) => (
                          <div
                            key={activity.id}
                            className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg border border-blue-100"
                          >
                            <div className="flex justify-between items-start">
                              <div className="flex-1">
                                <h4 className="font-bold">{activity.activity.name}</h4>
                                <p className="text-sm text-gray-600 mt-1">
                                  {activity.activity.description}
                                </p>
                                <div className="flex gap-4 mt-2 text-sm text-gray-600">
                                  <span>📍 {activity.tripStop.city.name}</span>
                                  <span>💰 ${activity.cost}</span>
                                  <span>⏱️ {activity.activity.duration} min</span>
                                </div>
                              </div>
                              <Button
                                variant="danger"
                                size="sm"
                                onClick={() => handleRemoveActivity(activity.id)}
                              >
                                ✕
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </Card>
                  ))
                )}
              </div>
            )}
          </>
        )}
      </main>

      {/* Add Activity Modal */}
      <Modal
        isOpen={showAddActivity}
        onClose={() => setShowAddActivity(false)}
        title="Add Activity"
        size="lg"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Select City</label>
            <select
              value={selectedStop?.id || ""}
              onChange={(e) => {
                const stop = trip?.stops?.find((s) => s.id === e.target.value);
                setSelectedStop(stop);
              }}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            >
              <option value="">Choose a city...</option>
              {trip?.stops && trip.stops.length > 0 ? (
                trip.stops.map((stop) => (
                  <option key={stop.id} value={stop.id}>
                    {stop.city.name}
                  </option>
                ))
              ) : (
                <option value="" disabled>No cities added yet</option>
              )}
            </select>
            {trip?.stops && trip.stops.length === 0 && (
              <p className="text-sm text-amber-600 mt-2">
                ⚠️ Please add cities to your trip first from the Trip Details page
              </p>
            )}
          </div>

          <Input
            label="Activity Date"
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />

          <div>
            <label className="block text-sm font-medium mb-2">Search Activities</label>
            <input
              type="text"
              placeholder="Search for activities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
            <div className="mt-3 max-h-48 overflow-y-auto border rounded-lg">
              {activities
                .filter((a) =>
                  a.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
                  (!selectedStop || a.cityId === selectedStop.cityId)
                )
                .slice(0, 5)
                .map((activity) => (
                  <div
                    key={activity.id}
                    onClick={() => setSelectedActivity(activity)}
                    className={`p-3 cursor-pointer ${selectedActivity?.id === activity.id ? "bg-blue-100" : "hover:bg-gray-50"}`}
                  >
                    <p className="font-semibold">{activity.name}</p>
                    <p className="text-sm text-gray-600">${activity.estimatedCost} • {activity.duration} min</p>
                  </div>
                ))}
            </div>
          </div>

          {selectedActivity && (
            <Button variant="primary" className="w-full" onClick={handleAddActivity}>
              Add Activity
            </Button>
          )}
        </div>
      </Modal>

      <Footer />
    </div>
  );
}

// Budget page - view and manage budget
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import apiClient from "../utils/api";
import { Header, Footer } from "../components/Header";
import { Button, Card, Alert, Modal, Input } from "../components/UIComponents";

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

export default function BudgetPage() {
  const { id: tripId } = useParams();
  const [budget, setBudget] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAddItem, setShowAddItem] = useState(false);
  const [newItem, setNewItem] = useState({
    category: "accommodation",
    description: "",
    amount: "",
  });

  useEffect(() => {
    const fetchBudget = async () => {
      try {
        const response = await apiClient.get(`/trips/${tripId}/budget`);
        setBudget(response.data.data);
      } catch (err) {
        setError("Failed to load budget");
      } finally {
        setLoading(false);
      }
    };

    fetchBudget();
  }, [tripId]);

  const handleAddItem = async (e) => {
    e.preventDefault();
    try {
      await apiClient.post(`/trips/${tripId}/budget`, newItem);
      const response = await apiClient.get(`/trips/${tripId}/budget`);
      setBudget(response.data.data);
      setShowAddItem(false);
      setNewItem({ category: "accommodation", description: "", amount: "" });
    } catch (err) {
      setError("Failed to add budget item");
    }
  };

  const handleDeleteItem = async (itemId) => {
    try {
      await apiClient.delete(`/trips/${tripId}/budget/${itemId}`);
      const response = await apiClient.get(`/trips/${tripId}/budget`);
      setBudget(response.data.data);
    } catch (err) {
      setError("Failed to delete item");
    }
  };

  if (loading) return <div className="text-center py-12">Loading...</div>;

  if (!budget)
    return (
      <>
        <Header />
        <Alert type="error" message="Budget not found" />
        <Footer />
      </>
    );

  const chartData = Object.keys(budget.breakdown)
    .filter((key) => budget.breakdown[key] > 0)
    .map((key) => ({
      name: key.charAt(0).toUpperCase() + key.slice(1),
      value: budget.breakdown[key],
    }));

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Budget & Expenses</h1>
          <Button variant="primary" onClick={() => setShowAddItem(true)}>
            ➕ Add Expense
          </Button>
        </div>

        {error && <Alert type="error" message={error} onClose={() => setError("")} />}

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <p className="text-gray-600 text-sm">Total Spent</p>
            <p className="text-3xl font-bold text-blue-600">${budget.totalSpent.toFixed(2)}</p>
          </Card>
          <Card>
            <p className="text-gray-600 text-sm">Budget Limit</p>
            <p className="text-3xl font-bold text-green-600">${budget.budgetLimit.toFixed(2)}</p>
          </Card>
          <Card>
            <p className="text-gray-600 text-sm">Remaining</p>
            <p className={`text-3xl font-bold ${budget.remainingBudget >= 0 ? "text-green-600" : "text-red-600"}`}>
              ${budget.remainingBudget.toFixed(2)}
            </p>
          </Card>
          <Card>
            <p className="text-gray-600 text-sm">Per Day Average</p>
            <p className="text-3xl font-bold text-purple-600">${budget.costPerDay.toFixed(2)}</p>
          </Card>
        </div>

        {budget.isOverBudget && (
          <Alert type="error" message={`⚠️ Over budget by $${(budget.totalSpent - budget.budgetLimit).toFixed(2)}`} />
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Pie Chart */}
          {chartData.length > 0 && (
            <Card>
              <h2 className="text-xl font-bold mb-4">Breakdown by Category</h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={chartData} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name}: $${value}`} outerRadius={100} fill="#8884d8" dataKey="value">
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </Card>
          )}

          {/* Budget Progress */}
          <Card>
            <h2 className="text-xl font-bold mb-6">Budget Usage</h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span>Total Usage</span>
                  <span className="font-bold">{budget.percentageUsed}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full ${budget.percentageUsed > 100 ? "bg-red-600" : "bg-green-600"}`}
                    style={{ width: `${Math.min(budget.percentageUsed, 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Expense Items */}
        <Card>
          <h2 className="text-xl font-bold mb-4">Expense Items</h2>
          <div className="space-y-3">
            {budget.budgetItems.length === 0 ? (
              <p className="text-gray-600 text-center py-8">No expenses added yet</p>
            ) : (
              budget.budgetItems.map((item) => (
                <div key={item.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <p className="font-semibold">{item.description || item.category}</p>
                    <p className="text-sm text-gray-600">{item.category} • {new Date(item.date).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="font-bold text-lg">${item.amount.toFixed(2)}</p>
                    <Button variant="danger" size="sm" onClick={() => handleDeleteItem(item.id)}>
                      ✕
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      </main>

      {/* Add Expense Modal */}
      <Modal isOpen={showAddItem} onClose={() => setShowAddItem(false)} title="Add Expense">
        <form onSubmit={handleAddItem} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Category</label>
            <select
              value={newItem.category}
              onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            >
              <option value="accommodation">🏨 Accommodation</option>
              <option value="transport">✈️ Transport</option>
              <option value="food">🍽️ Food</option>
              <option value="activities">🎯 Activities</option>
              <option value="other">📦 Other</option>
            </select>
          </div>

          <Input
            label="Description"
            placeholder="Hotel, flight, dinner..."
            value={newItem.description}
            onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
          />

          <Input
            label="Amount"
            type="number"
            placeholder="100.00"
            step="0.01"
            value={newItem.amount}
            onChange={(e) => setNewItem({ ...newItem, amount: e.target.value })}
            required
          />

          <Button variant="primary" className="w-full">
            Add Expense
          </Button>
        </form>
      </Modal>

      <Footer />
    </div>
  );
}

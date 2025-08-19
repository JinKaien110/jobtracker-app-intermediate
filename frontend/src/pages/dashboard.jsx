import React, { useEffect, useState } from "react";

function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [User, setUser] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        const [dashRes, meRes] = await Promise.all([
          fetch("/api/applications/dashboard", {
            method: "GET",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
          }),
          fetch("/api/auth/me", {
            method: "GET",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
          }),
        ]);

        if (!dashRes.ok) throw new Error("Failed to fetch dashboard");
        if (!meRes.ok) throw new Error("Failed to fetch user data");

        const dashData = await dashRes.json();
        const userData = await meRes.json();

        setDashboard(dashData);
        setUser(userData);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-gray-500 text-lg">Loading...</p>
      </div>
    );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">
        Hello, {User?.user?.name || "User"}!
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-8">
        <Card title="Total" value={dashboard.totalApplications ?? 0} color="blue" />
        <Card
          title="Applied"
          value={getCount(dashboard.statusCounts, "applied")}
          color="green"
        />
        <Card
          title="Interview"
          value={getCount(dashboard.statusCounts, "interview")}
          color="yellow"
        />
        <Card
          title="Offer"
          value={getCount(dashboard.statusCounts, "offer")}
          color="purple"
        />
        <Card
          title="Rejected"
          value={getCount(dashboard.statusCounts, "rejected")}
          color="red"
        />
      </div>

      <UpcomingCard nextEvent={dashboard.nextEvent} />
    </div>
  );
}

function getCount(statusCounts, status) {
  if(!statusCounts) return 0;
  const found = statusCounts.find((s) => s._id === status);
  return found ? found.count : 0;
}

function Card({ title, value, color }) {
  const colors = {
    blue: "bg-blue-100 text-blue-800",
    green: "bg-green-100 text-green-800",
    yellow: "bg-yellow-100 text-yellow-800",
    purple: "bg-purple-100 text-purple-800",
    red: "bg-red-100 text-red-800",
  };

  return (
    <div
      className={`p-6 rounded-xl shadow-md flex flex-col items-center justify-center ${colors[color]}`}
    >
      <h4 className="text-lg font-semibold mb-2">{title}</h4>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );
}

function UpcomingCard({ nextEvent }) {
  if (!nextEvent || nextEvent.length === 0)
    return (
      <p className="text-gray-500 text-center mt-8 text-lg">
        No upcoming events.
      </p>
    );
  const event = nextEvent[0];
 
  return (
    <div className="bg-white p-6 rounded-xl shadow-md max-w-md mx-auto">
      <h4 className="text-xl font-semibold mb-2">Upcoming</h4>
      <p className="text-gray-700">
        {event.company} —{" "}
        {event.interviewDate
          ? new Date(event.interviewDate).toLocaleDateString()
          : new Date(event.deadline).toLocaleDateString()}
      </p>
    </div>
  );
}

export default Dashboard;

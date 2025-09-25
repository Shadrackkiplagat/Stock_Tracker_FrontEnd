import React, { useEffect, useState } from "react";
import axios from "axios";

const RecentActivity = () => {
  const [activities, setActivities] = useState([]);

  // ✅ Load initial activities on mount
  useEffect(() => {
    fetchActivities();
  }, []);

  const fetchActivities = async () => {
    try {
const res = await axios.get("http://localhost/phprest/activities.php");

      setActivities(res.data);
    } catch (err) {
      console.error("Error fetching activities:", err);
    }
  };

  // ✅ Add new activity instantly when issued/returned
  const addActivity = (activity) => {
    setActivities((prev) => [activity, ...prev]);
  };

  return (
    <div className="p-4 bg-white rounded-xl shadow-md">
      <h2 className="text-lg font-bold mb-3">Recent Activity</h2>
      {activities.length === 0 ? (
        <p className="text-gray-500">No activity yet.</p>
      ) : (
        <ul className="space-y-2">
          {activities.map((act) => (
            <li
              key={act.id}
              className="flex items-center space-x-3 p-2 border rounded-lg hover:bg-gray-50"
            >
              <img
                src={act.avatar || "https://placehold.co/40x40"}
                alt={act.name}
                className="w-10 h-10 rounded-full border"
              />
              <div>
                <p className="text-sm font-medium">
                  {act.name} – <span className="text-gray-700">{act.action}</span>
                </p>
                <p className="text-xs text-gray-500">
                  {new Date(act.time).toLocaleString()}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default RecentActivity;

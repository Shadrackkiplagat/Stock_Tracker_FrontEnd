import { useEffect, useState } from "react";
import axios from "axios";
import { formatDistanceToNow, format } from "date-fns";

export default function RecentActivity() {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const res = await axios.get("http://localhost/StockTracker/backend/activities.php");
        console.log("Activities API response:", res.data);

        if (Array.isArray(res.data)) {
          setActivities(res.data);
        } else {
          setActivities([]);
        }
      } catch (err) {
        console.error("Error fetching activities:", err);
        setActivities([]);
      }
    };

    fetchActivities();
  }, []);

  return (
    <div className="p-4 bg-white shadow rounded-lg">
      <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>

      {Array.isArray(activities) && activities.length > 0 ? (
        <ul className="space-y-4">
          {activities.map((act) => (
            <li
              key={act.id}
              className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg transition"
            >
              {/* Left side */}
              <div className="flex items-center gap-3">
                <img
                  src={act.avatar}
                  alt={act.student_name}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <p className="font-medium">
                    Issued to {act.student_name}
                  </p>
                  <p className="text-sm text-blue-500">{act.action}</p>
                </div>
              </div>

              {/* Right side */}
              <div className="text-sm text-gray-500 text-right">
                <p>{formatDistanceToNow(new Date(act.time), { addSuffix: true })}</p>
                <p className="text-xs">{format(new Date(act.time), "PPpp")}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No activity yet.</p>
      )}
    </div>
  );
}

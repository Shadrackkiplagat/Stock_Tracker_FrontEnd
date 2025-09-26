import React, { useEffect, useState } from 'react';
import { MdGroups, MdInventory2, MdReport } from 'react-icons/md';

const StatsCards = () => {
  const [stats, setStats] = useState([
    { label: 'Total Students', value: 0, icon: <MdGroups className="text-3xl opacity-50" /> },
    { label: 'Total Equipment', value: 0, icon: <MdInventory2 className="text-3xl opacity-50" /> },
    { label: 'Total Reports', value: 0, icon: <MdReport className="text-3xl opacity-50" /> }
  ]);

  const [counters, setCounters] = useState([0,0,0]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("http://localhost/StockTracker/backend/stats.php");
        const data = await res.json();

        let reportsBg = 'linear-gradient(to bottom right, #6DD5FA, #2980B9)'; // default

        if (data.overdueReports > 0) {
          reportsBg = 'linear-gradient(to bottom right, #e74c3c, #c0392b)'; // red
        } else if (data.issuedReports > 0) {
          reportsBg = 'linear-gradient(to bottom right, #27ae60, #2ecc71)'; // green
        } else if (data.returnedReports > 0) {
          reportsBg = 'linear-gradient(to bottom right, #95a5a6, #7f8c8d)'; // grey
        }

        setStats([
          { label: 'Total Students', value: data.totalStudents, icon: <MdGroups className="text-3xl opacity-50" /> },
          { label: 'Total Equipment', value: data.totalEquipment, icon: <MdInventory2 className="text-3xl opacity-50" /> },
          { label: 'Total Reports', value: data.totalReports, icon: <MdReport className="text-3xl opacity-50" />, bg: reportsBg }
        ]);
      } catch (err) {
        console.error('Failed to fetch stats:', err);
      }
    };
    fetchStats();
  }, []);

  // Animate counters
  useEffect(() => {
    const duration = 1500;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      setCounters(stats.map(stat => {
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        return Math.floor(stat.value * eased);
      }));

      if (elapsed < duration) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [stats]);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          style={{
            background: stat.bg || 'linear-gradient(to bottom right, #6DD5FA, #2980B9)',
          }}
          className={`relative rounded-2xl p-6 text-white shadow-lg shadow-blue-500/20 ${
            index === 2 ? 'col-span-2 sm:col-span-1' : ''
          }`}
        >
          <div className="flex items-center justify-between">
            <p className="text-base font-medium uppercase tracking-wider">{stat.label}</p>
            <div>{stat.icon}</div>
          </div>
          <div className="mt-4 text-4xl sm:text-6xl font-bold">{counters[index]}</div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;

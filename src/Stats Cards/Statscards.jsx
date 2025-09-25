import React from 'react';

const StatsCards = () => {
  const stats = [
    { label: 'Total Students', value: '120' },
    { label: 'Total Equipment', value: '350' },
    { label: 'Total Reports', value: '75' }
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
      {stats.map((stat, index) => (
        <div 
          key={index}
          className={`bg-primary/10 dark:bg-primary/20 p-4 rounded-lg ${
            index === 2 ? 'col-span-2 sm:col-span-1' : ''
          }`}
        >
          <p className="text-sm font-medium text-primary">{stat.label}</p>
          <p className="text-2xl font-bold text-background-dark dark:text-background-light">
            {stat.value}
          </p>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
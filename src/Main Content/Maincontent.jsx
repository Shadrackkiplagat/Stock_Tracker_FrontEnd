import React from 'react';
import StatsCards from '../Stats Cards/Statscards';
import QuickActions from '../QuickActions/Quickactions';
import RecentActivity from '../RecentActivity/RecentActivity';

const MainContent = () => {
  return (
    <main className="p-4">
      <h2 className="text-xl font-bold text-background-dark dark:text-background-light mb-4">
        Welcome back, Simon
      </h2>
      
      <StatsCards />
      <QuickActions />
      <RecentActivity />
    </main>
  );
};

export default MainContent;
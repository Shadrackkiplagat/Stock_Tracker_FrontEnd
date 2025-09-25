import React from "react";
import { Link } from "react-router-dom";

const QuickActions = () => {
  return (
    <>
      <h3 className="text-lg font-bold text-background-dark dark:text-background-light mb-3">
        Quick Actions
      </h3>
      <div className="flex gap-4 mb-6">
        <Link
          to="/issuance"
          className="flex-1 bg-primary text-black hover:bg-gray-200 hover:text-red text-white py-3 rounded-lg text-sm font-bold shadow-sm flex items-center justify-center"
          aria-label="Issue Equipment"
        >
          Issue Equipment
        </Link>
        <Link
          to="/reports"
          className="flex-1 bg-white text-black hover:bg-gray-200 hover:text-red  py-3 rounded-lg text-sm font-bold shadow-sm flex items-center justify-center"
          aria-label="Issue Equipment"
        >
          View Reports
        </Link>

      </div>
    </>
  );
};

export default QuickActions;

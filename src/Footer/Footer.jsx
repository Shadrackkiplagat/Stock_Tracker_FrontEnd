import React from "react";
import { Link } from "react-router-dom";

const Footer = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { name: "Home" },
    { name: "Students" },
    { name: "Equipment" },
    { name: "Reports" }
  ];

  return (
    <footer className="sticky bottom-0 bg-background-light dark:bg-background-dark border-t border-primary/20 dark:border-primary/30">
      <nav className="flex justify-around items-center px-4 py-2">
        {navItems.map((item) => (
          <button
            key={item.name}
            onClick={() => setActiveTab(item.name)}
            className={`flex flex-col items-center gap-1 ${
              activeTab === item.name
                ? "text-primary font-semibold"
                : "text-primary/70 dark:text-primary/60"
            }`}
          >
            {/* Simple icons (you can replace with your original <svg> if you want) */}
            <span className="text-lg">
              {item.name === "Home" && "🏠"}
              <Link to="/students">
                 {item.name === "Students" && "👨‍🎓"}
              </Link>
           <Link to="/equipments">
                 {item.name === "Equipment" && "📦"}
           </Link>
           <Link to="/reports">
              {item.name === "Reports" && "📊"}
            </Link>
            </span>
            <p className="text-xs">{item.name}</p>
          </button>
        ))}
      </nav>
    </footer>
  );
};

export default Footer;

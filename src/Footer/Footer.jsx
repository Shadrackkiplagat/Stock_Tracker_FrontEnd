import React from "react";
import { Link } from "react-router-dom";

const Footer = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { name: "Home", path: "/" },
    { name: "Students", path: "/students" },
    { name: "Equipment", path: "/equipments" },
    { name: "Reports", path: "/reports" }
  ];

  return (
    <footer className="sticky bottom-0 bg-background-light dark:bg-background-dark border-t border-primary/20 dark:border-primary/30">
      <nav className="flex justify-around items-center px-4 py-2">
        {navItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            onClick={() => setActiveTab(item.name)}
            className={`flex flex-col items-center gap-1 ${
              activeTab === item.name
                ? "text-primary font-semibold"
                : "text-primary/70 dark:text-primary/60"
            }`}
          >
            <span className="text-lg">
              {item.name === "Home" && "🏠"}
              {item.name === "Students" && "👨‍🎓"}
              {item.name === "Equipment" && "📦"}
              {item.name === "Reports" && "📊"}
            </span>
            <p className="text-xs">{item.name}</p>
          </Link>
        ))}
      </nav>
    </footer>
  );
};

export default Footer;

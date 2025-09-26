// import React from 'react';
// import Header from '../Header/Header';
// import MainContent from '../Main Content/Maincontent';
// import Footer from '../Footer/Footer';

// const Dashboard = () => {
//   return (
//     <div className="relative flex  h-screen w-full flex-col justify-between group/design-root">
//       <div className="flex-grow">
//         <Header />
//         <MainContent />
//       </div>
//       <Footer />
//     </div>
//   );
// };

// export default Dashboard;

import { useState } from "react";
import Header from "../Header/Header";
import MainContent from "../Main Content/Maincontent";
import Footer from "../Footer/Footer";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("Home"); // 👈 add state

  return (
    <div className="relative flex h-screen w-full flex-col justify-between">
      <div className="flex-grow">
        <Header />
        <MainContent activeTab={activeTab} /> 
        {/* you can use activeTab inside MainContent if needed */}
      </div>

      {/* pass props here 👇 */}
      <Footer activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default Dashboard;


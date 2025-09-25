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

import Header from "../Header/Header";
import MainContent from "../Main Content/Maincontent";
import Footer from "../Footer/Footer";

const Dashboard = () => {
  return (
    <div className="relative flex h-screen w-full flex-col justify-between">
      <div className="flex-grow">
        <Header />
        <MainContent />
      </div>
      <Footer />
    </div>
  );
};

export default Dashboard;

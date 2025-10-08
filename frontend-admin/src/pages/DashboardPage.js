import React from 'react';

const DashboardPage = () => {
  return (
    <div>
      <h1 className="page-title">Platform Overview</h1>
      <p>Welcome to the admin control panel. From here you can manage all users, products, and orders across the Vestido marketplace.</p>
      {/* You would fetch and display platform-wide stats here */}
    </div>
  );
};

export default DashboardPage;
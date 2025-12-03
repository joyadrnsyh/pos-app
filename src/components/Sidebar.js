import React from "react";

const Sidebar = () => {
  return (
    <div className="bg-gray-800 text-white w-64 min-h-screen p-4">
      <h2 className="text-2xl font-bold mb-6">POS System</h2>
      <ul>
        <li className="mb-3 hover:bg-gray-700 p-2 rounded-sm cursor-pointer">Dashboard</li>
        <li className="mb-3 hover:bg-gray-700 p-2 rounded-sm cursor-pointer">Products</li>
        <li className="mb-3 hover:bg-gray-700 p-2 rounded-sm cursor-pointer">Sales</li>
        <li className="mb-3 hover:bg-gray-700 p-2 rounded-sm cursor-pointer">Transactions</li>
      </ul>
    </div>
  );
};

export default Sidebar;

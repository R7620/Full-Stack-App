import React, { useState } from "react";
import AddEmployee from "./components/AddEmployee";
import EmployeeList from "./components/EmployeeList";

function App() {
  const [refreshList, setRefreshList] = useState(false);

  const triggerRefresh = () => setRefreshList(!refreshList);

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-10">
      <div className="text-center text-white mb-10">
        <h1 className="text-5xl font-bold mb-2">
          Employee Management System
        </h1>
        <p className="text-lg opacity-80">
          Manage your employees easily
        </p>
      </div>

      <AddEmployee onAdd={triggerRefresh} />
      <EmployeeList key={refreshList} />
    </div>
  );
}

export default App;
import React, { useEffect, useState } from "react";
import { getEmployees, deleteEmployee } from "../services/EmployeeService";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);

  const fetchEmployees = () => {
    getEmployees()
      .then((res) => setEmployees(res.data))
      .catch((err) => console.error("Error fetching employees", err));
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const removeEmployee = (id) => {
    deleteEmployee(id)
      .then(() => fetchEmployees())
      .catch((err) => console.error("Error deleting employee", err));
  };

  return (
    <div className="mt-10 max-w-5xl mx-auto bg-white rounded-2xl shadow-xl p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-700 text-center">
        Employee List
      </h2>

      {employees.length === 0 ? (
        <p className="text-center text-gray-500">No employees found</p>
      ) : (
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-indigo-500 text-white">
              <th className="p-3">ID</th>
              <th className="p-3">First Name</th>
              <th className="p-3">Last Name</th>
              <th className="p-3">Email</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp) => (
              <tr
                key={emp.id}
                className="text-center border-b hover:bg-gray-100 transition"
              >
                <td className="p-3">{emp.id}</td>
                <td className="p-3">{emp.firstName}</td>
                <td className="p-3">{emp.lastName}</td>
                <td className="p-3">{emp.email}</td>
                <td className="p-3">
                  <button
                    onClick={() => removeEmployee(emp.id)}
                    className="bg-red-500 text-white px-4 py-1 rounded-lg hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default EmployeeList;
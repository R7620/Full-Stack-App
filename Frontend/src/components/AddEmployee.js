import React, { useState } from "react";
import { createEmployee } from "../services/EmployeeService";
import { motion } from "framer-motion";

function AddEmployee({ onAdd }) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  const saveEmployee = (e) => {
    e.preventDefault();

    createEmployee({ firstName, lastName, email })
      .then(() => {
        setFirstName("");
        setLastName("");
        setEmail("");
        onAdd();
      })
      .catch((error) => {
        console.error("Failed to add employee", error);
      });
  };

  return (
    <div className="flex justify-center items-center mt-10">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white/70 backdrop-blur-lg shadow-2xl rounded-2xl p-8 w-full max-w-xl"
      >
        <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Add Employee
        </h2>

        <form onSubmit={saveEmployee} className="space-y-4">

          <input
            type="text"
            placeholder="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
            required
          />

          <input
            type="text"
            placeholder="Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
            required
          />

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold py-3 rounded-lg shadow-lg hover:shadow-xl transition"
          >
            Save Employee
          </motion.button>

        </form>
      </motion.div>
    </div>
  );
}

export default AddEmployee;
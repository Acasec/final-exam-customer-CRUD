"use client";

import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import { useEffect, useState } from "react";

export default function CustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ name: "", dob: "", memberNumber: "", interests: "" });
  const [editingId, setEditingId] = useState(null);

  // Fetch customers
  const fetchCustomers = async () => {
    const res = await fetch("/api/customers");
    const data = await res.json();
    setCustomers(data);
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await fetch(`/api/customers/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } else {
      await fetch("/api/customers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }
    setForm({ name: "", dob: "", memberNumber: "", interests: "" });
    setEditingId(null);
    fetchCustomers();
  };

  const handleDelete = async (id) => {
    await fetch(`/api/customers/${id}`, { method: "DELETE" });
    fetchCustomers();
  };

  const handleEdit = (cust) => {
    setForm({
      name: cust.name,
      dob: cust.dob?.split("T")[0] || "",
      memberNumber: cust.memberNumber,
      interests: cust.interests,
    });
    setEditingId(cust._id);
  };

  return (
    <main>
      <Box component="section" className="border border-gray-800 m-5 p-5">
        <h1 className="text-3xl text-violet-950 mb-4">Customer Management</h1>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3 mb-6">
          <TextField
            fullWidth
            name="name"
            label="Name"
            value={form.name}
            onChange={handleChange}
          />
          <TextField
            fullWidth
            type="date"
            name="dob"
            label="Date of Birth"
            InputLabelProps={{ shrink: true }}
            value={form.dob}
            onChange={handleChange}
          />
          <TextField
            fullWidth
            name="memberNumber"
            label="Member Number"
            type="number"
            value={form.memberNumber}
            onChange={handleChange}
          />
          <TextField
            fullWidth
            name="interests"
            label="Interests"
            value={form.interests}
            onChange={handleChange}
          />
          <Button variant="contained" type="submit">
            {editingId ? "Update Customer" : "Add Customer"}
          </Button>
        </form>

        {/* List */}
        <ul>
          {customers.map((cust) => (
            <li key={cust._id} className="flex justify-between items-center border-b py-2">
              <div>
                <strong>{cust.name}</strong> ({cust.memberNumber}) - {cust.interests}
              </div>
              <div className="space-x-2">
                <Button variant="outlined" size="small" onClick={() => handleEdit(cust)}>
                  Edit
                </Button>
                <Button
                  variant="contained"
                  color="error"
                  size="small"
                  onClick={() => handleDelete(cust._id)}
                >
                  Delete
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </Box>
    </main>
  );
}
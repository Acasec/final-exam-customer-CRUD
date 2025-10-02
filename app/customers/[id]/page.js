"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function CustomerDetailPage() {
  const { id } = useParams(); // grab customer id from URL
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    async function fetchCustomer() {
      const res = await fetch(`/api/customers/${id}`);
      if (res.ok) {
        const data = await res.json();
        setCustomer(data);
      }
    }
    if (id) fetchCustomer();
  }, [id]);

  if (!customer) return <p className="m-5">Loading...</p>;

  return (
    <main className="m-5 p-5 border rounded shadow bg-white">
      <h1 className="text-2xl font-bold mb-4">Customer Detail</h1>
      <p><strong>Name:</strong> {customer.name}</p>
      <p><strong>Date of Birth:</strong> {new Date(customer.dob).toLocaleDateString()}</p>
      <p><strong>Member Number:</strong> {customer.memberNumber}</p>
      <p><strong>Interests:</strong> {customer.interests}</p>
    </main>
  );
}

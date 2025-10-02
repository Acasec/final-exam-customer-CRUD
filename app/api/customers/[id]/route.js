import dbConnect from "@/lib/db";
import Customer from "@/models/Customer";
import { NextResponse } from "next/server";

// Get single customer (GET /api/customers/:id)
export async function GET(req, { params }) {
  await dbConnect();
  const customer = await Customer.findById(params.id);
  return NextResponse.json(customer);
}

// Update customer (PUT /api/customers/:id)
export async function PUT(req, { params }) {
  await dbConnect();
  const body = await req.json();
  const customer = await Customer.findByIdAndUpdate(params.id, body, { new: true });
  return NextResponse.json(customer);
}

// Delete customer (DELETE /api/customers/:id)
export async function DELETE(req, { params }) {
  await dbConnect();
  await Customer.findByIdAndDelete(params.id);
  return NextResponse.json({ message: "Deleted successfully" });
}

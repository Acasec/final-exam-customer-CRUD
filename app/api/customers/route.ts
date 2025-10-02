import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Customer from "@/models/Customer";

// GET /api/customers → list all customers
export async function GET() {
  await dbConnect();
  const customers = await Customer.find({});
  return NextResponse.json(customers);
}

// POST /api/customers → create new customer
export async function POST(req: Request) {
  await dbConnect();
  const body = await req.json();
  const { name, dateOfBirth, memberNumber, interests } = body;

  const customer = await Customer.create({
    name,
    dateOfBirth,
    memberNumber,
    interests,
  });

  return NextResponse.json(customer, { status: 201 });
}

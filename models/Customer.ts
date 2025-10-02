import mongoose, { Schema, model, models } from "mongoose";

const CustomerSchema = new Schema({
  name: { type: String, required: true },
  dateOfBirth: { type: Date, required: true },
  memberNumber: { type: Number, required: true, unique: true },
  interests: { type: String },
});

const Customer = models.Customer || model("Customer", CustomerSchema);
export default Customer;

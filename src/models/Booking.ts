import mongoose, { Schema } from "mongoose";

const BookingSchema = new Schema({
  bookingId: String,
  searchId: String,

  traveller: {
    name: String,
    email: String,
    phone: String,
    dob: Date,
    gender: String,
    passport: String,
  },

  lockedPrice: Number,
  flight: Object,

}, { timestamps: true });

export default mongoose.models.Booking ||
  mongoose.model("Booking", BookingSchema);

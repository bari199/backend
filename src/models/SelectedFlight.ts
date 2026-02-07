import mongoose, { Schema } from "mongoose";

const SelectedFlightSchema = new Schema({
  searchId: String,
  flightKey: String,
  fareId: String,
  fullFlightJson: Object,
  selectedFare: Object
},{ timestamps:true });

export default mongoose.models.SelectedFlight ||
 mongoose.model("SelectedFlight", SelectedFlightSchema);

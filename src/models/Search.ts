import mongoose, { Schema } from "mongoose";

const SearchSchema = new Schema({
  searchId: String,
  payload: Object
},{ timestamps:true });

export default mongoose.models.Search ||
  mongoose.model("Search", SearchSchema);

import mongoose from "mongoose";

const roommateSchema = new mongoose.Schema({
  name: String,
  age: Number,
  location: String,
  withFlat: String,
  preferences: String,
  whatsapp: String,
  photo: String, // Base64 image string
});

export default mongoose.model("Roommate", roommateSchema);

import mongoose from "mongoose";

const listingSchema = new mongoose.Schema({
  title: String,
  description: String,
  location: String,
  price: Number,
  image: String,
  owner: String, // User name or ID
  favourites: { type: Boolean, default: false },
});

export default mongoose.model("Listing", listingSchema);

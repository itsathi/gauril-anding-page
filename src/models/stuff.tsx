// models/stuff.ts
import mongoose, { Schema } from "mongoose";

// The schema is named 'stuffSchema'
const stuffSchema = new Schema({
  spotify: String,
  applemusic: String,
  itunes: String,
  bandcamp: String,
  youtube: String,
});

// The model is named 'stuff'
export const stuff = mongoose.models.stuff || mongoose.model("stuff", stuffSchema);
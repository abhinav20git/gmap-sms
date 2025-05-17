import mongoose, { Schema, models, model } from "mongoose";

const BookSchema = new Schema({
  
  id: {
    type: String,
    required: true,
    unique: true,
  },
  title: {
    type: String,
    required: true,
  },
  grade: String,
  cover: String,
  description: String,
  category: {
    type: String,
    required: true,
  },
  price:String,
});

export default mongoose.models.Book || mongoose.model("Book", BookSchema);
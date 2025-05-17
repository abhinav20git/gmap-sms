import mongoose from "mongoose";

let isConnected = false;

const dbConnect = async () => {
  try{
    if (isConnected) return;

  const uri = process.env.DATABASE_URL; // Make sure it's defined in your .env.local

  if (!uri) throw new Error("MONGODB_URI is not defined");

  await mongoose.connect(uri, {
    dbName: "sms-next", // Optional
  });
  // console.log("Mongo connected")
  isConnected = true;
  // console.log("Mongo connected2")
  }catch(error){
    console.log(error)
    throw new Error("error in conneting db")
  }
};

export default dbConnect;

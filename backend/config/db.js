import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose
    .connect(
      "mongodb+srv://medicare_db_user:medicare_db_user1234@cluster0.mjrejxc.mongodb.net/MediCare",
    )
    .then(() => {
      console.log("DB CONNECTED");
    });
};

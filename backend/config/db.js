import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(
       'mongodb+srv://jyotikale1234:revankale1234@cluster0.vawke4x.mongodb.net/food-del'
    );
    console.log("DB connected");
  } catch (error) {
    console.log(error);
  }
};
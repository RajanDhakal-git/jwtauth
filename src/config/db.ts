import mongoose from "mongoose"

export const dbConnect = async () => {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/e-commerce",)
}
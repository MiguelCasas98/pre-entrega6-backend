import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://preentrega:Falumiga98@ecommerce-cluster.k6c24ww.mongodb.net/serviceManager?retryWrites=true&w=majority&appName=ecommerce-cluster"
    );
    console.log("Conectado a Atlas");
  } catch (error) {
    console.error("Error conectando a Atlas:", error);
    process.exit(1);
  }
};
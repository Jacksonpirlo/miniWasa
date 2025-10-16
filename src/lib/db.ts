import mongoose from "mongoose";
import dotenv from 'dotenv'

dotenv.config()

let isConnected = false;

export const connectDB = async () => {
  if (isConnected) {
    console.log("Already connected to MongoDB");
    return;
  }

  try {
    // Intentar múltiples variables de entorno para compatibilidad
    const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI;
    
    if (!mongoUri) {
      throw new Error("MONGO_URI o MONGODB_URI no está definido en las variables de entorno.");
    }
    
    await mongoose.connect(mongoUri);
    isConnected = true;
    console.log("Conectado a MongoDB correctamente");
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error("Error al conectar con MongoDB:", error.message);
      throw error;
    } else {
      console.error("Error al conectar con MongoDB:", error);
      throw new Error("Error al conectar con MongoDB");
    }
  }
};

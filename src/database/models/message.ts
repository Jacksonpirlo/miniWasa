import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  // sender: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  content: { type: String, required: true },
  createdAt: { type: Date, default: Date.now || null }, 
});

const Message = mongoose.models.Message || mongoose.model("Message", messageSchema);

export { Message };


// const User = mongoose.models.User || mongoose.model("User", messageSchema);

// export { User };

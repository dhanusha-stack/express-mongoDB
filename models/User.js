import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  userName: { type: String, requird: true },
  password: { type: String, required: true },
  role: { type: String, required: true },
});

export default mongoose.model("User", userSchema);

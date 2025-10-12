import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    // IMPORTANT: keep select:false, and explicitly select it when logging in
    password: { type: String, required: true, minlength: 6, select: false },
    userType: {
      type: String,
      enum: ["user", "seller", "admin"],
      default: "user",
      select: true
    },
    profilePicture: { type: String },
    paymentVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Hash on create/update when modified
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Instance method for comparing passwords
userSchema.methods.comparePassword = async function (candidate) {
  // this.password must be loaded with select("+password")
  return bcrypt.compare(candidate, this.password);
};

const User = mongoose.model("User", userSchema);
export default User;

import mongoose from 'mongoose';
const UserSchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: false },
    email: { type: String, required: true },
    password: { type: String, required: true },
    role: { type: String, default: "user" },
    CurrentOtp: { type: String, required: false, },
    otpExpiresAt: { type: Date, required: false }
});
export const User = mongoose.model("User", UserSchema);
//# sourceMappingURL=User.js.map
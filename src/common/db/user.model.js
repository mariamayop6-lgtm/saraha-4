import { model, Schema } from "mongoose";

const schema = new Schema(
  {
    username: { type: String, required: true, minlength: 2, maxlength: 20, trim: true },
    email: { type: String, required: true, unique: true },
    password: {
      type: String,
      required: function () {
        return this.provider === "local";
      },
    },
    provider: { type: String, enum: ["local", "google", "facebook"], default: "local" },
    isVerified: { type: Boolean, default: false },
    isDeleted: { type: Boolean, default: false },
    profilepicpath: { type: String, required: false },
  },
  {
    timestamps: true,
  }
);

export const User = model("User", schema);
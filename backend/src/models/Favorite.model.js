import mongoose from "mongoose";

const favoriteSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    toolId: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

favoriteSchema.index({ userId: 1, toolId: 1 }, { unique: true });

export const FavoriteModel =
  mongoose.models.Favorite || mongoose.model("Favorite", favoriteSchema);

import mongoose from "mongoose";

const snippetSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "", trim: true },
    code: { type: String, required: true },
    language: { type: String, default: "plaintext", trim: true },
    tags: [{ type: String, trim: true }],
    isPublic: { type: Boolean, default: false },
    shareToken: { type: String, unique: true, sparse: true },
  },
  { timestamps: true }
);

export const SnippetModel =
  mongoose.models.Snippet || mongoose.model("Snippet", snippetSchema);

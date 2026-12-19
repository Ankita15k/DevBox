import { ToolRunner } from "../shared/ToolRunner.jsx";

export function Base64EncoderTool() {
  return (
    <ToolRunner
      defaultInput="Supercharge your development workflow!"
      primaryLabel="Encode Base64"
      secondaryLabel="Decode Base64"
      onRun={(input, mode) => (mode === "secondary" ? atob(input) : btoa(input))}
    />
  );
}

export const base64EncoderTool = {
  id: "base64-encoder",
  name: "Base64 Encoder",
  description: "Encode plain text to Base64 or decode Base64 strings.",
  category: "Encoding",
  tags: ["base64", "encode", "decode", "text"],
  path: "/tools/base64-encoder",
  icon: "layers",
  component: Base64EncoderTool,
  isPublic: true,
  status: "active",
  accentColor: "text-orange-600 bg-orange-50 dark:bg-orange-950/60 dark:text-orange-400",
};

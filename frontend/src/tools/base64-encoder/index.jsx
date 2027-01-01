import { ToolRunner } from "../shared/ToolRunner.jsx";

function encodeUtf8Base64(text) {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary);
}

function decodeUtf8Base64(base64) {
  const binary = atob(base64.trim());
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function Base64EncoderTool() {
  return (
    <ToolRunner
      defaultInput="Supercharge your development workflow!"
      primaryLabel="Encode Base64"
      secondaryLabel="Decode Base64"
      onRun={(input, mode) =>
        mode === "secondary" ? decodeUtf8Base64(input) : encodeUtf8Base64(input)
      }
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

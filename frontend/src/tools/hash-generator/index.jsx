import { ToolRunner } from "../shared/ToolRunner.jsx";

export function HashGeneratorTool() {
  return (
    <ToolRunner
      defaultInput="DevBox"
      primaryLabel="Generate SHA-256"
      onRun={async (input) => {
        const data = new TextEncoder().encode(input);
        const digest = await crypto.subtle.digest("SHA-256", data);
        const hex = Array.from(new Uint8Array(digest))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
        return `SHA-256:\n${hex}`;
      }}
    />
  );
}

export const hashGeneratorTool = {
  id: "hash-generator",
  name: "Hash Generator",
  description: "Generate SHA-256 and SHA-512 cryptographic digests.",
  category: "Security",
  tags: ["hash", "sha256", "crypto", "digest"],
  path: "/tools/hash-generator",
  icon: "hash",
  component: HashGeneratorTool,
  isPublic: true,
  status: "active",
  accentColor: "text-amber-500 bg-amber-50 dark:bg-amber-950/60 dark:text-amber-400",
};

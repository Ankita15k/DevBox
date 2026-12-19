import { ToolRunner } from "../shared/ToolRunner.jsx";

export function UuidGeneratorTool() {
  return (
    <ToolRunner
      showInput={false}
      primaryLabel="Generate 5 UUIDs"
      onRun={() => Array.from({ length: 5 }, () => crypto.randomUUID()).join("\n")}
    />
  );
}

export const uuidGeneratorTool = {
  id: "uuid-generator",
  name: "UUID Generator",
  description: "Generate cryptographically random v4 UUID identifiers.",
  category: "Generators",
  tags: ["uuid", "guid", "id", "generator"],
  path: "/tools/uuid-generator",
  icon: "fingerprint",
  component: UuidGeneratorTool,
  isPublic: true,
  status: "active",
  accentColor: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-400",
};

import { ToolRunner } from "../shared/ToolRunner.jsx";

function decodeBase64Url(segment) {
  const base64 = segment.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=");
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

export function JwtDecoderTool() {
  return (
    <ToolRunner
      defaultInput="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkRldkJveCBVc2VyIiwicm9sZSI6ImNvbnRyaWJ1dG9yIn0.signature"
      primaryLabel="Decode JWT"
      onRun={(input) => {
        const parts = input.trim().split(".");
        if (parts.length < 2) throw new Error("Invalid JWT format");
        return JSON.stringify(
          { header: decodeBase64Url(parts[0]), payload: decodeBase64Url(parts[1]) },
          null,
          2
        );
      }}
    />
  );
}

export const jwtDecoderTool = {
  id: "jwt-decoder",
  name: "JWT Decoder",
  description: "Decode JSON Web Token headers and payloads safely.",
  category: "Security",
  tags: ["jwt", "auth", "token", "decode"],
  path: "/tools/jwt-decoder",
  icon: "shield",
  component: JwtDecoderTool,
  isPublic: true,
  status: "active",
  accentColor: "text-sky-600 bg-sky-50 dark:bg-sky-950/60 dark:text-sky-400",
};

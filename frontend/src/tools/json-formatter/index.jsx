import { ToolRunner } from "../shared/ToolRunner.jsx";

export function JsonFormatterTool() {
  return (
    <ToolRunner
      defaultInput='{"name":"DevBox","modular":true,"tools":["json","regex","jwt"]}'
      primaryLabel="Format JSON"
      secondaryLabel="Minify JSON"
      onRun={(input, mode) => {
        const parsed = JSON.parse(input);
        return mode === "secondary"
          ? JSON.stringify(parsed)
          : JSON.stringify(parsed, null, 2);
      }}
    />
  );
}

export const jsonFormatterTool = {
  id: "json-formatter",
  name: "JSON Formatter",
  description: "Format, validate, and minify JSON payloads instantly.",
  category: "Formatting",
  tags: ["json", "formatter", "validator", "minify"],
  path: "/tools/json-formatter",
  icon: "braces",
  component: JsonFormatterTool,
  isPublic: true,
  status: "active",
  accentColor: "text-blue-600 bg-blue-50 dark:bg-blue-950/60 dark:text-blue-400",
};

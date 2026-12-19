import { ToolRunner } from "../shared/ToolRunner.jsx";

export function CssShadowGeneratorTool() {
  return (
    <ToolRunner
      showInput={false}
      primaryLabel="Generate CSS Shadow"
      onRun={() => "box-shadow: 0 12px 32px -8px rgba(79, 70, 229, 0.28);"}
    />
  );
}

export const cssShadowGeneratorTool = {
  id: "css-shadow-generator",
  name: "CSS Shadow Generator",
  description: "Visually craft CSS box-shadow properties and copy rules.",
  category: "Design",
  tags: ["css", "shadow", "box-shadow", "ui"],
  path: "/tools/css-shadow-generator",
  icon: "droplet",
  component: CssShadowGeneratorTool,
  isPublic: true,
  status: "active",
  accentColor: "text-violet-600 bg-violet-50 dark:bg-violet-950/60 dark:text-violet-400",
};

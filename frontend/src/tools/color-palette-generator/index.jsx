import { ToolRunner } from "../shared/ToolRunner.jsx";

export function ColorPaletteGeneratorTool() {
  return (
    <ToolRunner
      showInput={false}
      primaryLabel="Generate Palette"
      onRun={() =>
        Array.from({ length: 5 }, () =>
          `#${Math.floor(Math.random() * 0xffffff)
            .toString(16)
            .padStart(6, "0")}`
        ).join("\n")
      }
    />
  );
}

export const colorPaletteGeneratorTool = {
  id: "color-palette-generator",
  name: "Color Palette Generator",
  description: "Generate harmonious color palettes and copy HEX codes.",
  category: "Design",
  tags: ["color", "palette", "hex", "css"],
  path: "/tools/color-palette-generator",
  icon: "palette",
  component: ColorPaletteGeneratorTool,
  isPublic: true,
  status: "active",
  accentColor: "text-amber-600 bg-amber-50 dark:bg-amber-950/60 dark:text-amber-400",
};

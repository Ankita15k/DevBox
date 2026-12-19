import { ToolRunner } from "../shared/ToolRunner.jsx";

export function MarkdownPreviewerTool() {
  return (
    <ToolRunner
      defaultInput={"# DevBox\n\n- Fast\n- Modular\n- **Open Source**"}
      primaryLabel="Convert to HTML"
      onRun={(input) =>
        input
          .replace(/^# (.*)$/gm, "<h1>$1</h1>")
          .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
          .replace(/^- (.*)$/gm, "<li>$1</li>")
      }
    />
  );
}

export const markdownPreviewerTool = {
  id: "markdown-previewer",
  name: "Markdown Previewer",
  description: "Write Markdown and preview formatted HTML output.",
  category: "Text",
  tags: ["markdown", "preview", "docs", "editor"],
  path: "/tools/markdown-previewer",
  icon: "markdown",
  component: MarkdownPreviewerTool,
  isPublic: true,
  status: "active",
  accentColor: "text-slate-700 bg-slate-100 dark:bg-slate-800 dark:text-slate-200",
};

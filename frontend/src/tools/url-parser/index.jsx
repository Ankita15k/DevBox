import { ToolRunner } from "../shared/ToolRunner.jsx";

export function UrlParserTool() {
  return (
    <ToolRunner
      defaultInput="https://devbox.dev/tools/url-parser?theme=dark&tab=query"
      primaryLabel="Parse URL"
      onRun={(input) => {
        const u = new URL(input);
        return JSON.stringify(
          {
            protocol: u.protocol,
            host: u.host,
            pathname: u.pathname,
            searchParams: Object.fromEntries(u.searchParams.entries()),
          },
          null,
          2
        );
      }}
    />
  );
}

export const urlParserTool = {
  id: "url-parser",
  name: "URL Parser",
  description: "Parse URL protocol, host, path, and query parameters.",
  category: "Web",
  tags: ["url", "parser", "query", "http"],
  path: "/tools/url-parser",
  icon: "link",
  component: UrlParserTool,
  isPublic: true,
  status: "active",
  accentColor: "text-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 dark:text-indigo-400",
};

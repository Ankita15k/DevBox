import { jsonFormatterTool } from "./json-formatter/index.jsx";
import { regexTesterTool } from "./regex-tester/index.jsx";
import { jwtDecoderTool } from "./jwt-decoder/index.jsx";
import { markdownPreviewerTool } from "./markdown-previewer/index.jsx";
import { colorPaletteGeneratorTool } from "./color-palette-generator/index.jsx";
import { base64EncoderTool } from "./base64-encoder/index.jsx";
import { uuidGeneratorTool } from "./uuid-generator/index.jsx";
import { cssShadowGeneratorTool } from "./css-shadow-generator/index.jsx";
import { urlParserTool } from "./url-parser/index.jsx";
import { hashGeneratorTool } from "./hash-generator/index.jsx";
import { rot13EncoderDecoderTool } from "./rot13-encoder-decoder/index.jsx";
import { PLANNED_TOOLS } from "./plannedCatalog.js";

export const IMPLEMENTED_TOOLS = [
  jsonFormatterTool,
  regexTesterTool,
  jwtDecoderTool,
  markdownPreviewerTool,
  colorPaletteGeneratorTool,
  base64EncoderTool,
  uuidGeneratorTool,
  cssShadowGeneratorTool,
  urlParserTool,
  hashGeneratorTool,
  rot13EncoderDecoderTool,
].map((tool) => ({ ...tool, isImplemented: true }));

export const TOOL_REGISTRY = [...IMPLEMENTED_TOOLS, ...PLANNED_TOOLS];

export function getToolById(toolId) {
  return IMPLEMENTED_TOOLS.find((tool) => tool.id === toolId) ?? null;
}

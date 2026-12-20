import { ToolRunner } from "../shared/ToolRunner.jsx";
import { rot13 } from "./rot13.js";

export function Rot13EncoderDecoderTool() {
  return (
    <ToolRunner
      defaultInput="Hello, DevBox!"
      primaryLabel="Encode / Decode"
      onRun={(input) => rot13(input)}
    />
  );
}

export const rot13EncoderDecoderTool = {
  id: "rot13-encoder-decoder",
  name: "ROT13 Encoder/Decoder",
  description: "Encode or decode text with the ROT13 letter substitution cipher.",
  category: "Encoding",
  tags: ["rot13", "encode", "decode", "cipher"],
  path: "/tools/rot13-encoder-decoder",
  icon: "layers",
  component: Rot13EncoderDecoderTool,
  isPublic: true,
  status: "active",
  accentColor: "text-sky-600 bg-sky-50 dark:bg-sky-950/60 dark:text-sky-400",
};

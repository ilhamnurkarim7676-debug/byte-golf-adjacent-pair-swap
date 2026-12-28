import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputName = readdirSync(inputDir).find((name) => name.endsWith(".in"));
const input = readFileSync(`${inputDir}/${inputName}`);
const outputName = inputName.replace(/\.in$/, ".out");

const text = input.toString("utf8");
const lines = text.split("\n");
if (lines[lines.length - 1] === "") lines.pop();

const swappedLines = lines.map((line) =>
  line.replace(/([\s\S])([\s\S])/gu, "$2$1"),
);

writeFileSync(`${outputDir}/${outputName}`, swappedLines.join("\n") + "\n");

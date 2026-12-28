const fs = require("node:fs");
const { MAKEFUN_INPUT_DIR: inputDir = "/input", MAKEFUN_OUTPUT_DIR: outputDir = "/output" } = process.env;
const fileName = fs.readdirSync(inputDir)[0];
const lines = fs.readFileSync(inputDir + "/" + fileName, "utf8").split("\n");
lines.pop();
const output = lines.map((line) => line.replace(/([\s\S])([\s\S])/gu, "$2$1")).join("\n") + "\n";
fs.writeFileSync(outputDir + "/" + fileName.replace(".in", ".out"), output);

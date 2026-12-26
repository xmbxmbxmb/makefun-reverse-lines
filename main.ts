import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const inputName = readdirSync("/input")[0];
const inputText = readFileSync(`/input/${inputName}`, "utf8");
const lines = inputText.split("\n");
if (lines.at(-1) === "") {
  lines.pop();
}
let outputText = "";
if (inputText.length > 0) {
  const reversedLines = lines.map((line) => [...line].reverse().join(""));
  outputText = reversedLines.join("\n") + "\n";
}
const outputName = inputName.replace(/\.in$/, ".out");
writeFileSync(`/output/${outputName}`, outputText);

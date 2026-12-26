import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const inputName = readdirSync("/input")[0];
const inputText = readFileSync(`/input/${inputName}`, "utf8");
const lines = inputText.split("\n");
if (lines.at(-1) === "") lines.pop();
writeFileSync(`/output/${inputName.replace(/\.in$/, ".out")}`, lines.map(line => [...line].reverse().join("") + "\n").join(""));

import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputName = readdirSync("/input")[0];
const inputText = readFileSync("/input/" + inputName, "utf8");
const outputText = inputText.replace(/([^\n])([^\n])/gu, "$2$1");
writeFileSync("/output/" + inputName.replace(".in", ".out"), outputText);

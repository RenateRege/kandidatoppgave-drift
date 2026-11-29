const fs = require("fs");
const filePath = process.argv[2] || "./logs/access.log";
const content = fs.readFileSync(filePath, "utf8");
const lines = content.trimEnd().split(/\r?\n/);

console.log("Total lines:" , lines.length);
const fs = require("fs");

const filePath = process.argv[2] || "./logs/access.log";
const content = fs.readFileSync(filePath, "utf8");
const lines = content.trimEnd().split(/\r?\n/);

// Log patterns
const timePattern = /:(\d{2}):\d{2}:\d{2} /;
const requestPattern = /"([A-Z]+) (\S+) HTTP\/[\d.]+"/;
const statusPattern = /HTTP\/[\d.]+" ([1-5]\d{2}) /;
const responseTimePattern = /rt=(\d+(\.\d+)?)$/;

let validRequests = 0;
let invalidLines = 0;

const hourlyErrors = {};

for (let i = 0; i < 24; i++) {
    const hour = String(i).padStart(2, "0");

    hourlyErrors[hour] = {
        clientErrors: 0,
        serverErrors: 0
    };
}

for (const line of lines) {
    const time = line.match(timePattern);
    const request = line.match(requestPattern);
    const status = line.match(statusPattern);
    const responseTime = line.match(responseTimePattern);

    if (!time || !request || !status || !responseTime) {
        invalidLines++;
        continue;
    }

    validRequests++;

    const hour = time[1];
    const statusCode = Number(status[1]);

    if (statusCode >= 400 && statusCode < 500) {
        hourlyErrors[hour].clientErrors++;
    }

    if (statusCode >= 500 && statusCode < 600) {
        hourlyErrors[hour].serverErrors++;
    }
}

console.log("Total lines:", lines.length);
console.log("Total requests:", validRequests);
console.log("Unreadable lines:", invalidLines);
console.log("\nHourly errors:");
console.table(
    Object.keys(hourlyErrors).sort().map(hour => ({
        hour: hour,
        clientErrors: hourlyErrors[hour].clientErrors,
        serverErrors: hourlyErrors[hour].serverErrors
    }))
);   


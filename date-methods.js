let date = new Date();
let date2 = new Date(2026, 3, 12);

console.log("Current date and time:", date);
console.log("Specific date (April 12, 2026):", date2);
console.log("Date string:", date.toDateString());
console.log("Locale string:", date.toLocaleString());
console.log("Locale string in US format:", date.toLocaleString('en-US'));
console.log("Locale string in UK format:", date.toLocaleString('en-GB'));


console.log("Year:", date.getFullYear());
console.log("Month (0-11):", date.getMonth());
console.log("Date (1-31):", date.getDate());
console.log("Day of the week (0-6):", date.getDay());
console.log("Hours (0-23):", date.getHours());
console.log("Minutes (0-59):", date.getMinutes());
console.log("Seconds (0-59):", date.getSeconds());
console.log("Milliseconds (0-999):", date.getMilliseconds());



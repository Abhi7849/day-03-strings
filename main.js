// Day 3 — Strings in JavaScript
// A tiny text toolkit: give it any sentence and it cleans, counts
// and transforms the text for you. No packages needed.

// Turn "hello world" into "Hello World"
function toTitleCase(text) {
  return text
    .toLowerCase()
    .split(" ")
    .filter((word) => word.length > 0)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}

// Turn "My First Blog Post!" into "my-first-blog-post" (a URL slug)
function toSlug(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "") // remove punctuation
    .replace(/\s+/g, "-"); // spaces become hyphens
}

// A palindrome reads the same forwards and backwards, e.g. "madam"
function isPalindrome(text) {
  const clean = text.toLowerCase().replace(/[^a-z0-9]/g, "");
  const reversed = clean.split("").reverse().join("");
  return clean.length > 0 && clean === reversed;
}

function analyse(text) {
  const trimmed = text.trim();
  const words = trimmed.split(/\s+/).filter((word) => word.length > 0);

  console.log(`Original      : ${text}`);
  console.log(`Trimmed       : ${trimmed}`);
  console.log(`UPPERCASE     : ${trimmed.toUpperCase()}`);
  console.log(`lowercase     : ${trimmed.toLowerCase()}`);
  console.log(`Title Case    : ${toTitleCase(trimmed)}`);
  console.log(`Reversed      : ${trimmed.split("").reverse().join("")}`);
  console.log(`URL slug      : ${toSlug(trimmed)}`);
  console.log(`Characters    : ${trimmed.length}`);
  console.log(`Words         : ${words.length}`);
  console.log(`First word    : ${words[0] || "(none)"}`);
  console.log(`Last word     : ${words[words.length - 1] || "(none)"}`);
  console.log(`Palindrome?   : ${isPalindrome(trimmed) ? "Yes" : "No"}`);
}

// Take the text from the command line: node main.js "your text here"
const input = process.argv.slice(2).join(" ");

if (!input) {
  console.log("Please give some text, for example:");
  console.log('  node main.js "hello world"');
  console.log("\nRunning with a demo sentence instead:\n");
  analyse("  JavaScript strings are fun  ");
} else {
  analyse(input);
}

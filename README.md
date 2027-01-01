# 🔤 Day 03 — Strings in JavaScript

![Day](https://img.shields.io/badge/Day-03%20of%2060-blue)
![Language](https://img.shields.io/badge/Language-JavaScript-yellow)
![Level](https://img.shields.io/badge/Level-Beginner-green)
![Licence](https://img.shields.io/badge/Licence-MIT-lightgrey)

A tiny **text toolkit** for anyone who works with words: paste in any sentence and it cleans it, changes its case, counts words and characters, makes a URL-friendly slug, and checks if it is a palindrome.

Useful for students learning strings, bloggers who need URL slugs, and anyone who wants a quick word counter in the terminal.

## ✨ Features

- Trim extra spaces from the start and end
- Convert to UPPERCASE, lowercase and Title Case
- Reverse the text
- Make a URL slug, e.g. `My First Post!` → `my-first-post`
- Count characters and words, and show the first and last word
- Check whether the text is a palindrome (like `madam`)
- Friendly demo output if you forget to give any text

## ▶️ How to run

You need [Node.js](https://nodejs.org) installed. No packages to install.

```bash
git clone https://github.com/Abhi7849/day-03-strings.git
cd day-03-strings
node main.js "hello world"
```

Try your own text:

```bash
node main.js "My First Blog Post!"
node main.js "Madam"
```

## 📺 Sample output

```text
$ node main.js "hello world"
Original      : hello world
Trimmed       : hello world
UPPERCASE     : HELLO WORLD
lowercase     : hello world
Title Case    : Hello World
Reversed      : dlrow olleh
URL slug      : hello-world
Characters    : 11
Words         : 2
First word    : hello
Last word     : world
Palindrome?   : No
```

## 🧠 What the code does

`main.js` reads your text from the command line (`process.argv`) and uses built-in string methods — `trim()`, `toUpperCase()`, `toLowerCase()`, `split()`, `replace()` and `join()` — plus three small helper functions: `toTitleCase()`, `toSlug()` and `isPalindrome()`.

**What you will learn:** creating and cleaning strings, changing case, splitting text into words, joining arrays back into text, simple regular expressions, and writing small reusable functions.

## 🏋️ Practice exercise

Add a `countVowels(text)` function that counts `a, e, i, o, u` in the text and prints the total. Hint: loop over each character with `for (const ch of text.toLowerCase())` and check `"aeiou".includes(ch)`.

## 🤝 Contributing / ideas to extend

Issues and pull requests are welcome! Ideas: count sentences, find the longest word, remove duplicate words, or turn this into a small web page with an input box.

## 📄 Licence

MIT — free to use, copy and modify. See [LICENSE](LICENSE).

---

🚀 **Day 3 of 60** in my [60-day GitHub series](https://github.com/Abhi7849) — one small, useful repo every day, from beginner to advanced.

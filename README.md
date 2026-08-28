# Workshop 3 — Homework

Welcome to your third homework! This time it is **all JavaScript exercises** — no research questions.

**Deadline:** before Workshop 4.

**How to submit:** push everything to the **same GitHub repository** you used for the previous homeworks, then re-send the repository link to your instructor.

Put this homework in its own folder so it does not mix with the earlier ones:

```bash
cd javascript-homework        # the repo from Homework 1
mkdir workshop_3_homework
cd workshop_3_homework
# ...create your exercise files in here...
```

When you are done, commit and push from the repository folder:

```bash
git add .
git commit -m "Add workshop 3 homework"
git push
```

> If a command fails, read the error message carefully — it usually tells you what is wrong. If you are still stuck, take a screenshot and bring it to the next workshop.

---

## JavaScript exercises

Create the files below and write JavaScript code to solve each task.

Use only what we have covered so far:

* Variables with `let` and `const`
* Data types
* Type conversion
* Arithmetic operators
* Comparison operators
* Strict equality (`===`)
* Logical operators: `&&`, `||`, `!`
* `prompt()`
* `console.log()`
* String methods
* Template literals
* `if` / `else if` / `else`
* `while` loops
* `for` loops
* Increment and decrement: `++`, `--`
* `+=` / `-=`
* `.length`
* Looping through the characters of a string

> We have **not** learned functions or arrays yet — you do not need them. Keep your solutions to the tools above.

You can run each file with:

```bash
node exercise_1.js
```

---

### `exercise_1.js` — Even or odd

Ask the user for a whole `number` and convert the answer to a number.

Using `if` / `else` and the modulus operator (`%`), print a full sentence saying whether the number is even or odd.

Example run:

```text
Give me a number:
7
7 is odd.
```

> Hint: A number is even if the remainder after dividing by `2` is `0`.

---

### `exercise_2.js` — Letter grade

Ask the user for a `score` and convert it to a number.

Using an `if` / `else if` / `else` chain, print the letter grade:

* `90` and above → `A`
* `80–89` → `B`
* `70–79` → `C`
* anything below `70` → `F`

Example run:

```text
Your score:
84
Your grade is B
```

---

### `exercise_3.js` — Countdown

Ask the user for a starting number `n` and convert it to a number.

Using a `while` loop and `--`, count down and print every number from `n` down to `1`.

When the loop is finished, print:

```text
Liftoff!
```

Example run:

```text
Count down from:
3
3
2
1
Liftoff!
```

> Hint: Your loop should continue while `n` is greater than `0`.

---

### `exercise_4.js` — Add them all up

Ask the user for a number `n` and convert it to a number.

Using a `for` loop and a `total` variable that you grow with `+=`, add up every number from `1` to `n` and print the result.

Example run:

```text
Add up to:
5
The sum of 1 to 5 is 15
```

> Hint: Start with `total = 0` before the loop.

Your loop should visit:

```text
1
2
3
4
5
```

---

### `exercise_5.js` — Count the vowels

Ask the user for a `word`.

Clean it using string methods so that:

* spaces at the beginning/end are removed
* all letters are converted to lowercase

Then loop over the word **one character at a time** and count how many letters are vowels:

```text
a
e
i
o
u
```

Use a counter and `+=`.

Use the `||` operator to decide whether the current character is a vowel.

At the end, print:

1. How many vowels the word contains
2. How many characters the whole word has using `.length`

Example run:

```text
Type a word:
Programming
"programming" has 3 vowels out of 11 letters.
```

> Hint: Inside the loop you are checking one character at a time.

For example:

```javascript
if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
    // ...
}
```

---

### `exercise_6.js` — Club entry

A club has these rules.

Ask for the visitor's `age` and convert it to a number.

Ask for their `name` and clean it by removing unnecessary spaces and converting it to lowercase.

Then use `if` / `else if` / `else` together with:

* `&&`
* `||`
* `!`
* comparison operators
* strict equality (`===`)

to print the right message.

Rules:

* If they are **younger than 18** → `Sorry, you cannot enter.`
* Otherwise, if they are **at least 21 AND their name is `nino`** → `Welcome, VIP!`
* Otherwise, if their age is **even OR their name is `giorgi`** → `You get a free drink!`
* Otherwise → `Welcome in. Enjoy your evening.`

Example run:

```text
How old are you?
24
What is your name?
  Giorgi
You get a free drink!
```

> Pay close attention to the difference between `&&` and `||`.

You should also use `===` when comparing the person's name.

---

### `exercise_7.js` — Fix the loop (bonus)

The program below is meant to count down from `5` to `1`, but it **never stops** — it prints `5` forever.

Explain in a comment **why** it loops forever, then fix it.

```javascript
let n = 5;

while (n > 0) {
    console.log(n);
    n++;
}
```

> Hint: Look closely at the line that changes `n`. Is the number getting closer to `0`, or further away?

If you run this by accident and the program does not stop, press:

```text
Ctrl + C
```

in the terminal.

---

## Checklist before you submit

* [ ] `exercise_1.js` … `exercise_7.js` written and runnable
* [ ] Everything pushed to your GitHub repository
* [ ] All exercises are inside a `workshop_3_homework/` folder
* [ ] Repository link sent to the instructor

---

## Helpful links

* `if` / `else if` / `else`: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else
* `for` loops: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for
* `while` loops: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/while
* Logical operators (`&&` / `||` / `!`): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_OR
* Strict equality (`===`): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality
* String `.length`: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/length
* `prompt()`: https://developer.mozilla.org/en-US/docs/Web/API/Window/prompt

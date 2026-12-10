# Greeting Builder

A small JavaScript program that builds a greeting from a person's name and the time of day, for example `Good morning, Ava Stone`.

This is my solution to the **Greeting Builder** project from roadmap.sh:
https://roadmap.sh/projects/js-greeting-builder

## How it works

The program is split into three functions. Each one does one job, and the last one combines the other two.

| Function | What it does | Example |
|---|---|---|
| `formatName(firstName, lastName)` | Joins the first and last name with a space | `formatName('Ava', 'Stone')` → `Ava Stone` |
| `getGreeting(timeOfDay)` | Turns `'morning'`, `'afternoon'` or `'evening'` into a greeting | `getGreeting('morning')` → `Good morning` |
| `createGreeting(firstName, lastName, timeOfDay)` | Calls `getGreeting` and `formatName` and joins their results with a comma | `createGreeting('Ava', 'Stone', 'morning')` → `Good morning, Ava Stone` |

## How to run it

You need either [Node.js](https://nodejs.org/) or a web browser.

### Option 1: Node.js

1. Clone this repository and open a terminal in its folder.
2. Run the file:

   ```
   node exercise1.js
   ```

3. The three test calls at the bottom of the file print their greetings in the terminal.

### Option 2: Browser console

1. Open `exercise1.js` and copy everything in it.
2. Open your browser's developer tools and go to the **Console** tab.
   - Firefox: `Ctrl + Shift + K` (Windows/Linux) or `Cmd + Option + K` (Mac)
   - Chrome: `Ctrl + Shift + J` (Windows/Linux) or `Cmd + Option + J` (Mac)
3. Paste the code and press Enter. The three test calls print their greetings in the Console.

## Tests

These calls are at the bottom of `exercise1.js`:

| Call | Expected output |
|---|---|
| `console.log(createGreeting('Ava', 'Stone', 'morning'));` | Good morning, Ava Stone |
| `console.log(createGreeting('Noah', 'Kim', 'evening'));` | Good evening, Noah Kim |
| `console.log(createGreeting('Mina', 'Patel', 'afternoon'));` | Good afternoon, Mina Patel |

To try your own, add another `console.log(createGreeting(...))` line with a different name and time of day.

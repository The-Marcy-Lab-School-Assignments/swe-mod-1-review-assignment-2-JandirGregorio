# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):

- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Prompt 1

Read the following code:

```js
const playlist1 = { name: "My Favorites", songCount: 10 };
const playlist2 = playlist1;
playlist2.songCount = 15;
console.log(playlist1.songCount);
```

Part A: What will be logged to the console? Why?

Part B: How would you modify the code so that reassigning `playlist2.songCount` does NOT affect `playlist1`.songCount? Write the corrected code below your response (we've provided the broken code again for you to fix).

### Response 1

A. `15` will be logged to the console. This is becuase `playlist1`'s reference was passed to `playlist2`, creating a **shallow copy**. This means that any changes done on `playlist2`'s properties will also affect those of `playlist1` because they at pointing at the same reference-memory allocation in the **heap**.

B. To fix this, I would create a **deep copy** instead of a **shallow copy** using the **spread operator** syntax.
**Corrected Code:**

```js
// fix this!
const playlist1 = { name: "My Favorites", songCount: 10 };
const playlist2 = { ...playlist1 }; // created deep copy
playlist2.songCount = 15;
console.log(playlist1.songCount);
```

---

## Prompt 2

```js
const students = [
  { name: "Maya", grade: 92, passed: true },
  { name: "Jamal", grade: 78, passed: true },
  { name: "Destiny", grade: 88, passed: true },
  { name: "Marcus", grade: 95, passed: true },
];
```

For each task below, identify which array method (forEach, filter, map, find, or reduce) you would use.

1. You need to get an array containing only students who scored above 85.
2. You need to find the student named "Destiny" and update their grade to 90.
3. You need to calculate the average grade of all students.
4. You need to create an array of strings in the format: "Maya: 92"

### Response 2

1. I would use `Array.prototype.filter()` because it returns a new array with only the elements that pass a condition. In this case, that condition is only `student`s who scored above 85.

2. I would use `Array.prototype.find()` because it will traverse the array of objects until `student.name === "Destiny"`. Save the value returned in a varibable `destiny` to then access `destiny.grade` and update it to `90`.

3. I would use `Array.prototype.reduce()` because I can have an `accumulator` starting at `0`, then access `student.grade` and add it to the `accumulator`. This will get the `sum`, then divide the `sum` by `students.length` and the result is the average grade of all students.

4. I would use `Array.protytpe.map()` because it will return a new array of the same length as the original with the specified modification of a string interpolation in the form: `'${student.name}: ${student.age}'`.

---

## Prompt 3

We should expect that the code below prints the array `[ 'A', 'B', 'C', 'D' ]` but an error is thrown when the third line of code is executed.

Explain why this error occurs, how to fix it, and provide a suggestion for how to avoid this error in the future.

```js
const letters = ["a", "b", "c", "d"];
const capitalize = (str) => str.toUpperCase();

const upperCaseLetters = letters.map(capitalize());
// Uncaught TypeError: Cannot read properties of undefined (reading 'toUpperCase')

console.log(upperCaseLetters);
```

### Response 3

This is occurring because `.map` is expecting a **callback** function, meaning `.map` is expecting the function **reference** not its return value. And since no argument was passed to `capitalize()`, `str` will be equal to `undefined`. This is the reason we get the `TypeError`, because `undefined.toUpperCase()` can't be processed. To fix this we have to pass the function as an argument (without the parentheses). To prevent this, I would recommend make a mental note about not writing parentheses when passing a function to another function.

```js
const upperCaseLetters = letters.map(capitalize);
```

---

## Prompt 4

Given this code:

```js
const orders = [
  { id: 1, total: 45 },
  { id: 2, total: 23 },
  { id: 3, total: 67 },
];

const grandTotal = orders.reduce((sum, order) => {
  return sum + order.total;
}, 0);
```

- Part A: What will `grandTotal` equal after this code runs?
- Part B: Explain what the `0` at the end of the reduce method does. Why is it important?
- Part C: Walk through what happens in the FIRST iteration of reduce:
  - What is the value of sum?
  - What is the value of order?
  - What gets returned?

### Response 4

A. `grandTotal` will be equal to `135`.
B. The `0` represents the starting value of `sum`. This is important because it provides a clear starting point for the `sum`. If it was to be left out, the JavaScript Engine will equal `sum = orders[0]` and `order = orders[1]`. As a result, `.reduce` will try to do: `{ id: 1, total: 45 } + 23`.
C. In the first iteration, `sum` will equal `0` and `order` will equal `{ id: 1, total: 45 }` (`orders[0]`). Then `sum` will be added to `order.total` returning a total of `0 + 45 = 45` in the first iteration.

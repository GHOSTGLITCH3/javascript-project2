// ------------------------------
// String Manipulation Functions
// ------------------------------

// 1. Reverse a String
function reverseString(str) {
    return str.split("").reverse().join("");
}

// 2. Count Characters
function countCharacters(str) {
    return str.length;
}

// 3. Capitalize Words
function capitalizeWords(sentence) {
    return sentence
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

// ------------------------------
// Array Functions
// ------------------------------

// 4. Find Maximum
function findMax(arr) {
    return Math.max(...arr);
}

// 5. Find Minimum
function findMin(arr) {
    return Math.min(...arr);
}

// 6. Sum of Array
function sumArray(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
}

// 7. Filter Array (example: filter even numbers)
function filterArray(arr, conditionFn) {
    return arr.filter(conditionFn);
}

// ------------------------------
// Mathematical Functions
// ------------------------------

// 8. Factorial
function factorial(n) {
    if (n < 0) return undefined; // factorial not defined for negative numbers
    if (n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
}

// 9. Prime Number Check
function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

// 10. Fibonacci Sequence
function fibonacci(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];

    let seq = [0, 1];
    for (let i = 2; i < n; i++) {
        seq.push(seq[i - 1] + seq[i - 2]);
    }
    return seq;
}

// ------------------------------
// Example Tests
// ------------------------------
console.log("Reverse String:", reverseString("hello")); // "olleh"
console.log("Count Characters:", countCharacters("hello")); // 5
console.log("Capitalize Words:", capitalizeWords("hello world")); // "Hello World"

console.log("Find Max:", findMax([1, 5, 10, 3])); // 10
console.log("Find Min:", findMin([1, 5, 10, 3])); // 1
console.log("Sum of Array:", sumArray([1, 2, 3, 4])); // 10
console.log("Filter Evens:", filterArray([1, 2, 3, 4, 5, 6], n => n % 2 === 0)); // [2, 4, 6]

console.log("Factorial(5):", factorial(5)); // 120
console.log("Is Prime (7):", isPrime(7)); // true
console.log("Fibonacci(7):", fibonacci(7)); // [0, 1, 1, 2, 3, 5, 8]

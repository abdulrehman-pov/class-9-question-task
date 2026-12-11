//Q1 Variable and condition//

let age = 20; 

if (age > 18) {
    console.log("you are eligible");
} else {
    console.log("you are not eligible");
}

//Q2 string method//

let name = "Abdul rehman";

// 1. Uppercase mein convert karna
console.log("Uppercase:", name.toUpperCase());

// 2. Total characters count karna
console.log("Total Characters:", name.length);

// 3. Check karna ke 'Abdul' maujood hai ya nahi
if (name.includes("Abdul")) {
    console.log("Check: Yes, Abdul is present");
} else {
    console.log("Check: No, Abdul is not present");
}

//Q3 if/else and operators

let no = 10;
console.log(no);
if (no > 0) {
    console.log("Positive");
} else if (no < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}
if (no % 2 === 0) {
    console.log("Even");
} else {
    console.log("Odd");
}
 if (no === 0) {
    console.log("Even");
} else {
    console.log("Odd");
}

//Q4 for loop//

for (let i = 1; i <= 10; i++) {
    if (i % 2 !== 0) {
        continue; // Odd number ko skip karega
    }
    console.log(i);
}

//Q5 Array//

let students = ["Ali", "Ahmed", "Sara", "Usman"];


students.push("Bilal");
students.shift();
console.log("Total Length:", students.length);
console.log("Complete Array:", students);


//Q6 Function and condition//


function calculateGrade(marks) {
    if (marks >= 80) {
        return "A Grade";
    } else if (marks >= 70) {
        return "B Grade";
    } else if (marks >= 60) {
        return "C Grade";
    } else if (marks >= 50) {
        return "D Grade";
    } else {
        return "Fail";
    }
}


console.log("Marks 85:", calculateGrade(85));
console.log("Marks 74:", calculateGrade(74));
console.log("Marks 62:", calculateGrade(62));
console.log("Marks 55:", calculateGrade(55));
console.log("Marks 40:", calculateGrade(40));


//Q7 for loop and array//


let numbers =[10, 25, 30, 45, 50, 65, 70]

let totalSum = 0;

console.log("Numbers greater than 30:");
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > 30) {
        console.log(numbers[i]);
    }
    totalSum += numbers[i];
}

let average = totalSum / numbers.length;

console.log("Total Sum:", totalSum);
console.log("Average:", average);


//Q8 string and for loop//

let word = "javascript";
let vowels = "aeiou";
let vowelCount = 0;

for (let i = 0; i < word.length; i++) {
    let char = word[i];
    
    console.log(char);
    
    if (vowels.includes(char)) {
        vowelCount++;
    }
}

console.log("Total Vowels:", vowelCount);


//Q9 Array & Logic Building//

let number =[12, 45, 7, 89, 34, 2, 56];

// Largest aur smallest number find karna
let largest = Math.max(...numbers);
let smallest = Math.min(...numbers);

console.log("Largest Number:", largest);
console.log("Smallest Number:", smallest);
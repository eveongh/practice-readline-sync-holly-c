const readline = require('readline-sync');

let userName = readline.question('What is your name? ');
console.log ("Welcome " + userName + "!");

let q1 = readline.question('question 1: what would be the result of this expression? 0 == "" ');
let q2 = readline.question('question 2: give an example of a floating-point number '); 
let q3 = readline.question('question 3: what type of data is this an example of? "hello world" '); 
let q4 = readline.question('question 4: what would be the result of the expression 5 + "9" in JavaScript? And why? '); 
let q5 = readline.question('question 5: would this run? if (0) console.log("Hello, World!") '); 

console.log( "Your answers are: " + q1 + ", " + q2 + ", " + q3 + ", " + q4 + ", " + q5);

let correctAnswers = ['\n1. true ' + '\n2. any number with a decimal point, like 3.14 or -0.001 ' + '\n3. string, primitive data type' + '\n4. 59 because the number is converted to a string and concatenated ' + '\n5. no, because 0 is falsy '];

console.log ("The correct answers are: " + correctAnswers ) 

const finalResult = readline.question ('how many did you get right? ');

if (finalResult ==5) {
    console.log ('Excellent work!!!! You got all the questions correct!');
}
if (finalResult ==0) {
    console.log ('Better luck next time! Please try again!');
}
if (finalResult > 0 && finalResult < 5) {
    console.log ('Good job! You got ' + finalResult + ' questions out of 5 correct!');
}
else {
    console.log ('Hmmm something\'s wrong. Please enter a number between 0 and 5 only!');

}
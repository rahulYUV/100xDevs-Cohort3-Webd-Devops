// Variables are containers that are used to store values
// We can also call variables as containers that hold different types of data
// There are three main ways to declare variables in JavaScript
// var, let, const
// var is function scoped (or globally scoped if declared outside functions) and let is block scoped
// var can be redeclared and reassigned
// let can be reassigned but cannot be redeclared within the same scope
// const cannot be reassigned or redeclared (but objects/arrays can be mutated)
// We use const when the variable reference should not be reassigned, such as PI (3.14159...)

// ===== 5 ASSIGNMENTS & QUESTIONS =====

/* 
ASSIGNMENT 1: Variable Declaration Practice
Create variables using var, let, and const for the following:
- Your name (should not change)
- Your age (might change)
- Your favorite color (might change)
- The number of days in a week (should not change)
*/
 var name ="rahul kumar";
 var age = 19;
 var favColor = "white ";
 let nameLet = "rahukl kumar "
 let ageLet = "19 "
 let favColorLet = "white"
 const noOfDaysInAWeek = 7;


// QUESTION 1: What will happen if you try to redeclare a let variable in the same scope?
// we i try to redeclare a variable int he sanme scope that throw a error we the identifie has already been declared 

/*
ASSIGNMENT 2: Scope Testing
Create a function that demonstrates the difference between var and let scoping.
Inside the function, use both var and let in a for loop and try to access them outside the loop.
*/
        function fnLet(){
            
            for(let i =0;i<5;i++){
                    console.log("let inside");
            }
            // console.log(i); //  This throws ReferenceError - let i is not accessible here!
            
            for(var j =0;j<5;j++){
                console.log(j+"this is var inside ");
            }
            console.log(j+"this must be 5"); //  var j is accessible here!
        }

        // fnLet();
// QUESTION 2: Why should you avoid using var in modern JavaScript?
            // we should avoid becuase it can be redeclered or it is visible to the out side of scope 
/*
ASSIGNMENT 3: Const Array/Object Manipulation
Create a const array with 3 fruits and a const object with your personal details.
Try to:
- Add a new fruit to the array
- Change a property in the object
- Reassign the entire array/object
Explain what works and what doesn't.
*/
const arr =["apple","litchi","banana"];
const obj ={
    userName:"rahul kumar",
    age:"19"
}
arr.push("sev");

console.log(arr);
arr[0]= "const"
console.log(arr);

// QUESTION 3: Can you modify the contents of a const array or object? Why or why not?
// yea we can modify the contento fo a const array or object becuase they are non primitive datatyps
/*
ASSIGNMENT 4: Variable Hoisting Demo
Write code that demonstrates hoisting behavior with var, let, and const.
Try to use variables before they are declared and observe the differences.
*/
// Hoisting Demo
console.log(aa);// ✅ undefined (var is hoisted but not initialized)
var aa = 10;

// console.log(bb); //  ReferenceError: Cannot access 'bb' before initialization (Temporal Dead Zone)
// let bb = 20;

// console.log(cc); // ReferenceError: Cannot access 'cc' before initialization (Temporal Dead Zone)  
// const cc = 30; 

// QUESTION 4: What is the Temporal Dead Zone and which variables are affected by it?
// tempral dead zome mean using the vcairable before its initlization js know the variabl but cnannot acce the variable due to sync nature 

/*
ASSIGNMENT 5: Real-World Scenario
Create a simple calculator object using const that has:
- Properties for two numbers
- Methods for add, subtract, multiply, divide
- Use let for temporary calculations inside methods
- Use var to demonstrate why it's problematic in this context
*/
const calObj = {
        add: function (a,b){
            let temp = a + b; // ✅ Using let for temporary calculation
            return temp;
        },
         sub: function (a,b){
            let temp = a - b; // ✅ Using let for temporary calculation
            return temp;
        },
         mul: function (a,b){
            let temp = a * b; // ✅ Fixed: multiplication should use *
            return temp;
        },
         div: function (a,b){
            let temp = a / b; // ✅ Using let for temporary calculation
            if(b === 0) return "Cannot divide by zero!";
            return temp;
        },
        
        // Demonstrating var problem:
        testVarProblem: function() {
            for(var i = 0; i < 3; i++) {
                // var i is function-scoped, can cause issues
            }
            return i; //  i is still accessible (should be 3)
        }
}

// QUESTION 5: In what scenarios would you choose const over let, and let over var?

// i use let to defing the normal variable and im not using var bvecause it has various problem 
// and i use const when i have to fix a value such as pie(3.14) or etc 
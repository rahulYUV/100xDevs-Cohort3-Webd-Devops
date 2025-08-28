// // /**
// //  * Use `node fileName.js` command to run this file
// //  * Can also use `bun fileName.js` to run this file
// //  */

// // // function to add two numbers and return the sum
// // function sum (a, b) {
// //     return a + b;
// // }

// // // calling the function and storing the result in a variable ans
// // const ans = sum(1, 2);

// // // printing the result to the console
// // console.log(ans);


// // // 

// const { program } = require('commander');

// program
//   .option('--first')
//   .option('-s, --separator <char>')
//   .argument('<string>');

// program.parse();

// const options = program.opts();
// const limit = options.first ? 1 : undefined;
// console.log(program.args[0].split(options.separator, limit));
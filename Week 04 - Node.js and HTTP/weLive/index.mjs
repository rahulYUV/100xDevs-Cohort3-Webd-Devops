import chalk from "chalk";
import { fileURLToPath } from "url";
import path from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log(chalk.blue("hello chalk"));
console.log(chalk.red("hello chalk"));
console.log(chalk.green("hello chalk"));
console.log(chalk.white.bgBlue("hello chalk"));
console.log(chalk.black("hello chalk"));

// fs.readFileSync("a.txt",(err,data)=>{

//     let success = true;
//     if(success){
//         console.log(data)
//     }else{
//         console.log(err);

//     }
// })

// 
console.log(__dirname);
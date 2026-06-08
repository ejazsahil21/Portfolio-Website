// Node files
// let n = 5;

// for(let i = 0; i<n; i++){
//     console.log("hello, ", i);
// }
// // console.log("bye!");


// Process & Process argv
// console.log(process.argv);
// let args = process.argv;

// for(let i = 2 ; i<args.length ; i++){
//     console.log("hello to ", args[i]);
// }

// module.exports & require
// let someValue = require("./math");
// console.log(someValue);

// Export in directories
// const info = require("./fruits");

// console.log(info[0]);
// console.log(info[2]);

// Import
import {sum, PI} from "./math.js";

// console.log(sum(1, 3));
// console.log(PI);

import { generate } from "random-words";

console.log(generate());
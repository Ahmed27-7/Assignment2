const path = require("path");

const fs = require("fs");

const os = require("os");

const { EventEmitter } = require("events");

const events = new EventEmitter();

// const myPath = "D:/BackEndCourse/Assignments/Assignment2/index.js ";

//1

// function name(param) {
//   return {
//     file: __filename,
//     dir: path.dirname(param),
//   };
// }
// console.log(name("/BackEndCourse/Assignments/Assignment2/index.js"));

//----------------------------------------------------------

//2

// function base(p) {
//     return path.basename(p)
// }

// console.log(base("/user/files/report.pdf"));

//----------------------------------------------------------

//3

// const formatedPath = {
//      root: 'D:\\',
//   dir: 'D:\\folder',
//   ext: '.js',
//   name: 'app'
//   }

// function pathFormat(p) {
//     return path.format(p)
// }
// console.log(pathFormat(formatedPath));

//----------------------------------------------------------

//4

// function ext(p) {
//   return path.extname(p);
// }
// console.log(ext("/docs/readme.md"));

//----------------------------------------------------------

//5

// function namePath(p) {
//   return {
//     Name: path.parse(p).name,
//     ext: path.extname(p),
//   };
// }
// console.log(namePath("/home/app/main.js"));

//----------------------------------------------------------

//6

// function x(p) {
//   return path.isAbsolute(p);
// }

// console.log(x("/home/user/file.txt"));

//----------------------------------------------------------

//7

// function j(x, y, z) {
//   return path.join(x, y, z);
// }

// console.log(j("src", "components", "App.js"));

//----------------------------------------------------------

//8

// function res(p) {
//     return path.resolve(p);
// }

// console.log(res("./index.js"));

//----------------------------------------------------------

//9

// function j(x, y) {
//   return path.join(x, y);
// }
// console.log(j("/folder1", "folder2/file.txt"));

//----------------------------------------------------------

//10

// myPath = "\\BackEndCourse\\Assignments\\Assignment2\\file.txt";

// const fileName = path.basename(myPath);

// function deleteFile(p) {
//   fs.unlink(p, (err) => {
//     if (err) {
//       console.log("error deleting");
//     } else {
//       console.log(`The ${fileName} is deleted`);
//     }
//   });
// }

// deleteFile(myPath);

//----------------------------------------------------------

//11

// function createFolder(p) {
//   fs.mkdirSync(p);
//   console.log("success");
// }
// createFolder('\\BackEndCourse\\Assignments\\Assignment2\\Ahmed')

//----------------------------------------------------------

//12

// function e() {
//   events.on("start", (msg) => {
//     console.log(msg);
//   });

//   events.emit("start", "Welcome event triggered!");
// }
// e();

//----------------------------------------------------------

//13

// function loginPage() {
//   const test = (userName) => {
//     console.log(`User logged in: ${userName}`);
//   };
//   events.on("login", test);
//   events.emit("login", "Ahmed");
// }

// loginPage();

//----------------------------------------------------------

//14

// function read() {
//   const user = fs.readFileSync("notes.txt", "utf8");
//   console.log(`the file content => ${user}`);
// }
// read();

//----------------------------------------------------------

//15

// function writeNote() {
//   fs.writeFileSync("text.txt", "Async Save");
//   console.log("done");
// }
// writeNote();

//----------------------------------------------------------

//16

// function check(p) {
//   return fs.existsSync(p);
// }

// console.log(check("./notes.txt"));

//----------------------------------------------------------

//17

// function information() {
//   return {
//     Platform: os.platform(),
//     Arch: os.arch(),
//   };
// }

// console.log(information());



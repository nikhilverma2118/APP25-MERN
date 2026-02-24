
import fs from 'fs'

// create a file
// fs.writeFile('file.json', `{"name":"nikhil","email":"n@gmail.com","password":"2354we"}`,'utf8', (err) => {
//     if (err) {
//         console.log("error");
//     }
// })

// fs.writeFile('arr.txt', `[2,3,4,5,6,7,6]`, 'utf8', (err) => {
//     if (err) {
//         console.log("error");
//     }
// })

// -----------------------

// read a file
// fs.readFile('arr.txt', 'utf8', (err, data) => {  //ye asyncronus chalta hai aur ye callback leyta hai
//     if (err) {
//         console.log("error");
//     }
//     console.log(data);

// })

// fs.readFileSync('arr.txt', 'utf8', (err, data) => {  //ye sync chalta hai aur ye callback nahi leyta hai
//     if (err) {
//         console.log("error");
//     }
//     console.log(data);

// })

// ------------------------

// update file
// fs.appendFile('arr.txt', `\n new line append`, (err) => {
//     if (err) {
//         console.log("error");
//     }
// })

// ---------------------------------

// delete file
// fs.unlink('arr.txt', (err) => {
//     if (err) {
//         console.log("error");
//     }
// })
// ---------------------------------------------
// direcctry create kerna
// fs.mkdir('uploads/cs/ur', (err) => {
//     if (err) {
//         console.log("error");

//     }
// })

// ----------------------------------------
// delete directory
// fs.rmdir('uploads', (err) => {
//     if (err) {
//         console.log("error");

//     }
// })
// --------------------------------------------------
// nesting recursive true :- jab nested folder ek sath banana ho tab
//create nested folder
// fs.mkdir('uploads/a',{recursive:true},(err) => {
//     if (err) {
//         console.log("error");
//     }
// })

//delete nested folder
// fs.rmdir('uploads', { recursive: true }, (err) => {
//     if (err) {
//         console.log("error");
//     }
// })




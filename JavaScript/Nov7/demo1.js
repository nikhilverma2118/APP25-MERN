// const demo = (a, b) => {
//     console.log(a - b);
// }
// demo(10, 5);

// const demo = (a, b) => {
//     console.log(a + b);
// }
// demo(10, 5);

// const demo = (a, b) => {
//     console.log(a * b);
// }
// demo(10, 5);

// const demo = (a, b) => {
//     console.log(a / b);
// }
// demo(10, 5);

// const demo = (a=3, b=2) => {  //=> default parameters
//     console.log(a + b);
// }
// demo(10, 5);

const demo = (a,...b) => {  //=> rest parameters
    console.log(a + b);
}
demo(10, 5,8,7,6);


// ----------------------------------------------------------------------------------------------------------------


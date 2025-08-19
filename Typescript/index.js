"use strict";
// function greet(name: string){
//     console.log("Good morning" + name);
// }
Object.defineProperty(exports, "__esModule", { value: true });
// greet("mohammed");
// function addition(a: number,b: number){
//     return a+b
// }
// let ans = addition(3,5)
// console.log(ans)
// function isLegal(age: number) {
//     if (age > 18) {
//         return true
//     } else {
//         return false
//     }
// }
// let ans = isLegal(20)
// console.log(ans)
// function fn(){
//     console.log("hello")
// }
// function ans(fn:()=> void){
//     setInterval(()=>{
//         fn
//     },2000)
// }
// let a =ans(fn)
// console.log(a)
// How to define types in TypeScript
let name = "mohammed";
let x = 20;
let user = {
    name: "mohamnmed",
    age: 21
};
function greet(user) {
    console.log(`Hello ${user.name}`);
}
greet({ name: "moahmmed", age: 21 });
// In This we are repeting the type for every thing so we USE [Interface]
//# sourceMappingURL=index.js.map
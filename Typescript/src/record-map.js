"use strict";
// records give u cleaner type to objects
Object.defineProperty(exports, "__esModule", { value: true });
const users = {
    "moh@123": { age: 21, name: "mohammed" },
    "sha@123": { age: 22, name: "shaizan" }
};
// U can create the object just by const user ={} or else u can create by doing the [MAP]
const people = new Map();
// creates the obj
people.set("moh@123", { age: 21, name: "mohammed" });
people.set("sha@123", { age: 22, name: "shaizan" });
//get the obj
const res = people.get("moh@123");
console.log(res);
//# sourceMappingURL=record-map.js.map
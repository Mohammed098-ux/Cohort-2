"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Manager {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}
// OR
class Manager1 {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
        this.name = name;
        this.age = age;
    }
}
let hire = new Manager("Mohammed", 21);
console.log(hire.name);
// we can not implement the [type] but we can implement [interface]
// we can do union [|] and intersection [&] in types not in interface
//# sourceMappingURL=classImplement-interface.js.map
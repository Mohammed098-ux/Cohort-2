"use strict";
// Custom type we can use anyware rahter than repeting the same logic in diff place
// use interface fot that
Object.defineProperty(exports, "__esModule", { value: true });
function greet(user) {
    console.log(`Hello ${user.name}`);
}
let user = {
    name: "mohammed",
    lastname: "israr",
    age: 21
};
greet(user);
//# sourceMappingURL=interface.js.map
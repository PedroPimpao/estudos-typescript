import { funcLog, sum } from "./functions.js";
// Tipos primitivos
let age = 5;
const firstName = 'Pedro';
const isValid = true;
let idk = 'Hello, World';
idk = 5;
// Lista
const ids = [1, 2, 3, 4, 5];
// Tupla
const person = [1, 'Pedro'];
// Lista de Tuplas
const people = [
    [1, 'Pedro'],
    [2, 'Ana'],
    [3, 'Maria'],
];
// Intercections
const productId = 22;
// Enum
var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 1] = "Up";
    Direction[Direction["Down"] = 2] = "Down";
})(Direction || (Direction = {}));
const direction = Direction.Up;
// Type Assertions
const productName = 'Boné';
// let itemID
// itemID = productName as string
let itemID = productName;
console.log("teste");
console.log(funcLog);
console.log(sum(2, 3));
//# sourceMappingURL=index.js.map
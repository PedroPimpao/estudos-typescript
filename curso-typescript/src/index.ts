import { funcLog, sum } from "./functions.js"

// Tipos primitivos
let age: number = 5
const firstName: string = 'Pedro'
const isValid: boolean = true
let idk: any = 'Hello, World'
idk = 5

// Lista
const ids: number[]= [1,2,3,4,5]

// Tupla
const person: [number, string] = [1, 'Pedro']

// Lista de Tuplas
const people: [number, string][] = [
    [1, 'Pedro'],
    [2, 'Ana'],
    [3, 'Maria'],
]

// Intercections
const productId: number | string = 22

// Enum
enum Direction {
    Up =1,
    Down =2
}

const direction = Direction.Up

// Type Assertions
const productName: any = 'Boné'


// let itemID
// itemID = productName as string

let itemID = <string>productName

console.log("teste")
console.log(funcLog)
console.log(sum(2,3))






// Type
type Order = {
    productId: number,
    productName: string
}


type User = {
    firstName: string,
    age: number,
    email: string,
    password: string  
    orders: Order[],
    register?(): string
}

const user: User = {
    firstName: 'Pedro',
    age: 19,
    email: 'pedro@gmail.com',
    password: '123456',
    orders:[
        { productId: 1, productName: 'Boné' },
        { productId: 2, productName: 'Camiseta' }
    ],
    register(){
        return 'Registrado'
    }
} 

const printLog = (message?: string): void => {
    console.log(message)
}
printLog(user.password)

// Unions
type Author = {
    books: string[]
}

const author: Author & User = {
    firstName: 'Ana',
    age: 25,
    email: 'ana@gmail.com',
    password: 'abc123',
    books: ['JS', 'TS'],
    orders: [
        { productId: 1, productName: 'Livro de JS' }
    ]
}

// Interfaces
interface UserInterface {
    firstName: string,
    email: string
}

const emailUser: UserInterface = {
    firstName: 'Pedro',
    email:'pedro@gmail.com'
}

interface AuthorInterface{
    books: string[]
}

const newAuthor: UserInterface & AuthorInterface = {
    firstName: 'Renato',
    email: 'cariani@gmail.com',
    books: []
}

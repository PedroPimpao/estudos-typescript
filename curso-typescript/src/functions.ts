export interface MathFunc{
    (x: number, y: number): number
}

const sum: MathFunc = (x: number, y: number) =>{
    return x+y
}   

const sub: MathFunc = (x: number, y: number) => {
    return x-y

}
let funcLog: string = "Function"

export {funcLog, sum}
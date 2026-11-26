const chaiFlavours: string[] = ['Masala', 'Adrak']
const chaiPrice: number[] = [10, 20]

const rating: Array<number> = [4.5, 5.0]

type Chai = {
    name: string;
    price: number
}

// Array of objects
const menu: Chai[] = [
    {name: "Masala", price: 15},
    {name: "Adrak", price: 25}
]  

const cities: readonly string[] = ['Delhi', 'Jaipur']
// cities.push('Pune')    can add it

const table: number[][] = [
    [1,2,3],
    [4,5,6]
]

// Tuples
let chaiTuple: [string,number];
chaiTuple = ['Masala', 20]
// chaiTuple = [20, 'Masala']

let userInfo: [string, number, boolean?]
userInfo = ['nimra', 100]
userInfo = ['nimra', 100, true]

// readonly tuples..now we can't change its value
const location: readonly[number, number] = [28.66, 32.22]

const chaiItems: [name: string, price: number] = ['Masala', 25]

// Enums
enum CupSize {
    SMALL,
    MEDIUM,
    LARGE
}

const size = CupSize.LARGE

enum Status {
    PENDING = 100,
    SERVED, // 1O1
    CANCELLED // 102 automatically it got value
}

enum ChaiType {
    MASALA = 'masala',
    GINGER = 'ginger'
}

function makeChai(type: ChaiType) {
    console.log(`Making: 4{type}`);
}
makeChai(ChaiType.GINGER)
// makeChai('masala')

enum RandomEnum {
    ID = 1,
    NAME = 'chai'
}

const enum Sugars {
    LOW = 1,
    MEDIUM = 2,
    HIGH = 3
}

const s = Sugars.HIGH

let t: [string, number] = ['chai', 10]
t.push('extra')
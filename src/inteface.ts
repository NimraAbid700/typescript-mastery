// interface main goal is to shape your object or data.Interface also define the structure or blueorint of object but they not generate any code of js

interface Chai {
    flavor: string
    price: number
    milk?: boolean
}

const masala: Chai = {
    flavor: "Masala",
    price: 25
}

interface Shop {
    readonly id: number
    name: string
}

const s:Shop = {id:1, name:'ChaiCode caffe'}
s.name = 'ChaiCode Roasters'; // ✅ Allowed
// s.id = 2;                     // ❌ Error: Cannot assign to 'id' because it is a read-only property.


// function / Call signature
interface DiscountCalculator {
    (price: number) : number
}

const apply50: DiscountCalculator = (p) => p * 0.5

interface TeaMachine {
    start(): void;
    stop(): void
}

const machine: TeaMachine = {
    start() {
        console.log('start');
    },

    stop() {
        console.log('stop');
    }
}

// index signature
interface ChaiRatings {
    [flavor: string]: number
}

const ratings: ChaiRatings = {
    masala: 4.5,
    ginger: 4.5
}

// Unique feature
interface User {
    name: string
}

interface User {
    age: number
}

const u: User = {
    name: 'Nimra',
    age: 20
}

interface A {a: string}
interface B {b: string}

interface C extends A,B {}

// 
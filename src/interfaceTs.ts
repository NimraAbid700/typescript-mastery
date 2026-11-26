// function makeChai (order:{type: string; sugar:number; strong: boolean}) {
//     console.log(order);
// }

// function serveChai(order: {type: string; sugar: number; strong: boolean}) {
//     console.log(order);
// }

// alternative of above code and more readable than above one
type ChaiOrder = {
    type: string; 
    sugar:number; 
    strong: boolean
}

function makeChai (order: ChaiOrder) {
    console.log(order);
}

function serveChai(order: ChaiOrder) {
    console.log(order);
}

type TeaRecipe = {
    water: number;
    milk: number
}

class MasalaChai implements TeaRecipe {
    water = 100;
    milk = 50;
}

interface CupSize {
    size: 'small' |'large'
} 

class Chai implements CupSize {
    size: 'small' | 'large' = 'large';
}

// type Response = {ok: true} | {ok: false}
// class myRes implements Response {
//     ok: boolean = true
// }

// called as literal types
type TeaType = 'masala' | 'ginger' | 'lemon'

function orderChai(t: TeaType) {
    console.log(t);
}

type BaseChai = {teaLeaves: number}
type Extra = {masala: number}

type MasalaChai1 = BaseChai & Extra

const cup: MasalaChai1 = {
    teaLeaves: 2,
    masala: 1
}

type User = {
    username: string;
    bio?: string
}

const u1:User = {username: "Nimra"}
const u2:User = {username: "Nimra", bio: "nimra.ai"}

type Config = {
    readonly appName: string
    version: number
}

const cfg: Config = {
    appName: 'Masterji',
    version: 1
}

// cfg.appName = 'chai'  only one time assign value..if again gives value then it will give error
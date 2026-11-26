const chai = {
    name: "Masala Chai",
    price: 20,
    isHot: true
}

// {
    // property infer as below 
//     name: string;
//     price: number;
//     isHot: boolean
// }     behind the scene..typescript infer if we not infer like that

// declaring object types
let tea : {
    name: string;
    price: number;
    isHot: boolean
}
tea = {
    name: "Ginger Tap",
    price: 25,
    isHot: true
}

type Tea = {
    name: string;
    price: number;
    ingredients: string[] // string ka array
}

const adrakChai: Tea = {
    name: "Adrak Chai",
    price: 25,
    ingredients: ['ginger', 'tea leaves']
}

// structural typing
type Cup = {size: string};
let smallCup: Cup = {size: "200ml"}

let bigCup = {size: "500ml", material: "steel"}

smallCup = bigCup

type Brew = {brewTime: number}
const coffee = {brewTime: 5, beans: "Araabica"}
const chaiBrew:Brew = coffee

type User = {
    username: string;
    password: string
}

const u: User = {
    username: 'chaicode',
    password: '123'
}

// Most interesting
type Item = {name: string, quantity: number}
type Address = {street: string, pin: number}

type Order = {
    id: string;
    items: Item[];
    address: Address
}

type Chai = {
    name: string;
    price: number;
    isHot: boolean
}

const updateChai = (updates: Partial<Chai>) => {
    console.log("updating chai with", updates);
}

updateChai({price: 25})
updateChai({isHot: false})
updateChai({})

type ChaiOrder = {
    name?: string;
    quantity?: number
}

const placeOrder = (order: Required<ChaiOrder>) => {
    console.log(order);
}

placeOrder({
    name: "Masala Chai",
    quantity: 2
})

type Chai2 = {
    name: string;
    price: number;
    isHot: boolean;
    ingredients: string[]
}

type BasicChaiInfo = Pick< Chai2, 'name' | 'price'>;

const chaiInfo: BasicChaiInfo = {
    name: "Lemon Tea",
    price: 30
}

type ChaiNew = {
    name: string;
    price: number;
    isHot: boolean;
    secretIngredients: string[]
}

type Public = Omit< ChaiNew, "secretIngredients">;


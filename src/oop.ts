class Chai {
    flavour: string;
    price: number

    constructor(flavour: string, price: number) {
        this.flavour = flavour
        this.price = price
    }

    // constructor(flavour: string) {
    //     this.flavour = flavour
    //     console.log(this); 
    // }
}

const masalaChai = new Chai('Ginger', 20)
// const masalaChai = new Chai('Ginger')
masalaChai.flavour = 'masala'

// Access Modifiers
class Chai2 {
    public flavor: string = 'Masala'

    private secretIngredients = 'Cardamom'

    reveal() {
        return this.secretIngredients
    }
} 

const c = new Chai2()
c.reveal()

class Shop {
    protected shopName = 'Chai corner'
}

class Branch extends Shop {
    getName() {
        return this.shopName
    }
}

class Walet {
    #balance = 100 // # used to represent private keyword

    getBalance() {
        return this.#balance
    }
}

const w = new Walet()
w.getBalance()

class Cup {
    readonly capacity: number = 250

    constructor(capacity: number) {
        this.capacity = capacity
    }
}

class ModernChai {
    private _sugar = 2

    get sugar() {
        return this._sugar
    }

    set sugar(value:number) {
        if(value > 5) throw new Error('Too  sweet');
        this._sugar = value
    }
}

const ch = new ModernChai()
ch.sugar = 3


// Static members
class EkChai {
    static shopName = 'Chaicode caffe'

    constructor(public flavor: string){}
}

// when u access any value, it got accessed on class not on object for static keyword

console.log(EkChai.shopName);

abstract class Drink {
    abstract make(): void
}
class MyChai extends Drink {
    make() {
        console.log('Brewing Chai');
    }
}

class Heater {
    heat() {}
}

class ChaiMaker {
    constructor(private heater: Heater) {}

    make() {
        this.heater.heat
    }
}
// Type narrowing in TypeScript is the process of refining a broad type (such as a union type like string | number or unknown) into a more specific type within a certain code block. TypeScript achieves this through control flow analysis, tracking your runtime checks (called type guards) to guarantee that operations on a variable are safe at any given point in your code.


// typeof Type Guards. 
// Best for primitive types (string, number, boolean, bigint, symbol, undefined, function). Note that typeof null and typeof [] both evaluate to "object" in JavaScript, so additional checks are needed for those.

function getChai(kind: string | number) {
    if(typeof kind === 'string') {
        return `Making ${kind} chai...`
    }
    return `Chai order: ${kind}`
}

function padLeft(padding: number | string, input: string) {
  if (typeof padding === "number") {
    // TypeScript knows 'padding' is a number here
    return " ".repeat(padding) + input;
  }
  // TypeScript knows 'padding' is a string here
  return padding + input;
}

// Truthiness Narrowing. 
// Using if (value) or Boolean(value) filters out falsy values (null, undefined, 0, "", NaN, false). Be cautious when dealing with string | null, as truthiness checks will also filter out valid empty strings ("").

function serveChai(msg?: string) {
    if(msg) {
        return `Serving ${MIDIMessageEvent}`;
    }
    return `Serving default masala chai`;
}

function printMessage(msg?: string | null) {
  if (msg) {
    // 'msg' is narrowed to string (excluding null and undefined)
    console.log(msg.toUpperCase());
  }
}

// Equality Narrowing. 
// Checking equality (===, !==, ==, !=) against literal values or other variables narrows types to their shared intersection. Using != null is a common idiom to filter out both null and undefined at once.

function orderChai(size: "small" | "medium" | "large" | number) {
    if(size === "small") {
        return `samll cutting chai...`
    }
    if(size === "medium" || size === "large") {
        return `make extra chai`
    }
    return `chai order ${size}`
}

function compare(x: string | number, y: string | boolean) {
  if (x === y) {
    // The only overlapping type is 'string', so both x and y are strings here
    console.log(x.toUpperCase(), y.toLowerCase());
  }
}

// The in Operator.
// Checks whether a specific property exists on an object, which helps distinguish between different object shapes in a union.

type Fish = { swim: () => void };
type Bird = { fly: () => void };

function move(animal: Fish | Bird) {
  if ("swim" in animal) {
    // 'animal' is narrowed to Fish
    return animal.swim();
  }
  // 'animal' is narrowed to Bird
  return animal.fly();
}

// instanceof Narrowing. 
// Checks whether an object is an instance of a specific class or constructor function. This only works for runtime classes, not TypeScript interfaces or type aliases.

function logDate(value: Date | string) {
  if (value instanceof Date) {
    console.log(value.toUTCString());
  } else {
    console.log(value.toUpperCase());
  }
}

class KulhadChai {
    serve() {
        return `Serving Kulhad Chai`
    }
}

class Cutting {
    serve() {
        return `Serving Cutting Chai`
    }
}

function serve(chai: KulhadChai | Cutting) {
    if(chai instanceof KulhadChai) {
        return chai.serve()
    }
}

// Customized type
type ChaiOrder = {
    type: string
    sugar: number
}

function isChaiOrder(obj: any): obj is ChaiOrder{
    return(
        typeof obj === "object" && 
        obj !==null &&
        typeof obj.type === "string" &&
        typeof obj.sugar === "number" 
    )
}

function serveOrder(item: ChaiOrder | string) {
    if(isChaiOrder(item)) {
        return `Serving ${item.type} chai with ${item.sugar} sugar`
    }
    return `Serving custom chai: ${item}`
}

// User-Defined Type Predicates. 
// Custom functions that return a boolean and use the parameter is Type syntax in their return signature to tell TypeScript how to narrow a variable.

// function isFish(pet: Fish | Bird): pet is Fish {
//   return (pet as Fish).swim !== undefined;
// }

// if (isFish(myPet)) {
//   myPet.swim(); // Narrowed to Fish
// }


// Discriminated Unions. 
// A pattern where every type in a union shares a common literal property (the "discriminant" or "tag"). Checking that property in a switch or if statement narrows the entire object.

type MasalaChai = {type: "masala"; spicelevel: number};
type GingerChai = {type: "ginger"; amount: number};
type ElaichiChai = {type: "elaichi"; aroma: number};

type Chai = MasalaChai | GingerChai | ElaichiChai

function MakeChai(order: Chai) {
    switch (order.type) {
        case "masala":
            return `Masala Chai`
            break;
        case "ginger":
            return `Ginger Chai`
            break;
        case "elaichi":
            return `Elaichi Chai`
            break;
    }
}

type Circle = { kind: "circle"; radius: number };
type Square = { kind: "square"; side: number };
type Shape = Circle | Square;

function getArea(shape: Shape) {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.side ** 2;
  }
}


// function brew(order: MasalaChai | GingerChai) {
//     if("spicelevel in order") {
//         
//     }
// }

// function isStringArray(arr:unknown): arr is string[] {

// }
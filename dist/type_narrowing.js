"use strict";
// Type narrowing in TypeScript is the process of refining a broad type (such as a union type like string | number or unknown) into a more specific type within a certain code block. TypeScript achieves this through control flow analysis, tracking your runtime checks (called type guards) to guarantee that operations on a variable are safe at any given point in your code.
Object.defineProperty(exports, "__esModule", { value: true });
// typeof Type Guards. 
// Best for primitive types (string, number, boolean, bigint, symbol, undefined, function). Note that typeof null and typeof [] both evaluate to "object" in JavaScript, so additional checks are needed for those.
function getChai(kind) {
    if (typeof kind === 'string') {
        return `Making ${kind} chai...`;
    }
    return `Chai order: ${kind}`;
}
function padLeft(padding, input) {
    if (typeof padding === "number") {
        // TypeScript knows 'padding' is a number here
        return " ".repeat(padding) + input;
    }
    // TypeScript knows 'padding' is a string here
    return padding + input;
}
// Truthiness Narrowing. 
// Using if (value) or Boolean(value) filters out falsy values (null, undefined, 0, "", NaN, false). Be cautious when dealing with string | null, as truthiness checks will also filter out valid empty strings ("").
function serveChai(msg) {
    if (msg) {
        return `Serving ${MIDIMessageEvent}`;
    }
    return `Serving default masala chai`;
}
function printMessage(msg) {
    if (msg) {
        // 'msg' is narrowed to string (excluding null and undefined)
        console.log(msg.toUpperCase());
    }
}
// Equality Narrowing. 
// Checking equality (===, !==, ==, !=) against literal values or other variables narrows types to their shared intersection. Using != null is a common idiom to filter out both null and undefined at once.
function orderChai(size) {
    if (size === "small") {
        return `samll cutting chai...`;
    }
    if (size === "medium" || size === "large") {
        return `make extra chai`;
    }
    return `chai order ${size}`;
}
function compare(x, y) {
    if (x === y) {
        // The only overlapping type is 'string', so both x and y are strings here
        console.log(x.toUpperCase(), y.toLowerCase());
    }
}
function move(animal) {
    if ("swim" in animal) {
        // 'animal' is narrowed to Fish
        return animal.swim();
    }
    // 'animal' is narrowed to Bird
    return animal.fly();
}
// instanceof Narrowing. 
// Checks whether an object is an instance of a specific class or constructor function. This only works for runtime classes, not TypeScript interfaces or type aliases.
function logDate(value) {
    if (value instanceof Date) {
        console.log(value.toUTCString());
    }
    else {
        console.log(value.toUpperCase());
    }
}
class KulhadChai {
    serve() {
        return `Serving Kulhad Chai`;
    }
}
class Cutting {
    serve() {
        return `Serving Cutting Chai`;
    }
}
function serve(chai) {
    if (chai instanceof KulhadChai) {
        return chai.serve();
    }
}
function isChaiOrder(obj) {
    return (typeof obj === "object" &&
        obj !== null &&
        typeof obj.type === "string" &&
        typeof obj.sugar === "number");
}
function serveOrder(item) {
    if (isChaiOrder(item)) {
        return `Serving ${item.type} chai with ${item.sugar} sugar`;
    }
    return `Serving custom chai: ${item}`;
}
function MakeChai(order) {
    switch (order.type) {
        case "masala":
            return `Masala Chai`;
            break;
        case "ginger":
            return `Ginger Chai`;
            break;
        case "elaichi":
            return `Elaichi Chai`;
            break;
    }
}
function getArea(shape) {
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
//# sourceMappingURL=type_narrowing.js.map
// In TypeScript, type inference is when the compiler automatically figures out a type based on a value, while type annotation is when you manually specify the type using a colon (:). Both provide full compile-time type safety.

// Type Inference
let drink = "chai";

let cups = Math.random() > 0.5 ? 10 : 5;

let channelName = "ChaiaurCode";

// Type Annotation
let chaiFlavour: string = "masala chai";
chaiFlavour = "Ginger tea";
// chaiFlavour = 2         Not valid

let chaiOrder: boolean;

// S1 | Typing Discipline
let count: number = 10;
// count = "Hello"; // ❌ Type error
console.log(count); // ✅ output: 10

// S2 | Typing Strength
let a: string = "5";
let b: number = 2;
// console.log(a + b); // ❌ Type error
console.log(Number(a) + b); // ✅ output: 7

// S3 | Typing Style
interface Animal {
    sound(): void;
}
class Dog implements Animal {
    sound() {
        console.log("Woof!");
    }
}
function makeSound(animal: Animal) {
    animal.sound();
}
const dog = new Dog();
makeSound(dog); // output: Woof!

// S4 | Type Inference
let x = 42;
let y: any = "Hello";
y = 10; // ✅ No error because we used 'any'
console.log(y); // output: 10

// S5 | Runtime Type Error
let num: number = 5;
let str: string = "10";
// console.log(num * str); // ❌ Type error
console.log(num * Number(str)); // ✅ output: 50

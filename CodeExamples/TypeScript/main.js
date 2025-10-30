// S1 | Typing Discipline
var count = 10;
// count = "Hello"; // ❌ Type error
console.log(count); // ✅ output: 10
// S2 | Typing Strength
var a = "5";
var b = 2;
// console.log(a + b); // ❌ Type error
console.log(Number(a) + b); // ✅ output: 7
var Dog = /** @class */ (function () {
    function Dog() {
    }
    Dog.prototype.sound = function () {
        console.log("Woof!");
    };
    return Dog;
}());
function makeSound(animal) {
    animal.sound();
}
var dog = new Dog();
makeSound(dog); // output: Woof!
// S4 | Type Inference
var x = 42;
var y = "Hello";
y = 10; // ✅ No error because we used 'any'
console.log(y); // output: 10
// S5 | Runtime Type Error
var num = 5;
var str = "10";
// console.log(num * str); // ❌ Type error
console.log(num * Number(str)); // ✅ output: 50

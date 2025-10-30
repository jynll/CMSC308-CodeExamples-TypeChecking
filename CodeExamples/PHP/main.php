<?php
// S1 | Typing Discipline
$count = 10;
$count = "Hello";
echo $count . "\n";
// output: Hello

// S2 | Typing Strength
$a = "5";
$b = 2;
echo $a + $b . "\n";
// output: 7

// S3 | Typing Style
class Dog {
    function sound() {
        echo "Woof!\n";
    }
}
function makeSound($animal) {
    $animal->sound();
}
$dog = new Dog();
makeSound($dog);
// output: Woof!

// S4 | Type Inference
$x = 42;
$y = "Hello";
$y = 10;
echo $y . "\n";
// output: 10

// S5 | Runtime Type Error
$num = 5;
$str = "10";
echo $num + $str . "\n";
// output: 15 (PHP converts string to number)
?>

// Distintas clases responden de forma diferente al mismo método siempre que compartan una interfaz o una clase base
class Animal {
  speak() {
    console.log("...");
  }
}

class Dog extends Animal {
  speak() {
    console.log("Woof");
  }
}

class Cat extends Animal {
  speak() {
    console.log("Meow");
  }
}

const animals: Animal[] = [new Dog(), new Cat()];

for (const animal of animals) {
  animal.speak(); // Woof Meow
}

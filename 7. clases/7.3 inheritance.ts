// La tipica herencia de siempre:
class Animal {
  constructor(public name: string) {
    console.log("Hola desde animal");
  }

  move() {
    console.log("Moving...");
  }
}

class Dog extends Animal {
  // Si el padre tiene constructor, debe ser llamado si o si son "super".
  constructor(public name: string) {
    super(name);
  }
  bark() {
    console.log("Woof!");
  }
}

const dog = new Dog("Firulais");

dog.move();

dog.bark();

// No se puede instanciar, es solo para heredar
abstract class Animal {
  constructor(public name: string) {}
  abstract speak(): void;

  sleep() {
    console.log("Sleeping");
  }
}

// const a = new Animal("Firulais"); // Error

// Todas las clases hijas deben implementar el método speak
class Dog extends Animal {
  speak() {
    console.log("Woof");
  }
}

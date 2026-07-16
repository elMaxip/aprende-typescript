// Una clase hija puede reemplazar al método del padre
class Animal {
  speak() {
    console.log("Some sound");
  }
}

class Dog extends Animal {
  override speak() {
    super.speak(); // Podemos llamar al método del padre, totalmente opcional.
    console.log("Woof!");
  }
}
const dog = new Dog();
dog.speak(); // "Some sound" "Woof!"

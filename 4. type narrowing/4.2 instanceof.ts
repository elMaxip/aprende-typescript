// Sirve para comprobar que un objeto fue creado mediante una clase. NO SIRVE PARA INTERFACES.

class Dog {
  bark() {
    console.log("Guau");
  }
}

class Cat {
  meow() {
    console.log("Miau");
  }
}

/* Acá la lógica será la misma que el "typeof", pero para objetos creados con clases */
function speak(animal: Dog | Cat) {
  if (animal instanceof Dog) {
    animal.bark();
  } else {
    animal.meow();
  }
}

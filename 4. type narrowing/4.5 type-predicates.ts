// Puedes crear funciones que le enseñen a TS a cómo identificar un tipo. La sintaxis es: parameter is Tipo

interface Fish {
  swim(): void;
}

interface Bird {
  fly(): void;
}

// La parte de "animal is Fish" quiere decir que si retorna true, entonces animal es un Fish
function isFish(animal: Fish | Bird): animal is Fish {
  return "swim" in animal;
}

function move(animal: Fish | Bird) {
  if (isFish(animal)) {
    animal.swim(); // TS sabe que es un Fish
  } else {
    animal.fly();
  }
}

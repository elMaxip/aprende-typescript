// Es lo que hicimos en los anteriores puntos, solo que también puede declarar funciones:
interface User {
  login(): void;
  logout(): void;
}

const user: User = {
  login() {
    console.log("Login");
  },

  logout() {
    console.log("Logout");
  },
};

// También puedes describir propiedades opcionales:
interface User2 {
  name: string;
  age?: number;
}

const a: User2 = {
  name: "Maxi",
};

const b: User2 = {
  name: "Juan",
  age: 30,
};

// También existen las propiedades de solo lectura:
interface User3 {
  readonly id: number;
  name: string;
}

const user3: User3 = {
  id: 1,
  name: "Maxi",
};

user3.name = "Juan"; // Ta bien

// user3.id = 2; // Error

// Ambos sirven para describir la forma de un dato.

interface User {
  id: number;
  name: string;
}

const user: User = {
  id: 1,
  name: "John",
};

type UserType = {
  id: number;
  name: string;
};

const userType: UserType = {
  id: 1,
  name: "Maxi",
};

/* 
    Funcionan exactamente igual, la diferencia aparece cuando aumenta la complejidad.

    Interface: pensada para objetos

    Type: puede representar cualquier tipo de dato, puede ser un objeto, pero tambien un string,
    numero, función, tupla, uniones, intersections, etc.

    Usar interface cuando se describe la estructura de un objeto.
    User type cuando necesitas construir tipos más complejos
*/

// Ejemplo de type:

type Id = string | number;

type ApiResponse<T> =
  | {
      success: true;
      data: T;
    }
  | {
      success: false;
      error: string;
    };

// DIFERENCIA IMPORTANTE: con interface puedes hacer declaration merging:

interface User2 {
  name: string;
}

interface User2 {
  age: number;
}

// Ahí automáticamente TS los une, o sea, User2 tendrá: name y age aunque los veamos separados. Se llama declaration merging.

// Con type NO funciona:
/* type User = {
    name: string;
}

type User = {
    age: number;
} */

// Declaration merging existe porque imaginate que usas una librería que tiene una interfaz y tú quieres agregarle cosas.

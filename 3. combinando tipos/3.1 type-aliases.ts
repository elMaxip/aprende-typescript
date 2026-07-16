// Un "type alias" le pone un nombre a un tipo. Se usa la palabra "type"
// En lugar de escribir esto siempre para darle un tipado y tener autocompletado
const user1: {
  id: number;
  name: string;
  email: string;
} = {
  id: 1,
  name: "John",
  email: "john@gmail.com",
};

// Podemos declarar el tipo "User"
type User = {
  id: number;
  name: string;
  email: string;
};

// Usamos el tipo "User", automáticamente nos pide completar los campos que pusimos.
const user2: User = {
  id: 1,
  name: "John",
  email: "john@gmail.com",
};

// Podemos crear aliases de cualquier tipo:
type ID = number;
let id: ID = 10;

type Price = string | number; // Quien use es tipo, podrá ser un string o number
let price: Price = "$2.499";
let price2: Price = 2499;

// Ayudan a no repetir código, pasamos de esto:
function createUser1(user: { id: number; name: string }) {}

function updateUser1(user: { id: number; name: string }) {}

// a tener código mucho más limpio:
function createUser2(user: User) {}

function updateUser2(user: User) {}

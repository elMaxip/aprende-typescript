// Consiste en específicar funciones como los parámetros y retorno
// a y b son parámetros. El ":number" indica el tipo. El que está despues de los paréntesis es el tipo de retorno
function add(a: number, b: number): number {
  return a + b;
}

// Normalmente TS infiere en el tipo de retorno, es recomendable dejar que lo haga cuando se evidente.

// Las funciones flecha también se tipan:
const multiply = (a: number, b: number): number => {
  return a * b;
};

// Parámetros opcionales: puede ser string o undefined
function greet(name?: string) {
  if (name) {
    console.log(name.toUpperCase());
  }
}
greet(); // No da error porque es opcional
greet("Maxi");

// Valores por defecto: su tipo será string
function greet2(name = "Invitado") {
  console.log(name);
}

greet2();

// Rest parameters:
function sum(...numbers: number[]) {
  return numbers.reduce((a, b) => a + b, 0);
}

sum(1, 2, 3, 4, 5, 6, 7, 8, 9);

// Las funciones también sirven como tipo:
let operation: (a: number, b: number) => number; // Quiere decir que debe ser una función de dos parámetros number y retorne number
operation = (x, y) => x + y;

// Tipado de callbacks: en este caso debe tener un argumento string y no retornar nada
function process(callback: (value: string) => void) {
  callback("Hola");
}
process((text) => {
  // a "text" se le pasa "Hola". TS sabe que será string
  console.log(text.toUpperCase());
});

// Type alias para funciones:
type Operation = (a: number, b: number) => number;
const add2: Operation = (a, b) => a + b;
const subtract: Operation = (a, b) => a - b;

// También se pueden usar interfaces, es el equivalente al alias:
interface Operation2 {
  (a: number, b: number): number;
}

// Cuando es void significa que no retorna nada:
function log(message: string): void {
  console.log(message);
}

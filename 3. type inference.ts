// Deduce el tipo de una variable
let nombre = "Diego"; // TS infiere que es un 'string'
// nombre = 42;       // Error: Tipo 'number' no es asignable a 'string'

// Best common type: Cuando creas un arreglo con múltiples tipos de datos,
// TypeScript analiza todos los elementos y busca un tipo común que pueda
// englobar a todos.
let lista = [1, 2, null]; // TS infiere que el tipo es: (number | null)[]

// Inferencia contextual
// TS ya sabe que 'evento' es un MouseEvent por el contexto de window.onclick
window.onclick = function (evento) {
  console.log(evento.button); // Válido, no necesitas tipar 'evento'
};

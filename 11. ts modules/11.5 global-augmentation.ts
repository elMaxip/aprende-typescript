/* 
    Esto también significa extender, pero ahora el objetivo es el ámbito global.
    Si quieres agregar un método a un Array en JS bastaría con:
*/

Array.prototype.first = function () {
  return this[0];
};

// Pero TS diría que ese método no existe, entonces hacemos:

declare global {
  interface Array<T> {
    first(): T;
  }
}

// También podemos agregar variables globales:
declare global {
  var API_URL: string;
}
console.log(API_URL);

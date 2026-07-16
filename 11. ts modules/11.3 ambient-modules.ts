// Le dice a TS: existe un módulo aunque yo no tenga su implementación. Normalmente aparecen en los archivos .d.ts

// Supongamos una libreria JS viaja: calculadora.js
function sum(a: any, b: any) {
  // Ignora los "any", digamos que no existen, es para que TS no se queje.
  return a + b;
}

// Esa función está en JS, no tiene tipado. Entonces creamos un archivo "calculator.d.ts" y ponemos:
declare module "calculator" {
  export function sum(a: number, b: number): number;
}

// Ahora TS entiende que recibe dos argumentos number y retorna number aunque nunca vio el código

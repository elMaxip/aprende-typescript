/* 
    Es el sistema moderno. Un archivo se convierte en módulo cuando tiene al menos un export o import.
*/

// Por ejemplo: en math.ts tengo:

export function sum(a: number, b: number) {
  return a + b;
}

// Luego en app.ts tengo:
/* import { sum } from "./math"; */

console.log(sum(2, 3));

// Cada archivo tiene su propio ámbito (scope). Las variable no contaminan el resto del proyecto.

/* 
 a.ts
const name = "Maxi";

 b.ts
const name = "Juan"; // No hay conflicto
*/

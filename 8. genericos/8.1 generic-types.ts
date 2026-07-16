// Permite crear funciones, clases, o tipos que funcionan con cualquier tipo de dato sin perder el tipado
// Sin genericos habría que hacer esto para cada tipo de dato:
function firstNum(numbers: number[]): number {
  return numbers[0];
}
function firstStr(strings: string[]): string {
  return strings[0];
}
function firstBool(booleans: boolean[]): boolean {
  return booleans[0];
}

// Se puede hacer esto: pero PIERDES TODA LA INFO. No hay autocompletado.
function firstAny(array: any[]): any {
  return array[0];
}

/* 
    La sintaxis es:
        function nombre<T>(param: T): T
    
    Quiere decir que no sabe qué tipo será. Lo decidirá cuando llame la función
*/

function first<T>(array: T[]): T {
  return array[0];
}
// number
const number = first([1, 2, 3]);

// string
const text = first(["Hola", "Mundo"]);

// boolean
const bool = first([true, false]);

/* 
    Puedes cambiar la "T" por cualquiera, pero existe una convención:

        T → Type
        K → Key
        V → Value
        E → Element
*/

// Otro ejemplo: devuelve exactamente lo que recibe:
function identity<T>(value: T): T {
  return value;
}
// number
const a = identity(10);

// string
const b = identity("Hola");

// boolean
const c = identity(true);

// Genéricos con varios tipos:
function pair<T, U>(first: T, second: U) {
  return {
    first,
    second,
  };
}
const result = pair("Maxi", 20);

/* 
    TS va a inferir:

    {
        first: string;
        second: number;
    }
*/

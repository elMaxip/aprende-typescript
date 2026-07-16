// Nativo de JS, sirve para obtener o distinguir el tipo de valor, solo funciona con primitivos
function print(value: string | number) {
  if (typeof value === "string") {
    console.log(value.toUpperCase());
  } else {
    console.log(value.toFixed(2));
  }
}

/* 
    Ts entiende que dentro del primer bloque del condicional, el valor será un string, por lo tanto
    podemos usar sus propiedades, y dentro del else, sabe que es un number. Esto sucede porque la función
    solo acepta esos dos tipos. ESTO NO FUNCIONA CON CLASES.
*/

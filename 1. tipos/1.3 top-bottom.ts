// Top type: un tipo que puede contener cualquier tipo de valor
// Any: acepta cualquier valor
let variableCualquiera: any = "Hola";
variableCualquiera = 42; // Válido
variableCualquiera.metodoInexistente(); // Válido para TS, pero fallará en el navegador

// Unknow: igual que any, pero no te deja usarlo hasta que compruebes qué valor es
let valorDesconocido: unknown = "Hola Mundo";

// valorDesconocido.toUpperCase(); // Error: TS no te deja usarlo directamente.

if (typeof valorDesconocido === "string") {
  // Aquí dentro, TS ya sabe que es un string seguro
  console.log(valorDesconocido.toUpperCase()); // Válido
}

// Bottom types: no representa ningun valor posible.
// Never: tipo de valor que nunca deberían existir o situaciones que nunca van a ocurrir
// Caso 1: Nunca retorna un valor común, solo rompe el flujo
function lanzarError(mensaje: string): never {
  throw new Error(mensaje);
}

// Caso 2: Control exhaustivo de tipos
type Transporte = "avion" | "barco";

function viaja(medio: Transporte) {
  switch (medio) {
    case "avion":
      return "Volando";
    case "barco":
      return "Navegando";
    default:
      // Si añades un nuevo medio a 'Transporte' (ej. "tren") y olvidas poner su 'case',
      // TS te dará un error aquí porque 'medio' ya no será 'never'.
      const _chequeoExhaustivo: never = medio;
      return _chequeoExhaustivo;
  }
}

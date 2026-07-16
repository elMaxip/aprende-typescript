// Sin overloading:
function double1(x: number | string): number | string {
  if (typeof x === "number") {
    return x * 2;
  }

  return x + x;
}

// Cuando lo llames, dice que la variable es string o number, eso no sirve mucho, queremos algo más específico:
const a = double1(5);

// Con overloading:
// Estos son firmas (signatures), no deben tener cuerpo
function double2(x: number): number;
function double2(x: string): string;

// Acá se crea una única implementación la cual debe ser capaz de manejar todos los casos
function double2(x: number | string) {
  if (typeof x === "number") {
    return x * 2;
  }

  return x + x;
}

const a2 = double2(5); // Ahora sabe que retorna un number
const a3 = double2("Hola"); // Ahora sabe que retorna un string

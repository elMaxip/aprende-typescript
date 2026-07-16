// permite verificar que un objeto cumpla con una interfaz o tipo, pero
// conservando el tipo exacto y detallado del objeto original, en lugar
// de ensancharlo

type Color = string | { r: number; g: number; b: number };

// Usamos 'satisfies' para validar que cumpla la regla de componentes
const tema = {
  primario: "red",
  secundario: { r: 0, g: 255, b: 0 },
} satisfies Record<string, Color>;

// Gracias a 'satisfies', TS sabe exactamente que 'primario' es un string
// y te permite usar métodos de string directamente:
console.log(tema.primario.toUpperCase()); // Válido y seguro

// Si hubieras usado ': Record<string, Color>', TS pensaría que 'primario'
// podría ser un objeto, y te daría un error al intentar usar .toUpperCase()

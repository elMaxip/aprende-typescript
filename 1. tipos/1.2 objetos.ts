// Interfaz: es un contrato para un objeto, un objeto debe cumplir lo que tiene su interfaz
interface Mascota {
  nombre: string;
  edad: number;
}

interface Perro extends Mascota {
  raza: string; // Hereda 'nombre' y 'edad'
}

const miPerro: Perro = { nombre: "Toby", edad: 3, raza: "Labrador" };

// Clase
class Contador {
  private cuenta: number = 0; // Solo accesible dentro de la clase

  incrementar(): void {
    this.cuenta++;
  }

  obtenerValor(): number {
    return this.cuenta;
  }
}

const miContador = new Contador();
miContador.incrementar();

// Enum:
enum EstadoPedido {
  Pendiente = "PENDIENTE",
  Enviado = "ENVIADO",
  Entregado = "ENTREGADO",
}

let estadoActual: EstadoPedido = EstadoPedido.Enviado;

// Array: una lista de valores
const numeros: number[] = [];
const nombres: Array<string> = ["Ana", "Luis"];

numeros.push(5); // Válido
// numeros.push("seis"); // Error: Tipo string no asignable a number

// Object: representa cualquier valor que no sea primitivo
let datos: object;
datos = { id: 10, rol: "admin" }; // Válido porque es un objeto

// console.log(datos.rol); // Error: La propiedad 'rol' no existe en el tipo 'object'. Aunque nosotros sí la veamos, TS no sabe qué tiene.

// Tupla: Un arreglo que tiene número fijo de elementos y cada posición tiene un tipo de dato conocido
// Una tupla que siempre debe tener un string en la pos 0 y un number en la pos 1
let usuarioConId: [string, number];

usuarioConId = ["Carlos", 4522]; // Válido
// usuarioConId = [4522, "Carlos"]; // Error: Los tipos no coinciden en el orden

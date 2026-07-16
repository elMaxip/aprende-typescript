/* 
    La compatibilidad de tipos en TS se base en el tipado estructural (también 
    conocido como Duck Typing o "Tipado Pato": si camina como pato y grazna
    como pato, entonces es un pato).
*/

interface Punto2D {
  x: number;
  y: number;
}

interface Punto3D {
  x: number;
  y: number;
  z: number;
}

let puntoBásico: Punto2D;
let puntoAvanzado: Punto3D = { x: 10, y: 20, z: 30 };

// Punto3D tiene 'x' e 'y', que es todo lo que Punto2D pide.
puntoBásico = puntoAvanzado;

// Compatibilidad de funciones: el orden de los parámetros y tipos de retorno importan.
// Una función que recibe menos parámetros puede asignarse a una que espera más porque
// ignora los que sobren.

let hacerLog = (a: number) => console.log(a);
let calcular = (a: number, b: number) => a + b;

// hacerLog puede tomar el lugar de calcular porque no romperá la ejecución
// ignorando el segundo parámetro. El caso inverso daría un error.

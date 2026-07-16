function printLength<T>(value: T) {
  // console.log(value.length); // TS se queja porque no todos los tipos tienen ".length"
}

// Hay que decirle que acepte cualquier tipo, solo si tiene la propiedad .length, eso se llama constraint.
// La sintaxis es "<T extends Algo>", significa que T debe cumplir esta forma.

interface HasLength {
  length: number;
}

function printLength2<T extends HasLength>(value: T) {
  console.log(value.length);
}

// Todos tienen una propiedad length
printLength2("Hola");
printLength2([1, 2, 3]);
printLength2({
  length: 100,
});

// Pero esto no:
// printLength2(50); // Error

// Constraint con objetos:
interface User {
  name: string;
}

function greet<T extends User>(user: T) {
  console.log(user.name);
}

// Funciona porque al menos tiene lo requerido
greet({
  name: "Maxi",
  age: 20,
});

// Esto falla porque no cumple nada:
/* greet({
    age: 20
}); */

// Constraint con keyof: acá le decimos que acepte T y que K sean las claves de T
function getValue<T, K extends keyof T>(obj: T, key: K) {
  return obj[key];
}

const user = {
  name: "Maxi",
  age: 19,
};

let namee = getValue(user, "name"); // TS sabe que es un string

// Constraint multiples:
interface Identifiable {
  id: number;
}

interface Named {
  name: string;
}

// Ahora el objeto necesita ambas propiedades
function print<T extends Identifiable & Named>(obj: T) {
  console.log(obj.id);
  console.log(obj.name);
}

// Un ejemplo real: en vez de tener varios type alias de response para el backend, tenemos un ApiResponse que recibe un genérico
interface Product {}

interface Post {}

// En vez de tener esto (que feo por dios)
/* type UserResponse = {
    data: User;
};

type ProductResponse = {
    data: Product;
};

type PostResponse = {
    data: Post;
}; */

// Tenemos:
type ApiResponse<T> = {
  success: boolean;
  data: T;
};

// Y la usamos así:
type UserResponse = ApiResponse<User>;
type ProductResponse = ApiResponse<Product>;
type PostResponse = ApiResponse<Post>;

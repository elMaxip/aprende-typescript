// Este operador obtiene las claves de un objeto
// Supongamos que tener un type alias "User"
type User = {
  id: number;
  name: string;
  age: number;
};

// Si hacemos esto:
type UserKeys = keyof User;

/* 
    Ts genera automáticamente:
    type UserKeys =
        "id"
        | "name"
        | "age"; 
*/

// Sirve para este tipo de casos:
function getProperty(obj: User, key: keyof User) {
  return obj[key];
}

// getProperty(user, "salary");

// También podemos usar genéricos:
function getProperty2<T>(obj: T, key: keyof T) {
  return obj[key];
}

const person = {
  name: "Maxi",
  age: 19,
};

getProperty2(person, "name");

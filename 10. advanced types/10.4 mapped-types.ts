/* 
    Recorren todas las propiedades de un tipado. Sintaxis:

        {
            [K in keyof T]: ...
        }
*/

type User = {
  name: string;
  age: number;
};

type Optional<T> = {
  [K in keyof T]?: T[K];
};

type UserOptional = Optional<User>;

/* 
    resultado:
        {
            name?: string;
            age?: number;
        }
*/

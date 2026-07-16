/* 
    Como su nombre indica, es tipado con condiciones. Sintaxis:

        T extends U
            ? A
            : B
*/

type IsString<T> = T extends string ? true : false; // Si T extiende de un string es verdadero, si no falso

type A = IsString<string>; // true

type B = IsString<number>; // false

// Otro ejemplo:
type Message<T> = T extends string ? "es texto" : "no es texto";

// Extraer tipos: supongamos que queremos obtener el tipo de id
type User = {
  id: number;
};

type Id<T> = T extends { id: infer U } ? U : never; // "infer" indica que TS descubra ese tipo
type A2 = Id<User>;

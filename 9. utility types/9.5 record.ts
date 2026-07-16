// Sirve para crear un objeto donde el primer valor es la clave y el segundo su valor

type Scores = Record<string, number>; // Las llaves serán un string y su valor un number

/* 
    equivale a:
    type Scores = {
        [key: string]: number;
    }
*/

const scores: Scores = {
  Juan: 100,
  Pedro: 90,
  Ana: 85,
};

// También puedes limitar las claves o valores:
type Days = "mon" | "tue" | "wed";

type Calendar = Record<Days, boolean>;

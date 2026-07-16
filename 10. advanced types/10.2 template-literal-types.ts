/* 
    Son como los template string de JS: `Hola ${nombre}`. Pero enfocado a los tipos.
*/

type Direction = "left" | "right";

type Eventt = `move-${Direction}`;

/* 
    equivalente a:
    type Event =
        | "move-left"
        | "move-right";
*/

type Size = "sm" | "md" | "lg";

type Color = "red" | "blue";

type Class = `${Size}-${Color}`;

/* 
    equivale a:
        "sm-red"
        "sm-blue"
        "md-red"
        "md-blue"
        "lg-red"
        "lg-blue"
*/

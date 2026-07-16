// Quita tipos de una unión
type A = "a" | "b" | "c";
type B = Exclude<A, "a">;

/* 
    equivale a:
        type B = "b" | "c";
*/

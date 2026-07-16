// Extrae los tipos comunes
type A = "a" | "b" | "c";
type B = Extract<A, "a" | "c">;

/* 
    equivale a:
        type B = "a" | "c"
*/

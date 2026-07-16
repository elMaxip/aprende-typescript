// Obtiene el valor que devuelve una promise
type A = Awaited<Promise<string>>; // Será un string

// Tambien sirve con promises anidadas:
type B = Awaited<Promise<Promise<number>>>; // number

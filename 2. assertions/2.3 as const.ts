// Le indica a TS que transforme un objeto o arreglo a una estructura inmutable
// Sin 'as const', 'roles' sería un string[] común
const config = {
  rol: "admin",
  puerto: 8080,
} as const;

// config.rol = "usuario"; // Error: Es de solo lectura
// Su tipo exacto ahora es: { readonly rol: "admin"; readonly puerto: 8080; }

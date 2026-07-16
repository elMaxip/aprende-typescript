// Obtiene una tupla con los parámetros de la función
function login(user: string, password: string) {}
type Params = Parameters<typeof login>; // [string, string]

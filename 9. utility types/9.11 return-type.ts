// Obtiene el tipo de retorno de una función
function getUser() {
  return {
    id: 1,
    name: "Juan",
  };
}
type User = ReturnType<typeof getUser>;
/* 
    {
        id: number;
        name: string;
    }
*/

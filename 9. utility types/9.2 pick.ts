// Selecciona algunas propiedades
type User = {
  id: number;
  name: string;
  email: string;
};

type PublicUser = Pick<User, "name" | "email">;

/* 
    equivale a:
    type PublicUser = {
        name: string;
        email: string;
    }
*/

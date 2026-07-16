// Quita propiedades
type User = {
  id: number;
  name: string;
  email: string;
};

type UserWithoutId = Omit<User, "id">;

/* 
    equivale a:
    {
        name: string;
        email: string;
    }
*/

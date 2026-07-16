// Son como funciones pero para los tipos. Los modifican y nos ahorra código.

// Partial: convierte todo a opcional
type User = {
  id: number;
  name: string;
};

type UpdateUser = Partial<User>;

/* 
    equivale a:
    type UpdateUser = {
        id?: number;
        name?: string;
    }
*/

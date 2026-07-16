// Hace que ninguna propiedad pueda modificarse
type User = Readonly<{
  id: number;
  name: string;
}>;

const user: User = {
  id: 1,
  name: "Juan",
};

// user.name = "Pedro"; // Error

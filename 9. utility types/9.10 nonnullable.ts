// Elimina null y undefined
type User = string | null | undefined;
type CleanUser = NonNullable<User>; // string

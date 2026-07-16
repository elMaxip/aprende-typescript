// Obtiene el tipo de las instancias de una clase
class User {
  name = "";
}
type UserInstance = InstanceType<typeof User>; // User

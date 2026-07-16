/* 
    Agrega comportamientos a clases y sus miembros sin modificar el código directamente.
    Se usa mucho en frameworks, pero fuera de estos es raro usarlos.
*/

function Logger(target: Function) {
  console.log("Clase creada: ", target.name);
}

@Logger // Siempre empieza con "@". Es como si hiciera "Logger(User)". No hace falta crear el objeto, se ejecuta cuando la clase es definida
class User {}

// También se pueden decorar métodos, propiedades, getters y setters y parámetros. Tambien puede modificar cosas, recibir argumentos

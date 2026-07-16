// Se usa el signo de "!" despues de una variable para decirle a TS que ese valor no es null ni undefined.
let usuarioId: string | null = "123";

// Le aseguras al compilador que no vendrá vacío
console.log(usuarioId!.toUpperCase());

// Si 'obtenerId()' llega a devolver null, el código fallará en el navegador

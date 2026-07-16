// TS usa comparaciones para deducir tipos: ===, !==, == y !=.

function print(x: string | number, y: string | boolean) {
  if (x === y) {
    /* 
            ¿Qué tipo tienen? Ya que ambos pueden ser un string y 
            usar un "===" que compara tipos, dentro de este bloque 
            será un string si o si
        */
  }
}

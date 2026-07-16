/* 
    JS considera algunos valores como falsy (falsos):
        false
        0
        -0
        0n
        ""
        null
        undefined
        NaN
    
    Todo los demás es truthy
*/

/* 
    Si "text" es un string, por ende un truthy (si no es ""), pasará el condicional, por ende será un string.
    El undefined al ser falsy, no pasará el condicional, por lo que la única forma de que llegue
    dentro del bloque de la condición es que sea un string.
*/
function print(text: string | undefined) {
  if (text) {
    console.log(text.toUpperCase());
  }
}

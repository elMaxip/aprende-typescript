// Combina el 'as' con el supertipo 'any'. Le dice a TS que deje hacer lo que quiera con esa variable
const datosApi = { precio: 100 };

// Forzamos a TS a ignorar que 'email' no existe en el objeto
(datosApi as any).enviarEmail(); // Compila sin quejas, pero fallará al ejecutarse

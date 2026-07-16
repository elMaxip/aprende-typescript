// Permite indicarle a TS que confíe en el tipo de variaable aunque no puedas deducirlo o tienes otro
// TS solo sabe que devuelve un 'Element' genérico
const miInput = document.getElementById("edad-usuario") as HTMLInputElement;

// Ahora puedes usar propiedades específicas de un input sin errores
miInput.value = "25";

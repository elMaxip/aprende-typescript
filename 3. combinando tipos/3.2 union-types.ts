// Una unión signfica que PUEDE ser este o ESTE otro
type ID2 = string | number;

// "id" podrá ser string o number
let id: ID2;
id = 15;
id = "ABC";

// pero no puede ser:
// id = true

type Status = "loading" | "success" | "error";

let windowStatus: Status;
windowStatus = "loading";
windowStatus = "success";
// windowStatus = "banana"; // Da error

// También se puede unir objetos:
type Perro = {
  ladrar(): void;
};

type Gato = {
  maullar(): void;
};

type Animal = Perro | Gato;
let animal: Animal = {
  ladrar: function () {},
};

// Ts no sabe si es Perro o Gato, hay que comprobar para usar sus propiedades
if ("ladrar" in animal) {
  animal.ladrar();
}

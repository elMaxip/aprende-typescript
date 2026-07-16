// Significa que DEBE cumplir ambos
type Persona = {
  nombre: string;
};

type Empleado = {
  salario: number;
};

type Trabajador = Persona & Empleado;

const trabajador: Trabajador = {
  nombre: "John",
  salario: 350000,
};

// En JS una función también es un objeto:

function counter1() {}

counter1.value = 0;
counter1.reset = () => {};

// Eso significa que una función puede tener propiedades. Los hybrid types sirven para describir ese tipo de objetos
interface Counter {
  (): number;
  count: number;
  reset(): void;
}

const counter = (() => {
  return counter.count++;
}) as Counter;

counter.count = 0;

counter.reset = () => {
  counter.count = 0;
};

// Ahora podemos hacer:
counter();

counter();

console.log(counter.count);

counter.reset();

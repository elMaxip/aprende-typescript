// El método que se ejecuta cuando se hace new:
class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

const p = new Person("John", 19);

console.log(p.name); // John

// TS tiene un atajo para esto, el resultado es el mismo que el de arriba:
class Person2 {
  constructor(
    public name: string,
    public age: number,
  ) {}
}

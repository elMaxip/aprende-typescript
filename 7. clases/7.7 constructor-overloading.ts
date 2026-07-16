// En java, c++, etc. Puedes tener varios constructores en la misma clase. En TS no existe eso, pero se puede declarar varias firmas.

class Person {
  name: string;
  age: number;

  constructor(name: string);
  constructor(name: string, age: number);

  constructor(name: string, age?: number) {
    this.name = name;
    this.age = age ?? 0;
  }
}

new Person("Maxi");
new Person("Maxi", 19);

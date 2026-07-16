// Controla quién puede acceder a una propiedad o método
// Se puede acceder desde afuera
class Person {
  constructor(
    public name: string, // Se puede omitir "public" si se usa el método tradicional
  ) {}
}
const p = new Person("Maxi");
console.log(p.name);

// Privado: No se puede acceder desde afuera
class BankAccount {
  private balance = 0;

  deposit(amount: number) {
    this.balance += amount;
  }

  showBalance() {
    console.log(this.balance);
  }
}
const account = new BankAccount();
account.deposit(100);
account.showBalance();
// account.balance; // Error pq es privado

// Protected: las clases hijas sí pueden acceder
class Animal {
  protected name: string;

  constructor(name: string) {
    this.name = name;
  }
}

class Dog extends Animal {
  bark() {
    console.log(`${this.name} says woof`);
  }
}

const dog = new Dog("Firulais");
dog.bark();

// dog.name; // Error

// Readonly: solo puede asignarse una vez
class User {
  readonly id: number;

  constructor(id: number) {
    this.id = id;
  }

  // Se puede usar el atajo
  /* constructor(
        public readonly id: number
    ) {} */
}

const user = new User(10);
// user.id = 20; // Error

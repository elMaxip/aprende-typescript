// Las interfaces pueden heredar de otras interfaces:
interface Animal {
  name: string;
}

interface Pet {
  owner: string;
}

interface Dog extends Animal, Pet {
  breed: string;
}

const dog: Dog = {
  name: "Firulais",
  breed: "Golden",
  owner: "John",
};

// Type tambien puede extender, pero no usa "extends":
type Animal2 = {
  name: string;
};

type Pet2 = {
  owner: string;
};

type Dog2 = Animal &
  Pet & {
    breed: string;
  };

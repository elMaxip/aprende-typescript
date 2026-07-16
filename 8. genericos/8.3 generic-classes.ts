class Storagee<T> {
  private items: T[] = [];

  add(item: T) {
    this.items.push(item);
  }

  getAll() {
    return this.items;
  }
}
const numbers = new Storagee<number>();

numbers.add(10);
numbers.add(20);

const names = new Storagee<string>();

names.add("Maxi");
names.add("Juan");

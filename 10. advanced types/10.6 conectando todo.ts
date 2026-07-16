type Getter<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};

type User = {
  name: string;
  age: number;
};

/*  
    {
        getName(): string;
        getAge(): number;
    } 
*/

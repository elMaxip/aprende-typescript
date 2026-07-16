// Un tipo puede referenciarse a si mismo:

type Folder = {
  name: string;
  children: Folder[];
};

// Algo muy loco es que funciona con conditional types:
type Flatten<T> = T extends Array<infer U> ? Flatten<U> : T;

/* 
    si tienes: number[][][], obtienes: number. Va pelando capas de arrays hasta que no quedan
*/

// Los genericos tambien funcionan con los types

type Responsee<T> = {
  success: boolean;
  data: T;
};

const user: Responsee<string> = {
  success: true,
  data: "Maxi",
};

const score: Responsee<number> = {
  success: true,
  data: 100,
};

// Los literal types significan que un tipo puede ser un valor exacto, no simplemente uno general

// En vez de decir:
let color: string;

color = "red";
color = "blue";
color = "verde";

// Puedes restringirlo:
let color2: "red"; // Solo puede ser "red"

color2 = "red"; // Ta bn
// color2 = "blue"; // Error

// Tambien puedes hacer un conjunto:
type Direction = "left" | "right" | "up" | "down";

let dir: Direction;

dir = "left";
dir = "up";
// dir = "banana"; // Error

// Se usan principalmente para representar estados

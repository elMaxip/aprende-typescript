// "Argumentation significa ampliar. Puedes agregar cosas a un namespace"
// En un archivo tienes:
namespace Geometry {
  export function circle() {}
}

// En otro archivo tienes:
namespace Geometry {
  export function square() {}
}

// El namespace se extendió
Geometry.circle();
Geometry.square();

/* 
    Antes de ES Modules, JS no tenía import ni export. Por esa misma razón, TS inventó los namespaces.
*/

namespace Geometry {
  export function area(radius: number) {
    return Math.PI * radius ** 2;
  }
}

// Se pueden usar en cualquier parte del proyecto de esta forma:
Geometry.area(10);

// Incluso se puede dividir entre varios archivos y tener exactamente lo mismo:

// circle.ts
namespace Geometry {
  export function circle() {}
}

// square.ts
namespace Geometry {
  export function square() {}
}

Geometry.circle();
Geometry.square();

// Hoy casi nunca se usan, los módulos (import/export) lo reemplazarón por completo.

//2.1
const jedi = { nombre: "Luke Skywalker", edad: 19 };
jedi.edad = 25;
console.log(jedi);
//2.2
const nombre = "Leia";
const apellido = "Organa";
const edad = 20;
console.log(
  "Soy " +
    nombre +
    " " +
    apellido +
    ", tengo " +
    edad +
    " años y soy una princesa de Alderaan"
);
// AL FORMARTEAR, EL APARTADO 2 SE HA PUESTO EN BLOQUE PERO INICIALMENTE NO LO HICE COMO SE MUESTRA.
//2.3
const sable1 = { nombre: "Shoto de Yoda", precio: 1500 };
const sable2 = { nombre: "Sable de Darth Vader", precio: 2000 };
const total = sable1.precio + sable2.precio;
console.log(total);
//2.4
let precioBaseGlobal = 10000;
precioBaseGlobal = 25000;
const nave1 = { nombre: "Ala-x", precioBase: 50000, precioFinal: 60000 };
const nave2 = {
  nombre: "Halcón Milenario",
  precioBase: 70000,
  precioFinal: 80000,
};
// NAVE2 TAMBIÉN SE MODIFICÓ AL FORMATEAR
nave1.precioBase = nave1.precioBase + precioBaseGlobal;
nave1.precioFinal = nave1.precioBase;
console.log(nave1.precioFinal);
nave2.precioBase = nave2.precioBase + precioBaseGlobal;
nave2.precioFinal = nave2.precioBase;
console.log(nave2.precioFinal);

//Ejercicio 1 arreglos
var productos=["lapices","plumas","goma","sacapuntas","colores","cuadernos"];
console.log(productos);
productos.push("pegamento","tangram");
console.log(productos);
productos.pop();
console.log(productos);
productos.forEach(function(producto){
    console.log(producto);
});

//Ejercicio 2

var estudiante= {
nombre:"Pablo",
carrera:"Licenciatura en ingeniería en software",
edad:34,
promedio:8.28
};
console.log(estudiante);
estudiante.semestre=10;
estudiante.universidad="UACM";
console.log(estudiante);

var clave= Object.keys(estudiante);
console.log(clave);

var valor= Object.values(estudiante);
console.log(valor);
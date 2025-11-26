//Errores en el ejercicio 1
/*
1.- si es paso por valor :
- var nombre deberia dentro de la función y devolver el nombre de Juan
- imprimir la función nombre sin el console.log
2.- Si es por referencia:
-En la función imprimirNombre declarar var nombre dentro de los parentesis
-en el console.log deberia de ir con apostrofe y con llaves la variable nombre
-declarar la variable apellido afuera de la función
-la función imprimirNombre debería de mandar el valor de apellido 
*/ 

//Solución 1

function imprimirNombre(){
    var nombre= "Juan";
    console.log(`${nombre}`);
}

imprimirNombre();

function imprimirApellido(nombre){
    console.log(`${nombre}`);
}

var apellido= "Perez";
imprimirApellido(apellido);

/*
Error en el problema dos
-Solo en var se puede modificar las variables
-Const va generar error en la misma variable
Declarar como var o en const poner un nombre diferente
*/

var edad=30;
edad=35;
console.log(edad);

/*
Error en el problema 3:
- Solo imprimir el for, omitir el site function
-Declarar var i
*/
var i;
for (i=0; i<5;i++){
    console.log(i);
}

/*
Error el el programa 4
- Ponerlo como var y eliminar al imprimir leche por pan
-declararlo como nombres  de asignacion diferentes a las variables
- en el let asignarle otro nombre al valor de pan
*/
let producto = 'leche';
let comida= 'pan';
console.log(`${producto} con ${comida}`);
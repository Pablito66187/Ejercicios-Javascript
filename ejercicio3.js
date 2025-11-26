//Ejercicio 1 practica 3
function Esnumero(num){
    if(isNaN(num) || num==Infinity){
     return false;   
    }else(isFinite(num))
    {
        return true;
    }
}

console.log(Esnumero("anbbs"));
console.log(Esnumero(233));
console.log(Esnumero(2.887978697657644534383E+879966568585858));


//Ejercicio 2 suma de dos numeros
function Suma_dosnumeros(num1,num2){
    if(isNaN(num1) || isNaN(num2)){
        return NaN;
    }else if(num1==Infinity || num2 == Infinity){
        return Infinity;
    }else{
        return num1+num2;
    }
}

suma1= Suma_dosnumeros(12.4, "trrgs");
console.log(suma1);
suma2=Suma_dosnumeros(8979896262766892E-789786968262,7.90278728696897E+988962666);
console.log(suma2);
suma3=Suma_dosnumeros(1.9,2.87);
console.log(suma3);

//Funcion Division

function division(a,b){
    if(b==0){
        return Infinity;
    }else{
        return a/b;
    }
}

console.log(division(8.0,4.0));
console.log(division(7.0,0.0));


// Ejercicios Funciones

//Funciones Cadenas

var hola = "Hola Mundo amigos del taller de Javascript";
console.log("La letra de la frase Hola Mundo es:"+hola.charAt(0));
console.log("La letra de la frase Hola Mundo es:"+hola.charAt(7));
console.log("La letra de la frase Hola Mundo es:"+hola.charAt(89));


separador= hola.split('',15);
console.log(separador);

var hola1 = "Hola ;a ;todos; los; del; taller; de; tecnologias";
separar =hola1.split(/\s*;\s*/);
console.log(separar);

//Funciones Arrays

var programas =["Php","Java","Python","C","C#","C++"];
programas.push("Javascript","HTML","CSS");
console.log(programas);
programas.pop();
console.log(programas);

//Funciones Objetos

const fruits = ["Banana", "Orange", "Apple", "Mango"];
const keys = Object.keys(fruits);
console.log(keys);

const person = {
    firstName : "John",
    lastName : "Doe",
    age : 50,
    eyeColor : "blue"
  };
  
  let text = Object.values(person);

  console.log(text);

let str1 = "5 - 3 + 2 * 5"; // str1 = 20
let str2 = "123 / 3 + 4 * 0.5 - 55 + 1"; // str2 = -31,5

let arr1 = str1.split(' ');
let arr2 = str2.split(' ');

function result(arr) {
  let tot = 0;
  let _num = 0;
  let sig = '';
  arr.forEach((e) => {
          if (tot==0) { 
              tot = Number(e);
          } else {
              if (e == '+' || e == '-' || e == '*' || e == '/') {
                 sig = e;
              } else {
                  _num = Number(e);
                  if (sig=='+') {
                      tot += _num
                  } else if (sig=='-') {
                      tot -= _num
                  } else if (sig=='*') {
                      tot *= _num
                  } else if (sig=='/') {
                      tot /= _num
                  }
              };
          }
  });
  console.log(tot);
}
result(arr1);
result(arr2);
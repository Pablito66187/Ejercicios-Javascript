/* Practica 7 ejercicio 1 */

var i;
for(i=0;i<=100;i=i+2){
    console.log(i);
}

/* Ejercicio 2 par e impar*/
function par_impar(numero){
    if(numero%2 ==0){
        console.log("Es par")
    }else{
        console.log("Es impar")
    }
}

par_impar(3);
par_impar(8);

/*Ejercicio 3 divisibilidad entre 5 y 3 */

var j=1;
while(j<=100){
    if
    (j%3==0 && j%5==0){
        console.log("FizzBuzz");
    }else if(j%3==0){
        console.log("Fizz");
    }else if(j%5==0){
        console.log("Buzz");
    }else{
        console.log(j);
    }
    j=j+1;
}
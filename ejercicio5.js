function longitud(centimetros){
    var metros;
    if(centimetros<=0 || centimetros==Infinity){
        console.log("No hay medidas negativas ni al infinito");
      return NaN;
    }else{
    metros= centimetros/100;
    console.log("El valor equivalente es de:"+metros+"m");
    return metros;
    }
}

function litros(centilitros){
    var litros;
    if(centilitros<=0 || centilitros==Infinity){
        console.log("No hay medidas negativas ni al infinito");
      return NaN;
    }else{
    litros= centilitros/100;
    console.log("El valor equivalente es de:"+litros+"L");
    return litros;
    }
}

function kilogramo(gramos){
    var kilogramo;
    if(gramos<=0 || gramos==Infinity){
        console.log("No hay medidas negativas ni al infinito");
      return NaN;
    }else{
    kilogramo= gramos/100;
    console.log("El valor equivalente es de:"+kilogramo+"kg");
    return litros;
    }
}

long1= longitud(80);
long2=longitud(-3.4);
long3=longitud(-232984974E+23983279023772893);

centi1=litros(800);
centi2=litros(-98.0);
centi3=litros(8342094332E-927272732323);

kilo1=kilogramo(980);
kilo2=kilogramo(-87.287);
kilo3=kilogramo(2093729030723E+938721377312);
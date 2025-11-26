


function esNumero(cadenanum){
    try {
        
        if(Number(cadenanum)== parseInt(cadenanum)){
                console.log(Number(cadenanum));
        }else{
        throw new Error("error en la cadena");
        }
    } catch(err)
 {
        console.log(err.message);
    }
}

esNumero("123445");
esNumero("889");
esNumero("$)##)$67WE");
esNumero("SJDWERWER");

//funcion si la cadena es vacia

function CadenanoVacia(cadena){
    try{
        if(cadena != " " && cadena != null){
            console
            .log("La cadena es:",cadena)
        }else{
            throw new Error("Cadena vacía o nula");
        }
    }catch(err){
        console.log(err.message);
    }
}

CadenanoVacia("7663232");
CadenanoVacia("Pedro");
CadenanoVacia(null);
CadenanoVacia(" ");
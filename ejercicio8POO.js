Producto = function (nombre, precio , inventario){
 this.nombre= nombre;
 this.precio=precio;
 this.inventario=inventario;
 this.total= function(){
   
    this.total= this.precio * this.inventario;
 }

 this.imprimir= function(){
    console.log("Nombre:",this.nombre);
    console.log("Precio:$",this.precio);
    console.log("Inventario:",this.inventario);
    console.log("Total:$",this.total);
 }

}

var miproducto = new Producto ("Camisa",25.0,50.0);
console.log("Información del producto 1:");
miproducto.total();
miproducto.imprimir();
export class Producto{

    nombre = ""
    precio = 0
    cantidad = 0
    
    constructor (nombre, precio, cantidad){
        this.nombre = nombre
        this.precio = precio
        this.cantidad = cantidad
    }

    aplicarDescuento(porcentaje){
    this.precio = this.precio * (1 - porcentaje / 100);
    }

    getValorTotal(){
        return this.cantidad+this.precio
    }

    toString(){
        console.log(`Producto: ${this.nombre} | Precio: ${this.precio} | Cantidad: ${this.cantidad}`)
    }
    
}
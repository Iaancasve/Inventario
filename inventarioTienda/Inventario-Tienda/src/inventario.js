import { Producto } from "./producto"

export class Inventario{
    productos = []
    

    agregarProducto(producto){
        this.productos.push(producto)
    }

    eliminarProducto(producto){
        this.productos.pop(producto)
    }

    calcularValorTotal(){
        total = 0
        for(producto in this.productos){
            total += producto.getValorTotal()
        }
        return total
    }

    mostrarProductos() {
        this.productos.forEach(producto => producto.toString());
    }
}
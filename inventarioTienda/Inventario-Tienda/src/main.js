import { Producto } from "./producto";
import { Inventario } from "./inventario";

const inventario = new Inventario()

let camiseta = new Producto("camiseta", 30, 10)
let pantalon = new Producto("pantalon", 12, 8)

inventario.agregarProducto(camiseta)
console.log(`Producto agregado ${camiseta.nombre}`)
inventario.agregarProducto(pantalon)
console.log("Producto agregado")


console.log(camiseta.getValorTotal());

inventario.mostrarProductos()

inventario.eliminarProducto(camiseta)
console.log(`Producto eliminado`)

inventario.mostrarProductos()







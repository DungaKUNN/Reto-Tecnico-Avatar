import { ServicioProductoExterno } from "../../infrastructure/services/ServicioProductoExterno";

export class ListarProductos {
  async execute() {
    const service = new ServicioProductoExterno();
    const productos = await service.getProducts();

    return productos.map((producto) => {
      const precioTotal =
        producto.price +
        (producto.price * producto.discountPercentage) / 100;

      return {
        id: producto.id,
        title: producto.title,
        brand: producto.brand,
        thumbnail: producto.thumbnail,
        discountPercentage: producto.discountPercentage,
        price: producto.price,
        precioTotal
      };
    });
  }
}

import prisma from "../../infrastructure/database/prismaClient";
import { orderitems } from "@prisma/client";

export class EliminarProductoCarrito {
  async execute(iddetalle: number) {
    const item = await prisma.orderitems.findUnique({
      where: { iddetalle }
    });

    if (!item) {
      throw new Error("Producto no encontrado en carrito");
    }

    await prisma.orderitems.delete({
      where: { iddetalle }
    });

    const itemsRestantes = await prisma.orderitems.findMany({
      where: { idcarrito: item.idcarrito }
    });

    const total = itemsRestantes.reduce(
      (acc: number, item: orderitems) => acc + item.precio,
      0
    );

    await prisma.order.update({
      where: { idcarrito: item.idcarrito },
      data: { totalcompra: total }
    });

    return {
      mensaje: "Producto eliminado del carrito",
      totalcompra: total
    };
  }
}

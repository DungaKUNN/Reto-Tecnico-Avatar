import prisma from "../../infrastructure/database/prismaClient";
import { orderitems } from "@prisma/client";

interface AgregarProductoDTO {
  idusuario: number;
  idproducto: number;
  sku: string;
  precio: number;
}

export class AgregarProductoCarrito {
  async execute(data: AgregarProductoDTO) {
    const { idusuario, idproducto, sku, precio } = data;

    //Buscar carrito existente del usuario
    let carrito = await prisma.order.findFirst({
      where: { idusuario }
    });

    if (!carrito) {
      carrito = await prisma.order.create({
        data: {
          idusuario,
          totalcompra: 0
        }
      });
    }

    //Agregar producto al carrito
    await prisma.orderitems.create({
      data: {
        idcarrito: carrito.idcarrito,
        idproducto,
        sku,
        precio
      }
    });

    //Recalcular total
    const items = await prisma.orderitems.findMany({
      where: { idcarrito: carrito.idcarrito }
    });

    const total = items.reduce((acc: number, item: orderitems) => acc + item.precio,  0);

    //Actualizar totalcompra
    await prisma.order.update({
      where: { idcarrito: carrito.idcarrito },
      data: { totalcompra: total }
    });

    return {
      mensaje: "Producto agregado al carrito",
      idcarrito: carrito.idcarrito,
      totalcompra: total
    };
  }
}

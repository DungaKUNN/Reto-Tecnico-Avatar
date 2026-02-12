import prisma from "../../infrastructure/database/prismaClient";

export class ObtenerCarrito {
  async execute(idusuario: number) {
    const carrito = await prisma.order.findFirst({
      where: { idusuario },
      include: {
        items: true
      }
    });

    if (!carrito) {
      return {
        mensaje: "El usuario no tiene carrito activo",
        items: []
      };
    }

    return carrito;
  }
}

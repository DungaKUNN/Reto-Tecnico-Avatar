import { Request, Response } from "express";
import { AgregarProductoCarrito } from "../../application/use-cases/AgregarProductoCarrito";
import { ObtenerCarrito } from "../../application/use-cases/ObtenerCarrito";
import { EliminarProductoCarrito } from "../../application/use-cases/EliminarProductoCarrito";

export class CarritoController {
  async agregar(req: Request, res: Response): Promise<Response> {
    try {
      const { idusuario, idproducto, sku, precio } = req.body;

      const useCase = new AgregarProductoCarrito();
      const resultado = await useCase.execute({
        idusuario,
        idproducto,
        sku,
        precio
      });

      return res.status(201).json(resultado);
    } catch (error) {
      return res.status(500).json({
        message: "Error al agregar producto al carrito"
      });
    }
  }

  async obtener(req: Request, res: Response): Promise<Response> {
    try {
      const idusuario = Number(req.params.idusuario);

      const useCase = new ObtenerCarrito();
      const resultado = await useCase.execute(idusuario);

      return res.status(200).json(resultado);
    } catch (error) {
      return res.status(500).json({
        message: "Error al obtener carrito"
      });
    }
  }

  async eliminar(req: Request, res: Response): Promise<Response> {
    try {
      const iddetalle = Number(req.params.iddetalle);

      const useCase = new EliminarProductoCarrito();
      const resultado = await useCase.execute(iddetalle);

      return res.status(200).json(resultado);
    } catch (error) {
      return res.status(500).json({
        message: "Error al eliminar producto"
      });
    }
  }
}

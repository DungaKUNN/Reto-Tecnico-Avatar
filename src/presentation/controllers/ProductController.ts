import { Request, Response } from "express";
import { ListarProductos } from "../../application/use-cases/ListarProductos";

export class ProductController {
  async listar(req: Request, res: Response): Promise<Response> {
    try {
      const useCase = new ListarProductos();
      const productos = await useCase.execute();

      return res.status(200).json(productos);
    } catch (error) {
      return res.status(500).json({
        message: "Error al obtener productos"
      });
    }
  }
}

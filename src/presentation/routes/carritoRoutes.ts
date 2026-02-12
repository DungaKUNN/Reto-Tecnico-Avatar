import { Router } from "express";
import { CarritoController } from "../controllers/CarritoController";

const router = Router();
const carritoController = new CarritoController();

router.post("/carrito/agregar", (req, res) =>
  carritoController.agregar(req, res)
);

router.get("/carrito/:idusuario", (req, res) =>
  carritoController.obtener(req, res)
);

router.delete("/carrito/item/:iddetalle", (req, res) =>
  carritoController.eliminar(req, res)
);

export default router;

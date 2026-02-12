import { Router } from "express";
import { ProductController } from "../controllers/ProductController";

const router = Router();
const controller = new ProductController();

router.get("/productos", (req, res) =>
  controller.listar(req, res)
);

export default router;

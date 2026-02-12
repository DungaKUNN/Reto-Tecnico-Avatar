import express from "express";
import carritoRoutes from "./presentation/routes/carritoRoutes";
import productRoutes from "./presentation/routes/productRoutes";

const app = express();

app.use(express.json());
app.use("/api", carritoRoutes);
app.use("/api", productRoutes);


export default app;
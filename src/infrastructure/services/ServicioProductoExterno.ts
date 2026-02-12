import axios from "axios";

export interface ProductoExterno {
  id: number;
  title: string;
  brand: string;
  thumbnail: string;
  price: number;
  discountPercentage: number;
}

export class ServicioProductoExterno {
  async getProducts(): Promise<ProductoExterno[]> {
    const response = await axios.get("https://dummyjson.com/products");

    return response.data.products;
  }
}

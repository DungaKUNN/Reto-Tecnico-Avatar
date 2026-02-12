import axios from "axios";

export interface ExternalProduct {
  id: number;
  title: string;
  brand: string;
  thumbnail: string;
  price: number;
  discountPercentage: number;
}

export class ExternalProductService {
  async getProducts(): Promise<ExternalProduct[]> {
    const response = await axios.get("https://dummyjson.com/products");

    return response.data.products;
  }
}

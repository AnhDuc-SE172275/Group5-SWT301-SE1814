import * as productService from "../api/productService";
import * as axiosClient from "../utils/axiosClient";

jest.mock("../utils/axiosClient");

describe("productService", () => {
  test("getProducts should call axiosClient.get", async () => {
    axiosClient.get.mockResolvedValue([{ id: 1 }]);
    const result = await productService.getProducts();
    expect(axiosClient.get).toHaveBeenCalledWith("products");
    expect(result).toEqual([{ id: 1 }]);
  });

  test("createProduct should call axiosClient.post", async () => {
    const values = { name: "New Product" };
    axiosClient.post.mockResolvedValue({ id: 3 });
    const result = await productService.createProduct(values);
    expect(axiosClient.post).toHaveBeenCalledWith("products/create", values);
    expect(result).toEqual({ id: 3 });
  });
});

import * as axiosClient from "../utils/axiosClient";
import { getOrders, getOrderDetails, addToCart } from "../api/orderService";

jest.mock("../utils/axiosClient");

describe("orderService", () => {
  afterEach(() => jest.clearAllMocks());

  it("getOrders should call axiosClient.get", async () => {
    axiosClient.get.mockResolvedValue([{ id: 1 }]);
    const result = await getOrders();
    expect(axiosClient.get).toHaveBeenCalledWith("orders/my-orders");
    expect(result).toEqual([{ id: 1 }]);
  });

  it("getOrderDetails should call axiosClient.get", async () => {
    axiosClient.get.mockResolvedValue([{ id: 2 }]);
    const result = await getOrderDetails();
    expect(axiosClient.get).toHaveBeenCalledWith("orders/my-order-details");
    expect(result).toEqual([{ id: 2 }]);
  });

  it("addToCart should call axiosClient.post", async () => {
    const data = { productId: 5 };
    axiosClient.post.mockResolvedValue({ success: true });

    const result = await addToCart(data);
    expect(axiosClient.post).toHaveBeenCalledWith("orders/add-to-cart", data);
    expect(result).toEqual({ success: true });
  });
});

import * as categoryService from "../api/categoryService";
import * as axiosClient from "../utils/axiosClient";

jest.mock("../utils/axiosClient");

describe("categoryService", () => {
  test("getCategories should call axiosClient.get", async () => {
    axiosClient.get.mockResolvedValue([{ id: 1 }]);
    const result = await categoryService.getCategories();
    expect(axiosClient.get).toHaveBeenCalledWith("categories");
    expect(result).toEqual([{ id: 1 }]);
  });

  test("createCategory should call axiosClient.post", async () => {
    const data = { name: "NewCat" };
    axiosClient.post.mockResolvedValue({ id: 99 });
    const result = await categoryService.createCategory(data);
    expect(axiosClient.post).toHaveBeenCalledWith("categories/create", data);
    expect(result).toEqual({ id: 99 });
  });
});

import * as skinTypeService from "../api/skinTypeService";
import * as axiosClient from "../utils/axiosClient";

jest.mock("../utils/axiosClient");

describe("skinTypeService", () => {
  test("getSkinTypes should call axiosClient.get", async () => {
    axiosClient.get.mockResolvedValue([{ id: 1 }]);
    const result = await skinTypeService.getSkinTypes();
    expect(axiosClient.get).toHaveBeenCalledWith("skin-types");
    expect(result).toEqual([{ id: 1 }]);
  });

  test("createSkinType should call axiosClient.post", async () => {
    const values = { name: "Dry" };
    axiosClient.post.mockResolvedValue({ id: 10 });
    const result = await skinTypeService.createSkinType(values);
    expect(axiosClient.post).toHaveBeenCalledWith("skin-types/create", values);
    expect(result).toEqual({ id: 10 });
  });
});

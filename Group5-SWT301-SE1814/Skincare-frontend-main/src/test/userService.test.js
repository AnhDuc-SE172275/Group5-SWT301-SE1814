import * as userService from "../api/userService";
import * as axiosClient from "../utils/axiosClient";

jest.mock("../utils/axiosClient");

describe("userService", () => {
  test("getUser should call axiosClient.get", async () => {
    axiosClient.get.mockResolvedValue([{ id: 1 }]);
    const result = await userService.getUser(); // ✅ dùng đúng tên thật
    expect(axiosClient.get).toHaveBeenCalledWith("users");
    expect(result).toEqual([{ id: 1 }]);
  });

  test("updateUser should call axiosClient.put", async () => {
    const data = { name: "Updated" };
    axiosClient.put.mockResolvedValue({ success: true });
    const result = await userService.updateUser(3, data);
    expect(axiosClient.put).toHaveBeenCalledWith("users/edit/3", data);
    expect(result).toEqual({ success: true });
  });
});

import * as skincareRoutineService from "../api/skincareRoutineService";
import * as axiosClient from "../utils/axiosClient";

jest.mock("../utils/axiosClient");

describe("skincareRoutineService", () => {
  test("getSkincareRoutines should call axiosClient.get", async () => {
    axiosClient.get.mockResolvedValue([{ id: 1 }]);
    const result = await skincareRoutineService.getSkincareRoutines();
    expect(axiosClient.get).toHaveBeenCalledWith("skin-care-routines");
    expect(result).toEqual([{ id: 1 }]);
  });

  test("createSkincareRoutine should call axiosClient.post", async () => {
    const data = { name: "Morning Routine" };
    axiosClient.post.mockResolvedValue({ id: 8 });
    const result = await skincareRoutineService.createSkincareRoutine(data);
    expect(axiosClient.post).toHaveBeenCalledWith("skin-care-routines/create", data);
    expect(result).toEqual({ id: 8 });
  });
});

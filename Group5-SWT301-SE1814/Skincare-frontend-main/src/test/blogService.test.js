import * as blogService from "../api/blogService";
import * as axiosClient from "../utils/axiosClient";

jest.mock("../utils/axiosClient");

describe("blogService", () => {
  test("getBlogs should call axiosClient.get", async () => {
    axiosClient.get.mockResolvedValue([{ id: 1 }]);
    const result = await blogService.getBlogs();
    expect(axiosClient.get).toHaveBeenCalledWith("Blog");
    expect(result).toEqual([{ id: 1 }]);
  });

  test("createBlog should call axiosClient.post", async () => {
    const values = { title: "New blog" };
    axiosClient.post.mockResolvedValue({ id: 3 });
    const result = await blogService.createBlog(values);
    expect(axiosClient.post).toHaveBeenCalledWith("Blog/create", values);
    expect(result).toEqual({ id: 3 });
  });
});

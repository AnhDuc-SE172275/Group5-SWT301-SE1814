import * as axiosClient from "../utils/axiosClient";
import { loginUser, registerUser } from "../api/authService";

jest.mock("../utils/axiosClient");

describe("authService", () => {
  afterEach(() => jest.clearAllMocks());

  it("loginUser should call axiosClient.post with correct params", async () => {
    const mockResponse = { data: { token: "abc123" } };
    axiosClient.post.mockResolvedValue(mockResponse);

    const result = await loginUser({ email: "test@example.com", password: "123456" });

    expect(axiosClient.post).toHaveBeenCalledWith("auth/login", { email: "test@example.com", password: "123456" });
    expect(result).toEqual(mockResponse);
  });

  it("registerUser should handle error correctly", async () => {
    const mockError = { response: { status: 400 } };
    axiosClient.post.mockRejectedValue(mockError);

    const result = await registerUser({ name: "Test" });

    expect(result).toEqual(mockError.response);
  });
});

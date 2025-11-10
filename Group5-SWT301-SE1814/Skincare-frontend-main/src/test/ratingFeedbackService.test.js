import * as axiosClient from "../utils/axiosClient";
import { createRatingFeedback, getRatingFeedbackById } from "../api/ratingFeedbackService";

jest.mock("../utils/axiosClient");

describe("ratingFeedbackService", () => {
  afterEach(() => jest.clearAllMocks());

  it("createRatingFeedback should call axiosClient.post", async () => {
    const values = { rating: 5 };
    axiosClient.post.mockResolvedValue({ id: 1 });
    const result = await createRatingFeedback(values);
    expect(axiosClient.post).toHaveBeenCalledWith("ratings-feedback/create", values);
    expect(result).toEqual({ id: 1 });
  });

  it("getRatingFeedbackById should call axiosClient.get", async () => {
    axiosClient.get.mockResolvedValue({ id: 7 });
    const result = await getRatingFeedbackById(7);
    expect(axiosClient.get).toHaveBeenCalledWith("ratings-feedback/7");
    expect(result).toEqual({ id: 7 });
  });
});

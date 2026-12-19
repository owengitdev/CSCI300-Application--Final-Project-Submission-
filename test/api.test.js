const { MusicAPIError } = require("../middleware/errorResolution");

describe("Music API", () => {
    test("MusicAPIError stores status and code", () => {
        const error = new MusicAPIError("Bad request", 400, "BAD_REQUEST");

        expect(error).toBeInstanceOf(Error);
        expect(error.name).toBe("MusicAPIError");
        expect(error.message).toBe("Bad request");
        expect(error.status).toBe(400);
        expect(error.code).toBe("BAD_REQUEST");
    });

    test("errorResolution returns the API call result", async () => {
        await expect(errorResolution(() => Promise.resolve("ok"))).resolves.toBe("ok");
    });

    test("errorResolution rethrows an existing MusicAPIError", async () => {
    const original = new MusicAPIError("Existing error", 409, "CONFLICT");

    await expect(errorResolution(() => Promise.reject(original))).rejects.toBe(original);
  });



    test("errorResolution wraps an HTTP error", async () => {
    const httpError = {
      response: {
        status: 404,
        data: { code: "NOT_FOUND", message: "Track not found" },
      },
    };

    await expect(errorResolution(() => Promise.reject(httpError))).rejects.toMatchObject({
      name: "MusicAPIError",
      message: "Track not found",
      status: 404,
      code: "NOT_FOUND",
    });
  });


  
   test("errorResolution uses fallback values", async () => {
    await expect(errorResolution(() => Promise.reject(new Error("Request failed"))))
      .rejects.toMatchObject({
        message: "Request failed",
        status: 500,
        code: "MUSIC_API_ERROR",
      });
  });

  test("musicAPI invokes the supplied request", async () => {
    const request = jest.fn().mockResolvedValue({ tracks: [] });

    await expect(musicAPI(request)).resolves.toEqual({ tracks: [] });
    expect(request).toHaveBeenCalledTimes(1);
  });
});
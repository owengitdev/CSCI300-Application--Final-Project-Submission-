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
});
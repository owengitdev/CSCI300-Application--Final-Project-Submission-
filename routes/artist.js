const express = require("express");

const router = express.Router();

router.get("/:artistId", async (request, response, next) => {
  try {
    
    const artistResponse = await musicAPI(() =>
      request.app.locals.musicApi.get(
        `/artists/${encodeURIComponent(request.params.artistId)}`
      )
    );

    response.json(artistResponse.data);
  } catch (error) {
    next(error);
  }
});

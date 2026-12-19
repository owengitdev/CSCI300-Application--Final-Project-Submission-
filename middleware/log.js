// This code requires logging middleware for the Music API

function logRequest(req, res, next) {
    const startedAt = Date.now();
    
 res.on("finish", () => {
    const duration = Date.now() - startedAt;
    console.log(
      `[Music API] ${req.method} ${req.originalUrl || req.url} ${res.statusCode} ${duration}ms`
    );
  });

  next();
}

module.exports = logRequest;
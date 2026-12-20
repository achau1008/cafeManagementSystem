// Runs when no route matched the request.
function notFound(req, res) {
  res
    .status(404)
    .json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

// Runs when something throws an error. Express recognises it by its 4 parameters.
function errorHandler(err, req, res, next) {
  // Invalid JSON in the request body, e.g. a missing quote.
  if (err.type === "entity.parse.failed") {
    return res
      .status(400)
      .json({ message: "Request body contains invalid JSON." });
  }

  // CORS rejected the request.
  if (err.message === "Not allowed by CORS") {
    return res
      .status(403)
      .json({ message: "This origin is not allowed by CORS." });
  }

  console.error(err); // full details only in the server console
  res.status(500).json({ message: "Something went wrong on the server." });
}

module.exports = { notFound, errorHandler };

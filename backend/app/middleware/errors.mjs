export function respondError(error, res) {
  res.statusCode = error.status || 500;
  res.end(
    JSON.stringify({ error: error.status ? error.message : "Request failed" }),
  );
}

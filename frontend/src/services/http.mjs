export function createClient({
  baseUrl = "http://127.0.0.1:4000",
  key,
  transport = fetch,
}) {
  if (!key?.trim()) throw new Error("A workspace key is required");
  const url = new URL(baseUrl);
  if (
    url.protocol !== "https:" &&
    !(
      url.protocol === "http:" &&
      ["127.0.0.1", "localhost", "[::1]"].includes(url.hostname)
    )
  )
    throw new Error("Use HTTPS outside localhost");
  return async function request(route, method = "GET", data) {
    if (!/^[a-z]+$/.test(route)) throw new Error("Invalid route");
    const response = await transport(new URL("/api/v1/" + route, url), {
      method,
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
      },
      redirect: "error",
      signal: AbortSignal.timeout(65000),
      body: JSON.stringify(data),
    });
    const result = await response.json().catch(() => null);
    if (!response.ok || !result)
      throw Object.assign(new Error(result?.error || "Invalid API response"), {
        status: response.status,
      });
    return result;
  };
}

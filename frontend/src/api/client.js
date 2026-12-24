
const BASE_URL =
  import.meta.env.VITE_API_URL || "/api";

export async function api(path, { method = "GET", body } = {}) {
  let response;
  const isFormData = body instanceof FormData;

  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      credentials: "include",
      headers: isFormData ? {} : { "Content-Type": "application/json" },
      body: body ? (isFormData ? body : JSON.stringify(body)) : undefined,
    });
  } catch (error) {
    console.error("API connection error:", error);
    throw new Error(
      "Cannot reach the server. Check that the backend is running.",
      { cause: error },
    );
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(
      data.message || "Something went wrong"
    );
    error.status = response.status;
    throw error;
  }

  return data;
}
